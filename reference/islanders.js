// Jointed toy models in local space. +Z faces the camera. Pivot points sit at
// the base of an ear, top of an arm, centre of an eye or the neck.
globalThis.makeIslander=function(model,ent,root,id){
 const doll=ent('玩偶',root);
 const [fur,paw,coat,trim]=[
  ['#fff0d0','#fff5df','#0ca992','#057a77'],['#fff6ed','#fffaf3','#bf88ee','#a868d6'],
  ['#bc7647','#a76136','#ffb833','#e18b1d'],['#ffdf58','#ff922e','#69b9fc','#2b6cca'],
  ['#ff9c42','#fff0d4','#5697df','#346cbd'],['#fff8e9','#393148','#86c798','#388e70'],
  ['#313758','#ff9c24','#333c63','#25284c']
 ][id];
 const {sin,cos,PI,max,min,abs,atan2,hypot}=Math,S=[-1,1],white='#fffbf4',cream='#ffeaca',pop='#fa7161',choc='#422129',pink='#ff98a0',gold='#ffb924',navy='#23447d';
 const cat=id===0||id===4,duck=id===3,bird=duck||id===6;
 let g;
 function part(name,parent,x,y,z,draw){
   g=new Geo();draw();let e=model(g,name,parent,false);e.setLocalPosition(x,y,z);return e
 }
 const ball=(...p)=>g.ball(...p),B=(...p)=>g.box(...p),R=(...p)=>g.rod(...p),C=(...p)=>g.cone(...p);
 function arc(pts,r,color){
   for(let i=1;i<pts.length;i++)R(...pts[i-1],...pts[i],r,color,7);
   for(let p of pts)ball(...p,r,r,r,color,7)
 }
 function oval(x,y,z,rx,ry,rz,col,ang=0,n=14){g.group(x,y,z,0,()=>ball(0,0,0,rx,ry,rz,col,n),0,ang)}
 function bow(x,y,z,r,cl,angle=0){
    g.group(x,y,z,0,()=>{
      for(let j of S){oval(.66*j,0,0,.58,.63,.36,cl,.21*j);oval(j*.76,.025,.26,.34,.17,.12,'#da4847',j*.14,9)}
      ball(0,0,.26,.399,.4,.33,'#ff806f')
    },0,angle,r)
 }
 function flower(x,y,z,f){
   for(let i=0;i<7;i++)oval(x+sin(i*.898)*.049*f,y+cos(i*.898)*.049*f,z,.023*f,.041*f,.021*f,white,-i*.898,9);
   ball(x,y,z+.024,.039*f,.039*f,.023*f,gold)
 }
 function scarf(tint,dark){
   ball(0,.615,.015,.332,.095,.282,dark,24);
   ball(0,.662,.036,.337,.09,.279,tint,24);
   for(let j=0;j<31;j++)oval(.315*sin(j*PI*2/31),.63,.036+.259*cos(j*PI*2/31),.034,.075,.037,tint,.19,9);
   oval(.128,.474,.27,.068,.171,.05,dark,.12);
   oval(.059,.473,.303,.072,.16,.047,tint,-.15);
   for(let row=0;row<3;row++)oval(.05+row*.004,.376+row*.033,.343,.055,.009,.01,row===1?white:cream,-.13,12);
   for(let j=-1;j<=1;j++)R(.025+j*.035,.357,.313,.022+j*.034,.286,.314,.012,tint)
 }
 part('衣装',doll,0,0,0,()=>{
   ball(0,.415,0,.306,.301,.252,coat,20);
   ball(0,.664,0,.185,.131,.171,fur,16);
   ball(0,.205,0,.218,.096,.167,trim,16);
   if(id===1){
    C(0,.374,0,.341,.211,.272,coat,24);ball(0,.266,0,.344,.064,.338,'#d198fb',20);
    for(let j=0;j<17;j++)ball(.32*sin(j*PI*2/17),.247,.32*cos(j*PI*2/17),.064,.036,.06,'#d398fa',9);
    for(let j=-3;j<=3;j++)ball(j*.066,.554+j*j*.005,.223-j*j*.011,.06,.06,.05,white,10);
    flower(0,.407,.277,.88)
   }else if(id===2){
     ball(0,.574,-.082,.335,.193,.267,coat,15);
     B(0,.321,.216,.334,.134,.064,'#ffcb4e',.03);
     for(let j of S){R(.101*j,.556,.211,.089*j,.4,.263,.012,cream);ball(j*.09,.406,.263,.018,.035,.017,white)}
     scarf('#16afab','#087f82');
     // A little honey-coloured satchel with a brass clasp.
     B(0,.406,-.264,.415,.345,.177,'#ad5625',.073);
     B(0,.446,-.339,.408,.173,.078,'#ee9232',.037);
     B(0,.382,-.385,.093,.083,.022,'#ffd562',.01);
     for(let j of S)R(.176*j,.53,-.252,.207*j,.637,-.094,.03,'#b3612b')
   }else if(id===3){
     for(let j of S){
       oval(j*.132,.555,.187,.142,.057,.034,white,j*.43);
       R(j*.082,.50,.225,j*.203,.551,.207,.009,navy,7)
     }
     ball(0,.288,0,.288,.063,.24,navy,20);
     for(let k=0;k<2;k++)ball(0,.384-k*.092,.252,.027,.027,.014,white);
     bow(0,.516,.256,.084,'#f7514d')
   }else if(id===6){
     ball(0,.387,.129,.248,.23,.147,white,20);scarf('#ffc442','#eb8a27')
   }else{
     for(let j of S){
       R(.157*j,.613,.148,.166*j,.383,.219,.043,trim);
       ball(.166*j,.407,.247,.036,.036,.016,gold,12)
     }
     B(0,.32,.23,.289,.131,.054,trim,.026);
     B(0,.368,.263,.286,.013,.015,white,.006);
     if(id===0)flower(0,.316,.26,.45);
     if(id===4||id===5)scarf(id===4?'#ffca35':'#8bd669',id===4?'#e48729':'#4f9f60');
     if(id===4){
       for(let j of S)oval(j*.167,.297,.213,.055,.011,.013,cream,j*.48);
       ball(-.108,.557,.292,.062,.064,.055,'#ffb92b',17);
       ball(-.127,.578,.34,.017,.011,.007,'#fff0a2',9);
       R(-.108,.529,.347,-.108,.504,.327,.007,'#9e541a',6)
     }
     if(id===5)for(let j of S)oval(j*.067,.316,.262,.057,.019,.011,'#a8e665',.4*j)
   }
 });
 const limbs=S.map(j=>{
    const foot=part('鞋子',doll,.142*j,.133,0,()=>{
      ball(0,0,0,.102,.125,.1,paw);ball(0,-.032,.051,.128,.101,bird?.191:.16,paw,14);
      if(!bird){ball(0,-.047,.085,.131,.078,.147,id===1?'#f98095':trim,13);ball(0,-.094,.084,.135,.042,.147,cream,14);B(0,-.01,.21,.106,.018,.013,cream,.007)}
      else for(let toe=-1;toe<=1;toe++)ball(.077*toe,-.075,.177-.023*toe*toe,.051,.05,.084,paw,11)
    });
    const arm=part('手臂',doll,j*.271,.544,0,()=>{
      if(bird){
        ball(0,-.176,.017,.105,.207,.107,fur,14);
        if(duck)for(let i=0;i<3;i++)ball(0,-.317+i*.02,.065-i*.055,.078,.08,.039,fur,10);
        else oval(j*.029,-.225,.062,.078,.146,.053,'#455684',j*.09,14)
      }else{
        ball(0,-.065,0,.122,.145,.115,id===5?paw:coat,14)
      }
    });
    if(bird)return {foot,arm,j};
    const sleeve=part('袖口',doll,0,0,0,()=>{
      ball(0,-.058,0,.107,.12,.107,id===5?paw:coat,14);
      ball(0,-.071,0,.113,.056,.117,id===5?paw:trim,13)
    });
    const hand=part('肉垫',doll,0,0,0,()=>{
      ball(0,0,0,.105,.111,.108,paw,14);
      ball(-.069*j,.039,.071,.042,.047,.045,paw);
      ball(0,.012,.10,.051,.044,.014,pink);
      for(let k=-1;k<=1;k++)ball(k*.046,-.049+.012*k*k,.09,.016,.023,.012,pink,9)
    });
    return {foot,arm,sleeve,hand,j}
 });
 const tail=part('尾巴',doll,0,.324,-.171,()=>{
   if(id===4){
     const pts=[[0,0,0],[.168,.03,-.172],[.36,.084,-.198],[.518,.19,-.202],[.564,.308,-.195],[.547,.418,-.181],[.495,.476,-.173]];
     arc(pts,.075,fur);
     for(let i of [2,4])ball(...pts[i],.079,.048,.079,'#d96121',13);
     oval(.499,.468,-.174,.081,.105,.081,cream,.62,14)
   }
   else if(cat){let pts=[[0,0,0],[.168,.03,-.172],[.295,.061,-.218],[.398,.146,-.198],[.418,.26,-.168]];arc(pts,.069,fur);ball(.414,.284,-.163,.074,.095,.076,cream)}
   else ball(0,0,-.069,.123,.119,.119,id===1?white:fur)
 });
 const head=ent('头',doll);head.setLocalPosition(0,.996,.002);
 part('脸',head,0,0,0,()=>{
    // Flatten the lower muzzle, widen towards the cheekbones and tint the undercut.
    ball(0,0,0,.476,.392,.405,fur,32);
    for(let k=0;k<g.p.length;k+=3){
      let y=g.p[k+1];g.p[k]*=1-y*.18;g.p[k+2]*=1-y*.12;
      if(y<-.06){let c=k/3*4;for(let z=0;z<3;z++)g.c[c+z]*=1-(.06+y)*(-.66)}
    }
    for(let j of S){
      if(id===5)oval(.185*j,.007,.332,.148,.172,.079,'#44394d',j*.43,18);
      if(id===6)oval(.146*j,-.023,.265,.24,.246,.158,white,j*.32,22);
      if(id===4){
         oval(.134*j,-.12,.33,.219,.141,.072,'#fff1ce',j*.1,18);
         for(let l=0;l<2;l++)oval(.395*j,-.04-l*.076,.203,.066,.023,.048,'#d96a22',j*(.31-l*.46),10)
      }
      const chZ=id===6?.388:id===5?.363:id===4?.383:.326;
      g.group(.277*j,-.085,chZ,j*.51,()=>{
       ball(0,0,0,.082,.043,.023,id===2?'#fb7d70':'#ff9899',14);
       for(let k of [-1,0,1])oval(k*.024,.001,.022,.006,.015,.006,'#ffd3b4',-.37,7)
      });
      if(cat)for(let i of [0,1])R(.326*j,-.106-i*.035,.312,.499*j,-.066-i*.09,.328,.006,'#9e4f30',6);
    }
    if(cat){
      for(let i of [-1,0,1])oval(i*.105,.278,.261,.036,.086,.042,id===0?'#eca56b':'#d56122',-i*.29)
    }
    if(id===2)ball(0,-.089,.366,.188,.122,.091,'#ffdfaf',20);
    if(id===5)ball(0,-.10,.379,.174,.117,.069,'#fffbee',20);
    if(!bird){
      const nz=id===2||id===5?.453:.413, noseColor=cat||id===1?'#ba5b50':'#422326';
      ball(0,-.058,nz,id===2?.061:.045,id===2?.04:.031,.026,noseColor,14);
      ball(-.011,-.049,nz+.024,.017,.007,.005,'#febc99',8)
    }
    if(id===1)g.group(-.219,.286,.203,-.37,()=>bow(0,0,.015,.117,'#ff7290',.42),-.53);
    if(id===2||id===1)for(let i=0;i<3;i++)oval((i-1)*.056,.371,.065,.038,.081,.045,id===2?'#99502a':fur,(1-i)*.65-.18,11);
    if(id===0){
      ball(0,.314,0,.309,.147,.3,'#16ac9a',20);ball(0,.306,.223,.286,.032,.177,'#037e74',19);
      ball(0,.458,.009,.046,.027,.049,gold);flower(0,.376,.295,.57)
    }
    if(duck){
      g.group(.124,.392,.003,0,()=>{
       C(0,0,0,.181,.218,.168,white,22);C(0,-.049,0,.198,.20,.057,navy,22);
       ball(0,.077,0,.22,.058,.217,white,18);ball(0,.146,0,.074,.074,.074,'#f53e39',16);
       flower(0,.013,.209,.48)
      },0,-.26)
    }
    if(id===6){
      ball(0,.228,-.042,.426,.252,.389,'#ed4040',24);
      ball(0,.199,-.013,.456,.096,.387,'#fa6654',24);
      for(let i=0;i<38;i++){let t=i*2*PI/38;ball(sin(t)*.422,.202,cos(t)*.362-.013,.043,.083,.039,'#ff715e',8)}
      ball(-.18,.471,-.052,.12,.12,.12,white,16);
      for(let k=0;k<8;k++)ball(-.18+.084*sin(k*PI/4),.471+.083*cos(k*PI/4),-.022,.045,.046,.047,white,9);
      flower(.252,.23,.314,.63)
    }
    if(id===5){R(0,.343,0,0,.497,.025,.021,'#579237');for(let j of S)oval(j*.076,.491,.024,.112,.049,.064,j>0?'#76c64b':'#acdb47',j*.44)}
 });

 const sides=S.map(j=>{
   const ear=bird?null:part('耳朵',head,j*(id===1?.159:.29),id===1?.285:.234,-.025,()=>{
     if(id===1){
       ball(0,.205,0,.122,.314,.091,fur,18);ball(0,.224,.062,.072,.24,.039,'#ffadb0',17);
       
     }else if(cat){
       g.group(0,.102,0,0,()=>{
         C(0,0,0,.162,.038,.291,fur,20);ball(0,.138,0,.044,.055,.046,fur,14);
         C(0,-.007,.061,.111,.014,.194,'#fb9582',16)
       },-.18)
     }else{
       ball(0,.072,0,.16,.168,.115,id===5?paw:fur,18);
       ball(0,.071,.066,.112,.118,.067,id===5?'#643e4c':'#8b492b',17);
       ball(0,.052,.119,.076,.067,.02,id===5?'#ac6d68':'#e3956c',14)
     }
   });
   const eye=part('瞳孔',head,j*.182,.013,id===5?.4:id===6?.409:.365,()=>{
     ball(0,0,0,.102,.116,.047,'#fff3db',18);
     ball(0,.003,.013,.095,.11,.054,'#351b26',20);
     ball(0,-.026,.029,.081,.079,.046,id===6?navy:'#87472c',17);
     ball(0,.013,.051,.078,.083,.04,'#241322',18);
     ball(-.029,.047,.089,.031,.034,.013,'#ffffff',12);
     ball(.034,.017,.09,.014,.015,.009,white,10);
     ball(.029,-.071,.067,.018,.01,.008,'#ffcd6c',10);
     if(id===1)R(j*.069,.063,.02,j*.11,.1,.02,.011,choc)
   });
   eye.setLocalEulerAngles(0,j*(id===6?5:id===5?6:19),0);
   const smileEye=part('笑眼',head,j*.182,.013,id===5?.415:id===6?.428:.375,()=>{
      if(id===5)arc([[-.068,-.032,0],[-.036,.006,.008],[0,.016,.012],[.036,.006,.008],[.068,-.032,0]],.014,'#c69f9d');
      arc([[-.069,-.02,.002],[-.036,.018,.01],[0,.028,.014],[.036,.018,.01],[.069,-.02,.002]],.014,id===5?'#190d19':choc)
   });
   smileEye.setLocalEulerAngles(0,j*(id===5||id===6?4:17),0);
   const brow=part('眉毛',head,0,0,0,()=>{
     const c=id===1?'#b9795f':cat?'#a35b26':id===2?'#823823':id===5?'#34253f':'#a46637';
     ball(0,0,0,.057,.014,.015,c,14)
   });
   return {ear,eye,smileEye,brow,j}
 });
 const mz=id===2||id===5?.452:cat?.406:.399;
 const mouth=bird?null:part('微笑',head,0,-.094,mz,()=>{
   for(let j of S)arc([[0,.02,.008],[0,0,.008],[j*.026,-.023,.008],[j*.055,-.022,.002],[j*.078,-.004,-.006]],.009,choc)
 });
 const pout=bird?null:part('嘟嘴',head,0,-.129,mz,()=>{
    arc([[-.052,-.01,0],[-.027,.006,.006],[0,.012,.008],[.027,.006,.006],[.052,-.01,0]],.01,choc)
 });
 const upper=bird?part('上喙',head,0,-.061,.384,()=>{
    ball(0,0,.064,duck?.14:.111,.046,.11,'#ffa523',20);
    ball(-.034,.027,.139,.022,.007,.016,'#ffda72',11);
    if(duck)for(let j of S)ball(j*.048,.041,.082,.008,.005,.013,'#d56521',9)
 }):null;
 const lower=bird?part('下喙',head,0,-.109,.386,()=>{
    ball(0,0,.058,duck?.128:.102,.033,.105,'#ed8219',18);
    ball(0,.023,.063,duck?.109:.082,.015,.087,'#a94024',16)
 }):null;
 const grin=part('开口',head,0,bird?-.114:-.124,bird?.452:mz,()=>{
    if(bird){
      ball(0,0,.014,duck?.108:.086,.065,.066,'#772e27',18);
      ball(0,-.018,.064,.059,.023,.019,'#fb7865',12)
    }else{
      ball(0,0,.002,.074,.054,.027,choc,18);ball(0,-.021,.023,.048,.023,.012,pop,15)
    }
 });
 const pin=part('三星徽章',doll,-.178,.445,.254,()=>{
    for(let i=0;i<5;i++)oval(.034*sin(i*PI*.4),.034*cos(i*PI*.4),0,.024,.049,.021,'#ffad06',-i*PI*.4,10);
    ball(0,0,.015,.045,.046,.023,'#ffe146');ball(-.013,.018,.039,.011,.011,.007,white)
 });
 // Align a segment modelled down its local Y axis with its two joint positions.
 // Keeping paws independent of the sleeve lets the pads face the player.
 const deg=180/PI,clamp=x=>max(0,min(1,x)),mix=(a,b,f)=>a+(b-a)*f;
 function aim(e,x,y,z,u,v,w,length){
   const dx=u-x,dy=v-y,dz=w-z,r=hypot(dx,dy);
   e.setLocalPosition(x,y,z);
   e.setLocalEulerAngles(-atan2(dz,r)*deg,0,atan2(dx,-dy)*deg);
   e.setLocalScale(1,max(.53,hypot(r,dz)/length),1)
 }
 function ease(x){x=clamp(x);return x*x*(3-2*x)}
 function animate(t,{active=false,gazeX=0,gazeY=0,urgent=false,kind='',time=10,close=false,star=false,service=false,talk=0,walk=0}={}){
   const a=t*3.2+id*1.839,b=sin(a),cycle=(t+id*.394)%4.4;
   const duration=kind==='thanks'?1:kind==='special'?1.8:1.34;
   const phase=clamp(time/duration),k=kind?sin(PI*phase):0;
   const joy=kind==='joy'?k:0,spin=kind==='spin'?k:0,wave=kind==='wave'?k:0,shy=kind==='shy'?k:0;
   const confused=kind==='confused'?k:0,sad=kind==='sad'?k:0,thanks=kind==='thanks'?k:0;
   // One short, species-specific flourish. Idle poses are gentler than a prompted pose.
   const idle=(t+1.19*id)%9.9;
   const requested=kind==='special'&&time>=0&&time<1.8;
   const u=requested?time:idle;
   const auto=!urgent&&!walk&&phase===1&&idle<1.8&&(active||close);
   const show=ease(u/.35)*ease((1.8-u)/.37)*(requested?1:auto?.68:0);
   const beats=sin(u*PI*4),swing=sin(u*PI*3),flutter=sin(u*PI*6);
   const bunny=id===1?show:0,bear=id===2?show:0,sailor=duck?show:0;
   const ginger=id===4?show:0,panda=id===5?show:0,penguin=id===6?show:0;
   const salute=sailor*ease((u-.46)/.29);
   const jump=bunny*max(0,sin((u-.19)*PI*2.75));
   const peek=max(0,1-abs((t+id*.62)%5.1-.77)/.77);
   const wait=urgent?(1-k)*(1-show):0;
   const greet=(active?max(0,sin(a*.82))*.38:!urgent&&cycle<1?sin(cycle*PI)*.24:0)*(1-show)*(1-k)*(1-wait);
   const bounce=id===1?Math.pow(max(0,sin(t*8)),4)*peek*.098*(1-show)*(1-k):0;
   const waddle=bird?sin(a*1.66)*peek*(1-show)*(1-k):0;
   const stride=clamp(walk)*sin(t*10.5);
   const step=max(-1,min(1,stride+penguin*swing+wait*sin(t*15)));
   const skip=joy*.14*abs(sin(time*7))+spin*.099+bounce+.022*abs(waddle)
     +jump*.174+thanks*.117*abs(sin(time*9))+.045*abs(step)+.024*sailor*abs(beats);
   const sq=1+b*.013-.068*shy+.034*joy*sin(time*11)-.046*sad-.047*panda+.03*jump-.021*wait*abs(step);
   const roll=2.8*sin(a*.67)+4*wave-6*shy+waddle*8+5*confused+3*ginger-3*bear-7*step+2*thanks*sin(time*15);
   doll.setLocalScale(1/sq,sq,1/sq);
   doll.setLocalPosition(.025*waddle-.047*step,skip+abs(roll)*.0025,0);
   doll.setLocalEulerAngles(0,kind==='spin'?180*(1-cos(PI*phase)):0,roll);
   const nod=(id===2||id===5?peek*8*sin(t*6)*(1-show)*(1-k):0);
   const chin=(close||service?-5:active?-21:-15)+gazeY*8+2.5*b+7*shy+nod-6*joy+4*wait+
       10*sad-3*confused+7*panda-5*salute-5*jump+thanks*(6*sin(PI*phase*2)-3)-4*ginger;
   const turn=sin(a*.56)*(close||service?4:8)+gazeX*15+shy*13+wave*4-5*bear+7*salute+6*panda*swing-7*confused;
   const tilt=4.5*sin(a*.71)+shy*13+5*wave-17*confused-6*sad+bear*(-10+3*flutter)+ginger*10+
       11*panda+penguin*swing*5-salute*8+8*bunny*swing+5*thanks;
   head.setLocalEulerAngles(chin,turn,tilt);
   tail.setLocalEulerAngles(0,18*sin(a*1.36)+ginger*(17+6*beats),17*sin(a*.91)*(1-ginger)+ginger*(12+9*beats));
   const smile=joy>.51||shy>.64||thanks>.37||panda>.46||jump>.35||
       sailor>.58&&salute<.31||penguin>.58&&swing>.1||bear>.62&&beats>.25;
   const blink=(t+id*.2)%(2.97+.18*id);
   const uncertain=confused+sad;
   for(const {j,ear,eye,smileEye,brow} of sides){
     if(ear){
       const flop=bunny*(14*sin(u*PI*5+.74*j)+11*jump)+ginger*(j===1?11*beats:2)+bear*(j===1?8*flutter:0);
       const spread=(cat?19:id===1?14:26)+sin(a*.93+j)*(id===1?9:4)+joy*12+wait*13+flop+
                    sad*(id===1?37:14)+(j>0?15:-7)*confused;
       ear.setLocalEulerAngles(8*cos(a+j)+shy*11+sad*17+bunny*19*beats,0,-j*max(3,spread))
     }
     const wink=smile||cat&&j===1&&(ginger>.49||peek>.73&&uncertain<.2&&show<.2&&wait<.3);
     smileEye.enabled=wink;eye.enabled=!wink;
     const openness=max(.068,min(1,abs(blink-.109)*10));
     eye.setLocalScale(.9,.869*openness*(1-.21*sad+.05*confused-.1*wait),id===1?.536:.505);
     const ask=confused*(j<0?1:-.6),by=id===5?.167:id===6?.128:.148;
     const lift=(id===6?.013:.032)*ask-.019*sad+.009*wait+.012*thanks;
     const bz=id===5?.335:id===6?.39:.337;
     brow.setLocalPosition(j*.18,by+lift,bz-.48*lift);
     brow.setLocalEulerAngles(0,j*20,j*(-9-17*sad+18*wait+9*ask))
   }
   const words=clamp(talk),excited=max(joy,thanks,.62*jump,.76*sailor,.66*ginger,.6*penguin);
   const open=max(.94*words,excited*(1-.3*words),.6*confused);
   if(bird){
     upper.setLocalEulerAngles(-8*open+6*sad,0,0);
     lower.setLocalEulerAngles(32*open+6*sad,0,0);
     grin.enabled=open>.10;
     grin.setLocalScale(1,.21+.82*open,1);
     grin.setLocalPosition(0,-.092-.026*open,.452)
   }else{
     grin.enabled=open>.16;mouth.enabled=!grin.enabled&&sad<.35;pout.enabled=!grin.enabled&&sad>=.35;
     grin.setLocalScale(.72+.31*excited-.23*confused,.31+.73*open,.9);
     mouth.setLocalScale(1+.14*shy,1,1)
   }
   pin.enabled=!!star;
   for(const {foot,arm,sleeve,hand,j} of limbs){
     const rise=max(0,j*step);
     foot.setLocalPosition(.142*j,.133+.088*rise,.059*j*step);
     foot.setLocalEulerAngles(j*(sin(a)*4+spin*17+joy*14+20*waddle)-19*rise,j*7,3*step);
     // The hand follows an arc in front of the body; elbows stay outside the coat.
     const lift=j<0?max(greet,wave):0;
     const fan=bird?.085:0;
     let x=.334+fan+.014*sin(a+j),y=.292-fan+.016*b,z=.077+.098*j*stride,roll=12;
     function pose(f,px,py,pz,pad){
       x=mix(x,px,f);y=mix(y,py,f);z=mix(z,pz,f);roll=mix(roll,pad,f)
     }
     pose(abs(waddle),.592,.42,.077,62);
     pose(wait,.362,.39+.061*j*step,.153,31);
     pose(spin,.566+fan,.484,.055,74);
     pose(lift,.488+.044*sin(t*18),.72+.038*cos(t*18),.244,129+23*sin(t*18));
     pose(joy,.484+fan,.716+.038*sin(t*13+j),.208,131);
     pose(shy,.165,.476,.37,40);
     pose(confused,j<0?.235:.429,j<0?.589:.33,j<0?.373:.114,j<0?107:31);
     pose(sad,.316,.283,.106,4);
     pose(bunny,.493+.063*jump,.411+.183*jump,.088,62+50*jump);
     if(j>0)pose(bear,.464+.019*flutter,.901+.059*flutter,.226,152+14*flutter);
     else pose(bear,.364,.364,.146,8);
     pose(sailor,.626,.482+.156*beats,.121,93);
     if(j>0)pose(salute,.418,.948,.332,152);
     else pose(salute,.558,.305,.141,46);
     if(j<0)pose(ginger,.395,.679+.1*beats,.329,146+23*beats);
     else pose(ginger,.155,.388,.375,54);
     pose(panda,.106+.026*(1+beats),.578+.065*beats,.423,80+19*beats);
     pose(penguin,.565+.075*beats,.411+.172*beats,.181,74);
     pose(thanks,.112+.064*abs(sin(time*9)),.537+.05*sin(time*9),.411,61);
     if(bird){
       aim(arm,.27*j,.542,0,x*j,y,z,.36)
     }else{
       const reach=max(bear*(j>0?1:0),lift,joy);
       const ex=(.271+x)*.5+.034+.088*reach,ey=(.544+y)*.5-.026-.045*reach;
       const ez=.48*z+.084*max(panda,thanks,shy,confused,ginger);
       aim(arm,.271*j,.544,0,ex*j,ey,ez,.139);
       aim(sleeve,ex*j,ey,ez,x*j,y,z,.123);
       hand.setLocalPosition(x*j,y,z);
       hand.setLocalEulerAngles(-8,-j*8,roll*j)
     }
   }
 }
 return {doll,animate}
};
