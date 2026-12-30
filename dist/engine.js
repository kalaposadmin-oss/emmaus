import {T,clamp,cos,sin,min,max,pi,toGeo} from './shapes.js'

export const material=new T.ShaderMaterial({
 side:T.DoubleSide, vertexColors:true,
 vertexShader:`
 varying vec3 tint;
 void main(){
   vec4 view=modelViewMatrix*vec4(position,1.);
   float depth=max(-view.z-5.,0.);
   float mist=1.-exp(-.000505*depth*depth);
   tint=mix(color,vec3(255.,205.,153.),mist)/255.;
   gl_Position=projectionMatrix*view;
 }`,
 fragmentShader:`varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}`
})
export function mesh(geo){
 let m=new T.Mesh(toGeo(geo),material);m.matrixAutoUpdate=false;m.updateMatrix()
 return m
}
const data={}
export async function loadRoom(id){
 if(data[id])return data[id]
 const [res,env]=await Promise.all([fetch('./'+id+'.bin'),fetch('./'+id+'.json').then(r=>r.json())])
 const buf=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const dv=new DataView(buf),scene=new T.Scene(),terrain=new T.Group()
 scene.add(terrain)
 let i=0
 while(i<buf.byteLength){
 const v=dv.getUint32(i,true),count=dv.getUint32(i+4,true);i+=8
 const pos=new Int16Array(buf,i,3*v);i+=6*v
 const col=new Uint8Array(buf,i,3*v);i+=3*v+v%2
 const idx=new Uint16Array(buf,i,count);i+=count*2
 const p=new Float32Array(pos.length)
 for(let j=0;j<p.length;j++)p[j]=pos[j]/300
 terrain.add(mesh({p,c:col,ix:idx}))
 }
 terrain.updateMatrixWorld()
 terrain.matrixWorldAutoUpdate=false
 return data[id]={...env,id,scene,terrain}
}
const view=new T.Matrix4(),viewProj=new T.Matrix4(),frustum=new T.Frustum()
const v=new T.Vector3(),N=.067
let pixel,depth,W,H,F,shadow=false
let P=new Float32Array(65536*6),flags=new Uint8Array(65536)
const temp=new Float32Array(6*5)
// Z-buffered scan conversion for browsers with no hardware context
function span(j,k,l,Q){
 if(Q[j+1]>Q[k+1]){let t=j;j=k;k=t}
 if(Q[l+1]<Q[j+1]){let t=j;j=l;l=t}
 if(Q[l+1]<Q[k+1]){let t=k;k=l;l=t}
 let ax=Q[j],ay=Q[j+1],bx=Q[k],by=Q[k+1],cx=Q[l],cy=Q[l+1]
 let y0=max(0,Math.ceil(ay)),y1=min(H,Math.ceil(cy))
 if(y0>=y1)return
 let acx=cx-ax,acy=cy-ay,abx=bx-ax,aby=by-ay
 let d=abx*acy-acx*aby
 if(Math.abs(d)<.001)return
 let z=Q[j+2],r=Q[j+3],g=Q[j+4],b=Q[j+5]
 let u=acy/d,w=-aby/d,vv=-acx/d,t=abx/d
 let zx=(Q[k+2]-z)*u+(Q[l+2]-z)*w,zy=(Q[k+2]-z)*vv+(Q[l+2]-z)*t
 let rx=(Q[k+3]-r)*u+(Q[l+3]-r)*w,ry=(Q[k+3]-r)*vv+(Q[l+3]-r)*t
 let gx=(Q[k+4]-g)*u+(Q[l+4]-g)*w,gy=(Q[k+4]-g)*vv+(Q[l+4]-g)*t
 let bx1=(Q[k+5]-b)*u+(Q[l+5]-b)*w,by1=(Q[k+5]-b)*vv+(Q[l+5]-b)*t
 let m=acx/acy,m1=abx/aby,m2=(cx-bx)/(cy-by)
 for(let y=y0;y<y1;y++){
 let h=y-ay,A=ax+m*h,B=y<by?ax+m1*h:bx+m2*(y-by)
 let x0=max(0,Math.ceil(min(A,B))),x1=min(W,Math.ceil(max(A,B)))
 if(x0>=x1)continue
 let dx=x0-ax,zz=z+dx*zx+h*zy,R=r+dx*rx+h*ry,G=g+dx*gx+h*gy,Bb=b+dx*bx1+h*by1
 for(let i=y*W+x0,e=y*W+x1;i<e;i++,zz+=zx,R+=rx,G+=gx,Bb+=bx1){
 if(depth[i]>=zz)continue
 if(shadow){
 let t=1-R*.00392,q=pixel[i]
 pixel[i]=0xff000000|((q&255)*t)|(((q>>8&255)*t)<<8)|(((q>>16&255)*t)<<16)
 }else{
 depth[i]=zz
 pixel[i]=0xff000000|R|(G<<8)|(Bb<<16)
 }
 }
 }
}
function clipped(a,b,c){
 let j=c,n=0
 for(let k of [a,b,c]){
 let z=P[k+2],s=P[j+2]
 if((z<N)!==(s<N)){
 let f=(N-s)/(z-s)
 temp[n]=W*.5+(P[j]+f*(P[k]-P[j]))*F/N;temp[n+1]=H*.5+(P[j+1]+f*(P[k+1]-P[j+1]))*F/N
 temp[n+2]=1/N
 for(let l=3;l<6;l++)temp[n+l]=P[j+l]+f*(P[k+l]-P[j+l])
 n+=6
 }
 if(z>=N){
 temp[n]=W*.5+P[k]*F/z;temp[n+1]=H*.5+P[k+1]*F/z;temp[n+2]=1/z
 temp[n+3]=P[k+3];temp[n+4]=P[k+4];temp[n+5]=P[k+5];n+=6
 }
 j=k
 }
 if(n>12)span(0,6,12,temp)
 if(n>18)span(0,12,18,temp)
}
const raw=new Float32Array(6*65536)
function draw(m,cam){
 if(!m.isMesh||!frustum.intersectsObject(m))return
 const e=view.multiplyMatrices(cam.matrixWorldInverse,m.matrixWorld).elements
 let geo=m.geometry,p=geo.attributes.position.array,c=geo.attributes.color.array,idx=geo.index.array
 shadow=!!m.userData.shadow
 let cut=false
 for(let i=0,k=0,j=0;i<p.length;i+=3,k+=6,j++){
 let a=p[i],b=p[i+1],d=p[i+2],z=-(a*e[2]+b*e[6]+d*e[10]+e[14]),x=a*e[0]+b*e[4]+d*e[8]+e[12],y=-(a*e[1]+b*e[5]+d*e[9]+e[13])
 let X=W*.5+x*F/z,Y=H*.5+y*F/z
 let h=z>5?z-5:0,f=1-Math.exp(-.000505*h*h)
 raw[k]=x;raw[k+1]=y;raw[k+2]=z
 if(z<N){flags[j]=16;cut=true}else flags[j]=(X<0?1:X>=W?2:0)|(Y<0?4:Y>=H?8:0)
 P[k]=X;P[k+1]=Y;P[k+2]=1/z
 P[k+3]=raw[k+3]=c[i]+(255-c[i])*f;P[k+4]=raw[k+4]=c[i+1]+(205-c[i+1])*f;P[k+5]=raw[k+5]=c[i+2]+(153-c[i+2])*f
 }
 for(let i=0;i<idx.length;i+=3){
 let a=idx[i],b=idx[i+1],d=idx[i+2]
 if(flags[a]&flags[b]&flags[d])continue
 if(cut&&((flags[a]|flags[b]|flags[d])&16)){
 let q=P;P=raw;clipped(a*6,b*6,d*6);P=q
 }else span(a*6,b*6,d*6,P)
 }
}
class Soft{
 constructor(canvas){this.ctx=canvas.getContext('2d');this.canvas=canvas}
 resize(w,h){
 W=w;H=h
 this.canvas.width=w;this.canvas.height=h
 this.frame=this.ctx.createImageData(w,h)
 pixel=new Uint32Array(this.frame.data.buffer);depth=new Float32Array(w*h)
 this.saved=new Uint32Array(w*h);this.dist=new Float32Array(w*h)
 this.last=new T.Matrix4()
 }
 render(world,cam,actors){
 F=cam.projectionMatrix.elements[5]*H*.5
 viewProj.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);frustum.setFromProjectionMatrix(viewProj)
 if(!this.last.equals(viewProj)||this.world!==world){
 pixel.fill(0);depth.fill(0)
 for(let m of world.terrain.children)draw(m,cam)
 this.saved.set(pixel);this.dist.set(depth);this.last.copy(viewProj);this.world=world
 }else{pixel.set(this.saved);depth.set(this.dist)}
 actors.traverseVisible(o=>draw(o,cam))
 this.ctx.putImageData(this.frame,0,0)
 }
}
export function makeRenderer(canvas,fx){
 let gl,soft
 if(canvas.getContext('webgl2',{alpha:true,antialias:true}))gl=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 else soft=new Soft(canvas)
 let ctx=fx.getContext('2d'),scale=0,oldWidth,oldHeight
 const sparks=Array.from({length:80},(_,i)=>[sin(i*144.322)*9,cos(i*72.75)*2+2.32,cos(i*12.267)*12])
 function resize(live=false){
 let q=gl?min(devicePixelRatio,1.7,Math.sqrt(2300000/(innerWidth*innerHeight))):min(devicePixelRatio,1.28,Math.sqrt((live?510000:1510000)/(innerWidth*innerHeight)))
 if(scale===q&&oldWidth===innerWidth&&oldHeight===innerHeight)return
 oldWidth=innerWidth;oldHeight=innerHeight;scale=q
 let w=Math.round(innerWidth*q),h=Math.round(innerHeight*q)
 if(gl)gl.setSize(w,h,false);else soft.resize(w,h)
 fx.width=innerWidth;fx.height=innerHeight
 }
 function project(a,b,c,cam){
 v.set(a,b,c).applyMatrix4(cam.matrixWorldInverse)
 let d=-v.z
 if(d<.19)return null
 let f=innerHeight*cam.projectionMatrix.elements[5]*.5/d
 return [v.x*f+innerWidth*.5,-v.y*f+innerHeight*.5,f,d]
 }
 function light(x,y,r,opacity){
 let g=ctx.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'rgba(255,221,120,'+opacity+')');g.addColorStop(.23,'rgba(255,183,73,'+opacity*.62+')');g.addColorStop(1,'rgba(255,126,37,0)')
 ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 function render(world,cam,actors,time,moving,visible){
 cam.updateMatrixWorld();actors.updateMatrixWorld()
 resize(moving)
 if(gl)gl.render(world.scene,cam)
 else soft.render(world,cam,actors)
 let w=innerWidth,h=innerHeight
 let skyH=h/2+Math.tan(cam.rotation.x)*h*cam.projectionMatrix.elements[5]/2
 canvas.style.setProperty('--h',skyH+'px')
 ctx.clearRect(0,0,w,h);ctx.globalCompositeOperation='screen'
 for(let [x,y,z,r] of world.glows){
 let p=project(x,y,z,cam)
 if(!p||p[3]>25||p[0]<-70||p[0]>w+70||p[1]<-50||p[1]>h+90||!visible(x,z))continue
 light(p[0],p[1],min(p[2]*r*.58,130),.56)
 }
 if(world.id==='village'){
 for(let [a,b,c] of sparks){
 let p=project(a+sin(time*.54+c)*.74,b+cos(time*.736+a)*.523,c,cam)
 if(!p||p[3]>16)continue
 let size=clamp(p[2]*.009,.76,3.11)
 ctx.fillStyle='rgba(255,237,135,'+(.396+.33*sin(time+a*4))+')'
 ctx.beginPath();ctx.arc(p[0],p[1],size,0,pi*2);ctx.fill()
 }
 const sun=project(cam.position.x-25,cam.position.y+13,cam.position.z-40,cam)
 if(sun)light(sun[0],sun[1],h*.68,.266)
 }
 }
 return {render,project,soft:!!soft}
}
