// 可可 · 蜂蜜黄连帽衫。衣身、袋布和滚边共用同一处腹部曲面。
globalThis.cocoaOutfit=function(doll,{part}){
 const {sin,cos,abs,sqrt,hypot,atan2,min,max,PI}=Math,T=2*PI,deg=180/PI;
 const coat='#f2a633',rib='#f1a131',thread='#ffd17a',fur='#b6754e',rope='#ffe6c7';
 const sides=[-1,1],mix=(a,b,t)=>a+(b-a)*t,sat=x=>min(1,max(0,x));
 const line=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
 function value(hex,f){
   const c=parseInt(hex.slice(1),16);
   return '#'+[c>>16,c>>8&255,c&255].map(a=>min(255,Math.round(a*f)).toString(16).padStart(2,'0')).join('')
 }
 function belly(y){
   const t=(y-.395)/.258;
   return max(0,1-abs(t)**2.55)**.355*(1-.125*t)
 }
 function patch(s,t){
   const y=.186+.132*t+.007*s*s*(1-t),r=belly(y);
   const x=s*(.221-.051*t*t-.015*(1-t)**4);
   const z=.302*r*sqrt(max(0,1-(x/(.338*r))**2));
   return [x,y,z+.006+.007*(1-s*s)*sin(PI*t)]
 }
 part('蜂蜜色连帽衫',doll,0,0,0,'cloth',g=>{
   g.surface(68,38,(u,v)=>{
     const a=u*T,y=.395+.258*sin(PI*(v-.5)),r=belly(y);
     const fold=.003*sin(14*a+10*y)*sin(PI*v)**2+.003*cos(9*a-y)*sin(PI*v);
     return [(.338*r+fold)*sin(a),y,(.302*r+fold)*cos(a)]
   },(u,v,[x,y,z])=>{
     const contact=(a,b,w,h)=>Math.exp(-(((x-a)/w)**2+((y-b)/h)**2))*sat(7*z);
     const seams=.21*contact(.218,.417,.092,.14)+.135*contact(-.26,.46,.15,.195)
        +.27*contact(.006,.504,.23,.058)+.11*contact(Math.sign(x)*.09,.392,.024,.086);
     return value(coat,1-.155*sat((y-.397)/.116)-.13*sat((.258-y)/.12)-.095*abs(sin(u*T))**5-seams)
   });
   g.surface(28,12,(u,v)=>patch(2*u-1,v),(u,v)=>value('#f9ae3a',.94+.06*v));
   for(const v of [0,1]){
     g.tube(line(28,u=>patch(2*u-1,v)),.006,v?'#ffbb50':rib);
     for(let i=0;i<16;i++){
       const p=s=>patch((i+s)/8-1,v?.935:.07);
       g.tube([p(.21),p(.78)],.00145,thread,5)
     }
   }
   for(const j of sides){
     g.tube(line(16,v=>patch(j,v)),.008,'#ffb64a');
     // A slightly raised welt at each sloping side opening.
     g.tube(line(14,v=>patch(.945*j,v)),.0018,thread,6)
   }
   g.ball(0,.525,-.159,.337,.15,.218,'#df8d25',36);
   g.ball(0,.599,-.139,.366,.129,.262,coat,36);
   g.tube(line(88,u=>{
     const a=T*u,c=cos(a);
     return [.357*sin(a),.558-.046*max(0,c)**9-.025*sin(a*2),(.322+.061*max(0,-sin(a*2)))*c-.028*abs(sin(a))]
   }),u=>.034+.029*abs(sin(u*PI)),'#fcb03b',16)
 });
 // Narrow ribs have a rounded edge and fade into the knit at the ends.
 function band(g,y,rx,rz,h,n){
   g.surface(n*6,14,(u,v)=>{
     const t=sin((v-.5)*PI),a=T*u,k=1-.07*t**6+.012*cos(a*n)*(1-t**4);
     return [sin(a)*rx*k,y+h*t,cos(a)*rz*k]
   },(u,v)=>value(rib,.965+.028*cos(T*n*u)+.035*sin(PI*v)))
 }
 part('下摆罗纹',doll,0,0,0,'knit',g=>band(g,.177,.295,.266,.032,54));
 part('奶油色抽绳结',doll,0,0,0,'knit',g=>{
   for(const j of sides){
     const strand=t=>[j*(.083+.013*t+.004*sin(PI*t)),.557-.2*t,.284+.041*sat(t*4)+.012*sin(t*1.83)];
     g.tube(line(25,strand),.0185,rope,14);
     for(let i=0;i<2;i++)g.tube(line(46,t=>{
       const p=strand(t),a=T*4*t+i*PI;
       return [p[0]+.014*cos(a),p[1],p[2]+.014*sin(a)]
     }),.003,'#ffeace',6);
     const [x,y,z]=strand(1);
     g.ball(x,y-.009,z,.023,.026,.022,'#ffe1bb',16);
     g.tube(line(25,u=>[x+.019*sin(T*u),y+.005+.003*sin(T*u)*j,z+.017*cos(T*u)]),.011,rope);
   }
 });
 const pin=part('三星徽章',doll,-.16,.416,.282,'gloss',g=>{
   for(let i=0;i<5;i++){
     const a=T*i/5;
     g.group(.024*sin(a),.024*cos(a),0,0,()=>g.ball(0,0,0,.018,.032,.014,'#ffce53',12),0,-a)
   }
   g.ball(0,0,.009,.033,.033,.015,'#ffde74',16);
   g.ball(-.009,.013,.021,.009,.009,.004,'#fff7cc',10)
 });
 pin.setLocalEulerAngles(0,-27,12);
 part('绒球尾巴',doll,0,.247,-.257,'fur',g=>g.ball(0,0,0,.094,.094,.094,fur,26));
 const limbs=sides.map(j=>{
   const foot=part('小熊脚掌',doll,j*.143,.121,0,'fur',g=>{
     g.ball(0,.033,0,.119,.138,.118,'#a86442',24);
     g.surface(34,22,(u,v)=>{
       const a=T*u,t=sin((v-.5)*PI),r=max(0,1-abs(t)**2.55)**.43;
       return [.135*sin(a)*r,.102*t-.019,.058+.166*cos(a)*r]
     },(u,v)=>value(fur,.91+.09*sat(v*3)));
     g.ball(0,-.114,.043,.085,.01,.091,'#dc9b79',18);
     for(const x of [-1,0,1])g.ball(x*.058,-.098,.151-.013*x*x,.024,.013,.03,'#da936e',12)
   });
   // The quilted sleeve is split inside the elbow. Both ends overlap under
   // the fold, leaving a smooth silhouette even when the fist comes forward.
   const arm=part('泡泡袖',doll,0,0,0,'cloth',g=>{
     g.surface(34,26,(u,v)=>{
       const a=T*u,t=sin((v-.5)*PI),r=.142*max(0,1-abs(t)**3.7)**.46;
       return [r*sin(a),-.107+.224*t,r*cos(a)]
     },(u,v)=>value(coat,.91+.09*sin(PI*v)))
   });
   const sleeve=part('袖褶',doll,0,0,0,'cloth',g=>{
     g.surface(38,24,(u,v)=>{
       const a=T*u,t=sin((v-.5)*PI),r=(.152-.017*t*t)*max(0,1-abs(t)**3.6)**.44;
       const k=r*(1+.016*cos(9*a+3*t)*sat(.5-t));
       return [k*sin(a),-.056+.17*t,k*cos(a)]
     },(u,v)=>value(coat,.88+.12*sin(v*PI)))
   });
   const cuff=part('袖口罗纹',doll,0,0,0,'knit',g=>{
     band(g,0,.15,.15,.043,27);
     g.ball(0,-.027,0,.137,.021,.137,'#ca7622',24)
   });
   const fist=part('绒绒小拳头',doll,0,0,0,'fur',g=>{
     g.surface(42,26,(u,v)=>{
       const a=T*u,t=sin((v-.5)*PI),r=max(0,1-abs(t)**2.45)**.45;
       const side=max(0,-j*sin(a+.56*j))**3;
       const creases=side*(Math.exp(-((t-.33)**2)/.005)+Math.exp(-((t+.28)**2)/.005));
       return [(.128-.005*creases)*sin(a)*r,.132*t,(.115-.004*creases)*cos(a)*r]
     },(u,v)=>value(fur,.89+.11*sat((v-.14)*2)))
   });
   const thumb=part('大拇指',fist,j*.037,.045,-.014,'fur',g=>{
     g.surface(26,20,(u,v)=>{
       const a=T*u,t=sin((v-.5)*PI),r=.052*max(0,1-abs(t)**2.8)**.5*(1-.045*t);
       return [r*sin(a),.072+.108*t,r*cos(a)+.009*t*t]
     },(u,v)=>value(fur,.91+.09*sat(v*2)))
   });
   return {j,foot,arm,sleeve,cuff,fist,thumb}
 });
 function aim(e,a,b,len){
   const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],r=hypot(dx,dy);
   e.setLocalPosition(...a);
   e.setLocalEulerAngles(-atan2(dz,r)*deg,0,atan2(dx,-dy)*deg);
   if(len)e.setLocalScale(1,max(.73,hypot(r,dz)/len),1)
 }
 return function animate(t,{kind='',time=10,close=false,star=false,active=false,urgent=false,walk=0}={}){
   const pulse=k=>kind===k?sin(PI*sat(time/(k==='special'?1.8:k==='thanks'?1:1.34))):0;
   const wave=pulse('wave'),spin=pulse('spin'),joy=pulse('joy'),shy=pulse('shy');
   const thanks=pulse('thanks'),confused=pulse('confused'),sad=pulse('sad'),like=pulse('special');
   const stride=sat(walk)*sin(t*10.5),beat=sin(t*3.2),pop=like*(.62+.38*sin(time*10));
   const greet=close?1:active&&!urgent?.7+.3*sin(t*2):0;
   pin.enabled=!!star;
   for(const {j,foot,arm,sleeve,cuff,fist,thumb} of limbs){
     const rise=max(0,j*stride);
     foot.setLocalPosition(.143*j,.121+.083*rise,.059*j*stride);
     foot.setLocalEulerAngles(-15*rise+j*spin*16,8*j,3*stride);
     let x=.483+.007*sin(t*2+j),y=.201+.009*beat,z=.126+.086*j*stride;
     let ex=.396,ey=.382,ez=.043+.032*j*stride,up=0,twist=0;
     function pose(k,px,py,pz,ax,ay,az,lift=0,rotate=0){
       x=mix(x,px,k);y=mix(y,py,k);z=mix(z,pz,k);
       ex=mix(ex,ax,k);ey=mix(ey,ay,k);ez=mix(ez,az,k);
       up=mix(up,lift,k);twist=mix(twist,rotate,k)
     }
     if(j<0){
       pose(max(greet*(1-sat(walk)),like),.282+.012*pop,.64+.012*beat+.03*pop,.439+.037*pop,.419,.46+.017*pop,.225,1);
       const w=sin(time*17);
       pose(wave,.53+.078*w,.719+.035*cos(time*17),.286,.482,.523,.145,0,21*w)
     }
     pose(spin,.639,.479,.095,.454,.442,.045);
     pose(joy,.53,.748+.03*sin(time*13+j),.224,.486,.535,.102);
     pose(shy,.144,.48,.394,.343,.356,.182);
     pose(thanks,.119+.058*abs(sin(time*9)),.523+.042*sin(time*9),.427,.344,.382,.198);
     if(j<0)pose(confused,.223,.583,.405,.367,.387,.202);
     pose(sad,.382,.228,.203,.371,.384,.094);
     const elbow=[j*ex,ey,ez],palm=[j*x,y,z],wrist=elbow.map((a,i)=>mix(a,palm[i],.514));
     aim(arm,[j*.275,.509,0],elbow,.22);
     aim(sleeve,elbow,wrist,.166);
     aim(cuff,wrist,palm);
     fist.setLocalPosition(...palm);
     fist.setLocalEulerAngles(-5,6*j,twist+j*(9-10*up));
     thumb.setLocalPosition(j*(-.052+.089*up),.037+.008*up,.017-.031*up);
     thumb.setLocalEulerAngles(8,0,j*(114-126*up));
     thumb.setLocalScale(1,.5+.5*up,1)
   }
 }
};
