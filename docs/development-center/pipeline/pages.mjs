// Asset Pipeline: the list, the import, one model, the comparison and the
// architectures. Loaded only when one of them is opened.
import {board} from './board.mjs'
import {modelPicture,pictureTile} from './pictures.mjs'
import {currentModels} from './editions.mjs'
import {coverFor} from './stage.mjs'
import {ages as stages,title as familyTitle,families} from './milestones.mjs'
import {readCatalogue,onCatalogue} from '../production/registry.mjs'
import {galleryLink} from '../production/families.mjs'
import {modelLink} from '../inbox.mjs'
import {serpentCard} from './serpent-review.mjs'
import {missingSpriteB} from './sprite-review.mjs'
import {state,el,fill,tag,head,block,facts,date,choices,multi,field,sheet,said,dial} from '../ui.mjs'
import {studio,megabytes,isShared,fetchFile,syncBar,quietSync,connection,lockedConnection,syncInProgress,auto} from '../studio.mjs'
import {loadEngine} from '../assets.mjs'
import {modelNote,queueStatus} from '../replies.mjs'
import {approvalPanel} from '../labs/approval-panel.mjs'
import {briefPanel} from '../labs/brief-panel.mjs'
import {stageName} from '../brief.mjs'
import {newId} from '../workspace.mjs'
import {imageTypes,modelTypes} from '../store.mjs'
import {categories,category,sources,profiles,profileFor,limits,isDragon} from './categories.mjs'
import {levels} from './validate.mjs'
import {assetLab,formats,formatText,group,statuses,statusName,versionsFor,checkOf,reportOf,statusOf,refresh,newest,playgroundLink,moved,mainFile,formatOf,architectures,slug} from './model.mjs'
import {take,control,describe,rejudge} from './intake.mjs'
import {screen3d,parse,options,rows,ages} from './screen.mjs'
import {assetData} from './ai.mjs'
import {deliveries} from './deliver.mjs'
import {turnaroundList,turnaroundPage} from './turnaround.mjs'
import {buildJob,safeJob,exports_,outcomes} from './job.mjs'

import {statusKind,modelCategory} from '../status.mjs'
const statusTag=s=>tag(statusKind(s),statusName(s))
const n=x=>Number(x).toLocaleString('nb-NO',{maximumFractionDigits:2})
const back=(href,label)=>el('a',{class:'back',href},'‹ '+label)
const select=(list,value,change)=>{const s=el('select',{onchange:()=>change?.(s.value)},list.map(([v,t])=>el('option',{value:v},t)));s.value=value??'';return s}
const page=build=>{const box=el('div',{class:'labbody'},el('p',{},'Åpner …'));studio().then(async ws=>{await refresh(ws);if(box.isConnected)fill(box,build(ws,box))}).catch(e=>{console.warn(e);fill(box,el('p',{class:'notice'},'Siden kunne ikke åpnes. Last den på nytt.'))});return box}
const archOptions=ws=>[['','Ikke valgt'],...architectures(ws,state.data).map(a=>[a.id,a.name])]
const archName=(ws,id)=>architectures(ws,state.data).find(a=>a.id===id)?.name||id

// Text that is typed but not saved survives a redraw and a trip to another page.
import {drafts as edits} from '../drafts.mjs'
const drafts={
  has:k=>!!edits.get(k),get:k=>edits.get(k)?.text,delete:k=>edits.delete(k),
  set(k,text){
    if(!text)return edits.delete(k)
    if(!edits.set(k,{text}))said('Utkastet finnes bare i åpent vindu. Ta en sikkerhetskopi.')
  }
}
function keep(node,key){if(drafts.has(key))node.value=drafts.get(key);node.addEventListener('input',()=>node.value?drafts.set(key,node.value):drafts.delete(key));return node}
const jump=node=>{if(node?.tagName==='DETAILS')node.open=true;node?.scrollIntoView({block:'start',behavior:'smooth'})}
// ---- Shared form pieces ---------------------------------------------------
function refPicker(ws,chosen,change){
  const pool=ws.all('ref',r=>r.status!=='Archived').slice(0,60);let ids=[...chosen]
  if(!pool.length)return el('p',{},'Ingen inspirasjon ennå. ',el('a',{href:'#inspirasjon'},'Legg til bilder'))
  return el('div',{class:'pickgrid'},pool.map(r=>{const b=el('button',{type:'button','aria-pressed':ids.includes(r.id),onclick:()=>{ids=ids.includes(r.id)?ids.filter(x=>x!==r.id):[...ids,r.id];b.setAttribute('aria-pressed',String(ids.includes(r.id)));change(ids)}},pictureTile(ws,r),el('span',{},r.title));return b}))
}
function details(ws,m){
  const draw=()=>{dragonish.hidden=!isDragon(m.category)&&m.category!=='animation'&&m.category!=='egg'}
  const dragonish=el('div',{class:'stackform'},field('Arkitektur',select(archOptions(ws),m.arch,v=>{m.arch=v})),field('Art',select([['','Ingen bestemt'],...state.data.species.map(d=>[d.id,d.name])],m.species,v=>{m.species=v})),
    choices('Livsstadium',[['','Alle'],['baby','Baby'],['young','Ung'],['adult','Voksen']],m.age||'',v=>{m.age=v}))
  const cat=field('Kategori',select(categories.map(c=>[c.id,modelCategory(c)]),m.category,v=>{m.category=v;draw()}));draw()
  return {cat,dragonish}
}

// ---- Import ---------------------------------------------------------------
let busy=false
export async function importFiles(ws,files,{asset=null,preset={},done=()=>{}}={}){
  if(busy){said('En import er allerede i gang.');return}
  if(!files.length)return
  const {groups,refused}=await group(files)
  const warn=refused.length>0&&el('details',{open:refused.length<4},el('summary',{},refused.length+(refused.length===1?' fil blir':' filer blir')+' ikke med'),el('ul',{class:'files'},refused.slice(0,40).map(r=>el('li',{},r.name+': '+r.why))))
  if(!groups.length){sheet('Ingen modeller',()=>el('div',{class:'stackform'},el('p',{},'Fant ingen 3D-modell blant filene. GLB er enklest.'),warn));return}
  const one=groups.length===1,m={category:'species',source:'Tripo',tags:[],refs:[],arch:'',species:'',age:'',...preset}
  let stop=false
  sheet(asset?'Ny versjon av '+asset.title:one?'Importer modellen':'Importer '+groups.length+' modeller',close=>{
    const title=el('input',{maxlength:120,placeholder:'Gi modellen et navn',value:one&&!/^tripo|^model\.|[0-9a-f]{8}-?[0-9a-f]{4}|\d{10}/i.test(groups[0].main.name)?groups[0].main.name.replace(/\.[^.]+$/,''):''}),note=el('textarea',{rows:2,maxlength:2000}),say=el('p',{class:'count said',role:'status'}),bar=el('progress',{max:groups.length,value:0,hidden:true,'aria-label':'Importerer'})
    const go=el('button',{type:'submit',class:'gold'},asset?'Lagre som ny versjon':one?'Importer':'Importer alle'),halt=el('button',{type:'button',hidden:true,onclick:()=>{stop=true;halt.disabled=true}},'Stopp etter denne')
    const {cat,dragonish}=details(ws,m),parent=!asset&&one&&ws.all('asset',a=>!a.archived)
    const target=parent?.length?select([['','Nei, dette er en ny modell'],...parent.map(a=>[a.id,a.title])],'',v=>{asset=v?ws.get(v):null;fresh.hidden=!!v;go.textContent=v?'Lagre som ny versjon':'Importer';label.textContent=v?'Hva er endret?':'Kommentar'}):null
    const noteField=field(asset?'Hva er endret?':'Kommentar',note),label=noteField.querySelector('label')
    const fresh=el('div',{class:'stackform',hidden:!!asset},one&&field('Navn',title),cat,dragonish,el('details',{},el('summary',{},'Tags og inspirasjon'),el('div',{class:'stackform'},multi('Tags',[...new Set(ws.all('asset').flatMap(a=>a.tags))].map(t=>[t,t]),m.tags,v=>{m.tags=v},'Ny tag'),refPicker(ws,m.refs,v=>{m.refs=v}))))
    return el('form',{class:'stackform',onsubmit:async e=>{
      e.preventDefault();if(busy)return;busy=true;go.disabled=true;bar.hidden=false;halt.hidden=one
      const hold=x=>x.preventDefault();addEventListener('beforeunload',hold);const out=[],problems=[]
      try{
        for(const [i,g] of groups.entries()){
          if(stop){problems.push((groups.length-i)+' modeller ble ikke importert, fordi du stoppet.');break}
          try{
            const r=await take(ws,g,{...m,title:one?title.value.trim()||'Ny modell':'',note:asset?'':note.value.trim(),change:asset?note.value.trim():''},{asset,step:t=>{say.textContent=(one?'':(i+1)+' av '+groups.length+'. ')+t+' …'}})
            out.push(r)
          }catch(x){console.warn(x);problems.push(g.main.name+': '+(x.full||x.save?x.message:/[æøåÆØÅ ]/.test(x.message||'')?x.message:'filen kunne ikke lagres.'));if(x.full)break}
          bar.value=i+1
        }
      }finally{busy=false;removeEventListener('beforeunload',hold)}
      if(!out.length){say.textContent=problems.join(' ');go.disabled=false;return}
      // The sheet takes itself out of the history before the next page opens.
      const gone=new Promise(ok=>{addEventListener('popstate',ok,{once:true});setTimeout(ok,400)});close();await gone;await refresh(ws)
      said(out.length===1?(out[0].again?'Akkurat denne filen finnes fra før.':'Lagret som versjon '+out[0].version.letter+'.'):out.length+' modeller er importert.')
      if(problems.length||out.some(r=>r.problem))sheet('Ikke alt gikk bra',()=>el('ul',{class:'files'},[...problems,...out.filter(r=>r.problem).map(r=>r.asset.title+': '+r.problem)].map(t=>el('li',{},t))))
      quietSync(ws);done(out)
    }},el('ul',{class:'files'},groups.slice(0,30).map(g=>el('li',{},el('strong',{},g.main.name),' '+megabytes(g.main.size+g.beside.reduce((s,f)=>s+f.size,0)),g.beside.length>0&&', med '+g.beside.length+(g.beside.length===1?' tilhørende fil':' tilhørende filer'),el('br',{}),formatText[formats[g.ext]]+'.',
        g.missing.length>0&&el('span',{class:'warnline'},' Mangler '+g.missing.slice(0,6).join(', ')+'. Velg modellen og disse filene samtidig, ellers vises den uten.'),
        g.main.size>40*1048576&&el('span',{class:'warnline'},' Filen er stor. Den lagres her, men deling av så store filer er ikke prøvd.')))),
      warn,target&&field('Er dette en ny versjon av en modell du har?',target),field('Laget med',select(sources.map(s=>[s,s]),m.source,v=>{m.source=v})),fresh,noteField,say,bar,el('div',{class:'actions'},go,halt))
  },{back:true,guard:true})
}
function dropZone(ws,own){
  // No "accept": an iPhone greys out every file type it does not know, FBX among
  // them. group() sorts the files and says why one is left out.
  const input=el('input',{type:'file',id:'modellfiler',multiple:true,onchange:()=>{const f=[...input.files];input.value='';importFiles(ws,f,own)}})
  const zone=el('div',{class:'dropzone'},el('label',{class:'filebutton goldfile',for:'modellfiler'},own.asset?'Legg til ny versjon':'Importer 3D-modell'),input,el('span',{class:'fine wideonly'},'eller slipp filene her'))
  zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('over')});zone.addEventListener('dragleave',()=>zone.classList.remove('over'))
  zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('over');importFiles(ws,[...e.dataTransfer.files],own)})
  return zone
}
function fromGame(ws,done){
  sheet('Hent en drage fra spillet',close=>{
    let id='hook';const say=el('p',{class:'count said',role:'status'}),go=el('button',{type:'submit',class:'gold'},'Hent dragen')
    return el('form',{class:'stackform',onsubmit:async e=>{e.preventDefault();go.disabled=true;say.textContent='Lager GLB av dragen …'
      try{const d=state.data.species.find(x=>x.id===id),b=await (await loadEngine()).exportDragon(id);close();importFiles(ws,[new File([b],d.name+'.glb',{type:'model/gltf-binary'})],{preset:{source:'Dragon Isles',arch:d.body,species:d.id,age:'adult',category:'species'},done})}catch(x){console.warn(x);say.textContent='Dragen kunne ikke hentes. Prøv igjen.';go.disabled=false}}},
      el('p',{},'Lager en kopi av en drage i spillet, så du kan prøve verktøyet eller bruke den som mål. Dragen i spillet endres ikke.'),field('Drage',select(state.data.species.map(d=>[d.id,d.name]),id,v=>{id=v})),say,go)
  })
}

// ---- The list -------------------------------------------------------------
const view={q:'',cat:'',status:'',archived:false}
const open=r=>{location.hash='#modell/'+r.asset.id}
function latestModels(){
  const list=el('div',{class:'ap-latest'})
  function draw(c){
    fill(list,currentModels(c).map(m=>{
      const p=families.find(p=>p.id===m.architecture)
      const name=familyTitle(p)+' · '+stages[m.stage]
      return el('a',{class:'ap-edition',href:modelLink(m)},
        modelPicture(m,coverFor(p,m.stage,m,true)),
        el('span',{},el('strong',{},name),el('small',{},m.label+(m.kind==='reference'?' · Referanse':''))))
    }))
  }
  draw(null)
  const off=onCatalogue(c=>{if(list.isConnected)draw(c)})
  addEventListener('hashchange',off,{once:true})
  readCatalogue({fallback:true}).then(c=>{if(list.isConnected)draw(c)}).catch(()=>{})
  return el('section',{class:'ap-latest-group'},el('h3',{},'Gjeldende i Pipeline'),list)
}
export function pipeline(params,id){
  const views=params?.get('views')
  if(views)return [head('Modellreferanser'),page(ws=>[back('#pipeline','Asset Pipeline'),turnaroundPage(ws,views),syncBar(ws)])]
  const plan=families.find(p=>p.id===id)
  if(params?.has('sveip'))return board(plan)
  if(plan)return board(plan,params?.get('age'))
  return [...board(),el('h2',{id:'ap-library',tabindex:-1},'Modellbibliotek'),page(ws=>{
    const refs=el('div'),grid=el('div',{class:'mood'}),count=el('p',{class:'count',role:'status'})
    const done=out=>{if(out.length===1)open(out[0]);else draw()}
    function draw(){
      const list=turnaroundList(ws)
      refs.hidden=!list;fill(refs,list)
      const q=view.q.trim().toLowerCase(),all=ws.all('asset',a=>!!a.archived===view.archived).map(a=>{const v=newest(ws,a.id);return {a,v,s:v?statusOf(ws,v):'imported'}})
      const shown=all.filter(({a,s})=>(!view.cat||a.category===view.cat)&&(!view.status||s===view.status)&&(!q||q.split(/\s+/).every(w=>[a.title,a.source,...a.tags,category(a.category).name,modelCategory(category(a.category)),statusName(s),a.arch?archName(ws,a.arch):'',a.note].join(' ').toLowerCase().includes(w))))
      count.textContent=all.length?shown.length+' av '+all.length+(all.length===1?' modell':' modeller'):''
      fill(grid,shown.length?shown.map(({a,v,s})=>el('a',{class:'button tile',href:'#modell/'+a.id+(v?'?v='+v.id:'')},pictureTile(ws,{file:v&&mainFile(v),parts:v?.files?.filter(f=>f.role==='part'),thumb:v&&a.thumbOf===v.id?a.thumb:null}),el('strong',{},a.title),el('small',{},modelCategory(category(a.category))+(v?' · versjon '+v.letter:'')),el('small',{},statusTag(s)))):
        el('div',{class:'notice empty'},all.length?'Ingen modeller passer med valgene.':view.archived?'Ingen arkiverte modeller.':[el('p',{},'Ingen modeller ennå.'),el('p',{},'Last ned en modell som GLB, for eksempel fra Tripo, og trykk på Importer. Vil du bare prøve først, kan du hente en drage fra spillet.')]))
    }
    draw();const off=ws.watch(()=>{if(grid.isConnected&&!busy)refresh(ws).then(draw)});addEventListener('hashchange',off,{once:true})
    const search=el('input',{type:'search',value:view.q,placeholder:'Navn, tag eller verktøy',oninput:()=>{view.q=search.value;draw()}})
    return [syncBar(ws),latestModels(),el('h3',{},'Importerte filer og arbeidskopier'),refs,deliveries(ws,done),dropZone(ws,{done}),el('div',{class:'actions'},el('button',{type:'button',onclick:()=>fromGame(ws,done)},'Hent en drage fra spillet'),el('a',{class:'button',href:'#sammenlign'},'Sammenlign'),el('a',{class:'button',href:'#arkitekturer'},'Arkitekturer'),el('a',{class:'button',href:'#kvalitet'},'Kvalitetskrav')),
      el('details',{open:!!(view.q||view.cat||view.status||view.archived)},el('summary',{},'Søk og filter'),el('div',{class:'stackform'},field('Søk',search),field('Kategori',select([['','Alle'],...categories.map(c=>[c.id,modelCategory(c)])],view.cat,v=>{view.cat=v;draw()})),field('Status',select([['','Alle'],...statuses.map(s=>[s[0],s[1]])],view.status,v=>{view.status=v;draw()})),el('label',{class:'tick'},el('input',{type:'checkbox',checked:view.archived,onchange:e=>{view.archived=e.target.checked;draw()}}),'Vis arkiverte'))),
      count,grid,el('details',{},el('summary',{},'Hva betyr statusene?'),facts(statuses.map(s=>[s[1],s[2]])))]
  })]
}

// ---- One model ------------------------------------------------------------
const mark={passed:'actual',warning:'review',failed:'blocked'}
function reportView(r){
  const rank=['failed','warning','passed','info'],list=[...r.findings].sort((a,b)=>rank.indexOf(a.level)-rank.indexOf(b.level)),bad=list.filter(f=>['failed','warning'].includes(f.level)),ok=list.filter(f=>!bad.includes(f)),row=f=>el('li',{class:'finding '+f.level},el('strong',{},f.label),' ',levels[f.level]&&tag(mark[f.level],levels[f.level]),el('span',{},f.text))
  return [el('p',{},tag(mark[r.status],levels[r.status]),' ',r.status==='failed'?'Filen har feil og må rettes.':r.status==='warning'?'Filen er hel. Du kan vurdere utseendet nå. '+bad.length+(bad.length===1?' ting bør':' ting bør')+' ordnes før spillet. Det er en jobb for Claude eller Blender, ikke for deg.':'Filen er hel og innenfor målene våre.'),bad.length>0&&el('details',{class:'todo',open:r.status==='failed'||bad.length<3},el('summary',{},bad.length+' ting å ordne: '+bad.slice(0,3).map(f=>f.label.split(',')[0].toLowerCase()).join(', ')+(bad.length>3?' og mer':'')),el('ul',{class:'findings'},bad.map(row))),el('details',{},el('summary',{},'Alle tall fra filen'),el('ul',{class:'findings'},ok.map(row)),
    r.facts.textures?.length>0&&[el('h4',{},'Teksturer'),el('ul',{class:'files'},r.facts.textures.slice(0,40).map(t=>el('li',{},(t.name||'Tekstur')+': '+(t.width?t.width+' × '+t.height+' px':'ukjent størrelse')+(t.format?', '+t.format:'')+(t.bytes?', '+megabytes(t.bytes):''))))],
    el('p',{class:'fine'},'Målt mot '+(profiles[r.profile]?.name||r.profile).toLowerCase()+'. ',el('a',{href:'#kvalitet'},'Se og endre kravene')))]
}
const fetching=()=>!!connection()&&navigator.onLine!==false&&(syncInProgress()||['idle','busy'].includes(auto.state))
// A link can reach the phone before the model does. Wait for the sync that may
// bring it, and open the page by itself when it arrives.
function arriving(ws,host,find){
  const box=el('div',{role:'status'})
  let over=false
  function stop(){over=true;off();auto.watch.delete(look)}
  function look(){
    if(over)return
    const now=find();if(!now.missing){stop();if(host.isConnected)dispatchEvent(new Event('hashchange'));return}
    const c=connection(),coming=fetching()
    const next=coming?'coming':(!c?'off':navigator.onLine===false?'offline':auto.state)+' '+now.missing
    if(box.dataset.state===next)return
    box.dataset.state=next
    fill(box,coming?[head('Henter modellen …'),el('p',{},'Siden åpnes av seg selv når modellen er på denne enheten.')]:
      [head(now.missing),el('p',{},!c?(lockedConnection()?'Lås opp den private mappen for å hente den.':'Den kan ligge på en annen enhet. Koble til den private mappen for å hente den.'):navigator.onLine===false?'Du er uten nett. Siden åpnes av seg selv når modellen er hentet.':
        auto.state==='failed'?'Fikk ikke kontakt med den private mappen.':'Den er ikke i den private mappen ennå. Siden åpnes av seg selv hvis den kommer.'),
      el('div',{class:'actions'},c&&el('button',{type:'button',class:'gold',onclick:()=>quietSync(ws)},'Prøv igjen'),now.newest&&el('a',{class:'button',href:now.newest},'Åpne nyeste versjon'),el('a',{class:'button',href:c?'#lagring':'#lagring?koble'},'Gå til synkronisering'))])
  }
  const off=ws.watch(look);auto.watch.add(look)
  addEventListener('hashchange',stop,{once:true})
  look();return box
}
export function model(params,route){
  const box=page((ws,host)=>{
    const wanted=()=>{
      const id=serpentCard(ws,route,params.get('v'))
      if(!id)return {missing:'Serpent Adult M11b mangler på denne enheten'}
      if(ws.get(id)?.type!=='asset')return {missing:'Fant ikke modellen'}
      const versions=versionsFor(ws,id),asked=params.get('v'),v=asked?versions.find(x=>x.id===asked):versions.at(-1)
      if(missingSpriteB(id,asked,v))return {missing:'Sprite Adult B mangler på denne enheten'}
      // The model and its versions are separate files and come in any order.
      // Another version is never opened in its place: an answer would land on the wrong one.
      if(asked&&!v)return {missing:'Fant ikke denne versjonen',newest:versions.length?'#modell/'+id:''}
      if(!v&&fetching())return {missing:'Fant ikke modellen'}
      return {id,versions,v}
    }
    const first=wanted()
    if(first.missing)return arriving(ws,host,wanted)
    let {id,versions,v}=first
    let shown=null
    const matchesView=()=>!!shown&&shown.id===v.id&&ws.get(v.id)?.asset===id&&
      JSON.stringify(ws.get(v.id).files)===JSON.stringify(shown.files)
    const s=screen3d(ws,{ready:async(view,errors,found)=>{
      if(!errors[0]){shown=found[0]?.version;draw()}
      // The picture in the list follows the newest version.
      const a=ws.get(id);if(matchesView()&&v===versions.at(-1)&&a&&(!a.thumb||a.thumbOf!==v.id)){const thumb=view.snapshot();if(thumb)await ws.edit(id,{thumb,thumbOf:v.id})}
    }})
    const top=el('div',{class:'about'}),body=el('div',{class:'labbody'})
    const picker=el('div',{})
    const pick=x=>{v=versions.find(y=>y.id===x);news='';history.replaceState(null,'','#modell/'+id+'?v='+v.id);show()}
    let news=''
    const done=out=>{
      const r=out[0];if(r.asset.id!==id){location.hash='#modell/'+r.asset.id;return}
      versions=versionsFor(ws,id);v=versions.find(x=>x.id===r.version.id)||v;news=r.again?'Denne filen er allerede versjon '+v.letter+'.':'Versjon '+v.letter+' er lagret og vises nå.';history.replaceState(null,'','#modell/'+id+'?v='+v.id);show();scrollTo(0,0)
    }
    function show(){
      shown=null
      fill(picker,versions.length>1&&choices('Versjon',versions.map(x=>[x.id,versions.filter(y=>y.letter===x.letter).length>1?x.letter+' '+date(x.added):x.letter||'?']),v.id,pick,'wrap'))
      if(!v){s.host.hidden=true}
      else if(formatOf(v)==='source'){s.quit();fill(s.host,el('p',{class:'viewnote'},'.'+mainFile(v).ext+' er en arbeidsfil og kan ikke vises her. Eksporter den som GLB, og legg den til som ny versjon.'));fill(s.tools)}
      else s.show(['v.'+v.id])
      draw()
    }
    const others=()=>versions.filter(x=>x!==v&&formatOf(x)!=='source'),bad=()=>v&&reportOf(ws,v)?.findings.filter(f=>['failed','warning'].includes(f.level)).length||0
    // Compare with an earlier version, or with a dragon of the same build.
    const adjacent=()=>versions.slice(0,versions.indexOf(v)).filter(x=>formatOf(x)!=='source').at(-1)||others().at(0)
    const against=()=>{const a=ws.get(id),o=adjacent();return '#sammenlign?a='+(o?'v.'+o.id:'d.'+(a.species||state.data.architectures.find(x=>x.id===a.arch)?.reference||'ember')+'.2')+'&b=v.'+v.id}
    const order=text=>{const d=body.querySelector('#oppdrag'),t=d.querySelector('textarea');if(text&&!t.value){t.value=text;t.dispatchEvent(new Event('input',{bubbles:true}))}jump(d)}
    const messages=el('div',{role:'status'})
    const receipts=()=>fill(messages,ws.all('thought',r=>r.state==='queued'&&r.asset===id&&r.version===v.id&&(!r.approval||v.productionKey))
      .map(r=>el('p',{},r.text,' · ',queueStatus(ws,r),' ',el('a',{href:'#ideer?tanke='+r.id},'Vis notat ›'))))
    function drawTop(){
      versions=versionsFor(ws,id);v=versions.find(x=>x.id===v?.id)||v
      receipts()
      const a=ws.get(id),st=v?statusOf(ws,v):'imported';if(!a)return
      fill(top,back('#pipeline','Asset Pipeline'),el('h1',{},a.title),v?.arch==='serpent'&&v?.id?.startsWith('version-serpent-adult-')&&el('p',{class:'fine'},v.letter+' · '+v.name),el('p',{},statusTag(st),' ',modelCategory(category(a.category)),a.source&&' · '+a.source,!isShared(ws,id)&&[' ',tag('unverified','Bare på denne enheten')]),el('p',{class:'fine'},moved(ws,v)&&st==='awaiting-review'?'Opplysningene er endret etter at du godkjente. Se på modellen igjen.':statuses.find(x=>x[0]===st)?.[2]),news&&el('p',{class:'notice',role:'status'},news),picker,
        el('div',{class:'jumpto'},el('a',{class:'button',href:against()},others().length?'Sammenlign med '+adjacent().letter:'Sammenlign'),el('button',{type:'button',onclick:()=>{const k=body.querySelector('#kontroll'),d=k.querySelector('.todo');if(d)d.open=true;jump(k)}},bad()?'Se '+bad()+(bad()===1?' funn':' funn'):'Kontroll'),el('button',{type:'button',onclick:()=>jump(body.querySelector('#vurdering'))},'Vurder'),el('button',{type:'button',onclick:()=>jump(body.querySelector('#kommentarer'))},'Kommenter')))
    }
    function draw(){
      const open=[...body.querySelectorAll('details[id][open]')].map(d=>d.id)
      drawTop();const a=ws.get(id)
      const report=v&&reportOf(ws,v),say=el('p',{class:'count said',role:'status'}),wrong=v&&ws.all('approval',x=>x.lab==='assets'&&x.verdict==='rejected'&&versions.some(y=>y.id===x.version))
      const run=el('button',{type:'button',onclick:async()=>{run.disabled=true;say.textContent='Kontrollerer …';try{await control(ws,v,a.category);await refresh(ws);draw()}catch(e){console.warn(e);say.textContent=/[æøå ]/.test(e.message)?e.message:'Kontrollen kunne ikke fullføres.';run.disabled=false}}},report?'Kjør kontrollen på nytt':'Kjør kontrollen')
      const refs=a.refs.map(x=>ws.get(x)).filter(Boolean),feed=ws.all('feedback',f=>f.lab==='assets'&&versions.some(x=>x.id===f.version)),jobs=ws.all('job',j=>j.asset===id)
      const comment=keep(el('textarea',{rows:3,maxlength:3000}),v.id+'/comment')
      fill(body,
        section('vurdering','Din vurdering',v.productionKey?productionReview(ws,v):!matchesView()?el('p',{class:'fine'},'Du kan svare når modellen er åpen i 3D.'):approvalPanel(ws,assetLab,{...words,guard:matchesView,only:x=>x.id===v.id,next:(_,why)=>el('div',{class:'notice'},el('p',{},'Neste steg: Lag et oppdrag til Claude eller ChatGPT, eller hent en ny utgave fra Tripo og legg den til som ny versjon.'),el('div',{class:'actions'},el('button',{type:'button',onclick:()=>order(why)},'Lag oppdrag'),el('label',{class:'filebutton',for:'modellfiler'},'Legg til ny versjon')))}).slice(1)),
        el('div',{class:'actions'},el('button',{type:'button',onclick:()=>edit(ws,a,draw)},'Endre opplysninger')),
        dropZone(ws,{asset:a,preset:{source:a.source||'Tripo'},done}),
        section('kontroll','Teknisk kontroll',report?reportView(report):el('p',{},formatOf(v)==='source'?'Arbeidsfiler kan ikke kontrolleres her.':'Kontrollen er ikke kjørt.'),say,formatOf(v)!=='source'&&el('div',{class:'actions'},bad()>0&&el('button',{type:'button',onclick:()=>order('Rett dette i modellen:\n'+reportOf(ws,v).findings.filter(f=>['failed','warning'].includes(f.level)).map(f=>'- '+f.label+': '+f.text).join('\n'))},'Lag oppdrag om dette'),run)),
        folded('kommentarer','Kommentarer'+(wrong.length+feed.length?' ('+(wrong.length+feed.length)+')':''),el('p',{class:'fine'},v.productionKey?'Be om endringer i Playground for å lagre bevegelse og tidspunkt sammen med ønsket.':'En kommentar er et notat. Trykk på Endre noe over når versjonen ikke er god nok.'),wrong.length+feed.length>0&&el('div',{class:'cards'},wrong.map(x=>el('article',{},el('p',{},tag('blocked','Endring ønsket'),' ',x.comment),el('p',{class:'fine'},'Versjon '+(versions.find(y=>y.id===x.version)?.letter||'?')+' · '+date(x.added)))),feed.map(f=>el('article',{},el('p',{},f.text),el('p',{class:'fine'},[versions.find(x=>x.id===f.version)?.letter&&'Versjon '+versions.find(x=>x.id===f.version).letter,date(f.added)].filter(Boolean).join(' · ')),choices('Status',['Åpen','Planlagt','Løst'].map(x=>[x,x]),f.state,x=>ws.edit(f.id,{state:x}))))),
          messages,el('form',{class:'stackform',onsubmit:async e=>{
            e.preventDefault()
            const text=comment.value.trim(),target=v,send=e.submitter?.value==='queue'
            if(!text||comment.disabled)return
            if(send&&ws.driver==='memory'){said('Lagring er blokkert. Kopier teksten før du lukker.');return}
            comment.disabled=true
            try{
              if(send)await ws.save('thought',modelNote(target,text))
              else await ws.save('feedback',{lab:'assets',kind:'Ønske',text,version:target.id,state:'Åpen'})
              drafts.delete(target.id+'/comment')
              if(v.id!==target.id)return
              said(send?'Notatet er lagret. Se deling under Kommentarer.':'Kommentaren er lagret.')
              draw();body.querySelector('#kommentarer').open=true;body.querySelector('#kommentarer textarea')?.focus({preventScroll:true})
            }finally{comment.disabled=false}
          }},field('Hva vil du endre på versjon '+v.letter+'?',comment),el('button',{type:'submit'},'Lagre kommentar'),
            el('button',{type:'submit',value:'queue'},'Send til AI'),el('p',{class:'fine'},'Send til AI legger kommentaren i den private køen for neste AI-økt.'))),
        folded('opplysninger','Opplysninger',facts([['Arkitektur',a.arch?el('a',{href:'#arkitektur/'+a.arch},archName(ws,a.arch)):'Ikke valgt'],a.species&&['Art',state.data.species.find(d=>d.id===a.species)?.name],a.age&&['Livsstadium',{baby:'Baby',young:'Ung',adult:'Voksen'}[a.age]],a.tags.length&&['Tags',a.tags.join(', ')],a.note&&['Kommentar',a.note],['Importert',date(v.added)],v.note&&['Endret i '+v.letter,v.note]]),
          refs.length>0&&el('div',{class:'pickgrid'},refs.map(r=>el('a',{class:'button tile',href:'#ref/'+r.id},pictureTile(ws,r),el('small',{},r.title))))),
        el('details',{id:'oppdrag'},el('summary',{},'Lag oppdrag til Claude eller ChatGPT'),briefPanel(ws,assetLab,{id,only:x=>versions.some(y=>y.id===x.id),refs:a.refs,asset:()=>assetData(ws,ws.get(id))})),
        el('details',{id:'blender'},el('summary',{},'Klargjør for Blender'+(jobs.length?' ('+jobs.length+')':'')),jobPanel(ws,a,v,jobs,draw)),
        el('details',{},el('summary',{},'Filer i versjon '+v.letter),el('p',{},'Originalen er lagret uendret.'),el('ul',{class:'files'},v.files.map(f=>el('li',{},f.name+', '+megabytes(f.bytes)+' ',el('button',{type:'button',class:'plain',onclick:async()=>{try{const b=await fetchFile(ws,{file:f}),url=URL.createObjectURL(b);el('a',{href:url,download:f.name}).click();setTimeout(()=>URL.revokeObjectURL(url),60000)}catch(e){said(e.message)}}},'Last ned'),el('br',{}),el('code',{},f.hash.slice(0,16)))))),
        el('details',{},el('summary',{},a.archived?'Arkivert':'Arkiver modellen'),el('p',{},'En arkivert modell skjules fra listen. Ingen filer eller versjoner slettes.'),el('button',{type:'button',onclick:async()=>{await ws.edit(id,{archived:!a.archived});said(a.archived?'Modellen er tilbake i listen.':'Modellen er arkivert.');draw()}},a.archived?'Hent fram igjen':'Arkiver')))
      const t=body.querySelector('[data-keep]');if(t&&drafts.has(id+'/brief'))t.value=drafts.get(id+'/brief')
      for(const d of open){const x=document.getElementById(d);if(x)x.open=true}
      if(drafts.has(v.id+'/comment'))body.querySelector('#kommentarer').open=true
    }
    if(!v)return [el('div',{class:'about'},back('#pipeline','Asset Pipeline'),el('h1',{},ws.get(id).title)),el('p',{class:'notice'},'Modellen har ingen versjon ennå. Importen ble kanskje avbrutt.'),dropZone(ws,{asset:ws.get(id),done:()=>{location.reload()}})]
    body.addEventListener('input',e=>{if(e.target.dataset.keep)drafts.set(id+'/brief',e.target.value)})
    // A verdict given further down shows at the top at once.
    const off=ws.watch(()=>refresh(ws).then(()=>{if(top.isConnected)drawTop()}))
    auto.watch.add(receipts);addEventListener('hashchange',()=>{off();auto.watch.delete(receipts)},{once:true})
    queueMicrotask(show)
    return [el('div',{class:'studio modelstudio'},s.host,el('div',{class:'panel'},top,s.tools)),body]
  })
  return [box]
}
const section=(id,title,...x)=>{const b=block(title,...x);b.id=id;return b}
const folded=(id,title,...x)=>el('details',{id},el('summary',{},title),...x)
// Production decisions require the exact file in the viewer. History stays readable here.
function productionReview(ws,v){
  const href=playgroundLink(v)
  const history=ws.all('approval',a=>a.lab==='assets'&&a.version===v.id)
  return [
    href?el('a',{class:'button',href},'Vurder i Playground'):el('p',{class:'notice'},'Ugyldig versjon i modellregisteret.'),
    folded('historikk','Historikk',history.length?el('ul',{class:'tasks'},history.map(a=>el('li',{},
      el('strong',{},a.versionName),el('span',{},stageName(a.from)+' → '+stageName(a.to)),el('span',{},date(a.added)),
      a.context&&el('p',{class:'fine'},a.context),a.comment&&el('p',{},a.comment)))):el('p',{},'Ingen vurderinger ennå.'))
  ]
}
// The same steps as everywhere else, in words that fit a model file.
const words={no:'Be om endringer',rejected:'Endringer ønsket',reopen:'Angre ønsket om endringer',undoes:true,skip:['idea','prototype'],words:{auto:['Filen er kontrollert','Portalen har lest filen og sett at den er hel.'],technical:['Gjennomgått av Claude eller ChatGPT','Valgfritt. En vurdering av hvordan modellen er bygget.'],manual:['Klar for at du ser på den','Nå er det din tur.']}}
function edit(ws,a,done){
  sheet('Endre opplysninger',close=>{
    const m={category:a.category,arch:a.arch||'',species:a.species||'',age:a.age||'',tags:a.tags,refs:a.refs,source:a.source||''},title=el('input',{maxlength:120,value:a.title}),note=el('textarea',{rows:2,maxlength:2000});note.value=a.note||''
    const {cat,dragonish}=details(ws,m)
    return el('form',{class:'stackform',onsubmit:async e=>{e.preventDefault();await describe(ws,a.id,{...m,title:title.value.trim()||a.title,note:note.value.trim()});close();said('Lagret.');done()}},field('Navn',title),cat,dragonish,field('Laget med',select([...new Set([...sources,m.source].filter(Boolean))].map(s=>[s,s]),m.source,v=>{m.source=v})),multi('Tags',[...new Set(ws.all('asset').flatMap(x=>x.tags))].map(t=>[t,t]),m.tags,v=>{m.tags=v},'Ny tag'),field('Kommentar',note),el('details',{open:m.refs.length>0},el('summary',{},'Inspirasjon'),refPicker(ws,m.refs,v=>{m.refs=v})),el('button',{type:'submit',class:'gold'},'Lagre'))
  },{back:true})
}
const save=(name,text)=>{const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));el('a',{href:url,download:name}).click();setTimeout(()=>URL.revokeObjectURL(url),60000)}
function jobPanel(ws,a,v,jobs,done){
  let format='glb',outcome=[];const text=keep(el('textarea',{rows:3,maxlength:2000,'data-job':true,placeholder:'For eksempel: Behold ansiktet, men gjør vingene tynnere.'}),v.id+'/job')
  return el('div',{class:'stackform'},el('p',{},'Lager et ferdig utfylt oppdrag med fil, mål og ønsker. Ingenting kjøres. Koblingen til Blender kommer i Studio 4.2.'),
    choices('Lever som',exports_,format,x=>{format=x},'wrap'),multi('Resultat',outcomes.map(o=>[...o]),outcome,x=>{outcome=x}),field('Beskrivelse',text),
    el('div',{class:'actions'},el('button',{type:'button',onclick:async()=>{const id=newId('job'),data=buildJob(ws,{id,version:v,asset:a,format,outcome,instructions:text.value,repo:state.data.references.repo});await ws.save('job',{id,asset:a.id,version:v.id,title:a.title+' '+v.letter,state:'draft',data});drafts.delete(v.id+'/job');said('Oppdraget er lagret.');done()}},'Lagre oppdraget')),
    jobs.length>0&&el('ul',{class:'files'},jobs.map(j=>el('li',{},j.title+', '+date(j.added)+' ',el('button',{type:'button',class:'plain',onclick:()=>{const d=safeJob(j.data);d?save(j.id+'.json',JSON.stringify(d,null,1)+'\n'):said('Oppdraget kan ikke leses. Lag det på nytt.')}},'Last ned JSON')))))
}

// ---- Compare --------------------------------------------------------------
export function compare(params){
  return [head('Sammenlign','To modeller med samme kamera og samme lys.'),page(ws=>{
    let a=params.get('a')||'d.hook.2',b=params.get('b')||'d.ribbon.2'
    if(!parse(ws,a)||!parse(ws,b))return [el('p',{class:'notice'},'En av de valgte versjonene finnes ikke her.'),back('#pipeline','Modellbibliotek')]
    const table=el('div',{}),pickers=el('div',{class:'comparepick'}),groups=options(ws)
    const factsOf=(x,i,view)=>x.kind==='v'&&reportOf(ws,x.version)?{...reportOf(ws,x.version).facts,bytes:reportOf(ws,x.version).bytes}:x.kind==='v'?view.facts(i):{...view.facts(i),bones:'Lages av spillet'}
    const s=screen3d(ws,{ready:(view,errors)=>{
      const x=parse(ws,a),y=parse(ws,b),list=rows(errors[0]?null:factsOf(x,0,view),errors[1]?null:factsOf(y,1,view))
      fill(table,el('div',{class:'diffrow top'},el('span',{},''),el('b',{},x.name),el('b',{},y.name)),list.map(r=>el('div',{class:'diffrow'},el('span',{},r.name),el('span',{},r.a),el('span',{},r.b,r.diff&&el('small',{},' '+r.diff)))),el('p',{class:'fine'},'Prosent viser forskjellen fra den første modellen. Tall for importerte modeller kommer fra kontrollen av filen. Tall for spillets modeller er telt i 3D-visningen, og filstørrelse finnes da ikke.'))
    }})
    const one=(label,get,set)=>{
      const x=parse(ws,get()),key=x.kind==='d'?'d.'+x.species.id+'.2':get(),list=el('select',{onchange:()=>{set(list.value);go()}},groups.map(([name,items])=>el('optgroup',{label:name},items.map(([v,t])=>el('option',{value:v},t)))));list.value=key
      return el('div',{class:'stackform'},field(label,list),x.kind==='d'&&x.species.ages.length>1&&choices('Alder',ages.filter((_,i)=>x.species.ages.includes(['baby','young','adult'][i])),String(x.stage),n=>{set('d.'+x.species.id+'.'+n);go()}))
    }
    function go(){history.replaceState(null,'','#sammenlign?a='+a+'&b='+b);fill(pickers,one('Første modell',()=>a,v=>{a=v}),one('Andre modell',()=>b,v=>{b=v}));s.show([a,b])}
    const set=(x,y)=>()=>{a=x;b=y;go()},grown=state.data.species.find(d=>d.ages.includes('baby'))
    queueMicrotask(go)
    return [el('div',{class:'studio comparestudio'},s.host,el('div',{class:'panel'},pickers,el('div',{class:'actions'},el('button',{type:'button',onclick:()=>{[a,b]=[b,a];go()}},'Bytt plass'),el('button',{type:'button',onclick:set('d.hook.2','d.ribbon.2')},'Wyvern og Serpent'),grown&&el('button',{type:'button',onclick:set('d.'+grown.id+'.0','d.'+grown.id+'.2')},'Baby og voksen')),s.tools)),block('Tekniske forskjeller',table)]
  })]
}

// ---- Architectures --------------------------------------------------------
const archStatus={game:['actual','I spillet'],candidate:['planned','Kandidat'],listed:['planned','Foreslått av deg'],owner:['planned','Lagt til av deg']}
export function architectureList(){
  return [head('Arkitekturer','En arkitektur er kroppen flere arter bygger på.'),page(ws=>[
    back('#pipeline','Asset Pipeline'),
    el('a',{class:'back',href:'#familier'},'Alle modellgallerier ›'),
    el('div',{class:'cards'},architectures(ws,state.data).map(a=>{
      const mine=ws.all('asset',x=>x.arch===a.id&&!x.archived)
      const details='#arkitektur/'+a.id,gallery=galleryLink(a.id)
      return el('article',{},
        el('h3',{},el('a',{class:'back',href:gallery||details},a.name)),
        el('p',{},tag(...archStatus[a.status])),
        el('p',{class:'fine'},[a.species&&a.species+(a.species===1?' art':' arter')+' i spillet',mine.length&&mine.length+(mine.length===1?' importert modell':' importerte modeller')].filter(Boolean).join(' · ')||'Ingen modeller ennå'),
        gallery&&el('a',{class:'back',href:details},'Opplysninger og importerte modeller'))
    })),
    el('button',{type:'button',onclick:()=>editArch(ws,null,id=>{location.hash='#arkitektur/'+id})},'Ny arkitektur')
  ])]
}
const none='Ikke registrert'
export function architecturePage(_,id){
  return [page(ws=>{
    const box=el('div',{class:'labbody'}),a0=architectures(ws,state.data).find(x=>x.id===id)
    if(!a0)return [head('Fant ikke arkitekturen'),back('#arkitekturer','Arkitekturer')]
    const models=()=>ws.all('asset',x=>x.arch===id&&!x.archived),s=screen3d(ws)
    const base=()=>models().filter(x=>x.category==='architecture').map(x=>newest(ws,x.id)).find(v=>v&&formatOf(v)!=='source')
    function draw(){
      const a=architectures(ws,state.data).find(x=>x.id===id),o=a.own||{},game=a.status==='game',species=game?state.data.species.filter(d=>d.body===id):[],family=state.data.families.find(f=>f.id===id),b=base(),report=b&&reportOf(ws,b),refs=(o.refs||[]).map(x=>ws.get(x)).filter(Boolean),kinds={tail:'hale',wing:'vinge',crest:'horn',shoulder:'skulder',mark:'merke',body:'kropp'}
      const parts=game?[...new Set(state.data.parts.filter(p=>p.ids.some(i=>species.some(d=>d.id===i))).map(p=>kinds[p.kind]))]:o.parts||[]
      fill(box,el('p',{},tag(...archStatus[a.status]),game&&' Beskrivelsen kommer fra spillet og stilarket, og endres ikke her.'),
        facts([['Grunnmodell',b?el('a',{href:'#modell/'+b.asset},ws.get(b.asset).title+' · '+b.letter):game?state.data.species.find(d=>d.id===a.reference).name+' i spillet':'Ingen ennå'],['Godkjenning',b?statusTag(statusOf(ws,b)):family?tag(family.approval,family.label):'Ingen modell å godkjenne'],
          ['Proporsjoner',o.proportions||none],['Kroppsdeler',parts.length?parts.join(', '):none],['Lemmer',a.limbs??o.limbs??none],['Vinger',a.wings||o.wings||none],['Hale',a.tail||o.tail||none],['Klær og rustning',o.clothing||none],['Tilbehør',o.accessories||none],
          ['Rigg',o.rig||(report?.facts.bones?report.facts.bones+' ledd i grunnmodellen':none)],['Animasjoner',(game?['Hvile','gå','fly','angrep']:o.animations?.length?o.animations:report?.facts.animations?.map(x=>x.name)||[]).join(', ')||none],['Livsstadier',(game?[...new Set(species.flatMap(d=>d.ages))].map(x=>({baby:'baby',young:'ung',adult:'voksen'})[x]):o.stages||[]).join(', ')||none],['Tekniske grenser',o.limits||'Som kravene til '+profiles.dragon.name.toLowerCase()]]),
        block('Style DNA',el('p',{lang:game?'en':null},a.rule||o.style||none),el('p',{},el('a',{href:'#stil'},'Åpne Style DNA'))),
        refs.length>0&&block('Visuelle referanser',el('div',{class:'pickgrid'},refs.map(r=>el('a',{class:'button tile',href:'#ref/'+r.id},pictureTile(ws,r),el('small',{},r.title))))),
        block('Bygger på denne',species.length>0&&el('p',{},el('a',{href:'#drager/'+id},species.length+(species.length===1?' art':' arter')+' i spillet')),models().length?el('ul',{class:'plainlist'},models().map(x=>el('li',{},el('a',{href:'#modell/'+x.id},x.title),' '+modelCategory(category(x.category))+(x.age?', '+{baby:'baby',young:'ung',adult:'voksen'}[x.age]:'')))):!species.length&&el('p',{},'Ingen modeller ennå. Velg denne arkitekturen når du importerer.')),
        el('div',{class:'actions'},el('button',{type:'button',onclick:()=>editArch(ws,a,draw)},game?'Legg til opplysninger':'Endre opplysninger'),el('a',{class:'button',href:'#pipeline'},'Importer modell')))
    }
    draw();const b=base(),key=b?'v.'+b.id:a0.reference?'d.'+a0.reference+'.2':null
    if(key)queueMicrotask(()=>s.show([key]))
    return [key?el('div',{class:'studio modelstudio'},s.host,el('div',{class:'panel'},el('div',{class:'about'},back('#arkitekturer','Arkitekturer'),el('h1',{},a0.name)),s.tools)):el('div',{class:'about'},back('#arkitekturer','Arkitekturer'),el('h1',{},a0.name)),box]
  })]
}
function editArch(ws,a,done){
  sheet(a?a.name:'Ny arkitektur',close=>{
    const o=a?.own||{},game=a?.status==='game',m={parts:o.parts||[],animations:o.animations||[],stages:o.stages||[],refs:o.refs||[]},say=el('p',{class:'count said',role:'status'})
    const text=(k,label,rows=1)=>{const i=rows>1?el('textarea',{rows,maxlength:2000}):el('input',{maxlength:400});i.value=o[k]||'';return {k,i,node:field(label,i)}}
    const name=el('input',{maxlength:60,value:a?.name||''}),limbs=el('input',{type:'number',min:0,max:40,value:o.limbs??''})
    const free=[text('proportions','Proporsjoner',2),text('clothing','Klær og rustning'),text('accessories','Tilbehør'),text('rig','Rigg'),text('limits','Tekniske grenser',2)],own=game?[]:[text('wings','Vinger'),text('tail','Hale'),text('style','Style DNA',3)]
    return el('form',{class:'stackform',onsubmit:async e=>{
      e.preventDefault();const id=a?.id||slug(name.value);if(!id){say.textContent='Gi arkitekturen et navn.';return}
      if(!a&&architectures(ws,state.data).some(x=>x.id===id)){say.textContent='Den finnes allerede.';return}
      const num=limbs.value===''?undefined:Number(limbs.value)
      await ws.save('architecture',{...o,id:'arch-'+id,name:a?.name||name.value.trim(),...Object.fromEntries([...free,...own].map(x=>[x.k,x.i.value.trim()])),...(game?{}:{limbs:num,parts:m.parts,animations:m.animations,stages:m.stages}),refs:m.refs});close();said('Lagret.');done(id)
    }},!a&&field('Navn',name),!game&&field('Antall lemmer, uten vinger',limbs),own.slice(0,2).map(x=>x.node),free.map(x=>x.node),own.slice(2).map(x=>x.node),
      !game&&[multi('Kroppsdeler',['hode','horn','vinge','hale','bein','pigger'].map(x=>[x,x]),m.parts,v=>{m.parts=v},'Annen del'),multi('Livsstadier',['baby','ung','voksen'].map(x=>[x,x]),m.stages,v=>{m.stages=v}),multi('Animasjoner',['hvile','gå','fly','angrep'].map(x=>[x,x]),m.animations,v=>{m.animations=v},'Annen animasjon')],
      el('details',{},el('summary',{},'Visuelle referanser'),refPicker(ws,m.refs,v=>{m.refs=v})),say,el('button',{type:'submit',class:'gold'},'Lagre'))
  })
}

// ---- Quality --------------------------------------------------------------
export function quality(){
  return [head('Kvalitetskrav','Målene er foreløpige. En modell over målet får en anbefaling, ikke en feil.'),page(ws=>[back('#pipeline','Asset Pipeline'),el('div',{class:'stack'},Object.entries(profiles).map(([id,base])=>{
    const now=profileFor(ws,categories.find(c=>c.profile===id).id),values={...ws.get('assetprofile-'+id)?.values},say=el('p',{class:'count said',role:'status'})
    return el('details',{},el('summary',{},base.name,now.changed&&[' ',tag('review','Endret av deg')]),el('p',{},base.why),el('p',{class:'fine'},'Gjelder '+categories.filter(c=>c.profile===id).map(modelCategory).join(', ')+'.'),
      limits.map(([k,label,unit,lo,hi,step])=>dial(label,now[k],[Math.min(lo,base[k]),hi,step],base[k],x=>{if(x===base[k])delete values[k];else values[k]=x},null,unit?' '+unit:'')),say,
      el('button',{type:'button',onclick:async()=>{await ws.save('config',{id:'assetprofile-'+id,lab:'assets',name:'Kvalitetskrav: '+base.name,values});let k=0;for(const a of ws.all('asset',a=>category(a.category).profile===id))for(const v of versionsFor(ws,a.id))if(await rejudge(ws,v,a.category))k++;await refresh(ws);say.textContent='Lagret.'+(k?' '+k+(k===1?' versjon':' versjoner')+' er vurdert på nytt.':'')}},'Lagre'))
  }))])]
}
