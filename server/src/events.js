const crypto = require('crypto');
const express = require('express');
const rateLimit = require('express-rate-limit');
const pool = require('./db');
const { sessionUser } = require('./auth');

const router = express.Router();
const fail = (res, status, message) => res.status(status).json({ message });
const wrap = (handler) => (req, res, next) => handler(req, res, next).catch(next);
const id = (value) => (/^[1-9]\d{0,8}$/.test(value) ? Number(value) : null);
const one = (value) => (typeof value === 'string' ? value.trim() : '');

// DATETIMEs are Pakistan time; send them as plain strings so no timezone shifting happens
const query = (sql, values) => pool.query({ sql, dateStrings: true }, values);

const signedIn = wrap(async (req, res, next) => {
  req.user = await sessionUser(req);
  if (!req.user) return fail(res, 401, 'Please sign in first.');
  next();
});

const writeLimit = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 100, message: { message: 'Too many requests. Please wait a few minutes.' },
});

const CARD = `event_id, title, university_id, university, city, category, category_slug, venue, start_at, end_at,
  price, event_type, image_url, is_featured, is_demo, capacity, seats_left, status`;

const SORTS = {
  // ongoing and upcoming first (soonest first), then completed (latest first)
  soonest: `status = 'completed', IF(status = 'completed', NULL, start_at), start_at DESC, event_id`,
  recent: 'created_at DESC, event_id DESC',
  trending: `status = 'completed', (view_count + registrations * 25) DESC, event_id`,
};

router.get('/meta', wrap(async (req, res) => {
  const [universities] = await query(
    `SELECT u.university_id, u.name, u.city, u.sector, COUNT(e.event_id) AS events
     FROM universities u LEFT JOIN events e USING (university_id)
     GROUP BY u.university_id ORDER BY u.name`);
  const [categories] = await query('SELECT category_id, name, slug FROM event_categories ORDER BY category_id');
  const [departments] = await query('SELECT name FROM departments ORDER BY department_id');
  res.json({ universities, categories, departments: departments.map((d) => d.name) });
}));

router.get('/events', wrap(async (req, res) => {
  const where = [];
  const values = [];
  const add = (sql, ...params) => { where.push(sql); values.push(...params); };
  const q = req.query;

  const search = one(q.q).slice(0, 100);
  if (search) {
    const like = `%${search.replace(/[\\%_]/g, '\\$&')}%`;
    add('(title LIKE ? OR description LIKE ? OR university LIKE ? OR city LIKE ? OR category LIKE ?)', like, like, like, like, like);
  }
  if (id(q.university)) add('university_id = ?', id(q.university));
  if (one(q.city)) add('city = ?', one(q.city));
  if (one(q.category)) add('category_slug = ?', one(q.category));
  if (/^\d{4}-\d{2}-\d{2}$/.test(one(q.date))) add('? BETWEEN DATE(start_at) AND DATE(end_at)', q.date);
  if (/^\d{4}-\d{2}$/.test(one(q.month))) {
    add('DATE_FORMAT(start_at, "%Y-%m") <= ? AND DATE_FORMAT(end_at, "%Y-%m") >= ?', q.month, q.month);
  }
  if (['upcoming', 'ongoing', 'completed'].includes(q.status)) add('status = ?', q.status);
  if (q.price === 'free') add('price = 0');
  if (q.price === 'paid') add('price > 0');
  if (['online', 'offline', 'hybrid'].includes(q.type)) add('event_type = ?', q.type);
  if (q.featured === '1') add('is_featured');

  const sort = Object.hasOwn(SORTS, q.sort) ? SORTS[q.sort] : SORTS.soonest;
  const limit = Math.min(id(q.limit) || 12, 300);
  const page = id(q.page) || 1;
  const filter = where.length ? `WHERE ${where.join(' AND ')}` : '';

  const [[{ total }]] = await query(`SELECT COUNT(*) AS total FROM vw_events ${filter}`, values);
  const [events] = await query(
    `SELECT ${CARD} FROM vw_events ${filter} ORDER BY ${sort} LIMIT ? OFFSET ?`,
    [...values, limit, (page - 1) * limit]);
  res.json({ events, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
}));

router.get('/events/:id', wrap(async (req, res) => {
  const eventId = id(req.params.id);
  if (!eventId) return fail(res, 404, 'Event not found.');
  await pool.query('UPDATE events SET view_count = view_count + 1 WHERE event_id = ?', [eventId]);
  const [[event]] = await query('SELECT * FROM vw_events WHERE event_id = ?', [eventId]);
  if (!event) return fail(res, 404, 'Event not found.');

  const user = await sessionUser(req);
  let registration = null;
  let saved = false;
  if (user) {
    [[registration = null]] = await query(
      'SELECT registration_code, created_at FROM event_registrations WHERE event_id = ? AND user_id = ?',
      [eventId, user.user_id]);
    const [rows] = await query('SELECT 1 FROM saved_events WHERE event_id = ? AND user_id = ?', [eventId, user.user_id]);
    saved = rows.length > 0;
  }
  const [[now]] = await query('SELECT UTC_TIMESTAMP() + INTERVAL 5 HOUR AS now');
  const closed = now.now > event.registration_deadline || event.status === 'completed';
  res.json({ event, registration, saved, signedIn: Boolean(user), closed });
}));

const REFUSALS = {
  not_found: [404, 'Event not found.'],
  duplicate: [409, 'You are already registered for this event.'],
  closed: [409, 'Registration for this event has closed.'],
  full: [409, 'This event is full.'],
};

router.post('/events/:id/register', writeLimit, signedIn, wrap(async (req, res) => {
  const eventId = id(req.params.id);
  if (!eventId) return fail(res, 404, 'Event not found.');
  const code = `PK-${crypto.randomBytes(5).toString('hex').toUpperCase()}`.slice(0, 12);
  const [results] = await pool.query('CALL sp_register_event(?, ?, ?)', [eventId, req.user.user_id, code]);
  const { result } = results[0][0];
  if (result !== 'ok') return fail(res, ...REFUSALS[result]);
  res.status(201).json({ message: 'You are registered.', registration_code: code });
}));

router.post('/events/:id/save', writeLimit, signedIn, wrap(async (req, res) => {
  const eventId = id(req.params.id);
  const [[event]] = await query('SELECT 1 AS found FROM events WHERE event_id = ?', [eventId]);
  if (!event) return fail(res, 404, 'Event not found.');
  await pool.query('INSERT IGNORE INTO saved_events (user_id, event_id) VALUES (?, ?)', [req.user.user_id, eventId]);
  res.json({ saved: true });
}));

router.delete('/events/:id/save', writeLimit, signedIn, wrap(async (req, res) => {
  await pool.query('DELETE FROM saved_events WHERE user_id = ? AND event_id = ?', [req.user.user_id, id(req.params.id)]);
  res.json({ saved: false });
}));

router.get('/my/saved', signedIn, wrap(async (req, res) => {
  const [events] = await query(
    `SELECT ${CARD.split(',').map((c) => `v.${c.trim()}`).join(', ')} FROM saved_events s
     JOIN vw_events v ON v.event_id = s.event_id WHERE s.user_id = ? ORDER BY s.created_at DESC`, [req.user.user_id]);
  res.json({ events });
}));

router.get('/my/registrations', signedIn, wrap(async (req, res) => {
  const [events] = await query(
    `SELECT v.event_id, v.title, v.university, v.start_at, v.price, v.status, r.registration_code
     FROM event_registrations r JOIN vw_events v ON v.event_id = r.event_id
     WHERE r.user_id = ? ORDER BY v.start_at DESC`, [req.user.user_id]);
  res.json({ events });
}));

module.exports = router;
