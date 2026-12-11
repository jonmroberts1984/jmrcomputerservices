// JMR Computer Services - page behaviour
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
function toggleFaq(btn){
  const a=btn.nextElementSibling,open=a.classList.contains('open');
  document.querySelectorAll('.faq-a.open').forEach(x=>{x.classList.remove('open');x.previousElementSibling.setAttribute('aria-expanded','false');});
  if(!open){a.classList.add('open');btn.setAttribute('aria-expanded','true');}
}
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
