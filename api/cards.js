const { randomBytes } = require('node:crypto');
const { put, get } = require('@vercel/blob');

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 10;
const recent = new Map();

function json(res, status, body) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.status(status).json(body);
}

function cleanString(value, max) {
  return String(value ?? '').slice(0, max);
}

function cleanColor(value, fallback) {
  return /^#[0-9a-f]{6}$/i.test(String(value || '')) ? value : fallback;
}

function cleanCard(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const card = {
    to: cleanString(input.to, 40),
    m: cleanString(input.m, 280),
    f: cleanString(input.f, 40),
    gt: cleanString(input.gt, 120),
    gc: cleanString(input.gc, 20),
    u: cleanString(input.u, 60),
    v: '',
    st: cleanString(input.st, 60),
    cb: cleanColor(input.cb, '#2e2230'),
    cb2: cleanColor(input.cb2, '#4a3347'),
    ca: cleanColor(input.ca, '#f0c987'),
    ct: cleanColor(input.ct, '#f7efe6'),
    t: Number.isInteger(Number(input.t)) && Number(input.t) >= 0 && Number(input.t) <= 10 ? Number(input.t) : 0,
    fn: [0, 1, 2].includes(Number(input.fn)) ? Number(input.fn) : 0,
    g: ['none', 'scratch', 'tap', 'pass'].includes(input.g) ? input.g : 'none',
    snd: input.snd ? 1 : 0,
    p: typeof input.p === 'string' ? input.p : ''
  };

  if (input.v) {
    try {
      const url = new URL(String(input.v));
      if (url.protocol === 'https:' && /(^|\.)((youtube\.com)|(youtu\.be)|(vimeo\.com))$/i.test(url.hostname)) {
        card.v = url.href.slice(0, 500);
      }
    } catch {}
  }

  if (card.p && (!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(card.p) || card.p.length > 500000)) {
    return null;
  }
  return card;
}

function rateAllowed(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter(time => now - time < WINDOW_MS);
  if (hits.length >= MAX_PER_IP) return false;
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) {
    for (const [key, values] of recent) {
      if (!values.length || now - values[values.length - 1] >= WINDOW_MS) recent.delete(key);
    }
  }
  return true;
}

module.exports = async function handler(req, res) {
  if (req.method === 'POST') {
    const forwarded = String(req.headers['x-forwarded-for'] || '');
    const ip = (forwarded.split(',')[0] || 'unknown').trim();
    if (!rateAllowed(ip)) return json(res, 429, { error: 'Too many cards from this connection. Please try again later.' });

    const card = cleanCard(req.body && req.body.card);
    if (!card) return json(res, 400, { error: 'Card data is invalid or the photo is too large.' });

    const payload = JSON.stringify(card);
    if (Buffer.byteLength(payload, 'utf8') > 550000) {
      return json(res, 413, { error: 'This card is too large. Please use a smaller photo.' });
    }

    const id = randomBytes(16).toString('base64url');
    try {
      await put('cards/' + id + '.json', payload, {
        access: 'private',
        addRandomSuffix: false,
        contentType: 'application/json; charset=utf-8',
        ttlDays: 30
      });
      return json(res, 201, { id, expiresInDays: 30 });
    } catch {
      return json(res, 503, { error: 'Card sharing is temporarily unavailable. Your card is still here; please try again later.' });
    }
  }

  if (req.method === 'GET') {
    const id = String(req.query.id || '');
    if (!/^[A-Za-z0-9_-]{22}$/.test(id)) return json(res, 400, { error: 'Invalid card link.' });
    try {
      const blob = await get('cards/' + id + '.json', { access: 'private' });
      if (!blob || blob.statusCode !== 200 || !blob.stream) return json(res, 404, { error: 'This card link has expired or does not exist.' });
      const data = await new Response(blob.stream).json();
      return json(res, 200, { card: data });
    } catch {
      return json(res, 404, { error: 'This card link has expired or does not exist.' });
    }
  }

  res.setHeader('Allow', 'GET, POST');
  return json(res, 405, { error: 'Method not allowed.' });
};

module.exports.config = {
  api: {
    bodyParser: { sizeLimit: '600kb' }
  }
};
