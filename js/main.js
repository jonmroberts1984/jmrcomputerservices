// JMR Computer Services - page behaviour
document.documentElement.classList.add('js');

// Scroll reveal (skipped when the visitor prefers reduced motion)
const reveals=document.querySelectorAll('.reveal');
if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  reveals.forEach(el=>el.classList.add('visible'));
}else{
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
  },{threshold:.12});
  reveals.forEach(el=>obs.observe(el));
}

// Mobile menu
const burger=document.querySelector('.hamburger'),menu=document.getElementById('mobile-menu');
if(burger&&menu){
  const setMenu=open=>{menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open?'true':'false');};
  burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);burger.focus();}});
}

// FAQ accordion
function toggleFaq(btn){
  const a=document.getElementById(btn.getAttribute('aria-controls')),open=btn.getAttribute('aria-expanded')==='true';
  document.querySelectorAll('.faq-q[aria-expanded="true"]').forEach(b=>{b.setAttribute('aria-expanded','false');document.getElementById(b.getAttribute('aria-controls')).classList.remove('open');});
  if(!open){a.classList.add('open');btn.setAttribute('aria-expanded','true');}
}

// Contact form (Netlify Forms, with inline success message)
const form=document.getElementById('contact-form');
if(form){form.addEventListener('submit',async function(e){
  e.preventDefault();
  const btn=document.getElementById('submit-btn');
  btn.textContent='Sending...';btn.disabled=true;
  try{
    const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
    if(res.ok){form.style.display='none';document.getElementById('form-success').style.display='block';}
    else{btn.textContent='Something went wrong — try again';btn.disabled=false;}
  }catch(err){btn.textContent='Something went wrong — try again';btn.disabled=false;}
});}

const yr=document.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();
