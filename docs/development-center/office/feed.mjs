import {gitSha} from '../sync.mjs'

// Kept for clients interested in recent starts. Age does not decide visibility.
export const recent=(name,now=Date.now())=>{const m=/^(\d{4})(\d\d)(\d\d)-[a-z0-9-]+\.json$/.exec(name);return !!m&&now-Date.UTC(+m[1],m[2]-1,+m[3])<3*864e5}
let previous=new Map()
const incomplete=()=>Error('Listen fra Kontoret er ufullstendig. Prøv igjen.')
async function listing(hub){
  let list
  try{list=await hub.call('/contents/agents')}catch(e){if(e.status===404)return [];throw e}
  if(!Array.isArray(list))throw incomplete()
  if(list.length<1000)return list.filter(f=>f.type==='file')
  // GitHub caps a directory listing at 1,000 items. head rejects partial trees.
  const head=await hub.head?.('main')
  if(!head)throw incomplete()
  return [...head.files].filter(([p])=>/^agents\/[^/]+$/.test(p)).map(([p,sha])=>({name:p.slice(7),sha}))
}

export async function fetchAgents(hub){
  const list=await listing(hub),index=list.find(f=>f.name==='index.json')
  const files=list.filter(f=>/^\d{8}-[a-z0-9-]+\.json$/.test(f.name))
  const read=new Map(list.filter(f=>previous.has(f.sha)).map(f=>[f.sha,previous.get(f.sha)]))
  let snapshot
  if(index){
    snapshot=read.get(index.sha)??JSON.parse(await (await hub.blob(index.sha)).text())
    if(snapshot?.schema!==1||!snapshot.live||!Array.isArray(snapshot.waiting))throw incomplete()
    read.set(index.sha,snapshot)
  }
  const queue=files.filter(f=>!read.has(f.sha))
  await Promise.all(Array.from({length:8},async()=>{
    for(let f;f=queue.shift();){
      const cached=snapshot?.live[f.sha]
      // A missing or stale index entry is no reason to hide a new report.
      const text=typeof cached==='string'&&await gitSha(cached)===f.sha?cached:await (await hub.blob(f.sha)).text()
      try{read.set(f.sha,JSON.parse(text))}catch{read.set(f.sha,null)}
    }
  }))
  previous=read
  const records=files.map(f=>read.get(f.sha))
  // view() deduplicates by id and timestamp, including replies since the snapshot.
  return records.concat(snapshot?.waiting.filter(row=>row?.state==='waiting')??[])
}
