// Starfall's calls keep the three pitches of each species' arena voice, played
// here as soft, plucked notes. A creature answers even with the ambience offscreen.
import {ids} from '../../docs/species.mjs'
type Event='tap'|'friend'|'memory'|'fly'|'play'|'feed'|'select'|'beacon'|
 'warm'|'mist'|'sing'|'shine'|'hatch'|'gate'
const calls:Record<string,[number,number,number]>={
  ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],
  voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],
  duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],
  nightbolt:[494,370,740],umbra:[147,294,220]
}
// Keep each new family in the island's pentatonic scale. Book order is stable.
const scale=[220,247,294,330,370,440,494,587,659,740,880,988,1175]
ids.forEach((id,i)=>{
  if(calls[id])return
  const root=i%6,variation=Math.floor(i/6)
  calls[id]=[scale[root],scale[root+1+variation%3],scale[root+4+Math.floor(variation/3)]]
})
const unit=(x:number)=>Math.min(1,Math.max(0,x||0))
const between=(a:number,b:number)=>a+(b-a)*Math.random()

function mix(a:AudioContext,night:number,rain:number){
  const bus=a.createGain()
  bus.gain.value=0
  bus.gain.setTargetAtTime(.85,a.currentTime,.023)
  bus.connect(a.destination)
  const air=a.createBuffer(1,Math.ceil(a.sampleRate*2.7),a.sampleRate)
  const wave=air.getChannelData(0)
  for(let i=0;i<wave.length;i++)wave[i]=Math.random()*2-1

  const left=a.createStereoPanner?.(),right=a.createStereoPanner?.()
  if(left&&right){
    left.pan.value=-.68;right.pan.value=.68
    left.connect(bus);right.connect(bus)
  }
  const loops:AudioScheduledSourceNode[]=[]
  // Two different swell periods and two different sample offsets keep the
  // breakers from rising and falling together. A softer hiss fills the centre.
  function surf(side:number){
    const src=a.createBufferSource(),lo=a.createBiquadFilter(),hi=a.createBiquadFilter(),gain=a.createGain()
    src.buffer=air;src.loop=true
    lo.type='highpass';lo.frequency.value=side?96:460
    hi.type='lowpass';hi.frequency.value=side<0?820:side>0?1130:4400
    lo.Q.value=hi.Q.value=.58
    gain.gain.value=side?.036:rain*.037
    src.connect(lo).connect(hi).connect(gain).connect((side<0?left:side>0?right:null)??bus)
    src.start(0,between(0,2.6))
    loops.push(src)
    if(side){
      const tide=a.createOscillator(),depth=a.createGain()
      tide.frequency.value=side<0?.11:.076
      depth.gain.value=side*.022
      tide.connect(depth).connect(gain.gain)
      tide.start()
      loops.push(tide)
    }
    return gain.gain
  }
  surf(-1);surf(1)
  const shower=surf(0)
  function tone(hz:number,to:number,delay:number,len:number,volume:number,kind:'sine'|'triangle'|'air'='sine',out:AudioNode=bus,rise=.012){
    const t=a.currentTime+delay,env=a.createGain()
    env.gain.setValueAtTime(0,t)
    env.gain.linearRampToValueAtTime(volume,t+rise)
    env.gain.exponentialRampToValueAtTime(volume*.001,t+len)
    env.connect(out)
    function glide(p:AudioParam){
      p.setValueAtTime(hz,t)
      p.exponentialRampToValueAtTime(to,t+len*.61)
    }
    if(kind==='air'){
      const src=a.createBufferSource(),band=a.createBiquadFilter()
      band.type='bandpass';band.Q.value=.78
      glide(band.frequency)
      src.buffer=air;src.connect(band).connect(env)
      src.start(t,between(0,1.7));src.stop(t+len)
    }else{
      const src=a.createOscillator()
      src.type=kind;glide(src.frequency)
      src.connect(env);src.start(t);src.stop(t+len)
    }
  }
  function bell(hz:number,t:number,len:number,level:number,out?:AudioNode){
    tone(hz*1.004,hz,t,len,level,'sine',out)
    tone(hz*2.02,hz*2,t,len*.43,level*.21,'sine',out)
  }
  let bird=a.currentTime+between(1.2,3.8),chime=a.currentTime+between(11,23)
  let lastTap=-1,lastVoice=-1,lastPrize=-1,lastCare=-1,lastHatch=-1
  function weather(dark:number,wet:number){
    const now=a.currentTime
    if(wet!==rain){
      rain=wet
      shower.setTargetAtTime(wet*.037,now,.38)
    }
    // Piggyback on the world's weather clock. No timer or catch-up queue when
    // a tab goes to sleep. Leave gaps between the birds and the distant bells.
    if(now>=bird){
      const side=Math.random()<.5?left:right,amp=(1-.72*wet)*.011
      if(dark>.55){
        const f=between(2700,3250)
        for(let i=0;i<6;i++)tone(f,f*1.04,i*.068+(i>=3?.17:0),.062,amp*.42,'sine',side)
      }else{
        const f=between(1240,1690)
        tone(f,f*1.56,0,.19,amp,'sine',side,.055)
        tone(f*1.31,f*.78,.174,.22,amp*.86,'sine',side,.034)
        if(Math.random()<.55)tone(f*.9,f*1.2,.53,.17,amp*.49,'sine',side,.04)
      }
      bird=now+between(4,11)+rain*6
    }
    if(now>=chime&&now-lastVoice>2&&now-lastPrize>2){
      const chord=dark>.55?[494,740,587]:[587,880,659]
      chord.forEach((f,i)=>bell(f,i*between(.28,.44),1.65,.016-i*.002,i===1?right:left))
      chime=now+between(21,44)
    }
  }
  function play(event:Event,id:string){
    const now=a.currentTime
    if(event==='tap'){
      if(now-lastTap<.075)return
      lastTap=now
      tone(620,815,0,.097,.075)
      return
    }
    const [f,g,h]=calls[id]||calls.ember
    if(event==='hatch'){
      if(now-lastHatch<.48)return
      lastHatch=now
      // Two brittle shell ticks and a tiny answering chirp before the call.
      for(const t of [0,.063]){
        tone(3100,660,t,.066,.108,'air',bus,.002)
        tone(760,245,t,.048,.04,'triangle',bus,.003)
      }
      tone(g*.75,h,.105,.14,.047)
      const chord=[f,g,h,h*1.5]
      chord.forEach((hz,i)=>bell(hz,.18+.096*i,.54+i*.095,.072))
      return
    }
    if(event==='warm'||event==='mist'||event==='sing'||event==='shine'||event==='gate'){
      if(now-lastCare<.046)return
      lastCare=lastVoice=now
      if(event==='warm'){
        tone(245,1080,0,.34,.085,'air',bus,.053)
        tone(f*.6,f,.018,.39,.087,'triangle',bus,.041)
      }else if(event==='mist'){
        tone(2600,1300,0,.3,.077,'air',bus,.036)
        tone(g,g*2,.04,.11,.051)
        tone(h,h*1.7,.122,.105,.044)
      }else if(event==='sing'){
        tone(f*.95,f,.016,.24,.075)
        tone(f,g,.116,.28,.062)
        tone(h,h*1.014,.206,.285,.06)
      }else if(event==='shine'){
        bell(g*1.5,.012,.28,.054)
        bell(h*2,.084,.39,.048)
      }else{
        bell(h,.012,.185,.064)
      }
      return
    }
    if(event==='friend'||event==='memory'||event==='beacon'){
      if(now-lastPrize<.35)return
      lastPrize=now
      const motif=event==='beacon'?[294,440,587,740,880,1175]:event==='memory'?[f,g,h,h*1.5]:[f,g,h]
      motif.forEach((note,i)=>bell(note,.06+i*.136,.85,.094-i*.006))
      return
    }
    if(now-lastVoice<.092)return
    lastVoice=now
    if(event==='fly'){
      for(const t of [0,.36,.73])tone(260,1640,t,.39,.17,'air',bus,.132)
      bell(g,.16,.42,.065);bell(h,.42,.6,.075)
    }else if(event==='feed'){
      for(const t of [0,.14]){
        tone(325,130,t,.125,.087,'triangle')
        tone(1130,470,t,.1,.085,'air')
      }
      tone(f,g,.32,.28,.081)
    }else{
      const bright=id==='voltclaw'||id==='nightbolt'
      const mist=id==='nightveil'||id==='wraith'||id==='umbra'
      const span=bright?.081:mist?.15:.116
      const notes=event==='play'?[g,f,h,h*1.5]:[f,g,h]
      notes.forEach((hz,i)=>{
        tone(hz*(bright?1.23:.935),hz,i*span,span*2.5,.088,mist?'sine':'triangle')
        tone(hz*2,hz*2.03,i*span,span*2.1,.023)
      })
      if(mist)tone(h*.5,h*.5,.15,.59,.06,'sine',bus,.093)
      else if(id==='brook')tone(f,f*2,.24,.18,.066)
      else if(id==='fern')tone(490,170,.09,.21,.14,'air')
      else tone(400,bright?3300:1400,0,.36,.082,'air',bus,.052)
    }
  }
  function hush(){
    const now=a.currentTime
    bus.gain.setTargetAtTime(0,now,.003)
    for(const src of loops)src.stop(now+.025)
    setTimeout(()=>bus.disconnect(),33)
  }
  return {weather,play,hush}
}

// Enable from a gesture. Unsupported audio and mobile autoplay restrictions
// leave every island interaction usable. Never replay sounds queued before mute.
export function soundscape(){
  let audio:AudioContext|undefined,voices:ReturnType<typeof mix>|undefined
  let dark=0,wet=0,done=false
  function enable(on:boolean){
    if(done)return
    try{
      if(!on){
        if(!voices)return
        voices.hush();voices=undefined
        const old=audio
        setTimeout(()=>{if(!voices&&old?.state==='running')old.suspend().catch(()=>{})},35)
        return
      }
      if(!audio||audio.state==='closed'){
        const Factory=window.AudioContext||(window as any).webkitAudioContext
        if(!Factory)return
        audio=new Factory() as AudioContext
        voices=undefined
      }
      if(audio.state!=='running')audio.resume().catch(()=>{})
      voices??=mix(audio,dark,wet)
    }catch{voices=undefined}
  }
  function weather(night:number,rain:number){
    dark=unit(night);wet=unit(rain)
    if(audio?.state==='running')voices?.weather(dark,wet)
  }
  function play(event:Event,id='ember'){
    if(audio?.state==='running')voices?.play(event,id)
  }
  function dispose(){
    if(done)return
    enable(false)
    done=true
    const old=audio
    audio=undefined
    if(old&&old.state!=='closed')setTimeout(()=>old.close().catch(()=>{}),39)
  }
  return {enable,weather,play,dispose}
}
