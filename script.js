document.getElementById('year').textContent = new Date().getFullYear();

/* ============ DATA ============ */
const TECH = [
  ['html5','HTML5'],['css3','CSS3'],['javascript','JavaScript'],['typescript','TypeScript'],
  ['react','React'],['nextjs','Next.js'],['tailwindcss','Tailwind CSS'],['nodejs','Node.js'],
  ['express','Express.js'],['mongodb','MongoDB'],['git','Git'],['github','GitHub'],
  ['postman','Postman'],['figma','Figma']
];

const PROJECTS = [
  {
    title:'YouTube Clone', mark:'YT',
    icon:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>',
    grad:'linear-gradient(155deg,rgba(124,58,237,.35),rgba(59,130,246,.15))',
    desc:"A pixel-faithful clone of YouTube's core watching experience — dynamic video grid, responsive nav and player layout — built to master real-world component structure and state-driven UI.",
    tags:['HTML','CSS','JavaScript'],
    live:'https://youtube-clone-pi-sandy.vercel.app/', code:'https://github.com/EhteshamRazaa'
  },
  {
    title:'Eagle Infratech Clone', mark:'EI',
    icon:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>',
    grad:'linear-gradient(155deg,rgba(59,130,246,.35),rgba(34,211,238,.15))',
    desc:'A marketing-site rebuild for an electrical-services provider, featuring a Swiper-powered service carousel and a fully responsive, conversion-focused layout.',
    tags:['HTML','CSS','JavaScript','Bootstrap','Swiper.js'],
    live:'https://eagle-infratech-clone.vercel.app/', code:'https://github.com/EhteshamRazaa'
  },
  {
    title:'Technocratic Solutions Clone', mark:'TS',
    icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    grad:'linear-gradient(155deg,rgba(124,58,237,.3),rgba(34,211,238,.2))',
    desc:'A full-page scroll experience for a contract-technical-staffing company, combining Fullpage.js section transitions with an EmailJS-powered contact flow.',
    tags:['HTML','CSS','JavaScript','Bootstrap','Fullpage.js','Email.js'],
    live:'https://techno-cratic-solutionsclonne.vercel.app/', code:'https://github.com/EhteshamRazaa'
  },
  {
    title:'TLS Technology Clone', mark:'TL',
    icon:'<svg viewBox="0 0 24 24" fill="#fff"><path d="M11 2h2v9h9v2h-9v9h-2v-9H2v-2h9z"/></svg>',
    grad:'linear-gradient(155deg,rgba(34,211,238,.3),rgba(124,58,237,.2))',
    desc:'A digital-marketing-for-doctors landing page focused on clear service tiers and a trust-building layout for a healthcare-adjacent audience.',
    tags:['HTML','CSS','JavaScript','Bootstrap'],
    live:'https://tls-technology-clone.vercel.app/', code:'https://github.com/EhteshamRazaa'
  },
  {
    title:'Therapy Website', mark:'TW',
    icon:'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 21s-6.5-4.35-9-8.5C1 9 2.5 5 6 5c2 0 3.5 1.5 4 3 .5-1.5 2-3 4-3 3.5 0 5 4 5 7.5-2.5 4.15-7 8.5-7 8.5z"/></svg>',
    grad:'linear-gradient(155deg,rgba(59,130,246,.3),rgba(124,58,237,.2))',
    desc:'A calm, accessible landing page for a therapy and counselling practice, designed around soft visual pacing and an easy path to booking a session.',
    tags:['HTML','CSS','JavaScript','Bootstrap'],
    live:'https://therapy-website-six.vercel.app/', code:'https://github.com/EhteshamRazaa'
  }
];

const TIMELINE = [
  {date:'Sept 2020 — June 2024', title:'B.Tech, Computer Science & Engineering', org:'Integral University, Lucknow', desc:'Built a foundation in data structures, web fundamentals and software engineering practices.'},
  {date:'Jul 2023 — Aug 2023', title:'Summer Training Program', org:'Maniversity, In-College Program', desc:'Hands-on training program focused on practical web-development skills.'},
  {date:'2024 — Present', title:'MERN Stack Training', org:'Qspider', desc:'Hands-on training in the MERN stack — MongoDB, Express.js, React and Node.js — building full-stack, production-style applications.'}
];

const CERTS = [
  {title:'Summer Training Program', org:'Maniversity · Jul – Aug 2023', desc:'In-college practical training program covering front-end web development fundamentals.'},
  {title:'MERN Stack Training', org:'Qspider', desc:'Hands-on training covering MongoDB, Express.js, React and Node.js for building full-stack applications.'}
];

const TESTIMONIALS = [
  {q:'Delivered a pixel-accurate rebuild faster than we expected, and communicated clearly at every step.', name:'Project Client', role:'Small Business Owner'},
  {q:'Sharp eye for detail and genuinely cares about how the final UI feels to use, not just how it looks.', name:'College Mentor', role:'Integral University'},
  {q:'Picked up our requirements quickly and turned around a clean, responsive layout with minimal back-and-forth.', name:'Freelance Client', role:'Service Business'}
];

/* ============ RENDER ============ */
const techGrid = document.getElementById('techGrid');
TECH.forEach(([slug,label])=>{
  techGrid.insertAdjacentHTML('beforeend', `
    <div class="tech-card glass reveal">
      <div class="tech-icon-wrap"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg" alt="${label}" loading="lazy" onerror="this.src='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-plain.svg'"></div>
      <span>${label}</span>
    </div>`);
});

const projectGrid = document.getElementById('projectGrid');
PROJECTS.forEach(p=>{
  projectGrid.insertAdjacentHTML('beforeend', `
    <article class="project-card glass reveal">
      <div class="project-thumb" style="background:${p.grad}">
        <img class="thumb-shot" src="https://api.microlink.io/?url=${encodeURIComponent(p.live)}&screenshot=true&meta=false&embed=screenshot.url" alt="${p.title} screenshot" loading="lazy">
        <div class="thumb-chrome"><span></span><span></span><span></span></div>
        <div class="thumb-icon">${p.icon}</div>
        <div class="thumb-mark">${p.mark}</div>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tag-row">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <div class="project-actions">
          <a href="${p.live}" target="_blank" rel="noopener" class="btn btn-primary btn-sm magnetic">Live Demo ↗</a>
          <a href="${p.code}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm magnetic">GitHub</a>
        </div>
      </div>
    </article>`);
});

const timeline = document.getElementById('timeline');
TIMELINE.forEach(t=>{
  timeline.insertAdjacentHTML('beforeend', `
    <div class="t-item reveal">
      <div class="t-dot"></div>
      <div class="t-date">${t.date}</div>
      <div class="t-card glass">
        <h4>${t.title}</h4>
        <p><b style="color:var(--text-dim)">${t.org}</b><br>${t.desc}</p>
      </div>
    </div>`);
});

const certGrid = document.getElementById('certGrid');
CERTS.forEach(c=>{
  certGrid.insertAdjacentHTML('beforeend', `
    <div class="cert-card glass reveal">
      <div class="cert-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10z"/><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5"/></svg></div>
      <div><h4>${c.title}</h4><div class="cert-org">${c.org}</div><p>${c.desc}</p></div>
    </div>`);
});

const testiGrid = document.getElementById('testiGrid');
TESTIMONIALS.forEach(t=>{
  const initials = t.name.split(' ').map(w=>w[0]).join('');
  testiGrid.insertAdjacentHTML('beforeend', `
    <div class="testi-card glass reveal">
      <p class="testi-quote">${t.q}</p>
      <div class="testi-person">
        <div class="testi-avatar">${initials}</div>
        <div><div class="testi-name">${t.name}</div><div class="testi-role">${t.role}</div></div>
      </div>
    </div>`);
});

/* ============ NAVBAR SCROLL STATE ============ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', ()=>{
  navbar.classList.toggle('scrolled', window.scrollY > 40);
},{passive:true});

/* ============ MOBILE MENU ============ */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', ()=>{
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
  hamburger.classList.remove('active'); mobileMenu.classList.remove('open');
}));

/* ============ BACK TO TOP ============ */
document.getElementById('backTop').addEventListener('click', ()=> window.scrollTo({top:0,behavior:'smooth'}));

/* ============ CURSOR GLOW ============ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
const glow = document.getElementById('cursorGlow');
let gx=innerWidth/2, gy=innerHeight/2, tx=gx, ty=gy;
if(!coarsePointer){
  window.addEventListener('mousemove', e=>{ tx=e.clientX; ty=e.clientY; });
  (function loop(){
    gx += (tx-gx)*0.12; gy += (ty-gy)*0.12;
    glow.style.transform = `translate(${gx}px,${gy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  })();
}

/* ============ MAGNETIC BUTTONS ============ */
if(!coarsePointer && !reduceMotion){
  document.querySelectorAll('.magnetic').forEach(el=>{
    el.addEventListener('mousemove', e=>{
      const r = el.getBoundingClientRect();
      const relX = e.clientX - r.left - r.width/2;
      const relY = e.clientY - r.top - r.height/2;
      el.style.transform = `translate(${relX*0.18}px,${relY*0.35}px)`;
    });
    el.addEventListener('mouseleave', ()=>{ el.style.transform = ''; });
  });
}

/* ============ LAPTOP TILT ============ */
const heroVisual = document.getElementById('heroVisual');
const laptopWrap = document.getElementById('laptopWrap');
if(heroVisual && !coarsePointer && !reduceMotion){
  heroVisual.addEventListener('mousemove', e=>{
    const r = heroVisual.getBoundingClientRect();
    const px = (e.clientX - r.left)/r.width - 0.5;
    const py = (e.clientY - r.top)/r.height - 0.5;
    laptopWrap.style.transform = `rotateY(${px*16}deg) rotateX(${-py*16}deg)`;
  });
  heroVisual.addEventListener('mouseleave', ()=>{ laptopWrap.style.transform = 'rotateY(0) rotateX(0)'; });
}

/* ============ PARTICLES ============ */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function sizeCanvas(){
  canvas.width = innerWidth; canvas.height = Math.max(innerHeight, document.getElementById('top').offsetHeight);
}
function initParticles(){
  const count = innerWidth < 768 ? 0 : 46;
  particles = Array.from({length:count},()=>({
    x:Math.random()*canvas.width, y:Math.random()*Math.min(canvas.height, innerHeight),
    r:Math.random()*1.6+0.6, vx:(Math.random()-0.5)*0.15, vy:(Math.random()-0.5)*0.15,
    a:Math.random()*0.5+0.15
  }));
}
function drawParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0)p.x=canvas.width; if(p.x>canvas.width)p.x=0;
    if(p.y<0)p.y=innerHeight; if(p.y>innerHeight)p.y=0;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle = `rgba(124,58,237,${p.a})`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
sizeCanvas(); initParticles();
if(!reduceMotion) drawParticles();
window.addEventListener('resize', ()=>{ sizeCanvas(); initParticles(); },{passive:true});

/* ============ SCROLL REVEALS (GSAP) ============ */
if(window.gsap){
  gsap.registerPlugin(ScrollTrigger);
  const dur = reduceMotion ? 0 : 0.9;

  gsap.timeline({defaults:{ease:'power3.out'}})
    .to('.hero-title .line', {opacity:1, y:0, duration:dur, stagger:0.12, delay:0.15})
    .to('.hero-sub', {opacity:1, y:0, duration:dur}, '-=0.5')
    .to('.hero-actions', {opacity:1, y:0, duration:dur}, '-=0.5')
    .to('.hero-socials', {opacity:1, y:0, duration:dur}, '-=0.5')
    .to('.hero-visual', {opacity:1, y:0, duration:1.1}, '-=0.8');

  document.querySelectorAll('.section .reveal').forEach(el=>{
    gsap.to(el, {
      opacity:1, y:0, duration:dur, ease:'power3.out',
      scrollTrigger:{trigger:el, start:'top 88%'}
    });
  });

  gsap.to('.blob-1',{y:120,ease:'none',scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:1}});
  gsap.to('.blob-2',{y:-90,ease:'none',scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:1}});
  gsap.to('.blob-3',{y:150,ease:'none',scrollTrigger:{trigger:'body',start:'top top',end:'bottom bottom',scrub:1}});
} else {
  document.querySelectorAll('.reveal').forEach(el=>{ el.style.opacity=1; el.style.transform='none'; });
}

/* ============ CONTACT FORM (mailto) ============ */
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const fd = new FormData(this);
  const name = fd.get('name'), email = fd.get('email'), subject = fd.get('subject') || 'Portfolio Contact';
  const message = fd.get('message');
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  const btn = document.getElementById('formSubmit');
  const original = btn.textContent;
  window.location.href = `mailto:ehteshamraza65@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  btn.textContent = 'Opening your email app…';
  setTimeout(()=>{ btn.textContent = original; }, 2500);
});
