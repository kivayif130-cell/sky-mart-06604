// Cloud mail. S starts the flight, # blocks travel, F ends it.
(() => {
  'use strict';
  const charts = [
    [
      [8, '...F.', '#.2.#', '1..3.', 'S...#'],
      [9, '.#...', '..#.F', 'S.2..', '.1#.3'],
      [9, '...2.', '..1F.', '.#..3', '..S##']
    ],
    [
      [12, '....F', '.....', '1.2#.', '#S..3'],
      [12, '.2#F.', '.....', '.13..', 'S..#.'],
      [12, '..3..', '#..#F', '.1.2.', 'S....']
    ],
    [
      [16, '..#...', '.3...F', '.....#', '.2#.#.', 'S..1..'],
      [16, '...F..', '..2##.', '.....3', 'S..#..', '..1#..'],
      [17, '.....F', '.#3...', '...#..', '1..2.#', '#.S.#.']
    ]
  ];
  let serial=0;
  const styles=`
    .smroute{width:100%;max-width:460px;margin:0 auto;color:#384844;line-height:1.25;font-weight:800;user-select:none}
    .smroute .rmstats,.smroute .rmbtns,.smroute .rmstat{display:flex;align-items:center;justify-content:space-between}
    .smroute .rmstats{height:32px;font-size:13px;gap:2px;margin:0 3px 5px}
    .smroute .rmstat{gap:4px;white-space:nowrap}
    .smroute .rmstat b{font-size:18px;color:#07847b;font-weight:1000}
    .smroute .rmstars{color:#ffbc2b;letter-spacing:1px;text-shadow:0 1px #db8b10;font-size:19px;line-height:20px}
    .smroute .rmstars i{font-style:normal;color:#e8dfc9;text-shadow:0 1px #cbb499}
    .smroute .rmsky{border-radius:20px;overflow:hidden;background:linear-gradient(#4cb9ec,#88e1f7 58%,#b3eeed);box-shadow:inset 0 -3px #4eadc541,inset 0 2px #2a86bc4d;position:relative}
    .smroute .rmmap{width:100%;max-width:380px;aspect-ratio:360/246;height:auto;display:block;touch-action:none;margin:0 auto;overflow:visible;outline:none;cursor:pointer}
    .smroute .rmnote{height:32px;display:flex;justify-content:center;align-items:center;font-size:clamp(11px,3.55vw,13px);text-align:center;color:#31716c;white-space:nowrap}
    .smroute .rmnote[data-warn]{color:#c0552e}
    .smroute .rmbtns{gap:8px;padding:1px 1px 5px}
    .smroute .rmbtns button{font:inherit;font-size:14px;color:#266f68;display:flex;align-items:center;justify-content:center;gap:5px;background:#e0f5e9;flex:1;height:36px;border:1px solid #9ddbc9;box-shadow:0 3px #9dcebd;border-radius:13px;cursor:pointer;padding:0;margin:0}
    .smroute .rmbtns [data-rbtn="hint"]{color:#95560d;background:#fff1bc;border-color:#ffd579;box-shadow:0 3px #ecbd5f}
    .smroute .rmbtns button:disabled{opacity:.48;cursor:default}
    .smroute .rmdashes{animation:rmforward 1s linear infinite}
    .smroute .rmfly{animation:rmfloat 1.8s ease-in-out infinite}
    .smroute .rmspark{animation:rmblink 1.15s ease-in-out infinite alternate}
    .smroute .rmdrift{animation:rmwind 10s ease-in-out infinite alternate}
    .smroute .rmrain{animation:rmsquall .8s ease-in-out infinite}
    .smroute .rmpop{animation:rmjump .34s ease-out}
    .smroute .rmoops{animation:rmshake .25s ease-out}
    .smroute .rmwin{animation:rmpulse .56s ease-out both}
    .smroute [data-rtile]:focus{outline:none}
    .smroute [data-rtile]:focus-visible .rmfocus{stroke:#fff}
    @media (hover:hover){.smroute [data-rtile]:hover .rmfocus{stroke:#ffffffba}}
    @keyframes rmwind{to{transform:translateX(14px)}}
    @keyframes rmforward{to{stroke-dashoffset:-18}}
    @keyframes rmfloat{50%{transform:translateY(-3px)}}
    @keyframes rmblink{from{opacity:.42}to{opacity:1}}
    @keyframes rmsquall{0%{transform:translate(0,-2px);opacity:.7}100%{transform:translate(-3px,4px);opacity:.1}}
    @keyframes rmjump{0%,100%{transform:translateY(0)}45%{transform:translateY(-6px)}}
    @keyframes rmshake{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
    @keyframes rmpulse{0%{opacity:.25;transform:scale(.4)}70%{opacity:1;transform:scale(1.12)}100%{transform:scale(1)}}
    @media(prefers-reduced-motion:reduce){.smroute *{animation:none!important}}
  `;

  function sprites() {
    return `
      <linearGradient id=":grass" x2="0" y2="100%"><stop stop-color="#e5fb78"/><stop offset="1" stop-color="#7aca45"/></linearGradient>
      <linearGradient id=":rock" x2="0" y2="100%"><stop stop-color="#ebaa60"/><stop offset="1" stop-color="#9f5849"/></linearGradient>
      <linearGradient id=":storm" x2="0" y2="100%"><stop stop-color="#869eca"/><stop offset="1" stop-color="#43577e"/></linearGradient>
      <g id=":puff">
        <path d="M-46 5Q-45-5-31-6Q-29-18-16-16C-12-31 13-30 16-12Q32-16 34-5Q49-6 51 6Z" fill="#fff"/>
        <ellipse rx="49" ry="4.8" cx="3" cy="5" fill="#e9faff"/>
      </g>
      <g id=":isle">
        <ellipse cy="15" rx="16" ry="4" fill="#348fa9" opacity=".21"/>
        <path d="M-19 2L-14 11L-8 13L-4 18L5 16L8 13L14 11L18 3Z" fill="url(#:rock)" stroke="#855342" stroke-width="1.4"/>
        <path d="M-13 4L-7 6L-5 14L-11 10Z" fill="#ffd07d"/><path d="M7 5L14 3L11 11L6 12Z" fill="#8a4a3c" opacity=".5"/>
        <path d="M-21 0L-20 6Q-18 10-14 9Q-10 15-6 11Q-1 13 4 11Q7 16 10 10Q19 9 20 5L21 0Z" fill="#3ba965" stroke="#22825a" stroke-width="1.4"/>
        <ellipse rx="21" ry="9" fill="url(#:grass)" stroke="#388f50" stroke-width="1.5"/>
        <path d="M-17-2Q-11-9 6-7" fill="none" stroke="#f7ffb2" stroke-width="2"/>
        <path d="M11 4l2-2 2 1M-14 3l3 1" stroke="#65b349" stroke-width="2" fill="none"/>
      </g>
      <g id=":bush">
        <path d="M-6 0Q-13-7-7-7Q-6-13-2-12Q3-14 4-8Q12-8 8-1Z" fill="#2bae79" stroke="#248768" stroke-width="1.2"/>
        <path d="M-6-7Q-4-14 1-9L2-7Q-2-7-3-4Z" fill="#95e35a"/>
        <circle cx="6" cy="-5" r="2.2" fill="#fffbdb"/><circle cx="7" cy="-5" r=".9" fill="#ffb82d"/>
      </g>
      <g id=":shop" stroke="#854531" stroke-width="1.45">
        <rect x="-13" y="-15" width="26" height="18" rx="2" fill="#fff3cd"/>
        <rect x="-9" y="-9" width="9" height="8" rx="1" fill="#75ddee" stroke="#238d9f"/>
        <path d="M-7-4l3-3" stroke="#fff"/>
        <rect x="3" y="-9" width="7" height="12" rx="1" fill="#219e9b" stroke="#296d75"/>
        <path d="M-16-13L-11-23H11L16-13V-11Q13-7 10-11Q7-8 3-11Q0-8-3-11Q-6-8-10-11Q-13-8-16-11Z" fill="#ff6750"/>
        <path d="M-5-22H-9L-10-11Q-7-8-4-11ZM5-22H9L10-11Q7-8 4-11Z" fill="#fffae5" stroke="none"/>
        <path d="M-11-23H11" stroke="#99503a" stroke-width="3"/>
        <circle r="1" cx="5" cy="-3" fill="#ffe796" stroke="none"/>
      </g>
      <g id=":parcel">
        <path d="M-12-15L0-20L12-15V0L0 5L-12 0Z" fill="#ffd579" stroke="#9c5421" stroke-width="1.6"/>
        <path d="M-11-14L0-10L11-14L0-18Z" fill="#ffefb3"/><path d="M0-9L11-13V-1L0 4Z" fill="#eb8c38"/>
        <path d="M-7-17L6-12V2M7-17L-5-12V2" stroke="#ee5841" stroke-width="3" fill="none"/>
      </g>
      <g id=":flag">
        <ellipse cy="1" rx="7" ry="2" fill="#338552" opacity=".55"/>
        <path d="M-4 0V-23" stroke="#624339" stroke-width="3"/>
        <path d="M-3-21Q2-25 7-21T16-21L13-15L16-10Q10-8 5-11T-3-10Z" fill="#ff5347" stroke="#a23236" stroke-width="1.5"/>
        <circle cx="-4" cy="-24" r="2.6" fill="#ffe484" stroke="#8c5134" stroke-width="1.4"/>
        <path d="M1-17Q4-19 8-16" stroke="#ffbfa3" fill="none" stroke-width="2"/>
      </g>
      <g id=":bolt">
        <path d="M-12 4C-24 4-23-12-13-12C-11-22 4-24 7-14Q15-15 15-8C24-6 20 5 13 5Z" fill="url(#:storm)" stroke="#475989" stroke-width="2"/>
        <path d="M-10-11Q-6-21 2-16" stroke="#bbd4f5" stroke-width="2" fill="none"/>
        <path class="rmrain" d="M-11 7l-2 4M11 8l-2 4M15 9l-2 4" stroke="#197db8" stroke-width="2.5"/>
        <path d="M0-7L-8 6L-1 5L-4 16L8 0H2L7-8Z" fill="#ffdc39" stroke="#fff8cb" stroke-width="1.5"/>
      </g>
      <g id=":glint" fill="#fffeda"><path d="M0-6Q1-1 5 0Q1 1 0 6Q-1 1-5 0Q-1-1 0-6"/></g>
      <g id=":check"><circle cy="-3" r="9" fill="#009b86" stroke="#fff" stroke-width="2"/><path d="M-4-3L-1 0L4-6" stroke="#fff" stroke-width="2.8" fill="none"/></g>
      <g id=":plane"><path d="M-11-2L12-9L3 10L-1 3L-6 6L-5 1Z" fill="#fffdf6" stroke="#17729d" stroke-width="1.6"/><path d="M-5 1L10-7L-1 3L-6 6Z" fill="#70cee5"/></g>`;
  }
  globalThis.routeGame=(host,{level=0,seed=0,done,fx=()=>{}}={})=>{
    const id='smroute'+(++serial)+'_';
    const variant=Math.abs(Math.trunc(Number(seed)||0))%3;
    const [limit,...rows]=(charts[level]||charts[0])[variant];
    const cells=rows.join(''), w=rows[0].length, h=rows.length;
    const dx=354/w, dy=243/h;
    const pos=i=>[3+(i%w+.5)*dx, 6+(Math.floor(i/w)+.5)*dy];
    const neighbors=Array.from(cells,(_,i)=>[i+1,i+w,i-1,i-w].filter(j=>
      j>=0 && j<cells.length && Math.abs(i%w-j%w)+Math.abs(Math.floor(i/w)-Math.floor(j/w))===1));
    const stops='123F';
    const use=(sprite,x=0,y=0,scale=1)=>`<use href="#${id}${sprite}" transform="translate(${x} ${y}) scale(${scale})"/>`;
    const wrap=(cls,body)=>`<g class="${cls}">${body}</g>`;
    const root=document.createElement('div');
    root.className='smroute';
    const path=[cells.indexOf('S')];
    let mistakes=0, hint=-1, closed=false, won=false, timer, pointer=null, lastPoint, over;
    const tail=()=>path[path.length-1];
    const arrows=Array.from(cells,(_,i)=>neighbors[i].map(j=>j>i&&cells[i]!=='#'&&cells[j]!=='#'?
      'M'+pos(i)+'L'+pos(j):'').join('')).join('');
    const labels={S:'便利店',F:'红旗终点','#':'雷雨','.':'小岛'};
    const map=Array.from(cells,(letter,i)=>{
      const [x,y]=pos(i);
      const item=letter==='#'?use('bolt'):use('isle')+(
        letter==='S'?use('shop'):letter==='F'?use('flag'):letter==='.'?
          use('bush',i%2?10:-10,0,i%3===0?.8:.56)+
          '<ellipse rx="3.5" ry="2" fill="#fffcd4" cy="1"/>':
          use('parcel',-2,-1)+`<circle cx="10" cy="-12" r="10" fill="#225c91" stroke="white" stroke-width="2"/>
          <text x="10" y="-7" text-anchor="middle" font-size="15" font-weight="1000" fill="white">${letter}</text>`);
      return `<g data-rtile="${i}" role="button" tabindex="0" aria-label="${labels[letter]||'包裹 '+letter}，第 ${Math.floor(i/w)+1} 行第 ${i%w+1} 列" transform="translate(${x} ${y})">
        <rect x="${-dx/2}" y="${-dy/2}" width="${dx}" height="${dy}" fill="transparent"/>
        <g transform="scale(${h===5?.93:1.11})"><g class="rmspot"><g class="rmhalo"></g>${item}<g class="rmmark"></g>
        <ellipse class="rmfocus" rx="23" ry="13" fill="none" stroke-width="2"/></g></g></g>`;
    }).join('');
    const smallIcon=d=>`<svg viewBox="0 0 24 24" width="17" height="17" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${d}"/></svg>`;
    root.innerHTML=`<style>${styles}</style>
      <div class="rmstats">
        <div class="rmstat">${smallIcon('M3 7L12 3L21 7V17L12 21L3 17ZM3 7L12 11L21 7M12 11V21M8 5L16 9V13')}送达 <b class="rmcount">0/3</b></div>
        <div class="rmstars" title="撤步或提示会影响星级"></div>
        <div class="rmstat">还可飞 <b class="rmleft"></b> 步</div>
      </div>
      <div class="rmsky"><svg class="rmmap" viewBox="0 0 360 246" stroke-linejoin="round" stroke-linecap="round" aria-label="云端快递路线，点按或滑动相邻岛屿，也可以用方向键">
        <defs>${sprites().replaceAll('id=":','id="'+id).replaceAll('url(#:','url(#'+id)}</defs>
        <g opacity=".72" class="rmdrift">${use('puff',-8,69,.95)+use('puff',317,117,.64)+use('puff',152,0,.87)+use('puff',371,222,1.5)+use('puff',57,246,1.15)}</g>
        <g opacity=".55">${use('puff',118,155,.42)+use('puff',370,12,.89)+use('puff',-10,177,.69)+use('puff',211,222,.6)}</g>
        <path d="${arrows}" fill="none" stroke="#f4ffff" opacity=".88" stroke-width="3" stroke-dasharray="2 7"/>
        <g class="rmtrail" fill="none"></g>${map}<g class="rmpointer" pointer-events="none"></g>
      </svg></div>
      <div class="rmnote" aria-live="polite"></div>
      <div class="rmbtns">
        <button data-rbtn="undo" type="button">${smallIcon('M4 9H15A6 6 0 0 1 15 21H10M9 4L4 9L9 14')}撤一步</button>
        <button data-rbtn="hint" type="button">${smallIcon('M9 17V15C1 9 8 2 12 2S23 9 15 15V17ZM10 21H14')}提示</button>
        <button data-rbtn="reset" type="button">${smallIcon('M3 4V10H9M3 10A9 9 0 1 1 5 18')}重来</button>
      </div>`;
    host.replaceChildren(root);
    const $=q=>root.querySelector(q);
    const sky=$('.rmmap'), note=$('.rmnote'), tiles=Array.from(root.querySelectorAll('[data-rtile]'));
    const buttons=Array.from(root.querySelectorAll('[data-rbtn]'));
    const delivered=()=>path.reduce((n,i)=>n+Number('123'.includes(cells[i])),0);
    const stars=()=>mistakes===0?3:mistakes<=3?2:1;
    function message(txt,bad=false) {
      note.textContent=txt;
      note.toggleAttribute('data-warn',bad);
    }
    function render() {
      const n=delivered(), remaining=limit-path.length+1;
      $('.rmcount').textContent=n+'/3';
      $('.rmleft').textContent=remaining;
      $('.rmstars').innerHTML='★'.repeat(stars())+'<i>'+'★'.repeat(3-stars())+'</i>';
      buttons.forEach(b=>b.disabled=won||((b.dataset.rbtn==='undo'||b.dataset.rbtn==='reset'&&!mistakes)&&path.length===1));
      const d='M'+path.map(pos).join('L');
      $('.rmtrail').innerHTML=path.length===1?'':`
        <path d="${d}" stroke="#fff6ad" stroke-width="15" opacity=".44"/>
        <path d="${d}" stroke="#ed9930" stroke-width="9"/>
        <path d="${d}" stroke="#ffda45" stroke-width="6"/>
        <path class="rmdashes" d="${d}" stroke="#fff" stroke-width="3" stroke-dasharray="8 10"/>`;
      tiles.forEach((tile,i)=>{
        const target=cells[i]===stops[n]&&!won, here=tail()===i;
        const passed=path.includes(i);
        tile.querySelector('.rmhalo').innerHTML=here||hint===i?
          `<ellipse class="rmspark" rx="25" ry="14" fill="#fffbc3" stroke="${hint===i?'#ff9144':'#fff'}" stroke-width="4"/>`:'';
        const mark=passed&&'123'.includes(cells[i])?use('check',9,-10,1.05):
          passed&&cells[i]==='.'?'<circle cy="0" r="5" fill="#ffbe24" stroke="#fff8e0" stroke-width="2"/>':'';
        tile.querySelector('.rmmark').innerHTML=mark+(target?wrap('rmspark',use('glint',-18,-15,.95)+use('glint',17,1,.75)):'');
      });
      const [x,y]=pos(tail());
      $('.rmpointer').innerHTML=won?`<g transform="translate(${x} ${y})">${wrap('rmwin',use('check',-1,-3,1.8))}</g>`:
        `<g transform="translate(${x-15} ${y-11})">${wrap('rmfly',use('plane',0,0,1.08))}</g>`;
      if(won) message('包裹全部送达，顺利返航！');
      else if(!remaining || !choices(path,n).length) message('这条路走不通了，撤一步试试',true);
      else if(path.length===1) message('从小店出发，按 ① ② ③ 送货，再到红旗');
      else if(n===3) message('全部送达！现在飞往红旗');
      else message('下一站  '+['①','②','③'][n]+'   ·   上下左右飞，避开雷云和旧路线');
    }
    function choices(trail,n) {
      return neighbors[trail.at(-1)].filter(i=>!trail.includes(i)&&(cells[i]==='.'||cells[i]===stops[n]));
    }
    // A hint searches from the current position. A dead end never suggests an illegal move.
    function solve(trail,n) {
      if(n===4) return trail;
      if(trail.length>limit) return null;
      for(const i of choices(trail,n)){
        const route=solve([...trail,i],n+Number(cells[i]===stops[n]));
        if(route) return route;
      }
      return null;
    }
    function bounce(i,cls) {
      const el=tiles[i].querySelector('.rmspot');
      el.classList.remove('rmpop','rmoops');
      el.getBoundingClientRect();
      el.classList.add(cls);
    }
    function move(i,drag=false) {
      if(closed||won||tail()===i||!tiles[i])return;
      const n=delivered();
      let warn='';
      if(!neighbors[tail()].includes(i)){
        if(drag)return;
        warn='从纸飞机出发，只能飞到上下左右的邻岛';
      } else if(cells[i]==='#') warn='雷雨区不能通行，请绕开';
      else if(path.includes(i)) warn='不能走回头路，可以撤一步';
      else if(path.length>limit) warn='步数用完了，撤一步重新规划吧';
      else if(cells[i]!=='.'&&cells[i]!==stops[n]) warn='请先送到 '+['①','②','③'][n]+' 号岛';
      if(warn){
        if(!drag||!path.includes(i)) {message(warn,true);bounce(i,'rmoops');fx('fail');}
        return;
      }
      path.push(i);hint=-1;
      won=cells[i]==='F';
      render();bounce(i,'rmpop');
      fx(won?'bell':cells[i]==='.'?'tap':'sale');
      if(won){
        timer=setTimeout(()=>{if(!closed&&host.contains(root))done(stars())},650);
      }
    }
    function control(which) {
      if(closed||won)return;
      hint=-1;
      if(which==='hint'){
        const route=solve(path,delivered());
        mistakes++;
        hint=route?route[path.length]:-1;
        render();
        if(hint<0)message('前方已无可行路线，请撤一步或重来',true);
        else message('飞向金色光圈里的小岛');
      }else{
        if(which==='reset'){path.length=1;mistakes=0;}
        else if(path.length>1){path.pop();mistakes++;}
        render();
      }
      fx('tap');
    }
    buttons.forEach(b=>b.addEventListener('click',()=>control(b.dataset.rbtn)));
    const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(sky.getScreenCTM().inverse());
    function touchAt(x,y,drag){
      const col=Math.round((x-3)/dx-.5),row=Math.round((y-6)/dy-.5);
      if(col<0||row<0||col>=w||row>=h)return;
      const i=row*w+col,[cx,cy]=pos(i);
      if(drag&&Math.hypot((x-cx)/dx,(y-cy)/dy)>.43)return;
      if(over!==i){over=i;move(i,drag);}
    }
    function drag(e){
      if(pointer!==e.pointerId||won||closed)return;
      const pt=point(e), a=pt.x-lastPoint.x,b=pt.y-lastPoint.y;
      const steps=Math.ceil(Math.hypot(a,b)/12);
      for(let k=1;k<=steps;k++)touchAt(lastPoint.x+a*k/steps,lastPoint.y+b*k/steps,true);
      lastPoint=pt;
    }
    sky.addEventListener('pointerdown',e=>{
      if(pointer!==null||won||closed||e.button!==0)return;
      e.preventDefault();
      pointer=e.pointerId;over=null;
      sky.setPointerCapture(pointer);
      lastPoint=point(e);
      touchAt(lastPoint.x,lastPoint.y,false);
    });
    sky.addEventListener('pointermove',drag);
    sky.addEventListener('pointerup',e=>{drag(e);if(e.pointerId===pointer)pointer=null});
    for(const evt of ['pointercancel','lostpointercapture'])sky.addEventListener(evt,e=>{if(e.pointerId===pointer)pointer=null});
    sky.addEventListener('click',e=>{
      const cell=e.target.closest('[data-rtile]');
      if(e.detail===0&&cell)move(Number(cell.dataset.rtile));
    });
    function keys(e){
      if(closed||won||!root.isConnected||e.altKey||e.metaKey||e.ctrlKey)return;
      const delta={ArrowUp:-w,ArrowDown:w,ArrowLeft:-1,ArrowRight:1}[e.key];
      if(delta){
        e.preventDefault();
        if(neighbors[tail()].includes(tail()+delta))move(tail()+delta);
      }else if(e.key==='Backspace'){e.preventDefault();control('undo');}
      else if((e.key==='Enter'||e.key===' ')&&e.target.hasAttribute('data-rtile')){
        e.preventDefault();move(Number(e.target.dataset.rtile));
      }
    }
    document.addEventListener('keydown',keys);
    render();
    return ()=>{
      closed=true;
      clearTimeout(timer);
      document.removeEventListener('keydown',keys);
      root.remove();
    };
  };
})();
