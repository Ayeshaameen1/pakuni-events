const express = require('express');
const pool = require('./db');
const { allow, fail, id, like, one, query, signedIn, wrap, writeLimit } = require('./http');

const router = express.Router();
const ROLES = ['student', 'organizer', 'admin'];
const PAGE_SIZE = 15;

router.use('/admin', signedIn, allow('admin'));

router.get('/admin/users', wrap(async (req, res) => {
  const where = [];
  const values = [];
  const search = one(req.query.q).slice(0, 100);
  if (search) { where.push('(full_name LIKE ? OR email LIKE ?)'); values.push(like(search), like(search)); }
  if (ROLES.includes(req.query.role)) { where.push('role = ?'); values.push(req.query.role); }
  const filter = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const page = id(req.query.page) || 1;

  const [[{ total }]] = await query(`SELECT COUNT(*) AS total FROM vw_user_profile ${filter}`, values);
  const [users] = await query(
    `SELECT user_id, full_name, email, role, university, is_verified, created_at FROM vw_user_profile ${filter}
     ORDER BY user_id DESC LIMIT ? OFFSET ?`, [...values, PAGE_SIZE, (page - 1) * PAGE_SIZE]);
  res.json({ users, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) });
}));

router.put('/admin/users/:id/role', writeLimit, wrap(async (req, res) => {
  const userId = id(req.params.id);
  const role = one(req.body?.role);
  if (!ROLES.includes(role)) return fail(res, 400, 'Choose a valid role.');
  // keeps at least one admin in the system
  if (userId === req.user.user_id) return fail(res, 400, 'You cannot change your own role.');
  const [[user]] = await query('SELECT full_name FROM users WHERE user_id = ?', [userId]);
  if (!user) return fail(res, 404, 'User not found.');
  await pool.query('UPDATE users SET role = ? WHERE user_id = ?', [role, userId]);
  res.json({ message: `${user.full_name} is now ${role === 'student' ? 'a student' : `an ${role}`}.` });
}));

module.exports = router;
