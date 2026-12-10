'use strict';
// Express server for the contact API (use on Render, Railway, a VPS, or locally).
// For Vercel, the same logic runs from api/contact.js instead.
require('dotenv').config();
const express = require('express');
const { handleContact, allowedOrigin, getTransporter } = require('./lib/mailer');

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));

app.use('/api/contact', (req, res, next) => {
  const origin = allowedOrigin(req.headers.origin);
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') return res.sendStatus(origin ? 204 : 403);
  if (req.headers.origin && !origin) return res.status(403).json({ success: false, message: 'Origin not allowed.' });
  next();
});

app.post('/api/contact', async (req, res) => {
  const result = await handleContact(req.body || {}, req.ip);
  res.status(result.status).json(result.body);
});

app.get('/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Contact API on http://localhost:${PORT}`);
  getTransporter().verify()
    .then(() => console.log('SMTP connection OK'))
    .catch((e) => console.error('SMTP check failed:', e.message));
});
