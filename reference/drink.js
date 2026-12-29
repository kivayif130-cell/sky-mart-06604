// Three hand-poured layers. The glass holds 240 mL, measured from the bottom.
(() => {
  let serial = 0;
  const juices = [
    ['草莓汁', '#ff9679', '#fa4868', '#d52a56'],
    ['芒果汁', '#ffe77e', '#ffb529', '#ef761c'],
    ['青柠露', '#9fffbb', '#34debd', '#06a9ad']
  ];
  const repeat = (count, fn) => Array.from({length:count}, (_,i) => fn(i)).join('');
  const fruit = [
    `<path d="M-1 -6C-13 -13-12 4-2 11Q0 13 3 10C12 2 12-12-1-6" fill="#fc4e63" stroke="#cb344e" stroke-width="1.5"/>
      <path d="M0-6Q-3-12-10-8L-4-5-8-1 0-4 6-1 4-6 9-9Q3-11 1-7V-12" fill="#41ad67" stroke="#25945e" stroke-width="1.2"/>
      <path d="M-6-1l.5 1M-1 0v1M4-1v1M-2 5l.5 1M2 5l.5 1" stroke="#fff6b1" stroke-width="1.8" stroke-linecap="round"/>`,
    `<path d="M8-4C8 4 1 14-8 9Q-12 7-8 0C-7-8 3-15 8-4" fill="#ffb829" stroke="#e07b22" stroke-width="1.6"/>
      <path d="M6-4Q7 6-4 9Q4 9 8 0Z" fill="#ee792b"/><path d="M-5 0Q-3-5 0-5" stroke="#fff7a3" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M4-8Q13-12 12-4Q7-4 4-8" fill="#52bc66" stroke="#209e64" stroke-width="1.2"/>`,
    `<circle r="11" fill="#62ca4f" stroke="#249555" stroke-width="1.2"/>
      <circle r="9" fill="#fffbdc"/><circle r="8" fill="#caee6a"/>
      ${repeat(8,i=>`<path transform="rotate(${45*i})" d="M0 0V-8.7" stroke="#fffce4" stroke-width="1.1"/>`)}
      <circle r="1.5" fill="#fffedb"/>`
  ];
  const style = `<style>
    .dg-game{width:100%;font:inherit;text-align:center;color:#493933;user-select:none;-webkit-user-select:none;isolation:isolate}
    .dg-track{display:flex;gap:5px;margin:0 auto 7px;justify-content:center}
    .dg-track>div{flex:1 1 0;max-width:136px;display:flex;justify-content:center;align-items:center;gap:3px;border-radius:20px;background:#f2e7ce;border:2px solid transparent;color:#886c52;font-size:13px;white-space:nowrap;height:32px;font-weight:800}
    .dg-track>div[data-on]{color:#4d342c;border-color:var(--accent);background:#fffef5;box-shadow:0 2px 0 var(--accent)}
    .dg-track>div[data-ok]{background:#d9f4db;color:#23795c}
    .dg-track>div[data-miss]{background:#fbe1c3;color:#9d6039}
    .dg-track svg{width:23px;height:23px}
    .dg-board{width:100%;aspect-ratio:320/246;max-height:clamp(188px,33vh,247px);position:relative;overflow:hidden;border-radius:22px;box-shadow:inset 0 2px 0 #078d9f20;background:radial-gradient(circle at 49% 53%,#ffffef 0%,transparent 52%),linear-gradient(#a5ece4,#def6d6 81.9%,#ffe6a9 82%,#f8bf72)}
    .dg-board>svg{width:100%;height:100%;display:block;pointer-events:none}
    .dg-board text{font-family:Round,"Microsoft YaHei",sans-serif;font-weight:900}
    .dg-hint{height:31px;line-height:31px;font-size:13px;font-weight:800;white-space:nowrap;color:#72563e}
    .dg-pour{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-width:74%;height:48px;padding:0 18px;touch-action:none;-webkit-touch-callout:none;outline-offset:3px;user-select:none;font:inherit;font-size:17px;font-weight:900;cursor:pointer;border:2px solid #fff9db;border-radius:27px;color:#543718;background:linear-gradient(#ffed89,#ffbf3c);box-shadow:0 4px #d88522,0 7px 10px #a2621e36;margin-bottom:7px}
    .dg-pour svg{width:29px;height:29px}
    .dg-pour:focus-visible{outline:3px solid #087a86}
    .dg-pour[data-down]{transform:translateY(3px);box-shadow:0 1px #d88522,0 3px 7px #a2621e25}
    .dg-pour[data-good]{background:linear-gradient(#c8ffa2,#68e9a8);color:#125948;box-shadow:0 2px #22956a}
    .dg-pour[data-finish]{opacity:1;filter:none;pointer-events:none}
    .dg-fizz circle{animation:dg-float 2s linear infinite both}
    .dg-pop{animation:dg-spark 2.4s ease-in-out infinite}
    .dg-flow{stroke-dasharray:4 13;animation:dg-stream .29s linear infinite}
    .dg-done{animation:dg-finish .42s ease-out both;transform-origin:160px 135px}
    @keyframes dg-float{0%{opacity:0;transform:translateY(0)}18%{opacity:.9}100%{opacity:0;transform:translateY(-125px)}}
    @keyframes dg-spark{0%,100%{opacity:.3}50%{opacity:1}}
    @keyframes dg-stream{to{stroke-dashoffset:-34}}
    @keyframes dg-finish{from{transform:translateY(9px) scale(.94)}60%{transform:translateY(-3px) scale(1.04)}to{transform:none}}
    @media(prefers-reduced-motion:reduce){.dg-game *{animation:none!important}}
  </style>`;

  const icon = i => `<svg viewBox="-14 -14 28 28" aria-hidden="true">${fruit[i]}</svg>`;
  const sparkle = (x,y,r) => `<g transform="translate(${x} ${y}) scale(${r/10})"><path class="dg-pop" style="animation-delay:-${x%4*.52}s" d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12Z" fill="#fffef4"/></g>`;
  function glass(id) {
    const cup='M86 38H234L218 205Q217 220 201 221H119Q103 220 102 205Z';
    const pool='M91 40H229L213 204Q212 215 199 215H121Q108 215 107 204Z';
    return `<svg viewBox="0 0 320 246" aria-hidden="true">
      <defs>
        <clipPath id="${id}cup"><path d="${pool}"/></clipPath>
        <clipPath id="${id}wet"><rect class="dg-wet" x="85" y="215" width="150" height="180"/></clipPath>
        <linearGradient id="${id}glass"><stop stop-color="#e1fffb"/><stop offset=".15" stop-color="white" stop-opacity=".8"/><stop offset=".5" stop-color="white" stop-opacity=".3"/><stop offset=".85" stop-color="#6dc4c1" stop-opacity=".27"/><stop offset="1" stop-color="#ccfff8"/></linearGradient>
        <linearGradient id="${id}ice" x2="80%" y2="100%"><stop stop-color="#fff"/><stop offset="1" stop-color="#d6fcff" stop-opacity=".21"/></linearGradient>
        <linearGradient id="${id}tap" x2="0" y2="1"><stop stop-color="#56dfbf"/><stop offset="1" stop-color="#129786"/></linearGradient>
        ${juices.map((c,i)=>`<linearGradient id="${id}${i}" x2=".18" y2="1"><stop stop-color="${c[1]}"/><stop offset=".35" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient>`).join('')}
      </defs>
      <path d="M-100 214H420M-100 235H420" stroke="#ffecb9" stroke-width="2" opacity=".78"/>
      ${repeat(16,i=>`<circle cx="${(i*107+15)%322}" cy="${(53*i+19)%180}" r="${(i%4)*2+2}" fill="#fff" opacity=".32"/>`)}
      ${sparkle(54,62,10)+sparkle(281,48,8)+sparkle(266,66,4)+sparkle(44,160,6)+sparkle(271,158,11)}
      <ellipse cx="158" cy="221" rx="92" ry="13" fill="#b87529" opacity=".25"/>
      <ellipse cx="160" cy="221" rx="80" ry="11" fill="#bb7046"/>
      <ellipse cx="160" cy="217" rx="80" ry="10" fill="#d99053" stroke="#ffe594" stroke-width="2.5"/>
      <ellipse cx="162" cy="217" rx="64" ry="6" fill="#a5593d"/>
      <g class="dg-cup">
        <path d="${cup}" fill="url(#${id}glass)" stroke="#559c9d" stroke-width="2.7"/>
        <g transform="translate(98 36) rotate(-24) scale(2.12)">${fruit[2]}</g>
        <path d="M100 29Q68 34 61 10Q91 5 100 29" fill="#43bb86" stroke="#278f6a" stroke-width="2"/>
        <path d="M98 31L70 15" stroke="#a3ee8c" stroke-width="2"/>
        <path d="M168 181L213 4" fill="none" stroke="#b05052" stroke-width="12"/>
        <path d="M168 181L213 4" fill="none" stroke="#fffbe7" stroke-width="9"/>
        <path d="M168 181L213 4" fill="none" stroke="#ff6570" stroke-width="9" stroke-dasharray="8 8"/>
        <ellipse cx="213" cy="4" rx="6" ry="2.8" fill="#a4324d" stroke="#ffb8ae" stroke-width="1.5"/>
        <path d="${pool}" fill="url(#${id}glass)" opacity=".8"/>
        <g clip-path="url(#${id}cup)">
          ${[2,1,0].map(i=>`<g data-layer="${i}" visibility="hidden"><rect x="90" width="140" fill="url(#${id}${i})"/><path fill="${juices[i][1]}" stroke="${juices[i][1]}" stroke-width="2.8"/></g>`).join('')}
          <g clip-path="url(#${id}wet)">
            ${repeat(21,i=>`<rect x="${113+(i*23)%92}" y="${210-i*7}" width="${5+i%4}" height="${6+i%3}" rx="2" fill="${['#fff1c7','#fff5a0','#ffec86'][i%3]}" opacity=".58" transform="rotate(${(i%5-2)*18} ${117+(i*23)%92} ${213-i*7})"/>`)}
            <g transform="translate(131 195) rotate(-28) scale(1.32)">${fruit[0]}</g>
            <g transform="translate(190 134) rotate(24) scale(1.28)">${fruit[1]}</g>
            <g transform="translate(126 85) scale(1.48)">${fruit[2]}</g>
            <g class="dg-fizz">${repeat(25,i=>`<circle cx="${109+(i*33)%105}" cy="${215-(i%6)*12}" r="${1+i%3*.8}" fill="none" stroke="white" stroke-width="1.2" style="animation-duration:${2+i%4*.29}s;animation-delay:-${i*.72}s"/>`)}</g>
          </g>
          <g class="dg-ice">
            ${[127,157,190].map((x,i)=>`<g transform="translate(${x} ${[5,11,5][i]}) rotate(${[-19,13,28][i]})">
              <rect x="-13" y="-13" width="26" height="26" rx="6" fill="url(#${id}ice)" stroke="#fafef7" stroke-width="1.8"/>
              <path d="M-8 2V-4Q-8-8-4-8H3" stroke="white" stroke-width="2.4" fill="none" stroke-linecap="round"/>
            </g>`).join('')}
          </g>
          <path d="M101 53L114 193M109 54L115 122" stroke="#fff" stroke-width="4.5" opacity=".46" stroke-linecap="round"/>
          <path d="M220 54L207 199" stroke="#114862" stroke-width="6" opacity=".08"/>
          ${repeat(15,i=>`<path d="M${206+i} ${204-10.9*i}h-${i%3?5:10}" stroke="#478880" opacity=".67" stroke-width="1.6"/>`)}
        </g>
        <path d="M111 211Q114 217 124 217H196" stroke="#fff" stroke-width="2.8" stroke-linecap="round" opacity=".65" fill="none"/>
        <rect x="82" y="32" width="156" height="10" rx="5" fill="#edfff5" stroke="#599994" stroke-width="2.3"/>
        <path d="M91 36H222" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
        <g class="dg-falling" visibility="hidden">
          <path stroke-width="12" stroke-linecap="round" fill="none"/>
          <path class="dg-flow" stroke="white" stroke-opacity=".63" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <g>${repeat(5,i=>`<circle r="${2+i%3*.8}"/>`)}</g>
        </g>
        ${sparkle(215,106,7)+sparkle(108,157,5)}
      </g>
      <g transform="translate(53 211) rotate(-16) scale(1.5)">${fruit[0]}</g>
      <g transform="translate(75 222) scale(.98)">${fruit[0]}</g>
      <g transform="translate(256 210) rotate(35) scale(1.68)">${fruit[1]}</g>
      <g transform="translate(281 219) scale(1.17)">${fruit[2]}</g>
      <g class="dg-tap">
        <rect x="144" y="-8" width="32" height="30" rx="8" fill="#fff4d7" stroke="#8a7050" stroke-width="2"/>
        <rect x="132" y="-14" width="56" height="28" rx="9" fill="url(#${id}tap)" stroke="#197872" stroke-width="2"/>
        <path d="M139 5H150" stroke="#dcffe7" stroke-width="3" stroke-linecap="round"/>
        <rect x="148" y="18" width="24" height="6" rx="3" fill="#785744"/>
        <path class="dg-drop" d="M160 19Q150 31 160 31Q170 31 160 19"/>
      </g>
      <g class="dg-guide">
        <g class="dg-target">
          <rect x="93" width="134" rx="5" fill="#32bd85" opacity=".28"/>
          <path d="M72 0H228" stroke="#fff" stroke-width="4" stroke-dasharray="7 4"/>
          <path d="M72 0H228" stroke="#176d60" stroke-width="2.5" stroke-dasharray="7 4"/>
          <path d="M14-13H70L83 0 70 13H14Q4 13 4 2V-2Q4-13 14-13Z" fill="#126f61" stroke="#fff" stroke-width="1.8"/>
          <text x="40" y="5" text-anchor="middle" fill="#fff" font-size="13"></text>
        </g>
        <g class="dg-current">
          <path d="M209 0H243" stroke="#663a26" stroke-width="2"/>
          <path d="M235 0L247-13H304Q315-13 315-2V2Q315 13 304 13H247Z" fill="#fff8dd" stroke="#cb8957" stroke-width="2"/>
          <text x="278" y="5" text-anchor="middle" fill="#713b21" font-size="15"></text>
        </g>
      </g>
      <g class="dg-stars" visibility="hidden">
        ${repeat(3,i=>`<g transform="translate(${112+i*48} ${i===1?96:109}) rotate(${(i-1)*14})"><path d="M0-23L8-9 24-7 13 5 15 21 0 14 -15 21 -13 5 -24-7 -8-9Z" stroke="#fff" stroke-linejoin="round" stroke-width="4.2"/><path d="M-12-3L-6-4-1-13" stroke="#fff7c7" fill="none" stroke-linecap="round" stroke-width="3.4"/></g>`)}
      </g>
    </svg>`;
  }
  globalThis.drinkGame = (host, {level=0,seed=0,done,fx=()=>{}}) => {
    const difficulty = Math.max(0,Math.min(2,level|0));
    const radius = [12,10,8][difficulty];
    const n = Math.imul(seed|0,0x9e3779b1)>>>0;
    const marks = [54+(n%6)*4,123+((n>>>10)%6)*4,200+((n>>>20)%5)*4];
    const speed = [42,54,66][difficulty];
    const y = volume => 215-volume*.71;
    const root = document.createElement('div');
    root.className = 'dg-game';
    root.innerHTML = style + `<div class="dg-track">${juices.map(([name,,c],i) =>
       `<div style="--accent:${c}">${icon(i)}<span>${name}</span></div>`).join('')}</div>
      <div class="dg-board">${glass('dgt'+(++serial)+'_')}</div>
      <div class="dg-hint" role="status" aria-live="polite"></div>
      <button class="dg-pour" type="button" aria-keyshortcuts="Space Enter"></button>`;
    host.replaceChildren(root);
    const q = cls => root.querySelector('.dg-'+cls);
    const layers = [0,1,2].map(i=>root.querySelector('[data-layer="'+i+'"]'));
    const chips = q('track').children;
    const hint = q('hint'), button = q('pour'), target = q('target'), current = q('current');
    const ice = q('ice'), wet = q('wet'), stream = q('falling'), droplets = stream.querySelectorAll('circle');
    let layer = 0, base = 0, fill = 0, hits = 0, last = 0, active = null;
    let raf = 0, timer = 0, finished = false, disposed = false, inZone = false;
    function liquid(group, top, bottom, ripple) {
      const a = group.children[0], b = group.children[1];
      a.setAttribute('y',top);
      a.setAttribute('height',Math.max(0,bottom-top)+.5);
      b.setAttribute('d',`M92 ${top}Q113 ${top+ripple} 140 ${top}T187 ${top}T228 ${top}Z`);
      group.setAttribute('visibility',bottom-top>.1?'visible':'hidden');
    }
    function draw(now=0) {
      const top=y(fill);
      root.dataset.fill=String(Math.round(fill));
      current.setAttribute('transform',`translate(0 ${top})`);
      current.lastElementChild.textContent=Math.round(fill)+' ml';
      const pouring = active!==null;
      const ripple = pouring?Math.sin(now*.016)*4:1.2;
      liquid(layers[layer],top,y(base),ripple);
      ice.setAttribute('transform',`translate(0 ${Math.min(190,top+1+ripple*.4)})`);
      wet.setAttribute('y',top);
      stream.setAttribute('visibility',pouring?'visible':'hidden');
      if (!pouring) return;
      const bend = 160+2*Math.sin(now*.013);
      stream.children[0].setAttribute('d',`M160 23Q160 40 ${bend} ${top}`);
      stream.children[1].setAttribute('d',`M158 23L${bend-2} ${top}`);
      droplets.forEach((drop,i)=>{
        const t = (now/430+i*.2)%1;
        drop.setAttribute('cx',160+(i%2?1:-1)*(5+21*t));
        drop.setAttribute('cy',top-1-Math.sin(t*Math.PI)*(i%3*6+7));
      });
      const ok = Math.abs(Math.round(fill)-marks[layer])<=radius;
      button.toggleAttribute('data-good',ok);
      if (ok!==inZone || fill>marks[layer]+radius && button.textContent!=='已超过，松手停') {
        inZone=ok;
        button.textContent = ok?'现在松手！':'已超过，松手停';
        hint.textContent=ok?'到线了，松手！':'超过目标线，松手进入下一层';
        if (ok) fx('bell');
      }
    }
    function ready(message) {
      root.dataset.step=layer+1;
      root.dataset.target=marks[layer];
      const [name,light,c] = juices[layer];
      chips[layer].setAttribute('data-on','');
      target.setAttribute('transform',`translate(0 ${y(marks[layer])})`);
      target.lastElementChild.textContent='目标 '+marks[layer];
      target.firstElementChild.setAttribute('y',-radius*.71);
      target.firstElementChild.setAttribute('height',radius*1.42);
      q('drop').setAttribute('fill',c);
      stream.children[0].setAttribute('stroke',c);
      stream.children[2].setAttribute('fill',light);
      button.removeAttribute('data-down');
      button.removeAttribute('data-good');
      button.setAttribute('aria-label',`第${layer+1}层${name}，按住倒到${marks[layer]}毫升，听到铃声松开`);
      button.innerHTML=icon(layer)+'按住倒入'+name;
      hint.textContent=message || `按住下方按钮，在绿线处松手（±${radius} ml）`;
      draw();
    }
    function tick() {
      if (disposed || active===null) return;
      advance();
      raf=requestAnimationFrame(tick);
    }
    function advance() {
      const now=performance.now();
      const delta=now-last;
      last=now;
      // Keep enough room for later layers even after a badly missed pour.
      fill=Math.min(marks[layer]+23,fill+speed*(1+layer*.065)*delta/1000);
      draw(now);
    }
    function start(source) {
      if (finished || disposed || active!==null) return;
      active=source;
      inZone=false;
      last=performance.now();
      button.setAttribute('data-down','');
      button.textContent='松开停止';
      hint.textContent=`倒至 ${marks[layer]} ml，听到铃声松开`;
      fx('tap');
      tick();
    }
    function abort() {
      if (active===null || disposed) return;
      cancelAnimationFrame(raf);
      active=null;
      fill=base;
      ready('这一层已暂停，按住重新倒入');
    }
    function release(source) {
      if (disposed || finished || source!==active) return;
      cancelAnimationFrame(raf);
      advance();
      active=null;
      fill=Math.round(fill);
      if (fill-base<9) {
        fill=base;
        ready('要按住哦！接近绿色目标线再松手');
        return;
      }
      draw();
      const offset=fill-marks[layer];
      const good=Math.abs(offset)<=radius;
      if(good) hits++;
      chips[layer].removeAttribute('data-on');
      chips[layer].setAttribute(good?'data-ok':'data-miss','');
      chips[layer].lastElementChild.textContent=good?'刚刚好':offset<0?'偏少':'偏多';
      fx(good?'sale':'fail');
      base=fill;
      if (++layer<3) {
        ready((good?'漂亮！':offset<0?'稍少了，':'倒多了，')+`下一层倒至 ${marks[layer]} ml`);
        return;
      }
      finished=true;
      const stars=Math.max(1,hits);
      root.dataset.stars=stars;
      q('guide').setAttribute('visibility','hidden');
      q('tap').setAttribute('visibility','hidden');
      q('cup').classList.add('dg-done');
      q('stars').setAttribute('visibility','visible');
      [...q('stars').children].forEach((star,i)=>star.firstElementChild.setAttribute('fill',i<stars?'#ffb713':'#c2cbc6'));
      button.removeAttribute('data-down');
      button.setAttribute('data-finish','');
      button.disabled=true;
      button.textContent=['','果茶完成','层次分明','完美特饮'][stars];
      button.removeAttribute('aria-label');
      hint.textContent=`命中 ${hits} / 3 层，获得 ${stars} 星`;
      timer=setTimeout(()=>{
        if (!disposed && root.parentNode===host) done(stars);
      },1300);
    }
    const events=new AbortController();
    const listen=(el,type,fn)=>el.addEventListener(type,fn,{signal:events.signal});
    listen(button,'contextmenu',e=>e.preventDefault());
    listen(button,'pointerdown',e=>{
      if(e.button!==0 || active!==null || finished) return;
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      start(e.pointerId);
    });
    listen(button,'pointerup',e=>release(e.pointerId));
    for (const type of ['pointercancel','lostpointercapture']) {
      listen(button,type,e=>{ if(e.pointerId===active) abort(); });
    }
    listen(button,'keydown',e=>{
      if(e.key===' ' || e.key==='Enter') {
        e.preventDefault();
        if(!e.repeat) start(e.key);
      }
    });
    listen(button,'keyup',e=>{
      if(e.key===' ' || e.key==='Enter') {
        e.preventDefault();
        release(e.key);
      }
    });
    listen(button,'blur',abort);
    listen(window,'blur',abort);
    listen(document,'visibilitychange',()=>{ if(document.hidden) abort(); });
    ready();
    return ()=>{
      disposed=true;
      events.abort();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      root.remove();
    };
  };
})();
