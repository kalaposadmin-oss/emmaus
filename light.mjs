import {writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {sin,cos,hypot,min,max,sqrt,clamp} from './dist/shapes.js'
export function bake({p,c,n,ix},id){
 const N=p.length/3,ext=id==='village',res=ext?1352:650,size=ext?49:17,S=res/size,
 shade=new Float32Array(N),weight=new Float32Array(N),sun=new Float32Array(N),
 x=new Float32Array(N),y=new Float32Array(N),z=new Float32Array(N),depth=new Float32Array(res*res)
 function project(X,Y,Z,direct){
 let l=hypot(X,Y,Z);X/=l;Y/=l;Z/=l
 let f=hypot(X,Z),a=Z/f,b=-X/f
 depth.fill(-200)
 for(let i=0;i<N;i++){
 let k=i*3,A=p[k],B=p[k+1]-2,C=p[k+2]
 x[i]=(a*A+b*C)*S+res/2;y[i]=(b*Y*A+f*B-a*Y*C)*S+res/2;z[i]=X*A+Y*B+Z*C
 }
 for(let i=0;i<ix.length;i+=3){
 let j=ix[i],k=ix[i+1],m=ix[i+2],x0=x[j],y0=y[j],z0=z[j],x1=x[k],y1=y[k],x2=x[m],y2=y[m]
 let xmin=max(0,Math.ceil(min(x0,x1,x2))),xmax=min(res-1,Math.floor(max(x0,x1,x2))),ymin=max(0,Math.ceil(min(y0,y1,y2))),ymax=min(res-1,Math.floor(max(y0,y1,y2)))
 if(xmin>xmax||ymin>ymax)continue
 let a=x1-x0,b=y1-y0,c=x2-x0,d=y2-y0,D=a*d-b*c
 if(Math.abs(D)<.00001)continue
 let du=d/D,dv=-b/D,zu=z[k]-z0,zv=z[m]-z0
 for(let V=ymin;V<=ymax;V++){
 let u=du*(xmin-x0)-c*(V-y0)/D,v=dv*(xmin-x0)+a*(V-y0)/D,o=V*res+xmin
 for(let U=xmin;U<=xmax;U++,u+=du,v+=dv,o++)if(u>=0&&v>=0&&u+v<=1)depth[o]=max(depth[o],z0+u*zu+v*zv)
 }
 }
 for(let i=0;i<N;i++){
 let A=n[i*3],B=n[i*3+1],C=n[i*3+2],dot=X*A+Y*B+Z*C
 let u=Math.round(x[i]+(a*A+b*C)*.71),v=Math.round(y[i]+(b*Y*A+f*B-a*Y*C)*.71)
 let blocked=u>=0&&v>=0&&u<res&&v<res&&depth[u+res*v]-z[i]>.054
 if(direct)sun[i]+=(blocked?0:max(0,dot))
 else{
 let ww=max(0,dot)
 weight[i]+=ww
 shade[i]+=blocked?ww:0
 }
 }
 }
 for(let i=0;i<22;i++){
 let a=i*2.39996,h=(i+.36)/22,r=sqrt(1-h*h)
 project(r*cos(a),h,r*sin(a),false)
 }
 if(ext)for(let i=0;i<7;i++)project(-.813+.062*sin(i*2.1),.857+.069*cos(i*1.83),.524+.101*sin(i*4.701),true)
 for(let i=0;i<N;i++){
 let k=i*3,X=p[k],Y=p[k+1],Z=p[k+2],up=n[k+1],ao=shade[i]/(weight[i]+.001)
 let key=sun[i]/7,L=clamp(.34+up*.52,0,.931),bottom=1-.145*max(0,1-Y*2)*max(0,1-up)
 if([294,308,348,365].includes(c[k]))continue
 if(ext){
 let amb=(1-.55*ao)*bottom
 c[k]=c[k]*(amb*(.646+.192*L)+key*.546)+6
 c[k+1]=c[k+1]*(amb*(.575+.235*L)+key*.408)+3
 c[k+2]=c[k+2]*(amb*(.67+.201*L)+key*.145)+10
 }else{
 let light=.575+.255*L+.139*max(0,1-Math.abs(Z+4)*.36)+.11*max(0,n[k]*.61+n[k+2]*.74)
 light+=.175*max(0,1-Math.abs(Y-2.7)*.41)
 light-=.071*max(0,1-Math.abs(Y)*3)
 light+=.12*max(0,1-Math.abs(X)*.5)*max(0,1-Math.abs(Z+5)*.4)
 c[k]*=light*1.088;c[k+1]*=light*.976;c[k+2]=c[k+2]*light*.945+8
 }
 }
 // Spatial batches allow culling in WebGL and on the CPU
 let parts=new Map
 for(let i=0;i<ix.length;i+=3){
 let j=ix[i]*3,key=Math.floor(p[j]/5)+' '+Math.floor(p[j+2]/5)
 if(!parts.has(key))parts.set(key,{remap:new Map,elems:[]})
 let {remap,elems}=parts.get(key)
 for(let u=0;u<3;u++){
 let a=ix[i+u]
 if(!remap.has(a))remap.set(a,remap.size)
 elems.push(remap.get(a))
 }
 }
 const files=[]
 for(let {remap,elems} of parts.values()){
 let num=remap.size
 if(num>65535)throw Error('overfull cell')
 let a=new Int16Array(3*num),b=new Uint8ClampedArray(num*3)
 let j=0
 for(let i of remap.keys()){
 for(let k=0;k<3;k++){a[j]=Math.round(p[i*3+k]*300);b[j++]=c[i*3+k]}
 }
 let ids=new Uint16Array(elems)
 files.push(Buffer.from(new Uint32Array([num,ids.length]).buffer),Buffer.from(a.buffer),Buffer.from(b.buffer),Buffer.alloc(num%2),Buffer.from(ids.buffer))
 }
 writeFileSync('dist/'+id+'.bin',gzipSync(Buffer.concat(files),{level:7}))
}
