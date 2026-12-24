// Stops a pull request that changes the frozen game without the owner's
// signature. GitHub runs the copy on main, with the keys on main, so a pull
// request cannot loosen its own control. It reads the change as data and never
// runs any of it. Usage: node gate.mjs <base commit> <head commit>
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {check,statementId} from '../../docs/development-center/approval.mjs'

const studio=['docs/development-center/','src/devcenter/'],game=['docs/','src/','supabase/']
const control=['studio/development-center/owner-keys.json','studio/development-center/gate.mjs','docs/development-center/approval.mjs','.github/','approvals/']
export const isGame=p=>!studio.some(s=>p.startsWith(s))&&(game.some(g=>p.startsWith(g))||/^(index\.html|cloud-entry\.\w+)$/.test(p))
export const isControl=p=>control.some(c=>p===c||c.endsWith('/')&&p.startsWith(c))

// "files" are changed paths. "before" and "after" are the approval records in
// the approvals folder on each side.
export async function judge({files,owner,before=[],after=[]}){
  const frozen=files.filter(isGame),sensitive=files.filter(isControl),used=new Set(),notes=[]
  for(const r of before)if(r?.statement)used.add(await statementId(r.statement))
  if(!frozen.length)return {ok:true,frozen,sensitive,notes}
  if(!owner.keys.some(k=>!k.revoked))notes.push('No owner key is registered on main yet.')
  let ok=false
  for(const r of after){
    const s=r?.statement
    if(!s||used.has(await statementId(s)))continue
    const proof=await check(r,owner)
    if(proof!=='owner'){notes.push('An approval was not accepted: '+proof+'.');continue}
    if(!['ready','gamefix'].includes(s.action)){notes.push('A signature for "'+s.action+'" does not open the game.');continue}
    ok=true;notes.push('Signed by the owner '+s.at+': '+s.action+' '+s.version+(s.comment?' ('+s.comment+')':''))
  }
  return {ok,frozen,sensitive,notes}
}
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',maxBuffer:64*1024*1024})
export function readSide(commit){
  const paths=git('ls-tree','-r','--name-only','-z',commit,'--','approvals/').split('\0').filter(p=>p.endsWith('.json')),out=[]
  for(const p of paths){try{const x=JSON.parse(git('show',commit+':'+p));out.push(...[x].flat())}catch{out.push(null)}}
  return out
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [base,head]=process.argv.slice(2)
  if(!/^[0-9a-f]{40}$/.test(base||'')||!/^[0-9a-f]{40}$/.test(head||''))throw Error('Give the full base and head commits')
  // Renames count as a removal and an addition, so nothing slips out of sight.
  const files=git('diff','--no-renames','--name-only','-z',base+'...'+head).split('\0').filter(Boolean)
  const owner=JSON.parse(git('show',base+':studio/development-center/owner-keys.json'))
  const r=await judge({files,owner,before:readSide(base),after:readSide(head)})
  for(const n of r.notes)console.log(n)
  if(r.sensitive.length)console.log('::warning::This change touches the approval system itself. The owner should read these files before merging: '+r.sensitive.join(', '))
  if(r.ok)console.log(r.frozen.length?'The game changes are signed for.':'The game is not changed.')
  else{console.log('::error::The game is frozen. These files need the owner\'s signature: '+r.frozen.slice(0,20).join(', ')+(r.frozen.length>20?' and '+(r.frozen.length-20)+' more':''));process.exitCode=1}
}
