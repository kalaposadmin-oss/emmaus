import {T,ball,box,beam,ring,cyl,group,slab,flush,pi,sin,cos,min,max,tau,clamp} from './shapes.js'
import {mesh} from './engine.js'
const skin=0xf4ad78,shoe=0x6c3727,leather=0x9d4d25,brass=0xffc455,ivory=0xffedbf
function part(parent,x,y,z,fn){
 fn()
 let geo=flush()
 for(let j=0;j<geo.p.length;j+=3){
 let f=geo.n[j+1],d=geo.n[j],b=geo.n[j+2]
 let key=max(0,d*.64+f*.67-b*.39)
 let amb=.756+f*.196
 geo.c[j]=min(255,geo.c[j]*(amb+key*.449)+4)
 geo.c[j+1]=min(255,geo.c[j+1]*(amb+key*.327)+2)
 geo.c[j+2]=min(255,geo.c[j+2]*(amb+key*.15)+7)
 }
 let o=mesh(geo)
 o.matrixAutoUpdate=true;o.position.set(x,y,z)
 parent.add(o)
 return o
}
function shadow(parent){
 const p=[0,0,0],c=[159,0,0],ix=[]
 for(let i=0;i<24;i++){
 let a=tau*i/24
 p.push(.708*cos(a),0,.474*sin(a));c.push(0,0,0)
 ix.push(0,i+1,1+(i+1)%24)
 }
 const o=mesh({p:new Float32Array(p),c:new Float32Array(c),ix:new Uint16Array(ix)})
 o.userData.shadow=true;o.matrixAutoUpdate=true
 o.material=new T.ShaderMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false,
 vertexShader:'varying float a;void main(){a=color.r/255.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.18,.064,.04,a);}'})
 parent.add(o)
 return o
}
export function person(type){
 const child=type==='you',nen=type==='gran'
 const shirt=child?0xeaa120:nen?0x906298:0x498f82,pant=child?0x34435a:0x544340,hair=child?0x502820:nen?0xe4d6c4:0x58362e
 const root=new T.Group(),body=new T.Group(),arms=[],legs=[],knees=[]
 let blob=shadow(root);root.add(body)
 let torso=part(body,0,.686,0,()=>{
 ball(0,.023,0,.239,.297,.182,shirt,16)
 cyl(0,-.078,0,.228,.26,shirt,16,.198)
 cyl(0,-.196,0,.235,.055,child?0xc47821:shirt,16,.233)
 cyl(0,.27,0,.116,.16,skin)
 if(nen){
 cyl(0,-.272,0,.305,.502,0x6e4c7a,18,.224)
 cyl(0,-.476,0,.311,.048,0xc69fbf,18,.307)
 ball(0,-.208,.142,.222,.254,.148,ivory,16)
 ball(0,.039,.125,.157,.19,.081,ivory,12)
 ring(0,.04,.216,.048,.013,brass)
 }else if(child){
 ball(0,.163,-.144,.271,.121,.17,0xfdb534,16)
 for(let s of [-1,1]){
 ball(.137*s,.035,.13,.044,.208,.052,shoe,10,0,0,-s*.2)
 box(.142*s,.033,.182,.066,.045,.013,brass)
 ball(.141*s,.068,-.156,.057,.188,.065,shoe,10)
 }
 // leather rucksack with edge piping, buckles and stitched emblem
 group(0,-.025,-.228,0,()=>{
 slab(0,0,0,.369,.379,.196,.049,shoe)
 slab(0,-.028,-.073,.343,.282,.163,.037,0xb15d2a)
 slab(0,.084,-.086,.383,.164,.205,.038,0xc57a3b)
 for(let s of [-1,1]){
 box(s*.117,.023,-.191,.045,.202,.018,0x71351d)
 box(s*.117,-.013,-.206,.054,.051,.015,brass)
 box(s*.117,-.014,-.218,.031,.024,.009,shoe)
 }
 box(0,.089,-.196,.021,.082,.008,ivory)
 box(0,.1,-.198,.061,.019,.008,ivory)
 })
 cyl(0,.235,0,.195,.082,0xbc4824,16,.202)
 box(0,.039,.215,.012,.297,.011,0xffd172)
 }else{
 for(let s of [-1,1])box(s*.136,.04,.149,.055,.388,.064,shoe,0,0,-s*.19)
 }
 })
 const head=part(body,0,1.205,0,()=>{
 ball(0,0,.018,.366,.337,.327,skin,24)
 for(let s of [-1,1]){
 ball(s*.36,-.025,.022,.074,.089,.067,skin,12)
 ball(s*.371,-.024,.064,.041,.053,.039,0xe58966)
 ball(.207*s,-.08,.286,.058,.026,.014,0xf58c6e,8,s*.44)
 }
 ball(0,-.037,.351,.028,.022,.021,skin,8)
 for(let i=-2;i<=2;i++)beam(i*.022,-.111+i*i*.004,.334,(i+1)*.022,-.111+(i+1)**2*.004,.333,.008,0x7b3a2b)
 ball(0,.091,-.063,.398,.352,.346,hair,20)
 for(let i=0;i<12;i++){
 let a=i*tau/12
 let front=cos(a)
 ball(.295*sin(a),.043+front*.139,.274*front-.022,.117,.142,.124,hair,12,a,0,-.278)
 }
 if(child){
 let red=0xc93620,band=0xe34824
 ball(0,.212,-.02,.422,.362,.42,red,28)
 for(let i=0;i<28;i++){
 let a=tau*i/28
 ball(.306*cos(a),.373,.306*sin(a)-.02,.081,.192,.073,i%2?0xd94024:red,12,-a,0,.666)
 }
 group(0,.206,-.031,0,()=>{
 cyl(0,0,0,.421,.143,band,32,.413)
 for(let i=0;i<44;i++){
 let a=tau*i/44
 ball(.416*cos(a),.001,.416*sin(a),.019,.089,.031,i%2?band:0xe94e24,8,-a)
 }
 ring(0,.069,0,.404,.015,0xf76834,32,0,pi*.5)
 ring(0,-.068,0,.416,.014,0xc93319,32,0,pi*.5)
 box(-.183,0,-.386,.105,.092,.032,ivory,.432)
 box(-.185,0,-.406,.055,.042,.013,0xc37230,.432)
 },-.096,-.048)
 ball(.049,.584,-.093,.116,.11,.113,ivory,12)
 for(let i=0;i<10;i++)ball(.049+.078*cos(i*2.4),.58+.051*sin(i*1.62),-.093+.069*sin(i*2.4),.052,.057,.049,ivory,7)
 }else if(nen){
 ball(0,.33,-.273,.203,.21,.199,hair,16)
 ring(0,.278,-.205,.161,.033,0xb27185,16,.73)
 for(let s of [-1,1]){
 ring(.143*s,-.005,.336,.094,.012,0x734b35,20,s*.29)
 beam(s*.228,0,.308,s*.376,.029,.06,.012,shoe)
 ball(s*.372,-.1,.06,.025,.029,.025,brass)
 }
 beam(-.049,.013,.36,.049,.013,.36,.012,shoe)
 }else{
 cyl(0,.216,-.057,.48,.085,0xaa7432,20,.468)
 cyl(0,.319,-.057,.347,.166,0xdfaa58,18,.293)
 }
 })
 const eyes=part(head,0,0,0,()=>{
 for(let s of [-1,1]){
 ball(.145*s,.002,.317,.032,.057,.023,0x311f24,12,s*.399)
 ball(.137*s,.023,.337,.01,.012,.006,0xfff5cb)
 }
 })
 for(let s of [-1,1]){
 let leg=part(body,s*.111,.49,0,()=>{
 cyl(0,-.089,0,.088,.205,pant,10,.099);ball(0,-.188,0,.085,.09,.086,pant)
 })
 legs.push(leg)
 knees.push(part(leg,0,-.188,0,()=>{
 cyl(0,-.053,0,.077,.12,pant,10,.085)
 cyl(0,-.116,0,.079,.079,ivory,12)
 ball(0,-.197,.033,.101,.093,.143,shoe,14)
 cyl(0,-.149,0,.097,.072,leather,12)
 slab(0,-.256,.039,.193,.041,.264,.044,0x422923)
 box(0,-.18,.143,.129,.021,.031,brass)
 }))
 arms.push(part(body,s*.203,.815,0,()=>{
 ball(0,-.098,0,.091,.176,.104,shirt,12)
 cyl(0,-.196,0,.081,.168,shirt,12,.088)
 cyl(0,-.266,0,.081,.057,child?0xffc84a:ivory,10)
 ball(0,-.338,.024,.073,.087,.078,skin,12)
 ball(-s*.046,-.32,.077,.045,.046,.047,skin)
 }))
 }
 let stride=0
 function pose(t,dt,motion,air=0,sit=false,wave=false,ground=.046){
 stride+=dt*(motion>1?14:9.6)*min(1,motion)
 let swing=sin(stride)*motion
 let breath=sin(t*2.233),up=air>.006
 body.position.y=ground+air+(sit?.056:Math.abs(swing)*.055)+.007*breath
 blob.position.y=ground+.021
 blob.scale.setScalar(1-air*.32)
 head.position.y=1.21+breath*.009
 head.rotation.set(.019*breath+.028*motion,sin(t*1.55)*.069*(1-min(1,motion)),.026*swing)
 torso.rotation.y=.116*swing
 eyes.scale.y=(t*1.27)%5<.144?.12:1
 for(let i=0;i<2;i++){
 let s=i*2-1,a=s*swing
 legs[i].rotation.x=sit?-1.49:up?-.49+s*.397:a*.702
 knees[i].rotation.x=sit?1.46:up?.78:max(.021,.87*motion*max(0,-cos(stride)*s))
 arms[i].rotation.x=sit?-.971:-a*.647-.127
 arms[i].rotation.z=s*(up?1.05:.184+.048*breath)
 if(wave&&i===0){arms[i].rotation.x=-.407;arms[i].rotation.z=-2.337+sin(t*5.6)*.367}
 }
 }
 return {root,pose}
}
