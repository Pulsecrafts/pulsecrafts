// PulseCrafts Level-3 visitor intelligence.
// IP + approximate geo come from Vercel request headers in production:
// x-forwarded-for, x-vercel-ip-country, x-vercel-ip-country-region,
// x-vercel-ip-city, x-vercel-ip-latitude/longitude, x-vercel-ip-timezone.
// Storage: in-memory (per instance) + log + optional VISIT_WEBHOOK_URL.
// Client only calls this after cookie consent. No fingerprinting, no precise GPS.
const store = globalThis.__pcVisits || (globalThis.__pcVisits = []);
const clean = (v, n = 300) => String(v ?? '').slice(0, n).trim();
const dec = v => { try { return decodeURIComponent(v || ''); } catch { return v || ''; } };
function isAdmin(req) {
  const pw = process.env.ADMIN_PASSWORD;
  return Boolean(pw) && req.headers['x-admin-password'] === pw;
}
export default async function handler(req, res) {
  if (req.method === 'POST') {
    const b = req.body || {}, h = req.headers;
    const visit = {
      id: clean(b.sessionId, 80) || Date.now().toString(36),
      ip: clean((h['x-forwarded-for'] || h['x-real-ip'] || '').split(',')[0], 60) || 'Available in production',
      country: clean(h['x-vercel-ip-country'], 10),
      region: clean(dec(h['x-vercel-ip-country-region']), 80),
      city: clean(dec(h['x-vercel-ip-city']), 80),
      latitude: clean(h['x-vercel-ip-latitude'], 30),
      longitude: clean(h['x-vercel-ip-longitude'], 30),
      timezone: clean(dec(h['x-vercel-ip-timezone']) || b.timezone, 60),
      userAgent: clean(h['user-agent'], 300),
      device: clean(b.device, 120), browser: clean(b.browser, 60), os: clean(b.os, 60),
      language: clean(b.language, 30), screen: clean(b.screen, 30),
      referrer: clean(b.referrer, 300), source: clean(b.source, 120) || 'Direct',
      utm: clean(b.utm, 300), landingPage: clean(b.landingPage, 300),
      pages: Array.isArray(b.pages) ? b.pages.slice(0, 50).map(p => clean(p, 200)) : [],
      durationSec: Math.min(Number(b.durationSec) || 0, 86400),
      returning: Boolean(b.returning),
      firstSeenAt: clean(b.firstSeenAt, 40), lastSeenAt: new Date().toISOString()
    };
    const i = store.findIndex(v => v.id === visit.id);
    if (i >= 0) store[i] = { ...store[i], ...visit, firstSeenAt: store[i].firstSeenAt || visit.firstSeenAt };
    else { store.unshift(visit); if (store.length > 2000) store.length = 2000; }
    console.log('PulseCrafts visit', JSON.stringify(visit));
    if (process.env.VISIT_WEBHOOK_URL) {
      try {
        await fetch(process.env.VISIT_WEBHOOK_URL, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'visit', visit })
        });
      } catch (e) { console.error('visit webhook failed', e.message); }
    }
    return res.status(200).json({ ok: true });
  }
  if (req.method === 'GET') {
    if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ ok: false, error: 'ADMIN_PASSWORD env not set on Vercel.' });
    if (!isAdmin(req)) return res.status(401).json({ ok: false, error: 'Invalid admin password.' });
    return res.status(200).json({ ok: true, visits: store });
  }
  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
