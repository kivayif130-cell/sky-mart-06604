// Geometry and studio lighting for Cocoa only. Model coordinates are in metres.
(()=>{
const {sin,cos,hypot,PI,min,max,sqrt,abs,floor}=Math,TAU=2*PI;
const unit=v=>{let k=hypot(...v)||1;return v.map(x=>x/k)};
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
class SoftGeo extends Geo {
 surface(nx,ny,at,color){
    let line=nx+1;
    for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
       let u=i/nx,v=j/ny,p=at(u,v);
       const e=.0001,s=min(1-e,max(e,u)),t=min(1-e,max(e,v));
       let n=unit(cross(sub(at(s+e,t),at(s-e,t)),sub(at(s,t+e),at(s,t-e))));
       let k=this.point(p,n,typeof color==='function'?color(u,v,p):color);
       if(i&&j)this.i.push(k-line-1,k-line,k,k-line-1,k,k-1)
    }
 }
 tube(points,radius,col,steps=10){
    let side,base=this.p.length/3;
    for(let j=0;j<points.length;j++){
       let p=points[j],t=j/(points.length-1),dir=unit(sub(points[min(points.length-1,j+1)],points[max(0,j-1)]));
       if(!side)side=abs(dir[2])<.92?[0,0,1]:[1,0,0];
       let b=unit(cross(dir,side));side=cross(b,dir);
       let r=typeof radius==='number'?radius:radius(t);
       for(let i=0;i<steps;i++){
          let a=TAU*i/steps,n=side.map((x,k)=>x*cos(a)+b[k]*sin(a));
          let l=this.point(p.map((x,k)=>x+n[k]*r),n,typeof col==='function'?col(t):col);
          let k=base+j*steps+(i+1)%steps;
          if(j)this.i.push(l-steps,k-steps,k,l-steps,k,l)
       }
    }
 }
}
function randomSource(seed){return ()=> (seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}
// Three independent channels of tileable fibre bundles, fine grain and jersey loops.
function napTexture(dev){
 const size=512,seed=randomSource(345629),len=size*size;
 const fuzz=new Float32Array(len);
 for(let i=0;i<len;i++){
   const x=i&511,y=i>>9,a=(seed()-.5)*2.8+.34*sin(x*TAU/28+sin(y*TAU/64)),dx=sin(a),dy=cos(a),s=seed()-.5;
   for(let k=-3;k<=3;k++){
     let px=(x+Math.round(k*dx+.07*k*k))&511,py=(y+Math.round(k*dy))&511;
     fuzz[py*size+px]+=s*(1-.18*abs(k))
   }
 }
 let tex=new pc.Texture(dev,{name:'Cotton & mohair',width:size,height:size,format:pc.PIXELFORMAT_RGBA8,mipmaps:true,addressU:pc.ADDRESS_REPEAT,addressV:pc.ADDRESS_REPEAT,minFilter:pc.FILTER_LINEAR_MIPMAP_LINEAR,magFilter:pc.FILTER_LINEAR});
 const data=tex.lock();
 for(let i=0;i<len;i++){
   const x=i&511,y=i>>9,lo=(x%8-3.5)/4,yo=y+abs(lo)*3;
   data[i*4]=max(0,min(255,128+91*fuzz[i]));
   data[i*4+1]=seed()*256;
   data[i*4+2]=128+57*cos(lo*PI)+50*cos(yo*PI/4);
   data[i*4+3]=255
 }
 tex.unlock();return tex
}
const vs=`
attribute vec3 aPosition;
attribute vec3 aNormal;
attribute vec4 aColor;
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
varying vec3 nrm;
varying vec3 coord;
varying vec3 rest;
varying vec3 tint;
varying vec3 world;
void main(void){
 mat3 m=mat3(matrix_model);
 vec3 scale=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
 nrm=normalize(m*(aNormal/max(scale,vec3(0.00001))));
 coord=aPosition;
 rest=aNormal;
 tint=pow(aColor.rgb,vec3(0.52083));
 vec4 p=matrix_model*vec4(aPosition,1.0);
 world=p.xyz;
 gl_Position=matrix_viewProjection*p;
}`;
const fs=`
varying vec3 nrm;
varying vec3 coord;
varying vec3 rest;
varying vec3 tint;
varying vec3 world;
uniform vec3 view_position;
uniform sampler2D nap;
uniform vec4 fabric;
vec3 fibres(vec3 p,vec3 w) {
 return texture2D(nap,p.xy).rgb*w.z+texture2D(nap,p.zy).rgb*w.x+texture2D(nap,p.xz).rgb*w.y-0.5;
}
void main(){
 vec3 n=normalize(nrm),V=normalize(view_position-world);
 vec3 light=normalize(vec3(.67,.74,.53));
 float rim=pow(1.0-clamp(dot(V,n),0.,1.),2.35);
 vec3 w=rest*rest;w*=w;w/=max(.001,dot(w,vec3(1.)));
 vec3 detail=fibres(coord*fabric.x,w);
 vec3 tuft=fibres(coord*fabric.x*.391+vec3(.29,.48,.03),w);
 float grain=fabric.y*(.251*detail.r+.122*detail.g+.067*tuft.r+.035*tuft.g)+fabric.z*detail.b;
 float lum=dot(n,light);
 float key=smoothstep(-.46,1.0,lum);
 float under=smoothstep(-.97,.06,n.y);
 vec3 shade=mix(vec3(.795,.704,.65),vec3(1.109,1.125,1.13),key);
 shade*=mix(vec3(.89,.835,.8),vec3(1.),under);
 shade+=max(0.,dot(n,normalize(vec3(-.95,.3,-.12))))*vec3(.084,.091,.10);
 vec3 c=tint*shade;
 // Retain detail in ivory fur, even on the sunlit half of the face.
 float bright=smoothstep(.62,.92,max(tint.g,tint.b));
 if(fabric.y>.45){
   vec3 over=max(c-vec3(.787),vec3(0.));
   c=mix(c,c-over+.196*(1.-exp(-over/.206)),bright);
 }
 c+=grain*(tint*.82+.29)*(1.-.415*bright);
 c+=vec3(1.,.805,.64)*rim*(.057+.106*fabric.y)*(.66+.48*under)*(1.-.58*bright);
 vec3 H=normalize(V+vec3(-.34,.64,.68));
 c+=(pow(max(0.,dot(H,n)),20.)*.22+pow(max(0.,dot(H,n)),110.)*.3+.08*rim)*fabric.w;
 gl_FragColor=vec4(c,1.);
}`;
// Scatter tapered tufts at an area-weighted density. Their roots stay attached as the rig moves.
function pile(src,density,length,rand){
 let out=new Geo(),P=src.p,N=src.n,I=src.i,C=src.c;
 for(let k=0;k<I.length;k+=3){
   let a=3*I[k],b=3*I[k+1],c=3*I[k+2];
   const A=[P[a],P[a+1],P[a+2]],B=[P[b],P[b+1],P[b+2]],D=[P[c],P[c+1],P[c+2]];
   let area=hypot(...cross(sub(B,A),sub(D,A)))*.5;
   let count=floor(area*density+rand());
   for(let i=0;i<count;i++){
     let u=rand(),v=rand();if(u+v>1){u=1-u;v=1-v}
     let f=1-u-v,q=length*(.55+rand()*.67),tip=(rand()-.49)*q;
     let l=out.p.length/3,s=.8+.39*rand(),ci=I[k]*4;
     let color=[min(255,C[ci]*s),min(255,C[ci+1]*s),min(255,C[ci+2]*s),255];
     const angle=rand()*TAU,sw=[sin(angle)*q*.24,cos(angle)*q*.24,(rand()-.5)*q*.4];
     for(let h=0;h<3;h++){
       for(let j=0;j<3;j++){
         let x=f*P[a+j]+u*P[b+j]+v*P[c+j],n=f*N[a+j]+u*N[b+j]+v*N[c+j];
         out.p.push(x+(h===2?n*q+(j===1?-q*.46:tip):sw[j]*(h?1:-1)-.00055*n));
         out.n.push(n)
       }
       out.c.push(...color)
     }
     out.i.push(l,l+1,l+2)
   }
 }
 return out
}
// One texture and one shader set per graphics device for the whole cast.
const libraries=new WeakMap();
globalThis.makePlushKit=function(ent,dev){
 if(!libraries.has(dev))libraries.set(dev,{tex:napTexture(dev),materials:{}});
 const {tex,materials}=libraries.get(dev),extra=[],rand=randomSource(36248);
 const types={fur:[1.22,1,0,0],cloth:[1.55,.76,.054,0],knit:[.92,.72,.108,0],felt:[1.25,.63,0,0],plain:[1,0,0,0],gloss:[1,.03,0,.81],velvet:[1.55,.49,0,.38]};
 function material(key){
   if(!materials[key]){
     let mat=new pc.ShaderMaterial({uniqueName:'CocoaPlush',attributes:{aPosition:pc.SEMANTIC_POSITION,aNormal:pc.SEMANTIC_NORMAL,aColor:pc.SEMANTIC_COLOR},vertexGLSL:vs,fragmentGLSL:fs});
     mat.cull=pc.CULLFACE_NONE;
     mat.setParameter('fabric',new Float32Array(types[key]));mat.setParameter('nap',tex);mat.update();materials[key]=mat
   }
   return materials[key]
 }
 function part(name,parent,x,y,z,key,draw){
    const mesh=(geo,nm,par)=>{
      let obj=ent(nm,par);
      obj.addComponent('render',{meshInstances:[new pc.MeshInstance(geo.mesh(dev),material(key))],castShadows:false,receiveShadows:false});
      return obj
    };
    let g=new SoftGeo();draw(g);
    const obj=mesh(g,name,parent);obj.setLocalPosition(x,y,z);
    if(key==='fur'||key==='knit'){
       const f=pile(g,key==='fur'?20300:5800,key==='fur'?(name==='奶油色口鼻'?.0032:.0064):.0047,rand);
       if(f.i.length)extra.push(mesh(f,'绒毛',obj))
    }
    return obj
 }
 let near;
 return {ent,part,detail:close=>{if(near===!!close)return;near=!!close;for(const p of extra)p.enabled=near}}
}
})();
