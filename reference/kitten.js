// 橘子 · 蜜橙虎斑，棉布花巾和靛蓝背带裤
globalThis.makeKitten=function(ent,root,dev){
 const kit=makePlushKit(ent,dev),{part}=kit,doll=ent('橘子',root),head=ent('橘子 · 圆脸',doll);
 const {abs,atan2,cos,exp,hypot,max,min,PI,sin,sqrt}=Math,T=2*PI,deg=180/PI;
 const sides=[-1,1],sat=t=>min(1,max(0,t)),ease=t=>sat(t)**2*(3-2*sat(t));
 const lerp=(a,b,t)=>a+(b-a)*t,line=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
 const spot=(x,y,w,h)=>exp(-((x/w)**2+(y/h)**2)),hex=c=>'#'+c.toString(16).padStart(6,'0');
 function mix(a,b,t){
    let c=0;
    for(const k of [16,8,0])c=(c<<8)+Math.round(lerp(a>>k&255,b>>k&255,sat(t)));
    return c
 }
 const honey=0xf4a558,milk=0xffe3ca,tabby=0xb85b21;
 const arch=h=>sqrt(max(0,1-abs(h)**(h>0?2.14:2.97)));
 const width=h=>.464-.017*h+.055*spot(h+.38,0,.38,1);
 const depth=h=>.397-.023*h;
 // The whisker pads, bridge and dimpled corners of the smile are continuous with the cheeks.
 function cheek(x,y){
   const a=abs(x),eye=.019;
   return .041*spot(a-.32,y+.125,.142,.11)-eye*spot(a-.209,y+.006,.093,.092)
      +.066*spot(x,y+.14,.173,.17)+.036*spot(a-.046,y+.092,.045,.043)
      -.015*spot(a-.095,y+.101,.02,.028)-.013*spot(x,y+.168,.072,.054)
 }
 function zface(x,y){
   const h=y/.37,r=arch(h),k=x/width(h);
   return depth(h)*sqrt(max(0,r*r-k*k))+cheek(x,y)*max(0,1-k*k/max(.001,r*r))
 }
 part('杏仁奶油脸 · 焦糖虎斑',head,0,0,0,'fur',g=>{
   g.surface(156,86,(u,v)=>{
     const a=(u-.5)*T,h=sin(PI*(v-.5)),y=.37*h,r=arch(h),x=width(h)*r*sin(a);
     return [x,y,depth(h)*r*cos(a)+cheek(x,y)*max(0,cos(a))**2]
   },(u,v,[x,y,z])=>{
     const a=abs(x),f=ease(z*6.5),ridge=sat((y-.157)/.215),face=mix(0xfca449,honey,.66+f*.32);
     const edge=-.055-.157*(a/.459)**2+.061*exp(-((x/.134)**2));
     let c=mix(face,milk,ease((edge-y+.036)/.066)*ease((z+.04)*5));
     const n=z>0?.2:.116,spread=ease((y-n)/.12);
     const stripe=max(spot(x,0,.015+.033*ridge,1)*spread,
        spot(a-.095-.03*ridge,0,.012+.027*ridge,1)*ease((y-n-.016)/.088));
     c=mix(c,tabby,.96*min(1,stripe*1.38));
     for(const k of [0,1]){
       const h=.004-.113*k+.014*sin(z*14)-.032*z;
       c=mix(c,tabby,.91*spot(y-h,0,.035,1)*ease((a-.335-.036*k)/.116))
     }
     c=mix(c,0xe2893e,.78*spot(a-.299,y-.256,.101,.072)*ease(.5-z));
     c=mix(c,0xbc692f,.55*spot(a-.212,y-.185,.073,.024)*f);
     c=mix(c,0x9b4926,(x>0?.35:.85)*spot(a-.211,y-.012,.103,.092)*f);
     c=mix(c,0xff8c75,.92*spot(a-.284,y+.112,.092,.058)*f);
     c=mix(c,0xffaa91,.4*spot(a-.283,y+.108,.072,.032)*f);
     c=mix(c,0xc17651,.73*spot(x,y+.167,.114,.081)*f);
     c=mix(c,0xb65c36,.83*spot(a-.088,y+.105,.022,.018)*f);
     c=mix(c,0xbc684d,.88*spot(x,y+.056,.042,.021)*f);
     return hex(mix(c,0xac6538,.56*ease((-y-.299)/.069)))
   })
 });
 // Rounded triangular ears have a rolled rim and a recessed pink inner lining.
 const ears=sides.map(j=>part('杏色耳尖',head,.301*j,.244,-.01,'fur',g=>{
    g.surface(54,40,(u,v)=>{
      const a=-T*u,r=sin(PI*v),z=cos(PI*v),y=r*sin(a);
      const lip=.046*exp(-(((r-.817)/.165)**2))-.049*exp(-((r/.654)**4));
      return [.186*r*cos(a)*(1-.475*y)+.055*j*y,.238*y,.097*z+(z>0?lip:0)]
    },(u,v)=>{
      const r=sin(PI*v);
      if(v>.5)return '#f6a34d';
      let c=mix(0xfdb59e,0xde8069,ease((r-.12)/.58));
      return hex(mix(c,mix(0xd47432,0xee9e54,ease((r-.667)/.27)),ease((r-.597)/.127)))
    })
 }));
 const eyes=plushEyes(kit,head,zface,{x:.21,y:-.006,scale:1.09,yaw:22,wink:1,browY:.184,browX:.212,browColor:'#9a4925',cheek:'#ffce99',blinkOffset:.59});
 part('粉色小鼻尖',head,0,-.049,zface(0,-.049)+.008,'velvet',g=>{
    g.surface(36,18,(u,v)=>{
       const y=sin(PI*(v-.5)),r=cos(PI*(v-.5));
       return [.036*sin(T*u)*r*(1+.31*y),.024*y,.025*cos(T*u)*r]
    },(u,v)=>hex(mix(0xd96454,0xff9a87,v)));
    g.ball(.01,.01,.021,.006,.003,.002,'#ffdebf',12)
 });
 const smile=part('橘子 · 笑嘴',head,0,0,0,'plain',g=>{
    function lip(u,v){
       const a=u*2-1,x=a*.102;
       const y=-.094-.154*(1-v)*sqrt(max(0,1-a*a))-.031*v*sin(PI*abs(a))**.66+.005*a*a;
       return [x,y,zface(x,y)+.0089]
    }
    g.surface(48,28,lip,(u,v,[x,y])=>{
       const mouth=mix(0x5f2012,0xa13d28,(1-v)*.87);
       let tongue=mix(0xcf5240,0xff9081,sat((-y-.159)/.083));
       tongue=mix(tongue,0xba4735,.43*spot(x,y+.177,.005,.034));
       return hex(mix(mouth,tongue,ease(8*(1-(x/.077)**2-((y+.209)/.061)**2))))
    });
    g.tube(line(28,t=>lip(t,1)),.0034,'#7b3721',8);
    g.tube(line(9,t=>{let y=-.059-.036*t;return [0,y,zface(0,y)+.005]}),.0032,'#a15333',7)
 });
 const sadMouth=part('噘嘴',head,0,0,0,'plain',g=>{
    g.tube(line(18,t=>{let x=(t-.5)*.13,y=-.127-.024*(t*2-1)**2;return [x,y,zface(x,y)+.003]}),.0048,'#74341d')
 });
 part('栗色猫须',head,0,0,0,'felt',g=>{
    for(let j of sides)for(let i of [0,1]){
       const x=.311+i*.004,y=-.107-.04*i;
       g.tube(line(21,t=>[j*(x+t*(.166-.018*i)),y+(.035-.047*i)*t-.029*t*t,zface(x,y)+.003-.08*t*t]),
           t=>.001+.0048*sin(PI*t)**.55,'#a65122',7)
    }
 });

 // Denim bib, pocket and straps all follow the same rounded belly.
 const denim='#45699c',gold='#f1b24f',thread='#f7be75',cotton='#fff0d8';
 function body(y){
   let h=(y-.411)/.284;return max(0,1-abs(h)**2.56)**.417*(1-.133*h)
 }
 function front(x,y){
   const k=body(y);return .303*sqrt(max(0,k*k-(x/.348)**2))
 }
 function seam(g,n,curve){
    for(let i=0;i<n;i++)g.tube([curve((i+.11)/n),curve((i+.7)/n)],.00185,thread,5)
 }
 part('蓝莓牛仔背带裤',doll,0,0,0,'cloth',g=>{
   g.surface(62,32,(u,v)=>{
     const y=.411+.284*sin(PI*(v-.5)),r=body(y);
     return [.348*r*sin(T*u),y,.303*r*cos(T*u)]
   },(u,v,[x,y])=>{
     let bib=.34+.154*(1-ease((abs(x)-.182)/.108));
     let c=mix(0x355281,0x5473a4,sat((y-.155)*5));
     return hex(mix(c,0xffe8cd,ease((y-bib)/.018)))
   });
   for(let j of sides){
     function strap(u,v){
       const x=.172*j+.102*(u-.5),y=.45+.201*v;
       return [x,y,front(x,y)+.019]
     }
     g.surface(12,20,strap,denim);
     for(const u of [0,1]){
        g.tube(line(20,t=>strap(u,t)),.006,'#375784',8);
        seam(g,9,t=>strap(.086+u*.828,t))
     }
   }
   const bib=(u,v)=>{
      let x=.413*(u-.5),y=.293+.211*v;
      return [x,y,front(x,y)+.012]
   };
   g.surface(36,17,bib,denim);
   g.tube(line(32,t=>bib(t,1)),.007,'#36588b',8);
   seam(g,17,t=>bib(t,.928));
   for(let j of sides){
      const x=.174*j,y=.468,z=front(x,y)+.024;
      g.ball(x,y,z,.058,.063,.013,'#385c8b',20);
      g.ball(x,y,z+.013,.035,.035,.016,gold,22);
      g.tube(line(22,t=>[x+.033*sin(T*t),y+.033*cos(T*t),z+.02]),.0038,'#ffe0a0',7)
   }
   const pocket=(u,v)=>{
     const a=2*u-1,x=.025+.119*a,y=.261+.157*v+.047*(1-sqrt(1-a*a))*(1-v);
     return [x,y,front(x,y)+.022+.007*sin(PI*v)*(1-a*a)]
   };
   g.surface(32,14,pocket,'#5275a9');
   for(let i of [0,1]){
     g.tube(line(26,t=>pocket(t,i)),.005,'#3c5e92',7);
     seam(g,10,t=>pocket(.044+.912*t,.055+.87*i));
     g.tube(line(14,t=>pocket(i,t)),.004,'#405c8c',7);
     seam(g,5,t=>pocket(.044+.912*i,.83*t+.16))
   }
 });
 const badge=part('三星金扣',doll,.029,.347,.34,'gloss',g=>{
    for(let i=0;i<5;i++)g.group(0,0,0,0,()=>g.ball(0,.018,0,.015,.033,.013,gold,14),0,T*i/5)
 });
 // A knotted triangular kerchief. Petals lie just proud of the fabric.
 const kerchief=part('小雏菊三角巾',doll,0,0,0,'cloth',g=>{
    const amber='#ffb825',lemon='#ffc63c';
    const z=(x,y)=>.354-.88*x*x+.012*sin(24*x+13*y)+.008*sin(37*y)-.034*ease((y-.666)/.064);
    g.surface(56,16,(u,v)=>{
       let a=T*u,b=T*v;
       return [(.258+.05*cos(b))*sin(a),.684+.055*sin(b)+.017*sin(a),(.218+.059*cos(b))*cos(a)]
    },amber);
    function patch(u,v){
       const x=-.295+.563*u,lower=.469+.674*sqrt(.001+(x-.054)**2)-.116*max(0,.054-x);
       let y=lerp(lower,.727+.018*cos(T*u),v);return [x,y,z(x,y)]
    }
    g.surface(42,18,patch,(u,v)=>hex(mix(0xffbf27,0xd17d10,ease((v-.18)/.73)*.85)));
    g.tube(line(48,t=>patch(t,0)),.015,amber,10);
    g.tube(line(48,t=>patch(t,.73)),.021,amber,10);
    function flower(x,y,r){
       for(let i=0;i<6;i++){
         const a=i*T/6+.21,dx=.56*r*sin(a),dy=.56*r*cos(a);
         g.group(x+dx,y+dy,z(x+dx,y+dy)+.003,-Math.atan(-1.68*x+.288*cos(24*x+13*y)),
           ()=>g.ball(0,0,0,.2*r,.47*r,.0037,'#fff1c6',12),Math.atan(.156*cos(24*x+13*y)+.222*cos(37*y)),-a)
       }
       g.ball(x,y,z(x,y)+.005,.006,.006,.004,'#f69124',10)
    }
    flower(.053,.557,.041);flower(-.077,.625,.04);flower(.145,.631,.034);
    g.group(.244,.636,.277,-.21,()=>{
       for(const [a,s] of [[.21,.202],[-.67,.225]]){
          g.group(.017,0,-.028,0,()=>{
             g.surface(20,10,(u,v)=>{
                const radius=.061*sin(PI*v)**.65;
                return [s*v,.01*sin(T*v)-cos(T*u)*radius,.51*radius*sin(T*u)]
             },lemon);
             for(let i=0;i<5;i++){
               let b=T*i/5;
               g.group(.53*s+.016*sin(b),.016*cos(b),.029,0,()=>g.ball(0,0,0,.007,.014,.004,'#ffedc2',10),0,-b)
             }
          },0,a)
       }
       g.ball(0,0,0,.059,.064,.059,amber,24);
       g.tube(line(20,t=>[.024*sin(PI*t),.051*cos(PI*t),.046*sin(PI*t)]),.009,lemon,8)
    },.08,-.08)
 });
 // A curled, ringed tail pivots at the back seam.
 const tail=part('焦糖圈翘尾',doll,.096,.254,-.21,'fur',g=>{
    g.tube(line(58,t=>[.339*sin(t*2.14),.227*t*t,-.271*sin(PI*t*.79)]),
       t=>.071*sqrt(1-sat((t-.903)/.097)**2),t=>hex(mix(mix(honey,tabby,ease(.5+cos(T*(t*4.55-.14)))),milk,ease((t-.803)/.046))),18)
 });
 const arms=sides.map(j=>{
    const foot=part('奶油袜',doll,0,0,0,'fur',g=>{
       g.ball(0,.043,0,.123,.129,.109,'#f5a451',22);
       g.ball(0,-.023,.044,.131,.091,.154,'#ffe9d5',26);
       for(let k of [-1,0,1])g.ball(.063*k,-.029,.14-.017*abs(k),.059,.064,.063,'#fff0dd',16);
       g.ball(0,-.108,.051,.054,.011,.044,'#f68b85',14);
       for(let k of [-1,0,1])g.ball(.044*k,-.096,.122-.01*abs(k),.019,.01,.023,'#ffae9a',12)
    });
    const sleeve=part('奶油灯笼袖',doll,0,0,0,'cloth',g=>{
       g.surface(26,20,(u,v)=>{
         const t=sin(PI*(v-.5)),a=u*T,r=.127*max(0,1-abs(t)**3.4)**.42;
         return [r*sin(a),-.11+.226*t,r*cos(a)]
       },(u,v)=>hex(mix(0xe7c3a2,0xffebd4,sin(v*PI))))
    });
    const forearm=part('杏色手臂',doll,0,0,0,'fur',g=>{
       g.surface(28,18,(u,v)=>{
         const t=sin(PI*(v-.5)),r=(.108+.005*t)*max(0,1-abs(t)**4)**.445;
         return [r*sin(T*u),-.12+.193*t,r*cos(T*u)]
       },(u,v)=>hex(mix(0xffb061,0xe58c3b,v*v)))
    });
    const cuff=part('双线袖口',doll,0,0,0,'cloth',g=>{
       for(let k of [0,1]){
         g.surface(32,12,(u,v)=>{
           const r=.113+.028*cos(T*v);
           return [r*sin(T*u),.045*k+.038*sin(T*v),r*cos(T*u)]
         },(u,v)=>hex(mix(0xdcae88,0xffedd6,ease(.78+cos(T*v))*(1-.38*max(0,sin(T*v))))))
       }
       g.ball(0,.022,0,.128,.042,.128,cotton,20)
    });
    const paw=part('招财爪',doll,0,0,0,'fur',g=>{
       g.ball(0,-.017,0,.124,.111,.102,'#ffead2',32);
       for(let i=0;i<4;i++){
          const a=(i-1.5)*.703;
          g.ball(.095*sin(a),.082*cos(a),.022,.058,.055,.066,'#fff0dd',20)
       }
    });
    part('樱桃肉垫',paw,0,0,0,'velvet',g=>{
       g.ball(0,-.041,.094,.052,.042,.018,'#ff9387',22);
       for(let i of [-1,1])g.ball(i*.022,-.025,.095,.036,.035,.017,'#ff9387',16);
       for(let i=0;i<4;i++){
          const a=(i-1.5)*.703;
          g.group(.096*sin(a),.085*cos(a),.083,0,()=>g.ball(0,0,0,.026,.032,.016,'#ff998b',18),0,-a)
       }
    });
    return {j,foot,sleeve,cuff,forearm,paw}
 });
 function aim(e,a,b,len){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],d=hypot(dx,dy);
    e.setLocalPosition(...a);e.setLocalEulerAngles(-atan2(dz,d)*deg,0,atan2(dx,-dy)*deg);
    if(len)e.setLocalScale(1,max(.67,hypot(d,dz)/len),1)
 }
 function animate(t,o){
    const {active,service,close,star,walk=0,kind,time=20,talk=0,gazeX=0,gazeY=0,urgent}=o;
    const pulse=k=>kind===k?sin(PI*sat(time/(k==='special'?1.66:1.34))):0;
    const wave=pulse('wave'),spin=pulse('spin'),lucky=pulse('special'),shy=pulse('shy');
    const joy=pulse('joy'),thanks=pulse('thanks'),sad=max(pulse('sad'),urgent?.61:0),confused=pulse('confused');
    const breath=sin(2.68*t),beat=sin(13.1*time),step=sin(t*10.5)*walk,bounce=max(joy,thanks);
    const greeting=max(close?1:active?.73:0,lucky)*(1-walk);
    kit.detail(close||active);
    eyes(t,o);smile.enabled=sad<.4;sadMouth.enabled=!smile.enabled;badge.enabled=!!star;
    smile.setLocalPosition(0,-.0045*talk*abs(sin(t*18)),.002*talk);
    doll.setLocalPosition(0,.006*breath+.021*abs(step)+.058*spin+.087*bounce*abs(sin(6*t)),0);
    doll.setLocalEulerAngles(0,kind==='spin'?360*ease(time/1.34):0,2.2*step+1.9*wave*beat);
    head.setLocalPosition(.006*sin(1.47*t),1.032+.005*breath-.012*sad,0);
    head.setLocalEulerAngles((close?-8:service?-11:-18)+thanks*7+sad*8+2*talk-5*gazeY+2*lucky*beat,
       (close?13:3)+1.3*sin(t*1.15)-6*shy+8*gazeX,(close?6:4)+1.48*sin(t*1.33)+4*confused+3*wave-21*shy);
    for(let i=0;i<2;i++){
       const j=sides[i],flick=sin(14*t)*sat(sin(2.35*t+j)*6-4.9);
       ears[i].setLocalEulerAngles(-4+4*flick,j*12,-j*(3+3*breath+8*sad+6*shy+4*flick))
    }
    tail.setLocalEulerAngles(4+6*sin(3*t),6+15*sin(2.4*t),3+9*sin(3.3*t)+11*joy);
    kerchief.setLocalEulerAngles(0,0,.75*breath+2*step);
    for(const {j,foot,sleeve,cuff,forearm,paw} of arms){
       const rise=max(0,j*step);
       foot.setLocalPosition(j*.141,.12+.083*rise,.063*j*step);
       foot.setLocalEulerAngles(-15*rise+spin*13*j,j*7,3*step);
       let x=.442,y=.218+.009*breath,z=.116+.087*j*step;
       let ex=.376,ey=.36,ez=.07+.037*j*step,pitch=-4,yaw=155*j,roll=16*j;
       function pose(k,px,py,pz,ax,ay,az,rx,ry,rz){
          x=lerp(x,px,k);y=lerp(y,py,k);z=lerp(z,pz,k);
          ex=lerp(ex,ax,k);ey=lerp(ey,ay,k);ez=lerp(ez,az,k);
          pitch=lerp(pitch,rx,k);yaw=lerp(yaw,ry,k);roll=lerp(roll,rz,k)
       }
       if(j<0){
          pose(greeting,.451+.011*breath,.779+.011*breath+.041*lucky*beat,.384+.035*lucky,
             .351,.511,.17,-7+20*lucky*(beat-1),-3,23+5*lucky*beat);
          pose(wave,.496+.063*beat,.799+.02*cos(14*time),.353,.446,.537,.177,-9,-4,18+25*beat)
       }else{
          pose(greeting,.298,.427+.009*breath,.353,.408,.369,.176,-7,159,-82)
       }
       pose(spin,.637,.567,.096,.454,.482,.043,-2,25*j,-57*j);
       pose(joy,.531,.769+.024*beat,.298,.446,.525,.143,-6,9*j,-25*j);
       pose(shy,.16,.509,.408,.351,.39,.194,-39,143*j,0);
       pose(thanks,.131+.027*abs(beat),.544+.031*beat,.443,.351,.402,.186,-6,-76*j,0);
       if(j<0)pose(confused,.255,.626,.456,.352,.395,.197,-26,-155,13);
       pose(sad,.393,.239,.189,.372,.38,.091,-8,154*j,18*j);
       const elbow=[j*ex,ey,ez],palm=[j*x,y,z];
       const wrist=elbow.map((a,k)=>lerp(a,palm[k],.183));
       aim(sleeve,[.253*j,.519,0],elbow,.22);
       aim(forearm,elbow,palm,.248);aim(cuff,wrist,palm);
       paw.setLocalPosition(...palm);paw.setLocalEulerAngles(pitch,yaw,roll)
    }
 }
 return {doll,animate}
};
