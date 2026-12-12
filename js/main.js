// JMR Computer Services - page behaviour
(function(){
  const $=id=>document.getElementById(id);
  const header=document.querySelector('.site-header');
  const burger=$('burger');
  const dd=document.querySelector('.dd');
  const ddBtn=dd&&dd.querySelector('button');

  // Mobile menu
  const setMenu=open=>{header.classList.toggle('open',open);burger.setAttribute('aria-expanded',open?'true':'false');};
  if(burger)burger.addEventListener('click',()=>setMenu(!header.classList.contains('open')));

  // Services dropdown (click / keyboard; hover handled in CSS on desktop)
  const setDd=open=>{dd.classList.toggle('open',open);ddBtn.setAttribute('aria-expanded',open?'true':'false');};
  if(ddBtn){
    ddBtn.addEventListener('click',()=>setDd(!dd.classList.contains('open')));
    document.addEventListener('click',e=>{if(!dd.contains(e.target))setDd(false);});
  }
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(dd&&dd.classList.contains('open')){setDd(false);ddBtn.focus();}
    else if(header.classList.contains('open')){setMenu(false);burger.focus();}
  });

  // Service filter (tabs, hero chips and dropdown group links)
  const cards=document.querySelectorAll('.card');
  const tabs=document.querySelectorAll('.tab');
  const grid=$('svc-grid'),showAll=$('show-all');
  let expanded=false;
  function filter(f){
    tabs.forEach(t=>t.setAttribute('aria-pressed',t.dataset.f===f?'true':'false'));
    cards.forEach(c=>{c.hidden=f!=='all'&&!c.dataset.c.split(' ').includes(f);});
    const collapse=f==='all'&&!expanded&&cards.length>6;
    if(grid)grid.classList.toggle('collapsed',collapse);
    if(showAll)showAll.hidden=!collapse;
  }
  if(showAll)showAll.addEventListener('click',()=>{expanded=true;filter('all');const c=cards[6];if(c){c.setAttribute('tabindex','-1');c.focus({preventScroll:true});}});
  filter('all');
  document.addEventListener('click',e=>{
    const f=e.target.closest('[data-f]');
    if(f){
      filter(f.dataset.f);
      if(f.tagName==='BUTTON'&&!f.classList.contains('tab'))$('services').scrollIntoView({behavior:'smooth'});
    }
    const a=e.target.closest('[data-svc]');
    if(a){const sel=$('f-service');sel.value=a.dataset.svc;}
    if(e.target.closest('.main-nav a')){setMenu(false);if(dd)setDd(false);}
  });

  // Contact form (Netlify Forms, with inline success message)
  const form=$('contact-form');
  if(form){form.addEventListener('submit',async function(e){
    e.preventDefault();
    const btn=$('submit-btn');
    btn.textContent='Sending...';btn.disabled=true;
    try{
      const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
      if(res.ok){form.style.display='none';$('form-success').style.display='block';}
      else{btn.textContent='Something went wrong, try again';btn.disabled=false;}
    }catch(err){btn.textContent='Something went wrong, try again';btn.disabled=false;}
  });}

  // Open / closed indicator (hours: Mon-Fri 5-10 pm, Sat & Sun 24 hours, Pacific time)
  const st=$('open-status');
  if(st){
    try{
      const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Vancouver',weekday:'short',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date());
      const day=parts.find(x=>x.type==='weekday').value,hr=+parts.find(x=>x.type==='hour').value%24;
      const weekend=day==='Sat'||day==='Sun';
      const open=weekend||(hr>=17&&hr<22);
      let txt='Open now';
      if(!open){
        if(hr<17)txt='Closed now · opens today at 5 pm';
        else if(day==='Fri')txt='Closed now · opens at midnight';
        else txt='Closed now · opens tomorrow at 5 pm';
      }
      $('open-text').textContent=txt;
      st.classList.toggle('open',open);
      st.hidden=false;
      const rows=document.querySelectorAll('.hours li');
      if(rows.length===2)rows[weekend?1:0].classList.add('today');
    }catch(err){}
  }

  const yr=$('year');if(yr)yr.textContent=new Date().getFullYear();
})();
