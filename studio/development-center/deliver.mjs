// Puts a model made at Tripo in front of the owner: "ready to fetch" in the
// portal. Writes one record to a clone of the private folder and nothing else.
// The address is a secret for as long as it lasts, so it is never printed.
// Usage: node deliver.mjs <private folder> < order.json
// {"title","category","arch","species","age","note","by","url","expires","tripo":{"model","task","export"},"asset"}
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import path from 'node:path'
import {clean,newId,recordPath,tripoFile} from '../../docs/development-center/workspace.mjs'
export function delivery(order){
  if(!tripoFile(order.url))throw Error('The address is not a model file at Tripo.')
  if(!order.title||!order.tripo?.model||!order.expires)throw Error('title, tripo.model and expires are needed.')
  const now=new Date().toISOString(),r=clean({source:'Tripo',...order,type:'delivery',id:newId('delivery'),state:'waiting',added:now,updated:now})
  if(!r?.tripo?.model)throw Error('tripo.model must be the id from Tripo.')
  return r
}
if(process.argv[1]&&import.meta.url.endsWith(path.basename(process.argv[1]))&&process.argv[2]){
  const folder=process.argv[2];if(!existsSync(path.join(folder,'workspace')))throw Error('This is not the private folder.')
  const r=delivery(JSON.parse(readFileSync(0,'utf8'))),to=path.join(folder,recordPath(r));mkdirSync(path.dirname(to),{recursive:true});writeFileSync(to,JSON.stringify(r,null,1)+'\n')
  console.log('Written: '+recordPath(r)+' ('+tripoFile(r.url)+', until '+r.expires+'). Commit and push it.')
}
