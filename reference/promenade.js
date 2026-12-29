// A counter looking out over the boardwalk. The floor is the guests' local Y=0.
globalThis.makePromenade=function(ent,model,shade){
 const root=ent('门口 · 云海栈桥');
 const {PI,sin,cos}=Math,tau=PI*2;
 const pine='#147f79',dark='#266b65',mint='#49bca1',wood='#bf7437',bread='#efb668',milk='#fff8d9',straw='#ff644b',gold='#ffc643';
 const sides=[-1,1];
 let g=new Geo();
 function batch(name,parent=root){
   const node=model(g,name,parent,false);
   g=new Geo();return node
 }
 const B=(...v)=>g.box(...v),O=(...v)=>g.ball(...v),C=(...v)=>g.cone(...v),R=(...v)=>g.rod(...v),G=(...v)=>g.group(...v);
 // Warm planks, staggered joints and a stitched round mat.
 B(0,-.113,0,22,.14,9,'#ce8949');
 for(let i=-9;i<=9;i++){
   const z=i*.468;
   B(0,-.053,z,22,.1,.463,['#f5c882','#ffd89b','#f6c285','#ffcf89'][(i+9)%4],.013);
   for(let j=-3;j<=3;j++)B(j*3.26+(.76*(i%4)),-.002,z,.013,.004,.43,'#da9e60')
 }
 C(0,.001,0,.948,.948,.016,wood,64);
 C(0,.01,0,.921,.921,.011,milk,64);
 C(0,.017,0,.876,.876,.01,'#3bb5a0',64);
 C(0,.023,0,.796,.796,.005,'#8edccc',64);
 for(let i=0;i<38;i++)G(0,0,0,i*tau/38,()=>B(0,.024,.831,.076,.006,.011,'#fff3bb'));
 // Fence and plants behind the queue.
 B(0,.244,-3.81,20,.4,.143,'#ebbf75',.024);
 B(0,.431,-3.81,20,.073,.213,milk,.031);
 for(let i=-18;i<=18;i++){
   B(i*.47,.29,-3.71,.112,.63,.16,milk,.047);
   O(i*.47,.633,-3.71,.098,.094,.098,i%2?milk:gold,12);
   B(i*.47,.531,-3.71,.122,.041,.193,bread,.017)
 }
 B(0,.488,-3.68,20,.102,.135,'#fff1ba',.03);
 for(let i=-15;i<=15;i++){
   const x=i*.53;
   O(x,.14,-3.43,.45,.186+.12*cos(i*4),.344,i%2?'#9bcf45':'#73be51');
   O(x-.17,.098,-3.22,.24,.135,.27,'#b9dc43')
 }
 batch('木平台和围栏');
 // Overhead canvas and scalloped trim.
 for(let i=-14;i<=14;i++){
   const col=i%2?'#fff6d4':'#ff6147';
   const x=i*.429;
   G(x,2.259,-2.53,0,()=>B(0,0,0,.432,.08,1.28,col,.021),-.28);
   B(x,2.087,-3.128,.43,.224,.12,col,.026);
   O(x,1.983,-3.128,.214,.157,.062,col,20);
   O(x,1.988,-3.066,.024,.024,.011,i%2?'#facf68':'#ffba7a',9)
 }
 B(0,2.246,-3.25,13,.208,.176,wood);
 for(let j of sides){
   const x=2.03*j;
   B(x,1.25,-3.198,.177,2.53,.172,pine,.046);
   for(let y of [.52,1.74,1.865])B(x,y,-3.198,.228,.074,.23,mint,.02);
   B(x,.188,-3.16,.285,.38,.295,dark,.045);
   R(x,1.39,-3.193,x-j*.6,2.085,-3.19,.052,pine);
   R(j*1.73,2,-3.11,j*1.73,1.56,-3.11,.011,wood);
   C(j*1.73,1.6,-3.11,.036,.037,.099,pine);
   O(j*1.73,1.518,-3.11,.095,.121,.095,'#fff0ac',14);
   C(j*1.73,1.573,-3.11,.116,.048,.085,straw,18)
 }
 batch('遮阳篷和吊灯');
 function bloom(x,y,z,sz,color){
   G(x,y,z,0,()=>{
     R(0,0,0,0,.21,0,.012,'#71a93d',7);
     for(let j of sides)G(j*.035,.084,0,0,()=>O(0,0,0,.037,.074,.027,'#a0cc45',9),0,-j*.73);
     for(let i=0;i<6;i++){
       let a=i*tau/6;
       G(.06*sin(a),.222+.06*cos(a),0,0,()=>O(0,0,0,.034,.063,.033,color,9),0,-a);
     }
     O(0,.222,.032,.049,.049,.034,'#ffac2b',10)
   },-.19,0,sz)
 }
 for(let j of sides){
   // Two banks of daisies keep the horizon visible between the posts.
   for(let i=0;i<11;i++)bloom(j*(.105+i*.176),.123+.058*sin(i*5),-3.17+.028*(i%3),.5+(i%4)*.12,[milk,'#ff9177',gold,milk][i%4]);
   G(2.36*j,0,-1.52,-j*.28,()=>{
     B(0,.23,0,.91,.445,.68,'#c16e38',.041);
     for(let i=0;i<3;i++)B(0,.121+.128*i,0,.96,.107,.699,'#ec9f51',.025);
     for(let i of sides)B(i*.448,.216,.34,.095,.449,.073,bread,.016);
     for(let i=-2;i<3;i++)for(let row=0;row<2;row++){
       O(i*.165,.48-row*.038,.22-row*.36,.196,.131,.155,row?'#95ba36':'#6aad48',11);
       bloom(i*.183,.46+row*.14,.19-row*.344,.79+(i%3)*.09,[milk,'#ff8594',gold,milk,'#ff735d'][i+2])
     }
   });
   batch('雏菊花箱')
 }
 // Shopping bag with folded gussets, rope handles, baguette and an apple.
 B(0,.153,0,.375,.3,.227,'#eab166',.026);
 B(0,.301,0,.391,.03,.242,'#ffdb92',.011);
 B(0,.316,0,.351,.009,.204,'#ad6934');
 for(let j of sides){
   B(.17*j,.152,.114,.019,.27,.007,'#ffd392');
   G(j*.041,.157,.122,0,()=>O(0,0,0,.046,.079,.012,straw,12),0,-j*.65);
   for(let i=0;i<10;i++){
     let a=i*PI/10,b=(i+1)*PI/10;
     R(.105*cos(a),.294+.126*sin(a),j*.123,.105*cos(b),.294+.126*sin(b),j*.123,.011,milk,7)
   }
 }
 G(-.079,.388,-.021,0,()=>{
   O(0,0,0,.068,.187,.054,'#ffca62',15);
   for(let i=0;i<3;i++)G(0,.028+.049*i,.045-i*.004,0,()=>O(0,0,0,.038,.012,.009,milk),0,.25)
 },0,.31);
 O(.104,.351,.015,.08,.077,.067,straw,16);
 O(.136,.42,.03,.047,.026,.024,'#83c645');
 const bag=batch('满满的纸袋');
 const dust=[];
 for(let i=0;i<9;i++){
   const color=[gold,'#ff6773',milk][i%3];
   if(i%3===1){
     for(let j of sides)G(.027*j,0,0,0,()=>O(0,0,0,.036,.061,.018,color,10),0,-j*.67)
   }else{
     for(let j=0;j<4;j++)G(0,0,0,0,()=>O(0,.026,0,.018,.054,.014,color,8),0,j*PI/2)
   }
   dust.push(batch('星光'))
 }
 // A front lip just under the player's field of view.
 B(0,-.12,1.83,18,.4,.82,wood,.056);
 B(0,.09,1.83,18,.105,.82,'#ffda8d',.044);
 B(0,-.088,2.225,18,.176,.068,'#25a590',.022);
 B(0,-.174,2.251,18,.025,.063,'#ffe6a2');
 const ledge=batch('柜台');
 function effects(t,x,y,z,r,drop,spark){
   bag.enabled=drop>0;
   if(drop){
     bag.setLocalPosition(x+r*.249,y+r*(.192+.038*sin(t*10)),z+.325*r);
     bag.setLocalScale(r*drop,r*drop,r*drop);
     bag.setLocalEulerAngles(-5,-12,6*sin(t*9))
   }
   for(let [i,particle] of dust.entries()){
     particle.enabled=spark>0&&spark<1;if(!particle.enabled)continue;
     const a=tau*i/dust.length,scale=sin(spark*PI)*r*(.72+.4*(i%2));
     particle.setLocalPosition(x+cos(a)*r*(.54+.4*spark),y+r*(.8+sin(a)*.52+spark*.56),z+.1);
     particle.setLocalEulerAngles(0,0,spark*137+i*49);particle.setLocalScale(scale,scale,scale)
   }
 }
 root.enabled=false;
 return {root,effects}
};
