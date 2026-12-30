// Seeds universities, categories and DEMO events. Safe to re-run: no duplicates.
// Demo event dates are relative to today; re-running refreshes them for demo events
// that no real user has registered for, so the demo never looks stale.
const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', '..', 'database', 'data');
const lines = (file) => fs.readFileSync(path.join(dataDir, file), 'utf8')
  .split(/\r?\n/).filter((line) => line && !line.startsWith('#'));

// Names used by the Sprint 1 seed -> corrected names (IDs stay the same)
const RENAMES = {
  'UMT (Lahore)': 'University of Management and Technology (UMT)',
  'FAST-NUCES (Lahore / Islamabad / Karachi)': 'FAST-NUCES, Lahore Campus',
  'LUMS (Lahore)': 'Lahore University of Management Sciences (LUMS)',
  'NUST (Islamabad / Rawalpindi)': 'National University of Sciences and Technology (NUST)',
  'COMSATS University': 'COMSATS University Islamabad',
  'UET Lahore': 'University of Engineering and Technology (UET), Lahore',
  'GCU Lahore': 'Government College University (GCU), Lahore',
};

const VENUES = {
  sports: 'Sports Complex', cricket: 'Cricket Ground', football: 'Football Ground', esports: 'Gaming Lab',
  'cultural-festivals': 'Central Lawn', photography: 'Media Studio', 'art-design': 'Art Studio',
  robotics: 'Robotics Lab', 'career-fairs': 'Exhibition Hall', 'science-exhibitions': 'Exhibition Hall',
  debates: 'Seminar Hall', seminars: 'Seminar Hall', conferences: 'Main Auditorium',
};
const ONLINE_OK = ['artificial-intelligence', 'machine-learning', 'web-development', 'software-engineering',
  'cybersecurity', 'data-science', 'coding-competitions', 'internship-sessions', 'workshops', 'seminars'];

// 'YYYY-MM-DD HH:mm:00' in Pakistan time
function pkt(daysFromNow, hour) {
  const date = new Date(Date.now() + 5 * 3600e3 + daysFromNow * 86400e3);
  return `${date.toISOString().slice(0, 10)} ${String(hour).padStart(2, '0')}:00:00`;
}

module.exports = async function seed(db) {
  await db.query('USE pakuni_events');
  await db.beginTransaction();
  try {
    for (const [from, to] of Object.entries(RENAMES)) {
      await db.query(
        `UPDATE universities SET name = ? WHERE name = ?
           AND NOT EXISTS (SELECT 1 FROM (SELECT name FROM universities) x WHERE x.name = ?)`, [to, from, to]);
    }
    const universityIds = [];
    for (const line of lines('universities.txt')) {
      const [name, city, sector] = line.split('|');
      await db.query(
        `INSERT INTO universities (name, city, sector) VALUES (?, ?, ?) AS new
         ON DUPLICATE KEY UPDATE city = new.city, sector = new.sector`,
        [name, city, sector === 'U' ? 'public' : 'private']);
      const [[row]] = await db.query('SELECT university_id FROM universities WHERE name = ?', [name]);
      universityIds.push(row.university_id);
    }

    let category; let index = 0; let inCategory = 0;
    for (const line of lines('events.txt')) {
      if (line.startsWith('=')) {
        const [name, slug] = line.slice(1).split('|').map((part) => part.trim());
        await db.query('INSERT IGNORE INTO event_categories (name, slug) VALUES (?, ?)', [name, slug]);
        const [[row]] = await db.query('SELECT category_id FROM event_categories WHERE slug = ?', [slug]);
        category = { id: row.category_id, name, slug };
        inCategory = 0;
        continue;
      }
      const [title, description] = line.split('|');
      const i = index++;
      const k = inCategory++;
      // every 2nd event goes to one of the first 30 (major) universities, the rest spread out
      const university = i % 2 === 0 ? universityIds[(i / 2) % 30] : universityIds[30 + ((i * 7) % (universityIds.length - 30))];
      const organizer = `Demo ${category.name} Society`;
      await db.query('INSERT IGNORE INTO organizers (university_id, name) VALUES (?, ?)', [university, organizer]);
      const [[org]] = await db.query('SELECT organizer_id FROM organizers WHERE university_id = ? AND name = ?', [university, organizer]);

      // per category: 1 completed, 1 ongoing, 6 upcoming
      let start; let end; let deadline;
      if (k === 0) {
        const ago = 10 + (i % 80);
        [start, end, deadline] = [pkt(-ago, 10), pkt(-ago, 17), pkt(-ago - 3, 23)];
      } else if (k === 1) {
        [start, end, deadline] = [pkt(-2, 9), pkt(20 + (i % 15), 18), pkt(i % 2 ? 7 : -3, 23)];
      } else {
        const ahead = 4 + ((i * 11) % 110);
        const length = ['hackathons', 'conferences', 'cultural-festivals'].includes(category.slug) ? 1 : 0;
        const hour = 9 + (i % 6);
        [start, end, deadline] = [pkt(ahead, hour), pkt(ahead + length, hour + 4), pkt(ahead - 2, 23)];
      }

      const type = ONLINE_OK.includes(category.slug) ? ['offline', 'online', 'hybrid'][i % 3] : (i % 11 === 0 ? 'hybrid' : 'offline');
      const venue = type === 'online' ? 'Online (link shared with registrants)' : `${VENUES[category.slug] || 'Computing Block'}, campus`;
      const price = i % 3 === 0 ? [300, 500, 800, 1200][i % 4] : 0;
      const capacity = [30, 50, 80, 120, 200, 400][i % 6];
      const reserved = i % 29 === 5 ? capacity : Math.floor(capacity * ((i * 13) % 70) / 100);

      await db.query(
        `INSERT INTO events (seed_key, title, description, university_id, category_id, organizer_id, venue,
           start_at, end_at, registration_deadline, capacity, reserved_seats, price, event_type, image_url,
           is_featured, is_demo, view_count, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE, ?, UTC_TIMESTAMP() - INTERVAL ? HOUR)
         ON DUPLICATE KEY UPDATE event_id = event_id`,
        [`demo-${category.slug}-${k + 1}`, title, `${description} This is a demo listing created for testing; it is not a real announcement.`,
          university, category.id, org.organizer_id, venue, start, end, deadline, capacity, reserved, price, type,
          `/images/categories/${category.slug}.svg`, i % 17 === 2, (i * 37) % 500, 200 - i]);
      await db.query(
        `UPDATE events SET start_at = ?, end_at = ?, registration_deadline = ?
         WHERE seed_key = ? AND is_demo AND NOT EXISTS (
             SELECT 1 FROM event_registrations r JOIN users u ON u.user_id = r.user_id
             WHERE r.event_id = events.event_id AND u.email NOT LIKE '%@demo.pakuni.invalid')`,
        [start, end, deadline, `demo-${category.slug}-${k + 1}`]);
    }
    await db.commit();
  } catch (error) {
    await db.rollback();
    throw error;
  }
  const [[count]] = await db.query(
    'SELECT (SELECT COUNT(*) FROM universities) AS u, (SELECT COUNT(*) FROM events) AS e, (SELECT COUNT(*) FROM event_categories) AS c');
  console.log(`Universities: ${count.u} | Events: ${count.e} | Categories: ${count.c}`);
};
