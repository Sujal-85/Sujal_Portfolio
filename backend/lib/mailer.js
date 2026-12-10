'use strict';
// Shared contact-form logic: validation, spam checks and sending with Nodemailer.
// Used by both the Express server (server.js) and the Vercel function (api/contact.js).
const nodemailer = require('nodemailer');

const LIMITS = { name: 100, email: 200, subject: 200, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

let transporter;
function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USERNAME, SMTP_PASSWORD } = process.env;
  if (!SMTP_HOST || !SMTP_USERNAME || !SMTP_PASSWORD) {
    throw new Error('SMTP is not configured: set SMTP_HOST, SMTP_USERNAME and SMTP_PASSWORD.');
  }
  const port = Number(SMTP_PORT || 587);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,        // 465 = SSL; 587 = STARTTLS
    requireTLS: port !== 465,
    auth: { user: SMTP_USERNAME, pass: SMTP_PASSWORD },
  });
  return transporter;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// Header fields must never contain line breaks (prevents header injection).
const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ').trim();

function validate(body) {
  const data = {};
  for (const key of Object.keys(LIMITS)) {
    const value = typeof body?.[key] === 'string' ? body[key].trim() : '';
    if (!value) return { error: 'Please fill in every field.' };
    if (value.length > LIMITS[key]) return { error: `The ${key} is too long.` };
    data[key] = value;
  }
  if (!EMAIL_RE.test(data.email)) return { error: 'Please enter a valid email address.' };
  return { data };
}

function isSpam(body) {
  // Honeypot: a hidden field real visitors never fill in.
  if (body && typeof body.company === 'string' && body.company.trim() !== '') return true;
  // Submitted faster than a human could type (form sends the time it was opened).
  const opened = Number(body?.ts);
  if (opened && Date.now() - opened < 2500) return true;
  return false;
}

function buildEmail({ name, email, subject, message }) {
  const from = process.env.SMTP_FROM || process.env.SMTP_USERNAME;
  const to = process.env.CONTACT_TO || process.env.TEST_ALERT_EMAIL_RECIPIENTS || from;
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#F2EFE9;font-family:Arial,Helvetica,sans-serif;color:#0E0E0E">
  <table role="presentation" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e3ded4">
    <tr><td style="background:#0E0E0E;color:#F2EFE9;padding:24px 28px;font-size:13px;letter-spacing:2px;text-transform:uppercase">
      <span style="color:#FF5B1F">&#9679;</span>&nbsp; New message · Portfolio</td></tr>
    <tr><td style="padding:28px">
      <p style="margin:0 0 4px;font-size:12px;color:#777;text-transform:uppercase;letter-spacing:1px">Subject</p>
      <p style="margin:0 0 20px;font-size:20px">${escapeHtml(subject)}</p>
      <p style="margin:0 0 4px;font-size:12px;color:#777;text-transform:uppercase;letter-spacing:1px">From</p>
      <p style="margin:0 0 20px;font-size:15px">${escapeHtml(name)} &lt;<a href="mailto:${escapeHtml(email)}" style="color:#FF5B1F">${escapeHtml(email)}</a>&gt;</p>
      <p style="margin:0 0 4px;font-size:12px;color:#777;text-transform:uppercase;letter-spacing:1px">Message</p>
      <p style="margin:0;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(message)}</p>
    </td></tr>
    <tr><td style="padding:16px 28px;border-top:1px solid #eee;font-size:12px;color:#777">Reply to this email to answer ${escapeHtml(name)} directly.</td></tr>
  </table></body></html>`;
  return {
    from: `"Portfolio Contact" <${from}>`,
    to,
    replyTo: `"${oneLine(name).replace(/"/g, '')}" <${oneLine(email)}>`,
    subject: `Portfolio: ${oneLine(subject)}`,
    text: `New message from your portfolio\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`,
    html,
  };
}

// Simple in-memory rate limit: 5 messages per IP per 10 minutes.
// (Per server instance — good enough for a portfolio form.)
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now(), windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
}

function allowedOrigin(origin) {
  const list = (process.env.ALLOWED_ORIGINS || 'https://portfolio.creoai.in')
    .split(',').map((s) => s.trim()).filter(Boolean);
  return origin && list.includes(origin) ? origin : null;
}

// Returns { status, body } so any framework can use it.
async function handleContact(body, ip) {
  if (isSpam(body)) return { status: 200, body: { success: true } }; // pretend success to bots
  if (rateLimited(ip || 'unknown')) {
    return { status: 429, body: { success: false, message: 'Too many messages. Please try again later.' } };
  }
  const { data, error } = validate(body);
  if (error) return { status: 400, body: { success: false, message: error } };
  try {
    await getTransporter().sendMail(buildEmail(data));
    return { status: 200, body: { success: true, message: 'Message sent.' } };
  } catch (err) {
    console.error('Contact mail failed:', err && err.message);
    return { status: 502, body: { success: false, message: 'Could not send right now.' } };
  }
}

module.exports = { handleContact, allowedOrigin, getTransporter, buildEmail, validate };
