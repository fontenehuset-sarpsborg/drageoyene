import {labs} from './registry.mjs'
import {journey} from '../approval.mjs'
import {owner,evidence} from '../owner-data.mjs'

const old='2026-12-24T12:00:00.000Z'
// Built-in versions come from code. A stored record with the same id may only
// say how far the work has come, never change what the version is.
export function builtIn(lab){
  const own=lab.rules?lab.rules.seeds():lab.seed?[{id:lab.id+'-a',letter:'A',name:lab.seed[0],note:lab.seed[1],stage:'integrated'}]:[]
  return own.map(s=>({...s,type:'version',lab:lab.id,scope:s.letter==='C'?'design':'both',added:old,updated:old,by:s.letter==='A'?'Spillet':'Claude',builtIn:true}))
}
const known=new WeakMap(),decided=['approved','ready','integrated','rejected']
// The stage field is only a note. The owner's steps come from signatures, so
// judge() must run before a page shows them. Until then they count as unproven.
export function versionsOf(ws,lab){
  const seeds=builtIn(lab),ids=new Set(seeds.map(v=>v.id)),stored=ws.all('version',v=>v.lab===lab.id&&!ids.has(v.id)).map(({builtIn:_,...v})=>v)
  return [...seeds.map(v=>({...v,stage:ws.get(v.id)?.stage||v.stage})),...stored].map(v=>{
    const status=known.get(ws)?.get(v.id)?.status
    return {...v,stage:decided.includes(status)?status:v.builtIn&&v.by==='Spillet'?'integrated':decided.includes(v.stage)?'testing':v.stage}
  }).sort((a,b)=>String(a.letter||'Z').length-String(b.letter||'Z').length||String(a.letter||'Z').localeCompare(String(b.letter||'Z'))||a.added.localeCompare(b.added))
}
export async function judge(ws,lab){
  const map=known.get(ws)||new Map();known.set(ws,map)
  const records=ws.all('approval',a=>a.lab===lab.id),proof=evidence(ws)
  // Judge the raw versions, not the already judged ones.
  const raw=[...builtIn(lab).map(v=>({...v,stage:ws.get(v.id)?.stage||v.stage})),...ws.all('version',v=>v.lab===lab.id&&!builtIn(lab).some(b=>b.id===v.id)).map(({builtIn:_,...v})=>v)]
  for(const v of raw)map.set(v.id,await journey(v,{records,evidence:proof,owner:owner()}))
  return map
}
export const journeyOf=(ws,id)=>known.get(ws)?.get(id)
export function nextLetter(list){
  const used=new Set(list.map(v=>v.letter))
  for(let n=0;;n++){let k=n,s='';do{s=String.fromCharCode(65+k%26)+s;k=Math.floor(k/26)-1}while(k>=0);if(!used.has(s))return s}
}
// Verdicts that hold right now, for briefs and overviews.
export function verdicts(ws,lab){
  return versionsOf(ws,lab).filter(v=>!v.builtIn||v.by!=='Spillet').flatMap(v=>{
    const j=journeyOf(ws,v.id)
    return j&&['approved','ready','integrated','rejected'].includes(j.status)&&j.by?[{...j.by.record,versionName:(v.letter?v.letter+' · ':'')+v.name,verdict:j.status==='rejected'?'rejected':'approved',signed:j.by.proof==='owner'}]:[]
  })
}
// Everything the overview files need, judged at the moment they are written.
export async function forSync(ws){
  const out=[]
  for(const l of labs){await judge(ws,l);out.push({...l,versions:()=>versionsOf(ws,l),verdicts:()=>verdicts(ws,l),journey:id=>journeyOf(ws,id),evidence:evidence(ws).filter(e=>e.lab===l.id||versionsOf(ws,l).some(v=>v.id===e.version))})}
  return out
}
