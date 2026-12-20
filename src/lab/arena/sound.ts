import {duration} from './feel.mjs'

// Short, generated voices. Only enable(true), called from a user gesture, can
// create or resume a context. Muting detaches the bus, including queued notes.
type Cue='tap'|'cast'|'hit'|'critical'|'dodge'|'guard'|'heal'|'ko'|'combo'|'victory'|'defeat'
type Voice='sine'|'triangle'|'air'

// Three-note calls in the same register as the dragons' original voices.
// An ultimate announces its caster. Victory answers with the MVP's call.
const calls:Record<string,[number,number,number]>={
  ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],
  voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],
  duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],
  nightbolt:[494,370,740],umbra:[147,294,220]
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
        hiss=audio.createBuffer(1,Math.ceil(1.1*audio.sampleRate),audio.sampleRate)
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
        bus.gain.value=.54
        bus.connect(limiter)
      }
      if(audio.state!=='running')audio.resume().catch(()=>{})
    }catch{bus=undefined}
  }

  function play(cue:Cue,id='ember',move='attack',speed=1,low=false){
    if(!bus||!audio||audio.state!=='running'||!hiss)return
    const a=audio,out=bus,noise=hiss,now=a.currentTime
    const [f,second,third]=calls[id]??calls.ember
    const casting=cue==='cast',ult=move==='ultimate',special=move==='signature'
    // Cast times are fractions of the windup. Leave a breath before contact.
    // The actual hit is always fired by the arena on the frame HP changes.
    // Tails use seconds. In a rushed exchange shorten them without changing pitch.
    const pace=casting?.57*duration(move,low)/speed:
      cue==='tap'||cue==='victory'||cue==='defeat'?1:
      (low?.48:1)*(speed===2?.62:1)

    function voice(kind:Voice,hz:number,end:number,length:number,gain:number,delay=0,rise=.006){
      const start=now+delay*pace,span=length*pace,finish=start+span
      const env=a.createGain()
      env.gain.setValueAtTime(0,start)
      env.gain.linearRampToValueAtTime(gain,start+Math.min(span*.8,Math.max(.002,rise*pace)))
      env.gain.exponentialRampToValueAtTime(gain*.002,finish)
      env.connect(out)
      const slide=(p:AudioParam)=>{
        p.setValueAtTime(hz,start)
        p.exponentialRampToValueAtTime(end,start+span*.68)
      }
      if(kind==='air'){
        const src=a.createBufferSource(),band=a.createBiquadFilter()
        band.type='bandpass'
        band.Q.value=.84
        slide(band.frequency)
        src.buffer=noise
        src.connect(band).connect(env)
        src.start(start,Math.random()*.1)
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

    try{
      switch(cue){
        case 'tap':
          if(now-lastTap<.05)return
          lastTap=now
          voice('sine',590,860,.078,.115)
          return
        case 'combo':
          bell(880,.055);bell(1175,.126,.092,.36)
          return
        case 'ko':
          // Step clear of the impact transient before the falling octave.
          voice('triangle',294,73,.33,.16,.065)
          voice('air',870,170,.32,.38,.08)
          bell(147,.195,.124,.31)
          return
        case 'victory':
          bell(f,0,.142,.42);bell(second,.115,.134,.4);bell(third,.183,.136,.46)
          voice('triangle',f*.5,f*.5,.59,.113,.29,.045)
          bell(f,.30,.105,.55);bell(f*1.5,.41,.117,.52);bell(f*2,.55,.121,.62)
          voice('air',1000,3000,.35,.106,.29,.105)
          return
        case 'defeat':
          ;[330,294,220,147].forEach((hz,i)=>voice('triangle',hz,hz*.99,.48,.115,.135*i,.027))
          return
        case 'dodge':
          // A clean pass-by, deliberately no low strike.
          voice('air',660,3300,.21,.53,0,.055)
          voice('sine',1020,368,.16,.077,.031,.018)
          voice('air',2710,390,.26,.37,.082,.012)
          return
        case 'guard':
          // Two woody knocks for thorns, a resonant metallic ring for a block.
          if(id==='fern'&&special){
            for(const i of [0,1]){
              voice('triangle',f*2.5,f,.146,.19,.061*i)
              voice('air',950,410,.113,.56,.061*i)
            }
            bell(f*2,.115,.143,.38)
          }else{
            voice('triangle',310,121,.13,.215)
            voice('air',3360,800,.092,.441)
            bell(730,.013,.126,.35)
            voice('sine',1387,1380,.28,.056,.019)
          }
          return
        case 'heal':
          voice('air',510,1690,.36,.26,0,.056)
          ;[1,1.25,1.5,2].forEach((ratio,i)=>bell(f*ratio,.057*i,.114,.41))
          return
      }

      if(casting){
        if(move==='attack'){
          voice('triangle',f*.78,f*.54,.37,.099,.02,.12)
          voice('air',650,3280,.63,.55,.31,.26)
          return
        }
        if(move==='mark'){
          voice('sine',f*.69,f*1.55,.83,.125,.03,.32)
          voice('air',485,1850,.63,.31,.29,.18)
          bell(second,.52,.08,.4)
          return
        }
        if(ult){
          voice('triangle',f*.42,f,.88,.153,0,.56)
          voice('air',280,2860,.91,.31,0,.67)
          bell(f,0,.111,.51);bell(second,.195,.1,.48);bell(third,.34,.094,.47)
        }else if(special){
          bell(f,0,.114,.41);bell(second,.15,.085,.33)
        }
      }else{
        // A midrange crack for small phone speakers and a rounded bass thump.
        // Keep both separate from the softer chime that stamps a mark.
        if(move==='mark'&&cue!=='critical'){
          voice('triangle',294,134,.129,.154)
          voice('air',2110,640,.16,.29)
          bell(f*1.5,.025,.137,.34)
          return
        }
        const heavy=ult||cue==='critical'
        voice('sine',heavy?196:258,heavy?52:76,heavy?.36:.21,heavy?.306:.245,0,.004)
        voice('triangle',440,108,.089,.12)
        voice('air',2190,380,.155,.39)
        if(cue==='critical'){
          voice('air',3490,760,.094,.32,.036)
          bell(988,.032,.092,.24);bell(1480,.088,.061,.25)
        }
        if(move==='attack'||move==='mark'){
          voice('sine',f*1.5,f*.92,.13,.092,.024)
          return
        }
      }

      // One elemental phrase shared between a cast and its answer. Ultimates
      // save the first half for the call. Skills open with the element alone.
      const onset=casting?(ult?.41:special?.21:0):.018
      const phrase=casting?.95-onset:ult?.52:special?.42:.35
      function accent(kind:Voice,hz:number,end:number,length:number,gain:number,delay=0,rise=.02){
        voice(kind,hz,end,length*phrase,gain,onset+delay*phrase,rise*phrase)
      }
      switch(id){
        case 'ember':
          accent('air',casting?430:2150,casting?2160:240,1,.65,0,casting?.56:.054)
          accent('triangle',f,casting?f*1.75:f*.48,.82,.113,.04,.14)
          for(const time of [0,.24,.37,.71])accent('air',2700,890,.145,.31,time)
          if(special)accent('triangle',f*1.5,casting?f*2:94,.94,.13,.06,.27)
          break
        case 'brook':
          accent('air',480,2140,1,.31,0,.32)
          for(let i=0;i<3;i++){
            accent('sine',f*(.58+i*.185),f*(1.56+i*.24),.38,.137,i*.26,.052)
          }
          if(special||ult)accent('sine',f*2,f*2,.49,.089,.51)
          break
        case 'fern':
          ;[1,1.5,2].forEach((ratio,i)=>{
            accent('triangle',f*ratio*1.4,f*ratio,.45,.16,.25*i)
            accent('air',880,300,.26,.52,.25*i)
          })
          break
        case 'voltclaw':
        case 'nightbolt':{
          const storm=id==='voltclaw'
          const snaps=storm?[0,.24,.52]:[0,.38]
          for(const time of snaps){
            accent('triangle',f*(casting?1.3:2),f*.42,.23,.14,time)
            accent('air',3560,790,.18,.42,time)
          }
          if(!storm)accent('sine',f*.55,f*.21,1,.164,0,.13)
          if(special||ult)accent('air',3900,540,.25,.43,.72)
          break
        }
        case 'cinderwing':
          for(let i=0;i<3;i++){
            accent('air',casting?730:2350,casting?3100:310,.47,.45,i*.26,casting?.19:.04)
            accent('triangle',f*(1+i*.18),f*.36,.35,.148,i*.26)
          }
          break
        case 'duskfire':
          accent('air',casting?580:1510,casting?1360:220,1,.56,0,casting?.58:.055)
          accent('sine',f*1.5,f*.54,.94,.148,.02,.15)
          accent('triangle',casting?84:170,casting?245:58,.82,.179,.16,.17)
          break
        case 'ashdrift':
          accent('air',casting?470:1810,casting?1530:390,1,.58,0,casting?.54:.22)
          accent('sine',f*1.5,f*.68,.93,.099,.04,.28)
          if(special)for(let i=0;i<4;i++)accent('sine',f*(1+i*.13),f*(1.72+i*.26),.26,.118,i*.216)
          break
        case 'wraith':
          accent('air',casting?680:3600,casting?2600:970,1,.38,0,casting?.53:.088)
          if(special){
            ;[1,1.5,2,3].forEach((ratio,i)=>bell(f*ratio,onset+phrase*.165*i,.094,phrase*.5))
          }else{
            accent('sine',f*.99,f*1.51,.82,.1,0,.26)
            accent('sine',f*1.01,f*1.49,.81,.094,.07,.24)
          }
          break
        case 'nightveil':
          accent('air',casting?1800:3150,casting?155:420,.91,.55,0,casting?.36:.092)
          accent('sine',casting?f:f*3,f*.45,.85,.172)
          accent('sine',f*1.014,f*1.5,.74,.085,.24,.23)
          if(special)accent('air',515,2700,.36,.34,.63,.16)
          break
        case 'umbra':
          accent('air',casting?1240:390,casting?270:2210,.94,.48,0,.28)
          for(const ratio of [1,1.5,2]){
            accent('triangle',f*ratio*(casting?2:.67),f*ratio*(casting?1:2),.84,.096,.071*ratio,.22)
          }
          if(ult&&!casting)[4,3,2,1].forEach((ratio,i)=>bell(ratio*f,i*.056,.092,.4))
          break
      }
    }catch{ /* An interrupted mobile audio session must never stop a turn. */ }
  }
  return {enable,play}
}
