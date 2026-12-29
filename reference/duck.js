// 蛋黄 · 水手服和鸭喙的曲面均跟随骨架，以同一个模型接单和展示。
globalThis.makeDuck=function(ent,root,dev){
 const kit=makePlushKit(ent,dev),{part}=kit;
 const doll=ent('蛋黄',root),head=ent('蛋黄 · 圆脸',doll);
 const {PI,sin,cos,abs,min,max,exp,sqrt}=Math,T=PI*2;
 const sides=[-1,1],clamp=x=>max(0,min(1,x)),ease=t=>clamp(t)**2*(3-2*clamp(t));
 const line=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
 const spot=(x,y,s,t)=>exp(-((x/s)**2+(y/t)**2));
 function mix(a,b,t){
   t=clamp(t);
   let c=0;
   for(let shift of [16,8,0])c=(c<<8)+Math.round((a>>shift&255)*(1-t)+(b>>shift&255)*t);
   return c
 }
 const hex=c=>'#'+c.toString(16).padStart(6,'0');
 const gold='#ffcc55',cream='#fff0d8',blue='#749cd7',red='#df4b3e';
 // The same cheek profile is used for the down, the eyes and the roots of the bill.
 const arc=h=>sqrt(max(0,1-abs(h)**(h<0?2.46:2.12)));
 const width=h=>.449-.021*h+.045*spot(h+.33,0,.36,1);
 const depth=h=>.397-.015*h;
 const soft=(x,y)=>.022*spot(abs(x)-.309,y+.125,.134,.108)-.023*spot(abs(x)-.229,y+.026,.112,.11);
 function zface(x,y){
   const h=y/.395;
   return depth(h)*sqrt(max(0,arc(h)**2-(x/width(h))**2))+soft(x,y)
 }
 part('蛋黄 · 绒毛脸颊',head,0,0,0,'fur',g=>{
   g.surface(120,72,(u,v)=>{
     const a=(u-.5)*T,h=sin(PI*(v-.5)),r=arc(h),x=width(h)*sin(a)*r,y=h*.395;
     return [x,y,depth(h)*cos(a)*r+soft(x,y)*max(0,cos(a))**2]
   },(u,v,[x,y,z])=>{
      const a=abs(x),f=clamp(z*6);
      let c=mix(0xffd769,0xffde7b,.82*ease((y+.18)/.35));
      c=mix(c,0xbd6a25,.12*spot(y+.368,0,.048,1));
      c=mix(c,0xa45b25,.69*spot(a-.229,y+.016,.1,.097)*f);
      c=mix(c,0xff7974,.9*spot(a-.332,y+.145,.104,.074)*f);
      c=mix(c,0xff9181,.5*spot(a-.329,y+.143,.053,.04)*f);
      c=mix(c,0xc87c34,.56*spot(a-.231,y-.177,.062,.02)*f);
      c=mix(c,0xb4561a,.84*spot(x,y+.164,.126,.126)*f);
      c=mix(c,0x894019,.88*spot(y+.466*x+.032*z-.353,z,.043,.385)*clamp((x+.2)*8));
      return hex(c)
   });
   // Swept top wisps and short cheek feathers.
   for(const [x,y,z,roll,w,h] of [[-.173,.354,.102,1.12,.043,.108],[-.115,.362,.096,.84,.036,.086],[-.027,.351,.144,-.78,.026,.055]]){
      g.group(x,y,z,0,()=>g.ball(0,0,0,w,h,.044,gold,24),.12,roll)
   }
   for(const j of sides){
     for(const [x,y,len] of [[.424,-.033,.079],[.433,-.124,.075],[.407,-.174,.069]]){
       g.group(x*j,y,.018,0,()=>g.surface(18,16,(u,v)=>{
         const a=u*T,t=sin(PI*(v-.5)),r=sqrt(max(0,1-t*t))*(1+.26*t);
         return [.056*r*sin(a),len*t,.09*r*cos(a)]
       },gold),0,j*.68)
     }
   }
 });
 const eyes=plushEyes(kit,head,zface,{x:.228,y:-.025,scale:1.075,yaw:23,browY:.173,browX:.233,browColor:'#99542a',cheek:'#ffcb68',blinkOffset:1.28});
 // The crown and the rolled brim lean together. The blue band is set into the cream rim.
 const cap=ent('蛋黄 · 帆帽',head);
 cap.setLocalPosition(.202,.337,-.014);
 part('帆布帽沿',cap,0,0,0,'cloth',g=>{
   g.ball(0,.045,0,.364,.123,.317,cream,52);
   g.surface(76,30,(u,v)=>{
      const a=T*u,t=sin((v-.5)*PI),r=1-.054*t**6+.007*cos(t*2*PI);
      return [.352*r*sin(a),-.003+.066*t,.315*r*cos(a)]
   },(u,v)=>{const h=sin((v-.5)*PI);return h>-.36&&h<.31?'#688ec5':cream});
   for(const j of sides)g.tube(line(64,t=>[.337*sin(T*t),j*.056,.303*cos(T*t)]),.018,cream,10)
 });
 const pom=part('绒球',cap,.039,.165,-.02,'fur',g=>{
   g.surface(42,26,(u,v)=>{
     const a=T*u,b=PI*(v-.5),r=.115+.0032*cos(14*a+5*b)*cos(15*b)*cos(b)+.0017*sin(b*27);
     return [r*cos(b)*sin(a),r*sin(b),r*cos(b)*cos(a)]
   },(u,v)=>hex(mix(0xbd3128,0xf05a43,.48+.38*v+.13*cos(T*14*u+5*v)*sin(T*8*v))))
 });
 // A domed upper bill with rolled corners over a separate hinged lower rim.
 const hinge=ent('笑嘴',head);
 hinge.setLocalPosition(0,-.115,.37);
 const edge=x=>sqrt(max(0,1-x*x));
 const crown=s=>-.109+.049*edge(s)**3.2;
 const curve=s=>-.112-.151*edge(s)**1.95;
 const rim=s=>.38+.073*edge(s)**1.59;
 part('下喙 · 金黄包边',hinge,0,0,0,'velvet',g=>{
   g.tube(line(42,t=>{let s=2*t-1;return [.124*s,curve(s)+.115,rim(s)-.37]}),t=>.0135+.003*sin(PI*t),'#fc912b',14);
   g.surface(42,14,(u,v)=>{
     const s=2*u-1,x=.124*s,y=curve(s);
     return [x,y+.115+.052*(1-v),v*(rim(s)-.37)+(1-v)*(zface(x,y)-.426)]
   },'#df731d')
 });
 part('笑口和舌尖',hinge,0,0,0,'plain',g=>{
   g.surface(54,30,(u,v)=>{
     const s=u*2-1,x=.124*s,y=curve(s)*(1-v)+(crown(s)+.013)*v;
     return [x,y+.115,rim(s)-.37-.027*sin(PI*v)*edge(s)+.017*v]
   },(u,v,[x,h])=>{
     const c=mix(0x5b2110,0x9c3422,(1-v)*.76);
     const tongue=mix(0xba422e,0xff9c81,clamp(-.49-h*10.4));
     return hex(mix(c,tongue,ease(7*(1-(x/.086)**2-((h+.104)/.077)**2))))
   })
 });
 part('奶橘色上喙',head,0,0,0,'velvet',g=>{
    g.surface(44,52,(u,v)=>{
       const s=sin((v-.5)*PI),r=edge(s),a=-T*u;
       return [.149*s,crown(s)+.019*r+.053*r*sin(a)-.007*r*(1-r),.379+(.149-.057*abs(s)**2)*r*cos(a)]
    },(u,v,[x,y,z])=>hex(mix(0xd75f14,0xff9c2a,clamp(.35-.8*sin(T*u)+.38*(z-.35)*6))));
    for(let j of sides)g.group(.036*j,-.006,.471,j*.16,()=>g.ball(0,0,0,.009,.006,.013,'#b64817',18),.36,0)
 });
 // Tail, down and sailor jacket. The collar, cords and button rows follow the jacket front.
 const waist=y=>.331+.046*ease((.413-y)/.119)-.086*ease((y-.419)/.293);
 function front(x,y){
    const r=waist(y);
    return .838*sqrt(max(0,r*r-x*x))
 }
 part('毛绒绒的小肚子',doll,0,0,0,'fur',g=>{
   // Skip the hidden middle of the body to avoid generating down inside the coat.
   g.surface(42,16,(u,v)=>{
      const a=u*T,h=-1+.61*v*v,r=sqrt(max(0,1-h*h));
      return [.309*r*sin(a),.411+.297*h,.258*r*cos(a)]
   },gold);
   g.ball(0,.637,.054,.193,.096,.15,gold,32);
   for(let j of [-1,0,1])g.group(.044*j,.29,-.262,0,()=>{
     g.ball(0,0,0,.055,.066,.141,gold,22)
   },.31-.15*abs(j),j*.26)
 });
 part('海蓝开襟衫',doll,0,0,0,'cloth',g=>{
   const shape=(u,v)=>{
     const a=(u-.5)*T,y=.267+.405*v+.006*(1-v)*sin(a*5),r=waist(y);
     const pleat=.004*(.6*cos(9*a+.44)+.45*cos(12*a))*max(0,.54-v);
     return [(r+pleat)*sin(a),y,(.838*r+pleat)*cos(a)]
   };
   g.surface(90,32,shape,(u,v,[x,y,z])=>{
     let c=mix(0x78a7de,0x4471ac,.19*abs(sin(T*u))+.37*ease((v-.4)/.5));
     if(z>0){
       c=mix(c,0x2b5290,.65*spot(x,y-.494,.187,.089));
       c=mix(c,0x264b88,.59*spot(abs(x)-.164,y-.561,.084,.079))
     }
     return hex(c)
   });
   g.tube(line(76,t=>shape(t,0)),.009,'#6797d0');
   g.tube(line(42,t=>shape(.5,t)),.0053,'#537bb8');
   // Tucked underside of the hem.
   g.surface(72,10,(u,v)=>{const [x,y,z]=shape(u,0);return [x*(1-v),y+.027*v,z*(1-v)]},'#4d79ae');
   g.surface(48,6,(u,v)=>{const [x,y,z]=shape(1-u,1);return [x*(1-v),y+.064*v,z*(1-v)]},'#648ec2');
   // A wide rear flap with stitched border, running behind the sailor collar.
   const flap=(u,v)=>{
     const x=(u-.5)*.495,y=.465+.194*v+.016*cos(T*u);
     return [x,y,-front(x,y)-.015]
   };
   g.surface(30,16,(u,v)=>flap(1-u,v),blue);
   g.tube(line(28,u=>flap(.04+.92*u,.086)),.009,cream);
   for(const j of [0,1])g.tube(line(18,v=>flap(.04+.92*j,.086+.914*v)),.009,cream);
 });
 part('水手领',doll,0,0,0,'cloth',g=>{
   // Exposed V of down.
   g.surface(26,18,(u,v)=>{
     const x=(2*u-1)*(.019+.129*v),y=.498+.171*v;
     return [x,y,front(x,y)+.012+.009*(1-(2*u-1)**2)]
   },(u,v)=>hex(mix(0xffd577,0x9c5519,.79*ease((v-.28)/.58))));
   for(const j of sides){
     const collar=(u,v)=>{
       const t=j<0?1-u:u;
       const inner=.008+.162*v,outer=.01+.231*(1-(1-v)**2.31);
       const x=(inner+(outer-inner)*t)*j;
       const y=.494+.207*v*(1-t)+(.066*(1-(1-v)**3)+.141*v**2.65)*t;
       return [x,y,front(x,y)+.027+.019*sin(PI*t)*sin(PI*v)]
     };
     g.surface(22,28,collar,(u,v)=>hex(mix(0x6d97ce,0x365886,.45*ease((v-.43)/.36))));
     const edge=t=>collar(j>0?1:0,t);
     g.tube(line(24,edge),.022,'#658fcc',14);
     g.tube(line(24,t=>{
       const [x,y,z]=edge(t);
       return [x,y+.003,z+.019]
     }),.0118,cream,12);
     g.tube(line(18,t=>collar(j<0?1:0,t)),.013,blue,12)
   }
   for(const y of [.394,.301]){
     g.ball(0,y,front(0,y)+.005,.035,.035,.017,'#4e74ad',18);
     g.ball(0,y,front(0,y)+.016,.031,.031,.019,cream,26)
   }
 });
 const bow=part('珊瑚领结',doll,0,.484,.304,'cloth',g=>{
   for(const j of sides){
     g.group(.094*j,-.017,-.003,0,()=>{
       g.surface(38,28,(u,v)=>{
         let a=-j*T*u,t=sin((v-.5)*PI),r=sqrt(max(0,1-t*t));
         let x=t*.089,h=sin(a)*r*(1+.325*t);
         let crease=spot(t+.42,h-.071*t,.546,.173),notch=spot(t-.79,h,.33,.26);
         return [j*(x-.025*notch),.092*h-.011*t,.05*r*cos(a)*(1-.76*crease)]
       },(u,v,[x,y,z])=>hex(mix(0xe7473c,0x94191b,.64*spot(j*x+.04,y,.052,.017)+.23*spot(j*x+.061,abs(y)-.043,.04,.035))))
     },0,-j*.15)
   }
   g.surface(26,18,(u,v)=>{
     const a=T*u,t=sin(PI*(v-.5)),r=max(0,1-t**4)**.25;
     return [.038*r*sin(a),.045*t,.018+.047*r*cos(a)]
   },red)
 });
 const medal=part('金星勋章',doll,-.181,.382,.244,'gloss',g=>{
   for(let i=0;i<5;i++){
     let a=i*T/5;
     g.group(.021*sin(a),.021*cos(a),0,0,()=>g.ball(0,0,0,.018,.032,.017,'#ffcf3f',14),0,-a)
   }
   g.ball(0,0,0,.03,.03,.02,'#ffdf5a',16)
 });
 medal.setLocalEulerAngles(0,-28,0);
 const limbs=sides.map(j=>{
   const arm=ent('翅膀',doll);
   arm.setLocalPosition(j*.253,.539,0);
   // The sleeve and cuff share the shoulder pivot; the fan has a second pivot.
   part('短袖与白色织带',arm,0,0,0,'cloth',g=>{
     function ring(u,t){
       const a=-j*T*u,r=.151-.006*t+.011*sin(PI*t)-.004*cos(3*PI*t);
       return [.17*t*j,r*sin(a)+.007*sin(PI*t),r*cos(a)]
     }
     g.surface(40,22,ring,(u,v)=>v>.692&&v<.854?cream:blue);
     g.ball(.035*j,0,0,.14,.157,.157,'#6895cc',30);
     g.tube(line(44,t=>ring(t,1)),.012,'#577ebe',9);
     g.surface(40,6,(u,v)=>{const [x,y,z]=ring(u,1);return [x,y*(1-v),z*(1-v)]},'#416495')
   });
   const fan=part('三枚柔羽',arm,.147*j,0,0,'fur',g=>{
     g.ball(.03*j,0,0,.126,.12,.093,gold,24);
     for(const [x,y,z,w,h,d,roll] of [[.11,.051,.003,.177,.075,.084,.55],[.11,-.019,.012,.148,.068,.074,.18],[.074,-.081,.008,.113,.057,.062,-.061]]){
       g.group(j*x,y,z,0,()=>g.surface(24,22,(u,v)=>{
         const a=-j*T*u,t=sin(PI*(v-.5)),r=sqrt(max(0,1-t*t))*(1-.033*t);
         return [j*t*w,r*sin(a)*h,r*cos(a)*d]
       },(u,v)=>hex(mix(0xe5a137,0xffcf60,.66+.34*v))),0,j*roll)
     }
   });
   const foot=part('橘色脚蹼',doll,.143*j,.077,.045,'velvet',g=>{
     g.ball(0,.067,-.039,.083,.112,.084,'#f6982b',20);
     g.ball(0,0,.028,.137,.074,.131,'#ffa030',25);
     for(let k of [-1,0,1]){
       g.group(.08*k,-.009,.101-.015*abs(k),k*.385,()=>{
         g.ball(0,0,0,.063,.055,.1,'#ff9f2b',22)
       })
     }
   });
   return {j,arm,fan,foot}
 });
 function animate(t,o){
   const {kind='',time=20,active=false,close=false,service=false,urgent=false,talk=0,walk=0,gazeX=0,gazeY=0}=o;
   const pulse=k=>kind===k?sin(PI*clamp(time/1.34)):0;
   const joy=pulse('joy'),wave=pulse('wave'),confused=pulse('confused'),thanks=pulse('thanks'),shy=pulse('shy'),spin=pulse('spin');
   const special=kind==='special'?clamp(time/1.85):0;
   const salute=ease((special-.18)/.29)*(1-ease((special-.73)/.27));
   const waddle=sin(10.7*t)*walk,sad=max(pulse('sad'),urgent?.59:0);
   const breath=sin(t*2.86),happy=max(joy,thanks),flap=sin(16*time)*max(happy,.73*wave);
   const raised=close||active?1:0;
   const jump=happy*.106*abs(sin(time*6.6))+.062*spin+.029*abs(waddle);
   kit.detail(close||active);
   doll.setLocalPosition(.013*waddle,jump+.006*breath,0);
   doll.setLocalEulerAngles(0,kind==='spin'?360*ease(time/1.34):0,3.5*waddle+2*flap);
   head.setLocalPosition(-.006+.006*sin(t*1.31)-.011*shy,1.004+.005*breath-.021*sad,0);
   head.setLocalEulerAngles((close?-6:service?-11:-18)+8*thanks+8*sad-4*gazeY-3*salute+1.24*breath,
     -.9+2.2*sin(t*.86)+9*gazeX-8*shy-7*salute, (close?-9.6:-6)+1.4*sin(t*1.45)+26*shy+8*confused+8*salute);
   cap.setLocalEulerAngles(-1.7+1.7*flap,0,-25-2.1*flap);
   pom.setLocalPosition(.039+.016*flap,.165+.007*breath,-.02);
   bow.setLocalEulerAngles(0,0,2*sin(t*2.1)+3*flap);
   eyes(t,o);
   hinge.setLocalScale(1,1-.7*sad-.35*confused-.095*talk*(1+sin(t*17)),1);
   medal.enabled=!!o.star;
   for(const {j,arm,fan,foot} of limbs){
     const show=j>0?salute:0,waving=j<0?wave:0;
     const rest=(1-raised)*max(0,1-wave-joy-thanks-spin-salute);
     let lift=16+breath*2+flap*9+happy*5+show*35+salute*(j<0?-32:0)+waving*(13+11*sin(15*time))-45*sad-46*rest-16*spin;
     arm.setLocalEulerAngles(0,-j*(6+show*25+shy*45+thanks*28+waving*35+confused*28+6*j*waddle),j*(lift-27*shy));
     fan.setLocalEulerAngles(-5,-j*(show*21+shy*24+thanks*22+waving*18),j*(10*show+4*waving+flap*4+spin*6));
     arm.setLocalPosition(j*.253,.532+.026*show,.034*waving+.115*show+.028*happy);
     arm.setLocalScale(1+.19*show,1-.10*show,1);
     fan.setLocalScale(1+.47*show+.1*waving,1-.30*show,1);
     const rise=max(0,j*waddle);
     foot.setLocalPosition(.143*j,.077+.072*rise,.045+.072*j*waddle);
     foot.setLocalEulerAngles(-13*rise+spin*13,9*j,3*waddle)
   }
 }
 return {doll,animate}
};





