// Real numbers only: everything on the dashboard is counted from the database on each request.
const express = require('express');
const { query, signedIn, wrap } = require('./http');

const router = express.Router();
const row = async (sql, values) => (await query(sql, values))[0][0];
const rows = async (sql, values) => (await query(sql, values))[0];

// Public totals for the About page
router.get('/stats', wrap(async (req, res) => {
  res.json(await row(`SELECT (SELECT COUNT(*) FROM universities) AS universities, (SELECT COUNT(*) FROM events) AS events,
    (SELECT COUNT(*) FROM users WHERE is_verified) AS users, (SELECT COUNT(*) FROM event_registrations) AS registrations`));
}));

router.get('/dashboard', signedIn, wrap(async (req, res) => {
  const me = req.user.user_id;
  const { role } = req.user;
  const data = { role };

  data.mine = await row(
    `SELECT (SELECT COUNT(*) FROM event_registrations WHERE user_id = ?) AS registrations,
       (SELECT COUNT(*) FROM event_registrations r JOIN vw_events v USING (event_id) WHERE r.user_id = ? AND v.status = 'upcoming') AS upcoming,
       (SELECT COUNT(*) FROM saved_events WHERE user_id = ?) AS saved,
       (SELECT COUNT(*) FROM reviews WHERE user_id = ?) AS reviews`, [me, me, me, me]);
  data.next = await rows(
    `SELECT v.event_id, v.title, v.university, v.start_at FROM event_registrations r JOIN vw_events v USING (event_id)
     WHERE r.user_id = ? AND v.status = 'upcoming' ORDER BY v.start_at LIMIT 5`, [me]);

  if (role === 'organizer') {
    data.organizer = await row(
      `SELECT COUNT(*) AS events, COALESCE(SUM(status = 'upcoming'), 0) AS upcoming, COALESCE(SUM(registrations), 0) AS registrations,
         (SELECT ROUND(AVG(r.rating), 1) FROM reviews r JOIN events e USING (event_id) WHERE e.created_by = ?) AS rating
       FROM vw_events WHERE created_by = ?`, [me, me]);
    data.topEvents = await rows(
      `SELECT event_id, title, registrations, seats_left, capacity FROM vw_events WHERE created_by = ?
       ORDER BY registrations DESC, event_id DESC LIMIT 5`, [me]);
  }
  if (role === 'admin') {
    data.admin = await row(
      `SELECT (SELECT COUNT(*) FROM users) AS users, (SELECT COUNT(*) FROM events) AS events,
         (SELECT COUNT(*) FROM event_registrations) AS registrations, (SELECT COUNT(*) FROM reviews) AS reviews`);
    data.roles = await rows('SELECT role AS name, COUNT(*) AS total FROM users GROUP BY role ORDER BY total DESC');
    data.statuses = await rows('SELECT status AS name, COUNT(*) AS total FROM vw_events GROUP BY status ORDER BY total DESC');
    data.categories = await rows(
      `SELECT c.name, COUNT(r.registration_id) AS total FROM event_categories c
       JOIN events e USING (category_id) JOIN event_registrations r USING (event_id)
       GROUP BY c.category_id, c.name ORDER BY total DESC, c.name LIMIT 5`);
    data.latest = await rows(
      `SELECT r.registration_id, u.full_name, e.event_id, e.title FROM event_registrations r
       JOIN users u USING (user_id) JOIN events e USING (event_id) ORDER BY r.registration_id DESC LIMIT 5`);
  }
  res.json(data);
}));

module.exports = router;
