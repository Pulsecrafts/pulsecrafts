// PulseCrafts lead capture + admin read.
// Storage: in-memory (per serverless instance) + console log + optional webhook/email.
// For durable storage set LEAD_WEBHOOK_URL (CRM/Zapier/Make/Sheets) and/or
// RESEND_API_KEY + LEAD_TO_EMAIL. Admin reads require ADMIN_PASSWORD env.
const store = globalThis.__pcLeads || (globalThis.__pcLeads = []);
const clean = (v, n = 500) => String(v ?? '').slice(0, n).trim();
function isAdmin(req) {
  const pw = process.env.ADMIN_PASSWORD;
  return Boolean(pw) && req.headers['x-admin-password'] === pw;
}
async function notify(lead) {
  const jobs = [];
  if (process.env.LEAD_WEBHOOK_URL) jobs.push(fetch(process.env.LEAD_WEBHOOK_URL, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'lead', lead })
  }).catch(e => console.error('lead webhook failed', e.message)));
  if (process.env.RESEND_API_KEY && process.env.LEAD_TO_EMAIL) jobs.push(fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_FROM_EMAIL || 'PulseCrafts <onboarding@resend.dev>',
      to: [process.env.LEAD_TO_EMAIL],
      subject: `New PulseCrafts lead: ${lead.service} — ${lead.name}`,
      text: Object.entries(lead).map(([k, v]) => `${k}: ${v}`).join('\n')
    })
  }).catch(e => console.error('lead email failed', e.message)));
  await Promise.allSettled(jobs);
}
export default async function handler(req, res) {
  if (req.method === 'POST') {
    const b = req.body || {};
    if (b.website) return res.status(200).json({ ok: true }); // honeypot
    const lead = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      name: clean(b.name, 120), email: clean(b.email, 160), phone: clean(b.phone, 40),
      company: clean(b.company, 160), service: clean(b.service, 80) || 'General enquiry',
      message: clean(b.message, 2000), source: clean(b.source, 300),
      utm: clean(b.utm, 300), page: clean(b.page, 300),
      status: 'New', createdAt: new Date().toISOString(),
      ip: clean((req.headers['x-forwarded-for'] || '').split(',')[0], 60),
      country: clean(req.headers['x-vercel-ip-country'], 10)
    };
    if (!lead.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email))
      return res.status(400).json({ ok: false, error: 'Name and a valid email are required.' });
    store.unshift(lead); if (store.length > 1000) store.length = 1000;
    console.log('New PulseCrafts lead', JSON.stringify(lead));
    await notify(lead);
    return res.status(200).json({ ok: true, id: lead.id });
  }
  if (req.method === 'GET') {
    if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ ok: false, error: 'ADMIN_PASSWORD env not set on Vercel.' });
    if (!isAdmin(req)) return res.status(401).json({ ok: false, error: 'Invalid admin password.' });
    return res.status(200).json({ ok: true, leads: store });
  }
  if (req.method === 'PATCH') {
    if (!isAdmin(req)) return res.status(401).json({ ok: false, error: 'Invalid admin password.' });
    const lead = store.find(l => l.id === (req.body || {}).id);
    if (!lead) return res.status(404).json({ ok: false, error: 'Lead not found (in-memory store may have reset).' });
    lead.status = clean(req.body.status, 40) || lead.status;
    return res.status(200).json({ ok: true, lead });
  }
  return res.status(405).json({ ok: false, error: 'Method not allowed' });
}
