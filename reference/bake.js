// 云朵烘焙坊 · game time runs only while the page is visible.
globalThis.bakeGame = (host, {level=0, seed=1, done, fx=()=>{}}) => {
  const tier=Math.min(2,Math.max(0,Math.floor(+level)||0));
  let rng=11717;
  for(const ch of String(seed))rng=(Math.imul(rng,31)+ch.charCodeAt(0))>>>0;
  const rand=()=>((rng=(Math.imul(1664525,rng)+1013904223)>>>0)/4294967296);
  const box=document.createElement('div');
  box.className='bk-game';
  const bun=i=>`<svg class="bk-bread" viewBox="0 0 112 86" aria-hidden="true">
    <defs>
      <radialGradient id="bk-dough-${i}" cx=".39" cy=".17" r=".81">
        <stop stop-color="#fff6be"/><stop offset=".6" stop-color="#ffdfa0"/><stop offset="1" stop-color="#f5b874"/>
      </radialGradient>
      <radialGradient id="bk-crust-${i}" cx=".36" cy=".23" r=".79">
        <stop stop-color="#ffdf64"/><stop offset=".52" stop-color="#ffa91d"/><stop offset=".8" stop-color="#f17717"/><stop offset="1" stop-color="#b64912"/>
      </radialGradient>
      <clipPath id="bk-round-${i}"><path d="M9 48C9 24 29 6 56 6S103 23 103 48Q57 23 9 48Z"/></clipPath>
    </defs>
    <ellipse cx="56" cy="52" rx="49" ry="29" fill="#9f421e"/>
    <ellipse cx="56" cy="48" rx="49" ry="30" fill="#f1a248"/>
    <path d="M7 46C7 24 25 4 56 4S105 24 105 46C105 64 85 75 56 75S7 64 7 46" fill="url(#bk-dough-${i})"/>
    <path d="M7 46C7 24 25 4 56 4S105 24 105 46C105 64 85 75 56 75S7 64 7 46" fill="url(#bk-crust-${i})" opacity="var(--toast)"/>
    <g clip-path="url(#bk-round-${i})">
      ${['translate(0 0)','translate(112 0) scale(-1 1)'].map(tr=>`<g transform="${tr}" fill="none" stroke-linecap="round">
        <path d="M10 10Q12 29 41 47M28 4Q32 26 74 44M51 1Q55 22 106 40M73 1Q76 17 107 26" stroke="#fff3ae" stroke-width="6"/>
        <path d="M10 8Q12 27 41 45M28 2Q32 24 74 42M51-1Q55 20 106 38M73-1Q76 15 107 24" stroke="#c77226" stroke-width="3.1" opacity=".8"/>
      </g>`).join('')}
    </g>
    <path d="M17 32Q26 14 46 11" stroke="#fffadc" stroke-width="4.2" stroke-linecap="round" opacity=".77" fill="none"/>
    <g fill="#6c3019">
      <ellipse cx="28" cy="55" rx="7.5" ry="3.9" fill="#ff8869"/><ellipse cx="84" cy="55" rx="7.5" ry="3.9" fill="#ff8869"/>
      <g class="bk-eyes"><ellipse cx="37" cy="47" rx="3.9" ry="5.2"/><ellipse cx="75" cy="47" rx="3.9" ry="5.2"/>
        <circle cx="36" cy="45" r="1.55" fill="white"/><circle cx="74" cy="45" r="1.55" fill="white"/></g>
      <path d="M51 51Q56 59 61 51" stroke="#743619" stroke-linecap="round" stroke-width="3.4" fill="none"/>
    </g>
  </svg>`;

  const fire='<svg width="20" height="24" viewBox="0 0 22 25" aria-hidden="true"><path d="M10 1Q11 7 5 11L4 7C-3 18 5 24 11 24C22 24 24 12 17 7L16 11Q16 4 10 1" fill="#ec5825"/><path d="M11 12C12 16 19 18 14 22Q10 25 7 21Q5 19 11 12" fill="#fff19b"/></svg>';
  const star='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2L15.3 8.4L22.5 9.6L17.3 14.6L18.5 22L12 18.6L5.5 22L6.7 14.6L1.5 9.6L8.7 8.4Z" stroke-linejoin="round" stroke-width="2.3" stroke="currentColor" fill="currentColor"/><path d="M9 10L12 5" stroke="#fff" opacity=".85" stroke-width="1.8" stroke-linecap="round"/></svg>';
  box.innerHTML=`<style>
    .bk-game,.bk-game *{box-sizing:border-box}
    .bk-game [hidden]{display:none!important}
    .bk-game{--choc:#70351e;display:grid;gap:9px;max-width:450px;width:100%;margin:0 auto;padding:2px 0 6px;color:var(--choc);font-size:14px;font-weight:800;line-height:1.25;user-select:none;touch-action:manipulation}
    .bk-game button{font:inherit;cursor:pointer;border:0;position:relative;padding:0;display:flex;align-items:center;justify-content:center;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
    .bk-game svg{display:block;flex:none}
    .bk-how,.bk-strip,.bk-end,.bk-count,.bk-temp,.bk-stars{display:flex;align-items:center;justify-content:center}
    .bk-how{height:24px;gap:5px;font-size:clamp(12px,3.9vw,15px);white-space:nowrap}
    .bk-how b{padding:3px 8px;border-radius:8px;font-size:.95em;background:#bdf2ca;color:#0b7657}
    .bk-oven{position:relative;isolation:isolate;padding:0 10px 10px;border:2px solid #bb4b30;border-radius:24px;background:linear-gradient(120deg,#ff9983 0,#ff7357 42%,#ec5a3d 100%);box-shadow:inset 0 3px #ffc3a2,inset 0 -2px #dd4a33,0 4px #a84730,0 8px 9px #ac482332}
    .bk-strip{height:42px;gap:9px;padding:3px 3px 0}
    .bk-count,.bk-temp{border-radius:12px;min-width:74px;font-size:16px;height:26px;gap:3px;font-variant-numeric:tabular-nums;box-shadow:0 2px #ffb48c,inset 0 2px #3818163b}
    .bk-temp{background:#562928;color:#ffd978;font-weight:900}
    .bk-temp svg{height:18px;width:17px}
    .bk-count{background:#fff4ce;color:#75341e}
    .bk-count svg{width:20px;height:20px}
    .bk-handle{flex:auto;max-width:150px;height:13px;border-radius:8px;background:linear-gradient(#fff6e3 20%,#ffdcaa 65%,#ecb48d 100%);box-shadow:0 2px 0 #b94228,0 5px 3px #702a254a;position:relative}
    .bk-handle:before,.bk-handle:after{content:"";position:absolute;top:2px;width:9px;height:9px;border-radius:50%;background:#ffc069;box-shadow:inset 0 2px #d58442}
    .bk-handle:before{left:5px}.bk-handle:after{right:5px}
    .bk-pan{height:226px;position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));overflow:hidden;border:4px solid #75322a;border-radius:16px;background:linear-gradient(#451f25,#733729 47%,#492127 52%,#7d3b2a);box-shadow:0 2px 0 #ffb897,inset 0 2px 9px #1f0d18;isolation:isolate;padding:0 1px}
    .bk-pan:before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,#ffb03599 0,#f66b2033 63%,#c2481400 96%) 0 0/100% 50%;opacity:var(--heat,0);pointer-events:none}
    .bk-rail{position:absolute;left:0;right:0;height:22%;bottom:0;background:linear-gradient(#cf835d,#a65537 74%,#ffbb77 76%,#d77d4c 83%,#854531);box-shadow:inset 0 5px 7px #5b241d59;pointer-events:none}
    .bk-rail:first-child{bottom:50%}
    .bk-rail:after{content:"";position:absolute;top:10%;height:46%;left:0;right:0;background:repeating-linear-gradient(100deg,transparent 0 16px,#5b231f24 16px 19px);opacity:.72}
    .bk-game .bk-bun,.bk-game .bk-bun:disabled,.bk-game .bk-bun:hover,.bk-game .bk-bun:active{display:flex;flex-direction:column;min-width:0;background:none;color:inherit;gap:4px;border-radius:12px;box-shadow:none;transform:none;filter:none;opacity:1;outline-offset:-4px;position:relative}
    .bk-game .bk-bun:disabled{cursor:default}
    .bk-bun:before{content:"";position:absolute;inset:5% 0 0;opacity:0;background:radial-gradient(ellipse,#ffef77c9,#ffb62500 69%);transition:opacity .16s}
    .bk-bun[data-stage="gold"]:before{opacity:1}
    .bk-loaf{display:grid;place-items:center;position:relative;width:100%;height:72%;pointer-events:none}
    .bk-loaf:before{content:"";position:absolute;width:77%;height:22%;bottom:-1%;border-radius:50%;background:radial-gradient(#64231fcc,#6e291b11 71%)}
    .bk-game .bk-bread{position:absolute;bottom:3%;width:94%;height:97%;transform-origin:50% 95%;transform:scale(var(--rise,.86));filter:brightness(var(--light,1)) drop-shadow(0 2px 1px #70351e77)}
    .bk-bun[data-stage="waiting"] .bk-bread{opacity:.73}
    .bk-bun[data-stage="gold"] .bk-bread{animation:bk-float .46s ease-in-out infinite alternate}
    .bk-bun[data-stage="gold"] .bk-loaf:after{content:"✦";position:absolute;top:4%;left:10%;color:#fffcd2;font:900 21px/1 sans-serif;text-shadow:0 1px 3px #ffba30,1px 0 0 #ffd55c;animation:bk-twinkle .58s infinite alternate}
    .bk-bun[data-stage="good"] .bk-bread{animation:bk-lift .58s both ease-out}
    .bk-bun[data-stage="early"] .bk-bread,.bk-bun[data-stage="burnt"] .bk-bread{opacity:.8;transform:scale(.77) translateY(5%)}
    .bk-bun[data-stage="burnt"] .bk-bread{filter:brightness(.49) saturate(.72)}
    .bk-bun[data-stage="burnt"] .bk-eyes,.bk-bun[data-stage="early"] .bk-eyes{transform-origin:56px 47px;transform:scaleY(.27)}
    .bk-meter{width:84%;height:11px;position:relative;border-radius:8px;background:linear-gradient(90deg,#f8ce84 0 var(--lo),#3ce29e var(--lo) var(--hi),#ff6039 var(--hi));box-shadow:0 0 0 2px #56251a,0 2px 0 2px #ffe6a873,inset 0 2px #fff7;pointer-events:none}
    .bk-bun[data-stage="waiting"] .bk-meter{opacity:.5}
    .bk-needle{position:absolute;left:0;top:50%;width:5px;height:16px;border-radius:3px;background:#fff;box-shadow:0 0 0 2px #482722;transform:translate(-50%,-50%)}
    .bk-needle:before{content:"";position:absolute;left:50%;top:-5px;transform:translateX(-50%);border:5px solid transparent;border-top:6px solid #fff}
    .bk-bun[data-stage="gold"] .bk-meter{box-shadow:0 0 0 2px #156d50,0 0 10px 2px #36ffaa}
    .bk-label{position:absolute;bottom:5px;white-space:nowrap;border-radius:12px;padding:2px 10px;background:#ffe8cc;color:#ab401c;font-size:13px;box-shadow:0 2px #78372266}
    .bk-label:empty{display:none}
    .bk-bun[data-stage="good"] .bk-label{background:#c7ffda;color:#09694f;bottom:29%;animation:bk-pop .36s .18s both}
    .bk-bun[data-stage="good"] .bk-loaf:after{content:"✦";position:absolute;font-size:32px;color:#ffe468;top:8%;text-shadow:0 2px #d97919;animation:bk-pop .32s .28s both}
    .bk-end{position:relative;height:48px;gap:10px;justify-content:space-between;padding:3px 1px 0}
    .bk-stars{gap:4px;color:#e3d3b6}.bk-stars svg{filter:drop-shadow(0 1px 0 #be884762)}.bk-stars .bk-won{color:#ffba24}
    .bk-rank{min-width:90px;text-align:center;font-size:12px;color:#88634d}
    .bk-rank small{display:block;font:inherit;line-height:1.4;margin-top:1px}
    .bk-game .bk-start{height:41px;padding:0 17px;gap:5px;color:#713415;font-size:17px;font-weight:900;background:linear-gradient(#ffe569,#ffb522);border-radius:24px;box-shadow:inset 0 3px #ffef9f,0 4px #cc6b16}
    .bk-note{font-size:14px;color:#8f552a;text-align:right}.bk-note:empty{display:none}
    @keyframes bk-float{to{translate:0 -4px}}
    @keyframes bk-twinkle{to{scale:.65;opacity:.4;rotate:30deg}}
    @keyframes bk-lift{0%{transform:scale(1)}24%{transform:translateY(3px) scale(1.08,.9)}100%{transform:translateY(-70px) scale(.6);opacity:0}}
    @keyframes bk-pop{from{transform:scale(.45);opacity:0}70%{transform:scale(1.13)}to{transform:scale(1)}}
    @media(max-height:590px){.bk-game{gap:6px}.bk-pan{height:186px}.bk-strip{height:36px}.bk-label{font-size:12px}.bk-oven{padding-bottom:7px}}
    @media(prefers-reduced-motion:reduce){.bk-game *{animation-duration:1ms!important;animation-iteration-count:1!important}}
  </style>
    <div class="bk-how">指针进入<b>绿色区</b>时，点面包出炉</div>
    <div class="bk-oven">
      <div class="bk-strip">
        <div class="bk-temp">${fire}<span>25°C</span></div>
        <div class="bk-handle"></div>
        <div class="bk-count">${bun(6).replace('class="bk-bread"','style="--toast:1"')}<span>0 / 6</span></div>
      </div>
      <div class="bk-pan">
        <div class="bk-rail"></div><div class="bk-rail"></div>
        ${Array.from({length:6},(_,i)=>`<button type="button" class="bk-bun" aria-label="第${i+1}个面包" disabled>
          <span class="bk-loaf">${bun(i)}</span>
          <span class="bk-meter"><i class="bk-needle"></i></span>
          <span class="bk-label"></span>
        </button>`).join('')}
      </div>
    </div>
    <div class="bk-end">
      <div class="bk-rank"><div class="bk-stars">${star.repeat(3)}</div><small>烤好 5 个满星</small></div>
      <div class="bk-note" role="status"></div>
      <button type="button" class="bk-start">${fire}开始烘焙</button>
    </div>`;
  host.replaceChildren(box);
  const find=s=>box.querySelector(s);
  const start=find('.bk-start'), note=find('.bk-note'), heat=find('.bk-temp span');
  const count=find('.bk-count span'), stars=[...box.querySelectorAll('.bk-stars svg')];
  const lo=[.51,.57,.60][tier],hi=[.91,.89,.86][tier];
  box.style.setProperty('--lo',lo*100+'%');
  box.style.setProperty('--hi',hi*100+'%');
  const trays=[...box.querySelectorAll('.bk-bun')].map((el,i)=>({
    el,i,meter:el.querySelector('.bk-meter'),needle:el.querySelector('.bk-needle'),label:el.querySelector('.bk-label')
  }));
  let phase='ready', clock=0,last=0,score=0,remaining=0,finishAt=0,raf=0;
  function award(){return +(score>=1) + +(score>=3) + +(score>=5)}
  function scoreBoard(){
    count.textContent=score+' / 6';
    stars.forEach((el,i)=>el.classList.toggle('bk-won',i<award()));
  }
  function setStage(t,stage){
    if(t.stage===stage)return;
    t.stage=t.el.dataset.stage=stage;
    t.el.disabled=stage!=='baking'&&stage!=='gold';
    const tip={waiting:'醒发中',baking:'还没好',gold:'可以出炉',good:'正好',early:'太早了',burnt:'烤焦了'}[stage];
    t.el.setAttribute('aria-label','第'+(t.i+1)+'个面包，'+tip);
  }
  function startBake(){
    if(phase!=='ready'&&phase!=='retry')return;
    phase='baking';score=0;clock=0;remaining=6;
    start.hidden=true;heat.textContent='25°C';note.textContent='烤箱预热中…';scoreBoard();
    const queue=trays.slice();
    for(let i=5;i>0;i--){const j=Math.floor(rand()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
    queue.forEach((t,i)=>{
      const target=[4.8,4.15,3.65][tier]+i*[2.14,1.93,1.62][tier]+(rand()-.5)*.23;
      t.duration=[5,4.42,3.55][tier]*(.90+.20*rand());
      t.begin=target-t.duration*(hi+lo)/2;
      t.finished=false;t.label.textContent='';t.meter.hidden=false;
      setStage(t,'waiting');bake(t,0);
    });
    fx('tap');resume();
  }
  function bake(t,r){
    t.needle.style.left=(100*r)+'%';
    t.el.style.setProperty('--toast',Math.min(1,r/.68).toFixed(3));
    t.el.style.setProperty('--rise',(.72+.28*Math.sin(Math.min(1,r/.75)*Math.PI/2)).toFixed(3));
    t.el.style.setProperty('--light',String(1-.42*Math.max(0,(r-hi)/(1-hi))));
  }
  function take(t){
    if(!t||phase!=='baking'||t.finished||t.stage==='waiting'||document.hidden)return;
    const hit=t.stage==='gold';
    const tag=hit?'good':t.stage==='baking'?'early':'burnt';
    t.finished=true;remaining--;if(hit)score++;
    setStage(t,tag);t.meter.hidden=true;
    t.label.textContent=hit?'刚刚好':tag==='early'?'太早啦':'烤焦了';
    scoreBoard();fx(hit?'sale':'fail');
    if(!remaining){
      phase='result';finishAt=clock+.81;
      note.textContent=score===6?'一炉全中！':score?'烤好 '+score+' 个！':'再试一次吧';
    }
  }
  function frame(now){
    raf=0;
    if(document.hidden||phase==='closed')return;
    clock+=Math.max(0,Math.min(.1,(now-last)/1000));last=now;
    if(phase==='baking'){
      const warming=Math.min(1,clock/1.32);
      heat.textContent=Math.round(25+warming*160)+'°C';
      box.style.setProperty('--heat',String(warming));
      for(const t of trays){
        if(t.finished||clock<t.begin)continue;
        const r=Math.min(1,(clock-t.begin)/t.duration);
        bake(t,r);
        if(r>hi){setStage(t,'burnt');take(t)}
        else setStage(t,r>=lo?'gold':'baking');
      }
      if(phase==='baking'&&warming===1){
        const ready=trays.find(t=>t.stage==='gold');
        const text=ready?'第 '+(ready.i+1)+' 个，快出炉！':'留意指针的位置';
        if(note.textContent!==text)note.textContent=text;
      }
    }
    if(phase==='result'&&clock>=finishAt){
      if(score){
        phase='paid';fx('bell');done(award());
      }else{
        phase='retry';note.textContent='';start.textContent='重新烘焙';start.hidden=false;
      }
      return;
    }
    if(phase==='baking'||phase==='result')raf=requestAnimationFrame(frame);
  }
  function resume(){
    cancelAnimationFrame(raf);raf=0;last=performance.now();
    if(!document.hidden&&(phase==='baking'||phase==='result'))raf=requestAnimationFrame(frame);
  }
  function key(e){
    if(phase!=='baking'||e.repeat||e.altKey||e.ctrlKey||e.metaKey||!/^[1-6]$/.test(e.key))return;
    e.preventDefault();take(trays[Number(e.key)-1]);
  }
  trays.forEach(t=>{
    // Score at contact, not on release, so long touch presses do not burn bread.
    t.el.addEventListener('pointerdown',e=>{if(e.button===0)take(t)});
    t.el.addEventListener('click',e=>{if(!e.detail)take(t)});
  });
  start.addEventListener('click',startBake);
  document.addEventListener('visibilitychange',resume);
  document.addEventListener('keydown',key);
  return ()=>{
    phase='closed';cancelAnimationFrame(raf);box.remove();
    document.removeEventListener('visibilitychange',resume);
    document.removeEventListener('keydown',key);
  };
};
