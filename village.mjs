import {T,pi,tau,sin,cos,abs,sqrt,hypot,atan2,min,max,rand,range as R,pick,clamp,rgb,tone,group,local,tri,quad,box,ball,cyl,beam,slab,ring,flush} from './dist/shapes.js'
import {writeFileSync} from 'node:fs'
import {bake} from './light.mjs'
const earth=0x988358,wood=0x865133,beamC=0x6e3f2c,dark=0x482d26,stone=0xd3bda0,gold=0xffc963,metal=0x484038,black=0x392832,lit=[348,257,134],cream=0xffe1ae
let env
const start=()=>env={blocks:[],glows:[],doors:[]}
function block(x,z,w,d,angle=0,h=10){
 let a=local(x,0,z),b=local(x,0,z+1)
 env.blocks.push([a.x,a.z,w/2,d/2,atan2(b.x-a.x,b.z-a.z)+angle,h])
}
function glow(x,y,z,r=1){let a=local(x,y,z);env.glows.push([a.x,a.y,a.z,r])}
function portal(x,z,to){let a=local(x,0,z);env.doors.push([a.x,a.z,to])}
function path(x1,z1,x2,z2,w){
 let len=hypot(x2-x1,z2-z1)
 group((x1+x2)/2,0,(z1+z2)/2,atan2(x2-x1,z2-z1),()=>{
 box(0,-.07,0,w,.11,len,0x99816b)
 for(let s=-1;s<=1;s+=2)for(let i=0;i<len;i+=.62)slab(s*w*.5,.005,i-len/2+.3,.24,.115,.602,.035,tone(0xbda68d,R(.84,1.12)),R(-.04,.04))
 })
}
function road(){
 for(let i=-17;i<17;i++)for(let j=-18;j<18;j++){
 let co=tone(0x96a849,1+.05*sin(i*56+j))
 box(i*2+1,-.22,j*2+1,2.003,.35,2.003,co)
 }
 box(0,-.38,0,165,.35,165,0x9cad61)
 path(-27,.5,27,.5,3.6)
 path(-8,4,7,4,2.2)
 path(0,-11,0,24,5.4)
 for(let row=-28;row<54;row++){
 let len=.47,z=row*len,offset=.16*sin(row*.42)
 for(let i=-6;i<=6;i++){
 let x=(i+(row%2===0?0:.47))*.421+offset*.34
 if(abs(x)>2.56)continue
 let Z=z+.36*(x/2.7)**2
 let col=tone(pick([0xd4b9a4,0xe1c7a7,0xc3b198,0xdac4ae,0xc0aa92,0xd0b89e]),R(.91,1.065))
 slab(x,R(-.063,-.048),Z,R(.385,.42),R(.148,.165),R(.432,.466),R(.034,.079),col,-.09*x+R(-.02,.02),R(-.023,.023))
 }}
 for(let side of [-1,1])for(let i=0;i<48;i++)for(let j=0;j<8;j++){
 let z=(j-4)*.425+.5,x=(i+.5)*.52+3
 slab(side*x,-.055,z+(i%2)*.11,.502,.168,.4,.046,tone(0xd4bda3,R(.83,1.08)),R(-.04,.04))
 }
 for(let i=0;i<180;i++){
 let x=R(-2.56,2.56),z=R(-9,22)
 if(abs(x)<1.3&&rand()<.85)continue
 ball(x,.043,z,R(.03,.115),.012,.034,pick([0xd68b36,0xc26929,0x998c33,0xf4b83b,0x9e5228]),4,R(0,pi))
 }
}
function lantern(x,y,z,sz=1){
 group(x,y,z,0,()=>{
 cyl(0,.05,0,.172,.12,metal,6,.226)
 cyl(0,.326,0,.136,.46,lit,6,.205)
 cyl(0,.58,0,.287,.079,metal,6,.271)
 cyl(0,.708,0,.27,.194,metal,6,.061)
 ball(0,.84,0,.06,.095,.06,gold,6)
 for(let i=0;i<6;i++)beam(sin(tau*i/6)*.146,.063,cos(tau*i/6)*.146,sin(tau*i/6)*.221,.59,cos(tau*i/6)*.221,.018,metal)
 glow(0,.34,0,1.55*sz)
 },0,0,sz)
}
function lamp(x,z,h){
 block(x,z,.32,.32,0,h)
 cyl(x,h/2,z,.082,h,metal,10,.062)
 for(let [y,w,H,t,col] of [[.08,.265,.16,.265,metal],[.24,.21,.18,.16,metal],[.51,.144,.48,.112,metal],[.756,.17,.11,.17,gold],[.86,.163,.09,.11,metal],[h-.32,.107,.12,.107,gold],[h-.19,.09,.19,.18,metal],[h-.04,.188,.08,.188,metal]])cyl(x,y,z,w,H,col,10,t)
 lantern(x,h,z,1.25)
}
function garland(a,b,sag,n){
 let last
 for(let i=0;i<=n;i++){
 let t=i/n,x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t,y=a[1]+(b[1]-a[1])*t-4*t*(1-t)*sag
 if(last)beam(...last,x,y,z,.019,metal)
 last=[x,y,z]
 if(i===0||i===n)continue
 cyl(x,y-.064,z,.035,.128,dark,6)
 ball(x,y-.171,z,.08,.098,.08,[365,292,166],8)
 glow(x,y-.165,z,.8)
 }
}
function grass(x,z,scale=1,count=8){
 for(let k=0;k<count;k++){
 let a=R(0,tau),h=R(.07,.28)*scale,w=R(.024,.072)*scale,X=x+R(-.15,.15),Z=z+R(-.15,.15)
 let l=local(X-w*cos(a),-.05,Z+w*sin(a)),r=local(X+w*cos(a),-.05,Z-w*sin(a)),tip=local(X+h*.55*sin(a),h,Z+h*.55*cos(a))
 tri(l,r,tip,pick([0xb2be47,0xb1bb59,0x829635,0x8fa941,0x697e39,0xd1cc5d]))
 }}
const leaves=[0x598043,0x779339,0x678336,0x829e43,0x9ca942]
function bush(x,y,z,r,leaf=pick(leaves)){
 ball(x,y+r*.36,z,r,.91*r,.9*r,leaf,7)
 for(let k=0;k<6;k++){
 let a=tau*k/6
 ball(x+sin(a)*r*.65,y+r*R(.28,.83),z+cos(a)*r*.58,r*.59,r*.61,r*.59,tone(leaf,R(.91,1.15)),5)
 }}
function flower(x,y,z,sz=1,col=pick([0xf69139,0xe95747,0xffc529,0xfff2d2,0xfa7b8a])){
 let r=.061*sz,Y=y+R(.21,.45)*sz
 beam(x,y,z,x,Y,z,r*.19,0x609244)
 for(let s of [-1,1])ball(x+s*r*.85,(Y+y)*.5,z,r,r*.48,r*.73,pick(leaves),4,0,0,s*.56)
 let co=rgb(col)
 for(let k=0;k<5;k++)ball(x+r*.78*sin(k*1.2566),Y+r*.62*cos(k*1.2566),z-r*.52*cos(k*1.2566),r*.74,r*.64,r*.68,co,4)
 ball(x,Y+r*.45,z+r*.41,r*.66,r*.62,r*.62,gold,5)
}
function pot(x,y,z,s=1){
 group(x,y,z,R(0,pi),()=>{
 let co=pick([0xb45832,0xd87348,0x86705a,0xad6846])
 cyl(0,.213,0,.19,.45,co,10,.29)
 cyl(0,.415,0,.31,.1,tone(co,1.13),10)
 cyl(0,.469,0,.26,.016,0x614136,9)
 for(let i=0;i<6;i++)flower(R(-.15,.15),.47,R(-.15,.15),1.16)
 },0,0,s)
}
function tree(x,z,h,kind=0,far=false){
 if(!far)block(x,z,h*.095,h*.095)
 let col=pick([0x637c36,0x849634,0x91a343,0x9ea732,0xb2b33c,0xc69b34,0x56793f])
 if(kind===1)col=pick([0xdd9326,0xe9b834,0xda7422,0xefac2b])
 if(kind===2)col=pick([0x406442,0x526f46,0x557337])
 cyl(x,h*.27,z,h*.055,h*.59,wood,7,h*.03)
 if(kind===2){
 for(let i=0;i<3;i++)ball(x,h*(.34+i*.204),z,h*(.139-.02*i),h*.29,h*(.139-.02*i),tone(col,1+i*.08),far?5:8)
 return}
 for(let k=0;k<(far?4:8);k++){
 let a=k*2.4,f=.24*(1-k/11),X=x+sin(a)*h*f,Z=z+cos(a)*h*f,Y=h*(.53+k*.045),r=h*R(.18,.259)
 if(!far)beam(x,h*.3,z,X,Y,Z,h*.026,wood)
 ball(X,Y,Z,r,r*1.07,r,tone(col,R(.83,1.15)),far?5:8,a)
 if(!far)for(let j=0;j<6;j++){
 let b=j*tau/6,rr=r*R(.28,.61)
 ball(X+r*.76*cos(b),Y+r*R(-.52,.65),Z+r*.76*sin(b),rr,rr,rr,tone(col,R(.87,1.16)),7,j)
 }
 }}
function fence(x,z,n,ry=0){
 group(x,0,z,ry,()=>{
 block((n-1)*.52/2,0,n*.52,.13,0,.94)
 for(let i=0;i<n;i++){
 let h=R(.83,1.02),col=tone(0xba8354,R(.82,1.2))
 box(i*.52,h/2,0,.34,h,.139,col,0,0,R(-.05,.05))
 cyl(i*.52,h+.066,0,.225,.173,col,4,.022,pi*.25)
 box(i*.52,.74,.073,.048,.048,.027,dark)
 }
 for(let y of [.27,.71])box(n*.26-.26,y,-.102,n*.52,.112,.1,wood)
 })}
function roof(w,h,d,rise,co,detail=true){
 let a=atan2(rise,w/2),l=hypot(rise,w/2)+.39
 for(let s of [-1,1]){
 group(0,h+rise,0,0,()=>{
 box(s*(l-.055)/2,0,0,l+.04,.216,d+.65,tone(co,.74))
 if(detail){
 let count=Math.ceil(l/.337),step=l/count
 for(let i=0;i<count;i++){
 let x=s*(i+.5)*step
 box(x,.125,0,step+.053,.113,d+.61,tone(co,R(.87,1.05)),0,0,-s*.112)
 let n=Math.ceil(d/.48)
 for(let j=0;j<=n;j++){
 let z=(j-n/2)*(d+.6)/(n+1)
 box(x,.153,z,step+.026,.084,(d+.6)/(n+1)-.022,tone(co,R(.85,1.17)),0,0,-s*.162)
 }
 }}
 for(let t of [-1,1])box(s*(l-.05)/2,.019,t*(d/2+.342),l+.08,.267,.132,wood)
 box(s*(l-.04),0,0,.168,.24,d+.83,beamC)
 },0,-s*a)
 }
 cyl(0,h+rise+.145,0,.163,d+.91,tone(co,1.22),9,.163,0,pi/2)
}
function gable(w,d,h,rise,co){
 box(0,h/2,0,w,h,d,co)
 for(let i=0;i<13;i++)for(let j=0;j<9;j++){
 let a=i*w/13-w/2,b=a+w/13,y=j*h/9,u=y+h/9,Z=d/2+.004
 quad(local(a,y,Z),local(b,y,Z),local(b,u,Z),local(a,u,Z),co)
 }
 for(let i=-9;i<9;i++){
 let a=i*w/18,b=(i+1)*w/18,y=h+rise*(1-abs(i)/9),v=h+rise*(1-abs(i+1)/9),Z=d/2+.004
 quad(local(a,h,Z),local(b,h,Z),local(b,v,Z),local(a,y,Z),co)
 }
 for(let s of [-1,1])tri(local(-w/2,h,s*d/2),local(w/2,h,s*d/2),local(0,h+rise,s*d/2),co)
}
function windowBox(x,y,z,litUp,shutters=true,flowers=true){
 group(x,y,z,0,()=>{
 let color=litUp?[308,198,83]:[98,118,116]
 box(0,0,0,1.05,1.35,.12,dark)
 box(0,0,.066,.871,1.163,.036,color)
 for(let s of [-1,0,1])box(.462*s,0,.108,.056,1.2,.059,beamC)
 for(let s of [-1,1]){
 box(0,.196*s,.102,.929,.059,.06,beamC)
 if(shutters){
 let co=pick([0x668e7b,0x677e69,0x638a75])
 for(let k=0;k<3;k++)box((.627+k*.124)*s,0,.048,.112,1.217,.103,co)
 for(let t of [-1,1])box(.748*s,t*.42,.098,.392,.107,.071,tone(co,.8))
 }}
 box(0,-.693,.1,1.308,.102,.28,wood)
 box(0,.716,.054,1.153,.117,.2,wood)
 if(litUp)glow(0,0,.18,1.77)
 if(flowers){
 box(0,-.716,.25,1.25,.241,.35,0xa35a34)
 box(0,-.616,.254,1.374,.073,.421,0xc57244)
 for(let i=0;i<9;i++)flower(i*.133-.512,-.611,.29,.88)
 }
 })}
function cottage(x,z,ang,w,h,co,tiles,home=false,far=false){
 let d=5.3
 group(x,0,z,ang,()=>{
 block(0,0,w,d)
 gable(w,d,h,2.22,co);roof(w,h,d,2.22,tiles,!far)
 box(w*.272,h+1.331,-1.132,.782,2.44,.872,0xb99479)
 box(w*.272,h+2.467,-1.132,.92,.209,1.01,beamC)
 for(let s of [-1,1]){
 group(0,0,0,s===1?0:pi,()=>{
 let Z=d/2
 for(let a of [-1,1]){
 for(let k of [w/2-.05,w*.171])box(k*a,h/2,Z,.153,h,.15,beamC)
 beam(0,h+1.873,Z+.012,a*(w/2-.23),h,Z+.012,.084,beamC,true)
 if(h>4)beam(a*w*.173,3.03,Z,a*(w/2-.14),h-.05,Z,.076,wood,true)
 }
 for(let y of [.21,h,h>4?2.85:.54])box(0,y,Z,w+.24,.183,.175,beamC)
 windowBox(0,h+.724,Z+.086,home,false,false)
 if(s<0||far)return
 for(let a of [-1,1])windowBox(a*w*.322,1.695,Z+.05,home||rand()>.48,true,!far)
 box(0,1.2,Z+.05,1.527,2.43,.158,beamC)
 for(let i=-3;i<=3;i++)box(.182*i,1.105,Z+.14,.174,2.221,.114,home?0x497c74:wood)
 for(let y of [.33,1.91])box(0,y,Z+.201,1.274,.134,.082,home?0x305957:beamC)
 ball(.449,1.02,Z+.25,.073,.073,.073,gold)
 slab(0,.034,Z+.415,1.823,.21,.68,.061,stone)
 if(home)portal(0,Z+.66,'house')
 lantern(.931,1.954,Z+.289,.794)
 box(0,2.643,Z+.326,2.195,.159,.902,wood,0,.27)
 if(!far){pot(-1.049,0,Z+.56,1.43);pot(1.136,0,Z+.497,.91)}
 })
 group(s*w/2,0,0,s*pi/2,()=>{
 for(let z of [1.216,-1.216])windowBox(z,1.69,.043,home,true,!far)
 for(let y of [.22,h])box(0,y,0,d,.212,.166,wood)
 })
 }
 })
}
function cross(x,y,z,h,col){
 box(x,y,z,h*.124,h,h*.122,col);box(x,y+h*.139,z,h*.714,h*.127,h*.127,col)
}
function arch(x,y,z,w,h,col,depth=.11){
 let r=w/2
 box(x,y+(h-r)*.5,z,w,h-r,depth,col)
 cyl(x,y+h-r,z,r,depth,col,24,r,0,pi/2)
}
function rosette(x,y,z,r){
 group(x,y,z,0,()=>{
 cyl(0,0,0,r,.104,0x513d38,24,r,0,pi/2)
 ring(0,0,.076,r,.126*r,0xe4c39c,24)
 for(let i=0;i<8;i++){
 let a=i*tau/8
 ball(sin(a)*r*.565,cos(a)*r*.565,.062,.161*r,.286*r,.048,[0x76b5c0,0xf29955,0xeb7361,0xffcc6f][i%4],8,0,0,-a)
 }
 ball(0,0,.1,.221*r,.221*r,.056,lit)
 })
}
function masonry(w,h,z,sz,co){
 for(let j=0;j<h/sz;j++){
 let x=-w*.5
 while(x<w/2-.045){
 let l=min(w/2-x,sz*R(1.4,2.81))
 box(x+l/2,(j+.5)*sz,z+R(.003,.026),l-.014,sz-.012,.085,tone(co,R(.775,1.074)),0,0,R(-.018,.018))
 x+=l
 }
 }}
function chapel(){
 group(0,0,-14,0,()=>{
 let w=7,d=8,H=4.307,wall=0xedd5ac
 block(0,0,w,d)
 gable(w,d,H,2.445,wall)
 roof(w,H,d,2.445,0xa35539)
 let Z=4.02
 masonry(w,1.041,Z,.284,0xb9a58d)
 for(let i=0;i<65;i++){
 let x=R(-3.3,3.3),y=R(1,4.25)
 if(rand()<.53&&abs(x)<2.2)continue
 for(let j=0;j<R(1,4);j++)box(x+R(-.162,.162),y+j*.121,Z,R(.121,.385),.103,.06,pick([0xceaa85,0xe4c397,0xddba8a]))
 }
 for(let s of [-1,1]){
 for(let i=0;i<13;i++)box(3.34*s,.171+.33*i,Z,i%2?.499:.357,.319,.361,tone(0xcdac83,R(.83,1.11)))
 box(s*3.39,.241,Z,.691,.512,.57,0xb49b82)
 group(s*w/2,0,0,s*pi/2,()=>{
 masonry(d,.81,0,.253,0xbaa58e)
 for(let x of [-2.534,0,2.534]){
 arch(x,1,.052,1.445,2.706,0xb79b7a)
 arch(x,1.142,.128,1.162,2.45,0x624638)
 arch(x,1.2,.19,.985,2.305,[255,180,93])
 box(x,2.23,.251,.066,2.25,.07,wood);box(x,2.576,.251,1.037,.079,.064,wood)
 }
 })
 arch(s*2.392,1.57,Z+.071,.865,2.011,0xad9177)
 arch(s*2.392,1.654,Z+.119,.703,1.81,0x684437)
 arch(s*2.392,1.721,Z+.17,.514,1.654,[294,189,84])
 box(s*2.392,2.49,Z+.24,.047,1.607,.071,wood)
 box(s*2.392,2.738,Z+.24,.59,.064,.071,wood)
 box(s*2.392,1.556,Z+.19,1.014,.122,.3,0xd2b284)
 lantern(1.674*s,1.79,Z+.322,.86)
 for(let i=0;i<6;i++)box(1.215*s,.194+i*.383,Z+.136,.349,.357,.36,tone(0xdbc19a,R(.85,1.1)))
 }
 arch(0,.118,Z+.09,2.238,3.3,dark)
 arch(0,.14,Z+.16,2.04,3.134,wood)
 for(let i=0;i<13;i++){
 let a=(i-6)*pi/13
 box(1.224*sin(a),2.259+1.224*cos(a),Z+.142,.284,.357,.364,tone(0xdbc19a,R(.87,1.079)),0,0,-a)
 }
 for(let i=-5;i<=5;i++){
 let h=2.24+sqrt(1-(i*.181)**2)
 box(i*.181,h/2,Z+.207,.173,h,.096,tone(0x815032,R(.9,1.12)))
 }
 box(0,1.711,Z+.266,.064,3.117,.077,beamC)
 for(let s of [-1,1]){
 for(let y of [.608,2.13]){
 box(.623*s,y,Z+.273,.768,.086,.058,metal)
 ball(.225*s,y,Z+.28,.098,.076,.043,metal)
 }
 ring(.217*s,1.382,Z+.316,.084,.024,gold)
 }
 rosette(0,4.797,Z+.107,.791)
 for(let j=0;j<3;j++)slab(0,.021+j*.074,Z+.931-j*.31,3.79-.41*j,.143,1.491-.335*j,.054,tone(0xc6af98,1-.044*j))
 portal(0,5.023,'church')
 for(let s of [-1,1]){
 for(let i=0;i<19;i++){
 let h=R(.04,3.538),x=3.312-.209*sin(h*2)-.221*rand()
 bush(s*x,h,Z+.179,R(.146,.298))
 }
 for(let i=0;i<12;i++)grass(s*R(1.502,3.926),R(4.5,5.91),2.303)
 bush(2.772*s,.066,4.669,.714)
 }
 // belfry
 let bx=0
 group(bx,0,1.278,0,()=>{
 box(0,5.811,0,2.098,2.275,2.095,wall)
 for(let [y,w,h,col] of [[6.68,2.45,.153,beamC],[6.827,2.281,.17,stone],[8.34,2.35,.151,wood],[8.473,2.593,.154,beamC]])box(0,y,0,w,h,w,col)
 for(let s of [-1,1])for(let t of [-1,1]){box(.89*s,7.557,.89*t,.324,1.401,.324,wall);box(.89*s,7.974,.89*t,.406,.158,.406,stone)}
 cyl(0,7.593,0,.418,.674,0xbd7932,16,.249)
 cyl(0,7.245,0,.506,.189,0xe6a341,16,.361)
 ball(0,7.071,0,.103,.143,.103,metal)
 for(let i=0;i<4;i++)group(0,0,0,i*pi*.5,()=>{
 for(let s of [-1,1])beam(s*.73,7.838,.88,s*.399,8.283,.88,.097,stone,true)
 })
 for(let i=0;i<5;i++)cyl(0,8.682+i*.262,0,1.971-.341*i,.343,0x596c63,4,1.532-.341*i,pi*.25)
 cyl(0,9.915,0,.228,.2,gold)
 cross(0,10.512,0,1.197,0x63472c)
 })
 })
}
function bench(x,z,ang=0,pew=false){
 group(x,0,z,ang,()=>{
 block(0,0,2.04,.634,0,1)
 for(let s of [-1,1]){
 box(s*.893,.276,0,.164,.465,.536,beamC)
 box(s*.893,.632,-.266,.159,.924,.117,wood,0,-.12)
 if(pew)box(s*.963,.646,0,.142,.439,.594,wood)
 }
 for(let j=0;j<3;j++)box(0,.487,(j-1)*.19,2.051,.083,.176,wood)
 for(let j=0;j<2;j++)box(0,.791+j*.188,-.309,2.061,.164,.081,wood,0,-.062)
 })
}
function outside(){
 road()
 for(let i=0;i<35;i++){
 let a=i*2.4,d=R(43,66),r=R(12,24)
 ball(d*sin(a),-1.67,d*cos(a),r,R(7,15),r,pick([0x829975,0xb49168,0x8eaa87,0xb1a079]),10)
 }
 for(let i=0;i<104;i++){
 let a=i*2.4,d=R(25,41)
 tree(d*sin(a),d*cos(a),R(4,11),pick([0,0,1,2]),true)
 }
 chapel()
 cottage(7.622,3.519,-1.167,5.656,3.373,0xffdfa5,0xb54c2c,true)
 cottage(-7.59,4.535,1.087,5.935,4.981,0xf8cb92,0xa64b32)
 cottage(-8.827,-5.9,.47,5.593,3.256,0xf6d4a1,0x8c4937)
 cottage(10.1,-7.755,-.564,5.416,4.93,0xffdb9c,0x93513d)
 cottage(-8.603,15.163,2.287,6.144,3.423,0xf6d495,0xb55634)
 cottage(8.857,14.77,-2.014,6.092,3.34,0xe5af88,0x955531)
 for(let s of [-1,1]){
 cottage(s*16.98,7.833,-2.975,5.471,3.153,0xf7c998,0x715453,false,true)
 cottage(s*18.442,-6.932,.144,5.581,3.719,0xffdea3,0x8b4635,false,true)
 cottage(s*7.48,-19.82,-s*.518,5.787,4.091,0xf3b686,0x77685a,false,true)
 fence(s*3.11,-7.05,8,s>0?0:pi)
 fence(s*3.19,-5.89,7,-pi/2)
 fence(s*3.43,9.31,7,-pi/2)
 fence(s*2.99,18.61,10,s>0?0:pi)
 for(let i=0;i<5;i++)tree(s*R(3.989,6.559),R(-16.355,-9.465),R(4.6,8.4),2)
 tree(s*5.04,-6.851,s>0?7.188:6.122,s>0?0:1)
 tree(s*4.473,-3.496,4.264,s>0?1:0)
 tree(s*5.737,9.196,6.683,s>0?1:0)
 tree(s*4.647,13.062,5.551,0)
 for(let i=0;i<14;i++)tree(s*R(12,21),pick([-1,1])*R(9,23),R(4.63,8),pick([0,0,1,2]),true)
 for(let j=0;j<123;j++){
 let x=s*R(2.799,4.1),z=R(-9.41,19.849)
 if(abs(z-.5)<1.96||abs(z-4.12)<1.192)continue
 grass(x,z,R(.85,2.4),7)
 if(j%4===0)bush(x+.24*s,.019,z,R(.196,.557))
 if(j%3===0)for(let k=0;k<4;k++)flower(x+R(-.2,.1),.067,z+R(-.2,.2),R(.91,1.702))
 }
 lamp(s*3.139,7.68,3.415)
 lamp(s*3.034,-2.125,3.344)
 lamp(s*3.09,15.718,3.403)
 garland([s*3.139,3.351,7.68],[s*3.034,3.273,-2.125],.692,13)
 garland([s*3.139,3.378,7.68],[s*3.421,4.706,12.193],.622,8)
 garland([s*3.034,3.273,-2.125],[s*6.64,4.331,-6.492],.511,9)
 pot(s*2.944,0,7.221,1.461)
 pot(s*3.144,0,6.622,.903)
 pot(s*3.104,0,-2.661,1.283)
 bench(s*5.141,19.995,pi)
 }
 garland([-5.431,6.044,6.563],[5.336,5.987,5.681],.761,17)
 // Low dry stone walls edging chapel garden
 for(let s of [-1,1])for(let k=0;k<3;k++){
 for(let i=0;i<11;i++)slab(s*(4.263+.772*i+k%2*.18),k*.247+.076,-9.35,.764,.245,.482,.04,tone(0xac9c80,R(.84,1.12)))
 if(k===0)block(s*8,-9.35,8.48,.47,0,.71)
 }
 for(let s of [-1,1]){bush(s*3.053,.128,-8.25,.688);bush(s*3.342,0,8.511,.511)}
 tree(0,24.13,7.59,1)
 for(let i=0;i<4;i++){bush(-2+i*1.4,.041,22.992,1.073)}
}
function room(ch){
 let w=ch?8.4:7.478,d=ch?12:8,H=5
 box(0,-.17,0,w,.241,d,beamC)
 for(let i=0;i<d/.32;i++)box(0,-.041,i*.32-d*.5+.153,w,.077,.306,tone(ch?0xbf9a78:0xc88954,R(.91,1.075)))
 box(0,H+.038,0,w,.12,d,wood)
 for(let i=0;i<4;i++){
 let W=i%2?d:w,D=i%2?w:d
 group(0,0,0,i*pi/2,()=>{
 box(0,H/2,-D/2,W+.128,H,.15,ch?0xe8c79d:0xfad3a3)
 for(let i=0;i<18;i++)for(let j=0;j<11;j++){
 let a=i*W/18-W/2,b=a+W/18,y=j*H/11,u=y+H/11,Z=-D/2+.079
 quad(local(a,y,Z),local(b,y,Z),local(b,u,Z),local(a,u,Z),ch?0xe7cea8:0xf8d398)
 }
 box(0,.479,-D/2+.08,W,.994,.117,0x99643e)
 for(let k=0;k<W/.354;k++)box(-W/2+k*.354,.467,-D/2+.145,.335,.941,.048,wood)
 for(let y of [.088,.973,4.268])box(0,y,-D/2+.16,W,.133,.168,beamC)
 for(let k=-1;k<=1;k++){
 let x=k*W*.315,z=-D/2+.125
 if(i%2&&ch){
 arch(x,1.322,z,1.641,2.726,wood)
 for(let j=-1;j<=1;j++)arch(x+j*.483,1.434,z+.066,.419,j===0?2.426:2.062,j===0?lit:j>0?[147,176,177]:[221,133,105])
 box(x,2.573,z+.136,1.489,.083,.051,wood)
 glow(x,2.535,z+.297,2.973)
 }else if(!ch&&(i%2||k!==0))windowBox(x,2.331,z,true,false,false)
 box((k+.5)*W/3,2.45,z,.225,4.901,.276,beamC)
 }
 })
 }
 for(let j=-2;j<=2;j++)box(0,H-.127,j*2.33,w,.282,.249,beamC)
 arch(0,0,d/2-.135,1.971,2.858,beamC)
 arch(0,.008,d/2-.207,1.749,2.69,wood)
 ball(-.63,1.2,d/2-.327,.078,.078,.078,gold)
 portal(0,d/2-.511,'village')
 if(ch){
 box(0,.004,.067,1.594,.031,d-.383,0x9c4231)
 for(let s of [-1,1]){
 box(.737*s,.023,.067,.042,.011,d-.411,gold)
 for(let i=0;i<3;i++)bench(s*1.976,i*1.756-1.16,pi,true)
 rosette(2.37*s,3.074,-5.818,.843)
 for(let i=0;i<5;i++){
 let x=s*(1.701+i*.314)
 cyl(x,.576,-4.43,.096,1.15,wood)
 cyl(x,1.198,-4.43,.146,.092,gold)
 cyl(x,1.476,-4.43,.083,.489,cream)
 ball(x,1.834,-4.43,.055,.139,.056,lit)
 glow(x,1.836,-4.43,.812)
 }
 pot(1.953*s,0,-3.785,1.421)
 }
 cross(0,3.123,-5.787,2.462,gold)
 cross(0,3.123,-5.693,2.334,0x78402a)
 box(0,.545,-4.296,2.337,1.103,.867,wood)
 box(0,1.148,-4.296,2.573,.141,1.149,cream)
 box(0,.831,-3.81,.743,.702,.033,0x965239)
 cross(0,.861,-3.775,.421,gold)
 block(0,-4.64,6.45,1.58,0,1.2)
 }else{
 box(-.78,.009,-.242,4.054,.04,3.341,0x9f4335)
 box(-.78,.034,-.242,3.787,.021,3.11,0xecad5a)
 box(-.78,.059,-.242,3.663,.026,2.985,0xb65d40)
 cyl(-.913,.45,-.596,.168,.9,beamC,10)
 cyl(-.913,.927,-.596,1,.168,wood,24)
 block(-.913,-.596,1.893,1.864,0,1.06)
 pot(-1.122,1.013,-.78,.835)
 for(let x of [-.44,-1.498]){cyl(x,1.125,-.241,.121,.198,cream,12);cyl(x,1.226,-.241,.094,.012,beamC,12);ring(x+.124,1.143,-.241,.058,.018,cream)}
 bench(-1.024,-2.071)
 box(0,1.994,-3.802,1.441,1.788,.207,wood);box(0,1.994,-3.677,1.251,1.593,.078,cream);cross(0,2.01,-3.544,1.147,beamC)
 box(3.096,.38,-2.328,1.155,.758,2.729,wood);box(3.096,.804,-2.328,1.244,.125,2.849,cream)
 block(3.096,-2.328,1.244,2.849,0,1.21)
 for(let i=0;i<4;i++)pot(3.146,.886,-1.364-i*.639,.872)
 for(let s of [-1,1]){pot(s*3.045,0,3.176,1.927);lantern(s*1.047,1.881,-3.519,1.221)}
 }
}
for(let id of ['village','church','house']){
 start()
 if(id==='village')outside()
 else room(id==='church')
 let geo=flush()
 console.log(id,geo.p.length/3,geo.ix.length/3)
 bake(geo,id)
 writeFileSync('dist/'+id+'.json',JSON.stringify(env,(k,v)=>typeof v==='number'?+v.toFixed(3):v))
}
