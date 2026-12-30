import * as T from './vendor/three.module.min.js'
export {T}
export const pi=Math.PI, {sin,cos,abs,sqrt,hypot,atan2,min,max}=Math, tau=pi*2
let seed=5847
export const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
export const range=(min,max)=>min+(max-min)*rand(),pick=a=>a[Math.floor(rand()*a.length)]
export const clamp=(a,b,c)=>max(b,min(a,c))
const unit=new T.Vector3(),nn=new T.Vector3(),mat=new T.Matrix4(),norm=new T.Matrix3()
let p=[],c=[],n=[],ix=[],mx=new T.Matrix4()
export const rgb=hex=>typeof hex==='number'?[hex>>16&255,hex>>8&255,hex&255]:hex
export function tone(hex,v){return rgb(hex).map(q=>q*v)}
export function group(x,y,z,angle,draw,pitch=0,roll=0,scale=1){
 let prev=mx
 mx=prev.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,angle,roll,'YXZ')).scale(unit.setScalar(scale)).setPosition(x,y,z))
 draw()
 mx=prev
}
export const local=(x,y,z)=>unit.set(x,y,z).applyMatrix4(mx).clone()
function put(x,y,z,vx,vy,vz,col){
 unit.set(x,y,z).applyMatrix4(mat); nn.set(vx,vy,vz).applyMatrix3(norm).normalize()
 p.push(unit.x,unit.y,unit.z); n.push(nn.x,nn.y,nn.z); c.push(...col)
}
export function tri(a,b,d,color){
 let k=p.length/3,co=rgb(color)
 const v=new T.Vector3().subVectors(b,a).cross(unit.subVectors(d,a)).normalize()
 for(let f of [a,b,d]){p.push(f.x,f.y,f.z);n.push(v.x,v.y,v.z);c.push(...co)}
 ix.push(k,k+1,k+2)
}
export function quad(a,b,d,e,color){tri(a,b,d,color);tri(a,d,e,color)}
function emit(geo,x,y,z,sx,sy,sz,color,ry=0,rp=0,rz=0){
 mat.makeRotationFromEuler(new T.Euler(rp,ry,rz,'YXZ')).scale(unit.set(sx,sy,sz)).setPosition(x,y,z).premultiply(mx)
 norm.getNormalMatrix(mat)
 const k=p.length/3,po=geo.attributes.position.array,no=geo.attributes.normal.array,col=rgb(color)
 for(let j=0;j<po.length;j+=3) put(po[j],po[j+1],po[j+2],no[j],no[j+1],no[j+2],col)
 for(let i of geo.index.array) ix.push(i+k)
}
const boxGeo=new T.BoxGeometry(),geos={}
export function box(x,y,z,w,h,d,col,ry=0,rx=0,rz=0){emit(boxGeo,x,y,z,w,h,d,col,ry,rx,rz)}
export function ball(x,y,z,w,h,d,col,l=8,ry=0,rx=0,rz=0){
 let key='s'+l
 emit(geos[key]??=new T.SphereGeometry(1,l,max(3,Math.ceil(l*.63))),x,y,z,w,h,d,col,ry,rx,rz)
}
export function cyl(x,y,z,r,h,col,l=10,rTop=r,ry=0,rx=0,rz=0){
 let ratio=+(rTop/r).toFixed(2), key=[l,ratio].join('_')
 emit(geos[key]??=new T.CylinderGeometry(ratio,1,1,l),x,y,z,r,h,r,col,ry,rx,rz)
}
export function beam(x,y,z,X,Y,Z,r,col,square=false){
 let dx=X-x,dy=Y-y,dz=Z-z
 if(square)box((x+X)/2,(y+Y)/2,(z+Z)/2,r*2,hypot(dx,dy,dz),r*2,col,atan2(dx,dz),atan2(hypot(dx,dz),dy))
 else cyl((x+X)/2,(y+Y)/2,(z+Z)/2,r,hypot(dx,dy,dz),col,6,r,atan2(dx,dz),atan2(hypot(dx,dz),dy))
}
export function ring(x,y,z,r,t,col,l=16,ry=0,rx=0,rz=0){
 let k='r'+l+'_'+(t/r).toFixed(3)
 emit(geos[k]??=new T.TorusGeometry(1,t/r,6,l),x,y,z,r,r,r,col,ry,rx,rz)
}
// A beveled slab with chipped corners, useful for pavers and dressed stone
export function slab(x,y,z,w,h,d,rad,col,ry=0,rx=0,rz=0){
 mat.makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z).premultiply(mx);norm.getNormalMatrix(mat)
 let start=p.length/3,cc=rgb(col)
 for(let j=0;j<3;j++){
 let a=w/2-(j===2?rad*.5:0),b=d/2-(j===2?rad*.5:0),t=j===2?rad*.6:rad
 for(let [X,Z] of [[-a+t,-b],[-a,-b+t],[-a,b-t],[-a+t,b],[a-t,b],[a,b-t],[a,-b+t],[a-t,-b]]){
 put(X,j===0?-h/2:j===1?h/2-rad*.55:h/2,Z,Math.sign(X)*(abs(X)===a?1:.24),j===0?0:j===1?.55:5,Math.sign(Z)*(abs(Z)===b?1:.24),cc)
 }}
 for(let i=0;i<16;i++){let a=start+i,b=start+Math.floor(i/8)*8+(i+1)%8;ix.push(a,b,b+8,a,b+8,a+8)}
 for(let i=1;i<=6;i++)ix.push(start+16,start+16+i,start+17+i)
}
export function flush(){
 let o={p:new Float32Array(p),c:new Float32Array(c),n:new Float32Array(n),ix:new Uint32Array(ix)}
 p=[];c=[];n=[];ix=[]
 return o
}
export function toGeo(o){
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(o.p,3))
 g.setAttribute('color',new T.BufferAttribute(o.c,3))
 g.setIndex(new T.BufferAttribute(o.ix,1))
 g.computeBoundingSphere()
 return g
}
