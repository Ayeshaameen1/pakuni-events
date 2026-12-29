const nodemailer = require('nodemailer');

const transport = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10000, // some campus networks block SMTP; do not leave the user waiting
    })
  : null;

module.exports = async function sendCode(email, code, purpose) {
  const subject = purpose === 'verify_email' ? 'Verify your PakUni Events email' : 'Reset your PakUni Events password';
  const print = () => console.log(`\n[DEV MODE] ${subject}\n  to: ${email}\n  code: ${code}\n`);
  if (!transport) return print();
  try {
    await transport.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject,
      text: `Your code is ${code}. It expires in 15 minutes.`,
    });
  } catch (error) {
    console.error('Email could not be sent:', error.message);
    // keeps a local demo going when the internet or SMTP fails; never print codes in production
    if (process.env.NODE_ENV !== 'production') print();
  }
};
