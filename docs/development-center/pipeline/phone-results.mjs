// This directory contains only confirmed counts for one exact model set.
// Read it from the same immutable Git tree that the workspace commits against.
import {versions,savedTests,reportOf} from './classic-proof.mjs'

export const pathFor=family=>'measurements/'+versions[family]+'.json'
const token=row=>JSON.stringify(row)
const sameKeys=(a,b)=>Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k))

function decode(raw,family){
  const doc=JSON.parse(raw)
  if(doc?.schema!==1||doc.family!==family||doc.version!==versions[family]||
    !sameKeys(doc,{schema:1,family,version:0,reports:[]})||!Array.isArray(doc.reports))return null
  const list=[]
  for(const row of doc.reports){
    const checked=reportOf(row,family)
    // Do not replace an unknown format, even if it has enough fields to pass.
    if(!checked||!sameKeys(row,checked)||row.clips.some((c,i)=>!sameKeys(c,checked.clips[i])))return null
    list.push(checked)
  }
  return list
}

// Keep both devices' reports, including two different runs in the same millisecond.
export function mergeReports(family,shared,local){
  const distinct=new Map()
  for(const row of [...shared,...local]){
    const value=reportOf(row,family)
    if(value)distinct.set(token(value),value)
  }
  return [...distinct.values()].sort((a,b)=>a.at-b.at||token(a).localeCompare(token(b)))
}

export async function prepareTests(head,hub,tree,read=savedTests){
  const local=await read().catch(()=>null)
  const tests={}
  let issues=local?0:1
  for(const [family,version] of Object.entries(versions)){
    const path=pathFor(family),sha=head.files.get(path)
    const here=local?.[family]||[]
    let shared=[]
    if(sha){
      try{
        const raw=await (await hub.blob(sha)).text()
        shared=decode(raw,family)
      }catch(e){
        // Leave missing blobs alone. Service and authentication failures must
        // still reach the regular backoff and retry logic.
        if(e.status!==404&&!(e instanceof SyntaxError))throw e
        shared=null
      }
      if(!shared){tests[family]={blocked:true};issues++;continue}
    }
    const reports=mergeReports(family,shared,here)
    if(reports.length>new Set(shared.map(token)).size){
      const content=JSON.stringify({schema:1,family,version,reports},null,2)+'\n'
      tree.push({path,mode:'100644',type:'blob',content})
    }
    tests[family]={latest:reports.at(-1),shared:new Set(reports.map(token))}
  }
  // Callers expose the proposed result only after Git accepts this exact tree.
  return {tests,issues}
}

export async function pendingTests(tests){
  const local=await savedTests().catch(()=>null)
  return local&&Object.keys(versions).some(family=>!tests?.[family]?.blocked&&
    local[family].some(row=>!tests?.[family]?.shared.has(token(row))))
}
