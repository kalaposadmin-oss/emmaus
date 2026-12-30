import {T,pi,sin,cos,atan2,hypot,min,max,abs,clamp} from './shapes.js'
import {makeRenderer,loadRoom} from './engine.js'
import {person} from './people.js'
import {clearAt,initColliders,ray,route,stepPlayer} from './motion.js'
import {soundOn,foley,chime} from './sounds.js'
const $=id=>document.getElementById(id),canvas=$('world'),panel=$('panel'),speech=$('speech'),act=$('action')
const camera=new T.PerspectiveCamera(52,innerWidth/innerHeight,.067,145),actors=new T.Group()
camera.rotation.order='YXZ'
const renderer=makeRenderer(canvas,$('fx'))
const you=person('you'),gran=person('gran'),farmer=person('farmer'),pos=you.root.position
actors.add(you.root,gran.root,farmer.root)
gran.root.position.set(2.43,0,4.61)
gran.root.scale.setScalar(1.04)
farmer.root.scale.setScalar(.968)
let room,clock=1,prev=0,lastRender=0,boom=5,angle=0,pitch=.057,distance=5.055,sensitivity=1,air=0,vel=0
let action=null,seat=null,automatic=null,changed=0,stage=0,muted=true,sprint=false,loading=true
let conversation=false
let joyX=0,joyY=0,grip=null,drag=null,zoom=null,toastTimer,queue=[],finalLine
const keys=new Set(),pointers=new Map(),isModal=()=>panel.open||speech.open||loading
const angleDelta=a=>atan2(sin(a),cos(a))
const smooth=(a,b,rate,dt)=>a+(b-a)*(1-Math.exp(-dt*rate))
const turn=(a,b,speed,dt)=>smooth(a,a+angleDelta(b-a),speed,dt)
try{stage=clamp(parseInt(localStorage.emmausChapter)||0,0,4)}catch{}
function progress(at){
 if(stage>=at)return
 stage=at
 try{localStorage.emmausChapter=String(at)}catch{}
 chime()
}
function notify(msg){
 clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').hidden=false
 toastTimer=setTimeout(()=>$('toast').hidden=true,2550)
}
function cancelInput(){
 keys.clear();joyX=joyY=0;grip=drag=null;zoom=null;pointers.clear();$('nub').style.transform=''
}
function dialog(lines,callback){
 cancelInput();automatic=null;queue=lines.slice();finalLine=callback;next()
}
function next(){
 if(!queue.length){
 speech.close();conversation=false;let done=finalLine;finalLine=null;done?.();return
 }
 let [speaker,text]=queue.shift()
 speech.querySelector('label').textContent=speaker
 speech.querySelector('p').textContent=text
 speech.querySelector('button').textContent=queue.length?'Lanjut':'Selesai'
 if(!speech.open)speech.showModal()
}
speech.querySelector('button').onclick=next
speech.oncancel=e=>{e.preventDefault();queue=[];next()}
function talk(){
 conversation=true
 you.root.rotation.y=atan2(2.43-pos.x,4.61-pos.z)
 if(stage===0)dialog([
 ['Nenek','Akhirnya sampai juga! Sini, Nak. Perjalanan dari kota pasti melelahkan.'],
 ['Kamu','Nek, itu kapel yang sering Nenek ceritakan? Kok kecil sekali? Rumputnya sudah setinggi jendela.'],
 ['Nenek','Dulu, waktu ibumu kecil, kami harus datang pagi-pagi supaya kebagian bangku. Lalu, satu per satu keluarga pindah ke kota.'],
 ['Nenek','Sekarang tinggal beberapa orang yang merawatnya. Cobalah masuk, Nak. Bangku dekat lorong itu tempat kita dulu duduk bersama.']
 ],()=>progress(1))
 else if(stage===3)dialog([
 ['Kamu','Nek, di kapel tadi aku membayangkan semua bangku itu penuh lagi. Bagaimana kalau kita ajak orang-orang pulang ke Emmaus?'],
 ['Nenek','Nenek masih punya dua sapu di belakang rumah. Untuk permulaan, kita berdua cukup.'],
 ['Kamu','Besok pagi kita mulai dari halaman. Setelah itu, aku mau mengajak teman-temanku ikut membantu.']
 ],()=>{progress(4);notify('Bab pertama selesai. Kamu masih bisa menjelajahi desa.')})
 else dialog([['Nenek',stage===4?'Terima kasih sudah pulang, Nak. Besok kita mulai membersihkan kapel bersama.':'Ikuti jalan batu sampai ke menara lonceng. Masuklah ke kapel dan duduk sebentar.']])
}
function goal(){
 if(stage===4)return ['Bab pertama selesai',0,0,'done']
 if(room.id!=='village'){
 if(room.id==='church'&&stage===2)return ['Duduk di bangku',0,2.21,'pew']
 return ['Kembali ke desa',...room.doors[0]]
 }
 if(stage===0||stage===3)return [stage===3?'Kembali ke Nenek':'Temui Nenek',2.43,4.61,'gran']
 return ['Masuk ke kapel',0,-8.977,'church']
}
function walk(x,z,range=.61){
 if(seat)stand()
 let r=route(room,pos.x,pos.z,x,z,range)
 if(!r){notify('Jalan terhalang. Coba dekati dari sisi lain.');return}
 automatic=r.length?r:null
 if(!r.length&&!seat){action=getAction();if(action)interact()}
}
function walkGoal(){
 panel.close()
 let [,x,z,id]=goal()
 if(id==='done')return showMap()
 walk(x,z,id==='gran'?1.36:.67)
}
function sit(x,z){
 let backup=pos.clone()
 seat={backup}
 pos.set(x,0,z);air=vel=0;angle=0;you.root.rotation.y=pi;pitch=.133
 if(stage===2){
 dialog([['Kamu','Kayu bangkunya sudah kasar. Tapi dari sini, cahaya dari kaca patri masih jatuh tepat di depan altar.'],['Kamu','Tuhan, bantulah aku melihat apa yang bisa kulakukan bersama Nenek untuk Emmaus.']],()=>progress(3))
 }
}
function stand(){
 if(!seat)return
 pos.copy(seat.backup);seat=null
}
async function go(id,x,z,yaw=0,initial=false){
 loading=true;cancelInput();automatic=null;seat=null;air=vel=0;action=null
 $('cover').classList.remove('loaded')
 try{
 let next=await loadRoom(id)
 if(!next.bounds)initColliders(next)
 room=next;room.scene.add(actors)
 if(id==='village'&&x===0&&z===9&&innerWidth/innerHeight<.64)x=.46
 pos.set(x,0,z);angle=yaw;pitch=.057;boom=room.id==='village'?distance:2.95
 you.root.rotation.y=pi+yaw
 gran.root.visible=farmer.root.visible=id==='village'
 $('where').textContent=id==='village'?'Desa Emmaus':id==='house'?'Rumah Nenek':'Kapel Tua'
 if(id==='church'&&stage===1)progress(2)
 loading=false
 update(0)
 $('cover').classList.add('loaded');$('cover').setAttribute('aria-hidden','true')
 if(initial)requestAnimationFrame(tick)
 }catch(err){
 console.error(err)
 $('cover').querySelector('p').innerHTML='Desa belum berhasil dimuat.<br><br><button class="primary">Coba lagi</button>'
 $('cover').querySelector('button').onclick=()=>location.reload()
 }
}
function getAction(){
 if(seat)return ['Berdiri',stand]
 let distance=(x,z)=>hypot(pos.x-x,pos.z-z)
 if(room.id==='village'){
 if(distance(2.43,4.61)<2.145&&distance(2.43,4.61)<distance(4.578,4.82))return ['Sapa Nenek',talk]
 if(distance(farmer.root.position.x,farmer.root.position.z)<1.615)return ['Sapa warga',()=>dialog([['Pak Yus','Sore, Nak! Dulu anak-anak berlari ke sini begitu lonceng dibunyikan. Sudah lama aku tak mendengarnya.']])]
 }
 for(let [x,z,to] of room.doors){
 if(distance(x,z)>1.68)continue
 if(to==='church')return ['Masuk kapel',()=>go('church',0,2.817)]
 if(to==='house')return ['Masuk rumah',()=>go('house',.471,1.389)]
 return ['Keluar',()=>room.id==='church'?go('village',0,-5.802,pi):go('village',3.039,5.855,1.975)]
 }
 if(room.id==='church'){
 if(pos.z< -2.44&&abs(pos.x)<2.84)return ['Berdoa',()=>dialog([['Di depan altar','Tuhan Yesus, sertailah setiap keluarga yang pernah tinggal di Emmaus. Jagalah mereka yang pergi dan yang masih tinggal. Amin.']])]
 let row=clamp(Math.round((pos.z+1.16)/1.756),0,2)*1.756-1.16
 if(abs(pos.z-row)<1.186&&abs(pos.x)<3.91)return ['Duduk di bangku',()=>sit((pos.x<0?-1:1)*1.66,row-.172)]
 }
 if(room.id==='house'&&distance(-.913,-.596)<2.023)return ['Lihat meja',()=>dialog([['Rumah Nenek','Dua cangkir teh masih hangat. Sejak pagi, Nenek menyiapkan satu tempat untukmu di meja makan.']])]
 return null
}
function interact(){
 if(loading||panel.open)return
 if(speech.open)return next()
 if(!action||air>.061)return
 automatic=null;cancelInput();action[1]()
}
function visitMarker(){
 let [,,,id]=goal()
 if(id==='done'||id==='gran'){
 if(hypot(pos.x-2.43,pos.z-4.61)<2.145)talk();else walk(2.43,4.61,1.37)
 }else walkGoal()
}
$('marker').onclick=visitMarker
act.onclick=interact
function jump(){
 if(seat)return stand()
 if(!isModal()&&air<=0&&vel===0)vel=5.723
}
$('leap').onpointerdown=jump
$('leap').onclick=e=>{if(!e.detail)jump()}
$('sprint').onclick=()=>{sprint=!sprint;$('sprint').setAttribute('aria-pressed',sprint);notify(sprint?'Mode lari aktif':'Mode jalan aktif')}
function toggleSound(){
 muted=!muted;soundOn(!muted)
 $('audio').querySelector('use').setAttribute('href',muted?'#mute':'#sound')
 $('audio').title=muted?'Aktifkan suara':'Matikan suara'
 $('audio').setAttribute('aria-label',$('audio').title)
 if(!muted)chime()
}
$('audio').onclick=toggleSound
function show(title,content){
 cancelInput();automatic=null
 panel.querySelector('h2').textContent=title
 $('details').innerHTML=content
 if(!panel.open)panel.showModal()
}
$('closePanel').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel){let r=panel.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)panel.close()}}
function showMap(){
 let [title,tx,tz,id]=goal()
 let isOut=room.id==='village'
 show('Peta desa','<canvas width="792" height="528" id="minimap" aria-label="Peta dengan lokasi karakter dan tiga tempat yang dapat dikunjungi"></canvas><p><strong>'+title+'</strong> · '+(isOut?'Desa Emmaus':$('where').textContent)+'</p>'+
 (stage<4?'<button id="track" class="link primary">Jalan ke tujuan</button>':'')+
 '<hr><h3>Pindah tempat</h3><div class="row"><button id="toStart">Jalan desa</button><button id="toHome">Rumah Nenek</button><button id="toChurch">Kapel tua</button></div>')
 if($('track'))$('track').onclick=walkGoal
 $('toStart').onclick=()=>{panel.close();go('village',0,9)}
 $('toHome').onclick=()=>{panel.close();go('village',3.942,5.12,-1.167)}
 $('toChurch').onclick=()=>{panel.close();go('village',0,-8.052)}
 let ctx=$('minimap').getContext('2d')
 ctx.scale(2,2)
 ctx.fillStyle='#a0b367';ctx.fillRect(0,0,396,264)
 let X=x=>198+x*7,Y=z=>130+z*5.6
 function dot(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,pi*2);ctx.fill()}
 for(let i=0;i<134;i++)dot(198+sin(i*1.7)*182,132+cos(i*2.27)*123,6+cos(i)*4,i%2?'#819453':'#6a8b50')
 ctx.fillStyle='#edd498';ctx.fillRect(179,0,38,264);ctx.fillRect(0,122,396,22)
 for(let [x,z,a] of [[0,-14,0],[8,4,-1],[-8,5,1],[10,-8,-.5],[-9,-6,.4],[9,15,1],[-9,15,-1],[-17,8,0],[17,8,0]]){
 ctx.save();ctx.translate(X(x),Y(z));ctx.rotate(-a)
 ctx.fillStyle='#674530';ctx.fillRect(-18,-13,36,31);ctx.fillStyle=x?'#bd7041':'#e6bb77';ctx.fillRect(-18,-14,36,25);ctx.fillStyle=x?'#9b492a':'#ba723a';ctx.fillRect(-18,0,36,13);ctx.restore()
 }
 ctx.font='700 15px Nunito';ctx.textAlign='center';ctx.fillStyle='#2f3727';ctx.lineWidth=4;ctx.strokeStyle='#fff1c5'
 for(let [x,y,s] of [[198,28,'Kapel Tua'],[291,188,'Rumah Nenek'],[98,116,'Jalan Desa']]){
 ctx.strokeText(s,x,y);ctx.fillText(s,x,y)
 }
 if(isOut&&stage<4){dot(X(tx),Y(tz),9,'#76482a');dot(X(tx),Y(tz),7,'#ffbf42')}
 let px=isOut?X(pos.x):room.id==='church'?198:254,py=isOut?Y(pos.z):room.id==='church'?52:152
 dot(px,py,8,'#fffae0');dot(px,py,5.5,'#226b85')
 ctx.translate(px,py);ctx.rotate(-angle);ctx.fillStyle='#226b85';ctx.beginPath();ctx.moveTo(0,-15);ctx.lineTo(4,-8);ctx.lineTo(-4,-8);ctx.fill()
}
$('atlas').onclick=showMap
$('mission').onclick=()=>{
 let desc=['Nenek menunggumu di depan rumah berpintu hijau. Sapa dia untuk mendengar cerita tentang Emmaus.','Ikuti jalan batu menuju kapel di bawah menara lonceng. Dekati pintunya untuk masuk.','Duduklah di salah satu bangku kayu dan luangkan waktu sejenak.','Kembali ke rumah Nenek dan ceritakan apa yang kamu rasakan di kapel.','Kamu dan Nenek berjanji akan mulai merawat kapel bersama. Kamu bisa terus menjelajahi Emmaus.']
 show('Pulang ke Emmaus','<h3>'+goal()[0]+'</h3><p>'+desc[stage]+'</p><div class="row"><button id="seeMap">Peta desa</button>'+(stage<4?'<button class="primary" id="track">Jalan ke tujuan</button>':'<button class="primary" id="end">Jelajahi desa</button>')+'</div>')
 $('seeMap').onclick=showMap
 if($('track'))$('track').onclick=walkGoal
 if($('end'))$('end').onclick=()=>panel.close()
}
function options(){
 show('Pengaturan','<div class="setting"><label for="sensitivity">Kepekaan kamera</label><input id="sensitivity" type="range" min="0.35" max="2" step=".05" value="'+sensitivity+'"></div>'+
 '<div class="setting"><label for="range">Jarak kamera</label><input id="range" type="range" min="3" max="7.5" step=".05" value="'+distance+'"></div>'+
 '<hr><h3>Cara bermain</h3><p>Gunakan joystick atau ketuk permukaan jalan untuk berjalan. Geser layar untuk memutar kamera. Ikon lari mengubah kecepatan dan ikon lompat membuatmu melompat.</p>'+
 '<p class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Berjalan &nbsp; <kbd>Shift</kbd> Lari<br><kbd>E</kbd> Interaksi &nbsp; <kbd>Spasi</kbd> Lompat<br><kbd>M</kbd> Peta &nbsp; <kbd>R</kbd> Luruskan kamera</p>'+
 '<button class="link" id="home">Kembali ke jalan desa</button><button class="link" id="restart">Ulangi cerita</button>')
 $('sensitivity').oninput=e=>sensitivity=+e.target.value
 $('range').oninput=e=>distance=+e.target.value
 $('home').onclick=()=>{panel.close();go('village',0,9)}
 $('restart').onclick=()=>{
 show('Ulangi cerita?','<p>Progres bab ini di perangkatmu akan dihapus. Kamu akan tiba kembali di jalan desa.</p><div class="row"><button id="no">Batal</button><button class="primary" id="yes">Ulangi cerita</button></div>')
 $('no').onclick=options;$('yes').onclick=()=>{stage=0;try{localStorage.removeItem('emmausChapter')}catch{};panel.close();go('village',0,9)}
 }
}
$('options').onclick=options
addEventListener('keydown',e=>{
 if(loading)return
 if(speech.open){if(['KeyE','Space','Enter'].includes(e.code)){e.preventDefault();if(!e.repeat)next()}return}
 if(panel.open){if(e.code==='KeyM')panel.close();return}
 if(e.altKey||e.ctrlKey||e.metaKey)return
 keys.add(e.code)
 if(e.code==='Space'||e.code==='Escape')e.preventDefault()
 if(e.repeat)return
 if(e.code==='KeyM')showMap()
 if(e.code==='Escape')options()
 if(e.code==='KeyE')interact()
 if(e.code==='Space')jump()
 if(e.code==='KeyR'){angle=you.root.rotation.y-pi;pitch=.057}
})
addEventListener('keyup',e=>keys.delete(e.code))
addEventListener('blur',cancelInput)
document.addEventListener('visibilitychange',cancelInput)
const stick=$('stick')
function joystick(e){
 if(grip!==e.pointerId)return
 let r=stick.getBoundingClientRect(),dx=e.clientX-r.x-r.width/2,dy=e.clientY-r.y-r.height/2
 let maxDist=r.width*.282,len=max(hypot(dx,dy),maxDist)
 joyX=dx/len;joyY=dy/len
 $('nub').style.transform='translate('+maxDist*joyX+'px,'+maxDist*joyY+'px)'
}
stick.onpointerdown=e=>{
 if(grip!==null)return
 grip=e.pointerId;stick.setPointerCapture(grip);joystick(e)
}
stick.onpointermove=joystick
stick.onlostpointercapture=()=>{grip=null;joyX=joyY=0;$('nub').style.transform=''}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 if(pointers.size===1)drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:0,t:performance.now()}
 else drag=null
}
canvas.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 if(pointers.size>1){
 let [a,b]=[...pointers.values()],d=hypot(a[0]-b[0],a[1]-b[1])
 if(zoom)distance=clamp(distance+(zoom-d)*.015,3,7.5)
 zoom=d
 }else if(drag&&drag.id===e.pointerId){
 let dx=e.clientX-drag.x,dy=e.clientY-drag.y
 drag.moved+=abs(dx)+abs(dy)
 if(drag.moved>3){angle-=dx*.0053*sensitivity;pitch=clamp(pitch-dy*.0038*sensitivity,-.23,.819)}
 drag.x=e.clientX;drag.y=e.clientY
 }
}
canvas.onpointerup=e=>{
 if(drag&&e.pointerId===drag.id&&drag.moved<6&&performance.now()-drag.t<400&&!seat){
 let v=new T.Vector3(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight,.5).unproject(camera).sub(camera.position).normalize()
 if(v.y<-.06){
 let p=camera.position.clone().addScaledVector(v,-camera.position.y/v.y)
 if(clearAt(room,p.x,p.z,.21))walk(p.x,p.z,.245)
 }
 }
}
canvas.onlostpointercapture=e=>{pointers.delete(e.pointerId);drag=null;zoom=null}
canvas.onwheel=e=>{distance=clamp(distance+e.deltaY*.0037,3,7.5)}

function update(dt){
 let outdoor=room.id==='village',zoomed=innerWidth/innerHeight<.83
 let dx=joyX+(keys.has('KeyD')||keys.has('ArrowRight')?1:0)-(keys.has('KeyA')||keys.has('ArrowLeft')?1:0)
 let dz=joyY+(keys.has('KeyS')||keys.has('ArrowDown')?1:0)-(keys.has('KeyW')||keys.has('ArrowUp')?1:0)
 const running=sprint||keys.has('ShiftLeft')||keys.has('ShiftRight')
 const speed=running?4.81:2.594
 let length=hypot(dx,dz),x=pos.x,z=pos.z
 if(length>.115){
 automatic=null
 if(seat)stand()
 let dist=dt*speed/max(1,length)
 stepPlayer(room,pos,(dx*cos(angle)+dz*sin(angle))*dist,(dz*cos(angle)-dx*sin(angle))*dist)
 }else if(automatic){
 let left=speed*dt
 while(automatic.length&&left>.0001){
 let [X,Z]=automatic[0],len=hypot(X-pos.x,Z-pos.z)
 if(len<.001){automatic.shift();continue}
 let d=min(left,len)
 stepPlayer(room,pos,(X-pos.x)*d/len,(Z-pos.z)*d/len)
 left-=d
 if(len-d<.001)automatic.shift()
 }
 if(!automatic.length)automatic=null
 if(!drag&&hypot(pos.x-x,pos.z-z)>.01)angle=turn(angle,atan2(x-pos.x,z-pos.z),4,dt)
 }
 let walking=hypot(pos.x-x,pos.z-z)>.0003?running?1.29:1:0
 if(walking)you.root.rotation.y=turn(you.root.rotation.y,atan2(pos.x-x,pos.z-z),19,dt)
 if(vel||air){air+=vel*dt-8.66*dt*dt;vel-=17.32*dt;if(air<=0){vel=0;air=0}}
 const ground=outdoor?(abs(pos.x)<1.6&&pos.z< -8.41&&pos.z> -10.1?.123:abs(pos.x)<2.69||abs(pos.z-.5)<1.77?.047:0):room.id==='church'?.024:.027
 you.pose(clock,dt,walking,air,!!seat,false,ground)
 if(outdoor){
 let ng=hypot(2.43-pos.x,4.61-pos.z)
 gran.root.rotation.y=turn(gran.root.rotation.y,ng<6.5?atan2(pos.x-2.43,pos.z-4.61):-.91,6,dt)
 gran.pose(clock+.911,dt,0,0,false,ng<6.73&&clock%8.2<3.21)
 let t=clock*.124+.433,X=-10.26+cos(t)*9.03
 farmer.root.position.set(X,0,.38)
 farmer.root.rotation.y=turn(farmer.root.rotation.y,-Math.sign(sin(t))*pi*.5,8,dt)
 farmer.pose(clock+.621,dt,abs(sin(t))*.671)
 }
 foley(clock,air||seat?0:walking,outdoor)
 let desired=outdoor?distance:room.id==='church'?min(3.34,distance):min(2.64,distance)
 let wanted=ray(room,pos.x,pos.z,sin(angle),cos(angle),desired,.202,1.689)
 boom=min(wanted,smooth(boom,wanted,8,dt))
 if(abs(boom-wanted)<.004)boom=wanted
 let d=max(.122,boom),ratio=clamp((d-1.4)/3.51,0,1)
 let rise=clamp((outdoor?.152:.361)+pitch,.008,1.041)
 let lift=1.08+max(0,1.62-d)*.309+air*.68
 let py=lift+d*Math.tan(rise)
 if(!outdoor)py=min(py,4.521)
 camera.fov=(zoomed?65:52)+(1-ratio)*10+(outdoor?0:8)
 camera.aspect=innerWidth/innerHeight
 camera.updateProjectionMatrix()
 camera.position.set(pos.x+d*sin(angle),py,pos.z+d*cos(angle))
 camera.rotation.set(-Math.atan2(py-lift,d)+(outdoor?.152*ratio:.131*clamp((d-1)/2,0,1)),angle,0,'YXZ')
 if(conversation){
 let ax=(pos.x+2.43)*.5,az=(pos.z+4.61)*.5
 let a=atan2(pos.x-2.43,pos.z-4.61)
 let best=0,score=-100
 for(let side of [-1,1]){
 let test=a+side*1.261,dx=sin(test),dz=cos(test)
 let rating=ray(room,ax,az,dx,dz,3.81,.175,1.73)-dx*.561
 if(rating>score){best=test;score=rating}
 }
 let D=min(zoomed?4.14:3.334,ray(room,ax,az,sin(best),cos(best),4.15,.176,1.736))
 camera.position.set(ax+D*sin(best),1.592,az+D*cos(best))
 camera.lookAt(ax,.797,az)
 }
 
 you.root.visible=conversation||d>1.491
 let justChanged=walking||Math.abs(boom-wanted)>.004||drag||air
 if(justChanged)changed=clock
 let visible=(x,z)=>{
 let dx=x-camera.position.x,dz=z-camera.position.z,dist=hypot(dx,dz)
 return ray(room,camera.position.x,camera.position.z,dx/dist,dz/dist,dist,0,1.76)>dist-.22
 }
 renderer.render(room,camera,actors,clock,clock-changed<.214,visible)
 let [goalText,gx,gz,target]=goal(),meter=hypot(pos.x-gx,pos.z-gz)
 if($('goal').textContent!==goalText){
 $('goal').textContent=goalText
 $('questIcon').setAttribute('href',stage===4?'#done':'#quest')
 }
 let meterText=target==='done'?'':Math.max(1,Math.round(meter))+' m'
 if($('meters').textContent!==meterText)$('meters').textContent=meterText
 const marker=$('marker')
 let isGran=target==='gran'||stage===4
 let P=outdoor&&renderer.project(isGran?2.43:0,isGran?1.935:2.834,isGran?4.61:-9.163,camera)
 let show=!speech.open&&P&&P[3]<25&&P[0]>12&&P[0]<innerWidth-12&&P[1]>97&&P[1]<innerHeight&&visible(isGran?2.43:0,isGran?4.61:-9.163)
 marker.hidden=!show
 if(show){
 marker.style.left=clamp(P[0],34,innerWidth-34)+'px';marker.style.top=P[1]+'px'
 let label=isGran?'Nenek':'Kapel'
 if(marker.querySelector('span').textContent!==label){
 marker.querySelector('use').setAttribute('href',isGran?'#talk':'#door')
 marker.querySelector('span').textContent=label;marker.setAttribute('aria-label','Dekati '+label)
 }
 }
 action=getAction()
 act.hidden=!action||!!automatic||!!speech.open
 if(action&&act.lastElementChild.textContent!==action[0])act.lastElementChild.textContent=action[0]
 $('hints').hidden=!act.hidden||!!seat
}
function tick(t){
 requestAnimationFrame(tick)
 if(document.hidden||loading){prev=t;return}
 if((isModal()&&t-lastRender<83)||(renderer.soft&&t-lastRender<30))return
 let dt=min(.184,(t-prev)/1000)
 prev=lastRender=t
 if(panel.open)return
 clock+=dt
 update(dt)
}
go('village',0,9,0,true)

