const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const params=new URLSearchParams(location.search);
const utm=['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].filter(k=>params.get(k)).map(k=>k+'='+params.get(k)).join('&');
/* Mobile menu + mega menus */
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('.drop>button').forEach(b=>b.onclick=e=>{if(innerWidth<=960){e.preventDefault();b.parentElement.classList.toggle('open')}});
/* Hero orbit */
const orbit={Staffing:'Shortlists, not resume dumps — IT & non-IT hiring for India + USA.','Cloud':'Migration, DevOps and cost optimisation on AWS, Azure & GCP.',AI:'AI agents, copilots and automation that pay back in weeks.','App Development':'Web & mobile apps from MVP to scale, designed to convert.','Digital Marketing':'Social, content, SEO and ads that turn attention into leads.'};
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('active'));c.classList.add('active');$('#orbitText').textContent=orbit[c.dataset.svc];prefill(c.dataset.service)});
/* Prefill lead form from any CTA */
function prefill(service,msg){const sel=$('#service');if(service&&[...sel.options].some(o=>o.value===service))sel.value=service;if(msg)$('#message').value=msg;}
$$('[data-service]').forEach(a=>a.addEventListener('click',()=>prefill(a.dataset.service,a.dataset.msg||'')));
/* Search */
const index=$$('section[id],footer').map(s=>({t:(s.querySelector('h2,h3')||{}).textContent||s.id,d:(s.querySelector('p')||{}).textContent||'',href:'#'+s.id})).filter(x=>x.t);
$('#searchBtn').onclick=()=>{$('#searchDlg').showModal();renderSearch('')};
function renderSearch(q){$('#searchResults').innerHTML=index.filter(x=>(x.t+x.d).toLowerCase().includes(q.toLowerCase())).slice(0,10).map(x=>`<a href="${x.href}" onclick="document.getElementById('searchDlg').close()"><strong>${x.t}</strong><small>${x.d.slice(0,120)}</small></a>`).join('')||'<p>No matches.</p>'}
$('#searchInput').oninput=e=>renderSearch(e.target.value);
/* Accessibility */
$('#a11yBtn').onclick=()=>$('#a11yDlg').showModal();
[['a11yText','large-text'],['a11yMotion','reduce-motion'],['a11yContrast','high-contrast']].forEach(([id,cls])=>{const el=document.getElementById(id);el.checked=localStorage.getItem(cls)==='1';document.documentElement.classList.toggle(cls,el.checked);el.onchange=()=>{document.documentElement.classList.toggle(cls,el.checked);localStorage.setItem(cls,el.checked?'1':'0')}});
/* Dialogs */
$$('[data-dialog]').forEach(a=>a.onclick=e=>{e.preventDefault();document.getElementById(a.dataset.dialog).showModal()});
/* Insights filter */
$$('[data-filter]').forEach(b=>b.onclick=()=>{$$('[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.insight').forEach(c=>c.style.display=(b.dataset.filter==='All'||c.dataset.cat===b.dataset.filter)?'':'none')});
/* Pulse Planner */
$('#plannerBtn').onclick=()=>{const g=$('#planGoal').value,t=$('#planTime').value,b=$('#planBudget').value;
const rec={'Hire faster':['Staffing Services','PulseHire shortlist sprint'],'Cut cloud cost':['Cloud Services','PulseCloud Ops cost & reliability audit'],'Automate with AI':['AI Services','PulseAI Studio pilot'],'Build an app':['Application Development Services','PulseBuild MVP scope'],'Get more leads':['Digital Marketing Services','PulseGrow 30-day growth sprint']}[g];
$('#plannerOut').innerHTML=`<strong>Recommended: ${rec[1]}</strong><br>Goal: ${g} · Timeline: ${t} · Budget band: ${b}.<br><a href="#contact">Start with a free audit →</a>`;
prefill(rec[0],`Pulse Planner: ${rec[1]}. Goal ${g}, timeline ${t}, budget ${b}.`);};
/* Innovation Lab */
$('#labBtn').onclick=()=>{const u=$('#labUse').value,d=$('#labData').value;
$('#labOut').innerHTML=`<strong>${u} pilot blueprint</strong><br>Week 1: discovery + ${d} readiness. Week 2: prototype on your real workflow. Week 3: measure time/cost saved. Week 4: go/no-go scale plan.<br><a href="#contact">Book this pilot →</a>`;
prefill('AI Services',`Innovation Lab pilot: ${u}, data source: ${d}.`);};
/* Estimator Lab */
const estPanels={roi:()=>{const v=+$('#estVisitors').value||0,c=+$('#estConv').value||0,d=+$('#estDeal').value||0;return `At ${c}% conversion you get ~${Math.round(v*c/100)} leads/month worth ~${Math.round(v*c/100*d).toLocaleString()} in pipeline. Lifting conversion by 1 point adds ~${Math.round(v/100*d).toLocaleString()}/month.`},
staff:()=>{const r=+$('#estRoles').value||0;return `${r} role(s): expect a screened shortlist per role within the first sprint, interview-ready candidates with scorecards — not a resume dump.`},
cloud:()=>{const s=+$('#estSpend').value||0;return `Typical optimisation finds 15–35% waste: on ${s.toLocaleString()}/month that is ~${Math.round(s*.15).toLocaleString()}–${Math.round(s*.35).toLocaleString()}/month potential saving.`},
app:()=>{const f=+$('#estFeatures').value||0;return `${f} core features ≈ an MVP scope of roughly ${Math.max(4,Math.round(f*1.2))}–${Math.max(6,Math.round(f*2))} weeks with design, build, QA and deployment.`},
mkt:()=>{const p=+$('#estPosts').value||0;return `${p} posts/week for 30 days = ${p*4} posts, plus hooks, captions and a lead CTA on every post. Consistency first, then scale winners with ads.`}};
$$('[data-est]').forEach(b=>b.onclick=()=>{$$('[data-est]').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.est-panel').forEach(p=>p.style.display=p.id==='est-'+b.dataset.est?'':'none')});
$('#estBtn').onclick=()=>{const active=$('[data-est].active').dataset.est;$('#estOut').textContent=estPanels[active]()};
/* Lead form */
$('#leadForm').onsubmit=async e=>{e.preventDefault();const btn=e.target.querySelector('button');btn.disabled=true;btn.textContent='Sending…';
const data=Object.fromEntries(new FormData(e.target));data.source=document.referrer||'Direct';data.utm=utm;data.page=location.pathname+location.hash;
try{const r=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json().catch(()=>({}));
if(!r.ok)throw new Error(j.error||'Send failed');
$('#formMsg').textContent='Thank you — enquiry received. We reply from sales@pulsecrafts.com shortly.';e.target.reset();}
catch(err){$('#formMsg').innerHTML='Could not send just now. Please email <a href="mailto:sales@pulsecrafts.com">sales@pulsecrafts.com</a>.'}
btn.disabled=false;btn.textContent='Request my free audit';};
/* Cookie consent + Level-3 visitor tracking (consent-gated, no fingerprinting) */
const consent=localStorage.getItem('pc_consent');
if(!consent)$('#cookie').classList.add('show');
$('#cookieAccept').onclick=()=>{localStorage.setItem('pc_consent','yes');$('#cookie').classList.remove('show');startTracking()};
$('#cookieDecline').onclick=()=>{localStorage.setItem('pc_consent','no');$('#cookie').classList.remove('show')};
function deviceInfo(){const ua=navigator.userAgent;
const os=/Windows/.test(ua)?'Windows':/Android/.test(ua)?'Android':/iPhone|iPad/.test(ua)?'iOS':/Mac/.test(ua)?'macOS':/Linux/.test(ua)?'Linux':'Other';
const browser=/Edg/.test(ua)?'Edge':/Chrome/.test(ua)?'Chrome':/Safari/.test(ua)?'Safari':/Firefox/.test(ua)?'Firefox':'Other';
const device=/Mobi|Android|iPhone/.test(ua)?'Mobile':/iPad|Tablet/.test(ua)?'Tablet':'Desktop';
return{device,browser,os,language:navigator.language,screen:screen.width+'x'+screen.height,timezone:Intl.DateTimeFormat().resolvedOptions().timeZone}}
let tracking=false;
function startTracking(){if(tracking)return;tracking=true;
const returning=Boolean(localStorage.getItem('pc_seen'));localStorage.setItem('pc_seen','1');
let sid=sessionStorage.getItem('pc_sid');if(!sid){sid=Date.now().toString(36)+Math.random().toString(36).slice(2,8);sessionStorage.setItem('pc_sid',sid)}
const start=Date.now(),pages=new Set([location.pathname+(location.hash||'')]);
const send=()=>{const payload={sessionId:sid,...deviceInfo(),referrer:document.referrer,source:params.get('utm_source')||(document.referrer?new URL(document.referrer).hostname:'Direct'),utm,landingPage:location.pathname,pages:[...pages],durationSec:Math.round((Date.now()-start)/1000),returning,firstSeenAt:new Date(start).toISOString()};
fetch('/api/visit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true}).catch(()=>{})};
send();setInterval(send,30000);
addEventListener('hashchange',()=>{pages.add(location.pathname+location.hash);send()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)send()});}
if(consent==='yes')startTracking();
/* Level 4 — Pulse AI chatbot: full transcript + session/device/UTM captured on qualified lead, with explicit chat consent before submit */
(function(){
const fab=$('#chatFab'),panel=$('#chatPanel'),log=$('#chatLog'),quick=$('#chatQuick'),form=$('#chatForm'),input=$('#chatInput'),sendBtn=$('#chatSend');
if(!fab)return;
const QUICK=['Staffing','Cloud','AI','App Development','Digital Marketing','Get recommendation','Pricing','Talk to human'];
const SVC={'Staffing':'Staffing Services','Cloud':'Cloud Services','AI':'AI Services','App Development':'Application Development Services','Digital Marketing':'Digital Marketing Services'};
let opened=false,stage='idle',lead={name:'',email:'',phone:'',service:'',requirement:''};
let chatCtx={serviceKey:null,service:'',entities:{},turns:0,leadScore:null,recommendation:''};
const transcript=[],chatStartedAt=new Date().toISOString();
let chatSid=sessionStorage.getItem('pc_sid')||sessionStorage.getItem('pc_chat_sid');
if(!chatSid){chatSid=Date.now().toString(36)+Math.random().toString(36).slice(2,8);sessionStorage.setItem('pc_chat_sid',chatSid)}
const record=(role,text)=>{transcript.push({role,text:String(text).slice(0,2000),at:new Date().toISOString()});if(transcript.length>100)transcript.shift()};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function addMsg(text,who){const d=document.createElement('div');d.className='msg '+who;
d.innerHTML=esc(text).replace(/sales@pulsecrafts\.com/g,'<a href="mailto:sales@pulsecrafts.com">sales@pulsecrafts.com</a>').replace(/@pulsecraftsglobal/g,'<a href="https://www.instagram.com/pulsecraftsglobal" target="_blank" rel="noopener">@pulsecraftsglobal</a>');
log.appendChild(d);log.scrollTop=log.scrollHeight;record(who==='user'?'user':'bot',text);return d}
function setQuick(list){quick.innerHTML='';(list||[]).forEach(q=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>handle(q);quick.appendChild(b)})}
function typing(){const d=document.createElement('div');d.className='msg bot typing';d.setAttribute('aria-label','Pulse AI is typing');d.innerHTML='<i></i><i></i><i></i>';log.appendChild(d);log.scrollTop=log.scrollHeight;return d}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function botSay(text,quickList){const t=typing();await wait(650);t.remove();addMsg(text,'bot');if(quickList)setQuick(quickList)}
function openChat(){panel.classList.add('open');panel.setAttribute('aria-hidden','false');fab.setAttribute('aria-expanded','true');
if(!opened){opened=true;botSay('Hi, I am Pulse AI from PulseCrafts Global. I can explain our Staffing, Cloud, AI, App Development and Digital Marketing services, or book your free audit. What do you need?',QUICK)}
setTimeout(()=>input.focus(),80)}
function closeChat(){panel.classList.remove('open');panel.setAttribute('aria-hidden','true');fab.setAttribute('aria-expanded','false');fab.focus()}
fab.onclick=()=>panel.classList.contains('open')?closeChat():openChat();
$('#chatClose').onclick=closeChat;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open'))closeChat()});
async function askServer(message){try{const r=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message,sessionId:chatSid,page:location.pathname+location.hash,utm,referrer:document.referrer,...deviceInfo(),context:{serviceKey:chatCtx.serviceKey,service:chatCtx.service,entities:chatCtx.entities,turns:chatCtx.turns},history:transcript.slice(-12)})});
if(!r.ok)throw new Error('chat api');return await r.json()}catch(e){
const m=message.toLowerCase();
if(SVC[message])return{reply:'Happy to help with '+SVC[message]+'. What timeline are you working to?',service:SVC[message],quickReplies:['Get recommendation','Book free audit','Pricing']};
if(/recommend|suggest/.test(m))return{reply:'Tell me your goal — hire, build an app, add AI, move to cloud, or grow leads — and I will recommend a starting package.',quickReplies:QUICK};
if(/price|cost|how much|kitna/.test(m))return{reply:'Pricing depends on scope, so I will not guess. A free audit gives a written estimate with phased options.',quickReplies:['Book free audit','Talk to human']};
if(/human|contact/.test(m))return{reply:'Reach us at sales@pulsecrafts.com or Instagram @pulsecraftsglobal.',quickReplies:['Book free audit']};
return{reply:'I can help with Staffing, Cloud, AI, App Development and Digital Marketing — or recommend a starting package.',quickReplies:QUICK}}}
function startQualification(service){if(service)lead.service=service;stage='ask_name';setQuick([]);
botSay((lead.service?'Great choice — '+lead.service+'. ':'')+'Let us book your free audit. What is your name?')}
async function submitLead(){stage='submitting';sendBtn.disabled=true;const t=typing();
const data={name:lead.name,email:lead.email,phone:lead.phone,service:lead.service||'General enquiry',requirement:lead.requirement,
message:'Pulse AI chatbot lead. Requirement: '+lead.requirement,source:'Pulse AI chatbot',utm,page:location.pathname+location.hash,
sessionId:chatSid,referrer:document.referrer,...deviceInfo(),startedAt:chatStartedAt,submittedAt:new Date().toISOString(),
consent:{chat:true,cookie:localStorage.getItem('pc_consent')||'not-set',at:new Date().toISOString()},
entities:chatCtx.entities,leadScore:chatCtx.leadScore,recommendation:chatCtx.recommendation,
transcript:[...transcript],transcriptText:transcript.map(t=>(t.role==='user'?'Visitor: ':'Pulse AI: ')+t.text).join('\n')};
try{const r=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'failed');
t.remove();stage='idle';addMsg('Thank you, '+lead.name.split(' ')[0]+' — your free audit request for '+(lead.service||'PulseCrafts services')+' is received. Our team will reply to '+lead.email+' from sales@pulsecrafts.com shortly. You can also DM @pulsecraftsglobal on Instagram.','bot');
lead={name:'',email:'',phone:'',service:'',requirement:''};chatCtx={serviceKey:null,service:'',entities:{},turns:0,leadScore:null,recommendation:''};setQuick(QUICK)}
catch(e){t.remove();stage='idle';addMsg('Sorry, I could not submit that just now. Please email sales@pulsecrafts.com with your requirement, or DM @pulsecraftsglobal on Instagram.','bot');setQuick(['Talk to human','Book free audit'])}
sendBtn.disabled=false}
async function qualify(text){
if(stage==='ask_name'){if(text.length<2)return botSay('Please share your name so we know who to reply to.');
lead.name=text;stage='ask_email';return botSay('Thanks, '+text.split(' ')[0]+'. What is your work email?')}
if(stage==='ask_email'){if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text))return botSay('That email does not look valid — please check and re-enter it.');
lead.email=text;stage='ask_phone';setQuick(['Skip']);return botSay('What is your phone / WhatsApp number? (Optional — tap Skip)')}
if(stage==='ask_phone'){lead.phone=/^skip$/i.test(text)?'':text;setQuick([]);
if(lead.service){stage='ask_requirement';return botSay('Briefly, what do you need help with? (role to hire, app idea, AI use case, etc.)')}
stage='ask_service';setQuick(Object.keys(SVC));return botSay('Which service do you need?')}
if(stage==='ask_service'){lead.service=SVC[text]||text;stage='ask_requirement';setQuick([]);
return botSay('Briefly, what do you need help with? (role to hire, app idea, AI use case, etc.)')}
if(stage==='ask_requirement'){if(text.length<4)return botSay('Please add a little detail about your requirement.');
lead.requirement=text;stage='ask_summary';setQuick(['Looks correct','Edit requirement']);
const e=chatCtx.entities||{};const bits=['Name: '+lead.name,'Email: '+lead.email,lead.phone&&'Phone: '+lead.phone,'Service: '+(lead.service||'General enquiry'),'Requirement: '+lead.requirement,e.budget&&'Budget: '+e.budget,e.timeline&&'Timeline: '+e.timeline,e.location&&'Location: '+e.location].filter(Boolean);
return botSay('Summary before I submit:\n'+bits.join('\n')+(chatCtx.recommendation?'\n\n'+chatCtx.recommendation:'')+'\n\nDoes this look correct?')}
if(stage==='ask_summary'){if(/^edit/i.test(text)){stage='ask_requirement';setQuick([]);return botSay('No problem — please re-type your requirement.')}
stage='ask_consent';setQuick(['Yes, store my details','No thanks']);
return botSay('May we store your details and this chat transcript so our team can reply to you? Tap Yes to submit, or No and email sales@pulsecrafts.com instead.')}
if(stage==='ask_consent'){if(/^yes/i.test(text)){record('system','Visitor consented to storing details and chat transcript.');return submitLead()}
stage='idle';setQuick(QUICK);return botSay('No problem — nothing was submitted. You can reach us at sales@pulsecrafts.com or @pulsecraftsglobal on Instagram.')}}
async function handle(raw){const text=(raw||'').trim();if(!text||stage==='submitting')return;
addMsg(text,'user');input.value='';
if(stage!=='idle')return qualify(text);
if(text==='Book free audit')return startQualification(lead.service);
if(SVC[text])lead.service=SVC[text];
const t=typing();const out=await askServer(text);await wait(450);t.remove();
chatCtx.turns++;if(out.serviceKey)chatCtx.serviceKey=out.serviceKey;if(out.service){chatCtx.service=out.service;lead.service=out.service}
if(out.entities)chatCtx.entities=out.entities;if(out.leadScore)chatCtx.leadScore=out.leadScore;if(out.recommendation)chatCtx.recommendation=out.recommendation;
addMsg(out.reply,'bot');
if(out.action==='start_qualification')return startQualification(lead.service);
setQuick(out.quickReplies&&out.quickReplies.length?out.quickReplies:QUICK)}
form.onsubmit=e=>{e.preventDefault();handle(input.value)};
const heroChat=$('#heroChatBtn');if(heroChat)heroChat.onclick=openChat;
})();

/* Visuals live: scroll reveal (JS-only, content visible without JS) */
(function(){try{
  var els=document.querySelectorAll('.card,.step,.layer,.wide-visual,.proof div');
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  els.forEach(function(el){el.classList.add('reveal')});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(el){io.observe(el)});
}catch(e){}})();
/* Dynamic visuals */
(function(){const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const U=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;
const slides=[
{svc:'Staffing',service:'Staffing Services',head:"Hire the team.<br><span class='grad'>Grow faster.</span>",lead:'Shortlists, not resume dumps — IT & non-IT hiring for India + USA.',title:'Shortlists, not resume dumps',list:['Screened, interview-ready candidates','India + USA roles','Scorecards with every shortlist']},
{svc:'Cloud',service:'Cloud Services',head:"Cloud that costs less.<br><span class='grad'>Runs better.</span>",lead:'Migration, DevOps, security and FinOps on AWS, Azure and Google Cloud.',title:'Cloud that costs less, runs better',list:['AWS, Azure, Google Cloud','CI/CD & observability','Backup, DR & compliance basics']},
{svc:'AI',service:'AI Services',head:"AI that<br><span class='grad'>pays back.</span>",lead:'Agents, copilots and automation on your real workflows — measured in weeks.',title:'AI that pays back',list:['GenAI, RAG & agents','Workflow automation','Measured pilot in 4 weeks']},
{svc:'App Development',service:'Application Development Services',head:"Build apps customers<br><span class='grad'>actually use.</span>",lead:'Web and mobile products from MVP to scale, deployed and supported.',title:'Apps customers actually use',list:['Web apps & SaaS','iOS / Android / cross-platform','Modernisation & APIs']},
{svc:'Digital Marketing',service:'Digital Marketing Services',head:"Marketing that<br><span class='grad'>generates leads.</span>",lead:'Social, content, SEO and ads with a lead CTA on every asset.',title:'Marketing that generates leads',list:['Instagram & LinkedIn management','Content calendars & creatives','Landing pages & funnels']}];
let hi=0,paused=reduce,timer;
const heroImgs=[...document.querySelectorAll('.hero-slide')],dots=[...document.querySelectorAll('.hero-dot')];
function setHero(i){hi=(i+slides.length)%slides.length;heroImgs.forEach((e,k)=>e.classList.toggle('active',k===hi));dots.forEach((e,k)=>e.classList.toggle('active',k===hi));
const h=document.getElementById('heroHeadline'),l=document.getElementById('heroLead'),s=document.getElementById('heroService');
if(h)h.innerHTML=slides[hi].head;if(l)l.textContent=slides[hi].lead;if(s)s.textContent=slides[hi].service;
document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('active',c.dataset.svc===slides[hi].svc));
const ot=document.getElementById('orbitText');if(ot)ot.textContent=slides[hi].lead;
const oi=document.querySelector('.orbit-img');if(oi&&heroImgs[hi])oi.src=heroImgs[hi].src.replace('w=1600','w=900');}
function play(){clearInterval(timer);if(!paused)timer=setInterval(()=>setHero(hi+1),4500)}
dots.forEach(d=>d.onclick=()=>{setHero(+d.dataset.hero);play()});
document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{const i=slides.findIndex(s=>s.svc===c.dataset.svc);if(i>=0){setHero(i);play()}}));
const pb=document.getElementById('heroPause');if(pb){pb.textContent=paused?'▶ Play':'❚❚ Pause';pb.onclick=()=>{paused=!paused;pb.textContent=paused?'▶ Play':'❚❚ Pause';play()}}
setHero(0);play();
/* spotlight */
const spotImgs=['photo-1600880292203-757bb62b4baf','photo-1451187580459-43490279c0fa','photo-1620712943543-bcc4688e7485','photo-1512941937669-90a1b58e7e9c','photo-1460925895917-afdab827c52f'];
function setSpot(i){document.querySelectorAll('.spot-tab').forEach((e,k)=>e.classList.toggle('active',k===i));
const img=document.getElementById('spotImg');if(img){img.style.opacity=0;setTimeout(()=>{img.src=U(spotImgs[i]);img.alt=slides[i].service+' spotlight';img.onload=()=>img.style.opacity=1;setTimeout(()=>img.style.opacity=1,300)},180)}
document.getElementById('spotTag').textContent=slides[i].service;document.getElementById('spotTitle').textContent=slides[i].title;document.getElementById('spotText').textContent=slides[i].lead;
document.getElementById('spotList').innerHTML=slides[i].list.map(x=>`<li>${x}</li>`).join('');
const c=document.getElementById('spotCta');c.dataset.service=slides[i].service;}
document.querySelectorAll('.spot-tab').forEach(t=>t.onclick=()=>setSpot(+t.dataset.spot));
/* industries */
const inds=[['Healthcare','photo-1576091160399-112ba8d25d1d','Clinical & IT staffing, patient apps and AI support — privacy-first.','AI Services'],['Finance','photo-1611974789855-9c2a0a7236a3','Secure cloud, digital onboarding and document AI.','Cloud Services'],['Retail & D2C','photo-1441986300917-64674bd600d8','Commerce apps, loyalty and social funnels that lift repeat purchase.','Digital Marketing Services'],['Manufacturing','photo-1581091226825-a6a2a5aee158','Plant IT, production dashboards and predictive-maintenance pilots.','Staffing Services'],['Education','photo-1522202176988-66273c2fd55f','Learning platforms, admissions funnels and support agents.','Application Development Services'],['Logistics','photo-1586528116311-ad8dd3c8310d','Tracking apps, warehouse dashboards and ops automation.','Application Development Services']];
let ii=0,indTimer;
function setInd(i){ii=(i+inds.length)%inds.length;document.querySelectorAll('.ind-tab').forEach((e,k)=>e.classList.toggle('active',k===ii));
const img=document.getElementById('indImg');img.style.opacity=.3;img.src=U(inds[ii][1]);img.alt=inds[ii][0]+' industry visual';img.onload=()=>img.style.opacity=1;
document.getElementById('indTitle').textContent=inds[ii][0];document.getElementById('indText').textContent=inds[ii][2];
const c=document.getElementById('indCta');c.textContent='Discuss '+inds[ii][0].toLowerCase();c.dataset.service=inds[ii][3];}
function indPlay(){clearInterval(indTimer);if(!reduce)indTimer=setInterval(()=>setInd(ii+1),6000)}
document.querySelectorAll('.ind-tab').forEach(t=>t.onclick=()=>{setInd(+t.dataset.ind);indPlay()});
const ip=document.getElementById('indPrev'),inx=document.getElementById('indNext');if(ip)ip.onclick=()=>{setInd(ii-1);indPlay()};if(inx)inx.onclick=()=>{setInd(ii+1);indPlay()};indPlay();
/* use cases */
const uses=[['Retail & D2C · illustrative','photo-1441986300917-64674bd600d8','From DM chaos to an ordering app + social funnel','Catalogue, payments, repeat-purchase nudges and content that sends buyers to checkout.'],['Global capability centre · illustrative','photo-1522071820081-009f0129c71c','Scale hiring with screened shortlists','Scorecards and interview coordination instead of resume piles, India + USA.'],['Customer support · illustrative','photo-1555255707-c07966088b7b','Deflect repeat tickets with an AI agent','An agent trained on your own docs, with human handoff and measured deflection.'],['Cloud operations · illustrative','photo-1558494949-ef010cbdcc31','Cut cloud waste, keep reliability','Right-sizing, lifecycle rules and observability so bills stop surprising you.']];
let ui=0;function setUse(i){ui=(i+uses.length)%uses.length;document.getElementById('useImg').src=U(uses[ui][1]);document.getElementById('useTag').textContent=uses[ui][0];document.getElementById('useTitle').textContent=uses[ui][2];document.getElementById('useText').textContent=uses[ui][3];}
const up=document.getElementById('usePrev'),un=document.getElementById('useNext');if(up)up.onclick=()=>setUse(ui-1);if(un)un.onclick=()=>setUse(ui+1);
if(!reduce)setInterval(()=>setUse(ui+1),7000);
/* before/after */
const ba=document.getElementById('baRange'),after=document.getElementById('baAfter');if(ba&&after)ba.oninput=()=>after.style.width=ba.value+'%';
/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const end=+e.target.dataset.count;let v=0;const t=setInterval(()=>{v++;e.target.textContent=v;if(v>=end)clearInterval(t)},reduce?1:120)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(e=>cio.observe(e));
/* reveal */
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.card,.step,.layer').forEach(e=>{e.classList.add('reveal');rio.observe(e)});
/* journey cycle */
const steps=[...document.querySelectorAll('.journey .step')];let si=0;
const jprog=document.getElementById('journeyProgress');function jtick(){steps.forEach((s,k)=>s.classList.toggle('lit',k===si));if(jprog)jprog.style.width=((si+1)/steps.length*100)+'%';si=(si+1)%steps.length}if(steps.length){jtick();if(!reduce)setInterval(jtick,1600)}
/* parallax */
if(!reduce)addEventListener('scroll',()=>{document.querySelectorAll('.parallax-sec').forEach(s=>{const r=s.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)s.style.backgroundPositionY=(r.top*-.12)+'px'})},{passive:true});
})();

/* Revolving logo orbit: nodes + dotted links + travelling pulses */
(function(){
const stage=document.getElementById('orbitStage');if(!stage)return;
const nodes=[...stage.querySelectorAll('.orbit-node')];
const links=[...stage.querySelectorAll('.orbit-link')];
const pulses=[...stage.querySelectorAll('[data-pulse]')];
const pulses2=[...stage.querySelectorAll('[data-pulse2]')];
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('reduce-motion')||document.body.classList.contains('reduce-motion');
let angle=-Math.PI/2,last=performance.now(),hover=false;
stage.addEventListener('pointerenter',()=>hover=true);
stage.addEventListener('pointerleave',()=>hover=false);
stage.addEventListener('focusin',()=>hover=true);
stage.addEventListener('focusout',()=>hover=false);
function draw(now){
 const dt=Math.min(50,now-last);last=now;
 if(!reduced()&&!hover)angle+=dt*0.00016; /* full revolution ~39s */
 const R=196,C=260;
 nodes.forEach((node,i)=>{
  const a=angle+i*(Math.PI*2/nodes.length);
  const x=C+Math.cos(a)*R,y=C+Math.sin(a)*R;
  node.style.left=(x/520*100)+'%';node.style.top=(y/520*100)+'%';
  const link=links[i];if(link){link.setAttribute('x2',x);link.setAttribute('y2',y)}
  [[pulses[i],0.28],[pulses2[i],0.62]].forEach(([dot,off])=>{
   if(!dot)return;
   const t=reduced()?off:((now/2600)+off+i*0.17)%1;
   dot.setAttribute('cx',C+(x-C)*t);dot.setAttribute('cy',C+(y-C)*t);
   dot.setAttribute('opacity',t<0.08||t>0.94?0.25:1);
  });
 });
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
/* Node click = hero service change (sync chips/dots/headline via existing handlers) */
nodes.forEach(node=>node.addEventListener('click',()=>{
 nodes.forEach(n=>n.classList.toggle('active',n===node));
 const chip=document.querySelector('.chip[data-svc="'+node.dataset.svc+'"]');
 if(chip)chip.click();
 const dot=document.querySelector('.hero-dot[data-hero="'+node.dataset.orbitNode+'"]');
 if(dot&&!chip)dot.click();
}));
/* Keep node highlight in sync when hero auto-rotates / chips / dots change */
const sync=()=>{const active=document.querySelector('.chip.active');if(!active)return;
 nodes.forEach(n=>n.classList.toggle('active',n.dataset.svc===active.dataset.svc))};
new MutationObserver(sync).observe(document.querySelector('.chips')||stage,{attributes:true,subtree:true,attributeFilter:['class']});
sync();
})();

/* Free audit: hide floating CTA while the audit form itself is on screen */
(function(){var s=document.getElementById('contact');if(!s||!('IntersectionObserver' in window))return;new IntersectionObserver(function(e){document.body.classList.toggle('audit-inview',e[0].isIntersecting)},{threshold:.12}).observe(s);})();
