// Short, generated voices. Only enable(true), called from a user gesture, can
// create or resume a context. Muting detaches the bus, including queued notes.
type Cue='tap'|'cast'|'hit'|'ko'|'combo'|'victory'|'defeat'
type Voice='sine'|'triangle'|'air'
const roots:Record<string,number>={
  ember:294,brook:440,fern:196,voltclaw:587,ashdrift:330,cinderwing:392,
  duskfire:220,nightveil:247,wraith:370,nightbolt:494,umbra:147
}

export function sound(){
  let audio:AudioContext|undefined,bus:GainNode|undefined,hiss:AudioBuffer|undefined
  let limiter:DynamicsCompressorNode|undefined
  let lastTap=-1
  function enable(flag:boolean){
    try{
      if(!flag){
        const old=bus
        bus=undefined
        if(old&&audio){
          const context=audio
          old.gain.setTargetAtTime(0,context.currentTime,.003)
          setTimeout(()=>{
            old.disconnect()
            if(!bus&&context.state==='running'&&context.suspend)context.suspend().catch(()=>{})
          },22)
        }
        return
      }
      const Factory=window.AudioContext||(window as any).webkitAudioContext
      if(!Factory)return
      if(!audio||audio.state==='closed'){
        audio=new Factory() as AudioContext
        bus=undefined
        limiter=undefined
        lastTap=-1
        hiss=audio.createBuffer(1,Math.ceil(.6*audio.sampleRate),audio.sampleRate)
        const samples=hiss.getChannelData(0)
        for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1
      }
      if(!limiter){
        limiter=audio.createDynamicsCompressor()
        limiter.threshold.value=-14
        limiter.knee.value=9
        limiter.ratio.value=7
        limiter.attack.value=.002
        limiter.release.value=.09
        limiter.connect(audio.destination)
      }
      if(!bus){
        bus=audio.createGain()
        bus.gain.value=.66
        bus.connect(limiter)
      }
      if(audio.state!=='running')audio.resume().catch(()=>{})
    }catch{bus=undefined}
  }

  function play(cue:Cue,id='ember',move='attack'){
    if(!bus||!audio||audio.state!=='running'||!hiss)return
    const a=audio,out=bus,noise=hiss,now=a.currentTime
    // Exponential pitch slides and a soft attack keep fast casts clean.
    function voice(kind:Voice,hz:number,end:number,length:number,gain:number,delay=0,rise=.006){
      const start=now+delay,finish=start+length
      const env=a.createGain()
      env.gain.setValueAtTime(0,start)
      env.gain.linearRampToValueAtTime(gain,start+rise)
      env.gain.exponentialRampToValueAtTime(gain*.003,finish)
      env.connect(out)
      const slide=(f:AudioParam)=>{
        f.setValueAtTime(hz,start)
        f.exponentialRampToValueAtTime(end,start+length*.7)
      }
      if(kind==='air'){
        const src=a.createBufferSource(),band=a.createBiquadFilter()
        band.type='bandpass'
        band.Q.value=.76
        slide(band.frequency)
        src.buffer=noise
        src.connect(band).connect(env)
        src.start(start,Math.random()*.08)
        src.stop(finish)
      }else{
        const src=a.createOscillator()
        src.type=kind
        slide(src.frequency)
        src.connect(env)
        src.start(start)
        src.stop(finish)
      }
    }
    function bell(hz:number,delay=0,gain=.105,len=.36){
      voice('sine',hz*1.008,hz,len,gain,delay)
      voice('sine',hz*2.015,hz*2,len*.49,gain*.26,delay)
    }
    const f=roots[id]||294,ult=move==='ultimate'
    try{
      switch(cue){
        case 'tap':
          if(now-lastTap<.05)return
          lastTap=now
          voice('sine',590,860,.078,.115)
          return
        case 'combo':
          bell(880,.038);bell(1175,.116,.092,.41)
          return
        case 'ko':
          voice('triangle',294,73,.31,.14,.035)
          voice('air',820,170,.32,.39,.01)
          return
        case 'victory':
          ;[294,370,440,587,880].forEach((hz,i)=>bell(hz,.101*i,.135,.54))
          voice('triangle',147,147,.63,.12,.30,.06)
          return
        case 'defeat':
          ;[330,294,220,147].forEach((hz,i)=>voice('triangle',hz,hz*.99,.48,.115,.135*i,.027))
          return
      }
      const hit=cue==='hit'
      if(move==='attack'){
        if(hit){
          voice('triangle',340,77,.175,.24)
          voice('air',2350,490,.145,.55)
          voice('sine',f*1.5,f*.92,.13,.082,.02)
        }else voice('air',800,3150,.206,.47,.018,.045)
        return
      }
      if(move==='mark'){
        if(hit)bell(f*1.5,.025,.14)
        else voice('sine',f*.7,f*1.6,.23,.115,.02,.043)
        voice('air',hit?2100:450,hit?620:1750,.21,.29)
        return
      }
      if(move==='signature'){
        // Keep the first note tied to the dragon. The second phrase starts
        // on the actual frame of contact, so half-speed casts still line up.
        if(id==='brook'){
          voice('air',510,1480,.34,.26,.01,.09)
          const notes=hit?[1,1.25,1.5,2]:[.75,1,1.5]
          notes.forEach((k,i)=>bell(f*k,i*.046,.1,.39))
          return
        }
        if(id==='fern'){
          for(let i=0;i<3;i++){
            voice('air',hit?1180:620,hit?380:2000,.115,.49,.064*i)
            voice('triangle',f*(1.5+.25*i),f*(1+.5*i),.14,.156,.064*i)
          }
          if(hit)bell(f*2,.04,.13)
          return
        }
        if(id==='wraith'){
          voice('air',hit?3600:680,hit?1140:2700,.36,.42,0,hit?.009:.078)
          ;[1,1.5,2,3].forEach((k,i)=>bell(f*k,hit?i*.031:i*.071,.11,.29))
          return
        }
        if(id==='nightveil'){
          voice('air',hit?3400:1800,hit?420:155,.29,.65,.01,hit?.008:.048)
          voice('sine',hit?f*3:f,f*.45,.255,.2)
          if(hit)bell(f*2,.071,.095,.29)
          return
        }
        if(id==='ashdrift'){
          voice('air',hit?1890:450,hit?480:1610,.39,.6,0,.055)
          for(let i=0;i<4;i++)voice('sine',f*(1+i*.13),f*(1.72+i*.26),.11,.12,i*.067)
          return
        }
        if(id==='umbra'){
          voice('air',hit?390:1240,hit?2210:270,.39,.54,0,.062)
          for(const ratio of [1,1.5,2]){
            voice('triangle',f*ratio*(hit?.67:2),f*ratio*(hit?2:1),.371,.117,.021*ratio,.077)
          }
          if(hit)bell(f*4,.158,.13)
          return
        }
        // For the five fire and storm variants, layer a signature accent
        // over their familiar element cues.
        if(id==='voltclaw')voice('triangle',f*2,f*.67,.184,.115,.045)
        if(id==='nightbolt')voice('air',480,3580,.14,.54,.059)
        if(id==='cinderwing')voice('sine',f*3,210,.174,.129,.084)
        if(id==='ember')voice('triangle',f*1.5,hit?94:f*2,.36,.145,.06)
        if(id==='duskfire')voice('sine',hit?184:88,hit?48:244,.4,.224,.03)
      }
      if(hit){
        voice('sine',ult?235:260,ult?55:78,ult?.34:.2,ult?.34:.26)
        voice('air',1520,310,.19,.43)
      }else if(ult){
        // An extra rising chord leaves room for impact, even at fast speed.
        voice('triangle',110,220,.36,.128,0,.135)
        ;[1,1.5,2].forEach((ratio,i)=>bell(f*ratio,.058*i,.081,.29))
      }
      switch(id){
        case 'ember':
        case 'duskfire':{
          const dark=id==='duskfire'
          voice('air',hit?2150:430,hit?240:2160,.36,.71,0,hit?.01:.082)
          voice('triangle',f,hit?f*.48:f*1.75,.28,.102,.018,.028)
          if(dark)voice('sine',f*1.5,f*.5,.43,.14,.026,.052)
          else for(let i=0;i<3;i++)voice('air',2450,920,.069,.35,i*.055)
          break
        }
        case 'brook':
          voice('air',480,2140,.32,.31,.01,.08)
          for(let i=0;i<3;i++)voice('sine',f*(.58+i*.185),f*(1.56+i*.24),.142,.12,.05*i)
          break
        case 'fern':
          ;[1,1.5,2].forEach((ratio,i)=>{
            voice('triangle',f*ratio*1.4,f*ratio,.178,.15,.055*i)
            voice('air',690,300,.08,.52,.055*i)
          })
          break
        case 'voltclaw':
        case 'nightbolt':{
          const count=id==='voltclaw'?3:2
          for(let i=0;i<count;i++){
            voice('triangle',f*(hit?2:1.3),f*.42,.099,.13,i*.064)
            voice('air',3650,790,.079,.38,i*.064)
          }
          if(count===2)voice('sine',f*.5,f*.24,.36,.15)
          break
        }
        case 'cinderwing':
          for(let i=0;i<3;i++){
            voice('air',1790,310,.19,.53,i*.057)
            voice('triangle',f*(1+i*.18),f*.28,.14,.15,i*.057)
          }
          break
        case 'ashdrift':
          voice('air',hit?1640:480,hit?410:1840,.46,.64,0,.075)
          voice('sine',f*1.5,f*.68,.39,.073,.026,.108)
          break
        default:{
          // A beating fifth for Nightveil, a ghost echo for Wraith and an
          // inverted cascade for Umbracrown’s Total Eclipse.
          const ghost=id==='wraith'
          for(const detune of [1,1.014]){
            voice('sine',f*detune,(hit?.75:1.5)*f*detune,.46,.084,0,.077)
          }
          voice('air',1150,380,.36,.37,.02,.092)
          if(ghost)bell(f*2,.134,.062,.38)
          if(id==='umbra'){
            voice('triangle',294,hit?73:440,.38,.143,0,.037)
            if(ult&&hit)[4,3,2,1].forEach((ratio,i)=>bell(ratio*f,i*.058,.108,.51))
          }
        }
      }
    }catch{ /* An interrupted mobile audio session must never stop a turn. */ }
  }
  return {enable,play}
}
