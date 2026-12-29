// One manifest pins the editor, the viewer and the phone report to the same files.
export const serpentRelease=Object.freeze([
  ['adult',1013992,'4b90fa33e11b821f9b085510bbbb26c0edd63376b3c287beafff1041247037d8'],
  ['baby',1053572,'fe8563a8fc3904e4ff7e996dc6e74cbb7b7d9119af41abee0a8b4fb84a375dde'],
  ['young',1063424,'fc415d0af3f40923d841f263ba05738c7329f9a076827dc3c7a7ed73f28c852a']
].map(([age,bytes,sha256])=>Object.freeze({age,bytes,sha256})))
// Keep the original keys on phones which tested Classic or Wyvern before sync.
export const versions=Object.freeze({
  classic:'classic-af3a5b92-kronesett-1',
  wyvern:'wyvern-a6a7e7b1-b577ed56-ad003233-havbris-1',
  serpent:'serpent-'+serpentRelease.map(m=>m.sha256.slice(0,8)).join('-')+'-sjokrone-1'
})
const flight=Object.freeze({walk:'Gange',flight:'Flyging',landing:'Landing og avgang'})
const water=Object.freeze({walk:'Åling',swim:'Svømming',settle:'Tilbake på bakken'})
export const testLabels=family=>family==='serpent'?water:flight
export function passes(row,family='classic'){
  const key=versions[family]
  if(typeof key!=='string')return false
  return row?.version===key && row.phone===true && Number.isSafeInteger(row.at) && row.at>0 && row.at<=Date.now()
    && Array.isArray(row.clips) && row.clips.length===3 && Object.keys(testLabels(family)).every((clip,i)=>{
      const r=row.clips[i]
      return r?.clip===clip&&Number.isFinite(r.ms)&&r.ms>=10000&&Number.isSafeInteger(r.frames)&&r.frames*1000>=55*r.ms
        &&Number.isFinite(r.p95)&&r.p95>0&&r.p95<=34&&Number.isFinite(r.worst)&&r.worst>=r.p95&&r.worst<=150
        &&Number.isSafeInteger(r.triangles)&&r.triangles>0
    })
}
export const measurement=(clips,phone,family='classic')=>({version:versions[family],at:Date.now(),clips,phone})

// Construct the wire format explicitly, even for legacy database entries.
export function reportOf(row,family){
  if(!passes(row,family))return null
  const clips=row.clips.map(({clip,ms,frames,p95,worst,triangles})=>({clip,ms,frames,p95,worst,triangles}))
  return {version:row.version,phone:true,at:row.at,clips}
}
function database(write,work){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open('dragon-isles-measurements',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('measurements')
    open.onerror=open.onblocked=()=>reject(new Error('Lagring er utilgjengelig'))
    open.onsuccess=()=>{
      const db=open.result
      try{
        const tx=db.transaction('measurements',write?'readwrite':'readonly')
        const read=work(tx.objectStore('measurements'))
        tx.oncomplete=()=>resolve(read())
        tx.onabort=()=>reject(tx.error)
      }catch(e){reject(e)}finally{db.close()}
    }
  })
}
export async function proof(row,family='classic'){
  const key=versions[family],value=row&&reportOf(row,family)
  if(typeof key!=='string'||(row&&!value))throw new Error('Ufullstendig mobilprøve')
  return database(!!value,store=>{
    const prior=store.get(key)
    // Retain the previous confirmed run, including a pre-sync one, even if a
    // second test is saved offline. Remote copies never enter this database.
    if(value)prior.onsuccess=()=>{
      const old=reportOf(prior.result,family)
      if(old)store.put(old,['history',key,old.at,JSON.stringify(old)])
      store.put(value,key)
    }
    return ()=>value||prior.result
  })
}
export function savedTests(){
  return database(false,store=>{
    const keys=store.getAllKeys(),values=store.getAll()
    return ()=>{
      const saved=Object.fromEntries(Object.keys(versions).map(family=>[family,[]]))
      keys.result.forEach((key,i)=>{
        const id=Array.isArray(key)&&key[0]==='history'?key[1]:key
        for(const [family,version] of Object.entries(versions))if(id===version){
          const report=reportOf(values.result[i],family)
          if(report)saved[family].push(report)
        }
      })
      return saved
    }
  })
}
