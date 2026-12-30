// Core feature 3: reviews. Registered users can review an event once it has started.
const express = require('express');
const pool = require('./db');
const { sessionUser } = require('./auth');
const { fail, id, one, query, signedIn, wrap, writeLimit } = require('./http');

const router = express.Router();

function readReview(body = {}) {
  const rating = Number(body.rating);
  const comment = one(body.comment);
  const errors = {};
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.rating = 'Choose a rating from 1 to 5.';
  if (comment.length < 5 || comment.length > 500) errors.comment = 'Write 5 to 500 characters.';
  return { rating, comment, errors: Object.keys(errors).length ? errors : null };
}

router.get('/events/:id/reviews', wrap(async (req, res) => {
  const eventId = id(req.params.id);
  const user = await sessionUser(req);
  const [[event]] = await query('SELECT status FROM vw_events WHERE event_id = ?', [eventId]);
  if (!event) return fail(res, 404, 'Event not found.');
  const [reviews] = await query(
    `SELECT r.review_id, r.rating, r.comment, r.created_at, u.full_name AS name, r.user_id = ? AS mine
     FROM reviews r JOIN users u ON u.user_id = r.user_id
     WHERE r.event_id = ? ORDER BY mine DESC, r.created_at DESC, r.review_id DESC`, [user?.user_id || 0, eventId]);
  const [[summary]] = await query('SELECT COUNT(*) AS total, ROUND(AVG(rating), 1) AS average FROM reviews WHERE event_id = ?', [eventId]);
  let registered = false;
  if (user) {
    const [rows] = await query('SELECT 1 FROM event_registrations WHERE event_id = ? AND user_id = ?', [eventId, user.user_id]);
    registered = rows.length > 0;
  }
  const started = event.status !== 'upcoming';
  res.json({
    reviews, total: summary.total, average: summary.average, started, isAdmin: user?.role === 'admin',
    canAdd: registered && started && !reviews.some((r) => r.mine),
  });
}));

router.post('/events/:id/reviews', writeLimit, signedIn, wrap(async (req, res) => {
  const { rating, comment, errors } = readReview(req.body);
  if (errors) return fail(res, 400, 'Please fix the highlighted fields.', { errors });
  const eventId = id(req.params.id);
  const [[event]] = await query(
    `SELECT v.status FROM vw_events v JOIN event_registrations r ON r.event_id = v.event_id AND r.user_id = ?
     WHERE v.event_id = ?`, [req.user.user_id, eventId]);
  if (!event) return fail(res, 403, 'Only people registered for this event can review it.');
  if (event.status === 'upcoming') return fail(res, 409, 'You can review this event after it starts.');
  try {
    await pool.query('INSERT INTO reviews (event_id, user_id, rating, comment) VALUES (?, ?, ?, ?)', [eventId, req.user.user_id, rating, comment]);
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') return fail(res, 409, 'You already reviewed this event. Edit your review instead.');
    throw error;
  }
  res.status(201).json({ message: 'Review added.' });
}));

// Only the author can edit
router.put('/reviews/:id', writeLimit, signedIn, wrap(async (req, res) => {
  const { rating, comment, errors } = readReview(req.body);
  if (errors) return fail(res, 400, 'Please fix the highlighted fields.', { errors });
  const [result] = await pool.query('UPDATE reviews SET rating = ?, comment = ? WHERE review_id = ? AND user_id = ?',
    [rating, comment, id(req.params.id), req.user.user_id]);
  if (!result.affectedRows) return fail(res, 404, 'Review not found in your reviews.');
  res.json({ message: 'Review updated.' });
}));

// The author, or an admin removing a bad review
router.delete('/reviews/:id', writeLimit, signedIn, wrap(async (req, res) => {
  const [result] = await pool.query('DELETE FROM reviews WHERE review_id = ? AND (user_id = ? OR ?)',
    [id(req.params.id), req.user.user_id, req.user.role === 'admin']);
  if (!result.affectedRows) return fail(res, 404, 'Review not found in your reviews.');
  res.json({ message: 'Review deleted.' });
}));

module.exports = router;
