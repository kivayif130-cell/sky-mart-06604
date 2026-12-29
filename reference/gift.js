// Assemble a star festival gift. Each board starts as a connected, complete tiling.
// Coordinates use the first occupied cell in reading order as the placement handle.
(()=>{
  'use strict';
  const layouts=[
    ['AAAB/ACCB/CCBB','AABB/AABB/CCCC','AABB/ACCB/ACCB','ABBB/ABCC/AACC'],
    ['AAAB/ACBB/CCBD/CDDD','AABB/AACB/CCCB/DDDD','AAAB/CCAB/DCCB/DDDB','ABBB/AABC/ADCC/DDDC'],
    ['AAABB/ACBBD/CCCDD/EEEED','ABCCD/ABBCD/AABCD/EEEED','AABBB/ACCBD/ACEED/CCEDD','ABCCC/ABBBC/AADEE/DDDEE']
  ];
  const sweets=[
    ['莓果圈','#ffcbce',
     '<circle cx="28" cy="30" r="21" fill="#af5624"/><circle cx="28" cy="27" r="21" fill="#f5a841"/><path fill="#ff6886" d="M9 22Q11 5 29 6T47 27Q48 36 43 36Q38 35 36 42Q27 49 24 40T16 34Q7 34 9 22"/><circle cx="28" cy="26" r="8" fill="#d0632b"/><circle cx="28" cy="28" r="6" fill="#883724"/><g fill="none" stroke-width="3" stroke-linecap="round"><path stroke="#fff3e0" d="M15 19l4-3M38 21l2 3M26 37l3 2"/><path stroke="#ffe054" d="M28 13l4 1M15 27l2 2M37 33l2-2"/><path stroke="#8e3b43" d="M23 11l2 2M42 27l-2 1M21 34l-2 2"/></g>'],
    ['熊曲奇','#ffe3a1',
     '<g fill="#f9b941" stroke="#b8692e" stroke-width="2.5"><circle cx="14" cy="14" r="9"/><circle cx="42" cy="14" r="9"/><ellipse cx="28" cy="30" rx="21" ry="19"/></g><ellipse cx="28" cy="28" rx="20" ry="17" fill="#ffd577"/><ellipse cx="28" cy="35" rx="10" ry="8" fill="#fff2bc"/><g fill="#6f381d"><circle cx="19" cy="28" r="2.7"/><circle cx="37" cy="28" r="2.7"/><ellipse cx="28" cy="32" rx="3.6" ry="2.5"/></g><path d="M23 36q3 4 5-1q3 5 5 1" stroke="#8d431d" stroke-width="1.7" fill="none"/><path d="M13 33h3M40 33h3" stroke="#ff9765" stroke-width="3" stroke-linecap="round"/>'],
    ['抹茶糕','#bdeed6',
     '<rect x="8" y="11" width="40" height="37" rx="10" fill="#4b8b44"/><rect x="8" y="7" width="40" height="37" rx="10" fill="#9ccc58"/><path d="M13 27V18q0-6 6-6h9" stroke="#d8ed8a" stroke-width="3" stroke-linecap="round" fill="none"/><g fill="#fff9d8">'+Array.from({length:5},(_,i)=>'<ellipse cx="28" cy="18" rx="5.5" ry="8" transform="rotate('+72*i+' 28 26)"/>').join('')+'</g><circle cx="28" cy="26" r="5.6" fill="#f8a52d"/>'],
    ['蓝莓塔','#cbdafe',
     '<path d="M9 23H47L42 43Q39 51 15 46Z" fill="#b27134"/><path d="M10 24H46L41 42Q30 47 15 42Z" fill="#f3bd69"/><path d="M18 28l3 14m7-14v15m10-15-3 14" stroke="#ce8844" stroke-width="3"/><ellipse cx="28" cy="22" rx="21" ry="11" fill="#fff9ed"/><g fill="#685db2" stroke="#463d89" stroke-width="1.4"><circle cx="20" cy="20" r="9"/><circle cx="35" cy="14" r="9"/><circle cx="33" cy="25" r="8"/></g><path d="M16 19q0-4 4-4m11-2q1-4 4-4m-6 15q0-3 4-4" fill="none" stroke="#c6c4ff" stroke-width="3" stroke-linecap="round"/>'],
    ['可可糖','#e6c8b4',
     '<rect x="8" y="11" width="40" height="38" rx="11" fill="#6a3126"/><rect x="8" y="6" width="40" height="38" rx="11" fill="#a55135"/><path d="M13 20q0-9 10-9h9" fill="none" stroke="#cf7d53" stroke-linecap="round" stroke-width="3"/><path d="M28 11l5 10 11 1-8 8 2 10-10-5-10 5 2-10-8-8 11-1Z" fill="#ffe68a"/><circle cx="23" cy="25" r="2.3" fill="#fffbe7"/>']
  ];
  const sorted=cells=>[...cells].sort(([x,y],[u,v])=>y-v||x-u);
  function anchored(cells){
    const [[a,b]]=sorted(cells);
    return sorted(cells.map(([x,y])=>[x-a,y-b]))
  }
  function rotate(shape){return anchored(shape.map(([x,y])=>[-y,x]))}
  const shift=(shape,x,y)=>shape.map(([a,b])=>[x+a,y+b]);
  globalThis.giftPuzzle=function(seed=0,level=0){
    const tier=Math.max(0,Math.min(2,Math.trunc(level)||0));
    let s=(seed^0x5741621b)>>>0;
    const rand=n=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)%n};
    const tiles=layouts[tier][rand(layouts[tier].length)].split('/');
    const rows=tiles.length,cols=tiles[0].length;
    if(rand(2))tiles.reverse();
    if(rand(2))tiles.forEach((line,y)=>tiles[y]=[...line].reverse().join(''));
    const groups={};
    tiles.forEach((r,y)=>[...r].forEach((k,x)=>(groups[k]??=[]).push([x,y])));
    const remaining=[0,1,2,3,4],pieces=[],solution=[];
    // Mix the tray independently of the layout. Always choosing the first empty
    // square must not reproduce the intended solution automatically.
    const tray=Object.values(groups);
    for(let i=tray.length-1;i>0;i--){
      const j=rand(i+1);
      [tray[i],tray[j]]=[tray[j],tray[i]]
    }
    for(const cells of tray){
      const sweet=remaining.splice(rand(remaining.length),1)[0];
      let shape=anchored(cells);
      const turns=tier===0?0:rand(tier===1?2:4);
      for(let j=turns;j<4;j++)shape=rotate(shape);
      pieces.push({name:sweets[sweet][0],sweet,shape});
      solution.push({x:cells[0][0],y:cells[0][1],turns})
    }
    return {cols,rows,pieces,solution}
  };
  // Search from the player's actual placements so hints respect alternate solutions.
  function hintFor(puzzle,placed){
    const {cols,rows,pieces}=puzzle;
    const bit=(x,y)=>1<<(x+y*cols);
    const mask=cells=>cells.reduce((m,[x,y])=>m|bit(x,y),0);
    let taken=0;
    const todo=[];
    for(let i=0;i<pieces.length;i++){
      if(placed[i]){taken|=mask(placed[i]);continue}
      const options=[];
      let shape=pieces[i].shape;
      for(let turn=0;turn<4;turn++){
        for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
          const cells=shift(shape,x,y);
          if(cells.every(([a,b])=>a>=0&&a<cols&&b>=0&&b<rows))
            options.push({i,shape,cells,mask:mask(cells)})
        }
        shape=rotate(shape);
        if(String(shape)===String(pieces[i].shape))break
      }
      todo.push(options)
    }
    const fit=(k,used)=>{
      if(k===todo.length)return true;
      return todo[k].find(o=>!(used&o.mask)&&fit(k+1,used|o.mask))
    };
    return fit(0,taken)
  }
  function sweetArt(i,cells){
    const [,color,icon]=sweets[i];
    const xs=cells.map(c=>c[0]),ys=cells.map(c=>c[1]);
    const left=Math.min(...xs),top=Math.min(...ys);
    const width=Math.max(...xs)-left+1,height=Math.max(...ys)-top+1;
    const has=(x,y)=>cells.some(([u,v])=>x===u&&y===v);
    let bg='',fg='';
    for(const [x,y] of cells){
      let a=56*(x-left),b=56*(y-top);
      bg+='<rect x="'+(a+2)+'" y="'+(b+2)+'" width="52" height="52" rx="11"/>';
      if(has(x+1,y))bg+='<rect x="'+(a+37)+'" y="'+(b+2)+'" width="38" height="52"/>';
      if(has(x,y+1))bg+='<rect x="'+(a+2)+'" y="'+(b+37)+'" width="52" height="38"/>';
      if(has(x+1,y)&&has(x,y+1)&&has(x+1,y+1))
        bg+='<rect x="'+(a+51)+'" y="'+(b+51)+'" width="10" height="10"/>';
      fg+='<g transform="translate('+a+' '+b+')">'+icon+'</g>'
    }
    return {left,top,width,height,art:'<svg aria-hidden="true" viewBox="0 0 '+width*56+' '+height*56+'"><g fill="'+color+'">'+bg+'</g>'+fg+'</svg>'}
  }
  globalThis.giftGame=function(host,{seed=0,level=0,fx=()=>{},done,usedHint=false,onHint=()=>{}}){
    const puzzle=giftPuzzle(seed,level),{cols,rows,pieces}=puzzle;
    const box=document.createElement('div');
    box.className='gf-game';box.style.setProperty('--gf-cols',cols);box.style.setProperty('--gf-rows',rows);
    const placed=pieces.map(()=>null),shape=pieces.map(p=>p.shape);
    let active=0,hint=null,closed=false,won=false,timer,drag,skipClick=false;
    const original='选点心，点空格放入。点盒中点心可收回。';
    box.innerHTML=`
    <style>
      .gf-game{font-size:14px;text-align:center;color:#604329;container-type:inline-size}
      .gf-game button{min-height:36px;border-radius:13px;font-size:14px;font-weight:900}
      .gf-head,.gf-actions,.gf-tray{display:flex;align-items:center;justify-content:space-between;gap:7px}
      .gf-head{font-size:14px;margin-bottom:10px}
      .gf-tip{padding:3px 10px;background:#ffe2a4;color:#8d4e19;border-radius:14px}
      .gf-wood{margin:auto;position:relative;padding:10px;border:2px solid #af652f;box-shadow:0 4px 0 #9e5327,0 6px 7px #6c330d38,inset 0 3px #ffdf96;border-radius:20px;width:min(100%,calc(var(--gf-cols) * min(9.1vh,80px) + 24px));min-width:min(100%,245px);background:repeating-linear-gradient(12deg,#e79850 1px,#f9b661 3px,#f4aa51 9px,#ffc872 11px)}
      .gf-grid{position:relative;display:grid;background:#9f572e;border-radius:12px;box-shadow:0 0 0 2px #964f28;grid-template-columns:repeat(var(--gf-cols),1fr);grid-template-rows:repeat(var(--gf-rows),1fr);aspect-ratio:var(--gf-cols)/var(--gf-rows)}
      .gf-grid button[data-cell]{border-radius:10px;margin:1px;background:linear-gradient(#f5cb91,#fff0c8);box-shadow:inset 1px 3px 5px #7532115c;min-height:0;transform:none;color:#c78946;font-size:17px}
      .gf-grid button[data-cell]:focus-visible{outline:3px solid #12ada1;outline-offset:-4px;z-index:2}
      .gf-grid [data-cell].gf-block{box-shadow:inset 0 0 0 4px #e8684b}
      .gf-layer,.gf-ghost,.gf-ribbon{position:absolute;inset:0;pointer-events:none}
      .gf-grid svg{position:absolute;filter:drop-shadow(0 2px 1px #8b471652)}
      .gf-ghost svg{opacity:.66;filter:drop-shadow(0 0 3px #147d65)}
      .gf-ghost.gf-hint svg{outline:3px dashed #007762;outline-offset:-2px;border-radius:10px}
      .gf-msg{font-size:13px;line-height:1.45;min-height:21px;margin:14px 0 6px;font-weight:800;color:#246b61}
      .gf-msg.gf-warning{color:#a23b24}
      .gf-tray{gap:5px;align-items:stretch}
      .gf-tray [data-piece]{padding:7px 2px 5px;flex:1;min-width:0;flex-direction:column;gap:5px;background:#fffdf6;border:2px solid #e8c99e;box-shadow:0 3px #d9b581;font-size:12px;touch-action:none}
      .gf-tray svg{width:100%;height:clamp(42px,8.4vh,68px);pointer-events:none}
      .gf-tray [data-piece][aria-pressed=true]{border-color:#129c89;background:#dcf7e7;box-shadow:0 3px #078273;color:#096b61}
      .gf-tray [data-piece]:disabled{opacity:.65;filter:none;background:#f5ecdb}
      .gf-in{font-size:26px;line-height:1;color:#168a6e;height:clamp(42px,8.4vh,68px);display:grid;place-items:center}
      .gf-actions{margin:14px 0 4px}
      .gf-actions button{flex:1;min-width:0;border:2px solid #fff;box-shadow:0 3px 0 #e3bb76;background:#ffe6b1}
      .gf-actions [data-gift=rotate]{background:linear-gradient(#3fd0b0,#06987f);color:white;box-shadow:0 3px 0 #167969}
      .gf-actions small{font-size:11px;margin-left:3px}
      .gf-ribbon{z-index:3;display:none;place-items:center;border-radius:15px;background:linear-gradient(90deg,transparent 44%,#ad2137 44%,#fc606c 46%,#da394d 55%,transparent 55%),linear-gradient(transparent 43%,#b01e3f 43%,#ff6479 45%,#db324f 56%,transparent 56%)}
      .gf-ribbon b{color:#893316;background:#fff5ce;border:3px solid #fac659;border-radius:20px;padding:7px 17px;box-shadow:0 4px #963b2f8a;font-size:18px}
      .gf-done .gf-ribbon{display:grid;animation:giftwrap .4s ease-out both}
      @keyframes giftwrap{from{opacity:0;scale:.75}to{opacity:1;scale:1}}
      @container(max-width:320px){.gf-game .gf-actions button{font-size:13px}.gf-actions small{font-size:10px}.gf-head{font-size:13px}.gf-msg{font-size:12px}.gf-tray [data-piece]{font-size:11px}}
      @media(max-height:550px) and (orientation:landscape){.gf-head{margin:0 0 4px;font-size:12px}.gf-game .gf-wood{width:54%;min-width:0;float:left;margin:4px 2% 5px 0;padding:6px}.gf-tray{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.gf-tray [data-piece]{padding:3px 1px;gap:2px;font-size:10px}.gf-tray svg,.gf-in{height:36px}.gf-msg{font-size:12px;margin:4px 0}.gf-actions{clear:both;padding-top:5px;gap:4px}.gf-game .gf-actions button{font-size:12px;min-height:30px}}
    </style>
    <div class="gf-head"><span class="gf-progress"></span><span class="gf-tip"></span></div>
    <div class="gf-wood"><div class="gf-grid">
      ${Array.from({length:rows*cols},(_,k)=>'<button type="button" data-cell="'+k+'">✦</button>').join('')}
      <div class="gf-layer"></div><div class="gf-ghost"></div>
    </div><div class="gf-ribbon"><b>装好啦！</b></div></div>
    <div class="gf-msg" role="status"></div>
    <div class="gf-tray">${pieces.map((p,i)=>'<button type="button" data-piece="'+i+'"></button>').join('')}</div>
    <div class="gf-actions"><button type="button" data-gift="rotate">↻ 旋转</button><button type="button" data-gift="hint">提示<small></small></button><button type="button" data-gift="reset">重新摆</button></div>`;
    host.appendChild(box);
    const $=s=>box.querySelector(s),tiles=[...box.querySelectorAll('[data-cell]')],buttons=[...box.querySelectorAll('[data-piece]')];
    const grid=$('.gf-grid'),ghost=$('.gf-ghost'),notice=$('.gf-msg');
    const tell=(s,warning=false)=>{notice.textContent=s;notice.classList.toggle('gf-warning',warning)};
    const owner=k=>placed.findIndex(group=>group?.some(([x,y])=>k===x+y*cols));
    function drawPiece(i,cells){
      const {art,left,top,width,height}=sweetArt(pieces[i].sweet,cells);
      return art.replace('<svg ','<svg style="width:'+100*width/cols+'%;height:'+100*height/rows+'%;left:'+100*left/cols+'%;top:'+100*top/rows+'%" ')
    }
    function preview(cells){
      ghost.innerHTML=cells?drawPiece(active,cells):'';
      ghost.classList.toggle('gf-hint',!!hint&&cells===hint.cells)
    }
    function paint(){
      const count=placed.filter(Boolean).length;
      $('.gf-progress').textContent='已装 '+count+' / '+pieces.length+' 块';
      $('.gf-tip').textContent='拼好小费 +'+(usedHint?3:6);
      $('.gf-actions small').textContent=usedHint?'':'−3';
      $('.gf-layer').innerHTML=placed.map((cells,i)=>cells?drawPiece(i,cells):'').join('');
      tiles.forEach((el,k)=>{
        const i=owner(k);
        el.classList.remove('gf-block');
        el.setAttribute('aria-label','第'+(1+Math.floor(k/cols))+'行第'+(1+k%cols)+'列'+(i<0?'放入':'收回'+pieces[i].name))
      });
      buttons.forEach((el,i)=>{
        el.disabled=!!placed[i];el.setAttribute('aria-pressed',active===i);
        el.innerHTML=(placed[i]?'<span class="gf-in">✓</span>':sweetArt(pieces[i].sweet,shape[i]).art)+'<span>'+pieces[i].name+'</span>'
      });
      preview(hint?.cells)
    }
    function at(k){
      if(k<0||k>=cols*rows||active<0||owner(k)>=0)return null;
      if(hint?.cells.some(([x,y])=>x+y*cols===k))return hint.cells;
      // The handle is preferred. A touch near an edge can catch another occupied square.
      for(const [a,b] of shape[active]){
        const cells=shift(shape[active],k%cols-a,Math.floor(k/cols)-b);
        if(cells.every(([x,y])=>x>=0&&x<cols&&y>=0&&y<rows&&owner(x+y*cols)<0))return cells
      }
      return null
    }
    function put(k,dragged=false){
      const i=owner(k);
      if(i>=0&&!dragged){
        placed[i]=null;active=i;hint=null;fx('tap');paint();
        tell('已收回'+pieces[i].name+'，可以旋转再放。');return
      }
      const cells=at(k);
      if(!cells){
        fx('fail');tell('这里放不下。换个空位，或转一转试试。',true);
        tiles[k]?.animate([{background:'#f3795c'},{background:'#ffecc4'}],{duration:280});
        return
      }
      placed[active]=cells;hint=null;active=placed.indexOf(null);paint();
      if(active>=0){fx('tap');tell('下一块是'+pieces[active].name+'，也可以自己选。');return}
      won=true;fx('bell');tell('礼盒完成，系上丝带送给岛友。');
      box.classList.add('gf-done');
      box.querySelectorAll('button').forEach(el=>el.disabled=true);
      timer=setTimeout(()=>{if(!closed)done(!!usedHint)},780)
    }
    function suggest(){
      if(!usedHint){usedHint=true;onHint()}
      hint=hintFor(puzzle,placed);
      if(hint){
        active=hint.i;shape[active]=hint.shape;paint();
        tell('已转好'+pieces[active].name+'，点绿色虚线里的点心放入。')
      }else{
        // Prefer a single recoverable mistake, otherwise free one of the pieces.
        let i=placed.findIndex((c,j)=>c&&hintFor(puzzle,placed.map((p,k)=>j===k?null:p)));
        if(i<0)i=placed.findIndex(Boolean);
        paint();
        for(const [x,y] of placed[i])tiles[x+y*cols].classList.add('gf-block');
        tell('其余点心放不下了，先点盒中的'+pieces[i].name+'收回。',true)
      }
    }
    function select(i){
      if(placed[i])return;
      active=i;hint=null;paint();
      tell('已选'+pieces[i].name+'。点空格或拖入盒子。')
    }
    function click(e){
      const el=e.target.closest('button');
      if(closed||won||!el||el.disabled||skipClick)return;
      if(el.hasAttribute('data-cell')){put(+el.dataset.cell);return}
      fx('tap');
      if(el.hasAttribute('data-piece')){select(+el.dataset.piece);return}
      switch(el.dataset.gift){
        case 'rotate':
          hint=null;shape[active]=rotate(shape[active]);paint();
          tell(pieces[active].name+'已顺时针旋转，点空格放入。');break;
        case 'reset':
          active=0;hint=null;placed.fill(null);
          pieces.forEach((p,i)=>shape[i]=p.shape);
          paint();tell(original);break;
        case 'hint':suggest();break
      }
    }
    function down(e){
      const el=e.target.closest('[data-piece]');
      if(!el||won||closed||el.disabled||e.button!==0||drag)return;
      drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
      el.setPointerCapture(e.pointerId)
    }
    function cellAt(e){
      const r=grid.getBoundingClientRect();
      const x=Math.floor((e.clientX-r.left)*cols/r.width),y=Math.floor((e.clientY-r.top)*rows/r.height);
      return x>=0&&x<cols&&y>=0&&y<rows?x+y*cols:-1
    }
    function move(e){
      if(won||closed)return;
      if(drag){
        if(e.pointerId!==drag.id)return;
        if(!drag.moved){
          if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
          drag.moved=true;select(+drag.el.dataset.piece)
        }
      }else if(e.pointerType!=='mouse'||hint)return;
      const k=cellAt(e);
      preview(at(k))
    }
    function up(e){
      if(!drag||e.pointerId!==drag.id)return;
      const current=drag;drag=null;
      if(!current.moved||won||closed)return;
      skipClick=true;setTimeout(()=>{skipClick=false},0);
      preview(null);
      if(e.type==='pointerup'){
        const k=cellAt(e);
        if(k>=0)put(k,true)
      }
    }
    box.addEventListener('click',click);
    box.addEventListener('pointerdown',down);
    box.addEventListener('pointermove',move);
    box.addEventListener('pointerup',up);
    box.addEventListener('pointercancel',up);
    box.addEventListener('pointerleave',()=>{if(!drag&&!hint)preview(null)});
    paint();tell(original);
    return ()=>{closed=true;clearTimeout(timer);box.remove()}
  };
})();
