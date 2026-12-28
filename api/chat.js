// Pulse AI — advanced chatbot backend.
// Rich rule engine + entity extraction + lead scoring; optional LLM via
// OPENAI_API_KEY (falls back to rules). Never invents prices/clients/metrics.
const clean = (v, n = 1000) => String(v ?? '').slice(0, n).trim();

export const SERVICES = {
  staffing: { label:'Staffing Services', blueprint:'PulseHire',
    reply:'Staffing Services (PulseHire): IT & non-IT hiring for India + USA — screened shortlists with scorecards, not resume dumps. Permanent, contract and staff-augmentation models.',
    detail:'We screen for skills, communication and availability, then send interview-ready candidates with scorecards. Roles include developers, QA, DevOps, data, support, sales and operations.' },
  cloud: { label:'Cloud Services', blueprint:'PulseCloud Ops',
    reply:'Cloud Services (PulseCloud Ops): migration, DevOps, security and FinOps cost optimisation across AWS, Azure and GCP.',
    detail:'Landing zones, Kubernetes/containers, CI/CD, observability, backup/DR and cost audits — starting with a free cloud audit of waste, reliability and security.' },
  ai: { label:'AI Services', blueprint:'PulseAI Studio',
    reply:'AI Services (PulseAI Studio): AI agents, copilots, document Q&A (RAG), chatbots like me, and workflow automation.',
    detail:'We start with a small pilot on one real workflow (support, documents, sales follow-up, internal search) so payback is measurable before scaling.' },
  app: { label:'Application Development Services', blueprint:'PulseBuild',
    reply:'Application Development (PulseBuild): web + mobile apps from MVP to scale — design, build, QA, cloud deployment and AI features.',
    detail:'React/Next.js, Node, Python, Flutter/React Native and native iOS/Android, with admin dashboards and analytics built in.' },
  marketing: { label:'Digital Marketing Services', blueprint:'PulseGrow',
    reply:'Digital Marketing (PulseGrow): social media, content, SEO and ads — handled end to end with a lead CTA on every post.',
    detail:'30-day growth sprints: content calendar, creatives/reels, LinkedIn + Instagram management, SEO basics and ad funnels measured on leads, not vanity metrics.' },
};
const INDUSTRIES = {
  healthcare:'Healthcare: clinical/non-clinical staffing, patient apps, appointment flows and AI support — with privacy-first design.',
  finance:'Finance/Fintech: secure cloud, onboarding/KYC flows, automation and compliance-aware delivery.',
  retail:'Retail & D2C: commerce apps/websites, catalogue + payments, and marketing funnels that convert.',
  manufacturing:'Manufacturing: plant IT staffing, dashboards, AI quality/inspection and ops automation.',
  education:'Education: learning platforms, admissions funnels and AI student support.',
  logistics:'Logistics: tracking apps, dispatch/ops automation and driver/customer communication.',
  realestate:'Real Estate: lead-gen sites, CRM automation and site-visit booking flows.',
  hospitality:'Hospitality: booking experiences, guest communication and local marketing.',
};
const TECH = ['react','next.js','nextjs','node','python','flutter','react native','ios','android','aws','azure','gcp','kubernetes','docker','postgres','postgresql','mysql','mongodb','typescript','javascript','java','.net','php','laravel','wordpress','shopify','salesforce','openai','langchain','tensorflow','power bi','tableau'];
const PLACES = ['india','usa','united states','america','bengaluru','bangalore','hyderabad','pune','mumbai','delhi','chennai','kolkata','odisha','bhubaneswar','new york','texas','california','remote'];
const DEFAULT_QUICK = ['Staffing','Cloud','AI','App Development','Digital Marketing','Get recommendation','Pricing','Talk to human'];
const NEXT_QUICK = ['Get recommendation','Book free audit','Pricing','Talk to human'];

export function extractEntities(raw) {
  const t = clean(raw).toLowerCase(), e = {};
  const budget = t.match(/(₹|rs\.?|inr|\$|usd)\s*([\d,.]+)\s*(lakh|lac|crore|cr|k|million|m)?/) || t.match(/budget[^0-9]{0,12}([\d,.]+)\s*(lakh|lac|crore|cr|k)?/);
  if (budget) e.budget = budget[0].trim();
  const tl = t.match(/\b(\d+\s*(day|days|week|weeks|month|months)|urgent|asap|immediately|this month|next month|this quarter|q[1-4])\b/);
  if (tl) e.timeline = tl[0];
  if (/\b(urgent|asap|immediately|right away|jaldi)\b/.test(t)) e.urgency = 'high';
  const team = t.match(/\b(\d+)\s*(?:\w+\s+)?(people|developers?|engineers?|candidates?|roles?|hires?|members?|staff)\b/) || t.match(/team of (\d+)/);
  if (team) e.teamSize = Number(team[1]);
  const tech = TECH.filter(x => t.includes(x));
  if (tech.length) e.tech = [...new Set(tech)];
  const place = PLACES.find(p => new RegExp('\\b'+p.replace('.','\\.')+'\\b').test(t));
  if (place) e.location = place;
  const email = t.match(/[\w.+-]+@[\w-]+\.[\w.]+/); if (email) e.email = email[0];
  const phone = t.match(/(\+?\d[\d\s-]{8,}\d)/); if (phone && phone[1].replace(/\D/g,'').length >= 10) e.phone = phone[1].trim();
  for (const k of Object.keys(INDUSTRIES)) if (t.includes(k) || (k==='retail' && /\b(d2c|ecommerce|e-commerce|shop)\b/.test(t)) || (k==='finance' && /\b(fintech|bank|insurance)\b/.test(t)) || (k==='healthcare' && /\b(hospital|clinic|health)\b/.test(t))) e.industry = k;
  return e;
}
export function detectService(t) {
  const s = [
    ['staffing',/\b(staffing|hiring|hire|recruit\w*|candidates?|developers?|engineers?|shortlist\w*|contractors?|talent|developer chahiye|team chahiye)\b/],
    ['cloud',/\b(cloud|aws|azure|gcp|devops|migration|kubernetes|hosting|finops|server cost)\b/],
    ['ai',/\b(ai|artificial intelligence|chatbot|agent|copilot|automation|rag|machine learning|genai|llm)\b/],
    ['app',/\b(app|application|website|web development|mobile|ios|android|software|mvp|portal|ecommerce|e-commerce|banwana|banana hai)\b/],
    ['marketing',/\b(marketing|social media|instagram|linkedin|seo|ads|content|branding|lead generation|leads chahiye)\b/],
  ];
  let best=null,score=0;
  for (const [k,re] of s){ const m=t.match(new RegExp(re.source,'g')); const n=m?m.length:0; if(n>score){score=n;best=k;} }
  return best;
}
export function scoreLead(ctx={}) {
  const e = ctx.entities||{}; let score=0; const reasons=[];
  if (ctx.service){score+=20;reasons.push('service identified');}
  if (e.budget){score+=25;reasons.push('budget shared');}
  if (e.timeline){score+=15;reasons.push('timeline shared');}
  if (e.urgency==='high'){score+=20;reasons.push('urgent');}
  if (e.teamSize){score+=10;reasons.push('team size shared');}
  if (e.email||e.phone){score+=15;reasons.push('contact shared');}
  if ((ctx.turns||0)>=3){score+=10;reasons.push('engaged conversation');}
  if (ctx.intent==='book_audit'){score+=20;reasons.push('asked to book');}
  score=Math.min(100,score);
  return { score, level: score>=65?'hot':score>=35?'warm':'cold', reasons };
}
function recommend(ctx) {
  const svc = ctx.serviceKey || detectService((ctx.lastMessage||'').toLowerCase());
  const e = ctx.entities||{};
  if (!svc) return 'Tell me your goal — hire a team, build an app, add AI, move to cloud, or get more leads — and I will recommend the right starting package.';
  const s = SERVICES[svc];
  let r = `My recommendation: start with ${s.blueprint} (${s.label}). `;
  if (svc==='staffing') r += e.teamSize ? `For ${e.teamSize} role(s), begin with a screened shortlist + scorecards, then interview only the best fits.` : 'Begin with 1–2 priority roles and a screened shortlist, then scale once quality is proven.';
  else if (svc==='ai') r += 'Begin with a focused AI pilot on one workflow, measure time saved, then expand.';
  else if (svc==='app') r += 'Begin with an MVP scope (core screens + admin), launch, then iterate with real users.';
  else if (svc==='cloud') r += 'Begin with a cloud audit (cost, security, reliability), fix the top issues, then migrate/optimise in phases.';
  else r += 'Begin with a 30-day content + lead sprint, measure enquiries, then scale what converts.';
  if (e.timeline) r += ` Your timeline (${e.timeline}) will be confirmed in writing after the free audit.`;
  if (e.budget) r += ` We will scope options around your stated budget (${e.budget}) — no invented quote from me.`;
  return r;
}
function followUp(ctx) {
  const e = ctx.entities||{};
  if (!ctx.serviceKey) return 'What is your main goal right now?';
  if (!e.timeline) return 'What timeline are you working to — urgent, this month, or exploring?';
  if (!e.budget) return 'Do you have a rough budget range in mind? (Optional — it helps us scope options.)';
  if (ctx.serviceKey==='staffing' && !e.teamSize) return 'How many roles/people do you need to start with?';
  if (!e.location) return 'Is this for India, USA, or remote?';
  return 'Shall I book your free audit so the team can confirm scope and next steps?';
}
const isHindi = t => /\b(mujhe|chahiye|kitna|kaise|kya|hai|nahi|jaldi|banwana|batao|samjhao|mera|meri|humein|karna)\b/.test(t);

export function answer(raw, context={}) {
  const message = clean(raw), t = message.toLowerCase();
  const entities = { ...(context.entities||{}), ...extractEntities(message) };
  if (entities.tech && context.entities?.tech) entities.tech=[...new Set([...context.entities.tech,...entities.tech])];
  const svcKey = detectService(t) || context.serviceKey || null;
  const ctx = { entities, serviceKey: svcKey, service: svcKey?SERVICES[svcKey].label:(context.service||null), turns:(context.turns||0)+1, lastMessage:message };
  const finish = (reply,intent,quickReplies=NEXT_QUICK,extra={}) => {
    const leadScore = scoreLead({...ctx,intent});
    return { reply, intent, service: ctx.service, serviceKey: svcKey, entities, leadScore,
      recommendation: recommend(ctx), followUp: followUp(ctx), quickReplies, engine:'rules', ...extra };
  };
  if (!t) return finish('Hi, I am Pulse AI. Ask me about Staffing, Cloud, AI, App Development or Digital Marketing — or tap Get recommendation.','greeting',DEFAULT_QUICK);
  if (/\b(recommend\w*|suggestion|suggest\w*|best for me|which service|confused|not sure|samajh nahi)\b/.test(t))
    return finish(recommend(ctx)+' '+followUp(ctx),'recommendation');
  if (/\b(summary|summarise|summarize|my requirement|what i said)\b/.test(t)) {
    const bits=[ctx.service&&'Service: '+ctx.service,entities.industry&&'Industry: '+entities.industry,entities.budget&&'Budget: '+entities.budget,entities.timeline&&'Timeline: '+entities.timeline,entities.teamSize&&'Team/roles: '+entities.teamSize,entities.location&&'Location: '+entities.location,entities.tech&&'Tech: '+entities.tech.join(', ')].filter(Boolean);
    return finish(bits.length?('Here is what I have so far — '+bits.join(' · ')+'. '+followUp(ctx)):'I do not have your requirement yet. Tell me your goal and I will summarise it.','summary');
  }
  if (/\b(human|person|talk to|call me|contact|sales@|insaan|aadmi se baat)\b/.test(t))
    return finish('You can reach our team at sales@pulsecrafts.com or Instagram @pulsecraftsglobal. Or leave your details here and we will reply from sales@pulsecrafts.com.','human',['Book free audit','Get recommendation']);
  if (/\b(too expensive|expensive|cheaper|discount|kam karo|mehenga)\b/.test(t))
    return finish('Fair point — cost matters. We can phase the work: start with the smallest useful scope (pilot/MVP/shortlist/sprint), prove value, then expand. The free audit gives written options at different scopes, no obligation.','objection_price');
  if (/\b(already have|existing vendor|in-house|inhouse|our team can)\b/.test(t))
    return finish('That is fine — many clients use us to add capacity or specialist skills alongside their team/vendor, only where it helps. A free audit can show exactly where we would (and would not) add value.','objection_vendor');
  if (/\b(trust|guarantee|proof|clients|portfolio|case stud|reviews?)\b/.test(t))
    return finish('I will not invent client names or results. What I can promise: written scope before paid work, scorecards for shortlists, measurable pilots, and clear next steps from the free audit. Ask the team on sales@pulsecrafts.com for relevant proof for your industry.','objection_trust');
  if (/\b(price|pricing|cost|charge|fee|quote|how much|budget|rate|kitna|daam)\b/.test(t) && !entities.budget)
    return finish('Pricing depends on scope, timeline and team size, so I will not guess a number. Share a rough budget/timeline if you like, and the free audit will give a written estimate with phased options. '+followUp(ctx),'pricing');
  if (/\b(book|free audit|demo|consult\w*|meeting|proposal|get started|shuru karo)\b/.test(t))
    return finish('Great — let us book your free audit. I will ask a few quick questions so the team can prepare.','book_audit',[],{action:'start_qualification'});
  if (/\b(career|job|work with you|join|vacancy|apply|naukri)\b/.test(t))
    return finish('For careers, email your profile to sales@pulsecrafts.com with the role you want, or connect with @pulsecraftsglobal on Instagram.','careers',DEFAULT_QUICK);
  if (entities.industry && /\b(industry|healthcare|finance|fintech|retail|manufacturing|education|logistics|hospital|clinic|bank|insurance|d2c)\b/.test(t))
    return finish(INDUSTRIES[entities.industry]+' '+followUp(ctx),'industry');
  if (/\b(tech stack|technology|technologies|which tech|react|flutter|aws|azure|python|node)\b/.test(t) && !svcKey)
    return finish('Our stacks include React/Next.js, Node, Python, Flutter/React Native, AWS/Azure/GCP, Kubernetes and PostgreSQL — chosen per project, not forced. '+(entities.tech?('You mentioned '+entities.tech.join(', ')+'; we can work with that. '):'')+followUp(ctx),'tech');
  if (/\b(how long|timeline|duration|delivery time|kitne din|kab tak)\b/.test(t))
    return finish('Timelines depend on scope: a shortlist or AI pilot can start quickly; an app MVP is scoped feature by feature. You get a written timeline after the free audit, before committing. '+followUp(ctx),'timeline');
  if (/\b(process|how do you work|how it works|steps|kaise kaam)\b/.test(t))
    return finish('Process: Idea/free audit → Staffing team → App Development → AI Integration → Cloud Deployment → Digital Marketing → Leads & Growth. You approve scope before paid work. '+followUp(ctx),'process');
  if (/\b(where|location|based|office|india|usa|america)\b/.test(t) && !svcKey)
    return finish('PulseCrafts Global serves India + USA, with staffing and delivery for both markets (remote-friendly). '+followUp(ctx),'location');
  if (svcKey && (detectService(t) || /\b(more|detail|explain|batao|samjhao)\b/.test(t))) {
    const s=SERVICES[svcKey];
    const base = /\b(more|detail|explain|batao|samjhao)\b/.test(t) ? s.reply+' '+s.detail : s.reply;
    const hindi = isHindi(t) ? ' Bilkul, main simple shabdon mein samjha deta hoon — pehle free audit mein scope clear hoga, phir written estimate milega.' : '';
    return finish(base+hindi+' '+followUp(ctx), svcKey);
  }
  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(t))
    return finish(isHindi(t)?'Namaste! Main Pulse AI hoon. Staffing, Cloud, AI, App ya Marketing — aapko kya chahiye?':'Hi, I am Pulse AI from PulseCrafts Global. We help with Staffing, Cloud, AI, App Development and Digital Marketing across India + USA. What are you looking to build or hire?','greeting',DEFAULT_QUICK);
  if (/\b(thank|thanks|shukriya|dhanyavaad|great|awesome)\b/.test(t))
    return finish('You are welcome. '+followUp(ctx),'thanks');
  if (/\b(bye|goodbye|see you|alvida)\b/.test(t))
    return finish('Goodbye for now. Reach us anytime at sales@pulsecrafts.com or @pulsecraftsglobal on Instagram.','bye',DEFAULT_QUICK);
  // Context-aware fallback: use memory instead of resetting
  if (ctx.service) return finish(`Got it — noted for your ${ctx.service} enquiry${entities.budget?(' (budget '+entities.budget+')'):''}${entities.timeline?(' (timeline '+entities.timeline+')'):''}. ${recommend(ctx)} ${followUp(ctx)}`,'context_followup');
  return finish('I can help with Staffing, Cloud, AI, App Development and Digital Marketing, recommend a starting package, or book a free audit. Tell me your goal in one line — hire, build, automate, migrate, or grow leads?','fallback',DEFAULT_QUICK);
}

async function llmAnswer(message, context, ruleOut) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const history = Array.isArray(context.history) ? context.history.slice(-12) : [];
  const ctrl = new AbortController(); const timer = setTimeout(()=>ctrl.abort(), 9000);
  try {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST', signal:ctrl.signal,
      headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini', temperature:0.4, max_tokens:350,
        messages:[
          {role:'system',content:'You are Pulse AI for PulseCrafts Global (India+USA). Services: Staffing (PulseHire), Cloud (PulseCloud Ops), AI (PulseAI Studio), Application Development (PulseBuild), Digital Marketing (PulseGrow). Be helpful, concise, ask one smart follow-up. NEVER invent prices, clients, metrics, guarantees or timelines; pricing/timeline only via free audit written estimate. Contact sales@pulsecrafts.com, Instagram @pulsecraftsglobal. Support English/Hindi mix if user uses it. Known context: '+JSON.stringify({service:ruleOut.service,entities:ruleOut.entities,recommendation:ruleOut.recommendation}).slice(0,1200)},
          ...history.filter(h=>h&&h.text).map(h=>({role:h.role==='user'?'user':'assistant',content:clean(h.text,800)})),
          {role:'user',content:message},
        ]})});
    if (!r.ok) return null;
    const j = await r.json();
    const reply = clean(j?.choices?.[0]?.message?.content, 2000);
    return reply ? { ...ruleOut, reply, engine:'llm' } : null;
  } catch { return null; } finally { clearTimeout(timer); }
}
export async function answerAdvanced(message, context={}) {
  const ruleOut = answer(message, context);
  // Keep deterministic actions (booking) on rules; LLM enriches free-form replies.
  if (ruleOut.action) return ruleOut;
  return (await llmAnswer(clean(message), context, ruleOut)) || ruleOut;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok:false, error:'Method not allowed' });
  const b = req.body || {};
  const message = clean(b.message, 1000);
  const context = (b.context && typeof b.context==='object') ? b.context : {};
  if (Array.isArray(b.history)) context.history = b.history.slice(-12);
  const out = await answerAdvanced(message, context);
  const decodeHdr = v => { try { return decodeURIComponent(v||''); } catch { return v||''; } };
  console.log(JSON.stringify({
    type:'chat_turn', at:new Date().toISOString(),
    sessionId:clean(b.sessionId,80), page:clean(b.page,300), utm:clean(b.utm,300),
    referrer:clean(b.referrer,500), device:clean(b.device,40), browser:clean(b.browser,40),
    os:clean(b.os,40), language:clean(b.language,40), timezone:clean(b.timezone,80),
    ip:clean((req.headers['x-forwarded-for']||'').split(',')[0],60),
    city:clean(decodeHdr(req.headers['x-vercel-ip-city']),80),
    country:clean(req.headers['x-vercel-ip-country'],10),
    userMessage:message, intent:out.intent, service:out.service||null,
    entities:out.entities, leadScore:out.leadScore, engine:out.engine, reply:out.reply,
  }));
  return res.status(200).json({ ok:true, sessionId:clean(b.sessionId,80), ...out });
}
