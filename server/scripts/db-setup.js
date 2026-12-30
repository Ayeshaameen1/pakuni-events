// Runs the SQL files without needing the mysql command line tool.
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

// DELIMITER is a Workbench/CLI command, not SQL, so split on it here.
function statements(sql) {
  const out = [];
  let delimiter = ';';
  let buffer = '';
  for (const line of sql.split(/\r?\n/)) {
    const match = line.match(/^DELIMITER\s+(\S+)/i);
    if (match) { delimiter = match[1]; continue; }
    if (line.trim().startsWith('--')) continue;
    buffer += line + '\n';
    if (line.trimEnd().endsWith(delimiter)) {
      const statement = buffer.trim().slice(0, -delimiter.length).trim();
      if (statement) out.push(statement);
      buffer = '';
    }
  }
  return out;
}

(async () => {
  const connection = await mysql.createConnection(require('../src/db-config'));
  const run = async (file) => {
    const sql = fs.readFileSync(path.join(__dirname, '..', '..', 'database', file), 'utf8');
    for (const statement of statements(sql)) await connection.query(statement);
    console.log('OK', file);
  };
  await run('01_schema.sql');
  await require('./migrate')(connection);
  console.log('OK migration');
  for (const file of ['02_routines.sql', '03_seed.sql', '04_events.sql']) await run(file);
  await require('./migrate-events')(connection);
  console.log('OK Sprint 2 columns');
  await run('05_event_routines.sql');
  await run('06_reviews.sql');
  await run('07_contact_messages.sql');
  await require('./seed')(connection);
  await require('./seed-people')(connection);
  await require('./seed-messages')(connection);
  await connection.end();
  console.log('Database pakuni_events is ready.');
})().catch((error) => {
  console.error('Database setup failed:', error.message);
  process.exit(1);
});
