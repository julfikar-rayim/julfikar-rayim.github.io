// Mobile-first interactions and subtle motion
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle?.addEventListener('click',()=>{
 const open=nav.classList.toggle('open');
 menuToggle.setAttribute('aria-expanded',String(open));
 menuToggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 menuToggle.innerHTML=open?'<i class="fa-solid fa-xmark"></i>':'<i class="fa-solid fa-bars"></i>';
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 nav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');
 menuToggle?.setAttribute('aria-label','Open navigation');
 if(menuToggle)menuToggle.innerHTML='<i class="fa-solid fa-bars"></i>';
}));

// Remember the visitor's theme choice on this device.
const themeToggle=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('jr-theme');
if(savedTheme==='light')document.body.classList.add('light');
function updateThemeIcon(){const i=document.querySelector('#themeToggle i');if(i)i.className=document.body.classList.contains('light')?'fa-solid fa-sun':'fa-solid fa-moon';}
updateThemeIcon();
themeToggle?.addEventListener('click',()=>{
 document.body.classList.toggle('light');
 localStorage.setItem('jr-theme',document.body.classList.contains('light')?'light':'dark');updateThemeIcon();
});

// Project category filter.
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const f=btn.dataset.filter;
 document.querySelectorAll('.project-card').forEach(card=>{card.hidden=!(f==='all'||card.dataset.category===f);});
}));

// Scroll reveal with a gentle stagger; automatically disabled for reduced-motion users.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets=document.querySelectorAll('.section-head,.about-layout,.info-list,.filters,.project-card,.skill,.skill-summary,.service,.timeline-item,.journey-footer,.note-card,.contact-info,.contact-form');
revealTargets.forEach((el,index)=>{el.classList.add('reveal');el.style.setProperty('--reveal-delay',`${(index%4)*75}ms`);});
if(!reduceMotion&&'IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealTargets.forEach(el=>revealObserver.observe(el));
}else revealTargets.forEach(el=>el.classList.add('is-visible'));

// Reading progress, back-to-top and active section navigation.
const progress=document.getElementById('scrollProgress');
const backTop=document.getElementById('backToTop');
const navLinks=[...document.querySelectorAll('.nav a')];
const sections=[...document.querySelectorAll('main section[id]')];
let scrollTick=false;
function onScroll(){
 if(scrollTick)return;scrollTick=true;
 requestAnimationFrame(()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  const pct=max>0?(window.scrollY/max)*100:0;
  if(progress)progress.style.width=pct+'%';
  backTop?.classList.toggle('visible',window.scrollY>520);
  let current='';
  sections.forEach(section=>{if(window.scrollY>=section.offsetTop-150)current=section.id;});
  navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+current));
  scrollTick=false;
 });
}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
backTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}));

document.getElementById('year').textContent=new Date().getFullYear();

// Project quick-view modal: the card's own UI preview and truthful project status are reused.
const modal=document.getElementById('projectModal');
const modalImage=document.getElementById('modalImage');
const modalTitle=document.getElementById('modalTitle');
const modalStatus=document.getElementById('modalStatus');
const modalDescription=document.getElementById('modalDescription');
const projectDescriptions={
 'EduNexa':'A planned student and coaching-centre management platform concept, including student records, class operations and guardian communication workflows.',
 'NEXORA AI':'A multi-panel AI automation and SaaS concept exploring customer support, social channels and business workflows.',
 'PocketPilot':'A personal money-tracking app concept focused on everyday spending, budgets and BDT currency.',
 'MovieVerse':'A movie discovery and streaming-platform concept with a separate admin experience.',
 'StudyVerse':'A student companion concept for planning, notes, flashcards, focus sessions and learning progress.',
 'Smart Auto-Reply':'A research-stage concept for organizing and assisting replies across messaging platforms.'
};
function closeProjectModal(){modal?.classList.remove('open');modal?.setAttribute('aria-hidden','true');document.body.classList.remove('modal-open');}
document.querySelectorAll('.project-open').forEach(link=>link.addEventListener('click',e=>{
 e.preventDefault();const card=link.closest('.project-card');if(!card||!modal)return;
 const image=card.querySelector('img');const title=card.querySelector('h3')?.textContent.trim()||'Project';
 modalImage.src=image?.getAttribute('src')||'';modalImage.alt=image?.alt||title;
 modalTitle.textContent=title;modalStatus.textContent=card.querySelector('.status')?.textContent||'Project';
 modalStatus.className=card.querySelector('.status')?.className||'status';
 modalDescription.textContent=projectDescriptions[title]||'A selected project from my learning and building journey.';
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');
 document.getElementById('modalClose')?.focus();
}));
document.getElementById('modalClose')?.addEventListener('click',closeProjectModal);
modal?.querySelectorAll('[data-modal-close]').forEach(el=>el.addEventListener('click',closeProjectModal));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProjectModal();});
document.getElementById('modalContact')?.addEventListener('click',closeProjectModal);

// Add your real email address here before publishing. The form opens the visitor's email app.
const CONTACT_EMAIL='YOUR-EMAIL@example.com';
document.getElementById('contactForm')?.addEventListener('submit',e=>{
 e.preventDefault();
 if(CONTACT_EMAIL.startsWith('YOUR-')){document.getElementById('formHint').textContent='Please add your email address in script.js before publishing this form.';return;}
 const data=new FormData(e.currentTarget);const subject=encodeURIComponent('Portfolio message from '+data.get('name'));
 const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\n\n'+data.get('message'));
 window.location.href=`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});


// Desktop-only pointer tilt: subtle depth for skill and project cards.
if(!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches){
 document.querySelectorAll('.skill,.project-card').forEach(card=>{
  card.addEventListener('pointermove',event=>{
   const rect=card.getBoundingClientRect();
   const x=(event.clientX-rect.left)/rect.width;
   const y=(event.clientY-rect.top)/rect.height;
   const rotateY=(x-.5)*8;
   const rotateX=(.5-y)*7;
   card.style.transform=`perspective(850px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
  });
  card.addEventListener('pointerleave',()=>{card.style.transform='';});
 });
}
