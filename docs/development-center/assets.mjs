import {state,el,fill,tag,head,block,facts,date,number,dragon,face,source,rich,choices,strip,player} from './ui.mjs'

let engine,viewer,effects
const ages={baby:'Baby',young:'Ung',adult:'Voksen'},stages=Object.keys(ages)
const partNames={tail:'Haler',wing:'Vinger',crest:'Horn og kroner',shoulder:'Skuldre',mark:'Merker',body:'Serpent-kropp'}
const kindNames={tail:'Hale',wing:'Vinge',crest:'Horn',shoulder:'Skulder',mark:'Merke',body:'Kropp'}
const clipNames={idle:'Hvile',walk:'Gå',flight:'Fly',strike:'Angrep',greet:'Hilse'}
// A route may be left while the 3D code is loading. Only the current one draws.
let ticket=0
async function studio3d(host,run){
  const mine=++ticket
  try{
    engine??=await import('./build/viewer.mjs')
    if(mine!==ticket)return
    viewer??=engine.createViewer()
    viewer.expand(false)
    host.replaceChildren(viewer.el);run(viewer)
  }catch(e){
    console.warn(e)
    if(mine===ticket)host.replaceChildren(el('p',{class:'viewnote'},'3D-visningen kunne ikke hentes. Sjekk nettet og prøv igjen.'))
  }
}
export const view3d=studio3d
export const loadEngine=async()=>engine??=await import('./build/viewer.mjs')
const elements=d=>d.elements.length>2?d.elements.slice(0,-1).join(', ')+' og '+d.elements.at(-1):d.elements.join(' og ')
const screen=()=>el('div',{class:'screen'},el('p',{class:'viewnote'},'Henter 3D-visningen …'))
const address=(path,query)=>{
  const q=new URLSearchParams(query||{}),from=new URLSearchParams(location.hash.split('?')[1])
  // Preserve a direct link through the first paint, never across object changes.
  if(from.has('tanke')&&['modell','art','del','alder','angrep','niva'].every(k=>!from.has(k)||q.get(k)===from.get(k)))q.set('tanke',from.get('tanke'))
  history.replaceState(history.state,'','#'+path+(q.size?'?'+q:''))
  window.dispatchEvent(new Event('studio-context'))
}
const back=(href,label)=>el('a',{class:'back',href},'‹ '+label)
const thumb=index=>el('span',{class:'thumb','aria-hidden':'true',style:'--x:'+index%10+';--y:'+Math.floor(index/10)+';--rows:'+Math.ceil((state.data.parts.length+state.data.buildings.length)/10)})
const buildingThumb=i=>thumb(state.data.parts.length+i)
const size=f=>f?number(f.triangles)+' trekanter, '+f.parts+(f.parts===1?' del':' deler'):'Ikke målt'
const partKey=p=>[p.kind,p.ids[0],p.variant].filter(Boolean).join('-')

export function dragons(params){
  const {data}=state,filters={
    sjeldenhet:['Sjeldenhet',[...new Set(data.species.map(s=>s.rarity))]],
    element:['Element',[...new Set(data.species.flatMap(s=>s.elements))].sort()]
  }
  const results=el('div',{class:'results'}),status=el('p',{class:'count',role:'status'})
  const search=el('input',{id:'sok',type:'search',value:params.get('sok')||'',placeholder:'Navn på dragen',autocomplete:'off',oninput:draw})
  const selects=Object.entries(filters).map(([key,[label,options]])=>{
    const s=el('select',{id:key,onchange:draw},el('option',{value:''},'Alle'),options.map(o=>el('option',{},o)))
    if(options.includes(params.get(key)))s.value=params.get(key)
    return el('div',{},el('label',{for:key},label),s)
  })
  const browse=el('div',{class:'browse'},
    el('h2',{},'Velg en arkitektur'),
    el('div',{class:'plans'},data.families.map(f=>el('a',{class:f.id,href:'#drager/'+f.id},face(dragon(f.reference),'big'),el('strong',{},f.name),el('span',{},f.species+(f.species===1?' art':' arter'))))),
    el('h2',{},'Bygg videre'),
    el('div',{class:'tiles'},
      el('a',{href:'#deler'},thumb(11),el('strong',{},'Deler'),el('span',{},data.parts.length+' haler, vinger, horn og merker')),
      el('a',{href:'#egg'},buildingThumb(data.buildings.findIndex(b=>b.id==='egg')),el('strong',{},'Egg'),el('span',{},data.species.length+' egg i fem steg'))))
  function draw(){
    const q=search.value.trim().toLowerCase(),[rarity,element]=selects.map(s=>s.querySelector('select').value)
    const active=q||rarity||element
    const shown=data.species.filter(d=>(!q||d.name.toLowerCase().includes(q))&&(!rarity||d.rarity===rarity)&&(!element||d.elements.includes(element)))
    browse.hidden=!!active;results.hidden=!active
    status.textContent=active?(shown.length?shown.length+(shown.length===1?' drage':' drager'):'Ingen drager passer. Prøv et annet navn eller filter.'):''
    results.replaceChildren(...(active?shown.map(d=>el('a',{href:'#drager/'+d.body+'?art='+d.id},face(d),el('strong',{},d.name),el('span',{},[d.rarity,elements(d)].join(', ')))):[]))
    const query=Object.fromEntries([['sok',search.value.trim()],['sjeldenhet',rarity],['element',element]].filter(([,v])=>v))
    address('drager',Object.keys(query).length?query:null)
  }
  queueMicrotask(draw)
  return [head('Drager'),el('a',{class:'button gold',href:'#creator?fra=drager'},'Åpne Dragon Creator'),el('div',{class:'find'},el('div',{class:'wide'},el('label',{for:'sok'},'Søk etter en drage'),search),selects),status,results,browse]
}

export function architecture(params,plan){
  const {data}=state,family=data.families.find(f=>f.id===plan)
  if(!family)return dragons(params)
  const list=data.species.filter(d=>d.body===plan)
  let d=list.find(x=>x.id===params.get('art'))||list.find(x=>x.id===family.reference)
  let age=d.ages.includes(params.get('alder'))?params.get('alder'):'adult',small=false,part=null,clip='idle'
  const host=screen(),about=el('div',{class:'about'}),controls=el('div',{class:'controls'})
  const rail=strip('Arter',list.map(x=>({id:x.id,text:x.name,art:face(x)})),d.id,id=>{
    d=dragon(id);if(!d.ages.includes(age))age='adult'
    if(part&&!ownParts().some(p=>p.kind===part.kind&&p.variant===part.variant))part=null
    paint()
  })
  const ownParts=()=>data.parts.filter(p=>p.ids.includes(d.id))
  function paint(){
    address('drager/'+plan,{art:d.id,...(age!=='adult'?{alder:age}:{})})
    const adult=age==='adult'
    if(!adult&&!['idle','greet'].includes(clip)||adult&&clip==='greet')clip='idle'
    fill(controls,
      d.ages.length>1?choices('Alder',d.ages.map(a=>[a,ages[a]]),age,v=>{age=v;part=null;small=false;paint()}):el('p',{class:'fine'},d.name+' er en startart og finnes bare som voksen.'),
      choices('Bevegelse',(adult?['idle','walk','flight','strike']:['idle','greet']).map(c=>[c,clipNames[c]]),clip,v=>{clip=v;if(part){part=null;paint()}else viewer?.clip(v)}),
      adult&&choices('Detaljnivå',[['full','Full modell'],['battle','Kampmodell']],small?'battle':'full',v=>{small=v==='battle';part=null;paint()}),
      adult&&el('div',{class:'chips'},el('h2',{},'Deler på denne dragen'),
        el('div',{},el('button',{type:'button','aria-pressed':!part,onclick:()=>{part=null;paint()}},'Hele dragen'),
          ownParts().map(p=>el('button',{type:'button','aria-pressed':part===p,onclick:()=>{part=p;paint()}},thumb(data.parts.indexOf(p)),kindNames[p.kind]+': '+p.name)))))
    const own=ownParts(),size3d=el('dd',{})
    const copy=el('button',{type:'button',onclick:save},'Last ned som GLB')
    async function save(){
      copy.disabled=true;copy.textContent='Lager filen …'
      try{
        const blob=await engine.exportDragon(d.id),url=URL.createObjectURL(blob)
        el('a',{href:url,download:d.name+'.glb'}).click();setTimeout(()=>URL.revokeObjectURL(url),60000)
        copy.textContent='Filen er klar'
      }catch{copy.textContent='Filen kunne ikke lages'}
      copy.disabled=false
    }
    fill(about,
      el('h1',{},d.name),el('p',{},[d.rarity,elements(d),d.role].join(', ')),controls,
      el('details',{},el('summary',{},'Om '+d.name),facts([
        ['Nummer i samlingen',String(d.no)],['Foreldre',d.parents.length?d.parents.map(p=>dragon(p).name).join(' og '):'Startart'],
        ['Ferdighet',d.skill],['Passiv evne',d.passive+': '+d.effect],['Hvilebevegelse',d.model.gesture],['Modellen som vises',size3d]]),
        adult&&el('p',{},copy)),
      el('details',{},el('summary',{},'Om '+family.name+'-arkitekturen'),el('p',{},tag(family.approval,family.label),' ',family.evidence),el('p',{lang:'en'},family.rule)),
      el('p',{},el('a',{href:'#animasjoner?art='+d.id},'Studer bevegelsene i detalj')))
    const label=(part?part.name+' fra ':'')+d.name+', '+ages[age].toLowerCase()+'. Dra for å snu modellen.'
    studio3d(host,v=>{
      const f=v.show(part?{type:'part',id:d.id,kind:part.kind,variant:part.variant,alone:true}:{type:'dragon',id:d.id,stage:stages.indexOf(age),small},label)
      if(!part)v.clip(clip)
      size3d.textContent=size(f)
    })
  }
  paint()
  return [el('div',{class:'studio'},el('div',{class:'lead'},back('#drager','Drager'),el('strong',{},family.name)),host,el('div',{class:'panel'},rail,about))]
}

export function parts(params){
  const {data}=state
  let item=data.parts.find(p=>partKey(p)===params.get('del'))||data.parts[0],kind=item.kind,alone=true,id=item.ids[0]
  const host=screen(),body=el('div',{class:'about'})
  function paint(){
    address('deler',{del:partKey(item)})
    const list=data.parts.filter(p=>p.kind===kind),facts3d=el('dd',{})
    fill(body,
      choices('Type',Object.entries(partNames),kind,v=>{kind=v;item=data.parts.find(p=>p.kind===v);id=item.ids[0];paint()},'wrap'),
      strip(partNames[kind],list.map(p=>({id:partKey(p),text:p.name,art:thumb(data.parts.indexOf(p))})),partKey(item),k=>{item=data.parts.find(p=>partKey(p)===k);id=item.ids[0];paint()}),
      el('h2',{},item.name),
      choices('Vis',[['alone','Bare delen'],['on','På dragen']],alone?'alone':'on',v=>{alone=v==='alone';paint()}),
      el('div',{class:'chips'},el('h3',{},item.ids.length===1?'Brukes av én drage':'Brukes av '+item.ids.length+' drager. Velg en for å se fargene.'),
        el('div',{},item.ids.map(x=>el('button',{type:'button','aria-pressed':x===id,onclick:()=>{id=x;paint()}},face(dragon(x)),dragon(x).name)))),
      el('p',{},el('a',{href:'#drager/'+dragon(id).body+'?art='+id},'Se hele '+dragon(id).name)),
      el('details',{},el('summary',{},'Tekniske data'),facts([['Størrelse',facts3d]]),el('p',{},'Deler med samme form er samlet på én linje. Fargene kommer fra dragen.')))
    studio3d(host,v=>{facts3d.textContent=size(v.show({type:'part',id,kind:item.kind,variant:item.variant,alone},item.name+(alone?' alene':' på '+dragon(id).name)+'. Dra for å snu modellen.'))})
  }
  paint()
  return [el('div',{class:'studio'},el('div',{class:'lead'},back('#drager','Drager'),el('h1',{},'Deler')),host,el('div',{class:'panel'},body))]
}

export function buildings(params){
  const {data}=state
  let b=data.buildings.find(x=>x.id===params.get('modell'))||data.buildings[0],level=Number(params.get('niva'))
  if(!Number.isInteger(level)||level<1||level>b.levels)level=b.levels
  const host=screen(),body=el('div',{class:'about'})
  const rail=strip('Modeller',data.buildings.map((x,i)=>({id:x.id,text:x.name,art:buildingThumb(i)})),b.id,id=>{b=data.buildings.find(x=>x.id===id);level=b.levels;paint()})
  function paint(){
    address('bygg',{modell:b.id,...(b.levels>1?{niva:level}:{})})
    const f3=el('dd',{})
    fill(body,el('h2',{},b.name),el('p',{},b.place),
      b.levels>1&&choices('Nivå',Array.from({length:b.levels},(_,i)=>[i+1,'Nivå '+(i+1)]),level,v=>{level=Number(v);paint()}),
      el('details',{},el('summary',{},'Tekniske data'),facts([['Størrelse',f3]])))
    studio3d(host,v=>{f3.textContent=size(v.show({type:'building',id:b.id,level},b.name+'. Dra for å snu modellen.'))})
  }
  paint()
  return [el('div',{class:'studio'},el('div',{class:'lead'},el('h1',{},'Bygg og omgivelser')),host,el('div',{class:'panel'},rail,body))]
}

const speeds=[[.25,'Kvart fart'],[.5,'Halv fart'],[1,'Normal fart']]
export function animations(params){
  const {data}=state
  let d=dragon(params.get('art'))||data.species[0],age='adult',clip='idle',speed=1
  const host=screen(),body=el('div',{class:'about'}),bar=el('div')
  const length=()=>engine?.seconds(clip)??1
  const rail=strip('Drager',data.species.map(x=>({id:x.id,text:x.name,art:face(x)})),d.id,id=>{d=dragon(id);if(!d.ages.includes(age))age='adult';paint()})
  function paint(){
    address('animasjoner',{art:d.id})
    const adult=age==='adult'
    if(adult?clip==='greet':clip!=='greet')clip='idle'
    fill(body,
      choices('Bevegelse',(adult?['idle','walk','flight','strike']:['idle','greet']).map(c=>[c,clipNames[c]]),clip,v=>{clip=v;paint()}),
      bar,choices('Fart',speeds,speed,v=>{speed=Number(v);viewer?.speed(speed)}),
      d.ages.length>1&&choices('Alder',d.ages.map(a=>[a,ages[a]]),age,v=>{age=v;paint()}),
      el('h2',{},d.name),
      el('p',{},clip==='idle'&&adult?['Egen hvilebevegelse: ',el('span',{lang:'en'},d.model.gesture)]:clip==='strike'?'Pusten følger kjeven gjennom angrepet.':clip==='greet'?'Ungene hopper og slår med vingene når de hilser.':'Alle voksne deler grunnbevegelsen, med små forskjeller for hver art.'))
    studio3d(host,v=>{
      v.show({type:'dragon',id:d.id,stage:stages.indexOf(age)},d.name+', '+clipNames[clip].toLowerCase()+'. Dra for å snu modellen.')
      v.clip(clip);v.speed(speed);bar.replaceChildren(player(v,length))
    })
  }
  paint()
  return [el('div',{class:'studio'},el('div',{class:'lead'},el('h1',{},'Animasjoner')),host,el('div',{class:'panel'},rail,body))]
}

const moveNames={attack:'Slag',mark:'Merke',skill:'Ferdighet',signature:'Signatur',ultimate:'Mesterangrep'}
export function effectPanel(params){
  const {data}=state
  let e=data.effects.find(x=>x.id===params.get('art'))||data.effects[0],move=moveNames[params.get('angrep')]?params.get('angrep'):'ultimate',critical=false,speed=1
  const host=screen(),body=el('div',{class:'about'}),bar=el('div')
  const rail=strip('Drager',data.effects.map(x=>({id:x.id,text:dragon(x.id).name,art:face(dragon(x.id))})),e.id,id=>{e=data.effects.find(x=>x.id===id);paint()})
  async function paint(){
    address('effekter',{art:e.id,angrep:move})
    const m=e.moves.find(x=>x.move===move),mine=++ticket
    fill(body,choices('Effekt',Object.entries(moveNames),move,v=>{move=v;paint()},'wrap'),
      el('h2',{},m.name==='Strike'?'Strike':m.name),bar,
      choices('Fart',speeds,speed,v=>{speed=Number(v);effects?.speed(speed)}),
      !m.ally&&choices('Treff',[['no','Vanlig'],['yes','Kritisk']],critical?'yes':'no',v=>{critical=v==='yes';paint()}),
      el('details',{},el('summary',{},'Hva effekten gjør i kamp'),el('p',{lang:'en'},m.desc),el('p',{},'Element: '+m.element)))
    try{
      await loadEngine()
      if(mine!==ticket)return
      effects??=engine.effectStage(id=>'../lab/bloodline/'+id+'.webp')
      host.replaceChildren(el('div',{class:'view sky'},effects.el))
      effects.show({id:e.id,move,foe:e.id==='voltclaw'?'ember':'voltclaw',ally:m.ally,critical:critical&&!m.ally,spread:m.spread,element:m.element},m.name+' fra '+dragon(e.id).name)
      effects.speed(speed);bar.replaceChildren(player(effects,()=>engine.effectSeconds(move)))
    }catch(err){console.warn(err);host.replaceChildren(el('p',{class:'viewnote'},'Effekten kunne ikke hentes. Sjekk nettet og prøv igjen.'))}
  }
  paint()
  return [el('div',{class:'studio'},el('div',{class:'lead'},el('h1',{},'Effekter')),host,el('div',{class:'panel'},rail,body))]
}

export function eggs(params){
  const {data}=state
  let d=dragon(params.get('art'))||data.species[0],step=0
  const host=screen(),body=el('div',{class:'about'})
  const rail=strip('Egg',data.species.map(x=>({id:x.id,text:x.name,art:face(x)})),d.id,id=>{d=dragon(id);paint()})
  async function paint(){
    address('egg',{art:d.id})
    const mine=++ticket
    fill(body,el('h2',{},d.name),el('p',{},[d.rarity,elements(d)].join(', ')),choices('Klekking',[[0,'Helt'],[1,'1'],[2,'2'],[3,'3'],[4,'Åpent']],step,v=>{step=Number(v);paint()}),el('p',{class:'fine'},'Eggene er tegnet i 2D i spillet.'))
    try{
      await loadEngine()
      if(mine!==ticket)return
      const svg=new DOMParser().parseFromString(engine.eggArt(d.id,step,'portal'),'text/html').body.firstElementChild
      host.replaceChildren(el('div',{class:'view egg',role:'img','aria-label':'Egg fra '+d.name},svg))
    }catch(err){console.warn(err);host.replaceChildren(el('p',{class:'viewnote'},'Egget kunne ikke hentes. Sjekk nettet og prøv igjen.'))}
  }
  paint()
  return [el('div',{class:'studio'},el('div',{class:'lead'},back('#drager','Drager'),el('h1',{},'Egg')),host,el('div',{class:'panel'},rail,body))]
}

export function assetTiles(){
  const {data}=state,n=id=>data.buildings.findIndex(b=>b.id===id)
  return el('div',{class:'tiles'},
    el('a',{href:'#drager'},face(dragon('ember')),el('strong',{},'Drager'),el('span',{},data.species.length+' arter i 3D')),
    el('a',{href:'#deler'},thumb(11),el('strong',{},'Deler'),el('span',{},data.parts.length+' former')),
    el('a',{href:'#bygg'},buildingThumb(n('grove')),el('strong',{},'Bygg'),el('span',{},data.buildings.length+' modeller')),
    el('a',{href:'#animasjoner'},face(dragon('voltclaw')),el('strong',{},'Animasjoner'),el('span',{},data.clips.length+' grunnbevegelser')),
    el('a',{href:'#effekter'},thumb(1),el('strong',{},'Effekter'),el('span',{},data.effects.length*5+' kampeffekter')),
    el('a',{href:'#egg'},buildingThumb(n('egg')),el('strong',{},'Egg'),el('span',{},data.species.length+' egg')))
}
// Pausing or slowing one panel must not freeze the next one.
export function leave(){ticket++;viewer?.rest();effects?.speed(1)}
