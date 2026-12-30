// Explicitly opted-in trusted device. No password or readable token in
// browser string storage. A non-extractable key limits accidental disclosure, not an
// attacker running script on this origin. Passkey protection remains stronger.
const dbName='dragon-isles-dev-studio-connection'
async function db(){
  const r=indexedDB.open(dbName,1)
  r.onupgradeneeded=()=>r.result.createObjectStore('connection')
  return new Promise((yes,no)=>{r.onsuccess=()=>yes(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(Error('Lukk andre faner og prøv igjen.'))})
}
async function access(mode,work){
  const d=await db()
  try{return await new Promise((yes,no)=>{
    const tx=d.transaction('connection',mode),r=work(tx.objectStore('connection'))
    tx.oncomplete=()=>yes(r.result);tx.onerror=tx.onabort=()=>no(tx.error||Error('Koblingen kunne ikke lagres.'))
  })}finally{d.close()}
}
const bytes=x=>new TextEncoder().encode(x)
// All updates to an App credential share one Web Lock across tabs.
export const connectionLock=work=>navigator.locks.request('dev-studio-github-connection',work)
const locked=work=>globalThis.navigator?.locks?connectionLock(work):work()
export const saveTrusted=value=>locked(()=>writeTrusted(value))
const label=(repo,appId)=>appId?bytes('app:'+appId+':'+repo):bytes(repo)
export async function writeTrusted({repo,key,appId}){
  const seal=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:label(repo,appId)},seal,bytes(key))
  await access('readwrite',s=>s.put({repo,seal,iv,data,appId},'trusted'))
}
export async function readTrusted(){
  const c=await access('readonly',s=>s.get('trusted'))
  if(!c)return null
  const key=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:c.iv,additionalData:label(c.repo,c.appId)},c.seal,c.data))
  return {repo:c.repo,key,...(c.appId?{appId:c.appId}:{})}
}
export async function clearTrusted(){await locked(()=>access('readwrite',s=>s.delete('trusted')))}
// Caller already holds connectionLock. Do not take a second lock or remove a
// different credential if the approval was superseded.
export async function rollbackApproval(appId){
  if(!appId)throw Error('Ukjent kobling.')
  await access('readwrite',store=>{
    const r=store.get('trusted')
    r.onsuccess=()=>{if(r.result?.appId===appId)store.delete('trusted')}
    return r
  })
}
