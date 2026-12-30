// Core feature 4: contact messages. Users add, view, edit and delete their own; admins read all and reply.
const express = require('express');
const pool = require('./db');
const { allow, fail, id, like, one, query, signedIn, wrap, writeLimit } = require('./http');

const router = express.Router();
const TOPICS = ['account', 'event', 'registration', 'other'];
const PAGE_SIZE = 10;

function readMessage(body = {}) {
  const topic = one(body.topic);
  const subject = one(body.subject);
  const message = one(body.message);
  const errors = {};
  if (!TOPICS.includes(topic)) errors.topic = 'Choose a topic.';
  if (subject.length < 3 || subject.length > 120) errors.subject = 'Subject must be 3 to 120 characters.';
  if (message.length < 10 || message.length > 1000) errors.message = 'Message must be 10 to 1000 characters.';
  return { topic, subject, message, errors: Object.keys(errors).length ? errors : null };
}

// ?all=1 is for admins; everyone else always gets only their own messages
router.get('/messages', signedIn, wrap(async (req, res) => {
  const all = req.query.all === '1';
  if (all && req.user.role !== 'admin') return fail(res, 403, 'Your account does not have access to this.');
  const where = [];
  const values = [];
  if (!all) { where.push('m.user_id = ?'); values.push(req.user.user_id); }
  const search = one(req.query.q).slice(0, 100);
  if (search) { where.push('(m.subject LIKE ? OR m.message LIKE ?)'); values.push(like(search), like(search)); }
  if (TOPICS.includes(req.query.topic)) { where.push('m.topic = ?'); values.push(req.query.topic); }
  if (['open', 'answered'].includes(req.query.status)) { where.push('m.status = ?'); values.push(req.query.status); }
  const filter = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const page = id(req.query.page) || 1;
  const [[{ total }]] = await query(`SELECT COUNT(*) AS total FROM contact_messages m ${filter}`, values);
  const [messages] = await query(
    `SELECT m.message_id, m.topic, m.subject, m.message, m.reply, m.status, m.created_at, u.full_name, u.email
     FROM contact_messages m JOIN users u ON u.user_id = m.user_id ${filter}
     ORDER BY m.created_at DESC, m.message_id DESC LIMIT ? OFFSET ?`, [...values, PAGE_SIZE, (page - 1) * PAGE_SIZE]);
  res.json({ messages, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) });
}));

router.post('/messages', writeLimit, signedIn, wrap(async (req, res) => {
  const { topic, subject, message, errors } = readMessage(req.body);
  if (errors) return fail(res, 400, 'Please fix the highlighted fields.', { errors });
  await pool.query('INSERT INTO contact_messages (user_id, topic, subject, message) VALUES (?, ?, ?, ?)',
    [req.user.user_id, topic, subject, message]);
  res.status(201).json({ message: 'Message sent. You can see the reply under My Messages.' });
}));

// Only the sender can edit, and only until an admin has answered
router.put('/messages/:id', writeLimit, signedIn, wrap(async (req, res) => {
  const { topic, subject, message, errors } = readMessage(req.body);
  if (errors) return fail(res, 400, 'Please fix the highlighted fields.', { errors });
  const own = [id(req.params.id), req.user.user_id];
  const [result] = await pool.query(
    `UPDATE contact_messages SET topic = ?, subject = ?, message = ? WHERE message_id = ? AND user_id = ? AND status = 'open'`,
    [topic, subject, message, ...own]);
  if (result.affectedRows) return res.json({ message: 'Message updated.' });
  const [rows] = await query('SELECT 1 FROM contact_messages WHERE message_id = ? AND user_id = ?', own);
  if (!rows.length) return fail(res, 404, 'Message not found in your messages.');
  return fail(res, 409, 'This message is already answered, so it cannot be changed.');
}));

router.delete('/messages/:id', writeLimit, signedIn, wrap(async (req, res) => {
  const [result] = await pool.query('DELETE FROM contact_messages WHERE message_id = ? AND (user_id = ? OR ?)',
    [id(req.params.id), req.user.user_id, req.user.role === 'admin']);
  if (!result.affectedRows) return fail(res, 404, 'Message not found in your messages.');
  res.json({ message: 'Message deleted.' });
}));

router.put('/messages/:id/reply', writeLimit, signedIn, allow('admin'), wrap(async (req, res) => {
  const reply = one(req.body?.reply);
  if (reply.length < 2 || reply.length > 1000) {
    return fail(res, 400, 'Please fix the highlighted fields.', { errors: { reply: 'Reply must be 2 to 1000 characters.' } });
  }
  const [result] = await pool.query("UPDATE contact_messages SET reply = ?, status = 'answered' WHERE message_id = ?", [reply, id(req.params.id)]);
  if (!result.affectedRows) return fail(res, 404, 'Message not found.');
  res.json({ message: 'Reply saved.' });
}));

module.exports = router;
