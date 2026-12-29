// Performance evidence only. No identity, model bytes, drafts or approvals.
const key='classic-af3a5b92-kronesett-1'
export function passes(row){
  return row?.version===key && row.phone===true && Number.isSafeInteger(row.at) && row.at>0 && row.at<=Date.now()
    && Array.isArray(row.clips) && row.clips.length===3 && ['walk','flight','landing'].every((clip,i)=>{
      const r=row.clips[i]
      return r?.clip===clip&&Number.isFinite(r.ms)&&r.ms>=10000&&Number.isSafeInteger(r.frames)&&r.frames*1000>=55*r.ms
        &&Number.isFinite(r.p95)&&r.p95>0&&r.p95<=34&&r.worst>=r.p95&&r.worst<=150&&r.triangles>0
    })
}
export const measurement=(clips,phone)=>({version:key,at:Date.now(),clips,phone})
export function proof(row){
  return new Promise((resolve,reject)=>{
    if(row&&!passes(row))throw new Error('Ufullstendig mobilprøve')
    const open=indexedDB.open('dragon-isles-measurements',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('measurements')
    open.onerror=open.onblocked=()=>reject(new Error('Lagring er utilgjengelig'))
    open.onsuccess=()=>{
      const db=open.result
      const tx=db.transaction('measurements',row?'readwrite':'readonly')
      const store=tx.objectStore('measurements')
      const req=row?store.put(row,key):store.get(key)
      tx.oncomplete=()=>resolve(row||req.result)
      tx.onabort=()=>reject(tx.error)
      db.close()
    }
  })
}
