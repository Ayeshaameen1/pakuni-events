// DEMO contact messages from the demo people (see seed-people.js). Added only once.
const MESSAGES = [
  ['account', 'Change my email address', 'I registered with my old email. How can I move my account to a new one?', 'Please create a new account with the new email. Your old registrations stay on the old account.'],
  ['event', 'Is lunch included?', 'I am coming to the hackathon from another city. Will lunch be provided on both days?', null],
  ['registration', 'Registered by mistake', 'I registered for the wrong workshop. Can you tell me how to cancel it?', 'Open My Registrations and choose Cancel registration before the event starts.'],
  ['other', 'Volunteer at events', 'I would like to volunteer at events on my campus. Who should I talk to?', null],
  ['event', 'Parking at the venue', 'Is there parking for visitors from other universities near the main auditorium?', null],
  ['account', 'Become an organizer', 'I am the president of our debating society. Can my account become an organizer account?', 'Yes. Send us your society name and an admin will change your role.'],
  ['registration', 'Registration code lost', 'I closed the page before I could write down my registration code. Where can I find it?', 'All your codes are listed on the My Registrations page.'],
  ['event', 'Wrong start time', 'The poster on campus says 9 AM but the website says 10 AM. Which one is correct?', null],
  ['other', 'Add my university', 'My campus is not in the university list. Can you add it please?', null],
  ['registration', 'Certificate for attendance', 'Will I receive a certificate after attending the workshop last week?', null],
  ['account', 'Wrong name on my profile', 'My name was spelled wrong when I signed up. How do I correct it?', 'You can change your name on the Profile page.'],
  ['other', 'Suggestion for the calendar', 'It would help if the calendar could show only the events of my own city.', null],
];

module.exports = async function seedMessages(db) {
  await db.query('USE pakuni_events');
  const [people] = await db.query("SELECT user_id FROM users WHERE email LIKE '%@demo.pakuni.invalid' AND role = 'student' ORDER BY user_id");
  const [[{ total }]] = await db.query('SELECT COUNT(*) AS total FROM contact_messages');
  if (people.length && total === 0) {
    for (const [i, [topic, subject, message, reply]] of MESSAGES.entries()) {
      await db.query(
        'INSERT INTO contact_messages (user_id, topic, subject, message, reply, status) VALUES (?, ?, ?, ?, ?, ?)',
        [people[i % people.length].user_id, topic, subject, message, reply, reply ? 'answered' : 'open']);
    }
  }
  const [[count]] = await db.query('SELECT COUNT(*) AS n FROM contact_messages');
  console.log(`Contact messages: ${count.n}`);
};
