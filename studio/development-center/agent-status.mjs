// An agent tells the office what it is doing. Writes one file in a clone of the
// private folder, commits it and sends it. Nothing else is touched.
// Usage: node agent-status.mjs <private folder> --id <name-for-this-task> [--who claude|gpt]
//   [--name Byggeren] [--station plan|research|code|art|test|review|rest] [--task "..."]
//   [--step "..."] [--state working|waiting|done|failed] [--needsOwner] [--by "..."] [--model "..."] [--no-send]
// --who and --task are needed the first time. Write in Norwegian, and never a
// key, an address or anything private: the owner reads it on the phone.
import {readFileSync,writeFileSync,mkdirSync,existsSync,readdirSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {parseArgs} from 'node:util'
import path from 'node:path'
import {clean,line,validId,stations} from '../../docs/development-center/office/status.mjs'

export function report(folder,given,now=new Date()){
  if(!existsSync(path.join(folder,'workspace')))throw Error('This is not the private folder.')
  if(!validId(given.id))throw Error('--id is small letters, digits and dashes.')
  for(const [k,list] of [['station',stations.map(s=>s.id)],['who',['claude','gpt']],['state',['working','waiting','done','failed']]])
    if(given[k]!==undefined&&!list.includes(given[k]))throw Error('--'+k+' must be one of: '+list.join(', '))
  const dir=path.join(folder,'agents'),day=now.toISOString().slice(0,10).replaceAll('-','')
  mkdirSync(dir,{recursive:true})
  // A task keeps its file, unless it has been quiet since before yesterday.
  const since=new Date(now-864e5).toISOString().slice(0,10).replaceAll('-','')
  const old=readdirSync(dir).filter(f=>f.slice(9)===given.id+'.json'&&f.slice(0,8)>=since).sort().at(-1)
  const before=old?JSON.parse(readFileSync(path.join(dir,old),'utf8')):{}
  const at=now.toISOString(),step=line(given.step)
  const said=Object.fromEntries(Object.entries(given).filter(([,v])=>v!==undefined))
  const record=clean({...before,...said,state:said.state??'working',step:step||(said.state&&said.state!==before.state?'':before.step),started:before.started??at,updated:at,
    log:[...(before.log??[]),...(step?[{at,text:step}]:[])]})
  if(!record)throw Error('--who and --task are needed the first time.')
  const file=path.join('agents',old??day+'-'+given.id+'.json')
  writeFileSync(path.join(folder,file),JSON.stringify(record,null,1)+'\n')
  return {file,record}
}

export function send(folder,file){
  const git=(...a)=>execFileSync('git',['-C',folder,...a],{stdio:['ignore','pipe','pipe'],encoding:'utf8'})
  git('add','--',file)
  git('commit','-q','-m','Agent status','--',file)
  // Several agents may report at once, so fetch and try again if one was faster.
  for(let turn=0;;turn++){
    try{git('pull','-q','--rebase','--autostash');git('push','-q');return}
    catch(e){if(turn>=3)throw e}
  }
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const text={type:'string'}
  const {values,positionals}=parseArgs({allowPositionals:true,options:{id:text,who:text,name:text,station:text,task:text,step:text,state:text,needsOwner:{type:'boolean'},by:text,model:text,'no-send':{type:'boolean'}}})
  const {'no-send':keep,...given}=values
  if(!positionals[0])throw Error('Give the path to the private folder first.')
  const {file}=report(positionals[0],given)
  if(!keep)send(positionals[0],file)
  console.log((keep?'Written: ':'Sent: ')+file)
}
