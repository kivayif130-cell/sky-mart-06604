'use strict';
// From reference/: node --test tests/*.cjs
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {setTimeout: delay} = require('node:timers/promises');
require('../economy.js');
const E = globalThis.Eco;
const empty = [0,0,0,0];
const copy = s => JSON.parse(JSON.stringify(s));
const dot = (a,b) => a.reduce((sum,n,i) => sum+n*b[i],0);
const assets = s => s.cash + dot(s.stock,E.products.map(p=>p.cost));
const current = s => s.queue[s.focus];
const success = res => {
  assert.equal(res.ok,true,res.error);
  assert.equal(res.error,'');
};
function select(s,slot) {
  if (slot !== s.focus) assert.equal(E.select(s,slot),'');
  assert.equal(s.focus,slot);
}
function pack(s,items=current(s).want) {
  items.forEach((n,i) => {
    for(let j=0;j<n;j++) assert.equal(E.put(s,i),'');
  });
  assert.deepEqual(s.bag,items);
}
function open(seed,priceMode) {
  const s=E.newGame(seed);
  if (priceMode) E.products.forEach((p,i) => assert.equal(E.price(s,i,p[priceMode]),''));
  assert.equal(E.open(s),'');
  return s;
}
// Pick a naturally generated customer without patching the queue or cash.
function findOrder(condition,priceMode) {
  for (let seed=0;seed<200;seed++) {
    const s=open(seed,priceMode);
    const slot=s.queue.findIndex(c=>condition(c,s));
    if (slot>=0) { select(s,slot);return s; }
  }
  assert.fail('No eligible customer in 200 opening queues');
}
function unchanged(s,operation) {
  const before=copy(s);
  const res=operation();
  if (typeof res==='string') assert.ok(res.length>0);
  else {
    assert.equal(res.ok,false);
    assert.match(res.error,/[\u4e00-\u9fff]/);
  }
  for(const key of ['day','phase','stock','cash','revenue','served','lost','byItem','queue','bag','history']) {
    assert.deepEqual(s[key],before[key],key+' changed on rejection');
  }
}
function settle(s) {
  const {want,budget}=current(s);
  const qtys=want.map((n,i)=>Math.max(0,n-s.stock[i]));
  if(qtys.some(Boolean)) assert.equal(E.buy(s,qtys),'');
  pack(s);
  const charge=dot(want,s.prices);
  const prevRevenue=s.revenue;
  const g=current(s), tip=charge>budget?0:(g.express&&g.wait===g.initial?3:0)+(g.riddle&&!g.revealed?5:0)+Math.min(2,Math.floor((s.streak+1)/3));
  const receipt=E.checkout(s,charge>budget);
  success(receipt);
  assert.equal(receipt.tip,tip);
  assert.equal(s.revenue-prevRevenue,Math.min(charge,budget)+tip);
}

test('idle service counter never auto-sells, including an already packed order',async()=>{
  const s=open(19);
  assert.equal(E.serve,undefined);
  assert.equal(E.offer,undefined);
  assert.ok(s.queue.length>=1 && s.queue.length<=3);
  pack(s);
  const before=copy(s);
  await delay(2500);
  assert.deepEqual(s,before);
});

test('wrong item and empty bags cannot sell, undo is reversible, excess budget stays with the customer',()=>{
  const s=findOrder((c,s)=>c.budget>dot(c.want,s.prices),'min');
  const {want}=current(s);
  const wrong=want.findIndex((n,i)=>!n && i!==current(s).alt);
  assert.ok(wrong>=0);
  unchanged(s,()=>E.checkout(s));
  unchanged(s,()=>E.undo(s,wrong));
  assert.equal(E.put(s,wrong),'');
  unchanged(s,()=>E.checkout(s,true));
  assert.equal(E.undo(s,wrong),'');
  assert.deepEqual(s.bag,empty);
  const before=copy(s);
  pack(s);
  assert.equal(s.cash,before.cash);
  assert.deepEqual(s.stock,before.stock);
  success(E.checkout(s));
  assert.equal(s.cash-before.cash,dot(want,before.prices));
  assert.deepEqual(s.byItem,want);
  assert.deepEqual(s.stock,before.stock.map((n,i)=>n-want[i]));
  assert.deepEqual(s.bag,empty);
  unchanged(s,()=>E.checkout(s));
});

test('over-budget sale needs explicit discount and never charges above the budget',()=>{
  const s=findOrder((c,s)=>c.budget<dot(c.want,s.prices),'max');
  const {want,budget}=current(s);
  const cash=s.cash;
  pack(s);
  unchanged(s,()=>E.checkout(s));
  success(E.checkout(s,true));
  assert.equal(s.cash,cash+budget);
  assert.equal(s.revenue,budget);
  assert.deepEqual(s.byItem,want);
});

test('skipping an impatient customer consumes exactly one wait, expiry happens below zero',()=>{
  const s=open(38);
  let reachedZero=false,expired=false;
  for(let day=1;day<=2 && !expired;day++) {
    while(s.phase==='open' && !expired) {
      let slot=0;
      s.queue.forEach((c,i)=>{if(c.wait>s.queue[slot].wait) slot=i;});
      select(s,slot);
      const before=copy(s);
      const others=before.queue.filter((_,i)=>i!==slot);
      const leaving=others.filter(c=>c.wait===0);
      success(E.pass(s));
      assert.equal(s.served,before.served+1+leaving.length);
      assert.equal(s.lost,before.lost+1+leaving.length);
      assert.equal(s.revenue,0);
      for(const old of others) {
        const now=s.queue.find(c=>c.id===old.id);
        if(old.wait===0) {assert.equal(now,undefined);expired=true;}
        else {assert.equal(now.wait,old.wait-1);if(now.wait===0) reachedZero=true;}
      }
    }
    if(!expired && day===1) {assert.equal(E.next(s),'');assert.equal(E.open(s),'');}
  }
  assert.ok(reachedZero && expired);
});

test('short inventory blocks packing, a rush purchase fixes it without losing the turn',()=>{
  let hit=false;
  for(let seed=0;seed<30 && !hit;seed++) {
    const s=open(seed);
    for(let j=0;j<2 && !hit;j++) {
      if(j) {assert.equal(E.next(s),'');assert.equal(E.open(s),'');}
      while(s.phase==='open' && !hit) {
        const want=current(s).want;
        const i=want.findIndex((n,k)=>n>s.stock[k]);
        if(i<0) {settle(s);continue;}
        hit=true;
        const n=s.stock[i];
        for(let k=0;k<n;k++) assert.equal(E.put(s,i),'');
        unchanged(s,()=>E.put(s,i));
        unchanged(s,()=>E.checkout(s));
        for(let k=0;k<n;k++) assert.equal(E.undo(s,i),'');
        const served=s.served;
        settle(s);
        assert.ok(s.served>served);
        assert.equal(s.stock[i],0);
      }
    }
  }
  assert.ok(hit);
});

test('mid-bag JSON reload keeps the selected customer and produces the same receipt',()=>{
  const s=findOrder(c=>c.want.reduce((a,b)=>a+b,0)>1);
  const {want}=current(s), i=want.findIndex(Boolean);
  assert.equal(E.put(s,i),'');
  const restored=copy(s);
  for(const run of [s,restored]) {
    assert.equal(E.undo(run,i),'');
    settle(run);
  }
  assert.deepEqual(restored,s);
});

test('seven daily closings with manual service, balanced inventory and no duplicate receipts',()=>{
  let s=E.newGame(20261227);
  for(let day=1;day<=7;day++) {
    assert.equal(s.day,day);
    const start=assets(s);
    const {hot,demand,visitors}=E.info(s);
    const total=demand.reduce((a,b)=>a+b,0);
    E.products.forEach((p,i)=>assert.equal(E.price(s,i,p.base+Number(i===hot)),''));
    const cart=demand.map((x,i)=>Math.max(0,Math.min(E.cap(s),Math.ceil(visitors*x/total*1.3))-s.stock[i]));
    if(cart.some(Boolean)) assert.equal(E.buy(s,cart),'');
    assert.equal(E.open(s),'');
    let turns=0;
    while(s.phase==='open') {
      assert.ok(++turns<=s.total);
      assert.ok(s.queue.length>=1&&s.queue.length<=3);
      let slot=0;
      s.queue.forEach((c,i)=>{if(c.wait<s.queue[slot].wait) slot=i;});
      select(s,slot);
      settle(s);
      assert.equal(s.served,turns+s.lost);
    }
    assert.equal(s.phase,'night');
    assert.equal(s.served,s.total);
    assert.equal(s.history.length,day);
    const row=s.history.at(-1);
    assert.equal(row.cash,s.cash);
    assert.equal(row.revenue,s.revenue);
    assert.equal(row.cost,dot(s.byItem,E.products.map(p=>p.cost)));
    assert.equal(row.profit,assets(s)-start);
    unchanged(s,()=>E.checkout(s));
    unchanged(s,()=>E.pass(s));
    s=copy(s);
    assert.equal(E.finished(s),day===7);
    assert.equal(E.next(s),'');
  }
  assert.equal(s.phase,'end');
  assert.ok(E.ending(s).stars>0);
  assert.deepEqual(E.ending(copy(s)),E.ending(s));
});

test('turning all orders away bankrupts the shop and leaves the final ledger readable',()=>{
  const s=E.newGame(9);
  while(s.phase==='prep') {
    assert.ok(s.day<=7);
    assert.equal(E.open(s),'');
    let turns=0;
    while(s.phase==='open') {
      assert.ok(++turns<=s.total);
      success(E.pass(s));
    }
    assert.equal(s.lost,s.total);
    assert.equal(s.history.at(-1).cash,s.cash);
    assert.equal(E.next(s),'');
  }
  assert.equal(s.phase,'end');
  assert.ok(s.cash<0 && s.day<7);
  assert.equal(E.ending(s).stars,0);
});

test('one gift a day protects an urgent customer and preserves the packed bag',()=>{
  const s=open(3);
  pack(s); const had=s.queue[1].id;
  success(E.checkout(s));
  assert.equal(s.queue[0].id,had);
  assert.equal(s.queue[0].wait,0);
  const first=s.queue[0].want.findIndex(Boolean);
  E.put(s,first);const saved=copy(s);
  assert.equal(E.treat(s),'');assert.equal(s.queue[0].wait,2);
  assert.deepEqual(s.bag,saved.bag);assert.equal(s.cash,saved.cash);
  unchanged(s,()=>E.treat(s));
  select(s,1);success(E.pass(s));assert.ok(s.queue.find(o=>o.id===had));
  while(s.phase==='open')E.pass(s);
  E.next(s);E.open(s);assert.equal(E.treat(s),'')
});
test('a stated substitution is limited to a single unit and charged for the actual item',()=>{
 const s=open(20261227);settle(s);settle(s);
 const slot=s.queue.findIndex(o=>o.alt>=0);assert.ok(slot>=0);select(s,slot);
 const order=current(s),alt=order.want.slice();
 alt[order.from]--;alt[order.alt]++;pack(s,alt);const pre=copy(s);
 const q=E.quote(s);assert.equal(q.match,true);assert.equal(q.price,dot(alt,s.prices));
 const r=E.checkout(s,true);success(r);
 assert.equal(s.cash-pre.cash,Math.min(q.price,order.budget)+r.tip);
 assert.deepEqual(s.stock,pre.stock.map((n,i)=>n-alt[i]));
});

