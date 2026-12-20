// All distances are in the same orthographic projection as the island art.
// A dragon stays at (x, y) on the meadow. Only the sprite lifts from its shadow.
function home(id, x, y, w, dir, kind) {
  return Object.freeze({id, x, y, w, dir, kind})
}

export const homes = Object.freeze([
  home('ashdrift',  -310, -42, 130,  1, 'fire'),
  home('cinderwing',-105, -64, 149, -1, 'fire'),
  home('brook',      109, -69, 158,  1, 'tide'),
  home('nightveil',  312, -43, 133, -1, 'star'),
  home('fern',      -221, 100, 164,  1, 'grove'),
  home('voltclaw',   221, 102, 163, -1, 'star'),
  home('ember',        0, 155, 234,  1, 'fire'),
  home('duskfire',  -329, 241, 152,  1, 'fire'),
  home('nightbolt',  332, 242, 153, -1, 'star'),
  home('wraith',    -145, 315, 149, -1, 'tide'),
  home('umbra',      148, 322, 180,  1, 'star')
])

// Neighbours share a clock for a brief call and response. Their strides,
// resting lengths and idle phases differ so the day does not march in sync.
// Columns: repeat, offset, walk to friend, walk away, play delay, walk depth,
// idle, walk and flight descriptions, excursion X and height.
const habits = [
  [31,  1, 32, 17, .0,  4, 'Watching the embers','Following sparks','Riding the smoke', -55, 46],
  [31,  1, 26, 20, .6,  6, 'Warming up','Exploring','Circling the falls', 91, 150],
  [37, 17, 24, 25, .6,  2, 'Listening to water','Following ripples','Skimming the pool', -91, 149],
  [37, 17, 32, 16, .0,  7, 'On lookout','Patrolling','Gliding over the reef', 69, 42],
  [29,  7, 16, 33, .0, -4, 'Sunbathing','Foraging','Gliding over flowers', 14, 28],
  [29,  7, 16, 33, .6, -2, 'Gathering sparks','Chasing sparks','Darting about', -20, 27],
  [24,  0, 16, 16, .3, -8, 'Watching the flock','Exploring','Soaring over the pool', 15, 283],
  [33, 11, 18, 20, .6,  8, 'Basking','Searching the shore','Riding a thermal', -145, 22],
  [41, 26, 15, 16, .0, 10, 'On lookout','Patrolling','Banking by the shore', 134, 26],
  [33, 11, 18, 42, .0, -8, 'Daydreaming','Following the mist','Drifting on a breeze', -24, 44],
  [41, 26, 14, 39, .6, -8, 'Watching the tide','Inspecting the beach','Surveying the bay', 22, 44]
]
const {sin, cos, PI, min, max, floor} = Math
const cycle = n => n - floor(n)
const mix = (a,b,p) => a+(b-a)*p
const clamp = n => min(1,max(0,n))
const ease = n => {const p=clamp(n);return p*p*(3-2*p)}
const tau = 2*PI
const nightOwls = new Set(['nightveil','nightbolt','umbra','wraith'])
const showers = {
  ashdrift:'Watching the mist',cinderwing:'Chasing steam',brook:'Catching raindrops',
  nightveil:'Listening to rain',fern:'Drinking from leaves',voltclaw:'Watching the storm',
  ember:'Keeping warm',duskfire:'Warming up',nightbolt:'Listening for thunder',
  wraith:'Blending into mist',umbra:'Watching the clouds'
}

function hop(d,p) {
  d.pose='play'
  d.p=p
  const high=sin(PI*clamp((p-.14)/.73))**2
  d.lift=d.w*.103*high
  d.tilt=-d.dir*.068*sin(tau*p)*high
  d.status='Playing'
}

// Each walking segment accelerates, puts its feet down, then turns while
// stationary. The walk phase follows distance, even on a shortened stride.
function ground(i,time,night) {
  const h=homes[i], [period,offset,near,far,delay,depth,idle,walk]=habits[i]
  const t=cycle((time+offset)/period)*period
  const nocturnal=nightOwls.has(h.id)
  const d={...h,pose:'idle',p:cycle(time/3+i*.382),lift:0,tilt:0,status:night?(nocturnal?'On night watch':'Resting'):idle}
  function leg(start,length,from,to,dy1,dy2) {
    const q=clamp((t-start)/length)
    const p=ease(q)
    d.x+=h.dir*mix(from,to,p)
    d.y+=mix(dy1,dy2,p)+depth*.5*sin(PI*p)
    d.dir=h.dir*Math.sign(to-from)
    if(q>0&&q<1) {
      d.pose='walk'
      d.p=cycle(p*max(1,Math.round(Math.abs(to-from)/(.178*h.w))))
      d.status=walk
    }
  }
  if(t<8+delay){
    leg(.3+delay,1.55,0,near,0,depth)
    const elapsed=t-(3.1+delay)
    if(elapsed>=0&&elapsed<1.2)hop(d,elapsed/1.2)
  }else if(t<period-4){
    leg(8.32+delay,3.5,near,-far,depth,-depth*.5)
    const rest=13.1+delay
    const nap=night?!nocturnal:((floor((time+offset)/period)+i)%4===0)
    if(nap&&t>=rest&&t<period-5){
      d.pose='sleep'
      d.p=cycle((t-rest)/4)
      d.status='Napping'
    }
  }else leg(period-3.8,2.25,-far,0,-depth*.5,0)
  return d
}

// Ease out of ground motion and into a banked loop, then rejoin the current
// ground path. The shadow moves in depth as the wings carry the body up.
function soar(d,i,p,seconds,weight=1) {
  const h=homes[i],[,,,,,,,,description,dx,height]=habits[i]
  const u=sin(PI*p)**2
  const weightAtEnds=ease(min(p,1-p)*4)*weight
  const reach=u**.78
  const flap=cycle(seconds/1.35)
  d.x=mix(d.x,h.x+dx*reach,weightAtEnds)
  d.y=mix(d.y,h.y+reach*(20+24*sin(tau*p)),weightAtEnds)
  d.lift=mix(d.lift,reach*(height+20+24*sin(tau*p)+5*cos(tau*flap)),weightAtEnds)
  d.tilt=mix(d.tilt,-Math.sign(dx)*.138*sin(tau*p)*reach,weightAtEnds)
  d.dir=Math.sign(dx)*(p<.5?1:-1)
  d.pose='flight'
  d.p=flap
  d.status=description
}

// On Embertail’s high pass, the four smaller neighbours make room on
// either side of the pool. They return to their own tracks after landing.
function makeRoom(flock,acting) {
  const hero=flock[6]
  if(hero.lift<25)return
  const clear=ease((hero.lift-25)/128)
  for(let i=0;i<4;i++){
    const d=flock[i],side=Math.sign(homes[i].x)
    d.x=mix(d.x,side*((i===1||i===2)?202:338),clear)
    if(i!==acting&&clear>0&&clear<1&&d.pose!=='play'){
      d.pose='walk'
      d.p=cycle(3*clear)
      d.dir=side*(hero.dir===1?1:-1)
      d.status='Following the flock'
    }
  }
}

// Time comes from the scene. Freezing its clock freezes every activity.
// Each flight lasts six full wingbeats. Leave the sky clear between laps.
const flightOrder=[2,7,5,1,10,0,6,8,4,3,9]
const flightSeconds=8.1
const actionPoses=new Set(['flight','play','sleep','strike'])
function crossing(time) {
  const slot=floor((time-6)/19)
  const seconds=time-6-slot*19
  const index=seconds<flightSeconds?flightOrder[(slot%11+11)%11]:-1
  return {index,seconds}
}

// If another dragon is already flying, allow it to land before the requested
// take-off. The same handoff runs in reverse at the end of the action.
function handoff(time,action,acting) {
  const {age,duration}=action
  const settle=min(.95,duration*.21)
  const other=t=>{
    const {index}=crossing(t)
    return index!==-1&&index!==acting?settle:0
  }
  const start=other(time-age),end=duration-other(time-age+duration)
  return {
    phase:clamp((age-start)/(end-start)),
    remaining:age<start?1-ease(age/start):age>end?ease((age-end)/(duration-end)):0
  }
}

export function life(time,options={}) {
  if(!Number.isFinite(time))time=0
  const {night=false,rain=false,low=false,action}=options
  const acting=action&&actionPoses.has(action.pose)&&Number.isFinite(action.age)
    &&Number.isFinite(action.duration)&&action.age>=0&&action.age<action.duration
    ? homes.findIndex(h=>h.id===action.id) : -1
  const {index,seconds}=crossing(time)
  const request=acting>=0&&action.pose==='flight'?handoff(time,action,acting):null
  const flock=homes.map((h,i)=>{
    if(low) {
      const pose=acting===i?action.pose:night&&!nightOwls.has(h.id)?'sleep':'idle'
      const p={idle:0,sleep:.18,play:.41,strike:.59,flight:.88}[pose]
      const idle=rain?showers[h.id]:night?'On night watch':habits[i][6]
      const status={idle,sleep:'Napping',play:'Playing',strike:'Practising',flight:habits[i][8]}[pose]
      return {...h,pose,p,status,lift:0,tilt:0}
    }
    const d=ground(i,time,night)
    if(rain&&d.pose==='idle')d.status=showers[h.id]
    if(i===index) {
      const weight=request&&i!==acting?request.remaining:1
      if(weight>0)soar(d,i,seconds/flightSeconds,seconds,weight)
    }
    if(acting!==i)return d
    if(request) {
      if(request.remaining>0)d.status=request.phase===0?'Taking off':'Landing'
      else soar(d,i,request.phase,action.age)
      return d
    }
    // Let an interrupted dragon keep its own arc instead of diving to
    // ground level for a trick and jumping back up at the end of the tap.
    const start=time-action.age
    const passing=crossing(start).index===i||crossing(start+action.duration).index===i
    const amount=passing?0:ease(min(action.age,action.duration-action.age)/min(.58,action.duration*.35))
    const source=action.from
    if(!passing&&source?.id===h.id&&source.pose!=='flight'&&Number.isFinite(source.x)&&Number.isFinite(source.y)){
      d.x=mix(d.x,source.x,amount)
      d.y=mix(d.y,source.y,amount)
      if(source.dir===1||source.dir===-1)d.dir=source.dir
    }
    const phase=action.age/action.duration
    const lift=d.lift*(1-amount),tilt=d.tilt*(1-amount)
    if(action.pose==='play'){
      hop(d,phase)
      d.lift+=lift
      d.tilt+=tilt
    }else{
      d.lift=lift
      d.tilt=tilt
      d.pose=action.pose
      d.p=action.pose==='sleep'?cycle(action.age/4):phase
      d.status=action.pose==='sleep'?'Napping':'Practising'
    }
    return d
  })
  // A second tap can replace a manual flight before touchdown. Ease the
  // selected subject from the last visible frame so the camera follows too.
  if(!low&&acting>=0){
    const prior=action.from,d=flock[acting]
    if(prior?.id===d.id&&(prior.pose==='flight'||prior.lift>0)&&
       [prior.x,prior.y,prior.lift,prior.tilt].every(Number.isFinite)){
      const p=ease(action.age/min(.78,action.duration*.65))
      d.x=mix(prior.x,d.x,p)
      d.y=mix(prior.y,d.y,p)
      d.lift=mix(prior.lift,d.lift,p)
      d.tilt=mix(prior.tilt,d.tilt,p)
    }
  }
  makeRoom(flock,acting)
  return flock
}
