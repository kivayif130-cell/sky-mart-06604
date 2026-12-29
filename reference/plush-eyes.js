// Eye sockets sit on each toy's own face. Only the blink mechanics and glass are shared.
globalThis.plushEyes=function({part,ent},head,zface,{
 x:dx=.211,y:dy=.004,scale=1,yaw=21,lashes=false,browY:by=.181,browX:bx=.219,
 browColor='#66361e',wink=0,cheek=null,blinkOffset=0
}={}){
 const {PI,sin,cos,sqrt,min,max,abs,pow}=Math,T=PI*2;
 const clamp=t=>max(0,min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t));
 function mix(a,b,t){
   t=clamp(t);let k=0;
   for(let i of [16,8,0])k=(k<<8)+Math.round(((a>>i)&255)*(1-t)+((b>>i)&255)*t);
   return k
 }
 const hex=n=>'#'+n.toString(16).padStart(6,'0');
 const sample=(count,f)=>Array.from({length:count+1},(_,i)=>f(i/count));
 const eyes=[-1,1].map(j=>{
   const socket=ent('眼窝',head);
   socket.setLocalPosition(j*dx,dy,zface(dx,dy-.004)-.0095*scale);
   socket.setLocalEulerAngles(-3,j*yaw,0);
   socket.setLocalScale(scale,scale,scale);
   const open=ent('睁眼',socket);
   const bury=(x,y)=>cheek?.034*ease((-y-.047+.008*(x/.085)**2)/.024):0;
   const eyeDepth=(x,y)=>.041*sqrt(max(.001,1-(x/.084)**2-(y/.078)**2))-bury(x,y);
   part('眼白和眼睑',open,0,0,0,'plain',g=>{
      g.surface(56,32,(u,v)=>{
        const a=T*u,b=PI*(v-.5);
        let x=.085*sin(a)*cos(b),y=.078*sin(b);
        return [x,y,.041*cos(a)*cos(b)-bury(x,y)]
      },(u,v,[x,y])=>hex(mix(0xfff3e7,0xc2977e,.91*ease((y-.015)/.062))));
      g.tube(sample(36,t=>{let a=-.255+(PI+.51)*t;return [.084*cos(a),.079*sin(a),.008+.009*sin(a)]}),
        t=>.0035+.0089*sin(PI*t),'#422314',12);
      if(lashes)for(let i=0;i<3;i++){
         const a=.14+i*.43;
         g.tube(sample(10,t=>[j*(.08*cos(a)+(.043-.01*i)*t),.077*sin(a)+.01*t+.023*t*t,.013-.009*t]),t=>.010*(1-t*t)+.0007,'#422116',9)
      }
   });
   if(!cheek)part('笑肌',open,0,0,0,'fur',g=>{
      g.surface(36,14,(u,v)=>{
         let x=.086*(2*u-1),y=-.097+v*(.034+.012*(x/.086)**2);
         return [x,y,eyeDepth(x,y)+.0066-.022*(1-v)**2]
      },(u,v)=>hex(mix(0xb5704a,0xd58a5a,v*.61)))
   });
   const iris=part('焦糖色眼珠',open,0,0,0,'gloss',g=>{
      const surface=(u,v)=>{
        let a=-T*u,x=.065*v*cos(a)-j*.0125,y=.071*v*sin(a)-.0015;
        return [x,y,eyeDepth(x,y)+.0102-.009*v*v]
      };
      g.surface(64,28,surface,(u,v,[x,y])=>{
         let c=mix(0x311911,0xab572c,clamp(.212-y*10+.06*sin(u*43*T)+.07*cos(u*28*T)));
         c=mix(c,0x351811,.86*ease((v-.826)*5.7));
         const irisColor=mix(0x2c1c17,c,ease((v-.567)*12));
         return hex(mix(irisColor,0xb69588,.23*ease((y+.01)/.022)*(1-ease((v-.63)*3))))
      });
   });
   part('眼里映着云朵',iris,0,0,0,'plain',g=>{
     g.ball(.015-j*.0125,.021,.049,.0155,.0155,.0075,'#fffdfb',22);
     g.ball(-.03-j*.009,-.036,.036,.0034,.0034,.003,'#d99f5d',12)
   });
   const shut=part('笑眼',socket,0,0,0,'felt',g=>{
      g.tube(sample(24,t=>{let x=.16*(t-.5);return [x,.032*sin(PI*t)-.014,.021-.012*(2*t-1)**2]}),t=>.003+.013*sin(PI*t)**.65,'#432113');
      if(wink===j)for(let k=0;k<2;k++)g.tube(sample(10,t=>[j*(.047+.043*t+.01*k),.014-.013*k+.021*t*t,.014-.011*t]),t=>.009*(1-t)+.001,'#432113',9)
   });
   const brow=browColor&&part('弯眉',head,bx*j,by,zface(bx,by)+.003,'felt',g=>{
       g.tube(sample(24,t=>{
          let x=.109*(t-.5),y=.019*sin(PI*t)-.033*(t-.48);
          return [j*x,y,zface(bx+x,by+y)-zface(bx,by)]
       }),t=>.003+.012*pow(sin(PI*t),.6)*(1.42-t),browColor,14)
   });
   return {open,shut,iris,brow,j}
 });
 return function eyeMotion(t,{kind,time=20,urgent,close,gazeX=0,gazeY=0}){
   const pulse=k=>kind===k?sin(PI*clamp(time/1.34)):0;
   const joy=pulse('joy'),thanks=pulse('thanks'),confused=pulse('confused'),wave=pulse('wave');
   const sad=max(pulse('sad'),urgent?.59:0),like=pulse('special'),bounce=max(joy,thanks);
   const blink=clamp((.088-abs(((t+.49+blinkOffset)%3.84)-2.81))/.075);
   for(const {open,shut,iris,brow,j} of eyes){
     const b=max(wink===j&&(close||like>.2)&&wave<.4&&!sad?1:0,blink,ease((max(joy,thanks)-.67)*4));
     open.enabled=b<.71;shut.enabled=!open.enabled;
     open.setLocalScale(1,1-.845*b-.16*sad,1);
     iris.setLocalPosition(.003*gazeX,.003*gazeY,0);
     if(!brow)continue;
     brow.setLocalEulerAngles(0,0,j*(26*confused-22*sad+6*wave));
     brow.setLocalPosition(bx*j,by+.007*like+j*.015*confused+.009*bounce,zface(bx,by)+.003)
   }
 }
};
