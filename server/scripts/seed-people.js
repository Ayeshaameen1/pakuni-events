// DEMO people, registrations, saved events and reviews, so every main table has 10+ records.
// All people are invented. They have no password, so nobody can sign in as them. Safe to re-run.
const crypto = require('crypto');

const DOMAIN = 'demo.pakuni.invalid'; // .invalid addresses can never receive email
const PEOPLE = [
  ['Demo Bilal Raza', 'organizer'], ['Demo Sana Iqbal', 'organizer'], ['Demo Usama Tariq', 'organizer'],
  ['Demo Hira Naveed', 'student'], ['Demo Ali Hamza', 'student'], ['Demo Zainab Malik', 'student'],
  ['Demo Fahad Mehmood', 'student'], ['Demo Mahnoor Khan', 'student'], ['Demo Saad Farooq', 'student'],
  ['Demo Iqra Aslam', 'student'], ['Demo Danish Akram', 'student'], ['Demo Noor Fatima', 'student'],
  ['Demo Talha Yousaf', 'student'], ['Demo Rabia Shahid', 'student'], ['Demo Hassan Javed', 'student'],
];
const REVIEWS = [
  [5, 'Very well organised. The sessions started on time and the speakers were clear.'],
  [4, 'Good content and friendly volunteers. The hall was a little crowded.'],
  [3, 'Useful topics, but the registration desk was slow in the morning.'],
  [5, 'I learned a lot and met students from other universities.'],
  [4, 'Nice event. More hands-on time would make it even better.'],
  [2, 'The topic was interesting but the sound system kept failing.'],
];

module.exports = async function seedPeople(db) {
  await db.query('USE pakuni_events');
  const people = [];
  const [universities] = await db.query('SELECT university_id FROM universities ORDER BY university_id LIMIT 15');
  const [departments] = await db.query('SELECT department_id FROM departments ORDER BY department_id');
  for (const [i, [name, role]] of PEOPLE.entries()) {
    const email = `${name.toLowerCase().replace(/ /g, '.')}@${DOMAIN}`;
    await db.query(
      `INSERT INTO users (full_name, email, password_hash, role, university_id, department_id, student_id, is_verified)
       VALUES (?, ?, NULL, ?, ?, ?, ?, TRUE) ON DUPLICATE KEY UPDATE user_id = user_id`,
      [name, email, role, universities[i % universities.length].university_id, departments[i % departments.length].department_id, `DEMO-${100 + i}`]);
    const [[user]] = await db.query('SELECT user_id FROM users WHERE email = ?', [email]);
    people.push(user.user_id);
  }

  // the three demo organizers own the demo events
  await db.query('UPDATE events SET created_by = ELT(1 + event_id % 3, ?, ?, ?) WHERE is_demo AND created_by IS NULL', people.slice(0, 3));

  const students = people.slice(3);
  const [[{ seeded }]] = await db.query('SELECT COUNT(*) AS seeded FROM event_registrations WHERE user_id IN (?)', [students]);
  const [events] = await db.query(
    `SELECT event_id, status FROM vw_events WHERE is_demo AND seats_left >= 12
     ORDER BY status = 'upcoming', event_id LIMIT 60`);
  let n = 0;
  for (const [i, event] of (seeded ? [] : events).entries()) { // only once
    for (let k = 0; k < 1 + (i % 4); k += 1) {
      const user = students[(i * 5 + k * 7) % students.length];
      const code = `PK-${crypto.randomBytes(5).toString('hex').toUpperCase()}`.slice(0, 12);
      await db.query(
        `INSERT INTO event_registrations (event_id, user_id, registration_code) VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE registration_id = registration_id`, [event.event_id, user, code]);
      if (event.status !== 'upcoming' && k < 2) {
        const [rating, comment] = REVIEWS[n % REVIEWS.length];
        n += 1;
        await db.query(
          `INSERT INTO reviews (event_id, user_id, rating, comment) VALUES (?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE review_id = review_id`, [event.event_id, user, rating, comment]);
      }
      await db.query('INSERT IGNORE INTO saved_events (user_id, event_id) VALUES (?, ?)', [students[(i + k) % students.length], event.event_id]);
    }
  }
  const [[c]] = await db.query(
    `SELECT (SELECT COUNT(*) FROM users) AS u, (SELECT COUNT(*) FROM event_registrations) AS r,
       (SELECT COUNT(*) FROM reviews) AS v, (SELECT COUNT(*) FROM saved_events) AS s`);
  console.log(`Users: ${c.u} | Registrations: ${c.r} | Reviews: ${c.v} | Saved: ${c.s}`);
};
