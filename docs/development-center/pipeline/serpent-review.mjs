// Public revision facts only. Resolve the actual card from the local private
// workspace so neither the private asset id nor an owner decision is shipped.
import {revisions} from './deliveries.mjs'
import {calibrations} from './player-profile.mjs'

const trial=revisions.get('serpent/adult')?.find(m=>m.revision===2&&m.kind==='trial')
const alias='serpent-adult-m11b'
const version=trial&&'version-serpent-adult-'+trial.file.sha256.slice(0,12)+'-b'
export const isM11b=m=>!!trial&&m?.architecture==='serpent'&&m.stage==='adult'&&
  m.kind==='trial'&&m.revision===2&&m.file?.sha256===trial.file.sha256&&m.file.bytes===trial.file.bytes
export const serpentReview=m=>isM11b(m)?'#modell/'+alias+'?v='+version:null
export const serpentCamera=Object.freeze(calibrations.coil.camera)

// Fail closed even on a partially synced phone. Never substitute the original A.
export function serpentCard(ws,id,requested){
  if(id!==alias&&(!trial||requested!==version))return id
  if(!trial||requested!==version)return null
  const v=ws.get(version),a=v?.asset&&ws.get(v.asset)
  const file=v?.files?.find(f=>f.role==='model')
  if(v?.type!=='version'||v.id!==version||v.deleted||v.lab!=='assets'||v.arch!=='serpent'||v.age!=='adult'||
    v.letter!=='B'||v.kind==='turnaround'||v.productionKey||file?.ext!=='glb'||file.hash!==trial.file.sha256||file.bytes!==trial.file.bytes||
    a?.type!=='asset'||a.deleted||a.arch!=='serpent'||a.age!=='adult'||(id!==alias&&a.id!==id))return null
  return a.id
}
