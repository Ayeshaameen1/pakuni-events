// Small helpers shared by every API file
const { rateLimit } = require('express-rate-limit');
const pool = require('./db');
const { sessionUser } = require('./auth');

const fail = (res, status, message, extra) => res.status(status).json({ message, ...extra });
const wrap = (handler) => (req, res, next) => handler(req, res, next).catch(next);
const id = (value) => (/^[1-9]\d{0,8}$/.test(value) ? Number(value) : null);
const one = (value) => (typeof value === 'string' ? value.trim() : '');
const like = (value) => `%${value.replace(/[\\%_]/g, '\\$&')}%`;

// DATETIMEs are Pakistan time; send them as plain strings so no timezone shifting happens
const query = (sql, values) => pool.query({ sql, dateStrings: true }, values);

const signedIn = wrap(async (req, res, next) => {
  req.user = await sessionUser(req);
  if (!req.user) return fail(res, 401, 'Please sign in first.');
  next();
});

// Use after signedIn: allow('organizer', 'admin')
const allow = (...roles) => (req, res, next) => (
  roles.includes(req.user.role) ? next() : fail(res, 403, 'Your account does not have access to this.'));

const writeLimit = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 300, message: { message: 'Too many requests. Please wait a few minutes.' },
});

module.exports = { fail, wrap, id, one, like, query, signedIn, allow, writeLimit };
