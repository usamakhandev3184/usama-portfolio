/* Interactive creator showcase — no network dependencies or actual video claims. */
(() => {
  'use strict';
  function creatorMotion() {
    const rail=document.querySelector('[data-reel-viewport]');
    const ticker=document.querySelector('[data-ticker]');
    if(!rail||!ticker)return;
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const play=document.querySelector('[data-reel-toggle]');
    const playLabel=document.querySelector('[data-reel-toggle-label]');
    const previous=document.querySelector('[data-reel-prev]');
    const next=document.querySelector('[data-reel-next]');
    const tickerBtn=document.querySelector('[data-ticker-toggle]');
    const tickerLabel=document.querySelector('[data-ticker-label]');
    const home=document.querySelector('[data-view="home"]');
    let paused=motion.matches, tickerPaused=motion.matches, hovering=false, focused=false, visible=false;
    let direction=1, frame=0, previousTime=0, position=0;
    const maxScroll=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
    const isHome=()=>home&&!home.hidden;
    const canMove=()=>!paused&&!hovering&&!focused&&!motion.matches&&visible&&isHome()&&!document.hidden&&maxScroll()>2;
    function updateToggles(){
      play.setAttribute('aria-pressed',String(paused));playLabel.textContent=paused?'Play showcase':'Pause showcase';
      ticker.dataset.paused=String(tickerPaused);
      tickerBtn.setAttribute('aria-pressed',String(tickerPaused));
      tickerBtn.setAttribute('aria-label',tickerPaused?'Play service ticker':'Pause service ticker');
      tickerLabel.textContent=tickerPaused?'Play':'Pause';
      play.disabled=motion.matches||maxScroll()<3;tickerBtn.disabled=motion.matches;
      previous.disabled=maxScroll()<3;next.disabled=maxScroll()<3;
      if(motion.matches){playLabel.textContent='Motion off';tickerLabel.textContent='Motion off'}
    }
    function stop(){if(frame)cancelAnimationFrame(frame);frame=0;previousTime=0;rail.classList.remove('is-auto')}
    function animate(time){
      frame=0;
      if(!canMove()){stop();return}
      if(!previousTime){previousTime=time;position=rail.scrollLeft}
      const dt=Math.min(35,time-previousTime);previousTime=time;
      position+=direction*dt*.043;
      const limit=maxScroll();
      if(position>=limit){position=limit;direction=-1}
      else if(position<=0){position=0;direction=1}
      rail.scrollLeft=position;
      frame=requestAnimationFrame(animate)
    }
    function refresh(){
      updateToggles();
      if(canMove()&&!frame){position=rail.scrollLeft;previousTime=0;rail.classList.add('is-auto');frame=requestAnimationFrame(animate)}
      else if(!canMove())stop()
    }
    function pause(){paused=true;refresh()}
    play.addEventListener('click',()=>{if(motion.matches)return;paused=!paused;refresh()});
    tickerBtn.addEventListener('click',()=>{if(motion.matches)return;tickerPaused=!tickerPaused;updateToggles()});
    function move(dir){
      pause();
      const slot=rail.querySelector('.reel-slot');
      const width=slot?slot.getBoundingClientRect().width:230;
      rail.scrollBy({left:dir*(width+18),behavior:motion.matches?'auto':'smooth'})
    }
    previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
    rail.addEventListener('mouseenter',()=>{hovering=true;refresh()});
    rail.addEventListener('mouseleave',()=>{hovering=false;refresh()});
    rail.addEventListener('focusin',()=>{focused=true;refresh()});
    rail.addEventListener('focusout',()=>{requestAnimationFrame(()=>{focused=rail.contains(document.activeElement);refresh()})});
    rail.addEventListener('keydown',e=>{
      if(e.target!==rail)return;
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
      if(e.key==='Home'||e.key==='End'){e.preventDefault();pause();rail.scrollTo({left:e.key==='Home'?0:maxScroll(),behavior:motion.matches?'auto':'smooth'})}
    });
    rail.addEventListener('wheel',()=>pause(),{passive:true});
    let drag=null, suppressClickUntil=0;
    rail.addEventListener('pointerdown',e=>{
      pause();
      if(e.pointerType==='mouse'&&e.button===0)drag={id:e.pointerId,x:e.clientX,scroll:rail.scrollLeft,active:false}
    });
    rail.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId||e.buttons!==1)return;
      const dx=e.clientX-drag.x;
      if(!drag.active&&Math.abs(dx)>7){drag.active=true;rail.classList.add('is-dragging');try{rail.setPointerCapture(e.pointerId)}catch{}}
      if(drag.active){rail.scrollLeft=drag.scroll-dx;e.preventDefault()}
    });
    function release(e){
      if(!drag)return;
      if(drag.active){suppressClickUntil=performance.now()+300;rail.classList.remove('is-dragging');try{if(rail.hasPointerCapture(e.pointerId))rail.releasePointerCapture(e.pointerId)}catch{}}
      drag=null
    }
    rail.addEventListener('pointerup',release);rail.addEventListener('pointercancel',release);
    rail.addEventListener('click',e=>{if(performance.now()<suppressClickUntil){e.preventDefault();e.stopImmediatePropagation()}},true);
    if('IntersectionObserver' in window){
      const watcher=new IntersectionObserver(es=>{visible=es.some(e=>e.isIntersecting);refresh()},{threshold:.08});
      watcher.observe(rail)
    }else visible=true;
    const onMotion=()=>{if(motion.matches){paused=true;tickerPaused=true}refresh()};
    motion.addEventListener?.('change',onMotion);
    document.addEventListener('visibilitychange',refresh);
    window.addEventListener('resize',refresh,{passive:true});
    window.addEventListener('hashchange',()=>requestAnimationFrame(refresh));
    document.addEventListener('portfolio:route-reveal',refresh);
    refresh();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',creatorMotion,{once:true});
  else creatorMotion();
})();
