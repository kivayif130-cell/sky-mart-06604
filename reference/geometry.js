// Static geometry batches for the island. Y is up, +Z is the shopfront.
(()=>{
const {cos,sin,PI,hypot}=Math,TAU=PI*2;
const unit=v=>{let f=hypot(...v)||1;return v.map(n=>n/f)};
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const colors=new Map();
function rgb(hex){
 if(!colors.has(hex)){let v=parseInt(hex.slice(1),16);colors.set(hex,[...[v>>16,v>>8&255,v&255].map(k=>Math.round(255*(k/255)**1.92)),255])}
 return colors.get(hex)
}
class Geo{
 constructor(){this.p=[];this.n=[];this.c=[];this.i=[];this.t=(x,y,z)=>[x,y,z];this.r=this.t}
 group(x,y,z,yaw,fn,tilt=0,roll=0,scale=1){
   let t=this.t,r=this.r,c=cos(yaw),s=sin(yaw),u=cos(tilt),v=sin(tilt),m=cos(roll),o=sin(roll);
   const rot=(a,b,d)=>{let aa=a*m-b*o,bb=a*o+b*m,dd=d*u+bb*v;return [aa*c+dd*s,bb*u-d*v,dd*c-aa*s]};
   this.t=(a,b,d)=>{let [A,B,D]=rot(a,b,d);return t(x+A*scale,y+B*scale,z+D*scale)};
   this.r=(...a)=>r(...rot(...a));fn(this);this.t=t;this.r=r
 }
 point(p,n,col){this.p.push(...this.t(...p));this.n.push(...this.r(...n));this.c.push(...rgb(col));return this.p.length/3-1}
 quad(a,b,c,d,col){
   let n=unit(cross(b.map((p,i)=>p-a[i]),c.map((p,i)=>p-a[i]))),k=this.point(a,n,col);
   for(let v of [b,c,d])this.point(v,n,col);
   this.i.push(k,k+1,k+2,k,k+2,k+3)
 }
 box(x,y,z,w,h,d,col,b=0){
   const size=[w/2,h/2,d/2],p=[x,y,z];b=Math.min(b,...size.map(a=>a*.98));
   for(let i=0;i<3;i++)for(let sign of [1,-1]){
     let j=(i+1)%3,k=(i+2)%3,base=this.p.length/3;
     const grid=v=>b?[ -v,-v+b,v-b,v ]:[-v,v],us=grid(size[j]),vs=grid(size[k]);
     for(let q=0;q<vs.length;q++)for(let r=0;r<us.length;r++){
       let a=[0,0,0];a[i]=size[i]*sign;a[j]=us[r]*sign;a[k]=vs[q];
       const core=a.map((v,t)=>Math.sign(v)*Math.min(Math.abs(v),size[t]-b));
       let n=b?unit(a.map((v,t)=>v-core[t])):a.map((v,t)=>t===i?sign:0);
       let f=this.point(core.map((v,t)=>p[t]+v+b*n[t]),n,col);
       if(q&&r){let l=us.length;this.i.push(f-l-1,f-l,f,f-l-1,f,f-1)}
     }
   }
 }
 ball(x,y,z,rx,ry,rz,col,res=10){
   let bands=Math.max(4,Math.round(res*.62)),l=res+1;
   for(let j=0;j<=bands;j++){
     let ph=(j/bands-.5)*PI;
     for(let i=0;i<=res;i++){
       let th=TAU*i/res,a=sin(th)*cos(ph),b=sin(ph),c=cos(th)*cos(ph);
       let k=this.point([x+a*rx,y+b*ry,z+c*rz],unit([a/rx,b/ry,c/rz]),col);
       if(i&&j)this.i.push(k-l-1,k-l,k,k-l-1,k,k-1)
     }
   }
 }
 cone(x,y,z,rb,rt,h,col,steps=12){
   let slope=(rb-rt)/h;
   for(let i=0;i<=steps;i++){
     let a=i*TAU/steps,s=sin(a),c=cos(a),n=unit([s,slope,c]);
     this.point([x+s*rb,y-h/2,z+c*rb],n,col);
     let k=this.point([x+s*rt,y+h/2,z+c*rt],n,col);
     if(i)this.i.push(k-3,k-1,k,k-3,k,k-2)
   }
   for(let j of [-1,1]){
     let r=j<0?rb:rt;if(!r)continue;
     let base=this.point([x,y+h/2*j,z],[0,j,0],col);
     for(let i=0;i<=steps;i++){
       let a=i*TAU*j/steps,k=this.point([x+r*sin(a),y+h/2*j,z+r*cos(a)],[0,j,0],col);
       if(i)this.i.push(base,k-1,k)
     }
   }
 }
 rod(x,y,z,a,b,c,r,col,res=10){
   let u=a-x,v=b-y,w=c-z,len=hypot(u,v,w);if(!len)return;
   this.group((x+a)/2,(y+b)/2,(z+c)/2,Math.atan2(u,w),()=>this.cone(0,0,0,r,r,len,col,res),Math.acos(Math.max(-1,Math.min(1,v/len))))
 }
 mesh(device){
   let mesh=new pc.Mesh(device);
   mesh.setPositions(this.p);mesh.setNormals(this.n);mesh.setColors32(new Uint8Array(this.c));mesh.setIndices(this.i);mesh.update(pc.PRIMITIVE_TRIANGLES);
   return mesh
 }
}
globalThis.Geo=Geo;
})();
