// Sprint 2 columns. Runs after 04_events.sql; every step checks first, so it is safe to re-run.
async function missing(db, table, column) {
  const [rows] = await db.query(
    `SELECT 1 FROM information_schema.COLUMNS
     WHERE TABLE_SCHEMA = 'pakuni_events' AND TABLE_NAME = ? AND COLUMN_NAME = ?`, [table, column]);
  return rows.length === 0;
}

module.exports = async function migrateEvents(db) {
  await db.query('USE pakuni_events');
  // who owns an event: organizers may only change their own
  if (await missing(db, 'events', 'created_by')) {
    await db.query(`ALTER TABLE events ADD COLUMN created_by INT UNSIGNED NULL,
      ADD CONSTRAINT fk_event_creator FOREIGN KEY (created_by) REFERENCES users(user_id) ON DELETE SET NULL`);
  }
  // details a user can edit after registering
  if (await missing(db, 'event_registrations', 'note')) {
    await db.query('ALTER TABLE event_registrations ADD COLUMN phone VARCHAR(20) NULL, ADD COLUMN note VARCHAR(300) NULL');
  }
};
