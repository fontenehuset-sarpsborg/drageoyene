import {labs} from './registry.mjs'

const old='2026-12-24T12:00:00.000Z'
// Built-in versions exist before anyone saves anything. A stored record with
// the same id (after an approval, say) takes over.
export function builtIn(lab){
  if(lab.rules)return lab.rules.seeds().map(s=>({...s,type:'version',lab:lab.id,scope:s.letter==='C'?'design':'both',added:old,updated:old,by:s.letter==='A'?'Spillet':'Claude'}))
  return lab.seed?[{id:lab.id+'-a',type:'version',lab:lab.id,letter:'A',name:lab.seed[0],note:lab.seed[1],scope:'both',stage:'integrated',added:old,updated:old,by:'Spillet'}]:[]
}
export function versionsOf(ws,lab){
  const stored=ws.all('version',v=>v.lab===lab.id),ids=new Set(stored.map(v=>v.id))
  return [...builtIn(lab).filter(v=>!ids.has(v.id)),...stored].sort((a,b)=>String(a.letter||'Z').length-String(b.letter||'Z').length||String(a.letter||'Z').localeCompare(String(b.letter||'Z'))||a.added.localeCompare(b.added))
}
export function nextLetter(list){
  const used=new Set(list.map(v=>v.letter))
  for(let n=0;;n++){let k=n,s='';do{s=String.fromCharCode(65+k%26)+s;k=Math.floor(k/26)-1}while(k>=0);if(!used.has(s))return s}
}
// Only the newest verdict counts: a withdrawn approval is no approval.
export function verdicts(ws,lab){
  const last=new Map()
  for(const a of ws.all('approval',x=>x.lab===lab.id))if(!last.has(a.version))last.set(a.version,a)
  return versionsOf(ws,lab).filter(v=>['approved','ready','integrated','rejected'].includes(v.stage)&&last.has(v.id)).map(v=>({...last.get(v.id),versionName:(v.letter?v.letter+' · ':'')+v.name,verdict:v.stage==='rejected'?'rejected':'approved'}))
}
export const forSync=ws=>labs.map(l=>({...l,versions:()=>versionsOf(ws,l)}))
