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
export async function saveTrusted({repo,key}){
  const seal=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:bytes(repo)},seal,bytes(key))
  await access('readwrite',s=>s.put({repo,seal,iv,data},'trusted'))
}
export async function readTrusted(){
  const c=await access('readonly',s=>s.get('trusted'))
  if(!c)return null
  const key=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:c.iv,additionalData:bytes(c.repo)},c.seal,c.data))
  return {repo:c.repo,key}
}
export async function clearTrusted(){await access('readwrite',s=>s.delete('trusted'))}
