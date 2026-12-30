import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {initColliders,clearAt,stepPlayer,route,ray} from './dist/motion.js'
import {person} from './dist/people.js'
const rooms={}
for(const id of ['village','house','church']){
 const room={id,...JSON.parse(readFileSync('dist/'+id+'.json','utf8'))}
 rooms[id]=room
 initColliders(room)
 const data=gunzipSync(readFileSync('dist/'+id+'.bin'))
 let cursor=0,vertices=0
 while(cursor<data.length){
 let n=data.readUInt32LE(cursor),indices=data.readUInt32LE(cursor+4)
 assert(n>0&&indices%3===0)
 cursor+=8+n*9+n%2
 for(let j=0;j<indices;j++,cursor+=2)assert(data.readUInt16LE(cursor)<n)
 vertices+=n
 }
 assert.equal(cursor,data.length)
 console.log(id, vertices, 'vertices')
}
const game=rooms.village
function check(room,sx,sz,x,z,r){
 assert(clearAt(room,sx,sz),'blocked spawn '+[sx,sz])
 const steps=route(room,sx,sz,x,z,r);assert(steps,'no path to '+[x,z])
 const point={x:sx,z:sz}
 for(let [tx,tz] of steps){
 stepPlayer(room,point,tx-point.x,tz-point.z)
 assert(Math.hypot(point.x-tx,point.z-tz)<.0001)
 assert(clearAt(room,point.x,point.z))
 }
 assert(Math.hypot(x-point.x,z-point.z)<r)
 return point
}
for(let start of [[0,9],[.46,9],[0,-5.802],[3.039,5.855],[0,-8.052],[3.942,5.12]]){
 let gran=check(game,...start,2.43,4.61,1.36)
 check(game,gran.x,gran.z,0,-8.977,.67)
 check(game,...start,4.578,4.82,.89)
}
check(rooms.house,.471,1.389,0,3.49,.67)
check(rooms.church,0,2.817,0,5.489,.67)
let p={x:0,z:9};stepPlayer(game,p,0,-33);assert(p.z> -9.6&&p.z< -9)
assert(ray(game,0,-5.802,0,-1,5.1)<3.6)
assert(!clearAt(game,7.62,3.52));assert(!clearAt(rooms.house,0,4.35))
for(let type of ['you','gran','farmer']){
 const model=person(type)
 for(let step=0;step<50;step++){
 model.pose(step*.032,.032,step>.5?1:0,0,false,step>34)
 model.root.updateMatrixWorld()
 model.root.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 }
}
console.log('OK: spawn, collision, route, camera, animation')
