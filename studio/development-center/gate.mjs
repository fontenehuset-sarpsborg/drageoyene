// Stops a change to the frozen game, or to the approval system itself, unless the
// owner has signed for exactly that change. GitHub runs the copy on main, with the
// keys on main. The pull request is only read as data; nothing in it is run.
// Usage: node gate.mjs <main commit> <pull request commit>
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {check,statementId,guarded,isGame,changeHash,shortCode} from '../../docs/development-center/approval.mjs'

export async function judge({files,owner,before=[],after=[]}){
  const list=guarded(files),code=await changeHash(files),used=new Set(),notes=[],active=owner.keys.some(k=>!k.revoked),first=!owner.keys.length
  if(!list.length)return {ok:true,list,code:null,notes}
  if(first&&!list.some(f=>isGame(f.path))){notes.push('No owner key is registered yet, so changes to the approval system are only pointed out.');return {ok:true,list,code,notes,warn:true}}
  if(!active)notes.push(first?'No owner key is registered on main yet.':'Every owner key is blocked. Only the owner can register a new one, as administrator on GitHub.')
  // A record nobody can read must not stop the ones that can be read.
  const idOf=async r=>{try{return r?.statement?await statementId(r.statement):null}catch{return null}}
  for(const r of before)used.add(await idOf(r))
  let ok=false
  for(const r of after){
    const s=r?.statement,id=await idOf(r)
    if(!id||used.has(id))continue
    const proof=await check(r,owner)
    if(proof!=='owner')notes.push('An approval was not accepted: '+proof+'.')
    else if(s.action!=='release')notes.push('"'+s.action+'" approves a version, not a change to the game.')
    else if(s.content!==code)notes.push('A signature is for another change ('+shortCode(s.content)+').')
    else{ok=true;notes.push('Signed by the owner '+s.at+(s.comment?': '+s.comment:''))}
  }
  return {ok,list,code,notes}
}
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',maxBuffer:64*1024*1024,stdio:['ignore','pipe','pipe']})
export function readSide(tree){
  const out=[]
  for(const row of git('ls-tree','-r','-l','-z',tree,'--','approvals/').split('\0').filter(Boolean)){
    const [info,path]=row.split('\t'),[mode,,,size]=info.split(/\s+/)
    if(mode==='100644'&&path.endsWith('.json')&&Number(size)<100000)try{out.push(...[JSON.parse(git('show',tree+':'+path))].flat())}catch{out.push(null)}
  }
  return out
}
// What main would become, computed here and not taken from the pull request.
export const merged=(main,head)=>git('merge-tree','--write-tree',main,head).split('\n')[0]
export function changes(main,tree){
  const parts=git('diff-tree','-r','-z','--no-renames',main,tree).split('\0'),out=[]
  for(let i=0;i+1<parts.length;i+=2){const [a,b,x,y]=parts[i].slice(1).split(' '),side=(m,s)=>/^0+$/.test(s)?'':m+' '+s;out.push({path:parts[i+1],from:side(a,x),to:side(b,y)})}
  return out
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [main,head]=process.argv.slice(2)
  if(!/^[0-9a-f]{40}$/.test(main||'')||!/^[0-9a-f]{40}$/.test(head||''))throw Error('Give the full main and head commits')
  let tree;try{tree=merged(main,head)}catch{console.log('::error::This change does not merge cleanly with main.');process.exit(1)}
  const owner=JSON.parse(git('show',main+':docs/development-center/owner-keys.json')),r=await judge({files:changes(main,tree),owner,before:readSide(main),after:readSide(tree)}),names=r.list.slice(0,20).map(f=>f.path).join(', ')+(r.list.length>20?' and '+(r.list.length-20)+' more':'')
  for(const n of r.notes)console.log(n)
  if(r.warn)console.log('::warning::This touches the approval system. The owner should look at: '+names)
  if(r.ok)console.log(r.list.length?'Accepted.':'The game and the approval system are not changed.')
  else{console.log("::error::These files need the owner's signature: "+names+'. Change code: '+shortCode(r.code));process.exitCode=1}
}
