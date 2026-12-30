// Gives an existing account the admin role: npm run make-admin -- someone@example.com
// The website itself never lets anyone register as admin.
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env'), quiet: true });
const mysql = require('mysql2/promise');

(async () => {
  const email = (process.argv[2] || '').trim().toLowerCase();
  if (!email) throw new Error('Write the email too: npm run make-admin -- someone@example.com');
  const db = await mysql.createConnection({ ...require('../src/db-config'), database: process.env.DB_NAME || 'pakuni_events' });
  const [result] = await db.query("UPDATE users SET role = 'admin' WHERE email = ? AND is_verified", [email]);
  await db.end();
  if (!result.affectedRows) throw new Error(`No verified account with the email ${email}. Sign up on the website first.`);
  console.log(`${email} is now an admin. Refresh the website.`);
})().catch((error) => {
  console.error(error.message || error.code);
  process.exit(1);
});
