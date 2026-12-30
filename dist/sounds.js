let ctx,bus,nextStep=0,nextBird=0
export function soundOn(enable){
 if(enable){
 ctx??=new AudioContext()
 ctx.resume()
 if(!bus){bus=ctx.createGain();bus.connect(ctx.destination)}
 bus.gain.value=.6
 nextBird=0
 }else if(bus){bus.gain.value=0}
}
function chirp(f,end,len,gain,delay=0,type='sine'){
 if(!bus||!bus.gain.value)return
 let a=ctx.currentTime+delay,osc=ctx.createOscillator(),env=ctx.createGain()
 osc.type=type;osc.frequency.setValueAtTime(f,a);osc.frequency.exponentialRampToValueAtTime(end,a+len)
 env.gain.setValueAtTime(.00001,a);env.gain.exponentialRampToValueAtTime(gain,a+.011);env.gain.exponentialRampToValueAtTime(.00001,a+len)
 osc.connect(env);env.connect(bus);osc.start(a);osc.stop(a+len+.03)
}
export function chime(){
 for(let s of [1,2.017,2.72,3.977,5.08])chirp(536*s,535.3*s,2.57/s,.102/s)
}
export function foley(t,speed,outside){
 if(!bus||!bus.gain.value)return
 if(speed>.1&&t>nextStep){nextStep=t+(speed>1?.212:.323);chirp(136,55,.18,.136,0,'triangle');chirp(550,123,.069,.028,.02,'triangle')}
 if(outside&&t>nextBird){
 nextBird=t+3+Math.random()*6
 let f=1700+Math.random()*700
 chirp(f,.7*f,.21,.045);chirp(f*.97,f*1.25,.127,.029,.157);chirp(f,.95*f,.162,.022,.273)
 }
}
