'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
require('../economy.js');
const E = globalThis.Eco;
const copy = s => JSON.parse(JSON.stringify(s));
const zeros = () => Array(6).fill(0);
const assets = s => s.stock.reduce((sum,n,i)=>sum+n*E.products[i].cost,s.cash);
const pack = s => s.queue[s.focus].want.forEach((n,i)=>{
  for(let k=0;k<n;k++)assert.equal(E.put(s,i),'');
});
function rejected(s,...args) {
  const before=copy(s);
  assert.deepEqual(E.reward(s,...args),{paid:0,extra:false});
  assert.deepEqual(s,before);
}

test('invalid missions cannot mutate the game, nor can callbacks after closing',()=>{
  const s=E.newGame(77);
  assert.deepEqual(s.stars,zeros());
  assert.deepEqual(s.friend,zeros());
  assert.deepEqual(s.helped,Array(6).fill(false));
  for(const args of [[0,1,0],[7,2,0],['2',3,0],[1.8,2,0],[1,0,0],[1,4,2],
    [1,1.5,0],[2,2,-1],[2,1,3],[1,1,NaN],[1,1,0.5],[6,1],[]])rejected(s,...args);
  while(s.phase==='prep'){
    E.open(s);
    while(s.phase==='open')E.pass(s);
    assert.equal(s.history.at(-1).reward,0);
    assert.equal(s.revenue,0);
    rejected(s,1,3,2);
    E.next(s);
  }
  rejected(s,6,3,2);
  assert.deepEqual(s.friend,zeros());
});

test('one daily purse across all six friends, later successes pay only the difference',()=>{
  const s=E.newGame(9),start=assets(s),cash=s.cash;
  for(const [pet,stars,level,delta] of [
    [1,1,0,4],[2,2,1,6],[3,3,0,2],[3,2,2,0],[4,3,1,3],[5,3,2,3],[6,3,2,0],[5,1,0,0]
  ])assert.deepEqual(E.reward(s,pet,stars,level),{paid:delta,extra:false});
  assert.deepEqual(s.stars,[1,2,3,3,3,3]);
  assert.deepEqual(s.helped,Array(6).fill(true));
  assert.deepEqual(s.friend,zeros());
  assert.equal(s.reward,18);
  assert.equal(s.cash,cash+18);
  assert.equal(s.revenue,18);
  E.open(s);
  while(s.phase==='open')E.pass(s);
  const row=s.history[0];
  assert.equal(row.reward,18);
  assert.equal(row.revenue,18);
  assert.equal(row.profit,assets(s)-start);
  E.next(s);
  assert.equal(s.reward,0);
  assert.equal(s.revenue,0);
  assert.deepEqual(s.helped,Array(6).fill(false));
  assert.deepEqual(E.reward(s,6,1,0),{paid:4,extra:false});
  assert.equal(s.stars[5],3);
  assert.equal(row.reward,18);
});

test('help before opening extends both first and future visits, including a return visit',()=>{
  const s=E.newGame(51);
  E.reward(s,1,3,2);
  E.reward(s,4,1,0);
  E.open(s);
  const seen=new Set(),visits=zeros();
  while(s.phase==='open'){
    for(const guest of s.queue){
      if(seen.has(guest.id))continue;
      seen.add(guest.id);
      visits[guest.pet-1]++;
      const bonus=Number([1,4].includes(guest.pet));
      assert.equal(guest.wait,s.orders[guest.id].wait+bonus);
      assert.equal(guest.initial,s.orders[guest.id].initial+bonus);
    }
    E.pass(s);
  }
  assert.equal(seen.size,s.total);
  assert.equal(visits[0],2);
  assert.equal(visits[3],1);
  E.next(s);E.open(s);
  for(const guest of s.queue)assert.equal(guest.wait,s.orders[guest.id].wait);
});

test('first help saves a waiting customer, even at the daily cash cap, without stacking on replay',()=>{
  let s=E.newGame(39);
  E.reward(s,6,3,2);
  E.open(s);
  pack(s);
  assert.equal(E.checkout(s).ok,true);
  const {pet,wait,initial}=s.queue[0];
  assert.equal(wait,0);
  const cash=s.cash;
  const others=copy(s.queue.slice(1));
  pack(s);
  const bag=s.bag.slice();
  assert.deepEqual(E.reward(s,pet,1,0),{paid:0,extra:true});
  assert.equal(s.queue[0].wait,1);
  assert.equal(s.queue[0].initial,initial+1);
  assert.equal(s.cash,cash);
  assert.deepEqual(s.queue.slice(1),others);
  assert.deepEqual(s.bag,bag);
  s=copy(s);
  assert.deepEqual(E.reward(s,pet,3,2),{paid:0,extra:false});
  assert.equal(s.stars[pet-1],3);
  assert.equal(s.queue[0].wait,1);
  assert.equal(E.treat(s),'');
  assert.equal(s.queue[0].wait,3);
  assert.equal(s.queue[0].initial,initial+3);
  E.select(s,1);E.pass(s);
  assert.equal(s.queue.find(g=>g.pet===pet).wait,2);
});

test('help preserves express eligibility without restoring a missed express bonus',()=>{
  const s=E.newGame(823);
  E.open(s);
  const slot=s.queue.findIndex(g=>g.express),pet=s.queue[slot].pet;
  const delayed=copy(s);
  E.select(s,slot);
  pack(s);
  assert.equal(E.quote(s).express,3);
  assert.equal(E.reward(s,pet,1,0).extra,true);
  assert.equal(E.quote(s).express,3);
  E.pass(delayed);
  E.select(delayed,delayed.queue.findIndex(g=>g.pet===pet));
  pack(delayed);
  assert.equal(E.quote(delayed).express,0);
  assert.equal(E.reward(delayed,pet,2,1).extra,true);
  assert.equal(E.quote(delayed).express,0);
});

test('friend counts follow paid orders only, including discounts, not units or missions',()=>{
  const s=E.newGame(129);
  E.products.forEach((p,i)=>E.price(s,i,p.max));
  E.open(s);
  const first=s.queue[0].pet;
  E.reward(s,first,2,2);
  assert.equal(E.checkout(s).ok,false);
  pack(s);
  assert.equal(E.checkout(s).ok,false);
  assert.deepEqual(s.friend,zeros());
  assert.equal(E.checkout(s,true).ok,true);
  assert.equal(s.sold,2);
  const expected=zeros();expected[first-1]=1;
  assert.deepEqual(s.friend,expected);
  while(s.phase==='open')E.pass(s);
  E.next(s);
  assert.deepEqual(s.friend,expected);
  assert.equal(s.stars[first-1],2);
  assert.equal(s.helped[first-1],false);
});

test('seven days with missions, JSON saves and manual purchases keep cash and stock balanced',()=>{
  let s=E.newGame(20261227),completed=0;
  const expected=zeros();
  for(let day=1;day<=7;day++){
    const start=assets(s);
    assert.deepEqual(E.reward(s,1,2,1),{paid:10,extra:false});
    assert.equal(E.open(s),'');
    while(s.phase==='open'){
      E.select(s,s.queue.findIndex(g=>g.wait===Math.min(...s.queue.map(o=>o.wait))));
      const {pet,want}=s.queue[s.focus];
      E.reward(s,pet,3,2);
      const order=want.map((n,i)=>Math.max(0,n-s.stock[i]));
      if(order.some(Boolean)) assert.equal(E.buy(s,order),'');
      pack(s);
      s=copy(s);
      assert.equal(E.checkout(s,true).ok,true);
      expected[pet-1]++;
      assert.deepEqual(s.friend,expected);
    }
    const row=s.history.at(-1);
    assert.equal(row.reward,18);
    assert.equal(row.profit,assets(s)-start);
    assert.equal(row.revenue,s.revenue);
    completed+=s.total-s.lost;
    assert.equal(s.friend.reduce((a,b)=>a+b,0),completed);
    E.next(s);
  }
  assert.equal(s.phase,'end');
  assert.equal(s.history.length,7);
  rejected(s,4,3,2);
});
