// Core feature 2: event registrations. Adding one is in events.js (sp_register_event);
// here users view, edit and cancel their own, and organizers see who is coming.
const express = require('express');
const pool = require('./db');
const { allow, fail, id, like, one, query, signedIn, wrap, writeLimit } = require('./http');

const router = express.Router();
const NOW = 'UTC_TIMESTAMP() + INTERVAL 5 HOUR'; // Pakistan time

router.get('/my/registrations', signedIn, wrap(async (req, res) => {
  const where = ['r.user_id = ?'];
  const values = [req.user.user_id];
  const search = one(req.query.q).slice(0, 100);
  if (search) { where.push('(v.title LIKE ? OR v.university LIKE ?)'); values.push(like(search), like(search)); }
  if (['upcoming', 'ongoing', 'completed'].includes(req.query.status)) { where.push('v.status = ?'); values.push(req.query.status); }
  const [events] = await query(
    `SELECT r.registration_id, v.event_id, v.title, v.university, v.start_at, v.price, v.status, r.registration_code, r.phone, r.note
     FROM event_registrations r JOIN vw_events v ON v.event_id = r.event_id
     WHERE ${where.join(' AND ')} ORDER BY v.start_at DESC`, values);
  res.json({ events });
}));

// "user_id = ?" in every query: nobody can touch another person's registration.
async function findOwn(req) {
  const [[row]] = await query(
    `SELECT r.registration_id, v.status FROM event_registrations r JOIN vw_events v ON v.event_id = r.event_id
     WHERE r.registration_id = ? AND r.user_id = ?`, [id(req.params.id), req.user.user_id]);
  return row;
}

router.put('/registrations/:id', writeLimit, signedIn, wrap(async (req, res) => {
  const phone = one(req.body?.phone);
  const note = one(req.body?.note);
  const errors = {};
  if (phone && !/^\+?[\d\s-]{7,20}$/.test(phone)) errors.phone = 'Enter a valid phone number, for example +92 300 1234567.';
  if (note.length > 300) errors.note = 'The note can have at most 300 characters.';
  if (Object.keys(errors).length) return fail(res, 400, 'Please fix the highlighted fields.', { errors });
  const row = await findOwn(req);
  if (!row) return fail(res, 404, 'Registration not found.');
  if (row.status === 'completed') return fail(res, 409, 'This event is over, so the registration cannot be changed.');
  await pool.query('UPDATE event_registrations SET phone = ?, note = ? WHERE registration_id = ? AND user_id = ?',
    [phone || null, note || null, row.registration_id, req.user.user_id]);
  res.json({ message: 'Registration updated.' });
}));

router.delete('/registrations/:id', writeLimit, signedIn, wrap(async (req, res) => {
  const [result] = await pool.query(
    `DELETE r FROM event_registrations r JOIN events e ON e.event_id = r.event_id
     WHERE r.registration_id = ? AND r.user_id = ? AND e.start_at > ${NOW}`, [id(req.params.id), req.user.user_id]);
  if (result.affectedRows) return res.json({ message: 'Registration cancelled. Your seat is free again.' });
  if (!(await findOwn(req))) return fail(res, 404, 'Registration not found.');
  return fail(res, 409, 'The event has already started, so the registration cannot be cancelled.');
}));

// Attendee list: only the organizer who owns the event, or an admin
router.get('/manage/events/:id/registrations', signedIn, allow('organizer', 'admin'), wrap(async (req, res) => {
  const [[event]] = await query('SELECT event_id, title, created_by FROM vw_events WHERE event_id = ?', [id(req.params.id)]);
  if (!event || (req.user.role !== 'admin' && event.created_by !== req.user.user_id)) return fail(res, 404, 'Event not found in your events.');
  const [people] = await query(
    `SELECT r.registration_id, u.full_name, u.email, u.university, r.phone, r.note, r.registration_code
     FROM event_registrations r JOIN vw_user_profile u ON u.user_id = r.user_id
     WHERE r.event_id = ? ORDER BY r.registration_id`, [event.event_id]);
  res.json({ title: event.title, people });
}));

module.exports = router;
