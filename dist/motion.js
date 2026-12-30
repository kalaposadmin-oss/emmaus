import {clamp,cos,sin,max,min,hypot,abs} from './shapes.js'
export function initColliders(room){
 let outdoor=room.id==='village',church=room.id==='church'
 room.bounds=outdoor?[-22.5,22.5,-21,21.86]:church?[-4.04,4.04,-5.84,5.84]:[-3.55,3.55,-3.84,3.84]
 room.blocks=room.blocks.map(([x,z,w,d,r,h])=>{
 let trim=outdoor&&w>2&&d>2?(z===-14?.444:.328):0
 return {x,z,w:w+trim,d:d+trim,c:cos(r),s:sin(r),h}
 })
 if(outdoor)room.blocks.push({x:2.43,z:4.61,w:.23,d:.23,c:1,s:0,h:1.65})
}
export function clearAt(room,x,z,rad=.286){
 let [l,r,t,b]=room.bounds
 if(x<l+rad||x>r-rad||z<t+rad||z>b-rad)return false
 for(let o of room.blocks){
 let X=x-o.x,Z=z-o.z
 if(abs(X)>o.w+o.d+rad||abs(Z)>o.w+o.d+rad)continue
 if(abs(o.c*X-o.s*Z)<o.w+rad&&abs(o.s*X+o.c*Z)<o.d+rad)return false
 }
 return true
}
// Ray against local oriented rectangles for the camera boom and NPC labels
export function ray(room,x,z,dx,dz,dist,pad=.17,height=1.38){
 let [l,r,t,b]=room.bounds
 if(room.id!=='village'){
 if(dx>.001)dist=min(dist,(r-x-pad)/dx)
 if(dx<-.001)dist=min(dist,(l-x+pad)/dx)
 if(dz>.001)dist=min(dist,(b-z-pad)/dz)
 if(dz<-.001)dist=min(dist,(t-z+pad)/dz)
 }
 for(let o of room.blocks){
 if(o.h<height||abs(x-o.x)>o.w+o.d+dist+pad||abs(z-o.z)>o.w+o.d+dist+pad)continue
 let a=(x-o.x)*o.c-(z-o.z)*o.s,b=(x-o.x)*o.s+(z-o.z)*o.c,u=dx*o.c-dz*o.s||.000001,v=dx*o.s+dz*o.c||.000001
 let t0=(-o.w-pad-a)/u,t1=(o.w+pad-a)/u,t2=(-o.d-pad-b)/v,t3=(o.d+pad-b)/v
 let start=max(min(t0,t1),min(t2,t3)),end=min(max(t0,t1),max(t2,t3))
 if(start>=0&&start<end&&start<dist)dist=start
 }
 return dist
}
export function route(room,x,z,tx,tz,reach=.49){
 let step=.26,queue=[[x,z,-1]],seen=new Set([0])
 for(let i=0;i<queue.length&&i<30000;i++){
 let [a,b]=queue[i]
 if(hypot(a-tx,b-tz)<reach){
 let result=[]
 for(let k=i;k>0;k=queue[k][2])result.push(queue[k])
 return result.reverse()
 }
 for(let [u,v] of [[0,-1],[1,0],[-1,0],[0,1],[1,1],[1,-1],[-1,1],[-1,-1]]){
 let A=a+u*step,B=b+v*step,key=Math.round((A-x)/step)*1000+Math.round((B-z)/step)
 if(seen.has(key)||!clearAt(room,A,B,.33))continue
 if(u&&v&&(!clearAt(room,A,b,.31)||!clearAt(room,a,B,.31)))continue
 seen.add(key);queue.push([A,B,i])
 }
 }
 return null
}
export function stepPlayer(room,vec,dx,dz){
 let steps=Math.ceil(hypot(dx,dz)/.081)
 for(let i=0;i<steps;i++){
 if(clearAt(room,vec.x+dx/steps,vec.z))vec.x+=dx/steps
 if(clearAt(room,vec.x,vec.z+dz/steps))vec.z+=dz/steps
 }
}
