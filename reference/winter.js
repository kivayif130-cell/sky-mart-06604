// Tuanzi and Xiaobing share a short winter coat silhouette, with separate facial markings,
// headwear, scarves and hand poses. The facial colours are painted into the plush surface.
(()=>{
const {PI,sin,cos,hypot,sqrt,min,max,abs,exp,atan2}=Math,T=2*PI,deg=180/PI;
const sat=t=>min(1,max(0,t)),ease=t=>sat(t)**2*(3-2*sat(t)),lerp=(a,b,t)=>a+(b-a)*t;
const sample=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
const local=(x,y,w,h)=>exp(-((x/w)**2+(y/h)**2));
const mix=(a,b,t)=>{
 t=sat(t);let c=0;
 for(let i of [16,8,0])c=c*256+Math.round(lerp((a>>i)&255,(b>>i)&255,t));
 return c
};
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const tint=(c,f)=>hex(mix(0,c,f));
const S=[-1,1];
// A folded leaf with a gently curved midrib.
function sprig(g,x,y,z,angle,span,width){
 g.group(x,y,z,0,()=>{
   const at=(s,t)=>{
     let arch=max(0,sin(t*PI))**.71;
     return [span*t,.039*sin(PI*t)+s*width*arch,arch*(.021-.026*abs(s))+.035*t*t]
   };
   g.surface(22,12,(u,v)=>at(v*2-1,u),(u,v)=>hex(mix(0x69842a,0xb2c54a,.46*u+.46*v)));
   g.tube(sample(20,t=>at(0,t)),t=>.0048*(1-.76*t),'#9ab043',8);
   for(const j of S)for(let i=0;i<3;i++){
     const h=.17+i*.19;
     g.tube(sample(9,t=>at(t*j*.88,h+.145*t)),t=>.003*(1-.91*t),'#a4b947',6)
   }
 },0,angle)
}
function hat(head,part){
 const cap=part('红莓麻花绒帽',head,0,.188,-.012,'knit',g=>{
   g.surface(152,36,(u,v)=>{
     const a=T*u,phi=1.57*v,r=cos(phi)*(1+.014*cos(27*a+.45*sin(v*17)));
     return [.485*r*sin(a)-.056*v*v,.357*sin(phi)-.016+.008*r*sin(a)+.096*r*cos(a),.428*r*cos(a)-.037*v*v]
   },(u,v)=>tint(0xd04b42,.85+.104*cos(T*u*27+.45*sin(v*17))+.046*ease(v*5)));
   g.surface(248,24,(u,v)=>{
     const a=T*u,b=T*v,r=.042*cos(b)+.0037*cos(56*a+.75*sin(b))+.0011*cos(112*a);
     return [(.466+r)*sin(a),.023+.086*sin(b)+.118*cos(a)+.005*sin(a),(.406+r)*cos(a)]
   },(u,v)=>tint(0xd44841,.84+.12*cos(56*T*u+.75*sin(T*v))+.04*sin(T*v)));
   g.tube(sample(132,u=>[.497*sin(T*u),.074+.118*cos(T*u)+.005*sin(T*u),.436*cos(T*u)]),.007,'#df6050',8)
 });
 cap.setLocalEulerAngles(0,0,9);
 part('帽顶毛球',cap,-.124,.353,-.049,'fur',g=>{
   g.surface(64,46,(u,v)=>{
     const a=T*u,b=PI*(v-.5),k=.139+.006*sin(a*14+sin(17*b))*cos(b*22)+.003*sin(a*9+b*12);
     return [k*cos(b)*sin(a),k*sin(b),k*cos(b)*cos(a)]
   },'#fff0d7');
   for(let i=1;i<145;i++){
      const h=1-2*i/145,q=sqrt(1-h*h),a=i*2.399963;
      g.ball(.124*q*sin(a),.124*h,.124*q*cos(a),.025,.025,.025,'#f9e6cb',8)
   }
 });
 return cap
}
function beak(part,head,z){
 const bill=part('蜜橘小嘴',head,0,-.074,z-.012,'plain',g=>{
    // Concave smile with a tongue and a rolled lower edge
    g.surface(40,19,(u,v)=>{
       const a=2*u-1,b=sqrt(max(0,1-a*a));
       return [.109*a,-.113*b**1.43*(1-v)+.024*v*b,.009+.045*b+.025*v*b]
    },(u,v)=>{
       const r=(u-.51)**2/.108+(v-.064)**2/.131;
       return hex(mix(0x752414,mix(0xf7795b,0xffa081,1-v*3),ease((1-r)*7)))
    });
    g.tube(sample(34,t=>{const a=sin((t-.5)*PI),b=cos((t-.5)*PI);return [.109*a,-.115*b**1.43,.011+.046*b]}),t=>.011+.005*sin(PI*t),'#ef831c',12)
 });
 part('翘起的喙尖',bill,0,0,0,'velvet',g=>{
    g.surface(52,30,(u,v)=>{
       const a=T*u,s=sin(PI*(v-.5)),r=cos(PI*(v-.5));
       return [.116*s,.04*r*sin(a)+.034*r*r-.014,.012+.066*r*cos(a)+.052*r*r]
    },(u,v)=>hex(mix(0xd8540a,0xffab31,ease(.43+.64*sin(T*u)))));
    g.ball(.027,.047,.098,.014,.005,.007,'#ffc565',14)
 });
 return bill
}
function pandaMouth(part,head,zface){
 part('栗子鼻子',head,0,-.069,zface(0,-.069)+.01,'velvet',g=>{
    g.surface(32,19,(u,v)=>{
       let b=PI*(v-.5),a=T*u,r=cos(b),h=sin(b);
       return [.046*r*sin(a)*(1+.25*h),.029*h,.031*r*cos(a)]
    },(u,v)=>hex(mix(0x3c201c,0x745144,v)));
    g.ball(-.014,.011,.025,.007,.003,.004,'#ae8373',10)
 });
 const lip=part('抿嘴笑',head,0,0,0,'felt',g=>{
    const point=(x,y)=>[x,y,zface(x,y)+.002];
    for(const j of S){
      g.tube(sample(22,t=>point(j*.091*t,-.114-.027*sin(PI*t)**.79+.008*t)),t=>.0032+.001*sin(PI*t),'#592d1a',10);
      g.ball(...point(.091*j,-.106),.005,.005,.005,'#732d16',10)
    }
    g.tube(sample(8,t=>point(0,-.081-.034*t)),.003,'#592d1a')
 });
 return lip
}
function winterScarf(doll,part,panda){
 const yarn=panda?0x98c9a1:0xffbe38;
 part(panda?'春芽围巾':'蜂蜜围巾',doll,0,0,0,'knit',g=>{
   for(const upper of [0,1]){
    const stitch=(u,v)=>cos(T*(u*47+.27*cos(T*v*8)));
    g.surface(282,34,(u,v)=>{
      let a=T*u,b=T*v,r=.071*cos(b)+.0028*stitch(u,v)+.0009*cos(T*v*9);
      return [(.349+r)*sin(a),.559+upper*.089+.013*cos(2*a)+(panda?(.022-.019*upper):.044)*sin(a)+.072*sin(b),(.309+r)*cos(a)]
    },(u,v)=>tint(yarn,.914+.057*stitch(u,v)+.043*cos(T*v*9)-.16*max(0,sin(T*v+.6))))
   }
   if(!panda)g.surface(94,34,(u,v)=>{
     const a=T*u,r=min(1,14*v,14-14*v)*(.096+.0035*cos(18*a+cos(T*7*v)));
     return [r*sin(a)-.028*v,-.29*v+.579,.309+.5*r*cos(a)+.006*sin(PI*v)]
   },(u,v)=>tint(yarn,.78+.16*v+.052*cos(T*u*18+sin(T*7*v))));
   g.group(panda?-.271:-.249,.557,panda?-.061:.179,-.52,()=>{
     g.surface(66,22,(u,v)=>{
       let a=T*u,r=min(1,13*v,13-13*v)*(.099+.002*cos(23*a));
       return [r*sin(a)-.121*v,-.251*v,.47*r*cos(a)+.044*v+.029*sin(PI*v)]
     },(u,v)=>tint(yarn,.8+.17*v+.03*sin(T*u*21)));
     for(let k=-2;k<=2;k++){
       const x=k*.035-.126;
       g.tube(sample(10,t=>[x-.036*t,-.24-.079*t,.04+.009*sin(4*t+k)]),t=>.016*min(1,4*(1-t))**.32,tint(yarn,.9+.04*(k%2)),10)
     }
   },0,.08)
 })
}
function makeWinter(ent,root,dev,panda){
 const kit=makePlushKit(ent,dev),{part}=kit;
 const name=panda?'团子':'小冰',doll=ent(name,root),head=ent(name+' · 圆脸',doll);
 const dark=panda?'#594343':'#534e65',cream='#ffe7cd';
 const xEye=panda?.19:.198,yEye=panda?-.022:-.018;
 const h=panda?.387:.397,arc=t=>sqrt(max(0,1-abs(t)**(t<0?2.75:2.04)));
 const width=t=>(panda?.479:.46)-.028*t+.038*exp(-(((t+.417)/.367)**2));
 const recess=(x,y)=>.021*local(abs(x)-xEye,y-yEye,.102,.096);
 function relief(x,y){
    let cheeks=.019*local(abs(x)-.308,y+.119,.128,.082);
    return cheeks-recess(x,y)+(panda?.049:.011)*local(x,y+.118,.151,.121)
 }
 function zface(x,y){
   const t=y/h;
   return .393*sqrt(max(0,arc(t)**2-(x/width(t))**2))+relief(x,y)
 }
 part(panda?'奶霜圆脸':'雪绒脸颊',head,0,0,0,'fur',g=>{
   g.surface(204,110,(u,v)=>{
      let a=T*(u-.5),t=sin(PI*(v-.5)),x=sin(a)*width(t)*arc(t),y=h*t;
      return [x,y,.393*arc(t)*cos(a)+max(0,cos(a))**2*relief(x,y)]
   },(u,v,[x,y,z])=>{
      let a=abs(x),f=ease(z*8),c=panda?0xffefdf:0x534f64;
      if(panda){
        const t=(y+.023)/.161,r=.141*(1-.175*t),edge=((a-.22+.055*t)/max(.025,r))**2+t*t;
        const patch=ease((1.125-edge)*4.2)*ease((y+.108-.13*(a-.194))/.029);
        c=mix(c,0x574349,patch*f);
        c=mix(c,0xd7b6a4,.62*local(a-.318,y-.226,.096,.087))
      }else{
        const up=(y+.13+.36*max(0,a-.226))/.341;
        const bib=min(((a-.19+.013*up)/.176)**2+up*up, (a/.363)**2+((y+.19)/.188)**2);
        c=mix(c,0xffe8d2,ease((1.09-bib)*6)*f)
      }
      c=mix(c,0xfb8177,.79*local(a-.305,y+.129,.097,.067)*f);
      c=mix(c,0x693326,.59*local(a-xEye,y-yEye-.009,.094,.077)*f);
      c=mix(c,0x99503d,.48*local(x,y+.11,.088,.039)*f);
      c=mix(c,0x975f3c,.35*ease((-y-.248)/.119));
      return hex(c)
   });
   if(panda)for(const j of S)g.group(j*.343,.241,-.06,j*.13,()=>{
      g.surface(38,26,(u,v)=>{
          const a=T*u,b=PI*(v-.5),r=cos(b),x=r*sin(a),y=sin(b),z=r*cos(a);
          return [.168*x,.176*y,.112*z-.046*max(0,z)**5]
      },(u,v,[x,y,z])=>hex(mix(0x654e50,0x302224,local(x,y,.092,.105))))
   })
 });
 const plant=panda?part('耳边冒芽',head,0,.344,.126,'fur',g=>{
    g.tube(sample(13,t=>[.011*t*t,.094*t,.012*t]),t=>.023-.013*t,'#789035');
    for(const j of S)g.group(.091*j,.106,.015,j*-.15,()=>{
       g.surface(32,25,(u,v)=>{
          const a=T*u,b=PI*(v-.5),r=cos(b),q=sin(b);
          return [.107*q,.054*r*cos(a)-.029*q*q,.043*r*sin(a)]
       },(u,v)=>hex(mix(0x7e9e38,0xb9d65a,.74*v)));
       g.tube(sample(25,t=>{const q=t*1.82-.91;return [.107*q,-.026*q*q,.041*sqrt(1-q*q)]}),.003,'#90b543',7)
    },0,.43*j)
 }):hat(head,part);
 const lips=panda?pandaMouth(part,head,zface):beak(part,head,zface(0,-.074));
 const eyes=plushEyes(kit,head,zface,{x:xEye,y:yEye,scale:panda?1.096:1.008,yaw:19,browX:panda?.179:.205,browY:panda?.201:.126,browColor:panda?'#5d4140':null,cheek:panda?'#fce8da':'#ffe1ce',blinkOffset:panda?.84:1.59});
 winterScarf(doll,part,panda);
 part('软绒外套',doll,0,0,0,'cloth',g=>{
   g.surface(104,44,(u,v)=>{
     const a=T*u,t=sin((v-.5)*PI),r=max(0,1-abs(t)**2.68)**.41*(1-.105*t);
     return [.334*r*sin(a),.39+.304*t,.304*r*cos(a)]
   },(u,v,[x,y,z])=>{
     const shaded=1-.21*ease((y-.35)/.21)-.13*ease((.24-y)/.13)-.09*abs(sin(T*u));
     if(panda)return tint(0xb7c886,shaded);
     const bib=ease((.247-abs(x)-1.2*(y-.346)**2)/.033)*ease(z*10);
     return tint(mix(0x53516c,0xffecd3,bib),shaded)
   });
   if(panda){
     g.box(0,.307,.301,.158,.108,.026,'#b7c185',.012);
     g.tube(sample(19,t=>[.16*(t-.5),.36,.313-.012*(t-.5)**2]),.006,'#94a364',8);
     for(const j of S){
       g.group(.111*j,.392,.296,.22*j,()=>{
         g.box(0,0,0,.085,.142,.028,'#9ca75a',.013);
         g.ball(0,-.015,.022,.035,.034,.012,'#97532c',20);
         g.ball(0,-.011,.027,.031,.032,.013,'#f7c05b',20)
       },0,-j*.14)
     }
     g.ball(0,.257,-.296,.082,.088,.079,'#fff1dc',24)
   }else g.ball(0,.229,-.282,.103,.068,.107,dark,20)
 });
 const badge=part('星星胸章',doll,-.18,.318,.278,'gloss',g=>{
   for(let k=0;k<5;k++)g.group(0,0,0,0,()=>g.ball(0,.022,0,.016,.031,.017,'#ffbd32',12),0,T*k/5)
 });
 
 const limbs=S.map(j=>{
   const foot=part(panda?'圆脚爪':'小蹼脚',doll,j*.149,.107,.034,panda?'fur':'velvet',g=>{
     if(panda){
       g.ball(0,.02,-.02,.124,.126,.132,dark,22);
       g.ball(0,-.009,.039,.137,.101,.155,dark,26)
     }else{
       g.ball(0,-.018,.022,.129,.082,.149,'#f3a032',26);
       for(const k of [-1,0,1])g.group(.063*k,-.043,.1,.23*k,()=>g.ball(0,0,0,.064,.055,.108,'#ffb343',20))
     }
   });
   const sleeve=part(panda?'奶油泡泡袖':'绒翼根部',doll,0,0,0,panda?'cloth':'fur',g=>{
     if(panda){
       g.ball(0,0,.15,.122,.116,.227,cream,28);
       g.ball(0,0,.263,.125,.12,.056,'#ead0ae',24);
       g.ball(0,0,.247,.131,.128,.054,'#ffe8c8',26);
       g.tube(sample(50,u=>[sin(u*T)*.115,cos(u*T)*.115,.28]),.009,'#f8debc',10)
     }else g.ball(0,0,.16,.084,.082,.205,dark,22)
   });
   const hand=part(panda?'捧茶爪':'抱脸翅膀',doll,0,0,0,'fur',g=>{
     if(panda){
       g.ball(0,.015,0,.114,.158,.104,dark,32);
       for(let i=-1;i<2;i++)g.ball(.049*i,.105-.017*abs(i),.016,.044,.068,.057,dark,18)
     }else g.surface(32,25,(u,v)=>{
       let b=PI*(v-.5),r=cos(b)*(1-.115*sin(b)),a=T*u;
       return [.111*r*sin(a),.218*sin(b),.092*r*cos(a)]
     },dark)
   });
   // Grip the stem with the right paw. It moves with the wrist, even mid-spin.
   if(panda&&j===1){
     const leaf=part('递给你一片新茶',hand,-.023,.155,.061,'felt',g=>sprig(g,0,0,0,-.115,.298,.081));
     leaf.setLocalEulerAngles(0,-9,0)
   }
   return {foot,sleeve,hand,j}
 });
 function animate(t,o){
   let {kind,time=10,close,active,service,star,gazeX=0,gazeY=0,talk=0,walk=0,urgent}=o;
   const pulse=k=>kind===k?sin(PI*sat(time/1.34)):0;
   const spin=pulse('spin'),confused=pulse('confused'),shy=pulse('shy'),wave=pulse('wave'),like=pulse('special');
   const happy=max(pulse('joy'),pulse('thanks')),sad=max(pulse('sad'),urgent?.47:0);
   const breath=sin(t*2.34),sway=sin(10*time)*like,step=sin(t*10.4)*walk;
   const hug=panda?like:0,dance=panda?0:sway;
   const turn=(close?(panda?5:21):5)-shy*(panda?24:38)+confused*13+2.1*sin(t*1.46)+3*sway;
   const jump=.074*spin+.054*happy*abs(sin(7*time));
   kit.detail(close||active);badge.enabled=!!star;
   doll.setLocalPosition(.045*dance,.008*breath+jump+.02*abs(step)+.019*abs(dance),0);
   doll.setLocalEulerAngles(0,kind==='spin'?360*ease(time/1.34):0,2.4*step+7*dance);
   head.setLocalPosition(.01*sin(t*1.29),1.024+.006*breath-.024*shy-.014*hug,0);
   head.setLocalEulerAngles((service?-9:close?-6:-16)+8*sad+6*hug+2*talk-4*gazeY+1.6*breath,
     1.8*sin(t*1.25)+gazeX*7+4*wave,turn);
   eyes(t,o);lips.setLocalPosition(0,panda?-.004*talk:-.074-.008*talk,panda?.002*talk:zface(0,-.074)-.012);
   plant.setLocalEulerAngles(0,0,panda?4*sin(2.33*t)+13*sway+5*step:1+1.6*sin(2.43*t)+2*dance);
   for(const {foot,sleeve,hand,j} of limbs){
     foot.setLocalPosition(.145*j,.103+.064*max(0,step*j)+.017*max(0,dance*j),.039+step*j*.074);
     foot.setLocalEulerAngles(17*step*j,9*j,j*(spin*12+happy*15));
     const lift=wave*(j<0?1:0);
     let x=panda?.143:.131,y=(panda?.526:.578)+.009*breath,z=panda?.425:.42,a=panda?47:32;
     function pose(f,X,Y,Z,A){x=lerp(x,X,f);y=lerp(y,Y,f);z=lerp(z,Z,f);a=lerp(a,A,f)}
     pose(shy,.123,.626,.433,15);
     pose(hug,.108,.545+.015*sway,.479,22);
     pose(max(happy,spin),.526,.48+.169*happy,.132,-52);
     pose(sad,.331,.294,.176,127);
     pose(confused,j<0?.16:.281,j<0?.594:.42,.375,22);
     pose(abs(dance),.41,.453+.111*j*dance,.194,-42);
     pose(lift,.497+.057*sin(time*16),.715,.266,20*sin(time*16));
     hand.setLocalPosition(j*x,y,z);hand.setLocalEulerAngles(0,j*9,a*j);
     const base=.266*j,ax=j*(x+.055*sin(a/deg))-base,ay=y-.052*cos(a/deg)-.464,az=z-.059;
     sleeve.setLocalPosition(base,.464,.059);
     sleeve.setLocalEulerAngles(-atan2(ay,hypot(ax,az))*deg,atan2(ax,az)*deg,0);
     sleeve.setLocalScale(1,1,max(.63,hypot(ax,ay,az)/.352))
   }
 }
 return {doll,animate}
}
globalThis.makePanda=(ent,root,dev)=>makeWinter(ent,root,dev,true);
globalThis.makePenguin=(ent,root,dev)=>makeWinter(ent,root,dev,false);
})();
