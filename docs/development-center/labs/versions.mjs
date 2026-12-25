import {labs} from './registry.mjs'
import {journey} from '../approval.mjs'
import {state} from '../ui.mjs'

// Notes from the repository come first. Those from the workspace may be written
// by anyone with access, so they are shown with the name they claim.
export const evidence=ws=>[...(state.data?.versionEvidence||[]),...ws.all('evidence').filter(e=>['auto','technical'].includes(e.kind)).map(e=>({...e,at:e.updated}))]

const old='2026-12-24T12:00:00.000Z'
// Built-in versions come from code. A stored record with the same id may only
// say how far the work has come, never change what the version is.
export function builtIn(lab){
  const own=lab.rules?lab.rules.seeds():lab.seed?[{id:lab.id+'-a',letter:'A',name:lab.seed[0],note:lab.seed[1],stage:'integrated',by:'Spillet'}]:[]
  return own.map(s=>({...s,type:'version',lab:lab.id,scope:s.scope||'both',added:old,updated:old,by:s.by||'Claude',builtIn:true}))
}
const known=new WeakMap(),turns=new Map(),decided=['approved','ready','integrated','rejected']
// The stage field is only a note. The owner's steps come from the history, so
// judge() must run before a page shows them.
export function versionsOf(ws,lab){
  const seeds=builtIn(lab),ids=new Set(seeds.map(v=>v.id)),stored=ws.all('version',v=>v.lab===lab.id&&!ids.has(v.id)).map(({builtIn:_,...v})=>v)
  return [...seeds.map(v=>({...v,stage:ws.get(v.id)?.stage||v.stage})),...stored].map(v=>{
    const status=known.get(ws)?.get(lab.id+'/'+v.id)?.status
    return {...v,stage:decided.includes(status)?status:v.builtIn&&v.by==='Spillet'?'integrated':decided.includes(v.stage)?'testing':v.stage}
  }).sort((a,b)=>String(a.letter||'Z').length-String(b.letter||'Z').length||String(a.letter||'Z').localeCompare(String(b.letter||'Z'))||a.added.localeCompare(b.added))
}
export async function judge(ws,lab){
  // Built aside and put in place in one go, and only by the newest run.
  const turn=(turns.get(lab.id)||0)+1,fresh=new Map();turns.set(lab.id,turn)
  const records=ws.all('approval',a=>a.lab===lab.id),proof=evidence(ws)
  // Judge the raw versions, not the already judged ones.
  const raw=[...builtIn(lab).map(v=>({...v,stage:ws.get(v.id)?.stage||v.stage})),...ws.all('version',v=>v.lab===lab.id&&!builtIn(lab).some(b=>b.id===v.id)).map(({builtIn:_,...v})=>v)]
  for(const v of raw)fresh.set(v.id,await journey(v,{records,evidence:proof,engine:v.mechanic?lab.rules?.engineId:null}))
  if(turns.get(lab.id)!==turn)return
  const map=known.get(ws)||new Map();known.set(ws,map);for(const [id,j] of fresh)map.set(lab.id+'/'+id,j)
}
// The same id in two laboratories is two different versions.
export const journeyOf=(ws,id,lab)=>known.get(ws)?.get(lab.id+'/'+id)
export function nextLetter(list){
  const used=new Set(list.map(v=>v.letter))
  for(let n=0;;n++){let k=n,s='';do{s=String.fromCharCode(65+k%26)+s;k=Math.floor(k/26)-1}while(k>=0);if(!used.has(s))return s}
}
// Verdicts that hold right now, for briefs and overviews.
export function verdicts(ws,lab){
  return versionsOf(ws,lab).filter(v=>!v.builtIn||v.by!=='Spillet').flatMap(v=>{
    const j=journeyOf(ws,v.id,lab)
    return j&&['approved','ready','integrated','rejected'].includes(j.status)&&j.by?[{...j.by.record,versionName:(v.letter?v.letter+' · ':'')+v.name,verdict:j.status==='rejected'?'rejected':'approved'}]:[]
  })
}
// Everything the overview files need, judged at the moment they are written.
export async function forSync(ws){
  const out=[]
  for(const l of labs){await judge(ws,l);out.push({...l,versions:()=>versionsOf(ws,l),verdicts:()=>verdicts(ws,l),journey:id=>journeyOf(ws,id,l),evidence:evidence(ws).filter(e=>e.lab===l.id||versionsOf(ws,l).some(v=>v.id===e.version))})}
  return out
}
