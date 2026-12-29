// One run is fully represented by a JSON-compatible state object.
(() => {
  'use strict';
  const products = [
    { name: '草莓牛奶', cost: 6, base: 11, min: 6, max: 16 },
    { name: '菠萝包',   cost: 5, base: 10, min: 5, max: 15 },
    { name: '蜜桃汽水', cost: 4, base:  9, min: 4, max: 14 },
    { name: '饭团',     cost: 7, base: 13, min: 7, max: 18 }
  ];
  const upgrades = [
    { name: '冷藏柜', cost: 55, desc: '每天每种商品少损耗 1 件' },
    { name: '招牌灯', cost: 72, desc: '每天多来 2 位顾客' },
    { name: '货运架', cost: 32, desc: '单品容量增至 16 件，加急费降至每件 1 金币' }
  ];
  const fee = 65, target = 600;
  const goal = '7 天后现金达到 600，口碑不低于 75';
  const rules = [
    '点一位顾客，再点底部货架配货。点袋里的商品可放回。商品和数量都对，点收款才成交。',
    '每处理一单，其他人少等一单。标着「最后机会」的顾客再被跳过就会离开。每天可以送一次糖，让选中的顾客多等两单。',
    '顾客接受的替换品可换 1 件。超过预算可让价，也可以婉拒。连续原价成交有小费，接到快单立即服务还有额外奖励。',
    '打烊扣 65 金币租金，余货约损耗四分之一。盈利看已售进价，现金还要扣压在库存里的钱。升级、补货加急费都计入费用。',
    goal + '。现金 800 且口碑 90 可获三星。'
  ];
  const events = [
    ['小店开张', '晴天', [1,1,1.5,1], '点顾客接单，点货架装袋，配齐后亲手收款。'],
    ['云海野餐', '微风', [1,1.3,1,1.9], '野餐队搭乘早班船，饭团和菠萝包会很受欢迎。'],
    ['雨棚茶会', '雨天', [1.4,2.1,0.6,1], '大家在屋檐下喝下午茶，多备菠萝包和草莓牛奶。'],
    ['风筝大赛', '微风', [0.9,1,2.2,1.3], '追着风筝跑了一路，选手们都想来瓶冰汽水。'],
    ['云端校游', '多云', [2.1,1.4,1,0.8], '小朋友们结伴出游，最喜欢草莓牛奶配菠萝包。'],
    ['港口换班', '雨天', [1,0.9,0.7,2.3], '船员们赶着换班，能带走的饭团最省心。'],
    ['落日集市', '晴天', [1.1,1,1.8,1.4], '最后一天客人多，汽水和饭团热销。留意余货和租金。']
  ];
  const zeros = () => products.map(() => 0);
  const validItem = i => Number.isInteger(i) && i >= 0 && i < products.length;
  const value = quantities => quantities.reduce((sum, n, i) => sum + n * products[i].cost, 0);
  const cap = s => s.upgrades[2] ? 16 : 10;
  const cost = (s, i) => products[i].cost + (s.phase === 'open' ? (s.upgrades[2] ? 1 : 2) : 0);

  // Separate streams for the event deck and for each day's customers.
  function random(seed) {
    let x = seed >>> 0;
    return () => {
      x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
      return x / 4294967296;
    };
  }
  function newGame(seed = Math.floor(Math.random() * 4294967296)) {
    seed = Number(seed) >>> 0;
    const rng = random(seed), deck = [0,1,2,3,4,5,6];
    for (let i = 5; i > 1; i--) {
      const j = 1 + Math.floor(rng() * i);
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    const s = {
      seed, deck, day: 1, cash: 260, rep: 80, stock: [5,5,7,5],
      prices: products.map(p => p.base), upgrades: upgrades.map(() => false), history: [],
      stars: Array(6).fill(0), friend: Array(6).fill(0)
    };
    prepare(s);
    return s;
  }
  function prepare(s) {
    Object.assign(s, {
      phase: 'prep', served: 0, total: 0, lost: 0, sold: 0, revenue: 0, rush: 0,
      upgradeCost: 0, byItem: zeros(), orders: [], queue: [], focus: 0, bag: zeros(),
      streak:0, best:0, tips:0, expired:0, refused:0, discount:0, cursor:0, gift:true,
      plan:null,wrapped:0,perfect:0,solved:0,speed:0,boxTips:0,used:[false,false,false],freeze:false,coupon:false,
      reward:0, helped:Array(6).fill(false)
    });
  }
  function info(s) {
    const [event, weather, demand, tip] = events[s.deck[s.day - 1]];
    const visitors = s.total || Math.max(4, [7,8,8,9,9,10,11][s.day - 1]
      + Math.max(-2,Math.floor((s.rep-80)/16))+(s.upgrades[1]?2:0));
    const hot = demand.indexOf(Math.max(...demand));
    return { weather, event, demand: demand.slice(), hot, tip, visitors };
  }
  function buy(s, qtys) {
    if (s.phase !== 'prep' && s.phase !== 'open') return '小店已打烊';
    if (!Array.isArray(qtys) || qtys.length !== products.length) return '请核对进货数量';
    let total = 0;
    for (let i = 0; i < qtys.length; i++) {
      const n = qtys[i];
      if (!Number.isInteger(n) || n < 0) return '数量应为非负整数';
      if (s.stock[i] + n > cap(s)) return products[i].name + '超过容量';
      total += cost(s,i) * n;
    }
    if (!total) return '请先选择商品';
    total-=saving(s,count(qtys));
    if (total > s.cash) return '金币不足，少进一些试试';
    s.cash -= total;
    if(s.phase==='open')s.coupon=false;
    s.rush += total - value(qtys);
    qtys.forEach((n, i) => { s.stock[i] += n; });
    return '';
  }
  function price(s, i, n) {
    if (s.phase !== 'prep') return '只能在开门前调整售价';
    if (!validItem(i)) return '商品不存在';
    const p = products[i];
    if (!Number.isInteger(n) || n < p.min || n > p.max) return '售价超出范围';
    s.prices[i] = n;
    return '';
  }
  function upgrade(s, i) {
    if (s.phase !== 'prep') return '只能在开门前升级';
    if (!Number.isInteger(i) || !upgrades[i]) return '没有这项升级';
    if (s.upgrades[i]) return '已经升级过了';
    if (s.cash < upgrades[i].cost) return '金币不足';
    s.cash -= upgrades[i].cost;
    s.upgradeCost += upgrades[i].cost;
    s.upgrades[i] = true;
    return '';
  }
  const names=['','奶糖','可可','蛋黄','橘子','团子','小冰'];
  const count=a=>a.reduce((x,y)=>x+y,0);
  // Earn one lantern a day. A pledge is fixed at opening. Only paid sales qualify.
  const plans=[
    ['wrap','detect'],['speed','welcome'],['stock','chain'],['detect','welcome'],
    ['wrap','speed'],['chain','detect'],['welcome','artisan']
  ];
  function offers(s){
    const last=s.day>=4, n=info(s).visitors;
    const all={
      wrap:['礼盒小铺','为两位客人拼好礼盒并成交，可用提示。',2,9,0],
      detect:['读心店长','靠线索猜单，一次配对且不让价。',Math.min(last?2:1,Math.floor(n/4)),last?12:8,0],
      speed:['快单专线','快单一进队就优先服务，原价成交。',s.day>=5?2:1,10,0],
      welcome:['一个不落','接待每位客人，不能婉拒或让客人等到离开。',n,0,4],
      stock:['精打细算','营业中不付加急费，至少成交 '+(n-1)+' 单。',n-1,12,0],
      chain:['连单高手','连续原价成交，不能让价或流失顾客。',s.day>4?7:5,0,4],
      artisan:['巧手匠人','不用提示，亲手拼好并卖出两个礼盒。',2,16,0]
    };
    return plans[s.day-1].map(id=>{
      const [title,desc,target,coins,rep]=all[id];
      return {id,title,desc,target,coins,rep}
    })
  }
  function progress(s){
    if(!s.plan)return null;
    const {id,target}=s.plan,paid=s.served-s.lost;
    const got={wrap:s.wrapped,artisan:s.perfect,detect:s.solved,speed:s.speed,chain:s.best,welcome:paid,stock:paid}[id];
    const left=[...s.queue,...s.orders.slice(s.cursor)];
    const chances={
      wrap:()=>left.filter(o=>giftOrder(s,o)).length,
      artisan:()=>left.filter(o=>giftOrder(s,o)&&!o.hint).length,
      detect:()=>left.filter(o=>o.riddle&&!o.revealed).length,
      speed:()=>left.filter(o=>o.express&&o.wait===o.initial).length,
      chain:()=>s.streak+left.length-s.best
    };
    const broken=(id==='stock'&&s.rush>0)||got<target&&got+(chances[id]?.()??left.length)<target;
    return {...s.plan,got:Math.min(target,got),broken,won:!broken&&got>=target}
  }
  function giftOrder(s,o){
    return s.phase==='open'&&o&&(o.id===0||o.id===Math.ceil(s.total/2))
  }
  function giftMark(s,orderId,action){
    const o=s.queue[s.focus];
    if(!giftOrder(s,o)||o.id!==orderId||o.packed||!['hint','complete'].includes(action))return false;
    if(action==='hint')o.hint=true;
    else o.packed=o.hint?3:6;
    return true
  }
  // A completed kind of commission supplies a single-use benefit for the current day.
  const skills=['果茶加配','烤箱余温','顺风快递'];
  const skillOf=pet=>[0,1,2,1,0,2][pet-1];
  function skillReady(s,k){
    return !s.used[k]&&s.helped.some((v,i)=>v&&skillOf(i+1)===k)
  }
  function useSkill(s,k){
    if(s.phase!=='open'||![0,1,2].includes(k)||!skillReady(s,k))return false;
    if(k===0)s.queue[s.focus].budget+=3;
    if(k===1)s.coupon=true;
    if(k===2){
      if(s.queue.length===1&&s.cursor>=s.total)return false;
      s.freeze=true
    }
    s.used[k]=true;
    return true
  }
  const saving=(s,n)=>s.phase==='open'&&s.coupon?Math.min(n,4)*(s.upgrades[2]?1:2):0;
  const cartCost=(s,arr)=>arr.reduce((a,n,i)=>a+cost(s,i)*n,0)-saving(s,count(arr));

  function open(s,choice) {
    if(s.phase!=='prep')return '今天已经开过门了';
    if(choice!==undefined){
      const card=offers(s).find(m=>m.id===choice);
      if(!card)return '请选择今天的星灯挑战';
      s.plan=card
    }
    const {visitors,demand,hot}=info(s),rng=random(s.seed^Math.imul(s.day,0x9e3779b9));
    const pick=()=>{let n=rng()*count(demand);return demand.findIndex(v=>(n-=v)<0)};
    s.total=visitors;s.phase='open';
    for(let k=0;k<visitors;k++){
      const intro=s.day===1&&k<3;
      let n=s.day===1?2+(k>2&&rng()<.55?1:0):2+(rng()<.68?1:0)+(s.day>=5&&rng()<.32?1:0);
      let want=zeros();
      for(let j=0;j<n;j++)want[pick()]++;
      if(intro)want=[[0,1,1,0],[1,0,0,1],[0,0,2,0]][k];
      const from=want.findIndex(q=>q>0);
      const riddle=k%4===3;
      const alt=(!intro&&(k%3===1||rng()<.17)&&!riddle)?([2,3,0,1][from]):-1;
      const base=want.reduce((sum,q,i)=>sum+q*products[i].base,0);
      const budget=base+want[hot]+(intro?2:(rng()<.22?-2:Math.floor(5*rng())));
      const wait=intro?[3,1,3][k]:k<3?[2,1,3][k]:1+Math.floor(rng()*3);
      s.orders.push({id:k,pet:1+(k+s.day-1)%6,want,from,alt,riddle,budget:riddle?Math.max(budget,base):budget,wait,initial:wait,
        express:k>=2&&(k%4===2||s.day>3&&k%4===0)});
    }
    refill(s);
    return '';
  }
  function refill(s){
    while(s.queue.length<3&&s.cursor<s.total){
      const o={...s.orders[s.cursor++]};
      while(s.queue.some(t=>t.pet===o.pet))o.pet=o.pet%6+1;
      if(s.helped[o.pet-1]){o.wait++;o.initial++}
      s.queue.push(o)
    }
    s.focus=0;s.bag=zeros()
  }
  function select(s,i){
    if(s.phase!=='open'||!Number.isInteger(i)||!s.queue[i])return '请点选一位顾客';
    if(i!==s.focus){s.focus=i;s.bag=zeros()}
    return ''
  }
  function treat(s){
    if(s.phase!=='open'||!s.gift)return '今天的糖已经送过了';
    const guest=s.queue[s.focus];
    guest.wait+=2;
    guest.initial+=2;
    s.gift=false;
    return ''
  }
  // All commissions share one daily purse. Each friend's patience is independent.
  function reward(s,pet,stars,level){
    if((s.phase!=='prep'&&s.phase!=='open') ||
       !Number.isInteger(pet)||pet<1||pet>6 ||
       !Number.isInteger(stars)||stars<1||stars>3 ||
       !Number.isInteger(level)||level<0||level>2)return {paid:0,extra:false};
    const i=pet-1,paid=Math.max(0,stars*(4+level)-s.reward);
    const guest=!s.helped[i]&&s.queue.find(g=>g.pet===pet);
    if(guest){guest.wait++;guest.initial++}
    s.helped[i]=true;
    s.stars[i]=Math.max(s.stars[i],stars);
    s.reward+=paid;
    s.revenue+=paid;
    s.cash+=paid;
    return {paid,extra:!!guest}
  }
  function put(s,i){
    if(s.phase!=='open'||!validItem(i))return '请先接单';
    if(s.bag[i]>=s.stock[i])return '这件商品不够了，可以加急补货';
    if(count(s.bag)>=count(s.queue[s.focus].want))return '袋子已满，点袋中商品放回';
    s.bag[i]++;return ''
  }
  function undo(s,i){
    if(s.phase!=='open'||!validItem(i)||!s.bag[i])return '袋中没有这件商品';
    s.bag[i]--;return ''
  }
  function reveal(s){
    if(s.phase!=='open')return;
    const guest=s.queue[s.focus];
    if(guest.riddle)guest.revealed=true;
  }
  function quote(s){
    if(s.phase!=='open')return null;
    const o=s.queue[s.focus], alternative=o.want.slice();
    if(o.alt!==-1){alternative[o.from]--;alternative[o.alt]++}
    const same=need=>need.every((n,i)=>n===s.bag[i]);
    const match=same(o.want)||same(alternative);
    const price=s.bag.reduce((sum,n,i)=>sum+n*s.prices[i],0);
    const express=o.express&&o.wait===o.initial?3:0;
    const puzzleTip=match&&o.riddle&&!o.revealed&&price<=o.budget?5:0;
    const tip=price<=o.budget?Math.min(2,Math.floor((s.streak+1)/3))+express+puzzleTip:0;
    return {match,price,tip,express,puzzleTip,discount:Math.max(0,price-o.budget),size:count(o.want)}
  }
  function advance(s,receipt){
    const departed=[];
    s.queue=s.queue.filter((guest,i)=>{
      if(i===s.focus)return false;
      if(s.freeze&&receipt.revenue>0)return true;
      if(guest.wait===0){departed.push(names[guest.pet]);return false}
      guest.wait--;return true
    });
    if(receipt.revenue>0)s.freeze=false;
    s.served+=1+departed.length;s.expired+=departed.length;s.lost+=departed.length;
    if(departed.length)s.streak=0;
    refill(s);
    if(s.served===s.total)close(s);
    return {ok:true,error:'',departed,...receipt}
  }
  function checkout(s,discount=false){
    const fail=error=>({ok:false,error});
    const q=quote(s);
    if(!q)return fail('请先开店');
    if(!q.match){
      if(count(s.bag)<q.size)return fail('还没装齐，看看顾客想要什么');
      const o=s.queue[s.focus];
      if(o.riddle&&!o.revealed){reveal(s);return fail('没猜中，清单已揭晓，可以重新配货')}
      return fail('装错了，点袋里的商品放回')
    }
    if(s.bag.some((n,i)=>n>s.stock[i]))return fail('库存不足，请先补货');
    if(q.discount&&!discount)return fail('超出预算，可让价或婉拒');
    const o=s.queue[s.focus],bonus=giftOrder(s,o)?(o.packed||0):0;
    const paid=q.price-q.discount+q.tip+bonus,name=names[o.pet];
    if(bonus){s.wrapped++;if(!o.hint)s.perfect++;s.boxTips+=bonus}
    if(q.puzzleTip)s.solved++;
    if(o.express&&o.wait===o.initial&&!q.discount)s.speed++;
    s.bag.forEach((n,i)=>{s.stock[i]-=n;s.byItem[i]+=n;s.sold+=n});
    s.discount+=q.discount;s.tips+=q.tip+bonus;s.revenue+=paid;s.cash+=paid;
    s.friend[s.queue[s.focus].pet-1]++;
    s.streak=q.discount?0:s.streak+1;s.best=Math.max(s.best,s.streak);
    return advance(s,{name,revenue:paid,tip:q.tip+bonus,puzzleTip:q.puzzleTip,...(bonus?{boxTip:bonus}:{}),discount:q.discount})
  }
  function pass(s){
    if(s.phase!=='open')return {ok:false,error:'请先开店'};
    const name=names[s.queue[s.focus].pet];
    s.lost++;s.refused++;s.streak=0;
    return advance(s,{name,revenue:0})
  }
  function close(s) {
    const oldRep=s.rep,result=progress(s);
    const lantern=!!result?.won,prize=lantern?result.coins:0;
    s.cash+=prize;s.revenue+=prize;
    const lossByItem = s.stock.map(n => Math.max(0, Math.round(n / 4) - (s.upgrades[0] ? 1 : 0)));
    lossByItem.forEach((n, i) => { s.stock[i] -= n; });
    const loss = value(lossByItem), cost = value(s.byItem);
    const fees = fee + s.upgradeCost + s.rush;
    s.cash -= fee;
    s.rep = Math.max(0, Math.min(100, s.rep + 5 + (lantern?result.rep:0) - Math.round(36 * s.lost / s.total)));
    s.history.push({
      day: s.day, lantern,prize,result,boxTips:s.boxTips,wrapped:s.wrapped,reward:s.reward, tips:s.tips, discount:s.discount, best:s.best, expired:s.expired, refused:s.refused, revenue: s.revenue, cost, fees, loss,
      profit: s.revenue - cost - fees - loss, repDelta: s.rep - oldRep, sold: s.sold,
      lost: s.lost, cash: s.cash, rep: s.rep, rush: s.rush, upgradeCost: s.upgradeCost,
      byItem: s.byItem.slice(), lossByItem
    });
    s.phase = 'night';
    s.orders = [];
  }
  function finished(s) {
    return s.phase === 'end' || (s.phase === 'night' && (s.day === 7 || s.cash < 0));
  }
  function next(s) {
    if (s.phase !== 'night') return '还没到结算时间';
    if (finished(s)) s.phase = 'end';
    else {
      s.day++;
      prepare(s);
    }
    return '';
  }
  function ending(s) {
    if (s.cash < 0) return { title: '暂别浮岛', desc: '租金没能付清。下次试试小批进货，给打烊留些零钱。', stars: 0 };
    if (s.cash >= 800 && s.rep >= 90) return { title: '云海明星店', desc: '连远方的飞艇都改了航线，只为来这里买份早餐。', stars: 3 };
    if (s.cash >= target && s.rep >= 75) return { title: '浮岛人气店', desc: '七天目标达成！岛民把小店画进了下一版旅行地图。', stars: 2 };
    return { title: '街角小店', desc: s.rep < 75 ? '小店撑过了一周。少些缺货，价格亲切一点，老顾客会回来的。' :
      '小店撑过了一周。下次盯紧热销品，少压库存，给利润多留一点空间。', stars: 1 };
  }
  globalThis.Eco = {
    offers, progress, giftOrder, giftMark, skills, skillOf, skillReady, useSkill, cartCost, saving,
    products, upgrades, fee, target, goal, rules, names, select, treat, reward, reveal, quote, put, undo, checkout, pass, newGame, info, cap, cost, buy, price,
    upgrade, open, finished, next, ending
  };
})();
