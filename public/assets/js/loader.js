/* GoBus loader: runs inline right after the loader markup (see components/Loader.tsx). Ported unchanged from index.html. */
(()=>{
  const d=document.documentElement,L=document.getElementById('loader'),F=document.getElementById('loaderFill'),T=document.getElementById('loaderPct'),ST=L.querySelectorAll('.ld__stop');
  d.classList.add('is-loading');
  /* Notched photo frame: real cut-outs (the dotted sheet shows through), same gap around both chips */
  const lzCut=(closed)=>{const fr=document.getElementById('lzFrame');if(!fr)return;const pic=fr.querySelector('.lz__pics'),tl=fr.querySelector('.lz__notch--tl'),br=fr.querySelector('.lz__notch--br');if(!pic||!tl||!br)return;
    const W=fr.offsetWidth,H=fr.offsetHeight,R=22,c=closed===true,f=c?0:16,r1=c?0:16,g=8,nw=c?0:tl.offsetWidth+g,nh=c?0:tl.offsetHeight+g,bw=c?0:br.offsetWidth+g,bh=c?0:br.offsetHeight+g;
    const p=`M${nw+f} 0H${W-R}A${R} ${R} 0 0 1 ${W} ${R}V${H-bh-f}A${f} ${f} 0 0 1 ${W-f} ${H-bh}H${W-bw+r1}A${r1} ${r1} 0 0 0 ${W-bw} ${H-bh+r1}V${H-f}A${f} ${f} 0 0 1 ${W-bw-f} ${H}H${R}A${R} ${R} 0 0 1 0 ${H-R}V${nh+f}A${f} ${f} 0 0 1 ${f} ${nh}H${nw-r1}A${r1} ${r1} 0 0 0 ${nw} ${nh-r1}V${f}A${f} ${f} 0 0 1 ${nw+f} 0Z`;
    pic.style.clipPath=`path('${p}')`;};
  lzCut();addEventListener('resize',lzCut);document.fonts&&document.fonts.ready.then(lzCut);
  let p=0,ready=false,start=performance.now(),MIN=2900;
  const show=v=>{F.style.width=v+'%';T.textContent=String(Math.round(v)).padStart(2,'0');ST.forEach((e,i)=>e.classList.toggle('on',v>=i*33.333-.5));};
  const tick=()=>{const cap=ready?100:88;p+=Math.max(.4,(cap-p)*(ready?.15:.04));if(p>cap)p=cap;show(p);
    if(p>=100&&performance.now()-start>=MIN){setTimeout(open,350);return;}requestAnimationFrame(tick);};
  function open(){const fr=document.getElementById('lzFrame'),hp=document.querySelector('.hero__panel'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
    const fin=()=>{L.classList.add('done');L.setAttribute('aria-hidden','true');};
    if(!fr||!hp||rm||scrollY>40){L.classList.add('up');d.classList.remove('is-loading');setTimeout(fin,1300);return;}
    removeEventListener('resize',lzCut);L.classList.add('closing');
    const pic=fr.querySelector('.lz__pics');
    setTimeout(()=>L.classList.add('filling'),250);
    setTimeout(()=>{
    const a=fr.getBoundingClientRect(),b=hp.getBoundingClientRect(),cs=getComputedStyle(hp);
    Object.assign(fr.style,{position:'fixed',margin:'0',left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});
    pic.style.transition='none';pic.style.clipPath='none';
    fr.getBoundingClientRect();L.classList.add('grow');
    Object.assign(fr.style,{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',borderRadius:cs.borderRadius});
    setTimeout(()=>{d.classList.remove('is-loading');L.classList.add('fade');},1550);
    setTimeout(fin,2150);
    },1350);}
  addEventListener('load',()=>{ready=true;});
  setTimeout(()=>{ready=true;},4500);
  requestAnimationFrame(tick);
})();
