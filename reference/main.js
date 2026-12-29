(()=>{
'use strict';
const $=q=>document.getElementById(q),E=Eco,P=E.products,A=art;
const sig=n=>(n>0?'+':'')+n,fmt=(v)=>v.toLocaleString('en-US');
const paths={
 sound:'<path d="M10 18V6l11-3v12M10 10l11-3"/><ellipse cx="6.7" cy="18.4" rx="3.25" ry="2.4" fill="currentColor"/><ellipse cx="17.7" cy="15.3" rx="3.25" ry="2.4" fill="currentColor"/>',
 mute:'<path d="M4 9h3l5-4v14l-5-4H4zM16 10l5 5M21 10l-5 5"/>',
 close:'<path d="M6 6L18 18M18 6L6 18"/>',
 help:'<path d="M6.8 7.4C7.2 1.8 17.4 1.2 17.4 7.2C17.4 11.4 12 11 12 14M12 19.5v.2"/>',
 play:'<path fill="#fff8df" stroke="#fff8df" d="M6 4.2V20L19.7 12Z"/>',
 pause:'<path stroke="#fff8df" d="M8 5v14M16 5v14"/>'
};
const svg=(key)=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.1">'+paths[key]+'</svg>';
const key='sky-festival-1',load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
let s=load(key),mute=load(key+'-off')||false;
function valid(s){
 if(!s||s.version!==1||!Number.isInteger(s.day)||s.day<1||s.day>7||!['prep','open','night','end'].includes(s.phase))return false;
 if(![s.stars,s.friend,s.helped].every(a=>Array.isArray(a)&&a.length===6)||!Number.isInteger(s.reward))return false;
 if(![s.stock,s.prices,s.bag,s.byItem].every(a=>Array.isArray(a)&&a.length===4&&a.every(Number.isInteger)))return false;
 if(s.deck?.length!==7||!Array.isArray(s.deck)||s.deck.some(d=>!Number.isInteger(d)||d<0||d>6)||s.upgrades?.length!==3||!Number.isInteger(s.cash)||!Number.isInteger(s.rep))return false;
 if(!Array.isArray(s.history)||s.history.length!==s.day-Number(s.phase==='prep'||s.phase==='open')||s.history.some(r=>!r?.byItem))return false;
 return s.phase!=='open'||(s.queue?.[s.focus]&&s.queue.every(o=>o.pet>0&&o.pet<7&&o.want?.length===4))
}
if(!valid(s))s=E.newGame(20261227);
let modal='',cart=[],edit=[],scene,popTimer,saveWarn=false,audioCtx;
function save(){
 try{localStorage.setItem(key,JSON.stringify({...s,version:1}));localStorage.setItem(key+'-off',JSON.stringify(mute))}
 catch{if(!saveWarn){saveWarn=true;msg('浏览器未允许存档，请保持本页打开')}}
}
function sound(){
 if(mute||document.hidden)return;
 try{audioCtx??=new AudioContext();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{})}catch{}
}
function blip(kind){
 if(!audioCtx||mute||document.hidden)return;
 let t=audioCtx.currentTime,o=audioCtx.createOscillator(),a=audioCtx.createGain();
 let [first,end,len]=kind==='sale'?[975,1540,.175]:kind==='fail'?[340,173,.14]:kind==='bell'?[1620,1630,.4]:[470,770,.062];
 o.frequency.setValueAtTime(first,t);o.frequency.exponentialRampToValueAtTime(end,t+len*.56);
 a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(.034,t+.008);a.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(a).connect(audioCtx.destination);o.start();o.stop(t+len+.01)
}
function msg(txt){clearTimeout(popTimer);$('toast').textContent=txt;$('toast').classList.add('on');popTimer=setTimeout(()=>$('toast').classList.remove('on'),2150)}
function btn(id,txt,cl='',disabled=false){return '<button type="button" class="'+cl+'" data-act="'+id+'" '+(disabled?'disabled':'')+'>'+txt+'</button>'}
function action(id,txt,icon='play'){return btn(id,'<span class="play">'+svg(icon)+'</span>'+txt,'action')}
function weatherArt(v,n=38){return A(({'晴天':'sun','多云':'cloud','雨天':'rain','微风':'wind'})[v],n)}
function dayTime(){let m=540+Math.floor(600*(s.phase==='prep'?0:s.served/s.total));return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
function layout(){
 const inf=E.info(s),on=s.phase==='open',prep=s.phase==='prep',today=dayTime();
 $('today').innerHTML=weatherArt(inf.weather,52)+'<div><div class="day">第 <b>'+s.day+'</b> 天 <em>/ 7</em></div><div class="dayticks">'+Array.from({length:7},(_,i)=>'<i class="'+(s.day>i?'done':'')+'"></i>').join('')+'</div></div><span class="weather">'+(on?today:inf.weather)+'</span>';
 $('cash').innerHTML=A('coin',40)+fmt(s.cash);$('rep').innerHTML=A('heart',40)+s.rep;
 $('sound').innerHTML=svg(mute?'mute':'sound');$('sound').setAttribute('aria-pressed',String(!mute));$('help').innerHTML=svg('help');
 $('bulletin').innerHTML='<span class="flag">'+A('bell',24)+(on?'营业中':'星灯节 '+medal()+'/7')+'</span><div class="report"><strong>'+(on?'已接待 '+s.served+' / '+s.total+' 位':inf.event)+'</strong><p>'+(on?'卖出 '+s.sold+' 件 · 流失 '+s.lost+' 位':inf.tip.replace(P[inf.hot].name,'<b>'+P[inf.hot].name+'</b>'))+'</p></div><div class="tail">'+(on?A('coin',24)+'营收 <b>'+s.revenue+'</b>':A('cat',27)+'预计 <b>'+inf.visitors+'</b> 位顾客')+'<i>›</i></div>';
 $('stock').innerHTML=P.map((p,i)=>btn('product:'+i,A('p'+i,53)+'<span class="caption"><small>'+p.name+'</small><b class="'+(s.stock[i]<=1?'red':'')+'"><em>×</em>'+s.stock[i]+'</b></span>','product')).join('');
 $('nav').innerHTML=['buy','price','upgrade','book'].map((v,i)=>btn(v,A(v,50)+'<span>'+[(on?'补货':'进货'),'定价','升级','账本'][i]+'</span>'+(i===0&&s.stock.some(n=>n<2)?'<i class="dot"></i>':''),'cmd cream')).join('');
 entry();
 $('controls').innerHTML=prep?action('start','选挑战开门'):on?'':action('summary',s.phase==='night'?'今日结算':'查看结局');
 if(on){
   $('nav').innerHTML=btn('buy',A('buy',50)+'<span>补货</span>','cmd cream')+btn('book',A('book',50)+'<span>账本</span>','cmd cream');
   const c=E.progress(s);
   $('shift').innerHTML='<span>接待 <b>'+s.served+'/'+s.total+'</b></span><span>连单 <b>'+s.streak+'</b></span>'+
     btn('festival','★ '+(c?c.title+' '+planLabel(c):'星灯节')+' ›','festLink'+(c?.won?' achieved':''));
   renderCounter()
 }else{
   for(const id of ['tickets','tray','shift'])$(id).innerHTML=''
 }
 $('light').style.background=s.phase==='night'||s.phase==='end'?'linear-gradient(#ba668f99,#ffb35e88)':inf.weather==='雨天'?'#46618c66':inf.weather==='多云'?'#cee6ff55':'transparent';
 document.body.classList.toggle('rainy',inf.weather==='雨天');
 document.body.classList.toggle('open',on);
 if(scene)scene.refresh(s,0,1,!!modal);
 speakOrder();dockTools();
 save()
}
function unitList(items){
 return items.flatMap((q,i)=>Array(q).fill(i))
}
const secret=o=>o.riddle&&!o.revealed;
function requestText(o){return E.names[o.pet]+'想要'+orderClue(s,o)}
// A sale is immediate. The departing guest has a short goodbye that can be skipped
// by starting the next action, including keyboard input.
let goodbyeTimer,speechTimer,idleTimer;
let speaker='',pendingExit=false;
const tricks=['','蹦蹦耳','比个赞','船长敬礼','招财爪','抱抱爪','摇摆舞'];
function say(g,mood){
 const el=$('saying'),line=guestLine(s,g,mood);
 const stamp=[s.day,g.id,g.pet,mood,line].join('|');
 if(stamp===speaker)return;
 speaker=stamp;$('poster').dataset.pet=g.pet;
 el.hidden=false;
 el.dataset.mood=mood;
 el.innerHTML='<b class="tag'+g.pet+'">'+E.names[g.pet]+'</b><span>'+line+'</span>';
 el.getAnimations().forEach(a=>a.cancel());
 el.animate([{opacity:.1,transform:'translateY(4px) scale(.96)'},{opacity:1,transform:'none'}],{duration:165,easing:'ease-out'});
 scene?.speak(g.pet,line.length);
}
function speakOrder(){
 clearTimeout(speechTimer);clearTimeout(idleTimer);
 if(pendingExit)return;
 if(s.phase!=='open'){$('saying').hidden=true;speaker='';return}
 const g=s.queue[s.focus], q=E.quote(s),full=unitList(s.bag).length===q.size;
 let mood=secret(g)||!full?'order':!q.match?'wrong':q.discount?'debt':'ready';
 say(g,mood);
 if(mood==='order'&&g.wait===0&&!secret(g)&&!modal){
   idleTimer=setTimeout(()=>{
     if(s.phase==='open'&&!modal&&!pendingExit&&s.queue[s.focus]===g){
       say(g,'waiting');speechTimer=setTimeout(speakOrder,2100)
     }
   },7300)
 }
}
function emote(kind,mood){
 const g=s.queue[s.focus];if(!g)return;
 clearTimeout(idleTimer);clearTimeout(speechTimer);say(g,mood);scene?.react(g.pet,kind);
 speechTimer=setTimeout(speakOrder,2200)
}
function finishGoodbye(){
 if(!pendingExit)return;
 clearTimeout(goodbyeTimer);pendingExit=false;scene?.clearLeave();
 document.body.classList.remove('goodbye');speakOrder();dockTools()
}
function waveOff(g,ok){
 pendingExit=true;
 clearTimeout(idleTimer);clearTimeout(speechTimer);
 document.body.classList.add('goodbye');scene?.leave(g,ok);say(g,ok?'thanks':'sad');
 goodbyeTimer=setTimeout(()=>{
   finishGoodbye();
   if(!modal&&s.phase==='night')show('summary')
 },1100)
}
function smallOrder(o){
 if(secret(o))return '<strong class="mystery">猜单 · 奖励 +5</strong>';
 return o.want.map((n,i)=>n?'<span class="need">'+A('p'+i,35)+(n>1?'<b>×'+n+'</b>':'')+'</span>':'').join('')
}
function renderCounter(){
 const who=s.queue[s.focus], q=E.quote(s), goods=unitList(s.bag);
 $('tickets').innerHTML=s.queue.map((o,i)=>{
   const impatient=o.wait===0;
   const badge=impatient?'最后机会':o.express&&o.wait===o.initial?'快单+3 · 等'+o.wait:'可等 '+o.wait+' 单';
   return '<button class="ticket '+(i===s.focus?'chosen ':'')+(impatient?'urgent':'')+'" data-act="pick:'+i+'" aria-pressed="'+(i===s.focus)+'" aria-label="'+E.names[o.pet]+'，'+orderText(o)+'，'+badge+'">'+
     '<div class="tickethead">'+face(o.pet,44)+'<strong>'+E.names[o.pet]+'</strong><span class="timer '+(o.express&&o.initial===o.wait?'fast':'')+'">'+badge+'</span></div>'+
     '<div class="orderlist">'+(E.giftOrder(s,o)?'<span class="boxTag">'+present+'</span>':'')+smallOrder(o)+'<em>'+A('coin',19)+o.budget+'</em></div></button>'
 }).join('');
 const guess=secret(who);
 const packed=goods.length===q.size;
 const wrong=!guess&&packed&&!q.match;
 const debt=packed&&q.discount&&(guess||q.match);
 const info=guess?(debt?'超出预算，需让价 · ': '一次猜对不让价 +5 · ')+btn('reveal','看清单','uncover'):(debt?'原价 '+q.price+'，超预算 '+q.discount:wrong?'点袋中商品放回，重新配货':q.match?(q.tip?'收款另得 '+q.tip+' 金币小费':'配齐啦，点收款交给顾客'):who.alt>=0?P[who.from].name+' 可换一份'+P[who.alt].name:who.express&&who.wait===who.initial?'现在原价成交，小费 +3':'点货架装袋 · 点袋中商品放回');
 const contents=Array.from({length:q.size},(_,i)=>i<goods.length?
    '<button class="slot filled" aria-label="放回'+P[goods[i]].name+'" data-act="undo:'+goods[i]+'">'+A('p'+goods[i],42)+'<i>−</i></button>':
    '<span class="slot emptySlot">+</span>').join('');
 $('tray').innerHTML='<div class="customer">'+btn('friend:'+who.pet,face(who.pet,50),'palOrder')+'<div><strong>'+(guess?requestText(who):E.names[who.pet]+' · '+orderText(who))+'</strong><p class="'+(wrong||debt?'red':'')+'">'+info+'</p></div></div>'+
    '<div id="slots" class="'+(wrong?'wrong':!guess&&q.match?'correct':'')+'">'+contents+'</div>'+
    '<div class="tender"><small>袋内 '+q.price+' / 预算 '+who.budget+'</small>'+
    '<span class="decisions">'+wrapButton(who)+(s.gift?btn('treat','送糖 +2','treat'):'')+btn('pass','婉拒','decline')+'</span>'+'</div>';
 $('stock').innerHTML=P.map((p,i)=>{
   const left=s.stock[i]-s.bag[i],missing=!guess&&(who.want[i]>s.bag[i])&&left===0;
   return '<button data-act="add:'+i+'" class="shelf '+(left?'':'out')+'" aria-label="'+p.name+'，剩余 '+left+'，售价 '+s.prices[i]+'"><kbd>'+(i+1)+'</kbd>'+A('p'+i,55)+'<span><b>'+p.name+'</b><small>'+A('coin',16)+s.prices[i]+' <em class="'+(left<=1?'red':'')+'">'+(left?'余 '+left:missing?'补货':'售罄')+'</em></small></span></button>'
 }).join('');
 $('controls').innerHTML=guess?btn(debt?'discount':'checkout',packed?(debt?'猜单让价':'确认猜单'):'猜单 '+goods.length+'/'+q.size,'cashout '+(packed?'ready':'')+(debt?' discount':'')):btn(debt?'discount':'checkout',(debt?'让价收款':q.match?'收款':'核对')+(q.match?' '+(q.price-q.discount+q.tip+(who.packed||0)):' '+goods.length+'/'+q.size),'cashout '+(q.match?'ready':'')+(debt?' discount':''));
}
function orderText(o){
 if(secret(o))return requestText(o);
 return o.want.map((n,i)=>n?P[i].name+(n>1?'×'+n:''):'').filter(Boolean).join(' + ')
}
function receipt(r){
 const el=$('trade');
 el.innerHTML=r.revenue?A('coin',27)+'+'+r.revenue+(r.boxTip?' · 含礼盒奖励 '+r.boxTip:r.puzzleTip?' · 含猜单奖励 5':r.tip?' · 含小费 '+r.tip:''):'已婉拒 '+r.name;
 el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');blip(r.revenue?'sale':'fail');
 if(r.departed.length)msg(r.departed.join('、')+' 等不及离开了')
}
function complete(skip=false,discount=false){
 const guest=s.queue[s.focus];
 const result=skip?E.pass(s):E.checkout(s,discount);
 if(!result.ok){
    blip('fail');layout();speakOrder();
    if(!secret(guest)){scene?.react(guest.pet,'confused');if(E.quote(s).size===unitList(s.bag).length)emote('confused','wrong')}
    msg(result.error);return
 }
 if(modal)dismiss();
 waveOff(guest,!skip);layout();receipt(result)
}
function refreshBag(){
 renderCounter();save();speakOrder();
 const q=E.quote(s);
 if(secret(s.queue[s.focus]))return;
 if(q.match||unitList(s.bag).length===q.size)scene?.react(s.queue[s.focus].pet,q.match&&!q.discount?'joy':'confused')
}
function addItem(i){
 if(!s.stock[i]&&!s.bag[i])return show('buy',i);
 const source=$('stock').querySelector('[data-act="add:'+i+'"]').getBoundingClientRect(),error=E.put(s,i);
 if(error){blip('fail');msg(error);return}
 refreshBag();
 const dest=$('slots').getBoundingClientRect(),token=document.createElement('div');
 token.innerHTML=A('p'+i,46);token.className='flying';document.body.appendChild(token);
 const anim=token.animate([{left:source.x+source.width/2+'px',top:source.y+12+'px',scale:.85},{left:(source.x+dest.x)/2+34+'px',top:dest.y-15+'px',scale:1.2},{left:dest.x+dest.width/2+'px',top:dest.y+17+'px',scale:.7,opacity:.2}],{duration:270,easing:'ease-out'});
 anim.onfinish=()=>token.remove()
}
// One shop day, six persistent friendships and three skill challenges.
const challenges=[
 null,
 ['三色果茶','调饮','店长，能给我做一杯像晚霞一样的果茶吗？','留了第一口给你，草莓味的！',drinkGame],
 ['野餐面包篮','烘焙','要去草地铺野餐布啦，帮我烤一盘金黄的菠萝包吧。','面包香顺着风，飘到了隔壁岛。',bakeGame],
 ['小船长出航','送货','今天雾大，帮我排好三站送货的顺序，再回港吧！','一件都没落下！下次带你坐我的船。',routeGame],
 ['清晨第一炉','烘焙','想让早班船的客人吃上热面包。你来盯着火候，我来装袋！','酥皮咔嚓响，早起也值得啦。',bakeGame],
 ['林间茶会','调饮','山顶的朋友们在等我，给我们调一杯分层的水果茶吧。','好漂亮，我要先拍张照片。',drinkGame],
 ['极光邮线','送货','赶在极光出现前把明信片送完，记得绕开雷云哦！','给你的那张，已经放进店门口的信箱了。',routeGame]
];
const tier=['悠闲','熟练','高手'];
const starRow=n=>'<span class="starRow">'+'★'.repeat(n)+'<span>'+'★'.repeat(3-n)+'</span></span>';
const starTotal=()=>s.stars.reduce((a,b)=>a+b,0);
const activeDay=()=>s.phase==='prep'||s.phase==='open';
let pet=1,level=0,cleanup,finishedJob;
function clearGame(){if(cleanup){cleanup();cleanup=null}}
function entry(){
 const person=s.phase==='open'?s.queue[s.focus].pet:(s.day-1)%6+1;
 $('greet').innerHTML='<span class="ami">'+face(1,45)+face(5,45)+face(6,45)+'</span> 岛友见面会';
 $('quests').innerHTML=face(person,56)+'<span><b>岛友委托</b><small>'+(activeDay()&&s.reward<18?'奖金 '+s.reward+' / 18':'收集 '+starTotal()+' / 18 ★')+'</small></span><i>›</i>';
}
function openFriend(id){
 pet=id;level=Math.min(2,Math.max(Math.floor((s.day-1)/3),s.stars[pet-1]===3?1:0));
 show('friend')
}
let fromShop=false;
function meet(direct=false){
 fromShop=direct;
 dismiss();modal='meet';$('hud').hidden=true;document.body.classList.add('viewing');$('meet').hidden=false;
 showDoll(pet);
 $('meet').tabIndex=-1;$('meet').focus({preventScroll:true})
}
function showDoll(id){
 if(pet!==id)level=Math.min(2,Math.floor((s.day-1)/3));
 pet=id;
 const lineup=E.names.slice(1).map((name,j)=>
   '<button class="palSwitch p'+j+'" aria-label="'+name+'" data-act="doll:'+(j+1)+'" aria-pressed="'+(pet===j+1)+'">'+face(j+1,52)+'</button>').join('');
 $('meet').innerHTML='<div class="meetTop">'+btn('backFriend',fromShop?'‹ 回小店':'‹ 返回','cream')+
    '<span class="cream">'+E.names[pet]+' '+starRow(s.stars[pet-1])+'</span></div>'+
    '<div class="lineup cream">'+lineup+'</div>'+
    (scene?btn('lens','看全身','cream portraitLens'):'')+
    '<div class="meetBottom"><p>拖动转身，或点我一下试试</p><div>'+
       btn('pose:special',tricks[pet],'cream signature')+btn('pose:wave','挥挥手','cream')+btn('pose:shy','歪歪头','cream')+btn('pose:spin','转个圈','cream')+
    '</div></div>';
 $('poster').dataset.pet=pet;
 scene?.preview(pet);scene?.react(pet,'special');
 if(!scene||document.body.classList.contains('flat'))$('meet').querySelector('.meetBottom').innerHTML='<p>当前设备显示静态造型，点上方头像换岛友</p>'
}
function drawQuest(which){
 if(which==='quests'){
   const cards=challenges.slice(1).map(([title,task],i)=>{
      const busy=s.phase==='open'&&s.queue.some(o=>o.pet===i+1);
      return btn('friend:'+(i+1),face(i+1,97)+'<strong>'+E.names[i+1]+'</strong><small>'+task+(s.helped[i]?' · 已帮忙':busy?' · 在排队':'')+'</small>'+starRow(s.stars[i]),'palCard p'+i)
   }).join('');
   frame('岛友委托','bell',
     '<div class="questBar"><b>本周收集 '+starTotal()+' / 18 ★</b><span>今日奖金 '+money(s.reward)+' / 18</span></div>'+
     '<div class="palGrid">'+cards+'</div>'+
     '<p class="palNote">'+(activeDay()?'选一位岛友帮忙，今天他来店里会多等一单。每天按最高奖金补差额，拿到三星可解锁星星胸针。':'小店已打烊，可以查看本周的岛友记录。')+'</p>',
     (s.phase==='open'?btn('festival','★ 今日挑战与帮助','link'):'')+btn('close',s.phase==='open'?'继续配货':'回到小店','solid'));
   return
 }
 const [title,task,line,thanks,play]=challenges[pet],i=pet-1,name=E.names[pet];
 if(which==='friend'){
   const canSee=scene&&!document.body.classList.contains('flat');
   const explanation={调饮:'按住倒果汁，在目标线附近松手，调好三层。',烘焙:'点火后盯住六个面包，指针进绿区时逐个点出炉。',送货:'上下左右连接三座小岛，再到红旗。避开雷云，不能走回头路。'};
   frame(name+'的委托','bell',
    '<div class="palIntro p'+i+'">'+(canSee?btn('meet',face(pet,138)+'<small>看 3D 动作 ›</small>','portraitLook'):face(pet,138))+
    '<div><strong>'+title+'</strong><p>'+line+'</p>'+starRow(s.stars[i])+'</div></div>'+
    '<div class="questBar"><b>光顾 '+s.friend[i]+' 次</b><span>'+(s.helped[i]?'今天已多等一单':activeDay()?'完成后今天多等一单':'今日已打烊')+'</span></div>'+
    (activeDay()?'<div class="tier">'+tier.map((v,j)=>btn('tier:'+j,v,j===level?'picked':'')).join('')+'</div>'+
    '<p class="palNote">'+explanation[task]+'<br>'+benefit[E.skillOf(pet)]+'</p><div class="prizeLine">每星 '+(4+level)+' 金币 · 本次最多再赚 '+Math.max(0,(4+level)*3-s.reward)+' 金币</div>':''),
    btn('quests','‹ 岛友册','link')+btn(activeDay()?'playJob':'close',activeDay()?'开始'+task:'回到小店','solid'));
 }else if(which==='playJob'){
    frame(name+' · '+title,pet,'<div id="mini"></div>');
    const seed=s.day-1+(pet>=4?1:0);
    cleanup=play($('mini'),{level,seed,fx:blip,done(stars){
      if(modal!=='playJob')return;
      const first=!s.helped[i],unlock=stars===3&&s.stars[i]<3;
      const {paid,extra}=E.reward(s,pet,stars,level);
      finishedJob={paid,extra,first,unlock,stars};
      blip('bell');show('prize');layout()
    }})
 }else if(which==='prize'){
    const {paid,extra,first,unlock,stars}=finishedJob;
    frame('委托完成',pet,
      '<div class="palResult">'+face(pet,130)+starRow(stars)+'<h2>'+(paid?'奖金 +'+paid+' 金币':'挑战成功')+'</h2>'+
      '<p>'+thanks+'</p></div>'+infoLine('今天已领奖金',money(s.reward)+' / 18')+
      (first?infoLine(name+(extra?'这单':'今天来店里'),'耐心 +1','green'):'')+
      (E.skillReady(s,E.skillOf(pet))?infoLine(E.skills[E.skillOf(pet)],'营业时点 ★ 启用','green'):'')+
      (unlock?infoLine('已解锁','★ 星星胸针','green'):'')+
      '<p class="palNote">同一天只按最高奖金补差额，挑战期间不消耗耐心。</p>',
      btn('playJob','再来一次','link')+(s.phase==='open'?btn('festival','★ 使用帮助','link'):btn('quests','岛友册','link'))+btn('close',s.phase==='open'?'继续配货':'回小店','solid'))
 }
}

// The lantern board appears before opening and doubles as the shift dashboard.
const benefit=['给当前顾客加配果茶，预算增加 3 金币。','下一次补货的前 4 件免加急费。','下笔成交时，其他顾客的耐心和快单奖励不变。'];
const medal=()=>s.history.filter(r=>r.lantern).length;
function lights(){
 return '<div class="lights" aria-label="已点亮 '+medal()+' 盏星灯">'+Array.from({length:7},(_,i)=>{
   const r=s.history[i],cl=r?(r.lantern?'lit':'dim'):s.day===i+1?'up':'';
   return '<i class="'+cl+'">'+(r?.lantern?'★':i+1)+'</i>'
 }).join('')+'</div>'
}
const present='<svg width="24" height="24" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 14C-2 11 13-5 20 14Q30 -3 33 7Q35 12 20 14Z" fill="#ffc84b" stroke="#a84327" stroke-width="2"/><rect x="5" y="16" width="30" height="21" rx="4" fill="#f97761" stroke="#b5402e" stroke-width="2"/><rect x="2" y="13" width="36" height="9" rx="3" fill="#ff9987" stroke="#b5402e" stroke-width="2"/><path d="M17 13H23V37H17Z" fill="#fff0a2"/></svg>';
function planDesc(c){
 const times=['detect','speed','chain'].includes(c.id)?'目标 '+c.target+' 单。':'';
 return c.desc+times
}
const rewardLabel=c=>c.coins?'金币 +'+c.coins:'口碑 +'+c.rep;
const planLabel=c=>c.broken?'已错过':c.won?'已达标':c.got+'/'+c.target;
function planChoices(){
 return E.offers(s).map((c,i)=>btn('choose:'+c.id,
   '<span class="wishIcon">'+(c.id==='wrap'||c.id==='artisan'?present:face(({speed:3,detect:4,welcome:1,stock:5,chain:6})[c.id],56))+'</span>'+
   '<span><strong>'+c.title+'</strong><em>'+rewardLabel(c)+'</em><small>'+planDesc(c)+'</small></span><b>›</b>','wish '+(i?'sea':'sunny'))).join('')
}
function shiftPanel(){
 const c=E.progress(s),on=s.phase==='open';
 const bar=c?'<div class="missionHead"><strong>'+c.title+'</strong><b>'+planLabel(c)+'</b></div><div class="meter"><i style="width:'+(c.got/c.target*100)+'%"></i></div><p class="missionNote">'+planDesc(c)+(c.broken?' 今天已错过，仍可照常经营。':' 打烊达标可领'+rewardLabel(c)+'。')+'</p>':'';
 if(on){
   const tools=E.skills.map((skill,i)=>{
      const ready=E.skillReady(s,i),status=s.used[i]?(i===1&&s.coupon||i===2&&s.freeze?'已开启':'已用'):'';
      const active=i===0?'给'+E.names[s.queue[s.focus].pet]:'启用';
      return '<div class="toolrow"><span><b>'+skill+'</b><small>'+benefit[i]+'</small></span>'+
         (status?'<em>'+status+'</em>':ready?btn('use:'+i,active,'smallbtn'):btn('friend:'+[1,2,3][i],['去调饮','去烘焙','去送货'][i],'link'))+'</div>'
   }).join('');
   frame('星灯节 · 第 '+s.day+' 天','trophy',lights()+bar+'<h3 class="skillTitle">岛友帮忙 · 各限一次</h3>'+tools+
     '<p class="missionNote">任选同类委托，拿到一星即可解锁对应帮助，当天有效。礼盒小费只在该单成交时入账。</p>',btn('close','继续配货','solid wide'));
 }else{
   frame('星灯节 · 第 '+s.day+' 天','trophy',lights()+'<p class="missionIntro">选一块招牌开门，打烊达标点亮一盏星灯</p>'+planChoices()+
     '<p class="missionNote">今天预计有 '+E.info(s).visitors+' 位客人。第 1 位和第 '+(Math.ceil(E.info(s).visitors/2)+1)+' 位带礼盒。点招牌直接开门，挑战失败也能继续经营。</p>',
     btn('close','先回店里准备','link')+btn('buy','去备货','solid'))
 }
}
function giftPanel(){
 const o=s.queue[s.focus],day=s.day;
 frame(E.names[o.pet]+'的点心礼盒',o.pet,(s.plan?.id==='artisan'&&!E.progress(s).broken?hint('巧手匠人挑战中，使用提示就无法点亮今天的灯。'):'')+'<div id="mini"></div>');
 cleanup=giftGame($('mini'),{seed:(s.seed+day*37+o.id*11)>>>0,level:Math.floor((day-1)/3),fx:blip,usedHint:!!o.hint,
   onHint(){if(modal==='gift'&&day===s.day&&E.giftMark(s,o.id,'hint'))save()},
   done(hinted){
      if(modal!=='gift'||s.day!==day||s.queue[s.focus]!==o)return;
      if(hinted)E.giftMark(s,o.id,'hint');
      if(!E.giftMark(s,o.id,'complete'))return;
      dismiss();layout();scene?.react(o.pet,'joy');blip('bell');msg('礼盒装好啦！这单成交时多收 '+o.packed+' 金币')
   }
 })
}
function wrapButton(o){
 if(!E.giftOrder(s,o))return '';
 if(o.packed)return '<span class="giftPay">'+present+' +'+o.packed+'</span>';
 return btn('gift',present+'拼礼盒 +'+(o.hint?3:6),'wrapBtn')
}


let lastFocus;
function dismiss(){
 clearGame();
 if(modal==='meet'){
    document.body.classList.remove('viewing');if(s.phase==='open')$('poster').dataset.pet=s.queue[s.focus].pet;
    $('hud').hidden=false;$('meet').hidden=true;scene?.preview(0)}
 $('mask').hidden=true;modal='';$('panel').innerHTML='';scene?.refresh(s,0,1,false);$('hud').inert=false;
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true})
}
function frame(title,ico,content,footer='',close=true){
 const p=$('panel'),prev=p.querySelector('.body')?.scrollTop||0;
 p.innerHTML='<div class="panelTop">'+(typeof ico==='number'?face(ico,43):A(ico,43))+'<h2 id="heading">'+title+'</h2>'+(close?btn('close',svg('close'),'x'):'')+'</div><div class="body">'+content+'</div>'+(footer?'<div class="panelBottom">'+footer+'</div>':'');
 p.querySelector('.body').scrollTop=prev;
}
const money=n=>'<span class="money">'+A('coin',23)+fmt(n)+'</span>';
const infoLine=(a,b,c='')=>'<div class="line"><span>'+a+'</span><b class="'+c+'">'+b+'</b></div>';
const hint=(v)=>'<p class="hint">'+v+'</p>';
function totalPrice(){return E.cartCost(s,cart)}
function drawItems(focus=-1){
 const buy=modal==='buy',inf=E.info(s),cap=E.cap(s),open=s.phase==='open',sum=totalPrice();
 let intro=buy?(open?s.coupon?'烤箱余温已开启，按本次总件数抵前 4 件加急费。已减 '+E.saving(s,unitList(cart).length)+' 金币。':'补货不消耗耐心，每件加收 '+(s.upgrades[2]?1:2)+' 金币。':'预计 '+inf.visitors+' 位顾客，'+P[inf.hot].name+' 最抢手。'):'畅销品的顾客预算多 1 金币。定价越高，越容易流失顾客。';
 let rows=P.map((p,i)=>{
    let v=buy?cart[i]:edit[i],high=buy?cap-s.stock[i]:p.max,low=buy?0:p.min;
    let label=buy?'库存 '+s.stock[i]+'/'+cap+' · 单价 '+E.cost(s,i):'进价 '+p.cost+' · 建议 '+p.base+' · 毛利 '+(v-p.cost);
    return '<div class="row '+(i===focus?'mark':'')+'">'+A('p'+i,50)+'<div class="rowtxt"><strong>'+p.name+(i===inf.hot?'<small>热销</small>':'')+'</strong><p>'+label+'</p></div><div class="step">'+btn('less:'+i,'−','adjust',v<=low)+'<b>'+(buy&&v>0?'+':'')+v+'</b>'+btn('more:'+i,'+','adjust',v>=high||(buy&&E.cartCost(s,cart.map((n,j)=>n+(i===j?1:0)))>s.cash))+'</div></div>'
 }).join('');
 frame(buy?(open?'紧急补货':'码头进货'):'调整售价',modal,hint(intro)+rows+
   '<div class="strip"><span>'+(buy?'可用 '+money(s.cash):'每件售价 · 金币')+'</span>'+(buy&&!open?btn('fill','按预估备货','link'):'')+btn('default',buy?'清空':'恢复建议价','link')+'</div>',
   buy?'<span class="bill">合计 '+money(sum)+'</span>'+btn('pay','确认进货','solid',!sum):btn('prices','保存定价','solid wide'));
}
function show(which,focus=-1){
 clearGame();
 if(!modal)lastFocus=document.activeElement;
 $('toast').classList.remove('on');
 modal=which;scene?.refresh(s,0,1,true);$('hud').inert=true;$('mask').hidden=false;
 const inf=E.info(s),p=$('panel'),open=s.phase==='open';
 p.innerHTML='';
 if(which==='festival')shiftPanel();
 else if(which==='gift')giftPanel();
 else if(which==='forgetBox'){
   const o=s.queue[s.focus];
   frame('别忘了拼礼盒',o.pet,hint('现在收款，今天的星灯就点不亮了。先给'+E.names[o.pet]+'拼礼盒，袋里的商品会替你留好。'+(s.plan.id==='artisan'?'今天要靠自己拼，不能用提示哦。':'')),btn('noBox','直接收款','link')+btn('gift','去拼礼盒','solid'))
 }
 else if(['quests','friend','playJob','prize'].includes(which))drawQuest(which);
 else if(which==='buy'||which==='price'){
   cart=[0,0,0,0];edit=s.prices.slice();drawItems(focus)
 }else if(which==='pass'){
   const guest=s.queue[s.focus];
   frame('婉拒这位顾客？','bag',hint(E.names[guest.pet]+' 会离开，连单清零，其他顾客少等一单。袋里的商品会全部放回。'),btn('reject','确认婉拒','link')+btn('close','继续配货','solid'))
 }else if(which==='upgrade'){
   let list=E.upgrades.map((u,i)=>'<div class="row up">'+A(['p0','bell','buy'][i],50)+'<div class="rowtxt"><strong>'+u.name+'</strong><p>'+u.desc+'</p></div>'+btn('build:'+i,s.upgrades[i]?'已拥有':money(u.cost),'smallbtn',s.upgrades[i]||u.cost>s.cash)+'</div>').join('');
   frame('升级小店','upgrade',hint('一次升级，本局永久生效。点击金额购买。')+list, '<span class="bill">余额 '+money(s.cash)+'</span>'+btn('close','完成','solid'))
 }else if(which==='book'){
   let list=s.history.map(r=>'<div class="ledger"><span>'+r.day+'</span><span>'+r.revenue+'</span><span>'+r.fees+'</span><b class="'+(r.profit>=0?'green':'red')+'">'+sig(r.profit)+'</b><span>'+r.cash+'</span></div>').join('');
   let day=open?'今日已售 '+s.sold+' 件，营收 '+s.revenue+'，流失 '+s.lost+' 人。':'当日打烊后记账。每晚付租金 '+E.fee+' 金币。';
   frame('小店账本','book',hint(day)+'<div class="ledger head"><span>天数</span><span>营收</span><span>费用</span><span>利润</span><span>现金</span></div>'+ (list||'<p class="empty">还没有打烊记录</p>')+infoLine('累计净利润',sig(s.history.reduce((a,r)=>a+r.profit,0)))+'<p class="note">营收含委托和星灯奖金。净利润 = 营收 − 已售成本 − 费用 − 损耗。费用含租金、加急和升级。库存进货已扣现金。</p>',btn('goal','七日目标','solid wide'))
 }else if(which==='goal'){
   frame('七日挑战','trophy',hint('在云海经营一家小店，第 7 天打烊时同时达标。')+
    [['手头现金',s.cash,600],['小店口碑',s.rep,75]].map(([n,v,t])=>infoLine(n,v+' / '+t,v>=t?'green':'')+'<div class="meter"><i style="width:'+Math.max(0,Math.min(100,100*v/t))+'%"></i></div>').join('')+
    '<p class="note">冲击三星需要 800 金币和 90 口碑。现金不足以支付当日租金，小店会提前停业。</p>',btn('close','知道了','solid wide'))
 }else if(which==='forecast'){
   frame('第 '+s.day+' 天 · '+inf.event,'cat',hint(inf.tip)+infoLine('今日天气',inf.weather)+infoLine('预计客流',inf.visitors+' 位')+
    P.map((p,i)=>'<div class="row forecast">'+A('p'+i,37)+'<b>'+p.name+'</b><div class="meter"><i style="width:'+inf.demand[i]*41+'%"></i></div><b>×'+inf.demand[i].toFixed(1)+'</b></div>').join('')+
    '<p class="note">倍率表示相对需求。每单 2 至 4 件商品，优先留意快单和最后机会。</p>',btn(s.phase==='open'||s.phase==='prep'?'buy':'close',open?'紧急补货':s.phase==='prep'?'去进货':'知道了','solid wide'))
 }else if(which==='help'){
   frame('店长手册','cat',hint('每天选一个挑战开门，达标后在屋檐点亮一盏灯。营业时点 ★ 查看目标或使用岛友帮助。礼盒订单可选择额外拼装，成交多收 6 金币，用提示减至 3 金币。')+hint(E.goal+'。点「岛友委托」或配货袋旁的头像，可以调饮、烘焙、送货。遇到猜单，第一次配对且不让价就多赚 5 金币，点「看清单」可跳过。')+E.rules.slice(0,4).map((r,i)=>'<div class="rule"><b>'+(i+1)+'</b><p>'+r+'</p></div>').join('')+
     '<p class="note">'+(scene?'开门前点小动物查看委托，拖动小岛旋转。营业时点面前的小动物看招牌动作，点旁边的顾客换人。':'当前使用静态场景，经营功能正常。')+(saveWarn?'浏览器存档不可用。':'进度自动保存在当前浏览器。')+'</p>',
     btn('reset','重新开始','link')+btn('goal','七日目标','solid'))
 }else if(which==='reset'){
   frame('重新开始？','cat',hint('这会清除本局进度，以新的客流和天气开启七天。'),btn('close','保留进度','link')+btn('new','重新开始','solid'))
 }else if(which==='nothing'){
   frame('库存空了','buy',hint('没有货也可以开门，但顾客会空手而归。营业中补货会加收费用。'),btn('force','仍然开店','link')+btn('buy','去进货','solid'))
 }else if(which==='summary'){
   if(s.phase==='end'){
     let end=E.ending(s);
     frame('七日结局','trophy','<div class="ending">'+A(end.stars>1?'trophy':'cat',87)+'<div class="stars">'+'★'.repeat(end.stars)+'<span>'+'★'.repeat(3-end.stars)+'</span></div><h2>'+end.title+'</h2><p>'+end.desc+'</p></div>'+lights()+infoLine('星灯节',medal()===7?'七灯齐明':medal()+' / 7 盏')+infoLine('本周岛友星星',starTotal()+' / 18')+infoLine('最终现金',money(s.cash))+infoLine('最终口碑',s.rep+' / 100')+infoLine('累计售出',s.history.reduce((a,r)=>a+r.sold,0)+' 件'),btn('book','账本','link')+btn('new','再玩一局','solid'))
   }else{
     let r=s.history.at(-1);
     let hintText='最长连单 '+r.best+' 次 · 小费 '+r.tips+(r.boxTips?'（含礼盒 '+r.boxTips+'）':'')+' · 让价 '+r.discount+'。'+(r.lost?' 等不及离开 '+r.expired+' 位，婉拒 '+r.refused+' 位。':' 今天无人流失！');
     frame('第 '+s.day+' 天打烊','book',
       '<div class="summary"><span>售出 <b>'+r.sold+'</b> 件</span><span>流失 <b>'+r.lost+'</b> 位</span><span>口碑 <b>'+sig(r.repDelta)+'</b></span></div>'+
       (r.result?'<div class="nightFest">'+lights()+infoLine(r.result.title,r.lantern?'已点亮 · '+rewardLabel(r.result):'未点亮',r.lantern?'green':'')+'</div>':'')+
       infoLine('销售收入（含小费）',sig(r.revenue-r.reward-r.prize),'green')+(r.reward?infoLine('岛友委托',sig(r.reward),'green'):'')+infoLine('售出商品成本','−'+r.cost)+infoLine('租金 '+E.fee+' · 加急 '+r.rush+' · 升级 '+r.upgradeCost,'−'+r.fees)+infoLine('过夜损耗','−'+r.loss)+
       '<div class="total">'+infoLine('今日净利润',sig(r.profit),r.profit>=0?'green':'red')+'</div>'+hint(hintText)+(E.finished(s)?'':'<p class="note">七日目标　现金 600 · 口碑 75</p>'),
       '<span class="bill">余额 '+money(s.cash)+'</span>'+btn('next',E.finished(s)?'查看结局':'迎接第 '+(s.day+1)+' 天','solid'))
   }
 }
 p.tabIndex=-1;p.focus({preventScroll:true})
}

function handle(key){
 if(pendingExit)finishGoodbye();
 let [a,v]=key.split(':'),i=Number(v),prep=s.phase==='prep',on=s.phase==='open',err='';
 if(a==='music'){mute=!mute;sound();layout();msg(mute?'音效已关闭':'音效已开启');return}
 sound();blip('tap');
 if(a==='close'&&modal==='prize'){dismiss();scene?.react(pet,'joy');return}
 if(a==='close'){const leaving=modal;dismiss();if(leaving==='gift')layout();return}
 if(a==='quests')return show('quests');
 if(a==='friend')return openFriend(i);
 if(a==='tier'){level=i;return show('friend')}
 if(a==='playJob'&&activeDay())return show('playJob');
 if(a==='greet'){pet=1;return meet(true)}
 if(a==='doll'&&modal==='meet')return showDoll(i);
 if(a==='meet'&&scene)return meet();
 if(a==='backFriend'){dismiss();if(!fromShop)return show('friend');return}
 if(a==='lens'&&scene&&modal==='meet'){
   $('meet').querySelector('.portraitLens').textContent=scene.changeLens()?'看全身':'看特写';return
 }
 if(a==='pose'){scene?.react(pet,v);return}
 if(on){
   if(a==='pick'){
      if(i===s.focus){emote('special','special');return}
      const packed=s.bag.some(Boolean);E.select(s,i);layout();scene?.react(s.queue[i].pet,'wave');
      if(packed)msg('已换单，原袋商品已放回');return
   }
   if(a==='add')return addItem(i);
   if(a==='reveal'){E.reveal(s);layout();msg('清单已揭晓，这单不再有猜单奖励');return}
   if(a==='undo'){E.undo(s,i);refreshBag();return}
   if(a==='noBox'&&modal==='forgetBox')return complete(false,!!E.quote(s).discount);
   if(a==='checkout'||a==='discount'){
      const o=s.queue[s.focus],q=E.quote(s);
      if(E.giftOrder(s,o)&&!o.packed&&['wrap','artisan'].includes(s.plan?.id)&&!E.progress(s).broken&&q.match&&(!q.discount||a==='discount'))return show('forgetBox');
      return complete(false,a==='discount')
   }
   if(a==='treat'){
      const error=E.treat(s);
      if(!error){layout();emote('joy','candy');blip('bell')}
      return
   }
   if(a==='pass')return show('pass');
   if(a==='reject')return complete(true)
 }
 if(a==='fill'){
    const inf=E.info(s),sum=inf.demand.reduce((a,b)=>a+b,0);
    cart=inf.demand.map((v,i)=>Math.max(0,Math.min(E.cap(s),Math.round(inf.visitors*v*(s.day<5?2.30:2.66)/sum))-s.stock[i]));
    while(totalPrice()>s.cash){let j=cart.indexOf(Math.max(...cart));if(!cart[j])break;cart[j]--}
    drawItems();return msg(cart.some(n=>n)?'已按客流估算，可再调整':'无需加购或余额不足')
 }
 if(E.finished(s)&&['buy','price','upgrade'].includes(a))return show('summary');
 if(a==='product'){if(!on&&!prep)return show('book');return show('buy',i)}
 if((a==='upgrade'||a==='price')&&!prep)return msg('明天开门前可以'+(a==='price'?'调价':'升级'));
 if(a==='buy'&&!prep&&!on)return msg('明天开门前再来进货吧');
 if(['help','reset','book','buy','price','upgrade','goal','summary','forecast'].includes(a))return show(a);
 if(a==='more'||a==='less'){
   const d=modal==='buy'?cart:edit;d[i]+=a==='more'?1:-1;return drawItems()
 }
 if(a==='default'){if(modal==='buy')cart.fill(0);else edit=P.map(p=>p.base);return drawItems()}
 if(a==='pay'){
   let n=cart.reduce((a,b)=>a+b,0);err=E.buy(s,cart);
   if(!err){dismiss();msg('已补充 '+n+' 件商品');blip('sale')}
 }
 if(a==='prices'){
    edit.forEach((v,i)=>{err=err||E.price(s,i,v)});
    if(!err){dismiss();msg('新售价已生效')}
 }
 if(a==='build'){err=E.upgrade(s,i);if(!err){blip('bell');msg(E.upgrades[i].name+' 已安装');show('upgrade')}}
 if(a==='gift'&&on&&(!modal||modal==='forgetBox')&&E.giftOrder(s,s.queue[s.focus])&&!s.queue[s.focus].packed)return show('gift');
 if(a==='festival'&&activeDay())return show('festival');
 if(a==='use'&&modal==='festival'){
    if(!E.useSkill(s,i))return msg('只剩最后一位顾客了，今天不用再暂停队伍啦');
    dismiss();layout();msg(E.skills[i]+'已启用');if(i===1)show('buy');return
 }
 if(a==='choose'&&prep&&modal==='festival'){
    err=E.open(s,v);if(err)return msg(err);
    dismiss();blip('bell');layout();return
 }
 if(a==='start'||a==='force'){
    if(a==='start'&&s.stock.every(n=>!n))return show('nothing');
    return show('festival')
 }
 if(a==='next'){
    dismiss();err=E.next(s);scene?.reset();
    if(s.phase==='end')show('summary')
 }
 if(a==='new'){dismiss();s=E.newGame();scene?.reset();msg('新的一周开始啦！')}
 if(err)msg(err);
 layout()
}
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-act]');
 if(el&&!el.disabled)handle(el.dataset.act);else if(e.target===$('mask'))handle('close')
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&modal){handle(modal==='meet'?'backFriend':'close');return}
 if(modal==='meet'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){
    e.preventDefault();return showDoll((pet+(e.key==='ArrowRight'?0:4))%6+1)
 }
 if(modal||s.phase!=='open'||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
 if(/^[1-4]$/.test(e.key)){e.preventDefault();handle('add:'+(Number(e.key)-1))}
 if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();handle('checkout')}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();handle('pick:'+((s.focus+(e.key==='ArrowRight'?1:-1)+s.queue.length)%s.queue.length))}
});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&audioCtx)sound()
});
// Let docked controls follow the actual bag height as clues wrap onto two lines.
const counter=document.querySelector('#hud footer');
function dockTools(){
 const narrow=matchMedia('(max-aspect-ratio:108/100)').matches;
 const greet=$('greet');
 if(narrow&&greet.parentElement===$('top'))document.querySelector('.homePals').append(greet);
 if(!narrow&&greet.parentElement!==$('top'))$('today').after(greet);
 if(s.phase!=='open'||$('hud').hidden)return;
 const bounds=id=>$(id).getBoundingClientRect(),tray=counter.getBoundingClientRect();
 const hud=$('hud').style,stacked=narrow;
 hud.setProperty('--above-bag',Math.ceil(innerHeight-tray.top+15)+'px');
 const tickets=bounds('tickets'),nav=bounds('nav');
 const left=stacked?4:tickets.right+10,right=stacked?innerWidth-4:nav.left-12;
 const x=Math.round((left+right)/2);
 const top=stacked?tickets.bottom+16:bounds('top').bottom+13;
 const bottom=stacked?nav.top-6:tray.top-13;
 const span=right-left;
 const short=bottom-top<222;
 const bubble=short?36:stacked?48:57;
 const tiny=narrow&&innerHeight<=640;
 const space=Math.max(45,bottom-top-(tiny?0:bubble));
 const unit=Math.min(span/3.09,space/1.965);
 const foot=bottom-Math.max(3,(space-1.95*unit)*.42);
 const tail=foot-unit*1.91;
 document.body.style.setProperty('--cast-center',x+'px');
 document.body.style.setProperty('--cast-base',foot+'px');
 document.body.style.setProperty('--cast-width',Math.round(2.52*unit)+'px');
 hud.setProperty('--cx',x+'px');
 hud.setProperty('--bubbleBottom',(innerHeight-tail+4)+'px');
 hud.setProperty('--sayMax',Math.max(220,span-6)+'px');
 hud.setProperty('--ground',foot+'px');
 hud.setProperty('--unit',unit+'px');
 scene?.frameCounter({x,foot,unit,side:span/(2*unit)-.534})
}
if(window.ResizeObserver){
  const measures=new ResizeObserver(dockTools);
  for(const el of [counter,$('tickets'),$('nav'),$('top')])measures.observe(el);
}
window.addEventListener('resize',dockTools);
$('sky').innerHTML=skySVG();
$('rain').innerHTML=Array.from({length:66},(_,i)=>'<i style="left:'+((i*31.573)%122)+'%;animation-delay:-'+(i*.714%1.25)+'s;opacity:'+(i%3*.18+.2)+'"></i>').join('');
function fallback(){document.body.classList.add('flat');scene=null}
try{if(!window.pc||!window.WebGL2RenderingContext)fallback();else scene=createIsland($('stage'))}
catch(e){console.warn('3D 场景不可用',e.message);fallback()}
$('stage').addEventListener('webglcontextlost',()=>{document.body.classList.add('flat')});
$('stage').addEventListener('webglcontextrestored',()=>{if(scene)document.body.classList.remove('flat')});
layout();if(s.phase==='night'||s.phase==='end')show('summary');

$('stage').addEventListener('friend',e=>{if(!modal&&s.phase==='prep')handle('friend:'+e.detail)});
$('stage').addEventListener('pickguest',e=>{if(!modal&&s.phase==='open')handle('pick:'+e.detail)});
requestAnimationFrame(()=>requestAnimationFrame(()=>{$('boot').style.opacity=0}));
})();
