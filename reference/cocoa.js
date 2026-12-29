// Cocoa's rounded, low-cheeked face uses the same moving rig in the shop and the portrait room.
globalThis.makeCocoa=function(ent,root,dev){
 const kit=makePlushKit(ent,dev),{part}=kit;
 const {PI,sin,cos,sqrt,hypot,min,max,abs,exp,pow}=Math,T=2*PI;
 const doll=ent('可可',root),head=ent('可可 · 圆脸',doll);
 const dress=cocoaOutfit(doll,kit);
 cocoaScarf(doll,kit);
 const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t));
 function mix(a,b,t){
   t=clamp(t);let k=0;
   for(let i of [16,8,0])k=(k<<8)+Math.round(((a>>i)&255)*(1-t)+((b>>i)&255)*t);
   return k
 }
 const hex=n=>'#'+n.toString(16).padStart(6,'0');
 const sample=(count,f)=>Array.from({length:count+1},(_,i)=>f(i/count));
 const local=(x,y,s,t)=>exp(-((x/s)**2+(y/t)**2));
 const arch=y=>sqrt(max(0,1-abs(y)**(y<0?2.88:2.36)));
 const width=y=>.47-.025*y+.052*exp(-(((y+.409)/.43)**2));
 const depth=y=>.4-.021*y;
 const rface=(x,y)=>.018*local(abs(x)-.309,y+.101,.135,.1)-.024*local(abs(x)-.205,y-.001,.098,.095);
 function zface(x,y){
    let l=y/.382;return depth(l)*sqrt(max(0,arch(l)**2-(x/width(l))**2))+rface(x,y)
 }
 const face=(u,v)=>{
    let a=(u-.5)*T,h=sin((v-.5)*PI),y=.382*h,r=arch(h),x=width(h)*r*sin(a);
    return [x,y,depth(h)*r*cos(a)+rface(x,y)*max(0,cos(a))**2]
 };
 const coat=0xb47450;
 part('绒面 · 面颊与鼻梁',head,0,0,0,'fur',g=>{
    g.surface(140,82,face,(u,v,[x,y,z])=>{
      let a=abs(x),f=clamp(z*5),c=mix(coat,0xbf7952,.48*ease((y+.165)/.41));
      c=mix(c,0x784432,.51*(1-ease((y+.34)/.115)));
      c=mix(c,0x653524,.42*local(a-.345,y-.24,.093,.082));
      c=mix(c,0x542919,.44*local(x+.031,y-.334,.126,.043)*f);
      c=mix(c,0xe67460,.78*local(a-.309,y+.092,.103,.058)*f);
      c=mix(c,0xf69677,.45*local(a-.321,y+.093,.052,.034)*f);
      c=mix(c,0x522615,.92*local(a-.211,y-.023,.097,.092)*f);
      c=mix(c,0x783920,.59*local(a-.217,y-.179,.067,.025)*f);
      c=mix(c,0x67331e,.98*local(x,y+.206,.217,.168)*f);
      return hex(c)
    });
    for(let side of [-1,1]){
       g.group(.37*side,.244,-.049,side*.24,()=>{
          g.surface(64,44,(u,v)=>{
            let a=-T*u,b=PI*v,r=sin(b),t=cos(b);
            return [.17*r*cos(a),.184*r*sin(a),.1*t+(t>0?.044*exp(-(((r-.72)/.24)**2))-.07*exp(-((r/.586)**4)):0)]
          },(u,v)=>{
             let r=sin(PI*v);if(v>.5)return '#b5714d';
             let c=mix(0xe7aa79,0x834325,ease((r-.4)/.175));
             return hex(mix(c,0xb8734d,ease((r-.575)/.265)))
          })
       },-.06,side*-.39)
    }
 });
 // Short swept cowlicks with a central parting and tapered ends.
 part('额前软毛',head,0,0,0,'fur',g=>{
    for(let [x,y,z,yaw,tilt,roll,a,b,c,col] of [
       [-.041,.381,.156,.09,.17,1.13,.034,.085,.041,'#b87049'],
       [.015,.381,.127,0,.3,.66,.034,.064,.039,'#bd7951'],
       [.067,.353,.119,0,.05,-.79,.026,.054,.033,'#bd784e'],
       [-.068,.342,.175,.05,.05,1.41,.033,.075,.038,'#af6944'],
       [-.056,.317,.223,.22,.17,.85,.041,.085,.044,'#bf7950'],
       [.001,.314,.245,.35,.32,.89,.04,.077,.042,'#bf764a']
    ])g.group(x,y,z,yaw,()=>g.ball(0,0,0,a,b,c,col,26),tilt,roll)
 });
 // Cream muzzle. The surface is dimpled at the ends of the smile.
 const snout=(x,y)=>{
    let t=(y+.149)/.179,r=.199-.006*t;
    let mound=.122*sqrt(max(0,1-(x/r)**2-t*t));
    return .347+.056*t+mound+.011*local(abs(x)-.049,y+.104,.047,.042)
        -.017*local(abs(x)-.099,y+.119,.017,.023)-.008*local(x,y+.201,.086,.058)
 };
 part('奶油色口鼻',head,0,0,0,'fur',g=>{
    g.surface(104,64,(u,v)=>{
       let a=T*(u-.5),t=sin((v-.5)*PI),x=sin(a)*(.199-.006*t)*sqrt(max(0,1-t*t)),y=.179*t-.149;
       return [x,y,cos(a)>=0?snout(x,y):.347+.056*t+.107*cos(a)*sqrt(max(0,1-t*t))]
    },(u,v,[x,y,z])=>{
       let c=mix(0xfac997,0xffd9af,ease((y+.239)/.227));
       c=mix(c,0xc17747,.96*local(x,y+.068,.064,.05));
       c=mix(c,0xa1512a,.84*local(abs(x)-.09,y+.122,.021,.027));
       c=mix(c,0xb96a40,.94*local(x,y+.166,.09,.074));
       return hex(c)
    })
 });
 const smile=ent('笑窝',head);
 function lip(u,v){
   let a=(u-.5)*2,x=.099*a,sy=sqrt(max(0,1-a*a));
   const y=-.115-(.133*(1-v)*sy**.97+.021*v*sin(PI*abs(a))**.72)+.007*a*a;
   return [x,y,snout(x,y)+.0062]
 }
 part('笑口与舌尖',smile,0,0,0,'plain',g=>{
   g.surface(60,32,lip,(u,v,[x,y])=>{
      let dark=mix(0x542112,0x8f3725,(1-v)*.76);
      let t=1-((x+.003)/.077)**2-((y+.234)/.068)**2;
      let rose=mix(0xd65e51,0xff9986,clamp((-y-.172)*12));
      rose=mix(rose,0xc64e46,local(x,y+.179,.005,.029)*.55);
      return hex(mix(dark,rose,ease(8*t)))
   });
   g.tube(sample(28,t=>{let y=-.061-.057*t;return [0,y,snout(0,y)+.003]}),t=>.004*(1-.3*t),'#804627',8);
   g.tube(sample(52,t=>lip(t,1)),t=>.0039*(1-.55*abs(2*t-1)),'#642815',8)
 });
 const pout=part('小小嘴',head,0,0,0,'plain',g=>{
    g.tube(sample(28,u=>{let x=(u-.5)*.105,y=-.149-.023*(2*u-1)**2;return [x,y,snout(x,y)+.002]}),.0055,'#60301b')
 });
 part('巧克力鼻头',head,0,-.051,.483,'velvet',g=>{
    g.surface(54,32,(u,v)=>{
      let y=sin(PI*(v-.5)),r=sqrt(1-y*y),a=T*u;
      return [.064*sin(a)*r*(1+.16*y),.04*y,.037*cos(a)*r]
    },(u,v)=>hex(mix(0x4a2a20,0x704639,.82*v)));
    g.group(.02,.018,.032,.35,()=>g.ball(0,0,0,.009,.0038,.003,'#cb977b',14),-.1,.21)
 });
 const eyeMotion=plushEyes(kit,head,zface);
 function animate(t,o){
   const {active,close,service,walk=0,talk=0,urgent,kind,time=20,gazeX=0,gazeY=0}=o;
   const pulse=k=>kind===k?sin(PI*clamp(time/1.34)):0;
   const joy=pulse('joy'),thanks=pulse('thanks'),shy=pulse('shy'),confused=pulse('confused'),spin=pulse('spin');
   const sad=max(pulse('sad'),urgent?.59:0),like=pulse('special'),wave=pulse('wave');
   const bounce=max(joy,thanks),breath=sin(t*2.54+.2),stride=sin(t*10.5)*walk;
   const tilt=(close?9.75:5)+1.45*sin(t*1.5)-25*shy+6*confused+2*like-6*spin;
   const yaw=(close?7:1)+1.7*sin(t*1.09)+gazeX*8-8*shy+5*wave;
   const pitch=(service?-10:close?-6:-16)-1.2*breath-5*gazeY+9*thanks+10*sad+3*like*sin(time*9)+2*talk;
   kit.detail(close||active);
   doll.setLocalPosition(0,.007*breath+.022*abs(stride)+.095*spin+.108*bounce*abs(sin(time*6.4)),0);
   doll.setLocalEulerAngles(0,kind==='spin'?360*ease(time/1.34):0,2.45*stride+1.75*wave*sin(time*11));
   head.setLocalPosition(.003+.006*sin(t*1.47)-.016*shy,1.06+.005*breath-.022*sad,0);
   head.setLocalEulerAngles(pitch,yaw,tilt);
   eyeMotion(t,o);
   smile.enabled=sad<.4;pout.enabled=!smile.enabled;
   const syllable=.0045*talk*(sin(16*t)-1);
   smile.setLocalPosition(0,syllable,-.32*syllable);
   dress(t,o)
 }
 return {doll,animate}
};
