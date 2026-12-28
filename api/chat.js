// Pulse AI — Level 4 chatbot backend.
// Rule-based intent matching, server-side. No external API key required
// (OPENAI_API_KEY / ANTHROPIC_API_KEY are intentionally not needed).
// Never invents prices, clients, metrics or guarantees.
const clean = (v, n = 1000) => String(v ?? '').slice(0, n).trim();

const SERVICES = {
  staffing: {
    label: 'Staffing Services',
    reply: 'Our Staffing Services cover IT and non-IT hiring for India + USA — screened shortlists with scorecards, not resume dumps. Tell me the role(s) you are hiring for, and I can start a free shortlist audit.',
  },
  cloud: {
    label: 'Cloud Services',
    reply: 'Our Cloud Services cover migration, DevOps, security and cost optimisation (FinOps) across AWS, Azure and GCP. A free cloud audit looks at waste, reliability and security first.',
  },
  ai: {
    label: 'AI Services',
    reply: 'Our AI Services include AI agents, copilots, document Q&A (RAG), and workflow automation — starting with a small pilot on a real workflow so payback is measurable.',
  },
  app: {
    label: 'Application Development Services',
    reply: 'Our Application Development Services cover web and mobile apps from MVP to scale — design, build, QA, cloud deployment and AI features included in the journey.',
  },
  marketing: {
    label: 'Digital Marketing Services',
    reply: 'Our Digital Marketing Services cover social media, content, SEO and ads — a 30-day growth sprint with a lead CTA on every post, handled end to end.',
  },
};

const DEFAULT_QUICK = ['Staffing', 'Cloud', 'AI', 'App Development', 'Digital Marketing', 'Book free audit', 'Pricing', 'Talk to human'];
const NEXT_QUICK = ['Book free audit', 'Pricing', 'Talk to human'];

function detectService(t) {
  if (/\b(staffing|staff|hiring|hire|recruit\w*|candidates?|shortlist\w*|contractors?|talent)\b/.test(t)) return 'staffing';
  if (/\b(cloud|aws|azure|gcp|devops|migration|kubernetes|server|hosting|finops)\b/.test(t)) return 'cloud';
  if (/\b(ai|artificial intelligence|chatbot|agent|copilot|automation|rag|machine learning|ml|genai|llm)\b/.test(t)) return 'ai';
  if (/\b(app|application|website|web development|mobile|ios|android|software|mvp|portal|ecommerce|e-commerce)\b/.test(t)) return 'app';
  if (/\b(marketing|social media|instagram|linkedin|seo|ads|content|branding|lead generation)\b/.test(t)) return 'marketing';
  return null;
}

export function answer(raw) {
  const t = clean(raw).toLowerCase();
  if (!t) return { reply: 'Hi, I am Pulse AI. Ask me about Staffing, Cloud, AI, App Development or Digital Marketing — or tap Book free audit.', intent: 'greeting', quickReplies: DEFAULT_QUICK };
  if (/\b(human|person|talk to|call me|phone number|contact|email you|sales@)\b/.test(t))
    return { reply: 'You can reach our team at sales@pulsecrafts.com or on Instagram @pulsecraftsglobal. Or leave your details here and we will reply from sales@pulsecrafts.com.', intent: 'human', quickReplies: ['Book free audit', 'Staffing', 'AI'] };
  if (/\b(price|pricing|cost|charge|fee|quote|how much|budget|rate)\b/.test(t))
    return { reply: 'Pricing depends on scope, timeline and team size, so I will not guess a number here. The first step is a free audit: we scope the work, then share a written estimate with no obligation.', intent: 'pricing', quickReplies: ['Book free audit', 'Talk to human'] };
  if (/\b(book|audit|demo|consult|meeting|call|start|get started|proposal)\b/.test(t))
    return { reply: 'Great — let us book your free audit. I will ask a few quick questions so the team can prepare.', intent: 'book_audit', action: 'start_qualification', quickReplies: [] };
  if (/\b(career|job|work with you|join|vacancy|apply)\b/.test(t))
    return { reply: 'For careers, email your profile to sales@pulsecrafts.com with the role you are interested in, or connect with @pulsecraftsglobal on Instagram.', intent: 'careers', quickReplies: DEFAULT_QUICK };
  if (/\b(where|location|india|usa|us\b|america|based|office)\b/.test(t))
    return { reply: 'PulseCrafts Global serves clients across India and the USA, with delivery and staffing support for both markets.', intent: 'location', quickReplies: NEXT_QUICK };
  if (/\b(how long|timeline|when|duration|delivery time)\b/.test(t))
    return { reply: 'Timelines depend on scope — a staffing shortlist or AI pilot can start quickly, while an app MVP is scoped feature by feature. The free audit gives you a written timeline before you commit.', intent: 'timeline', quickReplies: NEXT_QUICK };
  if (/\b(process|how do you work|how it works|steps)\b/.test(t))
    return { reply: 'Our process: free audit → written scope and estimate → build/staff/automate → cloud deployment → digital marketing for growth. You approve the scope before any paid work starts.', intent: 'process', quickReplies: NEXT_QUICK };
  const svc = detectService(t);
  if (svc) return { reply: SERVICES[svc].reply, intent: svc, service: SERVICES[svc].label, quickReplies: NEXT_QUICK };
  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(t))
    return { reply: 'Hi, I am Pulse AI from PulseCrafts Global. We help with Staffing, Cloud, AI, App Development and Digital Marketing across India + USA. What are you looking to build or hire?', intent: 'greeting', quickReplies: DEFAULT_QUICK };
  if (/\b(thank|thanks|great|awesome|ok|okay)\b/.test(t))
    return { reply: 'You are welcome. Anything else — or shall I book your free audit?', intent: 'thanks', quickReplies: NEXT_QUICK };
  if (/\b(bye|goodbye|see you)\b/.test(t))
    return { reply: 'Goodbye for now. Reach us anytime at sales@pulsecrafts.com or @pulsecraftsglobal on Instagram.', intent: 'bye', quickReplies: DEFAULT_QUICK };
  return {
    reply: 'I can help with Staffing, Cloud, AI, App Development and Digital Marketing, pricing guidance, or booking a free audit. Could you tell me a little more about what you need?',
    intent: 'fallback', quickReplies: DEFAULT_QUICK,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const b = req.body || {};
  const message = clean(b.message, 1000);
  const out = answer(message);
  const decodeHdr = v => { try { return decodeURIComponent(v || ''); } catch { return v || ''; } };
  // Structured turn log: full conversation is reconstructable from logs by sessionId,
  // and the qualified lead (api/lead) carries the complete transcript.
  console.log(JSON.stringify({
    type: 'chat_turn', at: new Date().toISOString(),
    sessionId: clean(b.sessionId, 80), page: clean(b.page, 300), utm: clean(b.utm, 300),
    referrer: clean(b.referrer, 500), device: clean(b.device, 40),
    browser: clean(b.browser, 40), os: clean(b.os, 40),
    language: clean(b.language, 40), timezone: clean(b.timezone, 80),
    ip: clean((req.headers['x-forwarded-for'] || '').split(',')[0], 60),
    city: clean(decodeHdr(req.headers['x-vercel-ip-city']), 80),
    country: clean(req.headers['x-vercel-ip-country'], 10),
    userMessage: message, intent: out.intent, service: out.service || null, reply: out.reply
  }));
  return res.status(200).json({ ok: true, sessionId: clean(b.sessionId, 80), ...out });
}
