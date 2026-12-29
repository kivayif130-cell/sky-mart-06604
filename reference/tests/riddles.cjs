'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../economy.js');
const E=globalThis.Eco;
const copy=s=>JSON.parse(JSON.stringify(s));
const guest=s=>s.queue[s.focus];
function pack(s,items=guest(s).want){
  items.forEach((qty,i)=>{
    for(let n=0;n<qty;n++)assert.equal(E.put(s,i),'');
  });
}
function firstRiddle(mode='min'){
  const s=E.newGame(52);
  E.products.forEach((p,i)=>assert.equal(E.price(s,i,p[mode]),''));
  assert.equal(E.open(s),'');
  assert.equal(E.select(s,1),'');
  pack(s);
  assert.equal(E.quote(s).puzzleTip,0);
  assert.equal(E.checkout(s,true).ok,true);
  assert.equal(E.select(s,s.queue.findIndex(o=>o.id===3)),'');
  assert.equal(guest(s).riddle,true);
  assert.ok(!guest(s).revealed);
  return s;
}
function unchangedCounter(s,before){
  for(const k of ['cash','revenue','tips','stock','bag','byItem','sold','served','lost','focus','friend'])
    assert.deepEqual(s[k],before[k],k+' changed');
  assert.deepEqual(s.queue.map(o=>[o.id,o.wait]),before.queue.map(o=>[o.id,o.wait]));
}

test('every fourth guest is a fresh riddle with no substitutions, also on later days',()=>{
  const s=E.newGame(71),seen=new Set();
  assert.equal(E.upgrade(s,1),'');
  for(let day=1;day<=7;day++){
    assert.equal(E.open(s),'');
    for(const o of s.orders){
      assert.equal(o.riddle===true,(o.id+1)%4===0);
      if(o.riddle){
        seen.add(o.id);
        assert.equal(o.alt,-1);
        assert.ok(!o.revealed);
      }
    }
    while(s.phase==='open'){
      const wait=Math.min(...s.queue.map(o=>o.wait));
      assert.equal(E.select(s,s.queue.findIndex(o=>o.wait===wait)),'');
      const need=guest(s).want.map((n,i)=>Math.max(0,n-s.stock[i]));
      if(need.some(Boolean))assert.equal(E.buy(s,need),'');
      pack(s);
      assert.equal(E.checkout(s,true).ok,true);
    }
    assert.equal(E.next(s),'');
  }
  assert.deepEqual([...seen],[3,7,11]);
});

test('correct unrevealed guess gives exactly five extra coins on a full-price sale',()=>{
  const s=firstRiddle();
  pack(s);
  const shown=copy(s);
  E.reveal(shown);
  const q=E.quote(s),base=E.quote(shown),before=copy(s);
  assert.equal(q.match,true);
  assert.equal(q.discount,0);
  assert.equal(q.puzzleTip,5);
  assert.equal(base.puzzleTip,0);
  assert.equal(q.tip,base.tip+5);
  const receipt=E.checkout(s);
  assert.equal(receipt.ok,true);
  assert.equal(receipt.tip,q.tip);
  assert.equal(s.tips-before.tips,q.tip);
  assert.equal(s.cash-before.cash,q.price+q.tip);
  assert.equal(s.revenue-before.revenue,q.price+q.tip);
});

test('a matched but over-budget guess gets no puzzle bonus or automatic reveal',()=>{
  const s=firstRiddle('max');
  pack(s);
  const before=copy(s),budget=guest(s).budget;
  assert.ok(E.quote(s).discount>0);
  assert.equal(E.quote(s).puzzleTip,0);
  assert.equal(E.checkout(s).ok,false);
  unchangedCounter(s,before);
  assert.ok(!guest(s).revealed);
  const receipt=E.checkout(s,true);
  assert.equal(receipt.ok,true);
  assert.equal(receipt.tip,0);
  assert.equal(s.cash-before.cash,budget);
});

test('manual reveal keeps the packed order and persists after changing guests and reloading',()=>{
  const s=firstRiddle();
  pack(s);
  const before=copy(s);
  E.reveal(s);
  unchangedCounter(s,before);
  assert.equal(guest(s).revealed,true);
  assert.equal(E.quote(s).puzzleTip,0);
  assert.equal(E.select(s,0),'');
  const restored=copy(s);
  assert.equal(E.select(restored,before.focus),'');
  assert.equal(guest(restored).revealed,true);
  pack(restored);
  const q=E.quote(restored);
  assert.equal(q.puzzleTip,0);
  assert.equal(E.checkout(restored).ok,true);
  assert.equal(restored.cash-before.cash,q.price+q.tip);
});

test('empty and short bags keep the secret, a full wrong bag reveals it, then repacking succeeds',()=>{
  const s=firstRiddle();
  const wrong=guest(s).want.findIndex(n=>n===0);
  assert.ok(wrong>=0);
  const size=guest(s).want.reduce((a,b)=>a+b,0);
  for(let n=0;n<=size;n++){
    if(n)assert.equal(E.put(s,wrong),'');
    const before=copy(s);
    assert.equal(E.checkout(s).ok,false);
    unchangedCounter(s,before);
    assert.equal(!!guest(s).revealed,n===size);
  }
  for(let n=0;n<size;n++)assert.equal(E.undo(s,wrong),'');
  pack(s);
  const q=E.quote(s),cash=s.cash;
  assert.equal(q.puzzleTip,0);
  assert.equal(E.checkout(s).ok,true);
  assert.equal(s.cash-cash,q.price+q.tip);
});
