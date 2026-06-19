/* ============================================================
   VENZ MEDIA — shared site engine
   Injects header, footer, AI chat & funnel on every page,
   then wires all behavior. One file, every page consistent.
   ------------------------------------------------------------
   GO-LIVE CONFIG — edit these two lines:
   ============================================================ */
const CONFIG = {
  GHL_WEBHOOK: "",               // paste your GoHighLevel Inbound Webhook URL
  PHONE: "+16024764877",         // your GHL AI voice-agent number (digits + country code)
  EMAIL: "info@venzmedia.com",
  ADDRESS: "3030 N Central Ave #202, Phoenix, AZ 85012",
  BRAND: "Venz Media"
};

/* ---------- Shared markup ---------- */
const NAV_ITEMS = [
  {id:'home', label:'Home', href:'index.html'},
  {id:'services', label:'Services', href:'digital-service.html', drop:[
    {label:'Digital Service', icon:'💻', href:'digital-service.html'},
    {label:'Branding', icon:'🎨', href:'branding.html'},
    {label:'Creative Content', icon:'🎬', href:'creative-content.html'},
    {label:'Social Media', icon:'📱', href:'social-media.html'},
    {label:'Consulting', icon:'🧠', href:'consulting.html'},
    {label:'Media Buy', icon:'📺', href:'media-buy.html'},
  ]},
  {id:'ai', label:'AI Platform', href:'ai-platform.html', highlight:true},
  {id:'pricing', label:'Pricing', href:'pricing.html'},
  {id:'work', label:'Case Studies', href:'case-studies.html'},
  {id:'contact', label:'Contact Us', href:'contact.html'},
  {id:'blog', label:'Blog', href:'blog.html'},
];

const SOC = {
  fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-2.9h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6v1.8H16l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>',
  ig:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4 1.3-.1 1.7-.1 4.9-.1zm0 8.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 8.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm6.3-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0z"/></svg>',
  li:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zM8.34 18.34V9.99H5.67v8.35h2.67zM7 8.8a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1zm11.34 9.54v-4.58c0-2.45-1.31-3.59-3.06-3.59-1.41 0-2.04.78-2.39 1.32v-1.13h-2.65c.04.75 0 8.35 0 8.35h2.65v-4.66c0-.24.02-.48.09-.65.19-.48.62-.97 1.35-.97.96 0 1.34.72 1.34 1.79v4.49h2.66z"/></svg>',
  tt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.27 0 .53.04.78.12v-3.2a5.7 5.7 0 0 0-.78-.05 5.7 5.7 0 1 0 5.7 5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.28a4.28 4.28 0 0 1-3.24-1.46z"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.1 4 4.1-1.1A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-2.5.7.7-2.4-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
  yt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.3-.4-4.9a2.5 2.5 0 0 0-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.3A2.5 2.5 0 0 0 1.4 7.1C1 8.7 1 12 1 12s0 3.3.4 4.9a2.5 2.5 0 0 0 1.8 1.8C4.8 19 12 19 12 19s7.2 0 8.8-.3a2.5 2.5 0 0 0 1.8-1.8C23 15.3 23 12 23 12zm-13 3.2V8.8L15.5 12 10 15.2z"/></svg>',
};
const SOCIAL_LINKS = [
  ['https://facebook.com/venzmedia/','Facebook',SOC.fb],
  ['https://instagram.com/venzmedia_','Instagram',SOC.ig],
  ['https://linkedin.com/company/venzmedia','LinkedIn',SOC.li],
  ['https://tiktok.com/@venzmedia','TikTok',SOC.tt],
  ['https://youtube.com/channel/UCkM6pWQea1q8Z_smJeH0tgQ','YouTube',SOC.yt],
  ['https://wa.me/16024764877','WhatsApp',SOC.wa],
];
const phoneSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
const arrowSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* ---------- Build header ---------- */
function buildHeader(active){
  const links = NAV_ITEMS.map(n=>{
    if(n.drop){
      const items=n.drop.map(d=>`<li><a href="${d.href}"><span>${d.icon}</span> ${d.label}</a></li>`).join('');
      return `<li class="has-drop" id="svcDrop"><a href="${n.href}" data-drop class="${active==='services'?'active':''}">${n.label}
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg></a>
        <ul class="dropdown">${items}</ul></li>`;
    }
    return `<li><a href="${n.href}" class="${active===n.id?'active':''} ${n.highlight?'nav-hot':''}">${n.label}</a></li>`;
  }).join('');
  return `<header class="header" id="header">
    <div class="container nav">
      <a href="index.html" class="brand"><img src="assets/venzmedia-logo.png" alt="Venz Media" /></a>
      <ul class="nav-links" id="navLinks">${links}</ul>
      <div class="nav-cta">
        <a href="tel:${CONFIG.PHONE}" class="btn btn-ghost btn-sm">${phoneSVG} Call Now</a>
        <button class="btn btn-accent btn-sm" data-open-funnel>Get Started</button>
        <button class="burger" id="burger" aria-label="Menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}

/* ---------- Build footer ---------- */
function buildFooter(){
  const soc = SOCIAL_LINKS.map(([u,l,svg])=>`<a href="${u}" target="_blank" rel="noopener" aria-label="${l}">${svg}</a>`).join('');
  return `<footer class="footer">
    <div class="container">
      <div class="foot-grid">
        <div class="foot-brand">
          <img src="assets/venzmedia-logo.png" alt="Venz Media" />
          <p>A creative marketing agency that prioritizes the success of our clients. We build brands — now supercharged with Adaptive AI.</p>
          <div class="foot-soc">${soc}</div>
        </div>
        <div class="foot-col"><h5>Our Company</h5><ul>
          <li><a href="index.html">Home</a></li><li><a href="ai-platform.html">AI Platform</a></li>
          <li><a href="case-studies.html">Case Studies</a></li><li><a href="contact.html">Contact Us</a></li>
          <li><a href="blog.html">Blog</a></li><li><a href="contact.html">Careers &amp; Internships</a></li>
        </ul></div>
        <div class="foot-col"><h5>Services</h5><ul>
          <li><a href="digital-service.html">Digital Service</a></li><li><a href="branding.html">Branding</a></li>
          <li><a href="creative-content.html">Creative Content</a></li><li><a href="social-media.html">Social Media</a></li>
          <li><a href="consulting.html">Consulting</a></li><li><a href="media-buy.html">Media Buy</a></li>
        </ul></div>
        <div class="foot-col foot-contact"><h5>Connect With Us</h5>
          <div class="line">📞 <a href="tel:${CONFIG.PHONE}">(602) 476-4877</a></div>
          <div class="line">✉️ <a href="mailto:${CONFIG.EMAIL}">${CONFIG.EMAIL}</a></div>
          <div class="line">📍 ${CONFIG.ADDRESS}</div>
          <div class="line" style="opacity:.8">Phoenix · NYC · LA · Miami · Chicago · Houston · San Diego · Charlotte</div>
          <div class="foot-badge">✔ Google Partner · BBB Accredited</div>
        </div>
      </div>
      <div class="foot-bottom">
        <p>© 2025 Venz Media. All rights reserved. · <a href="#" style="color:rgba(255,255,255,.5)">Privacy Policy</a></p>
        <div class="powered">⚡ Supercharged by <b>Adaptive AI</b></div>
      </div>
    </div>
  </footer>`;
}

/* ---------- Chat + funnel markup ---------- */
function buildWidgets(){
  return `
  <button class="chat-fab" id="chatFab"><span class="av">🤖</span><span class="lbl">Chat with us</span></button>
  <div class="chat-panel" id="chatPanel" role="dialog" aria-label="Venz Media AI Assistant">
    <div class="chat-head"><div class="av">🤖</div><div class="meta"><b>Venz AI Assistant</b><small>Typically replies instantly</small></div><button class="x" id="chatClose" aria-label="Close">×</button></div>
    <div class="chat-body" id="chatBody"></div>
    <div class="chat-chips" id="chatChips"></div>
    <div class="chat-input"><input type="text" id="chatInput" placeholder="Type your message…" autocomplete="off" />
      <button id="chatSend" aria-label="Send"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button></div>
    <div class="chat-foot">Powered by <b>Adaptive AI</b></div>
  </div>
  <div class="modal-overlay" id="funnel"><div class="modal">
    <div class="modal-top"><button class="x" id="funnelClose" aria-label="Close">×</button>
      <h3 id="funnelTitle">Book Your Free Demo</h3><p id="funnelSub">Answer a few quick questions — takes 30 seconds.</p>
      <div class="progress"><i class="on"></i><i></i><i></i><i></i></div></div>
    <div class="modal-body">
      <div class="step active" data-step="1"><h4>What do you need help with?</h4><p class="hint">Pick the one that fits best.</p>
        <div class="opt-grid" data-single>
          <div class="opt" data-val="A brand-new website"><span class="em">🌐</span><div><b>New Website</b><span>Modern & fast</span></div></div>
          <div class="opt" data-val="Branding & design"><span class="em">🎨</span><div><b>Branding</b><span>Logo & identity</span></div></div>
          <div class="opt" data-val="Social media & content"><span class="em">📱</span><div><b>Social & Content</b><span>Posts & video</span></div></div>
          <div class="opt" data-val="AI receptionist & automation"><span class="em">🤖</span><div><b>AI & Automation</b><span>Calls & follow-up</span></div></div>
          <div class="opt" data-val="Ads & media buying"><span class="em">📈</span><div><b>Ads / Media Buy</b><span>More reach</span></div></div>
          <div class="opt" data-val="Everything — full build"><span class="em">🚀</span><div><b>Everything</b><span>Full build</span></div></div>
        </div></div>
      <div class="step" data-step="2"><h4>What's your monthly budget?</h4><p class="hint">Helps us tailor the right plan.</p>
        <div class="opt-grid" data-single>
          <div class="opt" data-val="$1,500 – $3,000"><span class="em">💵</span><div><b>$1.5k – $3k</b><span>Getting started</span></div></div>
          <div class="opt" data-val="$3,000 – $10,000"><span class="em">💰</span><div><b>$3k – $10k</b><span>Growth mode</span></div></div>
          <div class="opt" data-val="$10,000+"><span class="em">🏆</span><div><b>$10k+</b><span>Scale up</span></div></div>
          <div class="opt" data-val="Not sure yet"><span class="em">🤔</span><div><b>Not sure</b><span>Help me decide</span></div></div>
        </div></div>
      <div class="step" data-step="3"><h4>How soon do you want to start?</h4><p class="hint">Just helps us prioritize.</p>
        <div class="opt-grid" data-single>
          <div class="opt" data-val="ASAP"><span class="em">🔥</span><div><b>ASAP</b><span>Ready to go</span></div></div>
          <div class="opt" data-val="Within a month"><span class="em">📅</span><div><b>This month</b><span>Soon</span></div></div>
          <div class="opt" data-val="1–3 months"><span class="em">🗓️</span><div><b>1–3 months</b><span>Planning</span></div></div>
          <div class="opt" data-val="Just exploring"><span class="em">👀</span><div><b>Exploring</b><span>Curious</span></div></div>
        </div></div>
      <div class="step" data-step="4"><h4>Where should we send your demo?</h4><p class="hint">We'll reach out within one business day.</p>
        <div class="field"><label>Full Name</label><input type="text" id="fName" required /><div class="msg">Please enter your name</div></div>
        <div class="field"><label>Email</label><input type="email" id="fEmail" required /><div class="msg">Enter a valid email</div></div>
        <div class="field"><label>Phone</label><input type="tel" id="fPhone" required /><div class="msg">Enter your phone</div></div>
        <div class="field"><label>Business Name <span style="color:var(--slate);font-weight:400;text-transform:none">(optional)</span></label><input type="text" id="fBiz" /></div></div>
      <div class="step" data-step="5"><div style="text-align:center;padding:1rem">
        <div style="width:80px;height:80px;border-radius:50%;background:var(--grad-brand);color:#fff;display:grid;place-items:center;font-size:2.2rem;margin:0 auto 1.2rem">✓</div>
        <h4 style="font-size:1.5rem">You're booked in! 🎉</h4>
        <p class="hint" style="font-size:.95rem;margin-top:.6rem">A Venz Media strategist will reach out within one business day to schedule your free demo.</p>
        <a href="tel:${CONFIG.PHONE}" class="btn btn-primary" style="margin-top:1.2rem">Or call us now</a></div></div>
    </div>
    <div class="modal-foot" id="funnelFoot"><button class="back hide" id="funnelBack">← Back</button>
      <button class="btn btn-accent" id="funnelNext" disabled>Continue ${arrowSVG}</button></div>
  </div></div>`;
}

/* ---------- Lead delivery ---------- */
async function sendLead(payload){
  const data={...payload,brand:CONFIG.BRAND,page:location.pathname.split('/').pop()||'index.html',ts:new Date().toISOString()};
  try{const all=JSON.parse(localStorage.getItem('venz_leads')||'[]');all.push(data);localStorage.setItem('venz_leads',JSON.stringify(all));}catch(e){}
  if(!CONFIG.GHL_WEBHOOK){console.log('%c[Venz Lead — demo mode]','color:#3481C0;font-weight:bold',data);return true;}
  try{await fetch(CONFIG.GHL_WEBHOOK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});}
  catch(err){console.warn('Webhook failed, lead saved locally.',err);}
  return true;
}

/* ============================================================
   INIT — runs on every page
   ============================================================ */
document.addEventListener('DOMContentLoaded',()=>{
  const active=document.body.dataset.page||'';
  const isHome=active==='home';
  // inject header
  document.body.insertAdjacentHTML('afterbegin',buildHeader(active));
  // inject footer + widgets before </body>
  document.body.insertAdjacentHTML('beforeend',buildFooter()+buildWidgets());

  const header=document.getElementById('header');
  if(!isHome)header.classList.add('solid');
  addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>40));

  // mobile nav
  const burger=document.getElementById('burger'),navLinks=document.getElementById('navLinks');
  burger.addEventListener('click',()=>{burger.classList.toggle('open');navLinks.classList.toggle('open')});
  navLinks.addEventListener('click',e=>{if(e.target.closest('a')&&!e.target.closest('[data-drop]')){burger.classList.remove('open');navLinks.classList.remove('open')}});
  const drop=document.getElementById('svcDrop');
  if(drop)drop.querySelector('[data-drop]').addEventListener('click',e=>{if(innerWidth<=760){e.preventDefault();drop.classList.toggle('open')}});

  // reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // counters
  const cio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){animateCount(e.target);cio.unobserve(e.target)}}),{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));

  // marquees (any element with data-marquee)
  document.querySelectorAll('[data-marquee]').forEach(t=>{
    const w=t.dataset.marquee,n=+(t.dataset.repeat||12);let h='';
    for(let i=0;i<n;i++)h+=`<span>${w}</span>`;t.innerHTML=h+h;
  });

  // client wall (any #clientTrack)
  const ct=document.getElementById('clientTrack');
  if(ct){
    const CLIENTS=['solorzano','taylor-associates','texas-express-kennels','thunderbird','west-valley-mavericks','xlt-construction','adventurous-stills','Axiom','yout-borw-bar','accident-justice','Apex','arizona-realtors','ARK-rentals','az-restaurant-consulting','Bikini-beans-coffee','clinica-real'];
    const make=()=>CLIENTS.map(c=>`<img src="assets/clients/${c}.webp" alt="${c.replace(/-/g,' ')}" loading="lazy" />`).join('');
    ct.innerHTML=make()+make();
  }

  // phone demo (any #demoBody)
  const demoBody=document.getElementById('demoBody');
  if(demoBody)phoneDemo(demoBody);

  // FAQ accordions
  document.querySelectorAll('.faq button').forEach(b=>b.addEventListener('click',()=>{
    const f=b.closest('.faq'),ans=f.querySelector('.ans'),open=f.classList.contains('open');
    f.parentElement.querySelectorAll('.faq.open').forEach(o=>{o.classList.remove('open');o.querySelector('.ans').style.maxHeight=null});
    if(!open){f.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';}
  }));

  // case-study filter
  const fbar=document.querySelector('.filter-bar');
  if(fbar)fbar.addEventListener('click',e=>{
    const btn=e.target.closest('button');if(!btn)return;
    fbar.querySelectorAll('button').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    const cat=btn.dataset.cat;
    document.querySelectorAll('.case-card').forEach(c=>{c.classList.toggle('hidden',cat!=='all'&&c.dataset.cat!==cat)});
  });

  // funnel + chat + forms
  initFunnel();initChat();initForms();
  document.querySelectorAll('[data-open-funnel]').forEach(b=>b.addEventListener('click',()=>Funnel.open()));
});

/* ---------- counters ---------- */
function animateCount(el){
  const target=parseFloat(el.dataset.count),suffix=el.dataset.suffix||'';let t0=null;
  function step(t){if(!t0)t0=t;const p=Math.min((t-t0)/1600,1),e=1-Math.pow(1-p,3);
    el.textContent=(Number.isInteger(target)?Math.round(e*target):(e*target).toFixed(1))+suffix;
    if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}

/* ---------- phone demo ---------- */
function phoneDemo(body){
  const DEMO=[
    {who:'bot',txt:'Hi! Thanks for calling Venz Media 👋 How can I help today?'},
    {who:'user',txt:'I need a new website and someone to answer my calls.'},
    {who:'bot',txt:'Perfect — we do both! I can book you a free demo. What day works this week?'},
    {who:'user',txt:'Thursday afternoon?'},
    {who:'bot',txt:'Thursday at 2:00 PM is open ✅ You\'re booked — confirmation sent to your phone!'},
  ];
  let i=0;
  (function tick(){
    if(i>=DEMO.length){setTimeout(()=>{body.innerHTML='';i=0;tick();},3200);return;}
    const m=DEMO[i++],d=document.createElement('div');d.className='demo-msg '+m.who;d.textContent=m.txt;body.appendChild(d);body.scrollTop=body.scrollHeight;
    setTimeout(tick,m.who==='bot'?1700:1200);
  })();
}

/* ============================================================
   FUNNEL
   ============================================================ */
let Funnel={open:()=>{}};
function initFunnel(){
  const overlay=document.getElementById('funnel'),steps=[...overlay.querySelectorAll('.step')],
        prog=[...overlay.querySelectorAll('.progress i')],nextBtn=document.getElementById('funnelNext'),
        backBtn=document.getElementById('funnelBack'),foot=document.getElementById('funnelFoot'),
        closeBtn=document.getElementById('funnelClose'),title=document.getElementById('funnelTitle'),sub=document.getElementById('funnelSub');
  let cur=1;const data={};
  function go(n){
    cur=n;steps.forEach(s=>s.classList.toggle('active',+s.dataset.step===n));
    prog.forEach((p,i)=>p.classList.toggle('on',i<n));
    backBtn.classList.toggle('hide',n===1||n===5);
    if(n===5){foot.style.display='none';title.textContent='Done!';sub.textContent='Thanks for booking with Venz Media.';return;}
    foot.style.display='flex';
    if(n===4){nextBtn.innerHTML='Book My Demo ✓';validate();}
    else{nextBtn.innerHTML='Continue '+arrowSVG;nextBtn.disabled=!data['step'+n];}
  }
  steps.forEach(step=>{const grid=step.querySelector('[data-single]');if(!grid)return;
    grid.addEventListener('click',e=>{const opt=e.target.closest('.opt');if(!opt)return;
      grid.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel'));opt.classList.add('sel');
      data['step'+cur]=opt.dataset.val;nextBtn.disabled=false;});});
  const gv=id=>document.getElementById(id).value;
  function validate(){const ok=gv('fName').trim()&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(gv('fEmail'))&&gv('fPhone').trim().length>=7;nextBtn.disabled=!ok;return ok;}
  ['fName','fEmail','fPhone'].forEach(id=>document.getElementById(id).addEventListener('input',validate));
  nextBtn.onclick=()=>{
    if(cur===4){if(!validate())return;
      sendLead({source:'funnel',interest:data.step1,budget:data.step2,timeline:data.step3,name:gv('fName'),email:gv('fEmail'),phone:gv('fPhone'),business:gv('fBiz')});
      go(5);return;}
    go(cur+1);};
  backBtn.onclick=()=>{if(cur>1)go(cur-1);};
  closeBtn.onclick=shut;overlay.addEventListener('click',e=>{if(e.target===overlay)shut();});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))shut();});
  function open(){overlay.classList.add('open');document.body.style.overflow='hidden';go(1);}
  function shut(){overlay.classList.remove('open');document.body.style.overflow='';}
  Funnel={open};
}

/* ============================================================
   AI CHAT ASSISTANT
   ============================================================ */
function initChat(){
  const fab=document.getElementById('chatFab'),panel=document.getElementById('chatPanel'),
        body=document.getElementById('chatBody'),chips=document.getElementById('chatChips'),
        input=document.getElementById('chatInput'),send=document.getElementById('chatSend'),close=document.getElementById('chatClose');
  let started=false,lead={},mode='free',step=0;
  const KB=[
    {k:['price','pricing','cost','how much','budget','rate'],a:"Great question! Our plans typically run three tiers: <b>$1.5k–$3k</b> to get started, <b>$3k–$10k</b> for growth, and <b>$10k+</b> to scale. The best way to get an exact number is a quick free demo — want me to set one up?"},
    {k:['website','web','site','build','wordpress','landing'],a:"We build modern, lightning-fast websites that convert — with live chat, smart forms, and AI follow-up baked in. No more outdated WordPress headaches. Want to see a demo of what yours could look like?"},
    {k:['seo','google','rank','ppc','ads','advertising','traffic'],a:"We handle SEO, Google PPC, and paid social to get you in front of the right audience. Most clients pair this with our AI follow-up so no lead slips through. Should I book you a strategy call?"},
    {k:['brand','branding','logo','design','identity'],a:"Branding is our specialty — logo development, graphic design, business naming, and full brand books. We literally build brands. 🎨 Want to start yours?"},
    {k:['social','instagram','tiktok','facebook','content','video','reel'],a:"We manage and create scroll-stopping social content — video, photography, YouTube and podcast production, plus paid social. Want our team to take it off your plate?"},
    {k:['ai','voice','receptionist','answer','call','phone','bot','automation','automate'],a:"This is the game-changer 🤖 Our <b>Adaptive AI voice receptionist</b> answers every call in your brand voice, qualifies leads, and books appointments 24/7 — plus AI chat & SMS follow-up. It pays for itself fast. Want a live demo?"},
    {k:['media','tv','radio','print','streaming'],a:"Yep — we do full media buying across TV, radio, print, and streaming, all tied to trackable results. Want to talk strategy?"},
    {k:['hour','open','time','availab'],a:"Our AI assistant is here 24/7, and our team responds within one business day. You can also reach a human at <a href='tel:"+CONFIG.PHONE+"'>(602) 476-4877</a>."},
    {k:['where','location','city','phoenix','address','office'],a:"We're headquartered at <b>"+CONFIG.ADDRESS+"</b> and serve clients in NYC, LA, Miami, Chicago, Houston, San Diego, and Charlotte. Where are you based?"},
    {k:['email','contact','reach','talk to','human','call you','number'],a:"You can reach us at <a href='tel:"+CONFIG.PHONE+"'>(602) 476-4877</a> or <a href='mailto:"+CONFIG.EMAIL+"'>"+CONFIG.EMAIL+"</a>. Want me to have a strategist call <i>you</i>? I can grab your info."},
    {k:['hello','hi','hey','yo','sup','good morning','good afternoon'],a:"Hey there! 👋 Welcome to Venz Media. I can tell you about our services, pricing, or our AI receptionist — or book you a free demo. What's on your mind?"},
    {k:['thank','thanks','appreciate'],a:"Anytime! 🙌 Want me to set up that free demo while you're here?"},
    {k:['who','what is venz','about','adaptive'],a:"Venz Media is a creative marketing agency that <b>builds brands</b> — digital, branding, content, social, consulting, and media buying. We're now supercharged with <b>Adaptive AI</b>, so your marketing actually answers the phone and follows up. Want to see it work?"},
  ];
  function open(){panel.classList.add('open');fab.classList.add('hide');input.focus();
    if(!started){started=true;bot("Hi! 👋 I'm the Venz Media AI assistant. I can answer questions or book you a <b>free demo</b> in 30 seconds. What can I do for you?");setChips(['💬 Services','💰 Pricing','🤖 AI receptionist','📅 Book a demo']);}}
  function shut(){panel.classList.remove('open');fab.classList.remove('hide');}
  function scroll(){body.scrollTop=body.scrollHeight;}
  function add(t,w){const d=document.createElement('div');d.className='cmsg '+w;d.innerHTML=t;body.appendChild(d);scroll();return d;}
  function user(t){add(t,'user');}
  function setChips(a){chips.innerHTML='';(a||[]).forEach(c=>{const b=document.createElement('button');b.className='chip';b.textContent=c;b.onclick=()=>handle(c);chips.appendChild(b)});}
  function typing(){return add('<span></span><span></span><span></span>','bot typing');}
  function bot(t,cb){const x=typing();setTimeout(()=>{x.remove();add(t,'bot');cb&&cb();},680+Math.random()*420);}
  function startBooking(){mode='book';step=1;setChips([]);bot("Awesome — let's get you booked! 🎉 First, what's your <b>name</b>?");}
  function booking(text){
    if(step===1){lead.name=text;step=2;bot(`Nice to meet you, ${text.split(' ')[0]}! What's the best <b>email</b> for you?`);}
    else if(step===2){if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text)){bot("Hmm, that doesn't look like a valid email — mind trying again?");return;}lead.email=text;step=3;bot("Got it. And your <b>phone number</b>? (Where our AI can text your confirmation.)");}
    else if(step===3){lead.phone=text;step=4;bot("Last one — what do you need most? 👇");setChips(['🌐 New website','🤖 AI receptionist','🎨 Branding','📱 Social & content','🚀 Everything']);}
    else if(step===4){lead.interest=text.replace(/^[^\w]+/,'');setChips([]);sendLead({...lead,source:'chat-bot'});
      bot(`Perfect — you're all set, ${lead.name.split(' ')[0]}! ✅ A strategist will reach out within one business day. Want to lock in a time now? Call <a href='tel:${CONFIG.PHONE}'>(602) 476-4877</a> and our AI will book you on the spot.`,()=>{setChips(['📅 Book another','💬 Ask a question']);mode='free';step=0;});}
  }
  function answer(text){
    const low=text.toLowerCase();
    if(mode==='book'){booking(text);return;}
    if((low.includes('demo')||low.includes('book')||low.includes('schedule')||low.includes('appointment')||low.includes('get started')||low==='yes'||low==='sure'||low.includes('sign me up'))){startBooking();return;}
    let hit=null,best=0;for(const e of KB){const s=e.k.filter(k=>low.includes(k)).length;if(s>best){best=s;hit=e;}}
    if(hit){bot(hit.a,()=>setChips(['📅 Book a demo','💰 Pricing','🤖 AI receptionist','📞 Call now']));return;}
    bot("Good question! The fastest way to a real answer is a quick chat with our team. Want me to book a <b>free demo</b>, or call us at <a href='tel:"+CONFIG.PHONE+"'>(602) 476-4877</a>.",()=>setChips(['📅 Yes, book a demo','💬 Ask something else']));
  }
  function handle(text){text=(text||'').trim();if(!text)return;user(text);input.value='';
    if(/^📅|book a demo|book another|yes, book/i.test(text)){startBooking();return;}
    if(/^💰|pricing/i.test(text)){answer('pricing');return;}
    if(/^🤖|ai receptionist/i.test(text)){answer('ai receptionist');return;}
    if(/^📞|call now/i.test(text)){location.href='tel:'+CONFIG.PHONE;return;}
    if(/^💬|^ask|services/i.test(text)&&!/book/i.test(text)){if(/services/i.test(text)){answer('services')}else{bot("Sure — ask me anything about our services, pricing, or AI! 😊");setChips(['Services','Pricing','AI receptionist','Locations'])}return;}
    answer(text);}
  fab.onclick=open;close.onclick=shut;send.onclick=()=>handle(input.value);
  input.addEventListener('keydown',e=>{if(e.key==='Enter')handle(input.value)});
}

/* ============================================================
   CONTACT / GENERIC FORMS  (any form with class .venz-form)
   ============================================================ */
function initForms(){
  document.querySelectorAll('.venz-form').forEach(form=>{
    form.addEventListener('submit',async e=>{
      e.preventDefault();let valid=true;
      form.querySelectorAll('[required]').forEach(f=>{const field=f.closest('.field');let bad=!f.value.trim();
        if(f.type==='email')bad=!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value);
        field.classList.toggle('err',bad);if(bad)valid=false;});
      if(!valid)return;
      const fd=new FormData(form),payload={source:form.dataset.source||'contact-form'};
      const help=[];fd.forEach((v,k)=>{if(k==='help[]')help.push(v);else payload[k]=v;});
      if(help.length)payload.help=help.join(', ');
      const btn=form.querySelector('button[type=submit]');if(btn){btn.disabled=true;btn.textContent='Sending…';}
      await sendLead(payload);
      const success=form.parentElement.querySelector('.form-success');
      form.style.display='none';if(success)success.classList.add('show');
    });
    form.querySelectorAll('input,select,textarea').forEach(f=>f.addEventListener('input',()=>f.closest('.field')?.classList.remove('err')));
  });
}

console.log('%c⚡ Venz Media · Supercharged by Adaptive AI','color:#CC3366;font-size:14px;font-weight:bold');
console.log('%cMulti-page site. Leads → localStorage + CONFIG.GHL_WEBHOOK (set it in assets/site.js).','color:#3481C0');
