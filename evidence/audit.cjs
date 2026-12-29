'use strict';
// From the package root, run: node evidence/audit.cjs
// Browser observations in ledger.json are the comparison target, never input to a turn.
const assert = require('node:assert/strict');
require('../reference/economy.js');
const E = globalThis.Eco;
const observed = require('./ledger.json');
const asset = s => s.cash + s.stock.reduce((sum, n, i) => sum + n * [6,5,4,7][i], 0);
const okay = err => assert.equal(err, '');
const totals = [[339,388,393,396,405,427,468],[319,401,437,484,540,603,694],
                [345,421,474,549,616,708,830],[195,130,65,0,-65]];
let nights=0, seen3=false, seen6=false;
for (const [n, cash] of totals.entries()) {
  const s = E.newGame(20261227);
  let start = asset(s);
  const route = observed[n];
  assert.equal(route.days.length,cash.length);
  if (n===1 || n===2) {
    okay(E.upgrade(s,2));
    [15,14,13,17].forEach((v,i)=>okay(E.price(s,i,v)));
  }
  for(const [d,balance] of cash.entries()) {
    const card=E.offers(s)[n===3?0:1];
    const forecast=E.info(s);
    assert.equal(s.day,d+1);
    okay(E.open(s,card.id));
    assert.equal(s.total,forecast.visitors);
    if(!d) assert.deepEqual(s.orders.slice(0,3).map(o=>o.budget),[22,26,22]);
    while(s.phase==='open'){
      if(n===3) { assert(E.pass(s).ok);continue; }
      const urgent=s.queue.flatMap((g,i)=>g.wait===0?[i]:[]);
      if(n===2 && urgent.length>1 && s.gift){
        E.select(s,urgent.at(-1));
        okay(E.treat(s));
      }
      E.select(s,urgent[0]??0);
      const g=s.queue[s.focus];
      if(g.riddle) E.reveal(s);
      const need=g.want.map((v,i)=>Math.max(0,v-s.stock[i]));
      if(need.some(Boolean)) okay(E.buy(s,need));
      for(const [i,qty] of g.want.entries()) for(let j=0;j<qty;++j) okay(E.put(s,i));
      const combo=s.streak+1;
      const sale=E.checkout(s,true);
      assert(sale.ok);
      if(!sale.discount) {
        const extra=g.express && g.wait===g.initial ? 3 : 0;
        assert.equal(sale.tip-extra,combo<3?0:combo<6?1:2);
        seen3 ||= combo===3;
        seen6 ||= combo===6;
      } else assert.equal(s.streak,0);
    }
    const r=s.history.at(-1), end=asset(s);
    assert.equal(r.profit,r.revenue-r.cost-r.fees-r.loss);
    assert.equal(end-start,r.profit);
    const actual={day:d+1,card:card.id,guests:forecast.visitors,stock:s.stock.slice(),cash:s.cash,rep:s.rep,
      revenue:r.revenue,cost:r.cost,fees:r.fees,loss:r.loss,profit:r.profit,assetsBefore:start,assetsAfter:end,lit:r.lantern};
    assert.deepEqual(actual,route.days[d]);
    assert.equal(s.cash,balance);
    assert.equal(s.history.length,d+1);
    start=end;
    nights++;
    okay(E.next(s));
  }
  assert.equal(s.phase,'end');
  const e=E.ending(s);
  assert.equal(e.stars,[1,2,3,0][n]);
  assert.equal(e.title,route.title);
  console.log(route.title,'|',cash.join(' -> '),'| rep',s.rep,'| stars',e.stars);
}
assert(seen3 && seen6);
assert.equal(nights,26);
console.log('26/26 browser closing records matched. Asset deltas, profit, combo tiers and endings verified.');
