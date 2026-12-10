'use strict';
// Vercel serverless function: POST /api/contact
const { handleContact, allowedOrigin } = require('../lib/mailer');

module.exports = async (req, res) => {
  const origin = allowedOrigin(req.headers.origin);
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') return res.status(origin ? 204 : 403).end();
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method not allowed.' });
  if (req.headers.origin && !origin) return res.status(403).json({ success: false, message: 'Origin not allowed.' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const result = await handleContact(body || {}, ip);
  return res.status(result.status).json(result.body);
};
