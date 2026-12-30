// Use the same GLB reader, verified private storage and one shared WebGL
// inspector as Playground. Looking at a file must never register or approve it.
import {el,fill,player} from '../ui.mjs'
import {loadEngine} from '../assets.mjs'
import {openModelFile,lastGood,studio,connection,lockedConnection,openConnection} from '../studio.mjs'
import {verify} from '../production/registry.mjs'
import {inspector} from './intake.mjs'
import {modelID,viewed,entries,chip,observe,modelLink} from '../inbox.mjs'
import {selection,stageEditions} from './editions.mjs'
import {archived} from './history.mjs'
import {revisions} from './deliveries.mjs'
import {ages,title,forStage} from './milestones.mjs'
import {spriteReview,spriteB} from './sprite-review.mjs'
import {isM11b,serpentReview} from './serpent-review.mjs'
import {orientModel,playbackSettings} from './player-profile.mjs'
import {testLabels} from './classic-proof.mjs'
import {scene,sceneChoice} from './scene.mjs'

const actions=[
  ['Uttrykk',{idle:'Hvile',curious:'Nysgjerrig',startle:'Skvett',shift:'Vektskifte',flare:'Vis krage',gape:'Gap',neck:'Nakkebevegelse',tail:'Haleslag',sleep:'Søvn'}],
  ['På bakken',{walk:'Gange',brace:'Oppbremsing',turn:'Vending',lunge:'Hornutfall',lift:'Løft',bite:'Bitt',strike:'Angrep',flap:'Vingeslag'}],
  ['I luft og vann',{takeoff:'Avgang',flight:'Flyging',hover:'Sveving',glide:'Glideflukt',landing:'Landing',rise:'Stig',swim:'Svøm',settle:'Ned igjen'}],
  ['Serie',{wyvern:'Hele serien'}]
]
const button=(label,onclick,props={})=>el('button',{type:'button',onclick,...props},label)
// Keep a few small first frames in memory, keyed by verified content.
// A comparison, archived model or fallback cannot replace the main picture.
const portraits=new Map()
function portrait(m,canvas){
  if(!canvas||!canvas.width||!canvas.height||portraits.has(m.file.sha256))return
  try{
    const thumb=document.createElement('canvas')
    thumb.width=256
    thumb.height=Math.min(384,Math.round(canvas.height*256/canvas.width))
    const ctx=thumb.getContext('2d')
    ctx.drawImage(canvas,0,0,thumb.width,thumb.height)
    if(!ctx.getImageData(128,Math.floor(thumb.height/2),1,1).data[3])return
    if(portraits.size>=12)portraits.delete(portraits.keys().next().value)
    portraits.set(m.file.sha256,thumb.toDataURL('image/webp',.82))
  }catch{} // Graphics readback may be unavailable. Keep the labelled artwork.
}
export function coverFor(p,age,m,card=false){
  const src=m&&portraits.get(m.file.sha256)
  if(src)return el('div',{class:'ap-sketch'},el('img',{src,class:'ap-portrait',alt:title(p)+' · '+ages[age]+' · '+m.label}))
  const art=sketch(p,age,card)
  art.append(el('small',{class:'ap-art-label'},'Stilark'))
  return art
}
export function sketch(p,age,card=false){
  const i=p.stages.indexOf(age),cuts=[0,...p.cuts,100],left=cuts[i],span=cuts[i+1]-left
  const [top,end]=p.crops[i],ratio=p.ratio*span/(end-top)
  const img=el('img',{src:'production/families/'+p.id+'.webp?v=2',loading:card?'lazy':'eager',decoding:'async',
    alt:card?'':title(p)+' · '+ages[age]+' · '+p.views[age],
    style:'width:'+10000/span+'%;margin-left:'+(-100*left/span)+'%;transform:translateY(-'+top+'%)'})
  const frame=el('div',{class:'ap-crop',style:'--shape:'+ratio},img)
  img.onerror=()=>fill(frame,el('p',{},p.views[age]))
  return el('div',{class:'ap-sketch'},frame)
}

function controls(box,p,state,model,second){
  const {camera:preset,sides,rotated,next,start,labels:customLabels,manualBlink}=playbackSettings(model,second)
  const clips=box.clips(),paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  const row=el('div',{class:'ap-choices'})
  const views=[['threequarter','Skrått'],[sides[0],'Profil'],[sides[1],'Rett på'],[sides[2],'Motsatt side'],['top','Ovenfra']]
  if(box.canFocusFace())views.push(['face','Ansikt'])
  const angle=el('select',{'aria-label':'Kameravinkel',onchange:()=>reset()},views.map(([k,n])=>el('option',{value:k},n)))
  function reset(){
    if(rotated&&!['face','threequarter'].includes(angle.value))box.view('threequarter')
    box.view(angle.value)
    if(angle.value==='threequarter'&&preset)box.restoreCamera(preset)
    else if(angle.value!=='face')box.fit()
  }
  const field=(name,node)=>el('label',{},el('span',{},name),node)
  const bottom=el('div',{class:'ap-playback'})
  if(clips.length){
    const select=el('select',{'aria-label':'Animasjon'})
    const remaining=new Set(clips)
    const labels={...(p.id==='serpent'?testLabels(p.id):{}),...customLabels}
    for(const [group,items] of actions){
      const children=Object.entries(items).filter(([key])=>remaining.delete(key)).map(([key,name])=>el('option',{value:key},labels[key]||name))
      if(children.length)select.append(el('optgroup',{label:group},children))
    }
    for(const name of remaining)select.append(el('option',{value:name},Object.hasOwn(labels,name)?labels[name]:name))
    select.value=[state.clip,start,'idle'].find(name=>clips.includes(name))??clips[0]
    const speed=el('select',{'aria-label':'Hastighet',onchange:()=>{state.speed=Number(speed.value);box.speed(state.speed)}},
      [.25,.5,1,1.5].map(x=>el('option',{value:x,selected:x===state.speed},String(x).replace('.',',')+'×')))
    const set=()=>{state.clip=select.value;box.clip(state.clip);box.play(!paused)}
    set();box.speed(state.speed);select.onchange=set
    if(Object.keys(next).length)box.onBoundary(n=>{
      const target=Object.hasOwn(next,n)&&next[n]
      if(target&&clips.includes(target)){select.value=target;state.clip=target;box.clip(target)}
    })
    row.append(field('Animasjon',select),field('Fart',speed))
    bottom.append(player(box,()=>box.seconds()))
  }else row.append(el('p',{class:'ap-muted'},'3D-modell uten animasjoner.'))
  row.append(field('Kamera',angle),field('Bakgrunn',sceneChoice(box)),button('Hele dragen',()=>{if(angle.value==='face')angle.value='threequarter';reset()}))
  if(manualBlink&&box.canBlink())row.append(button('Blunk',()=>box.blink()))
  if(state.camera){box.view('threequarter');box.restoreCamera(state.camera)}
  else reset()
  return [row,bottom]
}

export function preview(p,initial,request){
  const stage=el('div',{class:'ap-stage'}),tools=el('div',{class:'ap-tools'})
  const note=el('div',{class:'ap-note',role:'status'}),actions=el('div',{class:'ap-links'})
  const tabs=el('div',{class:'ap-ages',role:'group','aria-label':'Alder'})
  const hold={clip:null,speed:1}
  let mine=0,owner,age=p.stages.includes(initial)?initial:p.stages.at(-1),catalogue
  const links=el('div',{class:'ap-links'}),badges=el('div',{class:'ap-flags'})
  const params=new URLSearchParams(location.hash.split('?')[1])
  const archive=params.get('history')
  const model=a=>p.id==='serpent'&&archive?archived(p.id,a,archive):forStage(p.id,a,catalogue)
  let pinned=params.get('rev'),version=params.get('v'),timer,other,reading=true,waiting=false
  const root=el('div',{class:'ap-preview'},tabs,badges,stage,note,tools,links,actions)
  const badge=()=>fill(badges,...p.stages.map(a=>chip(ages[a]+' · Nytt','nye&arch='+p.id+'&age='+a)))
  observe(badge);badge()
  function close(){
    ++mine;clearTimeout(timer)
    if(owner&&stage.contains(owner.el))owner.close()
    owner=null
  }
  addEventListener('hashchange',close,{once:true})
  function fallback(text,m){
    stage.setAttribute('aria-busy','false');fill(note,text)
    if(!m)return
    const locked=lockedConnection()
    if(locked||connection())actions.append(button(locked?'Lås opp 3D':'Prøv 3D igjen',()=>show(age,{unlock:!!locked,compare:other})))
    else actions.append(el('a',{class:'button',href:'#lagring'},'Koble til 3D'))
    const input=el('input',{type:'file',hidden:true,accept:'.glb',onchange:()=>{if(input.files?.[0])show(age,{local:input.files[0]})}})
    actions.append(input,button('Velg GLB-fil',()=>input.click()))
  }
  async function show(selected,{unlock=false,local,previous,compare}={}){
    if(owner&&stage.contains(owner.el))hold.camera=selected===age&&!compare&&!other?owner.camera():null
    else hold.camera=null
    close();age=selected;other=compare
    const token=mine,active=()=>mine===token&&root.isConnected
    const editions=p.id==='serpent'&&archive?[model(age)].filter(Boolean):stageEditions(p.id,age,catalogue)
    const {current,prior}=selection(editions,pinned,version)
    const target=current
    const pair=other==='previous'&&!!prior
    const second=other==='previous'?prior:other&&model(other)
    const m=previous?{file:{sha256:previous.hash,bytes:previous.blob.size},label:'Forrige lokale kopi · '+previous.hash.slice(0,8)}:target,label=title(p)+' · '+ages[age]
    for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.value===age))
    const cover=sketch(p,age)
    const placeholder=el('span',{class:'ap-placeholder'},label)
    cover.prepend(placeholder)
    cover.querySelector('img').decode().then(()=>placeholder.remove()).catch(()=>{})
    fill(stage,cover);fill(tools);fill(actions);fill(links)
    waiting=reading&&!m&&!!(pinned||version)&&!archive
    if(waiting){stage.setAttribute('aria-busy','true');fill(note,'Kontrollerer versjonen …');return}
    if(!m&&(pinned||version)){fallback('Denne revisjonen finnes ikke i visningslisten.');actions.append(el('a',{href:'#pipeline/'+p.id+'?age='+age},'Åpne gjeldende utgave'));return}
    if(m&&!previous){
      const base=revisions.get(p.id+'/'+age)?.at(-1)
      const creator=['classic','wyvern','serpent'].includes(p.id)&&base?.file.sha256===m.file.sha256
      const options=p.stages.filter(a=>a!==age&&model(a))
      if(editions.length&&m.kind!=='history'){
        links.append(el('div',{class:'ap-editions',role:'group','aria-label':'Versjoner av '+label},
          editions.map((r,i)=>el('a',{class:'button',href:modelLink(r),'aria-current':r===current?'page':null},
            r.label+(i?'':' · nyeste')))))
      }
      if(m.kind==='history')links.append(el('a',{class:'button',href:'#pipeline/serpent?age='+age+'&history='+(archive==='coilback'?'sjokrone':'coilback')},archive==='coilback'?'Vis Sjøkrone':'Vis Coilback'))
      if(options.length)links.append(el('select',{'aria-label':'Sammenlign alder',onchange:e=>show(age,{compare:e.target.value})},
        el('option',{value:''},'Én drage'),options.map(a=>el('option',{value:a,selected:a===other},'Sammenlign med '+ages[a]))))
      if(creator)links.append(el('a',{class:'button',href:'#creator?family='+p.id+'&age='+age+'&rev='+m.file.sha256},'Creator'))
      if(prior){
        links.append(button(pair?'Vis bare '+current.label:'Sammenlign med forrige · '+prior.label,()=>{
          show(age,{compare:pair?undefined:'previous'})
          stage.scrollIntoView({block:'center'})
        }))
      }
      const review=serpentReview(m)||spriteReview(m)
      if(review)links.append(el('a',{class:'button',href:review},'Test og vurder'))
      else if(m.entry||m.kind==='registry')links.append(el('a',{class:'button',href:'#playground/'+m.id+'@'+m.version},'Test og vurder'))
      else if(m.kind==='trial')links.append(button('Kommenter prøven',()=>{const box=document.querySelector('main>details.ideas');if(box){box.open=true;box.scrollIntoView({block:'center'})}}))
    }
    if(!m){fallback('Stilreferanse · '+ages[age]+' har ingen 3D-modell ennå.');return}
    stage.setAttribute('aria-busy','true')
    fill(note,'Stilreferanse · Åpner '+label+' · '+m.label+' i 3D …')
    let opened,paired,reader,passed=false,invalid=false
    try{
      if(unlock)await openConnection()
      if(!active())return
      const ws=await studio()
      if(!active())return
      const blob=local||await openModelFile(ws,m.entry||m)
      if(!active())return
      invalid=true
      await verify({...m,version:m.entry?.version||1,label},blob)
      invalid=false
      if(!active())return
      reader=await (await loadEngine()).openFiles()
      if(!active())return
      opened=await reader.openModel(blob,'x.glb',new Map())
      if(!active())return
      if(second){
        const next=await openModelFile(ws,second.entry||second)
        if(!active())return
        await verify(second,next)
        if(!active())return
        paired=await reader.openModel(next,'other.glb',new Map())
        if(!active())return
      }
      const box=await inspector()
      if(!active())return
      owner=box
      const screen=el('div',{class:'screen',style:'visibility:hidden'},box.el)
      stage.prepend(screen)
      orientModel(m,opened)
      orientModel(second,paired)
      const panes=[{source:{type:'file',...opened},name:pair?m.label:second?ages[age]:'',rigHash:m.file.sha256}]
      if(paired)panes.push({source:{type:'file',...paired},name:pair?second.label:ages[other],rigHash:second.file.sha256})
      const wrong=box.show(panes,{syncPhase:true})
      passed=true
      if(wrong.length)throw Error('3D')
      box.settings({light:'game',background:scene(),textures:true,ground:true,same:true,wireframe:false,box:false,bones:false,projection:'perspective'})
      box.el.querySelector('canvas')?.setAttribute('aria-label',label+' i 3D')
      fill(tools,controls(box,p,hold,m,second))
      function describe(){
        if(isM11b(m))return fill(note,'Adult A1 · M11b · 11 klipp. Velg «Test og vurder» for versjon B.')
        if(spriteB(m))return fill(note,'Voksen B · Blunk og glideflukt i Studio. Vurder originalfilen på modellkortet.')
        if(!pair)return fill(note,'3D · '+m.label+' · Dra for å snu')
        const missing=box.lacks(hold.clip)
        fill(note,missing.length?missing.join(' og ')+' står i ro. Bare '+current.label+' har dette klippet.':
          'Felles avspiller og tidspunkt. Du vurderer bare '+current.label+'.')
      }
      if(pair)tools.querySelector('select[aria-label="Animasjon"]')?.addEventListener('change',describe)
      timer=setTimeout(()=>{
        if(!active()||document.hidden)return
        close();fill(stage,cover);fill(tools);fallback('Ingen 3D-bilde ennå. Prøv på nytt eller velg en annen alder.',m)
      },45000)
      box.firstPaint(()=>{
        if(!active()||owner!==box||!screen.contains(box.el))return
        clearTimeout(timer);screen.style.visibility='';cover.remove()
        stage.setAttribute('aria-busy','false')
        describe()
        if(!previous&&['trial','registry'].includes(m.kind)){
          if(!paired)portrait(m,box.el.querySelector('canvas'))
          viewed(modelID(m),screen)
        }
      })
    }catch{
      if(!active())return
      close()
      fill(stage,sketch(p,age));fill(tools)
      if(pair)fallback('Kunne ikke åpne begge utgavene. Sjekk tilkoblingen eller velg «Vis bare '+current.label+'».',m)
      else if(!local&&!connection())fallback('Stilreferanse · 3D-filen ligger i den private mappen.',m)
      else fallback('Stilreferanse · '+(invalid?'Filen stemmer ikke med denne versjonen.':'Kunne ikke åpne 3D. Kontroller tilgang og nett.'),m)
      const last=mine
      if(!previous&&!pair&&target)try{
        const old=await lastGood(await studio(),target)
        if(old&&last===mine&&root.isConnected)actions.append(button('Vis forrige lokale kopi',()=>show(age,{previous:old,local:old.blob})))
      }catch{}
    }finally{if(!passed){if(opened)reader.dispose(opened.root);if(paired)reader.dispose(paired.root)}}
  }
  for(const key of p.stages){
    tabs.append(button(ages[key],()=>{
      if(age===key&&!other)return
      pinned=version=null
      history.replaceState({...history.state},'','#pipeline/'+p.id+'?age='+key+(archive?'&history='+encodeURIComponent(archive):''))
      dispatchEvent(new Event('studio-age'));show(key)
    },{value:key,'aria-pressed':key===age}))
  }
  queueMicrotask(()=>{if(root.isConnected)show(age)})
  request.then(next=>{
    if(!root.isConnected)return
    reading=false
    const signature=c=>stageEditions(p.id,age,c).map(m=>[m.file.sha256,m.version,m.kind]).join(';')
    const old=signature(catalogue)
    catalogue=next
    if(waiting||!archive&&signature(catalogue)!==old)show(age,{compare:other})
  })
  return root
}
