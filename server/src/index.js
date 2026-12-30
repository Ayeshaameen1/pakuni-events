const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const pool = require('./db');

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('Set JWT_SECRET (32+ characters) in server/.env');
  process.exit(1);
}

const app = express();
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ api: 'ok', database: 'ok' });
  } catch (error) {
    res.status(503).json({ api: 'ok', database: error.code });
  }
});
app.use('/api/auth', require('./auth'));
app.use('/api', require('./events'));
app.use('/api', require('./profile'));
app.use('/api', require('./admin'));
app.use('/api', require('./manage-events'));
app.use('/api', require('./registrations'));
app.use('/api', require('./reviews'));
app.use('/api', require('./dashboard'));
app.use('/api', require('./contact'));
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: error.status ? 'Invalid request.' : 'Server error. Check the server terminal.' });
});

const port = Number(process.env.PORT || 5000);
app.listen(port, '127.0.0.1', () => console.log(`API running on http://localhost:${port}`));
