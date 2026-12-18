// JMR Computer Services - page behaviour
(function(){
  const $=id=>document.getElementById(id);
  const header=document.querySelector('.site-header');
  const burger=$('burger');
  const dds=[...document.querySelectorAll('.dd')];

  // Mobile menu
  const setMenu=open=>{header.classList.toggle('open',open);burger.setAttribute('aria-expanded',open?'true':'false');};
  if(burger)burger.addEventListener('click',()=>setMenu(!header.classList.contains('open')));

  // Dropdowns (click / keyboard; hover handled in CSS on desktop)
  const setDd=(d,open)=>{d.classList.toggle('open',open);d.querySelector('button').setAttribute('aria-expanded',open?'true':'false');};
  dds.forEach(d=>d.querySelector('button').addEventListener('click',()=>{const o=!d.classList.contains('open');dds.forEach(x=>setDd(x,false));setDd(d,o);}));
  document.addEventListener('click',e=>{dds.forEach(d=>{if(!d.contains(e.target))setDd(d,false);});});
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    const open=dds.find(d=>d.classList.contains('open'));
    if(open){setDd(open,false);open.querySelector('button').focus();}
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
    if(e.target.closest('.main-nav a')){setMenu(false);dds.forEach(d=>setDd(d,false));}
  });

  // Contact form (Netlify Forms, with inline success message)
  const form=$('contact-form');
  // Phone becomes required when the visitor asks to be called or texted
  if(form){form.addEventListener('change',e=>{
    if(e.target.name!=='contact-method')return;
    const need=e.target.value!=='Email';
    $('f-phone').required=need;
    $('phone-opt').textContent=need?'(Required)':'(Optional)';
  });}
  if(form){form.addEventListener('submit',async function(e){
    e.preventDefault();
    const btn=$('submit-btn');
    btn.textContent='Sending...';btn.disabled=true;
    try{
      const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
      if(res.ok){form.style.display='none';$('form-success').style.display='block';}
      else{btn.textContent='Something Went Wrong, Try Again';btn.disabled=false;}
    }catch(err){btn.textContent='Something Went Wrong, Try Again';btn.disabled=false;}
  });}

  // Open / closed indicator (Pacific time). Minutes from midnight: [opens, closes]
  const HOURS={Mon:[1020,1320],Tue:[1020,1320],Wed:[1020,1320],Thu:[1110,1320],Fri:[1020,1320],Sat:[720,1320],Sun:[540,1320]};
  const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const fmt=m=>{const h=Math.floor(m/60),mm=m%60,h12=h%12||12;return h12+(mm?':'+String(mm).padStart(2,'0'):'')+(h<12?' am':' pm');};
  const st=$('open-status');
  if(st){
    try{
      const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Vancouver',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date());
      const day=parts.find(x=>x.type==='weekday').value;
      const now=(+parts.find(x=>x.type==='hour').value%24)*60+(+parts.find(x=>x.type==='minute').value);
      const [o,c]=HOURS[day];
      const open=now>=o&&now<c;
      let txt='Open Now';
      if(!open){
        if(now<o)txt='Closed · Opens Today at '+fmt(o);
        else txt='Closed · Opens Tomorrow at '+fmt(HOURS[DAYS[(DAYS.indexOf(day)+1)%7]][0]);
      }
      $('open-text').textContent=txt;
      st.classList.toggle('open',open);
      st.hidden=false;
      document.querySelectorAll('.hours li[data-days]').forEach(r=>{if(r.dataset.days.split(' ').includes(day))r.classList.add('today');});
    }catch(err){}
  }

  const yr=$('year');if(yr)yr.textContent=new Date().getFullYear();
})();

// Reviews slider
document.querySelectorAll('.rev-track').forEach(function(t){var r=t.closest('section')||document;r.querySelectorAll('.rev-btn').forEach(function(b){b.addEventListener('click',function(){var d=+b.dataset.dir,w=t.clientWidth+14,max=t.scrollWidth-t.clientWidth,c=t.scrollLeft,x=c+d*w;if(x>max+5)x=c>=max-5?0:max;else if(x<-5)x=c<=5?max:0;t.scrollTo({left:x});});});});
