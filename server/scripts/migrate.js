// Upgrades a Sprint 1 database in place. Every step checks first, so it is safe to re-run.
// Nothing is dropped and no user row is deleted.
async function column(db, table, name) {
  const [rows] = await db.query(
    `SELECT IS_NULLABLE AS nullable, CHARACTER_MAXIMUM_LENGTH AS length FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = 'pakuni_events' AND TABLE_NAME = ? AND COLUMN_NAME = ?`, [table, name]);
  return rows[0];
}

module.exports = async function migrate(db) {
  await db.query('USE pakuni_events');
  if ((await column(db, 'universities', 'name')).length < 150) {
    await db.query('ALTER TABLE universities MODIFY name VARCHAR(150) NOT NULL');
  }
  if (!(await column(db, 'universities', 'sector'))) {
    await db.query("ALTER TABLE universities ADD COLUMN sector ENUM('public','private') NULL");
  }
  // Google-only accounts have no password
  if ((await column(db, 'users', 'password_hash')).nullable === 'NO') {
    await db.query('ALTER TABLE users MODIFY password_hash CHAR(60) NULL');
  }
  if (!(await column(db, 'users', 'google_sub'))) {
    await db.query('ALTER TABLE users ADD COLUMN google_sub VARCHAR(255) CHARACTER SET ascii COLLATE ascii_bin NULL UNIQUE');
  }
};
