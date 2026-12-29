// MySQL 8 password login without TLS needs this flag; only allowed for a database on this computer.
const host = process.env.DB_HOST || '127.0.0.1';

module.exports = {
  host,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  allowPublicKeyRetrieval: ['127.0.0.1', 'localhost', '::1'].includes(host),
};
