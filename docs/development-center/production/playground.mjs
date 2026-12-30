import {revisions} from '../pipeline/deliveries.mjs'
import {isClassic,classicTabs} from './classic-tabs.mjs'
import {el,fill,field,choices,player,tag} from '../ui.mjs'
import {openModelFile,studio,connection,lockedConnection,openConnection,syncBar} from '../studio.mjs'
import {assetLab,refresh,reportOf} from '../pipeline/model.mjs'
import {control,inspector,openVersion} from '../pipeline/intake.mjs'
import {approvalPanel} from '../labs/approval-panel.mjs'
import {scene,sceneChoice} from '../pipeline/scene.mjs'
import {validReview} from './review.mjs'
import {readCatalogue,route,key,title,register,matches,matchesAsset} from './registry.mjs'

const moves={brace:'Oppbremsing',turn:'Vending',lunge:'Hornutfall',shift:'Vektskifte',lift:'Poteløft',neck:'Nakkebevegelse',gape:'Gap',tail:'Haleslag',idle:'Hvile',walk:'Gå',bite:'Bitt',flap:'Vingeslag',takeoff:'Avgang',hover:'Sveving',flight:'Flyging',glide:'Gliding',landing:'Landing',strike:'Angrep',curious:'Nysgjerrig',startle:'Skvetter'}
const labelFor=n=>Object.hasOwn(moves,n)?moves[n]:n
const button=(label,fn,cls='')=>el('button',{type:'button',class:cls,onclick:fn},label)
const pick=(name,list,value,choose,blank)=>field(name,el('select',{onchange:e=>choose(list.find(m=>key(m)===e.target.value))},
  blank&&el('option',{value:''},blank),list.map(m=>el('option',{value:key(m),selected:m===value},"v"+m.version+" · "+m.label))))

// Show an AI result separately from private history. The regular owner buttons
// stay available as an override and only appear automatically after an owner action.
function automatic(m,buttons,release){
  const r=validReview(m)?m.review:null,parked=r?.status==='parked'
  return [
    el('p',{},r?tag(parked?'blocked':'actual',parked?'Parkert etter tre forsøk':'AI-godkjent'):tag('review','Til AI-kontroll')),
    r&&el('p',{},r.reason),
    el('p',{class:'fine'},'Ditt ja til denne versjonen er nødvendig før den brukes som grunnlag for andre assets.'),
    r&&el('p',{class:'fine'},'Vurdert av ',r.reviewer,' · Forsøk ',r.attempts,' av 3'),
    r&&el('details',{},el('summary',{},'Grunnlag for vurderingen'),el('p',{},r.evidence)),
    el('details',{class:'rig-override'},el('summary',{},release?.registryVersion?'Gi ditt svar på '+release.label:r?'Overstyr vurderingen':'Gi en egen vurdering'),
      el('p',{class:'fine'},'Ditt valg gjelder denne utgaven. Ved endringsønsker lagres bevegelsen og tidspunktet med kommentaren.'),buttons),
  ]
}

// Preview controls are local to this pair. The inspector alone decides whether
// an exact file has a measured attachment, even when it is in the second pane.
export function tailControls(box,picks,reveal,body){
  if(!box.hasTail?.())return
  const support=box.tailPanels(),one=support.includes(false)?title(picks[support.indexOf(true)]):''
  const values={...box.tailDefaults}
  let style='fire',out=false,focused
  const focus=button('Hale',reveal(()=>{
    if(box.tailView)body()
    else box.view('tail')
    syncCamera()
  }))
  function syncCamera(){
    if(focused===box.tailView)return
    focused=box.tailView
    focus.textContent=focused?'Hel figur':'Hale'
  }
  const event=button('Slukk',reveal(()=>{
    if(box.portrait)box.view('tail')
    syncCamera()
    out=!out
    box.tailEvent(out?'defeat':'revive')
    event.textContent=out?'Tenn':'Slukk'
  }))
  const settings=[['size','Størrelse',55,140],['motion','Bevegelse',0,100],['intensity','Glød',0,100],['particles','Partikler',0,100]]
  const ranges=el('div',{class:'rig-ranges'},settings.map(([key,name,min,max])=>{
    const show=n=>n+' %'
    const value=Math.round(values[key]*100)
    const count=el('span',{'aria-hidden':true},show(value))
    const slider=el('input',{type:'range',min,max,step:5,value,'aria-label':name,'aria-valuetext':show(value),oninput:()=>{
      const n=Number(slider.value)
      count.textContent=show(n)
      slider.setAttribute('aria-valuetext',show(n))
      values[key]=n/100
      box.tail({[key]:values[key]})
    }})
    return el('label',{},name,slider,count)
  }))
  const styles={fire:'Flamme',bare:'Bar spiss',original:'Original'}
  const select=el('select',{'aria-label':'Haletype',onchange:reveal(()=>{
    style=select.value
    box.tail({style})
    out=false
    event.textContent='Slukk'
    sync()
  })},Object.entries(styles).map(([value,text])=>el('option',{value},text)))
  const id='rig-tail-settings'
  const options=el('div',{id,hidden:true},el('label',{},'Haletype',select),ranges,
    el('p',{class:'fine'},'«Slukk» og «Tenn» viser flammen ved nederlag og gjenoppliving. Kroppen følger valgt klipp. Velg «Original» for å se halen slik den er i filen.'))
  const adjust=button('Tilpass',()=>{
    options.hidden=!options.hidden
    adjust.setAttribute('aria-expanded',String(!options.hidden))
    adjust.textContent=options.hidden?'Tilpass':'Lukk'
  })
  adjust.setAttribute('aria-controls',id)
  adjust.setAttribute('aria-expanded','false')
  const paint=el('p',{class:'fine'},'Velg «Vis farger» for å se flammen.')
  function sync(){
    paint.hidden=style!=='fire'||box.current.textures
    ranges.hidden=event.disabled=style!=='fire'||!box.current.textures
  }
  syncCamera()
  sync()
  const panel=el('div',{class:'rig-tail',role:'group','aria-label':'Haleflamme'},
    el('div',{class:'actions'},focus,event,adjust),
    one&&el('p',{class:'fine'},'Kun ',one,' har halekontroller.'),paint,options)
  const context=()=>{
    const changes=settings.filter(([key])=>style==='fire'&&values[key]!==box.tailDefaults[key])
      .map(([key,name])=>name+' '+Math.round(values[key]*100)+' %')
    return ['Hale'+(one?' på '+one:''),out?'Slukket':styles[style],...changes,!box.current.textures&&'Uten farger'].filter(Boolean).join(' · ')
  }
  return {el:panel,syncCamera,sync,context}
}

export function playground(q,id){
  const page=el('div',{class:'rig-play'},el('h1',{},'Playground'),el('p',{role:'status'},'Henter drager …'))
  let active=true,view=null
  addEventListener('hashchange',()=>{active=false;view?.close()},{once:true})
  const live=()=>active&&page.isConnected
  async function start(){
    const [catalog,ws]=await Promise.all([readCatalogue(),studio()])
    if(!live())return
    const {focus,all}=catalog
    const m=id?all.find(x=>key(x)===id):focus,other=all.find(x=>key(x)===q.get('mot'))
    if(!m||other===m||(q.has('mot')&&!other)){
      fill(page,el('h1',{},'Playground'),el('p',{},'Versjonen finnes ikke i den aktive oversikten.'),el('a',{href:'#factory'},'Velg fra Dragon Factory'))
      return
    }
    const release=revisions.get(m.architecture+'/'+m.stage)?.find(r=>r.kind==='registry'&&r.version===m.version&&r.id===m.id&&r.file.sha256===m.file.sha256)
    const display=release?.registryVersion?title(m)+' · '+release.label:title(m)
    const versions=all.slice().sort((a,b)=>a.label.localeCompare(b.label,'nb')||b.version-a.version)
    const alternatives=versions.filter(x=>x!==m).sort((a,b)=>Number(b.id===m.id)-Number(a.id===m.id))
    const previous=alternatives.find(x=>x.id===m.id&&x.version<m.version)
    const panel=el('div',{class:'rig-stage'}),answer=el('div',{class:'rig-answer'})
    const target=m.id===focus?.id&&m.clips.some(c=>c.name===catalog.pose?.clip)?catalog.pose:null
    const picks=other?[m,other]:[m]
    const slots=picks.map(()=>el('div',{class:'rig-source'})),ready=new Map()
    fill(page,el('div',{class:'rig-title'},el('h1',{},'Playground'),el('a',{href:'#vurdering'},'Vurdering ›')),
      isClassic(m)&&!other&&classicTabs('modell'),
      el('div',{class:'rig-chooser'},pick('Modell',versions,m,x=>{location.hash=route(x,x===other?null:other)}),
        pick('Sammenlign med',alternatives,other,x=>{location.hash=route(m,x)},'Vis alene')),
      !other&&previous&&el('a',{class:'button',href:route(m,previous)},'Sammenlign med v'+previous.version),
      target&&!catalog.separate&&el('p',{class:'rig-task'},catalog.heading,' ',labelFor(target.clip),' ved ',Math.round(target.position*100),' %.'),
      el('div',{class:'rig-sources'},slots),panel,answer,
      el('div',{class:'rig-tools'},el('a',{href:'#factory'},'Dragon Factory'),el('a',{href:'#pipeline'},'Asset Pipeline'),el('a',{href:'#logg'},'Logg')),
      syncBar(ws))
    let drawing=false
    async function accept(model,blob,slot){
      if(!live())return
      const v=await register(ws,model,blob)
      await refresh(ws)
      const report=reportOf(ws,v)||await control(ws,v,'architecture')
      if(report.status==='failed')throw Error('Teknisk feil. Kontroller modellen i Asset Pipeline.')
      const names=report.facts.animations?.map(c=>c.name)||[]
      if(model.clips.some(c=>!names.includes(c.name)))throw Error('Bevegelsene stemmer ikke med registeret.')
      ready.set(model,v)
      fill(slot,tag('actual',title(model)+' hentet'))
      if(ready.size===picks.length&&!drawing){
        drawing=true
        try{
          const box=await inspector()
          if(!live())return
          view=box
          const panes=[]
          for(const p of picks){
            const source=await openVersion(ws,ready.get(p))
            panes.push({source,name:title(p),rigHash:p.file.sha256})
          }
          if(!live())return
          if(box.show(panes,{syncPhase:true}).length)throw Error('En modell kan ikke vises.')
          box.settings({light:'game',background:scene(),ground:true,textures:true,wireframe:false,box:false,bones:false,same:true,projection:'perspective'})
          box.speed(1)
          for(const s of slots)s.hidden=true
          const host=el('div',{class:'screen'},box.el)
          // On short screens the controls can be below the entire model.
          // Reveal it before the brief blink, keeping a visible stage still.
          const reveal=action=>()=>{
            const {top,bottom}=host.getBoundingClientRect()
            if(top<0||bottom>innerHeight)host.scrollIntoView({block:'nearest',behavior:'instant'})
            action()
          }
          const clipper=el('div'),time=el('div'),pct=el('span',{class:'rig-percent'})
          let clip='',position=0
          const available=box.clips(),missing=el('p',{class:'fine',role:'status'})
          const flight=box.flight()
          const body=()=>{box.view('threequarter');box.zoom(flight?(box.hasTail?.()?1.2:1.12):1.18)}
          const tail=tailControls(box,picks,reveal,body)
          const message=el('span',{class:'fine',role:'status'})
          const destinations=[['hover','Svev'],['flight','Fly'],['glide','Gli'],['idle','Land']].filter(([name])=>available.includes(name))
          const fly=flight&&el('div',{class:'actions rig-flight',role:'group','aria-label':'Flystyring'},destinations.map(([name,label])=>
            button(label,reveal(()=>{
              if(box.portrait)body()
              const next=flight.request(clip,name)
              if(next&&next!==clip)select(next,undefined,true)
              else{box.play(true);status()}
            }))))
          function status(){
            if(!flight)return
            const target=flight.target
            message.textContent=labelFor(clip)+(clip===target?'':' → '+labelFor(target))
            destinations.forEach(([name],i)=>{
              const b=fly.children[i]
              b.setAttribute('aria-pressed',String(target===name))
              if(name==='hover')b.textContent=box.airborne(clip)?'Svev':'Ta av'
              if(name==='idle')b.disabled=!box.airborne(clip)
            })
          }
          const slider=player({play:v=>box.play(v),seek:x=>box.seek(x),follow:f=>box.follow((x,on)=>{
            tail?.syncCamera()
            position=Math.round(100*x);pct.textContent=position+' %';f(x,on)
          }),get playing(){return box.playing}},()=>box.seconds())
          fill(time,slider)
          // The flight buttons respect the next shared pose. The individual
          // clips below remain directly accessible for frame inspection.
          function select(n,pos,liveFlight=false){
            clip=n;box.clip(n)
            if(!liveFlight)flight?.reset(n)
            const absent=box.lacks(n)
            missing.hidden=!absent.length
            missing.textContent=absent.length?absent.join(', ')+' mangler denne bevegelsen og står i ro.':''
            if(pos!=null)box.seek(pos)
            else box.play(liveFlight||!matchMedia('(prefers-reduced-motion: reduce)').matches)
            for(const input of clipper.querySelectorAll('input'))input.checked=input.value===n
            status()
          }
          if(flight)box.onBoundary(n=>{
            const next=flight.after(n)
            if(next)select(next,undefined,true)
          })
          fill(clipper,choices(flight?'Enkeltklipp':'Bevegelse',available.map(x=>[x,labelFor(x)]),'',x=>reveal(()=>select(x))(),'wrap'))
          const pose=target&&available.includes(target.clip)?target:null
          // A comparison uses the same camera and phase for the two faces.
          const marks=picks.find(p=>p.expressions?.length)?.expressions||[]
          const expressions=marks.filter(x=>available.includes(x.clip)&&!box.lacks(x.clip).length)
          const portrait=()=>{box.view('face');box.zoom(.94)}
          const reset=()=>{
            if(!flight&&expressions.length&&box.canFocusFace())portrait()
            else body()
            if(pose)select(pose.clip,pose.position)
          }
          if(!available.length)throw Error('Modellen har ingen bevegelser.')
          reset()
          if(!pose)select(available[0])
          const titleText=el('div',{class:'rig-title'},el('strong',{},other?'Felles tidslinje':display),pct)
          const showPaint=textures=>{
            box.settings({textures})
            tail?.sync()
            material.textContent=textures?'Uten farger':'Vis farger'
          }
          const material=button('Uten farger',reveal(()=>showPaint(!box.current.textures)))
          const moments=expressions.length>0&&el('div',{class:'actions',role:'group','aria-label':'Ansiktsuttrykk'},
            expressions.map(x=>button(x.label,reveal(()=>{
              if(box.canFocusFace())portrait()
              select(x.clip,x.at)
            }))))
          const controls=el('div',{class:'rig-controls'},titleText,fly,flight&&message,missing,time,tail?.el,moments,clipper,
            choices('Hastighet',[[.25,'¼'],[.5,'½'],[1,'Vanlig']],1,x=>box.speed(Number(x))),
            el('div',{class:'actions'},box.canFocusFace()&&button('Ansikt',reveal(()=>box.view('face'))),
              box.canFocusFace()&&button('Hele dragen',reveal(body)),
              box.canBlink()&&button('Blunk',reveal(()=>{if(!box.current.textures)showPaint(true);box.blink()})),
              box.canBlink()&&material,button(pose?'Til funnet':'Nullstill kamera',reset),
              button('Fra siden',()=>box.view('front')),button('Forfra',()=>box.view('right')),
              button('Zoom inn',()=>box.zoom(1.25)),button('Zoom ut',()=>box.zoom(.8)),el('label',{},'Bakgrunn ',sceneChoice(box))),
            el('p',{class:'fine'},'Dra for å snu, klyp for å zoome.',other?' Begge vises med samme kamera og lys.':'',
              flight?' Bruk flystyringen for å skifte etter et helt vingeslag. Enkeltklipp viser bevegelsen direkte. Velg et uttrykk for å studere ansiktet.':
              expressions.length?' Velg et uttrykk for å stoppe på riktig tidspunkt. «Uten farger» viser formen på bryn og kinn. Trykk «Spill av» for å se hele bevegelsen.':
              picks.some(x=>key(x)==='classic-adult-base@6')?' Classic 2.6 er v6. Prøv «Nysgjerrig» og «Skvetter». Velg «Ansikt» for å se blikket. Her gjentas klippene så du kan studere dem.':
              picks.some(x=>key(x)==='classic-adult-base@5')?' Classic 2.5 er v5. Velg «Ansikt» og «Bitt». Kjeven er åpen ved 31 % og lukker ved 46 %. Blunk legges til i viseren.'+(picks.some(x=>key(x)==='classic-adult-base@4')?' Classic 2.4 er v4 og har fast kjeve.':''):
              picks.some(x=>key(x)==='classic-adult-base@4')?' Classic 2.4 er v4. Velg «Uten farger» for å se vingefestet. Øyne og smil er malt på modellen. Viseren legger til blunk.'+(picks.some(x=>key(x)==='classic-adult-base@3')?' Classic 2.1 er v3.':''):
              picks.some(x=>key(x)==='classic-adult-base@3')?' Classic 2.1 er v3. Velg «Uten farger» for å se formen. Blunk viser fargene igjen. Øyne, smil, tenner og fargejusteringer ligger i viseren.':
              picks.some(x=>key(x)==='classic-adult-base@2')?' På Classic v2 legger viseren til øyne, smil og tenner. GLB-filen har originalteksturen på 2048 × 2048.':''))
          fill(panel,host,controls)
          const version=ready.get(m)
          const context=()=>title(m)+' · '+labelFor(clip)+' · '+position+' %'+(other?' · mot '+title(other):'')+(tail?' · '+tail.context():'')
          await refresh(ws)
          if(!live())return
          const guard=()=>live()&&picks.every(model=>{
            const v=ready.get(model),saved=ws.get(v.id)
            return matches(saved,model)&&saved.asset===v.asset&&matchesAsset(ws.get(v.asset),model)
          })&&!host.querySelector('.viewnote')?.textContent
          const review=approvalPanel(ws,assetLab,{reviewOnly:true,context,guard,only:v=>v.id===version.id,
            automatic:buttons=>automatic(m,buttons,release),no:'Be om endringer',rejected:'Endringer ønsket',reopen:'Ta opp igjen'})
          fill(answer,el('h2',{},display),
            ws.driver==='memory'&&el('p',{class:'notice'},'Midlertidig lagring. Svaret forsvinner når siden lukkes.'),
            review,el('a',{href:'#modell/'+version.asset+'?v='+version.id},'Se teknisk kontroll og historikk ›'))
        }catch(e){
          if(live())fill(panel,el('p',{class:'notice',role:'alert'},'Fikk ikke vist alle modellene i 3D. ',e.message),button('Prøv på nytt',()=>location.reload()))
        }
      }
    }
    function request(model,i){
      const slot=slots[i]
      const message=el('p',{role:'status',class:'fine'})
      const ask=button('Hent privat modell',()=>load(), 'gold')
      const input=el('input',{type:'file',accept:'.glb',onchange:e=>{const file=e.target.files[0];if(file)load(file);e.target.value=''}})
      const local=el('label',{class:'filebutton'},'Velg GLB-fil',input)
      const actions=el('div',{class:'actions'},ask,local)
      const settings=el('a',{href:'#lagring'},'Koble til privat mappe')
      fill(slot,el('strong',{},title(model)),message,actions,settings)
      async function load(file,initial=false){
        actions.hidden=settings.hidden=true
        message.textContent='Kontrollerer filen …'
        try{
          let blob=file
          if(!blob&&await ws.hasFile(model.file.sha256))blob=await openModelFile(ws,model)
          if(!blob){
            if(!connection()&&(initial||!lockedConnection()))return
            const c=connection()||await openConnection()
            if(!c)return
            message.textContent='Henter fra privat mappe …'
            blob=await openModelFile(ws,model)
          }
          await accept(model,blob,slot)
        }catch(e){
          message.textContent=e.message||'Filen kunne ikke åpnes.'
        }finally{
          if(!ready.has(model)){
            const locked=lockedConnection(),has=connection()
            if(message.textContent==='Kontrollerer filen …')message.textContent='Modellen ligger privat. Du kan også åpne den riktige filen fra enheten.'
            ask.textContent=locked?'Lås opp og hent':'Hent privat modell'
            ask.hidden=!(locked||has);settings.hidden=!!(locked||has);actions.hidden=false
          }
        }
      }
      return load(null,true)
    }
    // Load one at a time to limit memory use on the phone.
    for(const [i,p] of picks.entries())if(live())await request(p,i)
  }
  start().catch(()=>{if(live())fill(page,el('h1',{},'Playground'),el('p',{role:'alert'},'Kunne ikke åpne drageoversikten.'),button('Prøv på nytt',()=>location.reload()))})
  return [page]
}
