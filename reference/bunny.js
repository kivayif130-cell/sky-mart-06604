// 奶糖。耳朵、蝴蝶结和五官都跟随头部，抬手时能看到四颗粉色小肉垫。
globalThis.makeBunny=function(ent,root,dev){
 const kit=makePlushKit(ent,dev),{part}=kit;
 const doll=ent('奶糖',root),head=ent('奶糖 · 圆脸',doll),dress=ent('奶糖 · 雏菊裙',doll);
 const {sin,cos,PI,abs,exp,sqrt,min,max,atan2,hypot}=Math,T=2*PI,D=180/PI;
 const sat=t=>min(1,max(0,t)),smooth=t=>sat(t)**2*(3-2*sat(t));
 const mix=(x,y,t)=>x+(y-x)*t,gauss=(x,y,w,h)=>exp(-((x/w)**2+(y/h)**2));
 const hex=n=>'#'+n.toString(16).padStart(6,'0');
 function tint(c,d,t){
   let out=0;t=sat(t);
   for(let s of [16,8,0])out=256*out+Math.round(mix((c>>s)&255,(d>>s)&255,t));
   return out
 }
 const line=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n)),sides=[-1,1];
 const milk=0xffe4d9,coral=0xf37266,lilac=0xc699c9,cream=0xffedd9;
 const profile=t=>sqrt(max(0,1-abs(t)**(t<0?2.89:2.3)));
 const width=t=>.479-.026*t+.047*exp(-(((t+.415)/.422)**2));
 const depth=t=>.397-.022*t;
 // The nose, cheek dimples and the roots of the embroidered smile share one continuous face.
 function relief(x,y){
   const a=abs(x);
   return .019*gauss(a-.305,y+.121,.13,.096)-.025*gauss(a-.215,y+.014,.108,.094)
        +.027*gauss(x,y+.079,.103,.093)+.018*gauss(a-.04,y+.111,.039,.038)
        -.007*gauss(a-.084,y+.118,.022,.022)
 }
 function zface(x,y){
    const t=y/.39;return depth(t)*sqrt(max(0,profile(t)**2-(x/width(t))**2))+relief(x,y)
 }
 part('蜜桃脸颊',head,0,0,0,'fur',g=>{
   g.surface(124,76,(u,v)=>{
     const a=T*(u-.5),t=sin((v-.5)*PI),r=profile(t),x=width(t)*r*sin(a),y=.39*t;
     return [x,y,depth(t)*r*cos(a)+sat(4*cos(a))*relief(x,y)]
   },(u,v,[x,y,z])=>{
     const a=abs(x),f=sat(6*z);
     let c=tint(milk,0xe7bcb1,.43*smooth((-y-.209)/.15));
     c=tint(c,0xe8ada0,.52*gauss(a-.221,y-.28,.088,.083));
     c=tint(c,0xbd6f5d,.61*gauss(x+.27,y-.232,.136,.08)*f);
     c=tint(c,0xbf8d7b,.65*gauss(x+.01,y-.294,.09,.035)*f);
     c=tint(c,0xff867c,.72*gauss(a-.321,y+.144,.108,.064)*f);
     c=tint(c,0xff9892,.49*gauss(a-.316,y+.144,.072,.047)*f);
     c=tint(c,0x864932,.83*gauss(a-.215,y-.011,.088,.077)*f);
     c=tint(c,0xb47456,.24*gauss(a-.226,y-.196,.073,.017)*f);
     c=tint(c,0xfff8e9,.55*gauss(x,y+.11,.123,.073)*f);
     c=tint(c,0xb3685e,.65*gauss(x,y+.076,.036,.021)*f);
     c=tint(c,0x9d604c,.32*gauss(a-.083,y+.116,.014,.017)*f);
     const smile=-.119-.022*sin(PI*sat(a/.083));
     c=tint(c,0xaf6952,.32*gauss(y-smile,max(0,a-.076),.011,.016)*f);
     return hex(c)
   });
   for(const [x,y,z,r,a,b,c] of [[-.052,.345,.139,.91,.034,.062,.038],[.029,.351,.138,-.96,.033,.061,.035],[.006,.309,.209,.94,.042,.069,.046],[-.063,.304,.21,.83,.038,.06,.039]]){
      g.group(x,y+.021,z+.011,.05,()=>g.ball(0,0,0,a,b,c,'#ffede3',18),-.06,r)
   }
 });
 const eyeAnimate=plushEyes(kit,head,zface,{x:.225,y:-.024,yaw:22,scale:1.087,lashes:true,browX:.226,browY:.197,browColor:'#955c42',cheek:'#ffe3dc',blinkOffset:.723});
 part('粉色鼻尖',head,0,-.065,zface(0,-.065)+.005,'velvet',g=>{
   g.surface(30,18,(u,v)=>{
     const a=T*u,y=sin(PI*(v-.5)),r=sqrt(1-y*y);
     return [.038*(1+.25*y)*r*sin(a),.022*y,.021*r*cos(a)]
   },(u,v)=>hex(tint(0xe4786d,0xff968d,v)));
   g.ball(.011,.009,.018,.006,.003,.002,'#ffd2bb',10)
 });
 const smile=part('细线微笑',head,0,0,0,'plain',g=>{
   const stitch=(x,y)=>[x,y,zface(x,y)+.0046];
   g.tube(line(14,t=>stitch(0,-.075-.044*t)),.0028,'#76402e',8);
   for(const j of sides)g.tube(line(22,t=>stitch(j*.083*t,-.117-.023*sin(PI*t)**.74+.004*t)),t=>.0034+.0009*sin(PI*t),'#633322',9)
 });
 const pout=part('小小委屈',head,0,0,0,'plain',g=>{
   g.tube(line(18,t=>{const x=.11*(t-.5),y=-.135+.014*sin(PI*t);return [x,y,zface(x,y)+.0048]}),.004,'#673727',9)
 });
 // A rounded concha with a soft raised lip and a recessed pink centre.
 const ears=sides.map(j=>part('会蹦的耳朵',head,j*(j<0?.247:.154),.222,-.048,'fur',g=>{
    g.surface(52,42,(u,v)=>{
       const a=-T*u,b=PI*v,t=cos(b),r=sin(b),s=r*sin(a);
       const bulge=t>0?.046*exp(-(((r-.77)/.189)**2))-.075*exp(-((r/.621)**4)):0;
       return [(j<0?.219:.192)*r*cos(a)*(1+.207*s),.241+.275*s+(j<0?.022:0)*s,.105*t+bulge+.018*s*s]
    },(u,v)=>{
       if(v>=.5)return hex(milk);
       const r=sin(PI*v);
       let c=tint(0xffad9f,0xde7268,smooth((r-.32)*3.6)*.72);
       return hex(tint(c,milk,smooth((r-.54)*6.5)))
    })
 }));
 // Pleated satin loops with darted tips. Both ribbons trail below the left ear.
 const bow=part('珊瑚色蝴蝶结',head,-.301,.393,.19,'cloth',g=>{
   g.group(.029,-.02,-.085,-.26,()=>g.ball(0,0,0,.054,.05,.094,'#d6564e',18),-.29);
   for(const j of sides){
     g.group(0,0,0,-.12,()=>{
       g.surface(36,28,(u,v)=>{
         const a=-T*u,q=sin(PI*(v-.5)),t=(q+1)*.5;
         const k=max(0,1-abs(q)**3.9)**.44;
         const y=k*(.059+.09*t)*sin(a),z=k*cos(a)*(.06+.016*t);
         const crease=.031*exp(-(((y-.018*j)/.025)**2))*(1-t);
         return [j*(.017+.261*t),j*y+.012*t*t,z-crease]
       },(u,v,[x,y])=>hex(tint(coral,0x9d3429,.65*gauss(y-.012,abs(x)-.056,.024,.104)+.52*(1-sat(v*4)))))
     })
   }
   for(const j of sides){
     g.surface(26,30,(u,v)=>{
       const a=-T*u,s=sin(a),w=.047+.029*v;
       return [-.291*v-.027*sin(PI*v)+j*.084*v+s*w*.83,
               -.36*v+.082*(1-j)*v-.573*s*w+.012*v**9*abs(s),
               -.005+.045*sin(PI*v)-.014*v+.023*cos(a)*sqrt(1-v**16)+.018*s+.015*j]
     },(u,v)=>hex(tint(0xdb544d,coral,.31+.61*v)))
   }
   g.group(0,0,.018,0,()=>{
     g.surface(28,20,(u,v)=>{
        const a=T*u,t=sin(PI*(v-.5)),r=(1-abs(t)**3.4)**.39;
        return [.063*r*sin(a),.076*t,.077*r*cos(a)+.005*cos(a*6)]
     },'#f47868')
   },0,.06)
 });

 // The gathered skirt widens downwards. Its piping and inner lining follow the same hem.
 function skirt(a,v){
   const p=1-v,w=.294+.124*p**.77+.014*sin(PI*p);
   const rip=(.009+.01*p)*cos(21*a+.37*sin(4*a)+.244*p);
   return [(w+rip)*sin(a),.192+.213*v+p*.009*sin(7*a),(.862*w+rip)*cos(a)]
 }
 part('丁香紫裙摆',dress,0,0,0,'cloth',g=>{
   g.surface(68,34,(u,v)=>{
     const a=T*u,t=sin((v-.5)*PI),r=max(0,1-abs(t)**3.5)**.44;
     return [(.294-.022*t)*r*sin(a),.48+.244*t,.26*r*cos(a)]
   },(u,v,[x,y,z])=>{
     const f=sat(z*6);
     return hex(tint(lilac,0x724a75,.32*smooth((y-.505)*10)+.35*gauss(x-.02,y-.462,.072,.058)*f+.24*gauss(abs(x)-.27,y-.51,.055,.142)))
   });
   g.surface(148,17,(u,v)=>skirt(u*T,v),(u,v)=>hex(tint(0xb381bb,0xd8add5,.56+.25*cos(21*u*T+.37*sin(4*u*T)+.244*(1-v))-.35*v**8)));
   g.tube(line(148,t=>skirt(t*T,0)),.009,'#ac7bb4',8);
   g.tube(line(86,t=>skirt(t*T,1)),.006,'#bb89bb',8);
   g.surface(148,5,(u,v)=>{
      const [x,y,z]=skirt(-u*T,0);
      return [x*(1-.98*v),y+.05*v,z*(1-.98*v)]
   },'#a777a5')
 });
 part('镂空花边与翻领',dress,0,0,0,'cloth',g=>{
   g.ball(0,.7,-.006,.234,.115,.217,hex(cream),28);
   g.ball(0,.665,-.033,.26,.054,.217,'#ffe7d9',32);
   for(const j of sides){
     g.group(j*.084,.65,.197,j*.29,()=>{
       g.ball(0,0,0,.092,.089,.028,hex(cream),32);
       for(let k=0;k<9;k++){
         const a=(.06+.111*k)*PI,x=.09*cos(a),y=-.086*sin(a);
         g.tube(line(14,t=>[x+.013*cos(T*t),y+.013*sin(T*t),-.001]),.0056,'#ffe7da',7)
       }
       g.tube(line(32,t=>[.083*cos(PI*t),-.081*sin(PI*t),.011]),.0025,'#fffbef',8)
     },-.515,.13*j)
   }
 });
 part('八瓣雏菊',dress,.019,.473,.264,'felt',g=>{
   for(let i=0;i<8;i++){
     const a=T*i/8;
     g.group(.045*sin(a),.045*cos(a),0,0,()=>g.ball(0,0,0,.019,.032,.016,'#fff0db',16),-.04,-a)
   }
   g.ball(0,0,.016,.032,.032,.023,'#f6b32e',20)
 });
 const star=part('星星胸针',dress,-.148,.467,.225,'gloss',g=>{
   for(let i=0;i<5;i++){
     const a=T*i/5;
     g.group(.023*sin(a),.023*cos(a),0,0,()=>g.ball(0,0,0,.017,.031,.014,'#ffc044',12),0,-a)
   }
   g.ball(0,0,.009,.029,.029,.017,'#ffe17b',16)
 });
 star.setLocalEulerAngles(0,-25,0);
 part('棉花糖尾巴',dress,0,.324,-.294,'fur',g=>{
   g.surface(34,22,(u,v)=>{
     const a=T*u,b=PI*(v-.5),r=.105+.005*sin(a*9)*cos(b*8)*cos(b);
     return [sin(a)*r*cos(b),r*sin(b),cos(a)*r*cos(b)]
   },'#fff4e9')
 });
 const limbs=sides.map(j=>{
   const foot=ent('小兔脚',dress);
   part('奶油短袜',foot,0,0,0,'fur',g=>{
     g.ball(0,.074,0,.104,.147,.11,hex(milk),20);
     g.ball(0,0,.058,.113,.079,.134,hex(milk),20)
   });
   part('珊瑚软鞋',foot,0,0,0,'cloth',g=>{
     g.ball(0,-.072,.054,.129,.041,.151,'#ffe8d4',24);
     g.ball(0,-.036,.055,.128,.064,.15,'#f78481',26);
     g.tube(line(16,t=>[(t-.5)*.22,.008+.047*sin(t*PI),.137]),.013,'#f99d9e',9);
     g.ball(.105*j,.029,.13,.015,.016,.018,'#fce7bc',12)
   });
   const sleeve=part('抽褶泡泡袖',dress,0,0,0,'cloth',g=>{
     g.surface(60,24,(u,v)=>{
       const a=T*u,t=sin(PI*(v-.5)),r=(.146+.007*sin(10*a+1.2*t)*t**2)*max(0,1-abs(t)**2.4)**.44;
       return [r*sin(a),-.092+.176*t,r*cos(a)]
     },(u,v)=>hex(tint(0x9d6aaa,0xcda1cd,.69+.18*sin(T*10*u)+.11*sin(v*PI))));
     const flounce=(u,v)=>{
        const a=T*u,r=.1+v*(.033+.009*cos(11*a));
        return [r*sin(a),-.185-.054*v+.01*sin(11*a)*v,r*cos(a)]
     };
     g.surface(88,9,(u,v)=>flounce(1-u,v),'#d2a3cd');
     g.tube(line(88,t=>flounce(t,1)),.006,'#e7c0dc',7)
   });
   const arm=part('短绒前臂',dress,0,0,0,'fur',g=>{
     g.surface(28,19,(u,v)=>{
        const a=T*u,t=sin(PI*(v-.5)),r=(.105+.005*t)*max(0,1-abs(t)**3.03)**.41;
        return [r*sin(a),-.101+.182*t,r*cos(a)]
     },(u,v)=>hex(tint(milk,0xd7998b,.45*smooth((v-.6)*3))))
   });
   const paw=part('奶糖小爪',dress,0,0,0,'fur',g=>{
     g.ball(0,0,0,.123,.114,.093,hex(milk),29);
     if(j>0)g.ball(0,.04,-.026,.121,.101,.077,hex(milk),24);
     for(let i=0;i<4;i++){
       const a=(i-1.5)*.807;
       g.ball(.101*sin(a),.096*cos(a),-.001,.047,.051,.061,hex(milk),16)
     }
   });
   part('草莓色肉垫',paw,0,0,0,'velvet',g=>{
     g.ball(0,-.01,.082,.053,.05,.016,'#ff9286',22);
     for(let i=0;i<4;i++){
       const a=(i-1.5)*.807;
       g.ball(.098*sin(a),.096*cos(a),.059,.025,.024,.014,'#ff9e91',15)
     }
   });
   return {j,foot,sleeve,arm,paw}
 });

 function aim(obj,a,b,size){
    const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],r=hypot(x,y);
    obj.setLocalPosition(...a);
    obj.setLocalEulerAngles(-atan2(z,r)*D,0,atan2(x,-y)*D);
    obj.setLocalScale(1,max(.68,hypot(r,z)/size),1)
 }
 function animate(t,o){
   const {active,close,service,walk=0,talk=0,urgent,kind,time=20,gazeX=0,gazeY=0}=o;
   const pulse=k=>kind===k?sin(PI*sat(time/1.34)):0;
   const joy=pulse('joy'),thanks=pulse('thanks'),shy=pulse('shy'),confused=pulse('confused'),spin=pulse('spin');
   const sad=max(pulse('sad'),urgent?.59:0),hop=pulse('special'),wave=pulse('wave');
   const breath=sin(t*2.49),stride=sin(t*10.5)*walk,swing=sin(16*time),pop=hop*max(0,sin(time*10-.85));
   kit.detail(close||active);
   star.enabled=!!o.star;
   doll.setLocalPosition(0,.006*breath+.021*abs(stride)+.067*spin+.078*joy+.071*pop,0);
   doll.setLocalEulerAngles(0,kind==='spin'?360*smooth(time/1.34):0,1.6*stride+2*wave*swing);
   dress.setLocalEulerAngles(0,(close?9:3)+sin(t*1.68)*1.5+4*stride,0);
   const tilt=(close?14:7)+1.4*sin(t*1.34)-27*shy+4*confused+3*hop*swing-6*spin;
   const yaw=(close?10:1)+1.8*sin(t*1.27)+7*gazeX-8*shy+4*wave;
   const pitch=(service?-10:close?-6:-15)-1.3*breath-4*gazeY+11*thanks+9*sad+3*hop*swing+2*talk;
   head.setLocalPosition((close?.019:0)+.005*sin(t*1.55)-.014*shy,1.019+.005*breath-.014*sad,0);
   head.setLocalEulerAngles(pitch,yaw,tilt);
   eyeAnimate(t,o);
   smile.enabled=sad<.44;pout.enabled=!smile.enabled;
   smile.setLocalPosition(0,-.004*talk,.001*talk);
   for(const [i,j] of sides.entries()){
      const flap=hop*(14*sin(time*14+j*.76)+4*pop)+joy*10+sad*17;
      ears[i].setLocalEulerAngles(2*sin(t*2.27+j)+13*hop*swing+14*shy+9*sad,j*6,(j<0?-20:-48)-j*(flap+2.8*sin(t*2.58+j)+6*confused))
   }
   bow.setLocalEulerAngles(-7+4*hop*swing,-15,20+1.25*breath+4*hop*sin(time*13));
   const greeting=(close?1:active?.71+.22*sin(t*2.5):0)*(1-sat(walk));
   for(const {j,foot,sleeve,arm,paw} of limbs){
      const rise=max(0,j*stride);
      foot.setLocalPosition(j*.139,.118+.084*rise,.044*j*stride);
      foot.setLocalEulerAngles(-18*rise+6*pop,j*(9+13*spin),4*stride);
      let x=.405+.009*sin(t*2+j),y=.301+.011*breath,z=.201+.085*j*stride,
          ex=.369,ey=.431,ez=.059+.012*j*stride,roll=-j*157,turn=j*153;
      function pose(k,X,Y,Z,E,F,G,R,A){
         x=mix(x,X,k);y=mix(y,Y,k);z=mix(z,Z,k);
         ex=mix(ex,E,k);ey=mix(ey,F,k);ez=mix(ez,G,k);
         roll=mix(roll,R,k);turn=mix(turn,A,k)
      }
      if(j<0){
        pose(greeting,.43,.746+.012*breath,.37,.33,.477,.163,36+3*sin(t*2.1),-12);
        pose(wave,.509+.072*swing,.804+.036*cos(time*16),.389,.445,.569,.151,24+25*swing,-15);
        pose(confused,.246,.606,.392,.34,.406,.15,90,-105)
      }else pose(greeting,.229,.448+.008*breath,.335,.345,.412,.125,-88,175);
      pose(spin,.615,.543,.091,.427,.51,.06,-j*97,j*42);
      pose(joy,.53,.763+.013*sin(time*14+j),.28,.453,.531,.14,-j*25,j*8);
      pose(hop,.514+.03*pop,.572+.131*pop,.226,.423,.501,.083,-j*45,j*18);
      pose(shy,.126,.503,.386,.328,.434,.146,j*23,j*148);
      pose(thanks,.114+.037*abs(swing),.527+.035*swing,.383,.347,.417,.149,j*34,j*108);
      pose(sad,.368,.282,.231,.326,.41,.084,-j*138,j*155);
      const elbow=[j*ex,ey,ez],palm=[j*x,y,z];
      aim(sleeve,[j*.244,.553,0],elbow,.228);
      aim(arm,elbow,palm,.222);
      paw.setLocalPosition(...palm);paw.setLocalEulerAngles(-5,turn,roll)
   }
 }
 return {doll,animate}
};

