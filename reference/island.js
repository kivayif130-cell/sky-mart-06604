// PlayCanvas diorama. No remote textures, models, telemetry or network calls.
globalThis.createIsland=function(canvas){
 const app=new pc.Application(canvas,{graphicsDeviceOptions:{alpha:true,antialias:true,preferWebGl2:true,powerPreference:'high-performance',preserveDrawingBuffer:false}});
 const dev=app.graphicsDevice,root=app.root;
 const {sin,cos,PI,abs,min,max,pow,sqrt}=Math,T=2*PI,D=PI/180;
 let seed=16285;function rnd(){return (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
 const pick=arr=>arr[Math.floor(rnd()*arr.length)];
 const ent=(name,parent=root)=>{let e=new pc.Entity(name);parent.addChild(e);return e};
 app.scene.ambientLight=new pc.Color(.745,.796,.867);
 const cam=ent('岛屿相机');
 cam.addComponent('camera',{projection:pc.PROJECTION_ORTHOGRAPHIC,clearColor:new pc.Color(0,0,0,0),nearClip:1,farClip:80,orthoHeight:5.6});
 cam.camera.toneMapping=pc.TONEMAP_LINEAR;cam.camera.gammaCorrection=pc.GAMMA_SRGB;
 const sun=ent('太阳');
 sun.addComponent('light',{type:'directional',color:new pc.Color(1,.92,.77),intensity:1.18,castShadows:true,shadowResolution:1536,shadowType:pc.SHADOW_PCF5,shadowDistance:41,normalOffsetBias:.027,shadowBias:.19,shadowIntensity:.84});
 sun.setEulerAngles(49, -37,0);
 const material=new pc.StandardMaterial();
 material.diffuseVertexColor=true;material.diffuse.set(1,1,1);material.specular.set(.025,.025,.025);material.gloss=.23;material.update();
 const model=(g,name,parent=root,shadows=true)=>{
    let e=ent(name,parent);let mi=new pc.MeshInstance(g.mesh(dev),material);
    e.addComponent('render',{meshInstances:[mi],castShadows:shadows,receiveShadows:true});return e
 };
 function graphic(w,h,draw){
    let a=document.createElement('canvas');a.width=w;a.height=h;
    draw(a.getContext('2d'),w,h);
    let tex=new pc.Texture(dev,{width:w,height:h,mipmaps:true,addressU:pc.ADDRESS_CLAMP_TO_EDGE,addressV:pc.ADDRESS_CLAMP_TO_EDGE,minFilter:pc.FILTER_LINEAR_MIPMAP_LINEAR,magFilter:pc.FILTER_LINEAR,anisotropy:4});
    tex.setSource(a);let m=new pc.StandardMaterial();
    m.useLighting=false;m.emissive.set(1,1,1);m.emissiveMap=tex;m.opacityMap=tex;m.opacityMapChannel='a';m.blendType=pc.BLEND_NORMAL;m.depthWrite=false;m.cull=pc.CULLFACE_NONE;m.update();return m
 }
 const plane=new pc.Mesh(dev);
 plane.setPositions([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]);plane.setUvs(0,[0,1,1,1,1,0,0,0]);plane.setNormals([0,0,1,0,0,1,0,0,1,0,0,1]);plane.setIndices([0,1,2,0,2,3]);plane.update();
 function label(mat,x,y,z,w,h,yaw=0,pitch=0,parent=root){
    let e=ent('贴花',parent);e.addComponent('render',{meshInstances:[new pc.MeshInstance(plane,mat)],castShadows:false,receiveShadows:false});
    e.setLocalPosition(x,y,z);e.setLocalScale(w,h,1);e.setLocalEulerAngles(pitch,yaw,0);return e
 }
 const shadowTex=graphic(96,96,c=>{let r=c.createRadialGradient(48,48,2,48,48,48);r.addColorStop(0,'#42211c96');r.addColorStop(.55,'#3a241856');r.addColorStop(1,'#312b2000');c.fillStyle=r;c.fillRect(0,0,96,96)});
 const shade=(x,z,w,d,y=.027,parent=root)=>label(shadowTex,x,y,z,w,d,0,-90,parent);
 function textBoard(text,color,weight=1000){
    return graphic(1024,256,c=>{c.textAlign='center';c.textBaseline='middle';c.font=weight+' 182px "Microsoft YaHei", "PingFang SC",sans-serif';c.lineJoin='round';c.lineWidth=5;c.fillStyle=c.strokeStyle=color;c.strokeText(text,512,139,990);c.fillText(text,512,139,990)})
 }
 let g=new Geo();
 const B=(...a)=>g.box(...a),O=(...a)=>g.ball(...a),R=(...a)=>g.rod(...a),C=(...a)=>g.cone(...a),G=(...a)=>g.group(...a);
 const milk='#ffefc5',white='#fff9e9',red='#ed4e35',flame='#ff7741',butter='#ffbd3d',honey='#eda346',wood='#ba6734',tan='#df9147',dark='#6a392c',teal='#158889',deep='#145563',glass='#67c3cc',navy='#204765',apple='#7fca32';
 // Tapered hanging sandstone, split into strata with a scalloped grass ledge.
 const N=42,edge=Array.from({length:N},(_,i)=>{let a=T*i/N,k=1+.019*cos(a*7)+.018*sin(a*3)+.018*rnd();return [5.85*k*sin(a),4.64*k*cos(a)]});
 let top=edge.map(([x,z])=>[x*.963,0,z*.963]);
 const layer=(r,y,jitter,cols)=>{
   let next=edge.map(([x,z])=>[x*r,y-rnd()*jitter,z*r]);
   for(let i=0;i<N;i++){let j=(i+1)%N;g.quad(top[i],next[i],next[j],top[j],pick(cols))}
   top=next;
 };
 for(let i=0;i<N;i++)g.quad([0,0,0],top[i],top[(i+1)%N],[0,0,0],'#abdc52');
 layer(1,-.13,.045,['#98d742','#a6dd46','#ade74f']);layer(1,-.33,.15,['#78c338','#86c939','#7cc638']);
 layer(.973,-.52,.08,['#57a33d','#60a038']);layer(.955,-.68,.2,['#976141','#a16a46']);
 layer(.90,-1.11,.24,['#ca8851','#d39356','#c8804a','#dea263']);layer(.79,-1.64,.38,['#a56850','#ba7951','#af6b44']);
 layer(.66,-1.92,.3,['#92614e','#985d47']);layer(.35,-2.65,.22,['#876050','#77514b']);layer(.01,-3,.08,['#72524a']);
 for(let i=0;i<N;i++){
   let [x,z]=edge[i];if(rnd()<.78)O(x*.959,-.39,z*.957,.22+rnd()*.3,.14+rnd()*.16,.26,pick(['#66ae36','#76bb32','#85c330']),8);
   if(i%4===1){let r=.34+rnd()*.32;C(x*.72,-1.84,z*.72,r*.26,r*1.42,.48+rnd()*.71,pick(['#91604b','#ae7657','#ad6949']),7)}
   if(i%5===2||i===1){for(let b=0;b<3;b++){let l=3+Math.floor(rnd()*6);for(let j=0;j<l;j++)O(x*(1-j*.022)+.18*(b-1)+.04*sin(j+b),-.23-j*.157,z*(1-j*.019)+.12*(b-1),.135,.155,.12,pick(['#459343','#479844','#62b330','#91cf38']),7)}}
 }
 // Brick paving and a landing stage.
 const brick=['#f7c579','#f9d797','#ffe1a3','#fbd08a'];
 for(let j=0;j<4;j++)for(let i=0;i<8;i++){
   let x=(i-3.5)*.81+(j%2)*.26;if(Math.abs(x)<3.2)B(x,.019,1.08+j*.56,.805,.085,.553,pick(brick),.043)
 }
 for(let j=0;j<3;j++)for(let i=0;i<3;i++)B((i-1)*.72+.1,.01,3.32+j*.48,.714,.085,.47,pick(brick),.04);
 for(let j=0;j<5;j++)B(.1,.02,4.48+j*.32,2.5,.15,.307,j%2?tan:'#eaa662',.035);
 for(let i of [-1,1])for(let j=0;j<2;j++){let x=.1+i*1.16,z=4.49+j*1.23;C(x,0,z,.113,.12,1,wood);C(x,.5,z,.13,.13,.07,milk);C(x,.28,z,.124,.125,.09,milk)}
 const lantern=(x,z)=>{
   C(x,.19,z,.17,.109,.38,deep);C(x,.98,z,.06,.055,1.58,teal);
   C(x,1.72,z,.19,.12,.12,deep);O(x,1.96,z,.21,.27,.21,'#ffe58b',12);C(x,2.205,z,.31,.08,.20,teal);O(x,2.33,z,.065,.1,.065,butter);
 };
 // Back fence, split rail, trees and little daisies.
 for(let s of [-1,1]){
   let last;
   for(let i=0;i<=11;i++){
    let a=1.03+i*.164,x=sin(a)*s*5.25,z=cos(a)*4.02;B(x,.32,z,.16,.72,.16,white,.028);
    C(x,.718,z,.119,.028,.125,milk,4);
    if(last)for(let y of [.24,.51])R(...[last[0],y,last[1]],x,y,z,.067,milk,7);
    last=[x,z]
   }
 }
 function tree(x,z,f,kind){
   shade(x,z,2*f,1.35*f);
   G(x,0,z,0,()=>{
    C(0,.78,0,.19,.118,1.56,wood,9);R(0,.78,0,.45,1.46,.05,.083,wood);R(0,1,0,-.4,1.57,.1,.09,wood);
    const leaf=kind?['#439e55','#54ba4b','#7dcc45','#9ada47']:['#70b638','#95cf2d','#b5de36','#c4e942'];
    O(-.36,1.76,0,.79,.89,.76,leaf[0],11);O(.37,1.93,.04,.8,.91,.76,leaf[1],12);O(-.04,2.42,-.04,.9,.99,.88,leaf[2],12);
    O(-.32,2.73,.19,.59,.63,.65,leaf[3],10);O(.03,1.89,.47,.69,.72,.6,leaf[1],12);
    if(!kind)for(let j=0;j<7;j++){
     let a=j*T/7,h=1.7+.78*rnd(),xx=sin(a),zz=cos(a)*.98;
     O(xx,h,zz,.125,.125,.125,'#ff8430',9);O(xx+.06,h+.12,zz,.1,.05,.054,'#298b48',7)
    }
   },0,0,f)
 }
 tree(-4.12,-.68,1.13,0);tree(-3.17,-2.26,.91,1);tree(3.36,-2.12,1.12,1);tree(4.55,-.54,.79,0);
 function bush(x,z,r){
   O(x,.14*r,z,r*.68,r*.69,.53*r,'#479f47',9);O(x+.39*r,.2*r,z+.13*r,.5*r,.52*r,.49*r,'#78bd38',9);O(x-.42*r,.21*r,z,.5*r,.61*r,.5*r,'#83c734',9)
 }
 for(let p of [[-4.42,.72,.84],[-4.63,1.3,.53],[4.47,.32,.69],[4.9,-1,.53],[-2.6,2.79,.5],[3.64,2.24,.55],[3.8,-1,.83],[-3.95,-1,.8]])bush(...p);
 for(let j=0;j<126;j++){
   let a=rnd()*T,r=.69+.238*rnd(),x=5.8*r*sin(a),z=4.6*r*cos(a);
   if((abs(x)<1.43&&z>0)||(abs(x)<3.3&&z<3.06)||(x>3&&x<4.38&&z<1.6))continue;
   if(j%3){let c=pick(['#6db336','#91c330','#cdeb60']);for(let k=-1;k<=1;k++)R(x,.02,z,x+k*.066,.08+rnd()*.13,z+.022,.024,c,4)}
   else {let h=.21+.11*rnd();R(x,0,z,x,h,z,.018,'#67af2e',6);
    let co=pick([white,white,'#ffcb21','#fb7662']);for(let k=0;k<5;k++)O(x+.069*cos(k*T/5),h+.06*sin(k*T/5),z-.03*sin(k*T/5),.057,.055,.041,co,6);
    O(x,h,z+.036,.058,.059,.05,'#ffad21',7)}
 }
 lantern(-3.8,1.9);lantern(3.15,2.96);
 model(g,'云屿 · 草地花园与木栈桥');g=new Geo();
 // The two foreground planters slide aside for a clear view of the queue.
 bush(-1.67,3.49,.54);bush(2.11,3.54,.44);
 const planters=model(g,'门口绿植');g=new Geo();

 // Shop: glazed cabinets, candy striped awning and a raised enamel sign.
 const awning=['#fa5539','#fff0ce'];
 B(0,.181,-.81,5.78,.27,3.82,'#ca8054',.1);
 B(0,.308,-.79,5.84,.175,3.81,milk,.078);
 B(0,1.57,-.99,5.46,2.54,3.3,'#ffe7b5',.084);
 B(0,.42,-.9,5.63,.24,3.52,teal,.057);
 B(0,.622,-.9,5.58,.17,3.46,butter,.024);
 B(.05,.152,1.21,2.02,.188,.46,'#c38659',.052);
 B(.05,.259,1.155,2.03,.106,.41,milk,.04);
 B(.05,.361,.994,1.82,.098,.42,'#47aea6',.04);
 B(.05,1.36,.747,1.43,2.06,.254,deep,.053);
 B(.05,1.34,.888,1.21,1.88,.05,'#4ba5ad',.03);
 B(.05,.603,.923,1.2,.39,.08,teal,.04);
 B(.05,1.385,.949,.067,1.94,.067,milk,.016);
 for(let x of [-.075,.175])B(x,1.28,1,.058,.32,.083,butter,.023);
 for(let x of [-.64,.744,-2.66,2.66])B(x,1.49,.799,.147,2.36,.21,'#fff7da',.034);
 for(let j of [-1,1]){
   let x=j*1.67;
   B(x,1.48,.725,1.83,1.67,.118,deep,.052);
   B(x,1.555,.79,1.734,1.43,.055,'#337283',.03);
   for(let h=0;h<3;h++){
     let y=.85+h*.445;
     B(x,y,.862,1.76,.075,.147,milk,.017);
     for(let m=0;m<7;m++){
       let a=x+(m-3)*.225,c=pick(['#ff8050','#ffc94c','#7ed6aa','#ff997d','#fef6bb','#46b0b9']);
       let H=.16+rnd()*.16;
       if(h===1){C(a,y+.18,.866,.067,.067,.26,c,7);C(a,y+.34,.866,.039,.04,.061,milk,7)}
       else {B(a,y+.04+H/2,.866,.165,H,.097,c,.024);B(a,y+.142,.92,.13,.041,.02,white)}
     }
   }
   B(x,1.52,.956,.069,1.55,.071,teal,.009);
   B(x,.751,.94,1.92,.099,.32,'#ffd085',.023)
 }
 for(let z of [-1.79,-.47]){
   B(2.744,1.557,z,.132,1.55,1.17,deep,.047);B(2.812,1.56,z,.042,1.385,1.02,glass,.018);
   B(2.84,1.6,z,.05,.063,1.11,milk);B(2.843,1.55,z,.051,1.40,.053,milk);
   B(2.852,.779,z,.23,.092,1.31,tan,.023);
   for(let j=0;j<2;j++)R(2.846,1.03,z+.44-.16*j,2.846,1.98,z-.07-.16*j,.038,'#abebdf',6)
 }
 B(0,2.566,-.92,5.91,.24,3.88,deep,.066);
 B(0,2.778,-.92,6.04,.252,3.93,'#25a399',.08);
 B(0,2.98,-.92,5.97,.224,3.88,'#73ddba',.064);
 B(0,3.066,-.92,5.65,.117,3.57,'#239d96',.042);
 for(let i=-11;i<=11;i++)B(i*.238,3.129,-.922,.045,.041,3.44,'#48bca9',.016);
 for(let i=0;i<17;i++){
   let x=(i-8)*.341;
   G(x,2.561,1.12,0,()=>B(0,0,0,.344,.151,1.012,awning[i%2],.022),.345);
   B(x,2.325,1.583,.345,.222,.135,awning[i%2],.026);
   R(x,2.226,1.512,x,2.226,1.659,.17,awning[i%2],16)
 }
 // Chimney, ventilator, striped windsock.
 B(-1.95,3.365,-1.718,.75,.65,.705,'#ffc171',.07);B(-1.95,3.72,-1.718,.85,.165,.797,red,.055);
 B(-1.95,3.8,-1.718,.599,.05,.57,'#7a4433',.014);
 for(let i=0;i<3;i++)B(-1.95,3.21+.136*i,-1.355,.49,.061,.026,wood,.01);
 B(1.87,3.296,-1.74,1.2,.39,.92,white,.061);
 C(1.87,3.493,-1.74,.366,.366,.041,deep,22);
 for(let j=-3;j<=3;j++)B(1.87+j*.081,3.53,-1.74,.029,.04,.665-abs(j)*.047,milk,.013);
 C(2.29,3.997,-2.199,.035,.035,1.89,white);O(2.29,4.917,-2.199,.078,.087,.078,butter);
 for(let i=0;i<6;i++)G(2.37+.17*i,4.68-.046*i,-2.199,0,()=>C(0,0,0,.216-i*.021,.196-i*.021,.194,awning[i%2]),0,-1.836);
 // Floating marquee with a cat logo.
 for(let i of [-1,1])B(i*1.65,3.22,.368,.112,.588,.112,deep,.023);
 B(.18,3.63,.44,4.60,1.082,.257,deep,.127);
 B(.18,3.69,.524,4.64,1.082,.252,white,.123);
 B(.18,3.69,.633,4.486,.949,.161,'#119789',.078);
 label(textBoard('浮岛便利店','#fff9dc'),.575,3.728,.723,3.36,.857);
 R(-1.858,3.689,.33,-1.858,3.689,.765,.754,'#fff8d7',32);
 R(-1.858,3.689,.75,-1.858,3.689,.803,.669,butter,32);
 G(-1.858,3.655,.85,0,()=>{
   for(let j of [-1,1]){C(j*.309,.287,0,.209,.03,.421,'#fff5d1',9);C(j*.307,.313,.052,.134,.019,.255,'#fc9780',7)}
   O(0,0,0,.527,.394,.213,'#fff5db',18);
   for(let j of [-1,1]){O(j*.189,.026,.203,.039,.058,.032,dark);O(j*.31,-.065,.168,.072,.043,.027,'#ff9981')}
   O(0,-.046,.222,.046,.033,.021,'#af5942');for(let i of [-1,1])R(0,-.074,.223,.063*i,-.111,.218,.016,dark,6)
 });
 // Sideways sunburst sign and a little clock.
 R(2.67,2.39,.528,3.515,2.39,.528,.056,deep);
 R(3.332,2.358,.44,3.332,2.358,.674,.39,red,24);R(3.332,2.358,.664,3.332,2.358,.684,.323,milk,24);
 R(3.332,2.358,.703,3.332,2.554,.703,.026,dark);R(3.332,2.358,.704,3.468,2.29,.704,.028,dark);
 O(3.332,2.358,.72,.043,.043,.034,red);
 // Produce boxes with miniature fruit.
 function crate(x,y,z,f){
  G(x,y,z,.18,()=>{
    B(0,.19,0,1,.35,.68,wood,.031);
    for(let i=0;i<3;i++)B(0,.105+i*.118,.35,1.018,.092,.055,tan,.013);
    for(let i of [-1,1])B(.442*i,.217,.38,.11,.428,.065,honey,.02);
    for(let i=-1;i<=1;i++)for(let k of [-1,1]){
      O(.287*i,.423,.147*k,.138,.145,.138,f,9);O(.287*i+.051,.568,.147*k,.081,.033,.049,'#5b9c30',7)
    }
  })
 }
 crate(-2.43,.09,1.52,'#e94731');crate(-1.404,.084,1.57,'#ffa923');
 // Sandwich board.
 G(1.725,.073,2.184,.22,()=>{
   for(let j of [-1,1])for(let x of [-.35,.35])R(x,.014,j*.26,x,1.099,0,.047,wood);
   G(0,.631,.116,0,()=>{
    B(0,0,0,.868,.87,.085,tan,.046);B(0,0,.056,.741,.734,.053,'#205d59',.022);
    for(let i=0;i<3;i++)B(-.076+i*.061,-.059-i*.094,.091,.403+i*.029,.024,.018,milk,.008);
    O(0,.184,.116,.155,.099,.038,'#ffba42');O(.04,.26,.135,.068,.04,.029,'#a6d950');
   },-.221)
 });
 // Red cylindrical postbox.
 C(-3.164,.295,2.484,.165,.096,.54,deep);C(-3.164,.829,2.484,.257,.257,.684,red,16);
 C(-3.164,1.167,2.484,.297,.263,.109,'#cb3428',18);O(-3.164,1.216,2.484,.266,.092,.263,red,14);
 B(-3.164,.969,2.735,.292,.086,.04,dark,.018);B(-3.164,.755,2.742,.237,.124,.038,milk,.019);
 // Little bench.
 G(3.98,0,1.28,1.18,()=>{
   for(let j of [-1,1])for(let k of [-1,1])B(j*.57,.23,k*.216,.095,.46,.095,teal,.02);
   for(let i=0;i<3;i++)B(0,.464,.21-i*.212,1.58,.079,.199,tan,.026);
   for(let j of [-1,1])B(j*.56,.69,-.275,.077,.619,.065,teal,.016);
   for(let j of [0,1])B(0,.739+.178*j,-.253,1.58,.15,.08,honey,.025)
 });
 model(g,'便利店 · 门廊与陈列');g=new Geo();
 // Each earned lantern stays lit on the awning across days and saved games.
 const lights=[];
 for(let i=0;i<7;i++){
    const x=(i-3)*.778,y=1.973+.048*cos(i*PI);
    R(x,2.245,1.693,x,y,1.693,.011,'#865737');
    C(x,y+.079,1.693,.067,.06,.047,'#865737',10);
    C(x,y-.179,1.693,.029,.011,.102,'#da6547',8);
    O(x,y-.033,1.693,.114,.127,.097,'#748b9d',12);
    model(g,'星灯挂饰');g=new Geo();
    O(x,y-.033,1.693,.132,.143,.113,'#ffac35',14);
    O(x,y-.036,1.782,.091,.093,.042,'#fff09b',12);
    lights.push(model(g,'点亮星灯 '+(i+1)));g=new Geo()
 }
 const additions=[];
 B(2.519,.756,1.31,.734,1.42,.7,'#fff3d9',.064);B(2.519,.729,1.661,.623,1.108,.069,deep,.025);
 for(let i=0;i<3;i++){B(2.519,.291+i*.308,1.71,.608,.049,.044,milk);for(let j=0;j<3;j++)C(2.346+j*.169,.424+i*.308,1.69,.059,.055,.202,[butter,'#f2959a','#70d4ca'][i],8)}
 additions.push(model(g,'冷藏柜'));g=new Geo();
 for(let i=-8;i<=8;i++)O(.328*i,2.83,1.062,.068,.078,.065,i%2?white:'#ffca29',8);
 for(let i=0;i<5;i++)O(3.06+.156*i,2.876,.55,.076,.076,.06,butter);
 additions.push(model(g,'招牌灯'));g=new Geo();
 for(let h of [.036,.61,1.21])B(-3.307,h,.446,1.14,.08,.77,wood,.024);
 for(let j of [-1,1])B(-3.307+j*.55,.661,.449,.112,1.384,.81,tan,.019);
 crate(-3.307,.075,.439,apple);crate(-3.307,.656,.439,'#ffb84f');
 additions.push(model(g,'货运架'));g=new Geo();
 for(let e of additions)e.enabled=false;

 // Build a visitor only when first shown. The shop, counter and portrait view reuse the same rig.
 const visitorsById=[null,makeBunny,makeCocoa,makeDuck,makeKitten,makePanda,makePenguin];
 const pets=visitorsById.map((factory,i)=>{
   let root=ent('岛民 '+i);
   let shadow=shade(0,0,1.21,.84,.011,root);
   root.enabled=false;
   return {root,shadow,factory}
 });
 let previewId=0,turn=0,portrait=true;
 let gazeX=0,gazeY=0,aimX=0,aimY=0;
 function react(id,kind){pets[id].action=kind;pets[id].start=clock}
 // The portrait stage is suspended above the island so the original shop stays in place.
 const dais=ent('云上照相馆');g=new Geo();
 C(0,-.148,0,1.04,1.16,.241,'#d48948',56);
 C(0,-.094,0,1.168,1.168,.059,'#fbd36c',56);
 C(0,-.039,0,1.20,1.16,.087,'#8ac83a',56);
 O(0,-.03,0,1.173,.054,1.173,'#c4e458',48);
 for(let i=0;i<23;i++){
    const a=T*i/23,x=sin(a)*1.026,z=cos(a)*1.026;
    if(abs(x)<.46&&z>0)continue;
    for(let j=0;j<5;j++)O(x+cos(T*j/5)*.053,.035,z+sin(T*j/5)*.053,.047,.027,.047,i%3===0?'#ff94a3':white);
    O(x,.062,z,.044,.029,.044,butter)
 }
 model(g,'花环',dais,false);g=new Geo();dais.setLocalPosition(0,21,0);dais.enabled=false;
 function preview(id){
   previewId=id;portrait=true;dais.enabled=!!id;turn=0;gazeX=gazeY=aimX=aimY=0;app.renderNextFrame=true;
   if(id){app.autoRender=true;visibility=true;react(id,'wave')}
 }
  // The service stage is framed in the usable space between the HUD and the bag.
 const deck=makePromenade(ent,model,shade),deckY=40;
 deck.root.setLocalPosition(0,deckY,0);
 let frameBox,leaving=null,lastSpeaker;
 function frameCounter(box){frameBox=box;app.renderNextFrame=true}
 function speak(id,length){
   lastSpeaker={id,start:clock,until:clock+min(1.73,.57+.067*length)}
 }
 function leave(guest,paid){
   leaving={guest,paid,start:performance.now(),waiting:pets.filter(p=>p.root.enabled&&p.at).map(p=>p.guestId)};
   react(guest.pet,paid?'thanks':'sad')
 }
 function clearLeave(){
   if(leaving){
     const p=pets[leaving.guest.pet];
     p.at=null;p.action='';
     leaving=null;
   }
 }
 function talking(id){
   if(lastSpeaker?.id!==id||clock>=lastSpeaker.until)return 0;
   const seconds=clock-lastSpeaker.start;
   return max(0,sin(seconds*22)+.34*sin(seconds*41))*.74*min(1,(lastSpeaker.until-clock)*6)
 }
 function renderService(t,dt){
   const box=frameBox||{x:w*.54,foot:h*.71,unit:h*.24};
   const u=box.unit,tilt=.158;
   cam.camera.orthoHeight=h/(2*u);
   let px=(w*.5-box.x)/u,py=deckY+(box.foot-h*.5)/(u*cos(tilt));
   cam.setPosition(px,py+sin(tilt)*18,cos(tilt)*18);cam.lookAt(px,py,0);
   deck.root.enabled=true;balloon.enabled=false;
   // Wait at the sides, then walk up to the mat. Each pet retains its spot between frames.
   const lead=state.queue[state.focus],fare=leaving?.guest,queue=state.queue;
   const duration=leaving?min(1,(performance.now()-leaving.start)/1080):0;
   const ease=1-Math.exp(-dt*7.7);
   const active=duration<.68&&fare?fare:lead;
   const ids=new Set(queue.map(o=>o.pet));if(fare)ids.add(fare.pet);
   for(let j=0;j<pets.length;j++)if(!ids.has(j)){pets[j].root.enabled=false;pets[j].at=null}
   let spark=0,drop=0,bagX=0,bagY=.03,bagZ=0,bagSize=1;
   const slotStep=Math.min(1.32,Math.max(1.02,(box.side||1.23)));
   // Hold each waiting spot until the customer on that side is called.
   // When an order is handed over, the new arrival only enters after the lane clears.
   for(const visitor of queue){
     const id=visitor.pet,p=pets[id];
     if(fare?.pet===id)continue;
     const isLead=visitor===lead,walkIn=isLead&&(!fare||duration>=.71);
     const side=p.side||-1;
     let x=walkIn?0:side*slotStep,z=walkIn?0:-1.46,r=walkIn?1:.651;
     let yaw=walkIn?front*72:-side*20;
     if(fare&&duration<.88&&!leaving.waiting.includes(visitor.id)){p.root.enabled=false;continue}
     if(fare&&duration<.71&&p.at){
       x=p.at.x;z=p.at.z;r=p.at.r;yaw=p.at.yaw
     }
     if(!p.at){
       p.at={x:x+(walkIn?.18:side*.28),z:z-.58,r:r*.885,yaw};
     }
     const a=p.at;
     const dist=Math.hypot(a.x-x,a.z-z),speed=dist<.009?0:min(1,dist*2.7);
     a.x+=(x-a.x)*ease;a.z+=(z-a.z)*ease;a.r+=(r-a.r)*ease;a.yaw+=(yaw-a.yaw)*ease;
     const step=speed*.044*abs(sin(t*11+id)),hop=step+.006*(1+sin(t*3.7+id));
     const stepBack=walkIn?.17*speed:-.4*speed;
     place(id,a.x,deckY+(walkIn?.029:.006),a.z+stepBack,a.yaw+sin(t*1.46+id)*3,hop,a.r,speed,active===visitor);
     if(!fare&&walkIn&&p.action==='joy')spark=min(1,(t-p.start)/1.22)
   }
   if(fare){
     const p=pets[fare.pet];
     const k=max(0,(duration-.62)/.38);
     const x=1.52*k*k,z=.03+.73*k;
     const sz=max(.012,1-k*k*k);
     place(fare.pet,x,deckY+.03,z,k*64,.042*abs(sin(k*9))*k,sz,k,true);
     p.at=null;
     if(leaving.paid){
       bagX=x;bagY=.034;bagZ=z;bagSize=sz;
       drop=min(1,duration*4)*(1+.035*sin(duration*PI*4));spark=duration
     }
   }
   deck.effects(t,bagX,bagY,bagZ,bagSize,drop,spark);
 }
 const smoke=Array.from({length:4},()=>{O(0,0,0,.212,.18,.209,'#fff8ef',9);let e=model(g,'炊烟',root,false);g=new Geo();return e});
 // Striped sightseeing balloon.
 for(let i=0;i<18;i++){
   let a=i*T/18,b=(i+1)*T/18;
   const v=(t,j)=>{let rad=[.18,.37,.675,.842,.88,.818,.634,.362,.04][j];
    return [rad*sin(t),[-.61,-.32,.04,.354,.624,.97,1.222,1.416,1.509][j],rad*cos(t)]};
   for(let j=0;j<8;j++)g.quad(v(a,j),v(b,j),v(b,j+1),v(a,j+1),[red,'#ff8450',white][i%3])
 }
 C(0,-.612,0,.194,.241,.123,red);C(0,-1.098,0,.184,.234,.25,wood);C(0,-.988,0,.248,.249,.051,tan);
 for(let i of [-1,1])R(i*.206,-1.024,0,i*.213,-.586,0,.018,dark,6);
 let balloon=model(g,'观光气球',root,false);g=new Geo();
 const bird=ent('微风');
 for(let i=0;i<4;i++){
  G(0,0,0,0,()=>{B(0,.53,0,.155,.93,.08,white,.035);B(.109,.654,0,.124,.707,.061,'#fff3cc',.025)},0,i*PI/2);
 }
 let fan=model(g,'小风车',bird,false);
 bird.setLocalPosition(-4.61,2.52,1.168);
 R(-4.61,0,1.029,-4.61,2.52,1.029,.055,wood);R(-4.61,2.52,.99,-4.61,2.52,1.225,.132,red);
 model(g,'风车立柱');g=new Geo();
 let state,clock=0,weather='',isOpen=false,visibility=true;
 let angle=.359,view=.359,pitch=.416;
 let front=0,wideHeight,selectedId;
 let w,h,slowFrames=0,lowPower=false;
 function resize(){
   w=canvas.clientWidth;h=canvas.clientHeight;
   let dpi=min(window.devicePixelRatio||1,1.75,(lowPower?1152:2240)/max(w,h));
   app.setCanvasResolution(pc.RESOLUTION_FIXED,Math.round(w*dpi),Math.round(h*dpi));
   let narrow=w/h<1.08;
   wideHeight=narrow?max(6.2*h/w,4.62*h/max(240,h-max(155,h*.16)-max(211,h*.295))):max(5.88,7.57*h/w);
   app.renderNextFrame=true;
 }
 function pose(t){
   let a=w/h,narrow=a<1.08;
   cam.camera.orthoHeight=wideHeight;pitch=.416;
   let py=narrow?.44:1.15,offset=narrow?0:.26;
   let px=cos(angle)*offset,pz=-sin(angle)*offset;
   cam.setPosition(px+sin(angle)*cos(pitch)*26,py+sin(pitch)*26,pz+cos(angle)*cos(pitch)*26);cam.lookAt(px,py,pz);
   let ax=-min(10.1,cam.camera.orthoHeight*a*.747),ay=cam.camera.orthoHeight*.293+sin(t*.69)*.135;
   balloon.setPosition(ax*cos(angle)-sin(angle)*5,ay+py-1.06,-ax*sin(angle)-cos(angle)*5);
   balloon.setLocalEulerAngles(0,t*3,4*sin(t*.59));balloon.setLocalScale(.56,.56,.56);
   balloon.enabled=a>=1.11||a<.58;
   if(a<.58){balloon.setPosition(-4.12*cos(angle)-sin(angle)*5,py+cam.camera.orthoHeight*.43-2.17+sin(t*.7)*.12,4.12*sin(angle)-cos(angle)*5);balloon.setLocalScale(.61,.61,.61)}
 }
 function refresh(s,elapsed,rate,paused){
   state=s;visibility=!paused;app.autoRender=visibility||app.frame<4;isOpen=s.phase==='open';
   if(!isOpen){selectedId=undefined;front=0}
   else{
     const guest=s.queue[s.focus];
     if(guest.id!==selectedId){selectedId=guest.id;front=0}
     for(const g of s.queue){
       const p=pets[g.pet];
       if(p.guestId!==g.id||p.day!==s.day){
         p.guestId=g.id;p.day=s.day;p.at=null;p.side=0;
         if(g.pet!==leaving?.guest.pet)p.action=''
       }
     }
     const others=s.queue.filter(g=>g!==guest).map(g=>pets[g.pet]);
     const busy=new Set(others.map(p=>p.side));
     for(const p of others)if(!p.side){p.side=busy.has(-1)?1:-1;busy.add(p.side)}
     pets[guest.pet].side=0
   }
   app.renderNextFrame=true;
   weather=Eco.info(s).weather;
   lights.forEach((e,i)=>e.enabled=!!s.history[i]?.lantern);
   additions.forEach((e,i)=>e.enabled=s.upgrades[i]);
   let light=s.phase==='night'||s.phase==='end'?.76:weather==='雨天'?.62:weather==='多云'?.81:.85;
   sun.light.intensity=light;
 }
 function place(id,x,y,z,rot,hop=0,scale=1,walk=0,active=false){
   const p=pets[id],root=p.root;
   if(!p.animate)Object.assign(p,p.factory?p.factory(ent,root,dev):makeIslander(model,ent,root,0));
   const service=deck.root.enabled;
   const guest=service&&state.queue.find(o=>o.pet===id);
   const time=clock-(p.start??-20);
   p.shadow.setLocalPosition(0,.011-hop/scale,0);
   const look=previewId?1:active?.72:0;
   p.animate(clock,{active,service,walk,talk:talking(id),gazeX:look*gazeX,gazeY:look*gazeY,urgent:guest?.wait===0&&leaving?.guest.pet!==id,
      kind:p.action,time,close:!!previewId,star:state.stars[id-1]===3});
   root.enabled=true;root.setLocalPosition(x,y+hop,z);
   root.setLocalEulerAngles(0,rot,0);root.setLocalScale(scale,scale,scale)
 }
 function draw(dt){
   if(!state)return;
   if(!visibility&&app.frame>3&&!app.renderNextFrame){app.autoRender=false;return}
   if(!lowPower&&visibility&&app.frame>3&&dt>.085){
     if(++slowFrames>=12){
       lowPower=true;sun.light.shadowType=pc.SHADOW_PCF3;sun.light.shadowResolution=768;resize()
     }
   }else slowFrames=0;
   clock+=min(.15,dt);let t=clock;
   gazeX+=(aimX-gazeX)*min(1,dt*7);gazeY+=(aimY-gazeY)*min(1,dt*7);
   if(!previewId&&(isOpen||leaving)){renderService(t,min(dt,.17));return}
   deck.root.enabled=false;
   if(previewId){
     for(let p of pets)if(p!==pets[previewId])p.root.enabled=false;
     balloon.enabled=false;
     // Leave room above the longest ears, tilted hats and wings at full stretch.
     const crown=[0,1.825,1.561,1.635,1.593,1.554,1.65][previewId];
     const reach=[0,.693,.642,.748,.679,.646,.646][previewId];
     const top=w/h<1.08?max(.214,162/h):max(.16,109/h);
     const half=portrait?max(.825+(crown-1.56)*.44,reach*h/w):max(1.29+(crown-1.56)*.72,.799*h/w,h<560?1.62:1.29);
     const y=portrait?max(21.79,21.027+crown-half*(1-2*min(top,.33))):21.84+(crown-1.56)*.51;
     cam.camera.orthoHeight=half;
     cam.setPosition(0,y+2.14,16);cam.lookAt(0,y,0);
     place(previewId,0,21.027,0,turn+sin(clock*.86)*1.75,0,1);
     return
   }
   angle+=(view-angle)*min(dt*9,1);pose(t);
   fan.setLocalEulerAngles(0,12,-t*(weather==='微风'?121:39));
   for(let [i,f] of smoke.entries()){
     let u=(i/4+t*.24)%1,x=.94*sin(PI*u);
     f.setLocalPosition(-1.95-u*.71,3.85+u*1.46,-1.711);f.setLocalScale(x,x,x)
   }
   for(let i=4;i<pets.length;i++)pets[i].root.enabled=false;
   place(0,.13,.32,1.26,16+sin(t*1.56)*11,.025*(1+sin(t*3.835)),.97);
   place(1,-1.605,.046,2.866,32+sin(t*1.3)*15,.021*(1+sin(t*3)),.95);
   place(2,2.247,.059,2.976,-11+sin(t*1.08)*18,.012*(1+sin(t*4)),.99);
   place(3,.73,.07,4.62,28+sin(t*1.8)*15,abs(sin(t*4))*.042,.88);
 }
 function pickGuest(e){
   const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
   const point=new pc.Vec3(),screen=new pc.Vec3();
   let slot=-1,best=1;
   const visitors=isOpen?state.queue:[{pet:1},{pet:2},{pet:3}];
   visitors.forEach(({pet},i)=>{
     const {root,doll}=pets[pet];
     if(!root.enabled)return;
     const scale=root.getLocalScale().x,pixels=rect.height*scale/(2*cam.camera.orthoHeight);
     point.copy(root.getPosition());point.y+=scale*(.64+doll.getLocalPosition().y);
     cam.camera.worldToScreen(point,screen,rect.width,rect.height);
     const score=((x-screen.x)/max(22,pixels*.49))**2+((y-screen.y)/max(26,pixels*.75))**2;
     if(score<best){best=score;slot=i}
   });
    if(slot>=0)canvas.dispatchEvent(new CustomEvent(isOpen?'pickguest':'friend',{detail:isOpen?slot:visitors[slot].pet}));
 }
 let grab;
 canvas.addEventListener('pointerdown',e=>{
   if(grab||e.button!==0)return;
   grab={id:e.pointerId,x:e.clientX,y:e.clientY,turn,view:isOpen?front:view,open:isOpen,drag:false};
   canvas.setPointerCapture(e.pointerId)
 });
 canvas.addEventListener('pointerleave',()=>{aimX=aimY=0});
 canvas.addEventListener('pointermove',e=>{
   if(previewId||isOpen){
     aimX=grab?0:Math.max(-1,min(1,(e.clientX/w-.5)*3));
     aimY=grab?0:Math.max(-1,min(1,(e.clientY/h-.46)*3))
   }
   if(!grab||grab.id!==e.pointerId||grab.open!==isOpen)return;
   const dx=e.clientX-grab.x;
   if(Math.hypot(dx,e.clientY-grab.y)>7)grab.drag=true;
   if(previewId){turn=grab.turn+dx*.73;return}
   if(!isOpen)view=max(-.57,min(.94,grab.view-dx*.0055));
   else if(grab.drag)front=max(-.13,min(.13,grab.view-dx*.002))
 });
 canvas.addEventListener('pointerup',e=>{
   if(grab?.id!==e.pointerId)return;
   const down=grab;grab=null;
   if(previewId){if(!down.drag)react(previewId,'joy');return}
   if((isOpen||state.phase==='prep')&&visibility&&down.open===isOpen&&!down.drag&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<=7)pickGuest(e);
 });
 canvas.addEventListener('pointercancel',e=>{if(grab?.id===e.pointerId)grab=null});
 canvas.addEventListener('dblclick',()=>{if(!isOpen)view=.359});
 window.addEventListener('resize',resize);resize();app.on('update',draw);
 app.start();
 return {refresh,preview,changeLens:()=>portrait=!portrait,react,leave,clearLeave,speak,frameCounter,reset:()=>view=.359,app}
};
