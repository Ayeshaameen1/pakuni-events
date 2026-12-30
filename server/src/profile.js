const express = require('express');
const pool = require('./db');
const { fail, one, query, signedIn, wrap, writeLimit } = require('./http');

const router = express.Router();

// Users can only edit their own profile: the ID comes from the session, never from the request.
router.put('/profile', writeLimit, signedIn, wrap(async (req, res) => {
  const body = req.body || {};
  const fullName = one(body.fullName);
  const phone = one(body.phone);
  const studentId = one(body.studentId);
  const university = one(body.university);
  const department = one(body.department);
  const errors = {};

  if (fullName.length < 2 || fullName.length > 100) errors.fullName = 'Enter your full name (2 to 100 characters).';
  if (phone && !/^\+?[\d\s-]{7,20}$/.test(phone)) errors.phone = 'Enter a valid phone number, for example +92 300 1234567.';
  if (studentId.length > 30) errors.studentId = 'Student ID can have at most 30 characters.';
  const [[uni]] = await query('SELECT university_id AS id FROM universities WHERE name = ?', [university]);
  const [[dep]] = await query('SELECT department_id AS id FROM departments WHERE name = ?', [department]);
  if (university && !uni) errors.university = 'Choose a university from the list.';
  if (department && !dep) errors.department = 'Choose a department from the list.';
  if (Object.keys(errors).length) return fail(res, 400, 'Please fix the highlighted fields.', { errors });

  await pool.query(
    'UPDATE users SET full_name = ?, phone = ?, student_id = ?, university_id = ?, department_id = ? WHERE user_id = ?',
    [fullName, phone || null, studentId || null, uni?.id || null, dep?.id || null, req.user.user_id]);
  res.json({ message: 'Profile updated.' });
}));

module.exports = router;
