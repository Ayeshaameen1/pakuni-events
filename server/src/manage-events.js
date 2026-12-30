// Core feature 1: organizers add, view, edit and delete their own events (admins: all events).
const express = require('express');
const pool = require('./db');
const { allow, fail, id, like, one, query, signedIn, wrap, writeLimit } = require('./http');

const router = express.Router();
const TYPES = ['online', 'offline', 'hybrid'];
const PAGE_SIZE = 10;

router.use('/manage', signedIn, allow('organizer', 'admin'));

// Every query below adds this rule, so an organizer can never reach another organizer's event.
const ownRule = (user) => (user.role === 'admin' ? ['TRUE', []] : ['created_by = ?', [user.user_id]]);

const pktNow = () => new Date(Date.now() + 5 * 3600e3).toISOString().slice(0, 16);
const isDateTime = (v) => {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) return false;
  const date = new Date(`${v}:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(v);
};

async function readEvent(body = {}, { isNew }) {
  const errors = {};
  const text = (key, name, min, max) => {
    const value = one(body[key]);
    if (value.length < min || value.length > max) errors[key] = `${name} must be ${min} to ${max} characters.`;
    return value;
  };
  const event = {
    title: text('title', 'Title', 5, 150),
    description: text('description', 'Description', 20, 2000),
    organizer: text('organizer', 'Society or organizer name', 3, 120),
    venue: text('venue', 'Venue', 3, 150),
    type: one(body.type),
    start: one(body.start),
    end: one(body.end),
    deadline: one(body.deadline),
  };
  if (!TYPES.includes(event.type)) errors.type = 'Choose online, offline or hybrid.';

  const [[university]] = await query('SELECT university_id AS id FROM universities WHERE university_id = ?', [id(body.university)]);
  const [[category]] = await query('SELECT category_id AS id, slug FROM event_categories WHERE category_id = ?', [id(body.category)]);
  if (!university) errors.university = 'Choose a university.';
  if (!category) errors.category = 'Choose a category.';
  event.university = university?.id;
  event.category = category?.id;
  event.image = category && `/images/categories/${category.slug}.svg`;

  for (const key of ['start', 'end', 'deadline']) if (!isDateTime(event[key])) errors[key] = 'Enter a valid date and time.';
  if (!errors.start && isNew && event.start <= pktNow()) errors.start = 'The event must start in the future.';
  if (!errors.start && !errors.end && event.end <= event.start) errors.end = 'The end must be after the start.';
  if (!errors.end && !errors.deadline && event.deadline > event.end) errors.deadline = 'The deadline cannot be after the event ends.';

  event.capacity = Number(one(String(body.capacity ?? '')) || NaN);
  if (!Number.isInteger(event.capacity) || event.capacity < 1 || event.capacity > 100000) errors.capacity = 'Seats must be a whole number from 1 to 100000.';
  const price = one(String(body.price ?? ''));
  event.price = Number(price || 0);
  if (!/^(\d{1,6}(\.\d{1,2})?)?$/.test(price)) errors.price = 'Enter a price like 500, or 0 for free.';
  return { event, errors: Object.keys(errors).length ? errors : null };
}

const sqlDate = (value) => `${value.replace('T', ' ')}:00`;

async function organizerId(db, university, name) {
  await db.query('INSERT IGNORE INTO organizers (university_id, name) VALUES (?, ?)', [university, name]);
  const [[row]] = await db.query('SELECT organizer_id FROM organizers WHERE university_id = ? AND name = ?', [university, name]);
  return row.organizer_id;
}

router.get('/manage/events', wrap(async (req, res) => {
  const [rule, values] = ownRule(req.user);
  const where = [rule];
  const search = one(req.query.q).slice(0, 100);
  if (search) { where.push('(title LIKE ? OR university LIKE ?)'); values.push(like(search), like(search)); }
  if (['upcoming', 'ongoing', 'completed'].includes(req.query.status)) { where.push('status = ?'); values.push(req.query.status); }
  if (one(req.query.category)) { where.push('category_slug = ?'); values.push(one(req.query.category)); }
  const filter = where.join(' AND ');
  const page = id(req.query.page) || 1;
  const [[{ total }]] = await query(`SELECT COUNT(*) AS total FROM vw_events WHERE ${filter}`, values);
  const [events] = await query(
    `SELECT event_id, title, category, university, start_at, status, capacity, seats_left, registrations
     FROM vw_events WHERE ${filter} ORDER BY created_at DESC, event_id DESC LIMIT ? OFFSET ?`,
    [...values, PAGE_SIZE, (page - 1) * PAGE_SIZE]);
  res.json({ events, total, page, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) });
}));

router.get('/manage/events/:id', wrap(async (req, res) => {
  const [rule, values] = ownRule(req.user);
  const [[event]] = await query(`SELECT * FROM vw_events WHERE event_id = ? AND ${rule}`, [id(req.params.id), ...values]);
  if (!event) return fail(res, 404, 'Event not found in your events.');
  res.json({ event });
}));

router.post('/manage/events', writeLimit, wrap(async (req, res) => {
  const { event: e, errors } = await readEvent(req.body, { isNew: true });
  if (errors) return fail(res, 400, 'Please fix the highlighted fields.', { errors });
  const [result] = await pool.query(
    `INSERT INTO events (title, description, university_id, category_id, organizer_id, venue, start_at, end_at,
       registration_deadline, capacity, price, event_type, image_url, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [e.title, e.description, e.university, e.category, await organizerId(pool, e.university, e.organizer), e.venue,
      sqlDate(e.start), sqlDate(e.end), sqlDate(e.deadline), e.capacity, e.price, e.type, e.image, req.user.user_id]);
  res.status(201).json({ message: 'Event created.', eventId: result.insertId });
}));

router.put('/manage/events/:id', writeLimit, wrap(async (req, res) => {
  const { event: e, errors } = await readEvent(req.body, { isNew: false });
  if (errors) return fail(res, 400, 'Please fix the highlighted fields.', { errors });
  const [rule, values] = ownRule(req.user);
  const db = await pool.getConnection();
  try {
    await db.query('SET TRANSACTION ISOLATION LEVEL READ COMMITTED');
    await db.beginTransaction();
    // same row lock as sp_register_event, so nobody can register while the seats change
    const [[row]] = await db.query(`SELECT event_id, reserved_seats FROM events WHERE event_id = ? AND ${rule} FOR UPDATE`, [id(req.params.id), ...values]);
    if (!row) { await db.rollback(); return fail(res, 404, 'Event not found in your events.'); }
    const [[{ taken }]] = await db.query('SELECT COUNT(*) AS taken FROM event_registrations WHERE event_id = ?', [row.event_id]);
    const minimum = taken + row.reserved_seats;
    if (e.capacity < minimum) {
      await db.rollback();
      return fail(res, 400, 'Please fix the highlighted fields.', { errors: { capacity: `${minimum} seats are already taken, so seats cannot be lower.` } });
    }
    await db.query(
      `UPDATE events SET title = ?, description = ?, university_id = ?, category_id = ?, organizer_id = ?, venue = ?,
         start_at = ?, end_at = ?, registration_deadline = ?, capacity = ?, price = ?, event_type = ?, image_url = ? WHERE event_id = ?`,
      [e.title, e.description, e.university, e.category, await organizerId(db, e.university, e.organizer), e.venue,
        sqlDate(e.start), sqlDate(e.end), sqlDate(e.deadline), e.capacity, e.price, e.type, e.image, row.event_id]);
    await db.commit();
    res.json({ message: 'Event updated.' });
  } catch (error) {
    await db.rollback();
    throw error;
  } finally {
    db.release();
  }
}));

// An event that people registered for cannot be deleted: their registrations would disappear with it.
router.delete('/manage/events/:id', writeLimit, wrap(async (req, res) => {
  const [rule, values] = ownRule(req.user);
  const eventId = id(req.params.id);
  const [result] = await pool.query(
    `DELETE FROM events WHERE event_id = ? AND ${rule}
       AND NOT EXISTS (SELECT 1 FROM event_registrations r WHERE r.event_id = events.event_id)`, [eventId, ...values]);
  if (result.affectedRows) return res.json({ message: 'Event deleted.' });
  const [[event]] = await query(`SELECT registrations FROM vw_events WHERE event_id = ? AND ${rule}`, [eventId, ...values]);
  if (!event) return fail(res, 404, 'Event not found in your events.');
  return fail(res, 409, `This event has ${event.registrations} registration(s), so it cannot be deleted.`);
}));

module.exports = router;
