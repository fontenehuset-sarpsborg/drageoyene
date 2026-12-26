// A Studio experiment only. The order is part of the v1 interchange format.
// Each row lists the three targets that take extra damage in the first proposal.
// The reverse is initially resistant. Editing never changes the opposite cell.
import {candidates} from './type-catalog.mjs'
const proposal={
  fire:['nature','ice','poison'],water:['lava','smoke','fire'],
  nature:['sand','earth','light'],electric:['steam','water','ice'],
  smoke:['chaos','poison','light'],dark:['psychic','nature','smoke'],
  earth:['steam','electric','fire'],light:['dark','chaos','electric'],
  ice:['wind','rock','water'],wind:['sand','smoke','dark'],
  steam:['metal','ice','sand'],rock:['wind','fire','dark'],
  metal:['psychic','rock','chaos'],sand:['metal','electric','light'],
  lava:['metal','earth','rock'],poison:['nature','earth','water'],
  psychic:['lava','poison','wind'],chaos:['psychic','lava','steam']
}
export const ids=Object.freeze(Object.keys(proposal))
const labels=new Map(candidates.map(t=>[t.id,t.name]))
export const name=id=>labels.get(id)
const alphabet='-0+'
export const baseline=ids.flatMap(a=>ids.map(d=>proposal[a].includes(d)?'+':proposal[d].includes(a)?'-':'0')).join('')
const valid=m=>typeof m==='string'&&m.length===324&&/^[-0+]+$/.test(m)
const code='DI-ELEMENT-v1/'
export function encode(m){
  if(!valid(m))throw Error('Ukjent matrise.')
  return code+m
}
export function decode(text){
  if(typeof text==='string'&&text.trim().startsWith(code)){
    const m=text.trim().slice(code.length)
    if(valid(m))return m
  }
  throw Error('Ugyldig utkast. Bruk en fullstendig kode fra Elementer 1.0.')
}
const record='matrix'
function read(r){
  if(r===undefined)return baseline
  if(!r||r.id!==record||Object.keys(r).length!==2)throw Error('Ukjent lagringsformat.')
  return decode(r.code)
}
export async function load(db){return read(await db.get('records',record))}
export async function save(db,expected,m){
  const next={id:record,code:encode(m)}
  await db.update('records',record,old=>{
    if(read(old)!==expected)throw Error('Utkastet er endret i en annen fane.')
    return next
  })
}
export function index(a,d){
  const x=ids.indexOf(a),y=ids.indexOf(d)
  if(x<0||y<0)throw Error('Ukjent type.')
  return x*ids.length+y
}
export function change(m,a,d,level){
  if(!valid(m)||![-1,0,1].includes(level))throw Error('Ukjent verdi.')
  const i=index(a,d)
  return m.slice(0,i)+alphabet[level+1]+m.slice(i+1)
}
export function differences(m){
  return ids.flatMap((a,i)=>ids.flatMap((d,j)=>{
    const k=i*ids.length+j
    return m[k]===baseline[k]?[]:[{a,d,from:impact(baseline,a,d),to:impact(m,a,d)}]
  }))
}
const percentages=[60,75,100,125,140]
export function impact(m,a,d,other){
  if(d===other)throw Error('Bruk to forskjellige typer.')
  const delta=target=>alphabet.indexOf(m[index(a,target)])-1
  return percentages[2+delta(d)+(other?delta(other):0)]
}
const combos=[...ids.map(a=>[a]),...ids.flatMap((a,i)=>ids.slice(i+1).map(b=>[a,b]))]
const mean=arr=>arr.reduce((s,x)=>s+x,0)/arr.length
export function analyse(m){
  if(!valid(m))throw Error('Ukjent matrise.')
  const profiles=combos.map(types=>{
    const hits=ids.map(a=>impact(m,a,...types))
    return {types:[...types],label:types.map(name).join(' + '),hits,
      weak:ids.filter((_,i)=>hits[i]>100),resist:ids.filter((_,i)=>hits[i]<100),taken:mean(hits)}
  })
  // Each type may use one attack of its own element, all at equal base power.
  const attacks=profiles.map(p=>{
    const [a,b]=p.types.map(t=>ids.indexOf(t))
    return profiles.map(q=>b===undefined?q.hits[a]:Math.max(q.hits[a],q.hits[b]))
  })
  profiles.forEach((p,i)=>{
    p.attack=mean(attacks[i])
    p.more=0;p.less=0
    for(let j=0;j<profiles.length;j++){
      if(attacks[i][j]>attacks[j][i])p.more++
      if(attacks[i][j]<attacks[j][i])p.less++
    }
    p.equal=profiles.length-p.more-p.less
  })
  const means=profiles.map(p=>p.attack)
  return {profiles,single:mean(means.slice(0,ids.length)),dual:mean(means.slice(ids.length))}
}
