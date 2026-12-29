// Demo readiness check: npm run check. Prints no passwords or keys.
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const mysql = require('mysql2/promise');
const nodemailer = require('nodemailer');

const env = process.env;
let failed = false;
const ok = (name, detail) => console.log(`[OK]      ${name}: ${detail}`);
const todo = (name, detail) => { failed = true; console.log(`[MISSING] ${name}: ${detail}`); };

(async () => {
  if ((env.JWT_SECRET || '').length < 32) todo('JWT_SECRET', 'needs 32+ characters in server/.env');
  else if (env.JWT_SECRET.startsWith('change_this')) todo('JWT_SECRET', 'still the example value; type your own random text');
  else ok('JWT_SECRET', 'set');

  let db;
  try {
    db = await mysql.createConnection({ ...require('../src/db-config'), database: env.DB_NAME || 'pakuni_events' });
    const [[row]] = await db.query(
      `SELECT COUNT(*) AS users, COALESCE(SUM(google_sub IS NOT NULL), 0) AS google FROM users`);
    ok('MySQL', `connected, ${row.users} users (${row.google} with Google)`);
  } catch (error) {
    todo('MySQL', `${error.message || error.code}. Is the MySQL service running, DB_PASSWORD right, and "npm run db:setup" done?`);
  } finally {
    await db?.end();
  }

  if (/^[\w-]+\.apps\.googleusercontent\.com$/.test(env.GOOGLE_CLIENT_ID || '')) ok('Google sign-in', 'client ID set; test the button once in the browser');
  else todo('Google sign-in', 'GOOGLE_CLIENT_ID is empty or wrong (see docs/SPRINT1_GUIDE.md)');

  if (!env.SMTP_HOST) todo('Email', 'SMTP not set: codes only appear in the terminal (see docs/SPRINT1_GUIDE.md)');
  else {
    try {
      await nodemailer.createTransport({
        host: env.SMTP_HOST, port: Number(env.SMTP_PORT || 587), auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
        connectionTimeout: 10000,
      }).verify();
      ok('Email', `signed in to ${env.SMTP_HOST}`);
    } catch (error) {
      todo('Email', error.message);
    }
  }

  const suffix = env.ALLOWED_EMAIL_SUFFIX;
  console.log(`[INFO]    New accounts allowed: ${suffix ? `only emails ending in ${suffix} (Gmail is refused)` : 'any email'}`);
  console.log(failed ? '\nNot ready yet: fix the [MISSING] lines.' : '\nReady for the demo.');
  process.exitCode = failed ? 1 : 0;
})();
