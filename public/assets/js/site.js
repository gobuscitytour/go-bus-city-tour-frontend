/* GoBus site interactions. Ported from the inline scripts at the end of the static index.html
   (same DOM, same behaviour). Loaded once per page load, after React hydration, by
   components/SiteScripts.tsx. Pages are linked with plain <a> (full loads), so no re-init is needed.
   Changes vs the static site: forms POST to the backend API (gbForms), Lenis and the tour map are
   loaded from here, and the City Tour map only loads when its section is visible. */
(function(){
if(window.__gbSite)return;window.__gbSite=true;
document.documentElement.classList.add('js');

// Nav: mobile menu + dropdowns (Services, About Us)
const nav=document.getElementById('nav'),toggle=document.querySelector('.nav__toggle'),menu=document.getElementById('menu');
const drops=[...document.querySelectorAll('.nav__drop')];
const setDrop=(d,o)=>{d.classList.toggle('open',o);d.firstElementChild.setAttribute('aria-expanded',o);};
const closeMenu=()=>{nav.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');};
const closeDrop=()=>drops.forEach(d=>setDrop(d,false));
toggle.addEventListener('click',()=>{const o=nav.classList.toggle('menu-open');if(o)closeDrop();toggle.setAttribute('aria-expanded',o);toggle.setAttribute('aria-label',o?'Close menu':'Open menu');});
const hoverNav=matchMedia('(hover:hover) and (min-width:1101px)');
drops.forEach(d=>{
  const top=d.firstElementChild,flip=()=>{const o=!d.classList.contains('open');closeDrop();setDrop(d,o);};
  // Mouse: hover opens, a click follows the link. Touch and mobile menu: a tap opens or closes.
  top.addEventListener('click',e=>{if(hoverNav.matches)return;e.preventDefault();e.stopImmediatePropagation();flip();});
  // Keyboard: arrow down or space opens, Enter follows the link
  top.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key===' '){e.preventDefault();flip();}});
  d.addEventListener('mouseenter',()=>{if(hoverNav.matches){closeDrop();setDrop(d,true);}});
  d.addEventListener('mouseleave',()=>{if(hoverNav.matches)setDrop(d,false);});
  d.addEventListener('focusout',e=>{if(hoverNav.matches&&e.relatedTarget&&!d.contains(e.relatedTarget))setDrop(d,false);});
});
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{closeMenu();closeDrop();}));
document.addEventListener('click',e=>{if(!nav.contains(e.target)){closeMenu();closeDrop();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();closeDrop();}});
matchMedia('(min-width:1101px)').addEventListener('change',()=>{closeMenu();closeDrop();});
// Header turns solid white once the page scrolls
const onScroll=()=>nav.classList.toggle('scrolled',scrollY>30);onScroll();addEventListener('scroll',onScroll,{passive:true});
// Highlight the nav link for the section in view
const navLinks=[...document.querySelectorAll('#menu > li > a')];
// On the other pages the current page's tab stays highlighted, like Home on the home page
const here=navLinks.find(a=>a.hasAttribute('aria-current'));
if(here)here.classList.add('active');
else if('IntersectionObserver' in window){
  const so=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+en.target.id));}),{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('main section[id]').forEach(sec=>so.observe(sec));
}

// Preselect service when clicking a service's quote link
/* Smooth height changes: "See more services", "Show more questions" and the FAQ answers slide open and closed */
const gbEase='cubic-bezier(.2,.7,.2,1)',gbStill=matchMedia('(prefers-reduced-motion: reduce)');
// Animate el's height across a change. apply() makes the change; undo() reverses it so a shrinking change can be shown after the slide.
function gbSlide(el,apply,undo,dur,done){
  const h1=el.getBoundingClientRect().height;   // read before cancelling, so a reversed slide starts where the last one was
  if(el._gbA){el._gbA.cancel();}
  if(gbStill.matches){apply();done&&done();return;}
  apply();const h2=el.getBoundingClientRect().height;
  const shrink=h2<h1;if(shrink)undo();
  el.style.overflow='hidden';
  const a=el._gbA=el.animate({height:[h1+'px',h2+'px']},{duration:dur,easing:gbEase});
  const end=ok=>{if(el._gbA!==a)return;el._gbA=null;el.style.overflow='';if(shrink&&ok)apply();ok&&done&&done();};
  a.onfinish=()=>end(true);a.oncancel=()=>end(false);
}
function gbMore(list,btn,more,less,top,extra){
  btn.addEventListener('click',()=>{const o=!list.classList.contains('is-open');list.classList.toggle('no-anim',!o);
    btn.setAttribute('aria-expanded',o);btn.querySelector('.btn__tx').textContent=o?less:more;
    if(!o)extra&&extra();
    const dur=o?650:500;
    gbSlide(list,()=>list.classList.toggle('is-open',o),()=>list.classList.toggle('is-open',!o),dur);
    // Closing: keep the button where it was clicked, so the page stays in this section while the list folds up
    if(!o&&!gbStill.matches){const y0=btn.getBoundingClientRect().top,t0=performance.now();
      const keep=()=>{const dy=btn.getBoundingClientRect().top-y0;
        if(Math.abs(dy)>.5)window.scrollTo({top:scrollY+dy,behavior:'instant'});
        if(performance.now()-t0<dur+80)requestAnimationFrame(keep);};
      requestAnimationFrame(keep);}
    else if(!o){const t=top.getBoundingClientRect().top;if(t<0)window.scrollTo({top:scrollY+t-90,behavior:'auto'});}
  });
}
(()=>{const l=document.getElementById('faqList'),w=document.querySelector('.faq__more'),b=w&&w.querySelector('.btn');if(!l)return;
  const qs=[...l.querySelectorAll(':scope>details')];
  // FAQ answers: one open at a time, each slides open/closed and the answer fades in
  const shut=d=>gbSlide(d,()=>{d.open=false},()=>{d.open=true},380);
  qs.forEach(d=>{d.removeAttribute('name');const sm=d.querySelector('summary');
    sm.addEventListener('click',e=>{e.preventDefault();
      const want=!(d._want??d.open);d._want=want;
      if(!want){shut(d);return;}
      qs.forEach(o=>{if(o!==d&&(o._want??o.open)){o._want=false;shut(o);}});
      gbSlide(d,()=>{d.open=true},()=>{d.open=false},420);
      const pa=d.querySelector('p');if(pa&&!gbStill.matches)pa.animate({opacity:[0,1],transform:['translateY(-6px)','none']},{duration:420,easing:gbEase});
    });});
  if(!b)return;if(qs.length<=5){w.remove();return;}
  gbMore(l,b,'Show more questions','Show fewer questions',l,()=>qs.slice(5).forEach(d=>{d._want=false;if(d._gbA)d._gbA.cancel();d.open=false;}));
})();
/* Location search: type an address or place, pick it from the list; the map shows the highlighted result */
(()=>{const ins=[...document.querySelectorAll('input[data-loc]')];if(!ins.length)return;
const BOX=[-88.71,41.19,-87.52,42.50],inArea=(la,lo)=>lo>=BOX[0]&&lo<=BOX[2]&&la>=BOX[1]&&la<=BOX[3];
const API='https://photon.komoot.io/api/',REV='https://photon.komoot.io/reverse',C={lat:41.8781,lon:-87.6298};
const PIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const GPS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7.5"/></svg>';
const QUICK=[["O'Hare International Airport (ORD)",'Chicago, IL',41.9786,-87.9048],['Chicago Midway International Airport (MDW)','Chicago, IL',41.7868,-87.7522],['McCormick Place','2301 S Lake Shore Dr, Chicago, IL',41.8517,-87.6157],['Chicago Union Station','225 S Canal St, Chicago, IL',41.8787,-87.6403],['Navy Pier','600 E Grand Ave, Chicago, IL',41.8917,-87.6086]];
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// The map data files Chicago's own neighbourhoods under old townships; show "Chicago" instead
const CHI=/^(West Chicago|North Chicago|South Chicago|Lake|Lake View|Hyde Park|Jefferson|Rogers Park) Township$/;
const GEO=(document.body.dataset.api||'').replace(/\/+$/,'')+'/geocode',HOUSE=/^(\d+)[a-z]?\s+\S*.*[a-z]{2}/i;
const parse=f=>{const a={...f.properties};if(CHI.test(a.city||''))a.city='Chicago';if(a.state==='Illinois')a.state='IL';if(/^\d{5}$/.test(a.name||'')){a.name='ZIP '+a.name;a.postcode='';}
  const [lon,lat]=f.geometry.coordinates,st=[a.housenumber,a.street].filter(Boolean).join(' ');
  const title=a.name||st||a.city||'';const sub=[a.name&&st?st:'',a.name!==a.city?a.city:'',[a.state,a.postcode].filter(Boolean).join(' ')].filter(Boolean).join(', ');return{title,sub,lat,lon,no:a.housenumber||'',biz:!!a.name};};
let n=0,google=false; // google: our API answers with Google suggestions, so the free search is not needed
ins.forEach(inp=>{const fld=inp.closest('.field'),id='loc'+(++n);
  const pop=document.createElement('div');pop.className='dd__pop loc__pop';pop.hidden=true;pop.setAttribute('data-lenis-prevent','');
  pop.innerHTML='<div class="loc__map" hidden><iframe title="Map of the highlighted place" loading="lazy" tabindex="-1"></iframe></div><div class="dd__list loc__list" role="listbox" id="'+id+'"></div><p class="loc__foot"><span>Map data &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></span><span class="loc__g" translate="no" hidden>Google Maps</span></p>';
  // Credit the service the list came from
  const credit=g=>{const[o,gg]=pop.querySelectorAll('.loc__foot>span');o.hidden=g;gg.hidden=!g;};
  fld.appendChild(pop);
  const list=pop.querySelector('.loc__list'),map=pop.querySelector('.loc__map'),ifr=map.querySelector('iframe');
  const coords=document.createElement('input');coords.type='hidden';coords.name=inp.name+'_coords';fld.appendChild(coords);
  inp.setAttribute('role','combobox');inp.setAttribute('aria-autocomplete','list');inp.setAttribute('aria-expanded','false');inp.setAttribute('aria-controls',id);
  let items=[],act=-1,ctl,tq,tm,shownMap='';
  const showMap=it=>{clearTimeout(tm);if(!it||it.lat==null){map.hidden=true;return;}map.hidden=false;
    const k=it.lat.toFixed(5)+','+it.lon.toFixed(5);if(k===shownMap)return;
    tm=setTimeout(()=>{shownMap=k;const d=.012,e=.02;ifr.src='https://www.openstreetmap.org/export/embed.html?bbox='+(it.lon-e)+','+(it.lat-d)+','+(it.lon+e)+','+(it.lat+d)+'&layer=mapnik&marker='+it.lat+','+it.lon;},220);};
  const setAct=i=>{act=i;[...list.querySelectorAll('button')].forEach((b,j)=>{const on=j===i;b.classList.toggle('is-act',on);b.setAttribute('aria-selected',on);if(on){b.scrollIntoView({block:'nearest'});inp.setAttribute('aria-activedescendant',b.id);}});showMap(items[i]);};
  const render=(arr,head,msg)=>{items=arr;act=-1;
    list.innerHTML=(head?'<p class="loc__head">'+head+'</p>':'')+(msg?'<p class="loc__msg">'+msg+'</p>':'')+arr.map((it,i)=>'<button type="button" role="option" id="'+id+'o'+i+'">'+(it.gps?GPS:PIN)+'<span><b>'+esc(it.title)+'</b>'+(it.sub?'<small>'+esc(it.sub)+'</small>':'')+'</span></button>').join('');
    [...list.querySelectorAll('button')].forEach((b,i)=>{b.addEventListener('mousedown',e=>e.preventDefault());b.addEventListener('click',()=>choose(i));b.addEventListener('mouseenter',()=>setAct(i));});
    if(arr.length&&arr[0].lat!=null)setAct(0);else{map.hidden=true;}};
  const open=()=>{if(!pop.hidden)return;document.querySelectorAll('.loc__pop').forEach(p=>{if(p!==pop)p.hidden=true});pop.hidden=false;inp.setAttribute('aria-expanded','true');
    const r=fld.getBoundingClientRect();pop.classList.toggle('is-right',r.left+Math.max(r.width,300)>innerWidth-8);};
  const close=()=>{pop.hidden=true;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant');};
  const quick=()=>{credit(false);render([{title:'Use my current location',sub:'Find where you are now',gps:true}].concat(QUICK.map(([t,s,la,lo])=>({title:t,sub:s,lat:la,lon:lo}))),'Popular pickups');};
  const choose=i=>{const it=items[i];if(!it)return;
    if(it.gps){if(!navigator.geolocation){render([],'', 'Location is not available on this device.');return;}
      render([],'','Finding your location…');
      navigator.geolocation.getCurrentPosition(async p=>{const la=p.coords.latitude,lo=p.coords.longitude;if(!inArea(la,lo)){render([],'','You seem to be outside our Chicagoland service area. Type your pickup address instead.');return;}let v={title:'Current location',sub:'',lat:la,lon:lo};
        try{const r=await fetch(REV+'?lat='+la+'&lon='+lo+'&lang=en');const j=await r.json();if(j.features&&j.features[0])v=parse(j.features[0]);}catch(e){}
        items=[v];choose(0);},()=>render([],'','We could not get your location. Type the address instead.'),{timeout:10000});return;}
    inp.value=it.sub?it.title+', '+it.sub.split(', ').filter(x=>x!==it.title).slice(0,2).join(', '):it.title;
    coords.value=it.lat!=null?it.lat.toFixed(6)+','+it.lon.toFixed(6):'';close();inp.dispatchEvent(new Event('change',{bubbles:true}));};
  const search=q=>{clearTimeout(tq);if(ctl)ctl.abort();if(q.length<3){quick();return;}
    tq=setTimeout(async()=>{ctl=new AbortController();render([],'','Searching…');
      // Our API suggests everything when it uses Google. Otherwise two free sources are combined:
      // our API for street addresses (US Census) and Photon for places, streets and ZIPs.
      const sig=ctl.signal,no=(q.match(HOUSE)||[])[1];let places=[],homes=[],left=google?1:2,failed=0,asked=false,shown=false;const within=ms=>AbortSignal.any?AbortSignal.any([sig,AbortSignal.timeout(ms)]):sig;
      const draw=()=>{if(sig.aborted||!asked)return;
        if(google){if(shown)return;shown=true;credit(true);homes.length?render(homes):render([],'','No matches in our Chicagoland service area. Check the spelling, or enter the full address.');return;}
        credit(false);
        // With an exact address, leave out places at other house numbers and the same address twice
        const near=!no?places:places.filter(p=>p.no===no&&(p.biz||!homes.length)).concat(homes.length?[]:places.filter(p=>p.no!==no)),seen=new Set();
        const arr=homes.concat(near).filter(it=>{const k=it.title+'|'+it.sub;return it.title&&!seen.has(k)&&seen.add(k);}).slice(0,6);
        if(arr.length&&(!no||homes.length||!left))render(arr);
        else if(!left)render([],'',failed?'Keep what you typed. We will confirm the exact spot with you.':'No matches in our Chicagoland service area. Check the spelling, or enter the full address.');};
      const run=(req,ok,bad)=>req.then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(ok).catch(()=>{failed++;bad&&bad();}).finally(()=>{left--;draw();});
      if(!google)run(fetch(API+'?q='+encodeURIComponent(q)+'&limit=6&lang=en&lat='+C.lat+'&lon='+C.lon+'&location_bias_scale=0.6&bbox='+BOX.join(','),{signal:within(4000)}),j=>{places=(j.features||[]).map(parse);},()=>{const w=q.toLowerCase();if(!no)places=QUICK.filter(([t])=>t.toLowerCase().includes(w)).map(([t,s,la,lo])=>({title:t,sub:s,lat:la,lon:lo}));});
      run(fetch(GEO,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q}),signal:within(8000)}),j=>{homes=j.data||[];google=j.meta?.source==='google';asked=true;},()=>{google=false;asked=true;});
    },260);};
  inp.addEventListener('focus',()=>{open();search(inp.value.trim());});
  inp.addEventListener('input',()=>{coords.value='';open();search(inp.value.trim());});
  inp.addEventListener('keydown',e=>{if(pop.hidden&&(e.key==='ArrowDown')){open();search(inp.value.trim());return;}
    if(pop.hidden)return;
    if(e.key==='ArrowDown'){e.preventDefault();if(items.length)setAct((act+1)%items.length);}
    else if(e.key==='ArrowUp'){e.preventDefault();if(items.length)setAct((act-1+items.length)%items.length);}
    else if(e.key==='Enter'&&act>-1){e.preventDefault();choose(act);}
    else if(e.key==='Escape'||e.key==='Tab')close();});
  inp.addEventListener('blur',()=>setTimeout(()=>{if(!fld.contains(document.activeElement))close();},120));
});
document.addEventListener('click',e=>{document.querySelectorAll('.loc__pop').forEach(p=>{if(!p.parentElement.contains(e.target)){p.hidden=true;const i=p.parentElement.querySelector('input[data-loc]');i&&i.setAttribute('aria-expanded','false');}});});
})();
/* Contact form: simple required-field check before sending */
document.querySelectorAll('.ct__form').forEach(f=>f.addEventListener('submit',e=>{let ok=true;f.querySelectorAll('[required]').forEach(x=>{const bad=!x.value.trim()||(x.type==='email'&&!/^\S+@\S+\.\S+$/.test(x.value));x.closest('.field').classList.toggle('is-bad',bad);if(bad&&ok){ok=false;x.focus();}});if(!ok){e.preventDefault();e.stopImmediatePropagation();}},true));
/* Quote forms: One way / Round trip / Hourly buttons show the fields each trip needs */
document.querySelectorAll('.hq__trips').forEach(g=>{const f=g.closest('form');
const bs=[...g.querySelectorAll('.hq__trip')],trip=f.querySelector('input[name=trip]'),hint=document.getElementById(g.dataset.hint);
const tips={oneway:'One way: a single ride from your pickup to your drop-off.',roundtrip:'Round trip: we take your group there and bring everyone back.',hourly:'Hourly: the bus and driver stay with your group for the hours you book.'};
const pick=(b,focus)=>{const k=b.dataset.tripType;trip.value=b.dataset.value;if(hint)hint.textContent=tips[k];
  bs.forEach(x=>{const on=x===b;x.setAttribute('aria-checked',on);x.tabIndex=on?0:-1;});
  f.querySelectorAll('[data-show]').forEach(el=>{const on=el.dataset.show.split(' ').includes(k),was=!el.hidden;el.hidden=!on;
    el.querySelectorAll('input:not([type=hidden])').forEach(i=>i.disabled=!on);
    if(el.matches('.dd')){if(on){el.setAttribute('data-required','')}else{el.removeAttribute('data-required');el.classList.remove('is-err')}}
    if(!on)el.classList.remove('is-bad');
    if(on&&!was){el.classList.remove('is-new');void el.offsetWidth;el.classList.add('is-new');}});
  f.querySelectorAll('[data-l]').forEach(l=>l.textContent=l.dataset[k]||l.dataset.oneway);
  f.querySelectorAll('[data-stops]').forEach(st=>st.placeholder=st.dataset['ph'+k[0].toUpperCase()+k.slice(1)]||'');
  if(focus)b.focus();};
g._pick=pick;
bs.forEach((b,i)=>{b.addEventListener('click',()=>pick(b));
  b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();pick(bs[(i+d+bs.length)%bs.length],true);});});
pick(bs[0]);});
document.querySelectorAll('[data-trip]').forEach(a=>a.addEventListener('click',()=>{const g=document.querySelector('.bk__trips');if(!g||!g._pick)return;const k=/round/i.test(a.dataset.trip)?'roundtrip':/hour/i.test(a.dataset.trip)?'hourly':'oneway';g._pick(g.querySelector('[data-trip-type="'+k+'"]'));}));
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const d=document.getElementById('service')?.closest('.dd');if(!d)return;d.querySelector('input[type=hidden]').value=a.dataset.service;const t=d.querySelector('.dd__tx');t.textContent=a.dataset.service;t.classList.remove('is-ph');}));

// Forms show a confirmation only. TODO: connect to your backend / email service.
/* Forms: see gbForms() below (POST to the backend). */


const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;



// Quick quote bar: copy into the full quote form, then jump to it
const qbar=document.getElementById('qbar');
if(qbar)qbar.addEventListener('submit',e=>{e.preventDefault();
  ['pickup','date','pax'].forEach(n=>{const v=qbar.elements[n].value,t=document.getElementById(n);if(t&&v)t.value=v;});
  document.getElementById('quote').scrollIntoView({behavior:reduce?'auto':'smooth'});
  setTimeout(()=>document.getElementById('name').focus({preventScroll:true}),reduce?0:700);});


// Where we drive: tabs
const wTabs=[...document.querySelectorAll('.wx__tabs [role=tab]')];
const wShow=t=>{wTabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on;});};
wTabs.forEach((t,i)=>{t.addEventListener('click',()=>wShow(t));t.addEventListener('keydown',e=>{const d=(e.key==='ArrowRight'||e.key==='ArrowDown')?1:(e.key==='ArrowLeft'||e.key==='ArrowUp')?-1:0;if(d){e.preventDefault();const n=wTabs[(i+d+wTabs.length)%wTabs.length];wShow(n);n.focus();}});});

// Custom scrollbar: thin centre line with a red pill
(()=>{const bar=document.getElementById('sbar');if(!bar||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
const th=bar.firstElementChild,de=document.documentElement;let drag=null;
const m=()=>{const tH=bar.clientHeight,dH=de.scrollHeight,vH=innerHeight;const h=Math.max(44,tH*vH/dH);return{tH,dH,vH,h,max:dH-vH};};
const hdr=document.getElementById('nav');const up=()=>{if(hdr)bar.style.setProperty('--hdr',Math.round(hdr.getBoundingClientRect().bottom)+'px');const g=m();bar.style.display=g.max>0?'':'none';th.style.height=g.h+'px';th.style.transform=`translateY(${(g.max?scrollY/g.max:0)*(g.tH-g.h)}px)`;const ty=(g.max?scrollY/g.max:0)*(g.tH-g.h),cy=bar.getBoundingClientRect().top+ty+g.h/2;const under=document.elementsFromPoint(innerWidth-30,cy).find(el=>!bar.contains(el)&&!el.closest('.loader'));bar.classList.toggle('on-dark',!!(under&&under.closest('.hero,.tour,.dark,.qpanel,.wx__box')));const hs=document.querySelector('.hero');bar.classList.toggle('in-hero',!!hs&&hs.getBoundingClientRect().bottom>innerHeight*.5);};
addEventListener('scroll',up,{passive:true});addEventListener('resize',up);new ResizeObserver(up).observe(document.body);up();
th.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();drag={y:e.clientY,s:scrollY};bar.classList.add('drag');th.setPointerCapture(e.pointerId);});
th.addEventListener('pointermove',e=>{if(!drag)return;const g=m();scrollTo({top:drag.s+(e.clientY-drag.y)*g.max/(g.tH-g.h),behavior:'instant'});});
const end=()=>{drag=null;bar.classList.remove('drag');};th.addEventListener('pointerup',end);th.addEventListener('pointercancel',end);
bar.addEventListener('pointerdown',e=>{if(e.target===th)return;const g=m(),r=bar.getBoundingClientRect();scrollTo({top:((e.clientY-r.top-g.h/2)/(g.tH-g.h))*g.max,behavior:'smooth'});});
})();
// Reveal on scroll
const rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!reduce){
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  rv.forEach(el=>io.observe(el));
}else rv.forEach(el=>el.classList.add('in'));

// FAQ accordion: one-open-at-a-time is handled by the smooth slide script above

// Hero quote form: no past dates

// Service and fleet cards: the whole card is clickable and acts like its "Request a quote" button
document.querySelectorAll('.rt__stop').forEach(c=>c.addEventListener('click',()=>document.querySelector('.rt__cta .btn')?.click()));
document.querySelectorAll('.ev__card,.fc__card').forEach(c=>c.addEventListener('click',e=>{const b=c.querySelector('.btn');if(b&&!e.target.closest('a,button'))b.click();}));
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();

/* ---------- Services line (marquee) ---------- */
/* Services line: drifts left, speeds up with scroll, reverses with scroll direction */
(()=>{const box=document.querySelector('.tq'),tr=box&&box.querySelector('.tq__track');if(!tr)return;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;if(still)return;
let x=0,v=0,dir=1,last=scrollY,half=0,hover=false;const BASE=.6;
const size=()=>{half=tr.scrollWidth/2};size();addEventListener('resize',size);
box.addEventListener('mouseenter',()=>hover=true);box.addEventListener('mouseleave',()=>hover=false);
addEventListener('scroll',()=>{const d=scrollY-last;last=scrollY;if(d)dir=d>0?1:-1;v+=Math.max(-40,Math.min(40,d))*.25},{passive:true});
(function f(){v*=.92;const sp=hover?0:(BASE*dir+v);x-=sp;if(half){if(x<=-half)x+=half;if(x>0)x-=half}
tr.style.transform='translate3d('+x+'px,0,0)';requestAnimationFrame(f)})();})();

/* ---------- Reviews slider ---------- */
/* Reviews slider: auto-advances every few seconds; arrows any time */
(()=>{const root=document.querySelector('.cx');if(!root)return;
const sl=[...root.querySelectorAll('.cx__slide')],cnt=root.querySelector('.cx__count b'),still=matchMedia('(prefers-reduced-motion: reduce)').matches,DELAY=3500;
let cur=0,timer=null,hold=false,seen=false;
const show=i=>{cur=(i+sl.length)%sl.length;sl.forEach((f,k)=>{const on=k===cur;f.hidden=!on;f.classList.toggle('is-on',on);});cnt.textContent=String(cur+1).padStart(2,'0');root.style.setProperty('--cxp','0');};
function play(){clearInterval(timer);timer=null;root.classList.remove('is-playing');if(still||hold||!seen||document.hidden)return;
  void root.offsetWidth;root.classList.add('is-playing');timer=setInterval(()=>{show(cur+1);root.classList.remove('is-playing');void root.offsetWidth;root.classList.add('is-playing');},DELAY);}
(root.closest('section')||root).querySelectorAll('.cx__btn').forEach(b=>b.addEventListener('click',()=>{show(cur+ +b.dataset.dir);play();}));
const stage=root.querySelector('.cx__stage');
stage.addEventListener('mouseenter',()=>{hold=true;play();});stage.addEventListener('mouseleave',()=>{hold=false;play();});
root.addEventListener('focusin',()=>{hold=true;play();});root.addEventListener('focusout',()=>{hold=false;play();});
document.addEventListener('visibilitychange',play);
if('IntersectionObserver' in window)new IntersectionObserver(es=>{seen=es[0].isIntersecting;play();},{threshold:.35}).observe(root);else{seen=true;play();}
})();

/* ---------- Quote booking card ---------- */
/* Quote booking card: calendar -> pickup time -> trip details */
(()=>{const bk=document.querySelector('.bk');if(!bk)return;
const form=bk.querySelector('form'),days=bk.querySelector('.bk__days'),mlabel=bk.querySelector('.bk__mlabel'),pick=bk.querySelector('.bk__pick'),
times=bk.querySelector('.bk__times'),dayLbl=bk.querySelector('.bk__day'),slots=bk.querySelector('.bk__slots'),when=bk.querySelector('.bk__when'),
st1=bk.querySelector('[data-step="1"]'),st2=bk.querySelector('[data-step="2"]'),dIn=form.querySelector('#date'),tIn=form.querySelector('#time'),prevB=bk.querySelector('.bk__nav[data-m="-1"]');
const today=new Date();today.setHours(0,0,0,0);const maxM=new Date(today.getFullYear(),today.getMonth()+12,1);
let view=new Date(today.getFullYear(),today.getMonth(),1),sel=null,time=null;
const fmtD=d=>d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TIMES=[];for(let h=0;h<=23;h++)for(const m of[0,30]){const hh=h%12||12;TIMES.push(hh+':'+(m?'30':'00')+(h<12?'am':'pm'));}
function cal(){mlabel.textContent=view.toLocaleDateString('en-US',{month:'long',year:'numeric'});
  prevB.disabled=view<=new Date(today.getFullYear(),today.getMonth(),1);bk.querySelector('.bk__nav[data-m="1"]').disabled=view>=maxM;
  days.innerHTML='';const first=(new Date(view.getFullYear(),view.getMonth(),1).getDay()+6)%7,n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
  for(let i=0;i<first;i++)days.appendChild(document.createElement('span'));
  for(let d=1;d<=n;d++){const dt=new Date(view.getFullYear(),view.getMonth(),d);
    if(dt<today){const s=document.createElement('span');s.textContent=d;days.appendChild(s);continue;}
    const b=document.createElement('button');b.type='button';b.textContent=d;b.setAttribute('aria-label',fmtD(dt));
    b.setAttribute('aria-pressed',sel&&+sel===+dt);if(+dt===+today)b.classList.add('is-today');
    b.addEventListener('click',()=>{sel=dt;time=null;cal();showTimes();});days.appendChild(b);}}
function showTimes(){pick.classList.add('has-day');times.hidden=false;dayLbl.textContent=fmtD(sel);slots.innerHTML='';
  TIMES.forEach(t=>{const row=document.createElement('div');row.className='bk__slot'+(t===time?' is-on':'');
    const a=document.createElement('button');a.type='button';a.className='t';a.textContent=t;a.setAttribute('role','option');
    const nx=document.createElement('button');nx.type='button';nx.className='bk__next';nx.textContent='Next';
    a.addEventListener('click',()=>{time=t;slots.querySelectorAll('.bk__slot').forEach(r=>r.classList.toggle('is-on',r===row));});
    nx.addEventListener('click',go2);row.append(a,nx);slots.appendChild(row);});
  const nine=[...slots.children][18];if(nine&&!time)slots.scrollTop=nine.offsetTop-slots.offsetTop;}
function go2(){dIn.value=iso(sel);tIn.value=time;when.hidden=false;when.querySelector('span').textContent=time+', '+sel.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  st1.hidden=true;st2.hidden=false;setTimeout(()=>form.querySelector('#name').focus({preventScroll:true}),50);}
bk.querySelector('.bk__back').addEventListener('click',()=>{st2.hidden=true;st1.hidden=false;});
bk.querySelectorAll('.bk__nav').forEach(b=>b.addEventListener('click',()=>{view=new Date(view.getFullYear(),view.getMonth()+ +b.dataset.m,1);cal();}));
form.addEventListener('submit',e=>{let ok=true;form.querySelectorAll('[data-step="2"] [required]:not(:disabled)').forEach(f=>{const bad=!f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value));f.closest('.field').classList.toggle('is-bad',bad);if(bad&&ok){ok=false;f.focus();}});
  if(!ok){e.preventDefault();e.stopImmediatePropagation();}},true);
cal();})();

/* ---------- Where we drive: destination prefills the quote's drop-off ---------- */
/* Where we drive: a destination tap prefills the quote's drop-off */
(()=>{const drop=document.getElementById('drop');
document.querySelectorAll('[data-drop]').forEach(a=>a.addEventListener('click',()=>{if(drop)drop.value=a.dataset.drop;}));})();

/* ---------- City Tour countdown, fleet switcher, custom dropdowns ---------- */
/* City Tour: days until the April 2027 launch, shown on the tag (hidden once launched) */
(()=>{const el=document.getElementById('tourCd');if(!el)return;
const d=Math.ceil((new Date(2027,3,1)-new Date())/864e5);
if(d>0){el.textContent=d===1?'1 day to go':d+' days to go';el.hidden=false;}})();
/* Fleet: vehicle switcher */
(()=>{const t=[...document.querySelectorAll('.fv__tabs [role=tab]')];if(!t.length)return;
const show=b=>{t.forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});};
t.forEach((b,i)=>{b.addEventListener('click',()=>{show(b);const r=b.parentElement;r.scrollTo({left:b.offsetLeft-r.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});});b.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();const n=t[(i+d+t.length)%t.length];show(n);n.focus();}});});})();

/* Hero form: custom dropdowns (calendar date, time list, option list) writing to hidden inputs */
(()=>{const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const M=['January','February','March','April','May','June','July','August','September','October','November','December'];
const fmtT=v=>{const[h,m]=v.split(':').map(Number);return((h+11)%12+1)+':'+pad(m)+(h<12?' AM':' PM')};
const all=[...document.querySelectorAll('.dd')];
const close=x=>{const p=x.querySelector('.dd__pop');if(!p)return;p.hidden=true;x.classList.remove('open');x.querySelector('.dd__btn').setAttribute('aria-expanded','false')};
const set=(x,val,label)=>{x.querySelector('input[type=hidden]').value=val;const t=x.querySelector('.dd__tx');t.textContent=label;t.classList.remove('is-ph');x.classList.remove('is-err')};
all.forEach(x=>{const btn=x.querySelector('.dd__btn'),pop=x.querySelector('.dd__pop'),hid=x.querySelector('input[type=hidden]'),kind=x.dataset.dd;let view=new Date();view.setDate(1);
const render=()=>{if(kind==='date'){const t=new Date();t.setHours(0,0,0,0);const y=view.getFullYear(),m=view.getMonth(),first=(new Date(y,m,1).getDay()),days=new Date(y,m+1,0).getDate();const canPrev=new Date(y,m,1)>new Date(t.getFullYear(),t.getMonth(),1);
let h=`<div class="dd__cal-h"><button type="button" class="dd__nav" data-nav="-1" aria-label="Previous month" ${canPrev?'':'disabled'}>‹</button><b>${M[m]} ${y}</b><button type="button" class="dd__nav" data-nav="1" aria-label="Next month">›</button></div><div class="dd__wk">${['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<span>${d}</span>`).join('')}</div><div class="dd__days">`;
for(let i=0;i<first;i++)h+='<span></span>';for(let d=1;d<=days;d++){const dt=new Date(y,m,d),v=iso(dt),past=dt<t;h+=`<button type="button" data-v="${v}" class="${v===hid.value?'is-on':''}${+dt===+t?' is-today':''}" ${past?'disabled':''} aria-label="${M[m]} ${d}, ${y}">${d}</button>`}
pop.innerHTML=h+'</div>'}else{let opts=kind==='time'?Array.from({length:48},(_,i)=>{const mins=i*30;return[pad(mins/60|0)+':'+pad(mins%60)]}).map(([v])=>[v,fmtT(v)]):x.dataset.options.split('|').map(o=>[o,o]);
pop.innerHTML='<div class="dd__list">'+opts.map(([v,l])=>`<button type="button" data-v="${v}" class="${v===hid.value?'is-on':''}">${l}</button>`).join('')+'</div>'}};
btn.addEventListener('click',()=>{const was=!pop.hidden;all.forEach(close);if(was)return;if(kind==='date'&&hid.value){const[y,m]=hid.value.split('-').map(Number);view=new Date(y,m-1,1)}render();pop.hidden=false;x.classList.add('open');btn.setAttribute('aria-expanded','true');const on=pop.querySelector('.is-on'),list=pop.querySelector('.dd__list');if(on&&list)list.scrollTop=on.offsetTop-list.clientHeight/2+on.offsetHeight/2;(on||pop.querySelector('.dd__days .is-today:not([disabled])')||pop.querySelector('.dd__days button:not([disabled]),.dd__list button'))?.focus({preventScroll:true})});
pop.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.nav){const n=b.dataset.nav;view.setMonth(view.getMonth()+ +n);render();const nb=pop.querySelector(`[data-nav="${n}"]`);(nb&&!nb.disabled?nb:pop.querySelector('.dd__days button:not([disabled])'))?.focus({preventScroll:true});return}const v=b.dataset.v;if(kind==='date'){const[y,m,d]=v.split('-').map(Number);set(x,v,new Date(y,m-1,d).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'}))}else set(x,v,b.textContent);close(x);btn.focus()});
x.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden){close(x);btn.focus()}});});
document.addEventListener('click',e=>{if(!e.target.isConnected)return;all.forEach(x=>{if(!x.contains(e.target))close(x)})});
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{const bad=[...f.querySelectorAll('.dd[data-required]')].filter(x=>!x.querySelector('input[type=hidden]').value);if(bad.length){e.preventDefault();e.stopImmediatePropagation();bad.forEach(x=>x.classList.add('is-err'));bad[0].querySelector('.dd__btn').focus()}},true));})();





/* ---------- Forms: POST JSON to the backend (hero + calendar -> /quotes, contact -> /contact) ---------- */
(()=>{
const API=(document.body.dataset.api||'').replace(/\/+$/,''),PHONE=document.body.dataset.phone||'',TEL=document.body.dataset.tel||'';
const TRIP={'one way':'one-way','round trip':'round-trip','hourly':'hourly'};
const pad=n=>String(n).padStart(2,'0');
/* "9:00am" / "9:00 PM" / "09:00" -> "09:00" */
const to24=v=>{v=String(v||'').trim().toLowerCase();let m=v.match(/^(\d{1,2}):(\d{2})$/);if(m)return pad(+m[1])+':'+m[2];
  m=v.match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)$/);if(!m)return v;let h=+m[1]%12;if(m[3]==='pm')h+=12;return pad(h)+':'+(m[2]||'00');};
/* API field path -> form field name, so validation errors highlight the right input */
const FIELD={passengers:'pax',returnDate:'return_date',returnTime:'return_time',tripType:'trip'};
const val=(f,n)=>{const el=f.querySelector('[name="'+n+'"]');return el&&!el.disabled?String(el.value||'').trim():'';};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function quoteBody(f){const trip=TRIP[val(f,'trip').toLowerCase()]||(/round/i.test(val(f,'trip'))?'round-trip':/hour/i.test(val(f,'trip'))?'hourly':'one-way');
  const b={tripType:trip,pickup:val(f,'pickup'),pickupCoords:val(f,'pickup_coords'),date:val(f,'date'),time:to24(val(f,'time')),
    stops:val(f,'stops'),passengers:Number(val(f,'pax'))||val(f,'pax'),name:val(f,'name'),email:val(f,'email'),phone:val(f,'phone'),
    service:val(f,'service'),notes:val(f,'notes'),source:f.dataset.source==='calendar'?'calendar':'hero',page:location.pathname,website:val(f,'website')};
  if(trip!=='hourly'){b.drop=val(f,'drop');b.dropCoords=val(f,'drop_coords');}
  if(trip==='round-trip'){b.returnDate=val(f,'return_date');b.returnTime=to24(val(f,'return_time'));}
  if(trip==='hourly')b.hours=val(f,'hours');
  Object.keys(b).forEach(k=>{if(b[k]===''&&k!=='website')delete b[k];});return b;}
const contactBody=f=>{const b={name:val(f,'name'),email:val(f,'email'),phone:val(f,'phone'),subject:val(f,'subject'),message:val(f,'message'),website:val(f,'website')};
  Object.keys(b).forEach(k=>{if(b[k]===''&&k!=='website')delete b[k];});return b;};
const call=PHONE?' Please call us on <a href="'+esc(TEL)+'">'+esc(PHONE)+'</a> or message us on WhatsApp.':' Please call or message us on WhatsApp.';
function showErr(f,html){const box=f.querySelector('.form__err');if(!box)return;box.innerHTML=html;box.hidden=false;}
document.querySelectorAll('form[data-form]').forEach(f=>{
  const src=f.dataset.source;
  f.addEventListener('submit',async e=>{e.preventDefault();
    if(!src){f.classList.add('is-sent');f.querySelectorAll('button[type=submit]').forEach(b=>b.disabled=true);return;}  // e.g. tour "notify me": no endpoint yet
    const btns=[...f.querySelectorAll('button[type=submit]')];if(btns.some(b=>b.disabled))return;
    const box=f.querySelector('.form__err');if(box){box.hidden=true;box.innerHTML='';}
    f.querySelectorAll('.field.is-bad').forEach(x=>x.classList.remove('is-bad'));
    btns.forEach(b=>{b.disabled=true;b.setAttribute('aria-busy','true');});
    const url=API+(src==='contact'?'/contact':'/quotes');
    try{
      const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(src==='contact'?contactBody(f):quoteBody(f))});
      let j=null;try{j=await r.json();}catch(_){}
      if(r.ok){f.classList.add('is-sent');btns.forEach(b=>b.removeAttribute('aria-busy'));return;}   // buttons stay disabled after success, like the static site
      const er=(j&&j.error)||{};
      if(r.status===400&&er.code==='validation_error'&&Array.isArray(er.details)){
        let first=null;const items=er.details.map(d=>{const name=FIELD[d.path]||d.path;const el=f.querySelector('[name="'+name+'"]');const fld=el&&el.closest&&el.closest('.field');
          if(fld){fld.classList.add(fld.classList.contains('dd')?'is-err':'is-bad');if(!first)first=fld;}
          const lbl=fld&&fld.querySelector('label')?fld.querySelector('label').textContent.replace('*','').trim():d.path;return '<li><b>'+esc(lbl)+':</b> '+esc(d.message)+'</li>';});
        showErr(f,'Please check these fields:<ul>'+items.join('')+'</ul>');
        if(first){const i=first.querySelector('input:not([type=hidden]),textarea,button');i&&i.focus();}
      }else if(r.status===429){showErr(f,'Too many requests. Please wait a moment and try again shortly.');}
      else if(r.status===503){showErr(f,'Sorry, we couldn\u2019t send this right now.'+call);}
      else showErr(f,esc(er.message||'Something went wrong.')+call);
    }catch(_){showErr(f,'Sorry, we couldn\u2019t reach our server.'+call);}
    btns.forEach(b=>{b.disabled=false;b.removeAttribute('aria-busy');});
  });
});
})();


/* ---------- City Tour map (only when the tour section is shown) ---------- */
(()=>{const t=document.getElementById('tour');if(!t||t.hidden)return;const s=document.createElement('script');s.src='/assets/3d_Models/gobus-tour-map-iso.js';s.defer=true;document.body.appendChild(s);})();

/* ---------- Chat window: automatic answers from the FAQs, prices and contact details (components/Chat.tsx) ---------- */
(()=>{const root=document.getElementById('chat');if(!root)return;
const btn=root.querySelector('.chat__open'),box=root.querySelector('.chat__box'),log=root.querySelector('.chat__log'),form=root.querySelector('.chat__form'),inp=form.elements.q;
let items=[];try{items=JSON.parse(document.getElementById('chatData').textContent);}catch(_){}
const STOP=new Set('a an and are as at be bus buses can charter chicago could do does for from get go gobus have hello hey hi how i in is it me my need of on or our please rent rental thanks that the there this to us want was we what when which who will with would you your'.split(' '));
const SAME={fare:'cost',price:'cost',pricing:'cost',rate:'cost',much:'cost',ord:'ohare',mdw:'midway',seat:'size',seats:'size',people:'size',passenger:'size',capacity:'size',big:'size',luggage:'luggage',bag:'luggage',reserve:'book',reservation:'book',booking:'book',sightseeing:'tour',ticket:'tour',early:'advance',hour:'hourly',ahead:'advance',suburb:'area'};
const words=t=>[...new Set(t.toLowerCase().replace(/['’]/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!STOP.has(w)).map(w=>w.length>4&&/[^s]s$/.test(w)?w.slice(0,-1):w).map(w=>SAME[w]||w))];
const idx=items.map(i=>({i,head:new Set(words(i.q+' '+(i.k||''))),body:new Set(words(i.a))}));
/* Rare words count more; a word in the question counts more than one in the answer */
const find=t=>{const ws=words(t);if(!ws.length)return null;let best=null,top=0;
  idx.forEach(x=>{let n=0;ws.forEach(w=>{const df=idx.filter(y=>y.head.has(w)||y.body.has(w)).length;if(x.head.has(w))n+=3/Math.sqrt(df);else if(x.body.has(w))n+=1/df;});if(n>top){top=n;best=x.i;}});
  return top>=.9?best:null;};
const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls;if(text)n.textContent=text;return n;};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const add=n=>{log.appendChild(n);log.scrollTo({top:n.classList.contains('chat__chips')?log.scrollHeight:Math.max(0,n.offsetTop-14),behavior:calm?'auto':'smooth'});return n;};
const chips=list=>{const w=el('div','chat__chips');list.forEach(i=>{const b=el('button','',i.q);b.type='button';b.addEventListener('click',()=>{w.remove();ask(i.q,i);inp.focus({preventScroll:true});});w.appendChild(b);});return w;};
const seen=new Set();let busy=0;
const reply=(text,link,more)=>{const dots=add(el('div','chat__m chat__dots'));dots.innerHTML='<i></i><i></i><i></i>';busy++;
  setTimeout(()=>{busy--;dots.remove();const m=el('div','chat__m',text);if(link){const a=el('a','',link.label);a.href=link.href;m.appendChild(a);if(link.href[0]==='#')a.addEventListener('click',()=>show(false));}add(m);if(more&&more.length)log.appendChild(chips(more));},calm?0:450);};
const rest=n=>items.filter(i=>!seen.has(i)).slice(0,n);
const ask=(text,item)=>{if(busy)return;log.querySelectorAll('.chat__chips').forEach(c=>c.remove());add(el('div','chat__m chat__m--me',text));
  if(!item&&/^\W*(hi|hello|hey|good (morning|afternoon|evening))\b\W*$/i.test(text))return reply('Hello! What would you like to know about your trip?',null,rest(4));
  if(!item&&/^\W*(thanks|thank you|thx|ok|okay|great)\b[\s\S]{0,12}$/i.test(text))return reply("You're welcome. Have a great trip!");
  const hit=item||find(text);if(hit){seen.add(hit);return reply(hit.a,hit.link,rest(2));}
  const quote=root.querySelector('.chat__acts a');
  if(/\b(rent|rental|hire|book|booking|reserve|quote|bus|coach)\b/i.test(text)&&words(text).every(w=>/^(book|quote|hire|coach)$/.test(w)))return reply('Great! Tell us your pickup, date and group size in our short form, and we will reply with your price and availability.',{href:quote.getAttribute('href'),label:'Get a free quote'},rest(3));
  reply("Sorry, I don't have an answer for that. Our team can help: use WhatsApp or Call us below, or send a message.",{href:'/contact#contact',label:'Send a message'},rest(3));};
const show=on=>{if(on===!box.hidden)return;if(on)quiet();box.hidden=!on;root.classList.toggle('is-open',on);btn.setAttribute('aria-expanded',String(on));btn.setAttribute('aria-label',on?'Close chat':'Open chat');
  if(on){if(!log.childElementCount){log.appendChild(el('div','chat__m','Hi! I can answer common questions about our buses, prices and trips. Pick one or type your own.'));log.appendChild(chips(items.slice(0,4)));}
    if(matchMedia('(hover:hover)').matches)inp.focus({preventScroll:true});else log.focus({preventScroll:true});}};
/* Agent greeting: the robot hops, "thinks" (dots) and speaks. The first round comes after 6 s without movement;
   then it returns with other lines after longer and longer pauses (seconds in ROUNDS), and repeats from round 2.
   The round is kept between pages. Closing it or opening the chat turns it off for the visit. */
const tip=root.querySelector('.chat__tip'),say=tip.querySelector('.chat__say'),KEY='gbChatTip';
const ROUNDS=[
  [6,"Hi, I'm "+tip.dataset.name+'!','Planning a group trip?','Ask me about prices, buses or areas.'],
  [20,'Need my help?',"Tap me, I'm here to answer."],
  [35,'Not sure which bus you need?','Ask me what size fits your group.'],
  [45,'Want to know our prices?','Tap me and I will show you.'],
  [60,"Going to O'Hare or Midway?",'Ask me about airport trips.'],
  [60,'Still planning your trip?','I can help you get a free quote.']];
let timer=0,step=0,round=0,off=false;
try{const v=sessionStorage.getItem(KEY);off=v==='off';round=Math.max(0,parseInt(v,10)||0);}catch(_){}
if(root.dataset.status!=='online')off=true;
const keep=v=>{try{sessionStorage.setItem(KEY,v);}catch(_){}};
const MOVES=['pointermove','pointerdown','scroll','keydown','touchstart'];
const typing=()=>{const a=document.activeElement;return !!a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName);};
const lines=()=>ROUNDS[round<ROUNDS.length?round:1+(round-1)%(ROUNDS.length-1)];
const plan=ms=>{clearTimeout(timer);if(!off)timer=setTimeout(greet,ms);};
const next=()=>plan(lines()[0]*1000);
const moved=()=>{if(round===0&&tip.hidden)next();};
const hush=()=>{clearTimeout(step);tip.hidden=true;root.classList.remove('is-hi');};
const endTip=()=>{hush();next();};
function quiet(){off=true;clearTimeout(timer);MOVES.forEach(m=>removeEventListener(m,moved));hush();keep('off');}
const line=(l,n)=>{if(n>=l.length)return endTip();say.classList.add('is-dots');say.innerHTML='<i></i><i></i><i></i>';say.setAttribute('aria-label','Open chat');
  root.classList.remove('is-hi');void root.offsetWidth;root.classList.add('is-hi');
  step=setTimeout(()=>{say.classList.remove('is-dots');say.removeAttribute('aria-label');say.textContent=l[n];step=setTimeout(()=>line(l,n+1),4200);},1300);};
function greet(){if(off||!box.hidden)return;
  if(document.hidden||typing()||document.documentElement.classList.contains('is-loading')||document.querySelector('.header.menu-open,.dd.open'))return plan(6000);
  const l=lines();round++;keep(round);tip.hidden=false;line(l,1);}
if(!off){MOVES.forEach(m=>addEventListener(m,moved,{passive:true}));next();}
document.addEventListener('focusin',e=>{if(!tip.hidden&&!root.contains(e.target)&&typing())endTip();});
say.addEventListener('click',()=>show(true));
tip.querySelector('.chat__tipx').addEventListener('click',quiet);
btn.addEventListener('click',()=>{show(box.hidden);});
root.querySelector('.chat__x').addEventListener('click',()=>{show(false);btn.focus({preventScroll:true});});
root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden){show(false);btn.focus({preventScroll:true});}});
root.querySelectorAll('.chat__acts a[href^="#"]').forEach(a=>a.addEventListener('click',()=>show(false)));
form.addEventListener('submit',e=>{e.preventDefault();const t=inp.value.trim();if(!t||busy)return;inp.value='';ask(t);});
/* Step up while the hero's corner arrow is behind the button */
const arrow=document.querySelector('.hero__more');if(arrow&&window.IntersectionObserver)new IntersectionObserver(([e])=>root.classList.toggle('is-up',e.isIntersecting),{rootMargin:'0px 0px -10px 0px'}).observe(arrow);
})();

/* ---------- Lenis smooth scroll, then scroll parallax (which hooks into Lenis when present) ---------- */
const gbLenis=()=>{
/* Smooth scroll (Lenis): soft, weighted wheel scrolling; anchors glide to their section */
(()=>{if(!window.Lenis||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const d=document.documentElement;
const lenis=new Lenis({lerp:.09,smoothWheel:true,syncTouch:false,
  prevent:n=>!!(n.closest&&n.closest('[data-lenis-prevent],.dd__pop,.nav__main,.bk__slots'))});
window.lenis=lenis;
const raf=t=>{lenis.raf(t);requestAnimationFrame(raf);};requestAnimationFrame(raf);
const sync=()=>{d.classList.contains('is-loading')?lenis.stop():lenis.start();};sync();
new MutationObserver(sync).observe(d,{attributes:true,attributeFilter:['class']});
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="#"]');if(!a||e.defaultPrevented)return;
  if(a.pathname.replace(/\/(index)?(\.html)?$/,'')!==location.pathname.replace(/\/(index)?(\.html)?$/,''))return;
  const id=a.hash;if(id.length<2||id==='#main')return;const el=document.querySelector(id);if(!el)return;
  e.preventDefault();lenis.scrollTo(id==='#home'?0:el,{offset:-72,force:true});history.pushState(null,'',id);});
/* Arriving with a #hash from another page (e.g. Contact → contact.html#contact): glide to it once the loader is gone */
(()=>{const id=location.hash;if(id.length<2||id==='#home'||id==='#main')return;let el;try{el=document.querySelector(id)}catch(_){return}if(!el)return;
  if('scrollRestoration' in history)history.scrollRestoration='manual';window.scrollTo(0,0);
  const go=()=>{if(d.classList.contains('is-loading'))return;mo.disconnect();setTimeout(()=>lenis.scrollTo(el,{offset:-72,force:true,duration:1.4}),250);};
  const mo=new MutationObserver(go);mo.observe(d,{attributes:true,attributeFilter:['class']});go();})();
})();
};
const gbParallax=()=>{
/* Scroll parallax: photo layer moves at (1 - SPEED) of the scroll speed; hero copy drifts and fades. Runs in Lenis's frame when available. */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const SPEED=.6,hdrEl=document.getElementById('nav');let vh=innerHeight;
const items=[['.hero__panel','.hero__bg'],['.reviews__panel','.reviews__bg']].map(([s,m])=>{const sec=document.querySelector(s);return sec&&{s:sec,m:sec.querySelector(m),f:sec.querySelector('[data-parallax-fade]')};}).filter(Boolean);
const ab=document.querySelector('.about__ph');
if(ab){const img=ab.querySelector('img');const run=()=>{const r=ab.getBoundingClientRect();if(r.bottom<-40||r.top>innerHeight+40)return;const d=r.top+r.height/2-innerHeight/2,m=r.height*.075;img.style.setProperty('--py',Math.max(-m,Math.min(m,-d*.15)).toFixed(1)+'px');};
  if(window.lenis)window.lenis.on('scroll',run);else addEventListener('scroll',()=>requestAnimationFrame(run),{passive:true});addEventListener('resize',run);run();}
if(!items.length)return;
const frame=()=>{items.forEach(it=>{const r=it.s.getBoundingClientRect();if(r.bottom<-40||r.top>vh+40)return;
  const d=it.a-r.top;if(it.m)it.m.style.setProperty('--py',(d*SPEED).toFixed(1)+'px');
  if(it.f){const p=Math.min(Math.max(d/r.height,0),1);it.f.style.transform='translate3d(0,'+(p*r.height*.28).toFixed(1)+'px,0)';it.f.style.opacity=(1-p*1.25).toFixed(3);}});};
const layout=()=>{vh=innerHeight;const hdr=hdrEl?hdrEl.offsetHeight:0;
  items.forEach(it=>{const h=it.s.offsetHeight,top=it.s.getBoundingClientRect().top+scrollY;it.a=Math.max(0,Math.min(top,vh-h));
    const ext=Math.max(0,it.a-hdr)*SPEED;if(it.m)it.m.style.setProperty('--pt',(ext?-Math.ceil(ext)-2:0)+'px');});frame();};
let tick=false;
if(window.lenis)window.lenis.on('scroll',frame);
else addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;frame();});}},{passive:true});
addEventListener('resize',layout);addEventListener('load',layout);layout();})();
};
const ls=document.createElement('script');ls.src='/assets/js/lenis.min.js';
ls.onload=()=>{gbLenis();gbParallax();};ls.onerror=()=>gbParallax();
document.body.appendChild(ls);
})();
