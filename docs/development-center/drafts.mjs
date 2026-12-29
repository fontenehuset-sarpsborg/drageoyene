// Device-only edits. Never stage these for Git or put them in the model cache.
// Separate keys avoid rewriting unrelated edits in other tabs.
const prefix='di-studio-draft-v1/'
const pending=new Map()
function valid(k,v){
  return typeof k==='string'&&k.length<=500&&typeof v?.text==='string'&&v.text.length<=60000&&
    (v.description===undefined||typeof v.description==='string'&&v.description.length<=4000)&&
    (v.queued===undefined||typeof v.queued==='boolean')
}
let storage
export function useDraftStorage(access){
  storage=access
  try{
  for(const k of Object.keys(storage()).filter(x=>x.startsWith(prefix))){
    const key=k.slice(prefix.length)
    try{const v=JSON.parse(storage().getItem(k));if(valid(key,v))pending.set(key,v)}catch{}
  }
  }catch{}
}
export const drafts={
  get size(){return pending.size},
  get:k=>pending.get(k),
  list:()=>[...pending.entries()],
  set(k,v){
    if(!valid(k,v))return false
    pending.set(k,v)
    try{storage().setItem(prefix+k,JSON.stringify(v));return true}catch{return false}
  },
  delete(k){
    pending.delete(k)
    try{storage().removeItem(prefix+k)}catch{}
  },
  restore(entries){
    for(const [key,value] of entries)if(!pending.has(key)&&valid(key,value)&&!this.set(key,value)){
      pending.delete(key)
      throw Error('Ikke plass til utkastet. Behold sikkerhetskopien.')
    }
  }
}
export const validDrafts=rows=>Array.isArray(rows)&&rows.every(row=>Array.isArray(row)&&row.length===2&&valid(...row))&&new Set(rows.map(r=>r[0])).size===rows.length
