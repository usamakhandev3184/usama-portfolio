// Project requests are local drafts. Only the visitor can send the final message.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const form = $('schedule-form');
  if (!form) return;
  const controls = form.elements;
  const field = key => controls.namedItem(key);
  const value = key => field(key).value.trim();
  const panels = [...form.querySelectorAll('[data-panel]')];
  const nav = [...form.querySelectorAll('[data-step-link]')];
  const params = new URLSearchParams(location.search);
  const service = [...field('service')].find(r => r.value === params.get('service'))?.value || '';
  const plan = service && ['Starter','Growth','Premium'].includes(params.get('plan')) ? params.get('plan') : '';
  const planName = () => value('service') === service ? plan : '';
  const key = 'usama-call-v1|' + service + '|' + plan;
  const fields = ['timezone','date','time','service','details','budget','timeline','name','email','company'];
  const zone = $('zone'), date = $('meeting-date'), time = $('custom-time');
  const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const common = [...new Set([localZone,'UTC','Asia/Karachi','Asia/Dubai','Asia/Riyadh','Europe/London','Europe/Paris','Europe/Berlin','America/New_York','America/Chicago','America/Denver','America/Los_Angeles','America/Toronto','America/Vancouver','Australia/Sydney','Australia/Perth'])];
  function zoneGroup(title,items) {
    const group = document.createElement('optgroup');
    group.label = title;
    for(const item of items) group.append(new Option(item.replaceAll('_',' '),item));
    zone.append(group);
  }
  zoneGroup('Common time zones', common);
  if(Intl.supportedValuesOf) zoneGroup('Other time zones',Intl.supportedValuesOf('timeZone').filter(z => !common.includes(z)));
  const pad = n => String(n).padStart(2,'0');
  const iso = ms => new Date(ms).toISOString().slice(0,10);
  const asDay = str => Date.parse(str + 'T00:00:00Z');
  const oneDay = 86400000;
  const dayTitle = str => new Date(asDay(str)).toLocaleDateString('en-GB',{weekday:'long',month:'long',day:'numeric',year:'numeric',timeZone:'UTC'});
  const formatters = new Map();
  function wallClock(ms,tz) {
    if (!formatters.has(tz)) formatters.set(tz,new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}));
    const p=Object.fromEntries(formatters.get(tz).formatToParts(ms).map(x=>[x.type,x.value]));
    return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute;
  }
  // Test both sides of daylight-saving changes to reject missing or duplicated wall times.
  function instants(day,clock,tz) {
    const wall = day+'T'+clock;
    const utc = Date.parse(wall+':00Z');
    if (!Number.isFinite(utc)) return [];
    const options = new Set();
    for (const shift of [-oneDay,0,oneDay]) {
      const sample = utc + shift;
      const offset = Date.parse(wallClock(sample,tz)+':00Z')-sample;
      if (wallClock(utc-offset,tz)===wall) options.add(utc-offset);
    }
    return [...options];
  }
  const today = () => wallClock(Date.now(),zone.value).slice(0,10);
  const first = day => day.slice(0,7)+'-01';
  let month, step=0, use24=false;
  function pretty(hhmm) {
    if (use24) return hhmm;
    const [h,m]=hhmm.split(':');
    return (+h%12||12)+':'+m+(+h>=12?' PM':' AM');
  }
  function formatted(ms,tz) {
    return new Intl.DateTimeFormat('en-GB',{timeZone:tz,weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:use24?'h23':'h12',timeZoneName:'shortOffset'}).format(ms);
  }
  function appointment() {
    if(!date.value) return {error:'Choose a date on the calendar.'};
    if(date.value<today()) return {error:'This date has passed in your selected time zone. Pick a future date.'};
    if(!time.value) return {error:'Choose a suggested time or enter your own.'};
    const matches=instants(date.value,time.value.slice(0,5),zone.value);
    if(matches.length!==1) return {error:'The clocks change at this time. Please choose another time to avoid a missing or repeated hour.'};
    if(matches[0]<=Date.now()) return {error:'This time has passed in your selected zone. Choose a later time or another day.'};
    return {client:formatted(matches[0],zone.value)+' · '+zone.value, host:formatted(matches[0],'Asia/Karachi')+' · Pakistan'};
  }
  function save(){
    try {
      const data = {step,use24,updated:Date.now()};
      for (const name of fields) data[name]=field(name).value;
      sessionStorage.setItem(key,JSON.stringify(data));
      $('saved').textContent='Draft saved in this tab';
    }catch{ $('saved').textContent='Draft available until you leave this page'; }
  }
  function restore(){
    zone.value=localZone;
    field('service').value=service;
    try{
      const data=JSON.parse(sessionStorage.getItem(key));
      if(!data || !data.updated || Date.now()-data.updated>86400000){sessionStorage.removeItem(key);return;}
      for (const name of fields) if(typeof data[name]==='string') field(name).value=data[name];
      if(!zone.value) zone.value=localZone;
      if(!/^\d{4}-\d\d-\d\d$/.test(date.value)||!Number.isFinite(asDay(date.value))) date.value='';
      use24=data.use24===true;
      step=[0,1,2].includes(data.step)?data.step:0;
      if(appointment().error) step=0;
      if(step===2&&(!value('service')||!value('details')||!value('budget')||!value('timeline')))step=1;
      $('saved').textContent='Draft restored in this tab';
    }catch{}
  }
  function shiftMonth(n){
    const d=new Date(asDay(month));
    d.setUTCMonth(d.getUTCMonth()+n);
    return iso(d);
  }
  function calendar(focus=''){
    const now=today(),start=asDay(month), day=new Date(start);
    $('month').textContent=day.toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
    $('earlier').disabled=month<=first(now);
    $('later').disabled=month.slice(0,4)==='9999' && month.slice(5,7)==='12';
    const cells=document.createDocumentFragment();
    const gap=(day.getUTCDay()+6)%7;
    const count=(asDay(shiftMonth(1))-start)/oneDay;
    for(let i=0;i<count;i++){
      const stamp=iso(start+i*oneDay);
      const b=document.createElement('button');
      b.type='button'; b.dataset.date=stamp; b.textContent=i+1;
      b.setAttribute('aria-label',dayTitle(stamp));
      b.setAttribute('aria-pressed',String(stamp===date.value));
      if (stamp===now) b.setAttribute('aria-current','date');
      if(i===0)b.style.gridColumnStart=gap+1;
      b.disabled=stamp<now;
      cells.append(b);
    }
    $('dates').replaceChildren(cells);
    if(focus)$('dates').querySelector('[data-date="'+focus+'"]')?.focus({preventScroll:true});
  }
  const suggestions=['09:00','10:30','12:00','14:00','15:30','17:00','18:30','20:00'];
  for(const v of suggestions){
    const b=document.createElement('button');
    b.type='button'; b.dataset.clock=v;
    $('suggestions').append(b);
  }
  function refreshTime(){
    const current=wallClock(Date.now(),zone.value);
    $('hour-mode').textContent=use24?'12h':'24h';
    $('hour-mode').setAttribute('aria-label',use24?'Use 12-hour clock':'Use 24-hour clock');
    for(const b of $('suggestions').children){
      const v=b.dataset.clock;
      b.textContent=pretty(v);
      b.setAttribute('aria-pressed',String(time.value===v));
      b.disabled=!!date.value && (date.value+'T'+v<=current || instants(date.value,v,zone.value).length!==1);
    }
    const a=appointment();
    $('my-time').textContent=a.client || (date.value?dayTitle(date.value):'Select a date and time');
    $('host-time').textContent=a.host || (date.value||time.value?a.error:'Times are suggestions. I’ll confirm by email or WhatsApp.');
    $('host-time').classList.toggle('warn',!!(a.error&&date.value&&time.value));
  }
  function clearNotice(){
    $('request-error').hidden=true;
    $('reset-check').hidden=true;
    form.querySelector('[data-form-status]').textContent='';
    form.querySelector('.manual-draft')?.remove();
    form.querySelectorAll('[aria-invalid]').forEach(el=>el.removeAttribute('aria-invalid'));
  }
  function change(){
    clearNotice();
    $('plan-note').hidden=!planName();
    $('plan-note').textContent=planName()?planName()+' plan · '+service:'';
    save();
  }
  function selectDate(stamp){
    date.value=stamp;month=first(stamp);calendar(stamp);refreshTime();change();
  }
  $('dates').addEventListener('click',e=>{if(e.target.dataset.date)selectDate(e.target.dataset.date);});
  $('dates').addEventListener('keydown',e=>{
    const n={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
    if(n&&e.target.dataset.date){
      e.preventDefault();
      const d=iso(asDay(e.target.dataset.date)+n*oneDay);
      if(d>=today()){month=first(d);calendar(d);}
    }
  });
  $('earlier').onclick=()=>{month=shiftMonth(-1);calendar();};
  $('later').onclick=()=>{month=shiftMonth(1);calendar();};
  $('today').onclick=()=>{selectDate(today());};
  $('hour-mode').onclick=()=>{use24=!use24;refreshTime();save();};
  $('suggestions').onclick=e=>{
    if(!e.target.dataset.clock)return;
    time.value=e.target.dataset.clock;refreshTime();change();
  };
  function input(e){
    if(e.target===zone){
      if(!date.value||month<first(today()))month=first(today());
      calendar();
    }
    if(e.target===time || e.target===zone) refreshTime();
    change();
  }
  form.addEventListener('input',input);
  form.addEventListener('change',input);
  function brief(){
    return [value('service')+(planName()?' · '+planName()+' plan':''),value('budget')+' · '+value('timeline'),value('details')].join('\n');
  }
  function show(n,focus=true){
    step=n;clearNotice();
    panels.forEach((s,i)=>s.hidden=i!==n);
    nav.forEach((b,i)=>{
      b.disabled=i>n;
      b.classList.toggle('done',i<n);
      if(i===n)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
    });
    $('previous').hidden=n===0;
    $('forward').hidden=n===2;
    $('send').hidden=n!==2;
    $('plan-note').hidden=!planName();
    $('plan-note').textContent=planName()?planName()+' plan · '+service:'';
    if(n===0){calendar();refreshTime();}
    if(n===2){
      const a=appointment();
      $('review-time').textContent=a.error||a.client+'\n'+a.host;
      $('review-brief').textContent=brief();
    }
    if(focus){
      save();
      panels[n].querySelector('h2').focus({preventScroll:true});
      form.closest('.booking-panel').scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function invalid(n,message,control){
    if(n!==step)show(n);
    $('request-error').textContent=message;
    $('request-error').hidden=false;
    if(control){
      control.setAttribute('aria-invalid','true');
      control.setAttribute('aria-describedby','request-error');
      control.focus({preventScroll:true});
    }
    $('request-error').scrollIntoView({block:'nearest'});
    return false;
  }
  function valid(n){
    const a=appointment();
    if(a.error){refreshTime();return invalid(0,a.error,!date.value||date.value<today()?$('dates').querySelector('button:enabled'):time);}
    if(n===0)return true;
    if(!value('service'))return invalid(1,'Choose a service, or select Other / hiring enquiry.',field('service')[0]);
    if(!value('details'))return invalid(1,'Please describe your project in a few words.',field('details'));
    if(!value('budget'))return invalid(1,'Choose a budget range or request a custom quote.',field('budget'));
    if(!value('timeline'))return invalid(1,'Choose a timeline or select Flexible.',field('timeline'));
    if(n===1)return true;
    if(!value('name'))return invalid(2,'Please enter your name.',field('name'));
    if(!field('email').validity.valid||!value('email'))return invalid(2,'Enter a valid email address so I can reply.',field('email'));
    return true;
  }
  $('forward').onclick=()=>{if(valid(step))show(step+1);};
  $('previous').onclick=()=>show(Math.max(0,step-1));
  nav.forEach((b,i)=>b.onclick=()=>{if(i<step)show(i);});
  for(const b of form.querySelectorAll('[data-edit]'))b.onclick=()=>show(+b.dataset.edit);
  $('discard').onclick=()=>{$('reset-check').hidden=false;$('keep').focus();};
  $('keep').onclick=()=>{$('reset-check').hidden=true;$('discard').focus();};
  $('erase').onclick=()=>{
    form.reset();
    for(const k of fields)field(k).value='';
    zone.value=localZone;field('service').value=service;
    month=first(today());use24=false;show(0);
    try{sessionStorage.removeItem(key);}catch{}
    $('saved').textContent='Draft cleared';
  };
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(!valid(step))return;
    if(step<2){show(step+1);return;}
    save();clearNotice();
    const a=appointment(), api=window.UsamaPortfolio;
    const body=['Hello Usama, I’d like to request a 30-minute project call.', '',
      'Preferred time: '+a.client,'Your local time: '+a.host,'',
      'Service: '+value('service')+(planName()?' · '+planName()+' plan':''),
      'Budget (USD): '+value('budget'),'Timeline: '+value('timeline'),'Brief: '+value('details'),'',
      'Name: '+value('name'),'Email: '+value('email'),...(value('company')?['Company: '+value('company')]:[]),
      '', 'Please confirm this time or suggest an alternative.'].join('\n');
    const method=e.submitter?.value;
    if(method==='copy'||!method)return api.copyDraft(form,body);
    const url=method==='email'?api.emailUrl('Project call request — '+value('service'),body):api.whatsappUrl(body);
    api.openDraft(url);
    const status=form.querySelector('[data-form-status]');
    status.textContent='Press Send in your app to request this time. If it did not open, copy your message and email '+api.contact.email+'.';
  });
  restore();
  month=first(date.value&&date.value>=today()?date.value:today());
  show(step,false);
  window.addEventListener('pageshow',()=>{if(!step){calendar();refreshTime();}});
})();
