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
