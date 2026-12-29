'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
require('../economy.js');
const E=globalThis.Eco;
const save=s=>JSON.parse(JSON.stringify(s));
const fresh=()=>E.newGame(20261227);
const current=s=>s.queue[s.focus];
const assets=s=>s.cash+s.stock.reduce((sum,n,i)=>sum+n*E.products[i].cost,0);
const ok=message=>assert.equal(message,'');
const choose=(s,id)=>ok(E.select(s,s.queue.findIndex(o=>o.id===id)));
function helpAll(s){
  for(let pet=1;pet<=6;pet++)E.reward(s,pet,3,2);
  assert.equal(s.reward,18);
}
function pack(s){
  const {want}=current(s);
  const need=want.map((n,i)=>Math.max(0,n-s.stock[i]));
  if(need.some(Boolean))ok(E.buy(s,need));
  want.forEach((n,i)=>{for(let j=0;j<n;j++)ok(E.put(s,i))});
}
function sell(s){
  pack(s);
  const receipt=E.checkout(s,true);
  assert.equal(receipt.ok,true,receipt.error);
  return receipt;
}

test('the pledge must be on the daily menu, is locked at opening and survives reload',()=>{
  let s=fresh();
  const before=save(s);
  assert.deepEqual(E.offers(s).map(c=>c.id),['wrap','detect']);
  assert.ok(E.open(s,'artisan'));
  assert.deepEqual(s,before);
  ok(E.open(s,'wrap'));
  const opened=save(s);
  assert.ok(E.open(s,'detect'));
  assert.deepEqual(s,opened);
  s=save(s);
  assert.equal(E.progress(s).id,'wrap');
  assert.equal(E.progress(s).won,false);
  while(s.phase==='open')E.pass(s);
  assert.equal(s.history[0].lantern,false);
  assert.equal(s.history[0].prize,0);
  ok(E.next(s));
  assert.equal(E.progress(s),null);
  assert.deepEqual(E.offers(s).map(c=>c.id),['speed','welcome']);
});

test('a final-sale riddle lights the lantern once, including across a JSON reload',()=>{
  let s=fresh();
  helpAll(s);
  ok(E.open(s,'detect'));
  sell(s);
  // Keep the fourth guest waiting until the other six have paid.
  choose(s,3);
  ok(E.treat(s));
  assert.ok(E.useSkill(s,2));
  for(const id of [1,2,4,5,6]){choose(s,id);sell(s)}
  assert.equal(s.queue.length,1);
  assert.equal(current(s).riddle,true);
  assert.equal(E.progress(s).got,0);
  pack(s);
  s=save(s);
  const {cash,revenue}=s;
  const receipt=E.checkout(s);
  assert.equal(receipt.puzzleTip,5);
  assert.equal(s.phase,'night');
  assert.equal(s.history[0].lantern,true);
  assert.equal(s.history[0].prize,8);
  assert.equal(s.revenue,revenue+receipt.revenue+8);
  assert.equal(s.cash,cash+receipt.revenue+8-E.fee);
  const night=save(s);
  s=save(s);
  assert.equal(E.checkout(s).ok,false);
  assert.equal(E.pass(s).ok,false);
  assert.deepEqual(s,night);
  ok(E.next(s));
  assert.equal(s.cash,night.cash);
  assert.deepEqual(s.history,night.history);
});

test('only two gift guests qualify, hints persist and packing alone never produces cash',()=>{
  let s=fresh();
  helpAll(s);
  ok(E.open(s,'wrap'));
  const {cash,tips}=s;
  assert.equal(E.giftMark(s,1,'complete'),false);
  assert.equal(E.giftMark(s,0,'other'),false);
  assert.ok(E.giftMark(s,0,'hint'));
  choose(s,1);
  assert.equal(E.giftMark(s,0,'complete'),false);
  assert.equal(E.giftMark(s,1,'complete'),false);
  s=save(s);
  choose(s,0);
  assert.equal(current(s).hint,true);
  E.giftMark(s,0,'hint');
  assert.ok(E.giftMark(s,0,'complete'));
  s=save(s);
  assert.equal(current(s).packed,3);
  assert.equal(E.giftMark(s,0,'complete'),false);
  assert.equal(E.checkout(s).ok,false);
  assert.deepEqual([s.cash,s.tips,s.wrapped],[cash,tips,0]);
  assert.equal(sell(s).boxTip,3);
  assert.equal(E.giftMark(s,0,'complete'),false);
  for(const id of [1,2,3,4,5,6]){
    assert.equal(current(s).id,id);
    assert.equal(E.giftOrder(s,current(s)),id===4);
    assert.equal(E.giftMark(s,id,'complete'),id===4);
    if(id===4)assert.equal(E.giftMark(s,id,'hint'),false);
    const receipt=sell(s);
    assert.equal(receipt.boxTip,id===4?6:undefined);
  }
  assert.deepEqual([s.boxTips,s.wrapped,s.perfect],[9,2,1]);
  assert.equal(s.history[0].boxTips,9);
  assert.equal(s.history[0].prize,9);
});

test('a declined or expired gift order forfeits its bonus and progress',()=>{
  for(const decline of [true,false]){
    const s=fresh();
    ok(E.open(s,'wrap'));
    assert.ok(E.giftMark(s,0,'complete'));
    const {cash,revenue}=s;
    if(decline)assert.equal(E.pass(s).revenue,0);
    else while(s.queue.some(o=>o.id===0)){ok(E.select(s,1));E.pass(s)}
    assert.deepEqual([s.cash,s.revenue,s.boxTips,s.wrapped,s.perfect],[cash,revenue,0,0,0]);
    assert.equal(E.progress(s).got,0);
  }
});

test('fruit tea helps the selected customer only and cannot be recharged by another friend',()=>{
  let s=fresh();
  ok(E.price(s,1,E.products[1].base+5));
  ok(E.open(s,'wrap'));
  assert.equal(E.useSkill(s,0),false);
  E.reward(s,1,1,0);
  const budgets=s.queue.map(o=>o.budget);
  pack(s);
  assert.equal(E.quote(s).discount,2);
  assert.ok(E.useSkill(s,0));
  s=save(s);
  assert.equal(E.quote(s).discount,0);
  assert.deepEqual(s.queue.map(o=>o.budget),[budgets[0]+3,...budgets.slice(1)]);
  E.reward(s,5,3,2);
  assert.equal(E.useSkill(s,0),false);
  assert.equal(E.checkout(s).ok,true);
});

test('oven coupon waives four rush charges on the next successful purchase only',()=>{
  for(const shelf of [false,true]){
    let s=fresh();
    if(shelf)ok(E.upgrade(s,2));
    E.reward(s,4,3,2);
    assert.equal(E.useSkill(s,1),false);
    ok(E.open(s,'detect'));
    assert.ok(E.useSkill(s,1));
    const cart=[2,2,1,1],fee=shelf?1:2,base=2*6+2*5+4+7;
    assert.ok(E.buy(s,[0,0,0,0]));
    assert.ok(E.buy(s,[50,0,0,0]));
    s=save(s);
    assert.equal(E.saving(s,1),fee);
    assert.equal(E.cartCost(s,cart),base+2*fee);
    const cash=s.cash;
    ok(E.buy(s,cart));
    assert.equal(cash-s.cash,base+2*fee);
    assert.equal(s.rush,2*fee);
    assert.equal(E.saving(s,4),0);
    E.reward(s,2,3,2);
    assert.equal(E.useSkill(s,1),false);
    ok(E.buy(s,[0,1,0,0]));
    assert.equal(s.rush,3*fee);
  }
});

test('delivery protects one paid turn, preserving both patience and express eligibility',()=>{
  let s=fresh();
  helpAll(s);
  ok(E.open(s,'wrap'));
  assert.ok(E.useSkill(s,2));
  assert.equal(E.checkout(s).ok,false);
  s=save(s);
  const waiting=s.queue.slice(1).map(o=>o.wait);
  sell(s);
  assert.deepEqual(s.queue.slice(0,2).map(o=>o.wait),waiting);
  assert.equal(s.freeze,false);
  E.reward(s,6,3,2);
  assert.equal(E.useSkill(s,2),false);
  choose(s,2);
  assert.equal(sell(s).tip,3);
  assert.equal(s.speed,1);
  assert.equal(current(s).wait,waiting[0]-1);
});

test('a failed welcome or stock pledge stays broken, but free rush shipping is allowed',()=>{
  const s=fresh();
  helpAll(s);
  ok(E.open(s,'wrap'));
  while(s.phase==='open')sell(s);
  ok(E.next(s));
  helpAll(s);
  ok(E.open(s,'welcome'));
  E.pass(s);
  assert.equal(E.progress(s).broken,true);
  while(s.phase==='open')sell(s);
  assert.equal(s.history[1].lantern,false);
  ok(E.next(s));
  helpAll(s);
  ok(E.open(s,'stock'));
  assert.equal(E.progress(s).broken,false);
  assert.ok(E.useSkill(s,1));
  ok(E.buy(s,[1,0,0,0]));
  assert.equal(E.progress(s).broken,false);
  ok(E.buy(s,[1,0,0,0]));
  assert.equal(E.progress(s).broken,true);
  while(s.phase==='open')sell(s);
  assert.equal(s.lost,0);
  assert.equal(s.history[2].lantern,false);
  assert.equal(s.history[2].prize,0);
});

test('low reputation cannot leave day four with fewer riddles than its target',()=>{
  const s=fresh();
  for(let day=1;day<=3;day++){
    ok(E.open(s,E.offers(s)[0].id));
    while(s.phase==='open')E.pass(s);
    ok(E.next(s));
  }
  ok(E.open(s,'detect'));
  assert.equal(s.total,7);
  assert.equal(s.plan.target,1);
  assert.equal(s.orders.filter(o=>o.riddle).length,1);
  helpAll(s);
  while(s.phase==='open')sell(s);
  assert.equal(s.history[3].lantern,true);
});

// Play both sides of the menu without fabricating guests, money or challenge counters.
for(const side of [0,1])test('all seven pledges on menu side '+(side+1)+' can be earned with balanced books',()=>{
  let s=fresh();
  for(let day=1;day<=7;day++){
    const opening=assets(s);
    assert.deepEqual(s.used,[false,false,false]);
    assert.equal(s.wrapped+s.perfect+s.speed+s.solved+s.boxTips,0);
    if(day===1)ok(E.upgrade(s,2));
    helpAll(s);
    const cards=E.offers(s),card=cards[side];
    assert.equal(cards.length,2);
    assert.notEqual(cards[0].id,cards[1].id);
    E.products.forEach((p,i)=>ok(E.price(s,i,p.base-1)));
    if(card.id==='stock')ok(E.buy(s,s.stock.map(n=>E.cap(s)-n)));
    ok(E.open(s,card.id));
    let sales=0,bonuses=0;
    while(s.phase==='open'){
      const fast=s.queue.findIndex(o=>o.express&&o.wait===o.initial);
      if(card.id==='speed'&&fast>=0)ok(E.select(s,fast));
      if(E.giftOrder(s,current(s)))assert.ok(E.giftMark(s,current(s).id,'complete'));
      if(E.skillReady(s,1))assert.ok(E.useSkill(s,1));
      s=save(s);
      const receipt=sell(s);
      sales+=receipt.revenue;
      bonuses+=receipt.boxTip||0;
    }
    const row=s.history[day-1];
    assert.equal(row.result.id,card.id);
    assert.ok(row.lantern,'day '+day+' / '+card.id);
    assert.equal(row.prize,card.coins);
    assert.equal(row.boxTips,bonuses);
    assert.equal(row.revenue,sales+row.reward+row.prize);
    assert.equal(row.profit,assets(s)-opening);
    ok(E.next(s));
  }
  assert.equal(s.phase,'end');
  assert.equal(s.history.length,7);
});

test('missed a required box or revealed the only riddle: update the goal immediately',()=>{
  const s=fresh();ok(E.open(s,'wrap'));assert.equal(E.progress(s).broken,false);
  sell(s);assert.equal(E.progress(s).broken,true);assert.equal(s.phase,'open');
  const r=fresh();ok(E.open(r,'detect'));sell(r);choose(r,3);
  assert.equal(E.progress(r).broken,false);E.reveal(r);
  assert.equal(E.progress(r).broken,true);assert.equal(r.phase,'open')
});
test('artisan cannot win after the first hint even if the box is still open',()=>{
  const s=fresh();s.day=7;ok(E.open(s,'artisan'));assert.equal(E.progress(s).broken,false);
  assert.ok(E.giftMark(s,0,'hint'));assert.equal(E.progress(s).broken,true);
  assert.ok(E.giftMark(s,0,'complete'));assert.equal(current(s).packed,3)
});
