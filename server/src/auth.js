const crypto = require('crypto');
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { rateLimit } = require('express-rate-limit');
const { OAuth2Client } = require('google-auth-library');
const pool = require('./db');
const sendCode = require('./mailer');

const router = express.Router();
const COOKIE = 'pakuni_token';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DAY = 24 * 60 * 60 * 1000;

const text = (value) => (typeof value === 'string' ? value.trim() : '');
const cleanEmail = (value) => text(value).toLowerCase();
const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const newCode = () => String(crypto.randomInt(0, 1000000)).padStart(6, '0');
// bcrypt only reads the first 72 bytes
const validPassword = (p) => typeof p === 'string' && p.length >= 8 && Buffer.byteLength(p) <= 72;
const fail = (res, status, message, extra) => res.status(status).json({ message, ...extra });
const wrap = (handler) => (req, res, next) => handler(req, res, next).catch(next);

const publicUser = (u) => ({
  id: u.user_id, fullName: u.full_name, email: u.email, role: u.role,
  university: u.university, city: u.city, department: u.department,
  studentId: u.student_id, phone: u.phone,
});

async function findUser(column, value) {
  const [rows] = await pool.query(`SELECT * FROM vw_user_profile WHERE ${column} = ?`, [value]);
  return rows[0];
}

// New code at most once a minute
async function issueCode(user, purpose) {
  const [recent] = await pool.query(
    `SELECT 1 FROM otp_codes WHERE user_id = ? AND purpose = ?
       AND created_at > UTC_TIMESTAMP() - INTERVAL 60 SECOND LIMIT 1`,
    [user.user_id, purpose]);
  if (recent.length) return;
  const code = newCode();
  await pool.query('CALL sp_issue_otp(?, ?, ?)', [user.user_id, purpose, sha256(code)]);
  await sendCode(user.email, code, purpose);
}

function startSession(res, user) {
  const token = jwt.sign({ sub: user.user_id, v: user.token_version }, process.env.JWT_SECRET, { expiresIn: '1d' });
  res.cookie(COOKIE, token, {
    httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: DAY,
  });
}

// The signed-in user for this request, or null
async function sessionUser(req) {
  const token = (req.headers.cookie || '').match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`))?.[1];
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
  } catch {
    return null;
  }
  const user = await findUser('user_id', payload.sub);
  return user && user.token_version === payload.v ? user : null;
}

async function useCode(email, purpose, code, passwordHash = null) {
  const [results] = await pool.query('CALL sp_use_otp(?, ?, ?, ?)', [email, purpose, sha256(code), passwordHash]);
  return Boolean(results[0][0].ok);
}

router.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  skip: (req) => req.method === 'GET',
  message: { message: 'Too many attempts. Please wait a few minutes.' },
}));

router.post('/register', wrap(async (req, res) => {
  const body = req.body || {};
  const fullName = text(body.fullName);
  const email = cleanEmail(body.email);
  const role = body.role === 'organizer' ? 'organizer' : 'student'; // admin can never self-register
  const suffix = (process.env.ALLOWED_EMAIL_SUFFIX || '').toLowerCase();

  if (fullName.length < 2 || fullName.length > 100) return fail(res, 400, 'Enter your full name.');
  if (!EMAIL.test(email) || email.length > 150) return fail(res, 400, 'Enter a valid email address.');
  if (suffix && !email.endsWith(suffix)) return fail(res, 400, `Use your university email (ending in ${suffix}).`);
  if (!validPassword(body.password)) return fail(res, 400, 'Password must be 8 to 72 characters.');
  const studentId = text(body.studentId) || null;
  const phone = text(body.phone) || null;
  if (studentId && studentId.length > 30) return fail(res, 400, 'Student ID is too long.');
  if (phone && phone.length > 20) return fail(res, 400, 'Phone number is too long.');

  const code = newCode();
  try {
    await pool.query('CALL sp_register_user(?, ?, ?, ?, ?, ?, ?, ?, ?)', [
      fullName, email, await bcrypt.hash(body.password, 12), role,
      text(body.university) || null, text(body.department) || null, studentId, phone, sha256(code),
    ]);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return fail(res, 409, 'This email is already registered. Please sign in.');
    throw error;
  }
  await sendCode(email, code, 'verify_email');
  res.status(201).json({ message: 'Account created. Enter the code to verify your email.', email });
}));

router.post('/verify-email', wrap(async (req, res) => {
  const email = cleanEmail(req.body?.email);
  if (!(await useCode(email, 'verify_email', text(req.body?.code)))) {
    return fail(res, 400, 'Wrong or expired code.');
  }
  res.json({ message: 'Email verified. You can sign in now.' });
}));

router.post('/resend-code', wrap(async (req, res) => {
  const user = await findUser('email', cleanEmail(req.body?.email));
  if (user && !user.is_verified) await issueCode(user, 'verify_email');
  res.json({ message: 'If this account needs verification, a code was sent (limit: one per minute).' });
}));

router.post('/login', wrap(async (req, res) => {
  const email = cleanEmail(req.body?.email);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const [rows] = await pool.query('SELECT user_id, password_hash FROM users WHERE email = ?', [email]);
  // password_hash is NULL for accounts that only use Google
  if (!rows[0]?.password_hash || !(await bcrypt.compare(password, rows[0].password_hash))) {
    return fail(res, 401, 'Incorrect email or password.');
  }
  const user = await findUser('user_id', rows[0].user_id);
  if (!user.is_verified) {
    await issueCode(user, 'verify_email');
    return fail(res, 403, 'Please verify your email first.', { code: 'EMAIL_NOT_VERIFIED', email });
  }
  startSession(res, user);
  await pool.query("INSERT INTO auth_audit (user_id, action) VALUES (?, 'login')", [user.user_id]);
  res.json({ user: publicUser(user) });
}));

router.post('/forgot-password', wrap(async (req, res) => {
  const user = await findUser('email', cleanEmail(req.body?.email));
  if (user) await issueCode(user, 'reset_password');
  // same answer either way, so nobody can check which emails exist
  res.json({ message: 'If that email is registered, a reset code was sent.' });
}));

router.post('/reset-password', wrap(async (req, res) => {
  const { password } = req.body || {};
  if (!validPassword(password)) return fail(res, 400, 'Password must be 8 to 72 characters.');
  const ok = await useCode(cleanEmail(req.body.email), 'reset_password', text(req.body.code), await bcrypt.hash(password, 12));
  if (!ok) return fail(res, 400, 'Wrong or expired code.');
  res.json({ message: 'Password updated. You can sign in now.' });
}));

router.get('/me', wrap(async (req, res) => {
  const user = await sessionUser(req);
  if (!user) return fail(res, 401, 'Not signed in.');
  res.json({ user: publicUser(user) });
}));

// The client ID is public by design; it is what the browser button needs.
router.get('/config', (req, res) => {
  res.json({ googleClientId: process.env.GOOGLE_CLIENT_ID || null });
});

const google = new OAuth2Client();

// The browser sends the ID token from Google's button; it is verified here.
router.post('/google', wrap(async (req, res) => {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId) return fail(res, 503, 'Google sign-in is not configured. Add GOOGLE_CLIENT_ID to server/.env.');

  let profile;
  try {
    // checks signature, expiry, issuer and that the token was made for this app
    const ticket = await google.verifyIdToken({ idToken: text(req.body?.credential), audience: clientId });
    profile = ticket.getPayload();
  } catch (error) {
    console.error('Google token rejected:', error.message);
    return fail(res, 401, 'Google sign-in failed. Please try again.');
  }
  const email = cleanEmail(profile.email);
  if (!profile.sub || !email || profile.email_verified !== true || email.length > 150) {
    return fail(res, 401, 'Your Google email is not verified.');
  }

  let [[row]] = await pool.query('SELECT user_id FROM users WHERE google_sub = ?', [profile.sub]);
  if (!row) {
    const [[existing]] = await pool.query('SELECT user_id, is_verified, google_sub FROM users WHERE email = ?', [email]);
    if (existing) {
      // Link only when Google is the authority for this address (Gmail or Google Workspace)
      const authoritative = email.endsWith('@gmail.com') || Boolean(profile.hd);
      if (!authoritative || existing.google_sub) {
        return fail(res, 409, 'An account with this email already exists. Sign in with your password.');
      }
      if (existing.is_verified) {
        await pool.query('UPDATE users SET google_sub = ? WHERE user_id = ?', [profile.sub, existing.user_id]);
      } else {
        // Nobody ever proved they owned this address, so the old password cannot be trusted
        await pool.query(
          `UPDATE users SET google_sub = ?, password_hash = NULL, is_verified = TRUE,
             token_version = token_version + 1 WHERE user_id = ?`, [profile.sub, existing.user_id]);
      }
      row = existing;
    } else {
      const suffix = (process.env.ALLOWED_EMAIL_SUFFIX || '').toLowerCase();
      if (suffix && !email.endsWith(suffix)) {
        return fail(res, 403, `Use your university Google account (ending in ${suffix}).`);
      }
      const name = text(profile.name).slice(0, 100);
      try {
        const [result] = await pool.query(
          `INSERT INTO users (full_name, email, password_hash, role, is_verified, google_sub)
           VALUES (?, ?, NULL, 'student', TRUE, ?)`,
          [name.length >= 2 ? name : email.split('@')[0].padEnd(2, '_'), email, profile.sub]);
        row = { user_id: result.insertId };
      } catch (error) {
        if (error.code !== 'ER_DUP_ENTRY') throw error;
        return fail(res, 409, 'Please try signing in again.'); // two requests at the same moment
      }
    }
  }
  const user = await findUser('user_id', row.user_id);
  startSession(res, user);
  await pool.query("INSERT INTO auth_audit (user_id, action) VALUES (?, 'login')", [user.user_id]);
  res.json({ user: publicUser(user) });
}));

router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE);
  res.json({ message: 'Signed out.' });
});

module.exports = router;
module.exports.sessionUser = sessionUser;
module.exports.google = google;
