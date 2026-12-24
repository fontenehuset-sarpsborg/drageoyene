import {engineId} from './engine-id.mjs'
// A combat version is two independent snapshots: the mechanic (what happens)
// and the presentation (how it looks). Both are plain JSON. Anything missing or
// out of range falls back to the shipped game, so old presets keep loading.
export const dragons=Object.freeze(['ember','brook','fern','voltclaw','ashdrift','cinderwing','duskfire','nightveil','wraith','nightbolt','umbra'])
export const elements=Object.freeze(['Fire','Water','Nature','Electric','Smoke','Dark'])
export const arenaNames=Object.freeze(['Sunlit Grove','Phantom Falls','Eclipse Peak'])
export const patterns=Object.freeze([['0','Øving'],['1','Veteran'],['2','Ekspert']])
export const minds=Object.freeze([['game','Som i spillet'],['calm','Rolig'],['smart','Smart']])

// [id, label, min, max, step, shipped value, explanation]
export const ruleFields=Object.freeze([
  ['critical','Kritisk treff',1,3,.05,1.25,'Ganges med skaden når to drager utløser en kombo sammen.'],
  ['strong','Sterkt element',1,3,.05,1.45,'Skade mot et element som er svakt.'],
  ['resisted','Motstand',.1,1,.02,.76,'Skade mot et element som tåler angrepet.'],
  ['mark','Merkebonus',1,3,.05,1.2,'Ekstra kraft når en formel treffer et merket mål.'],
  ['steam','Steam Burst',1,3,.05,1.5,'Kraften i komboen mellom ild og vann.'],
  ['shatter','Knuse is',1,3,.05,1.4,'Neste treff på en frossen drage.'],
  ['haze','Tåke',.1,1,.05,.5,'Hvor mye av skaden som er igjen når angriperen er i tåke.'],
  ['startFocus','Fokus ved start',0,3,1,1,'Fokus alle drager har før første runde. Ultimate koster tre.'],
  ['strikeFocus','Fokus fra Strike',0,3,1,1,'Gevinsten for et vanlig slag.'],
  ['markFocus','Fokus fra Mark',0,3,1,2,'Gevinsten for å merke et mål.'],
  ['maxTurns','Maks runder',5,60,1,30,'Kampen blir uavgjort etter dette.']
])
export const moveFields=Object.freeze([['power','Kraft',.05,4,.05],['cost','Pris i fokus',0,3,1],['cooldown','Ventetid',0,6,1]])
// What can be set on each attack. Strike is always free, so a dragon can never
// be left without a move. Mark takes the dragon's own first element.
export const adjustable=(move,ally)=>move==='attack'?['power']:move==='mark'?['power','cooldown']:ally?['cost','cooldown']:['power','cost','cooldown','element']
export const moveNames=Object.freeze({attack:'Strike',mark:'Mark',skill:'Skill',signature:'Signatur',ultimate:'Ultimate'})

const num=(x,lo,hi,fallback,step=0)=>{
  if(typeof x!=='number'||!Number.isFinite(x))return fallback
  const v=Math.min(hi,Math.max(lo,x))
  return step?Number((Math.round(v/step)*step).toFixed(4)):v
}
const pick=(x,list,fallback)=>list.includes(x)?x:fallback
const object=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{}

const slot=id=>({id,level:1,hp:100,attack:100})
export const shippedConfig=()=>({
  v:1,team:['ember','brook','voltclaw'].map(slot),foes:['fern','ashdrift','cinderwing'].map(slot),
  pattern:0,mind:'game',foeHp:100,foeAttack:100,
  rules:Object.fromEntries(ruleFields.map(f=>[f[0],f[5]])),species:{}
})
function side(list,fallback){
  const used=new Set(),out=[]
  for(let i=0;i<3;i++){
    const raw=Array.isArray(list)?list[i]:undefined
    if(raw===null){out.push(null);continue}
    const s=object(raw)
    if(!dragons.includes(s.id)||used.has(s.id)){out.push(undefined);continue}
    used.add(s.id)
    out.push({id:s.id,level:num(s.level,1,20,1,1),hp:num(s.hp,10,400,100,1),attack:num(s.attack,10,400,100,1)})
  }
  for(let i=0;i<3;i++)if(out[i]===undefined){
    const id=[fallback[i],...fallback,...dragons].find(d=>!used.has(d))
    used.add(id);out[i]=slot(id)
  }
  if(out.every(s=>!s))out[0]=slot(fallback[0])
  return out
}
export function readConfig(raw){
  const c=object(raw),base=shippedConfig(),rules=object(c.rules),species={}
  for(const [id,value] of Object.entries(object(c.species))){
    if(!dragons.includes(id))continue
    const s=object(value),next={},moves={}
    if(Number.isFinite(s.hp))next.hp=num(s.hp,1,999,100,1)
    if(Number.isFinite(s.attack))next.attack=num(s.attack,1,200,25,1)
    if(Array.isArray(s.elements)){const e=[...new Set(s.elements)].filter(e=>elements.includes(e)).slice(0,2);if(e.length)next.elements=e}
    for(const [name,m] of Object.entries(object(s.moves))){
      if(!Object.hasOwn(moveNames,name))continue
      const v={}
      const free=adjustable(name)
      for(const [key,,lo,hi,step] of moveFields)if(free.includes(key)&&Number.isFinite(object(m)[key]))v[key]=num(m[key],lo,hi,0,step)
      if(free.includes('element')&&elements.includes(object(m).element))v.element=m.element
      if(Object.keys(v).length)moves[name]=v
    }
    if(Object.keys(moves).length)next.moves=moves
    if(Object.keys(next).length)species[id]=next
  }
  return {
    v:1,team:side(c.team,['ember','brook','voltclaw']),foes:side(c.foes,['fern','ashdrift','cinderwing']),
    pattern:pick(Number(c.pattern),[0,1,2],0),mind:pick(c.mind,minds.map(m=>m[0]),'game'),
    foeHp:num(c.foeHp,20,400,100,1),foeAttack:num(c.foeAttack,20,400,100,1),
    rules:Object.fromEntries(ruleFields.map(([id,,lo,hi,step,base])=>[id,num(rules[id],lo,hi,base,step)])),species
  }
}

export const designFields=Object.freeze({
  layout:['Plassering av angrep',[['belt','Midt på banen'],['tray','Nederst ved tommelen']]],
  skin:['Uttrykk',[['arena','Som i spillet'],['parchment','Pergament'],['clear','Rent glass']]],
  plates:['Livsmålere',[['full','Navn og element'],['bold','Stor måler'],['quiet','Diskré']]],
  spells:['Angrepsknapper',[['round','Runde'],['card','Kort']]],
  backdrop:['Arena',[['0','Sunlit Grove'],['1','Phantom Falls'],['2','Eclipse Peak']]],
  camera:['Kamera i angrep',[['0','Stille'],['50','Rolig'],['100','Som i spillet']]],
  speed:['Tempo',[['0.6','Sakte'],['1','Vanlig'],['1.5','Raskt'],['2','Dobbelt']]],
  motion:['Bevegelse',[['full','Full'],['low','Redusert']]],
  art:['Grafikk',[['3d','3D'],['25d','2.5D']]]
})
export const shippedDesign=()=>({v:1,layout:'belt',skin:'arena',plates:'full',spells:'round',backdrop:'0',camera:'100',speed:'1',motion:'full',art:'3d'})
export function readDesign(raw){
  const d=object(raw),base=shippedDesign()
  return {v:1,...Object.fromEntries(Object.entries(designFields).map(([k,[,options]])=>[k,pick(String(d[k]),options.map(o=>o[0]),base[k])]))}
}

export {engineId}
// The edition these three were made for. Leave it when the rules change: the
// portal then says that an old approval no longer describes what is played.
const made='fdc8ae5b2ab58462'
// The three concepts the lab starts with. A and C share one mechanic.
export function seeds(){
  const b=shippedConfig()
  b.rules={...b.rules,critical:1.5,mark:1.3,strong:1.3,resisted:.86};b.mind='smart';b.foeHp=b.foeAttack=110
  return [
    {id:'combat-a',letter:'A',name:'Existing Combat',engine:made,by:'Spillet',mechanic:shippedConfig(),design:shippedDesign(),stage:'integrated',
      note:'Kampen slik den er i spillet i dag. Bruk den som målestokk.'},
    {id:'combat-b',letter:'B',name:'Experimental Combat',engine:made,mechanic:b,design:shippedDesign(),stage:'prototype',
      note:'Et forslag fra Claude: en smartere og litt sterkere motstander. Samspill mellom dragene lønner seg mer, og elementene betyr litt mindre.'},
    {id:'combat-c',letter:'C',name:'Alternative UI',engine:made,scope:'design',mechanic:shippedConfig(),design:{...shippedDesign(),layout:'tray',spells:'card',plates:'bold'},stage:'prototype',
      note:'Et forslag fra Claude: samme kamp som A, men med angrepene nederst der tommelen når dem.'}
  ]
}

// Readable differences, used by the version comparison and the brief.
export function changes(a,b){
  const x=readConfig(a),y=readConfig(b),out=[],add=(what,from,to)=>{if(String(from)!==String(to))out.push([what,String(from),String(to)])}
  const team=t=>t.map(s=>s?s.id+(s.level>1?' nivå '+s.level:'')+(s.hp!==100?' liv '+s.hp+' %':'')+(s.attack!==100?' angrep '+s.attack+' %':''):'tom').join(', ')
  add('Eget lag',team(x.team),team(y.team));add('Motstandere',team(x.foes),team(y.foes))
  add('Motstanderens mønster',patterns[x.pattern][1],patterns[y.pattern][1])
  add('Motstanderens tenkemåte',minds.find(m=>m[0]===x.mind)[1],minds.find(m=>m[0]===y.mind)[1])
  add('Motstandernes liv',x.foeHp+' %',y.foeHp+' %');add('Motstandernes angrep',x.foeAttack+' %',y.foeAttack+' %')
  for(const [id,label] of ruleFields)add(label,x.rules[id],y.rules[id])
  for(const id of dragons){
    const p=x.species[id]||{},q=y.species[id]||{}
    for(const [key,label] of [['hp','liv'],['attack','angrep'],['elements','elementer']])add(id+', '+label,p[key]??'som i spillet',q[key]??'som i spillet')
    for(const m of Object.keys(moveNames))for(const key of ['power','cost','cooldown','element'])add(id+', '+moveNames[m]+' '+key,p.moves?.[m]?.[key]??'som i spillet',q.moves?.[m]?.[key]??'som i spillet')
  }
  return out
}
export function designChanges(a,b){
  const x=readDesign(a),y=readDesign(b)
  return Object.entries(designFields).filter(([k])=>x[k]!==y[k]).map(([k,[label,options]])=>[label,options.find(o=>o[0]===x[k])[1],options.find(o=>o[0]===y[k])[1]])
}
