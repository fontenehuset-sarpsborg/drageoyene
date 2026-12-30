// Both hashes refer to published revision metadata. Neither is an owner decision.
import {revisions} from './deliveries.mjs'
import {calibrations,orientModel} from './player-profile.mjs'

const list=revisions.get('sprite/adult')||[]
const original=list.find(m=>m.revision===1)
const trial=list.find(m=>m.revision===2&&m.kind==='trial')
export const spriteB=m=>!!trial&&m?.architecture==='sprite'&&m.stage==='adult'&&m.file?.sha256===trial.file.sha256
export function spriteReview(m){
  if(!spriteB(m)||!original||m.kind!=='trial'||m.revision!==2)return null
  const a=original.file.sha256.slice(0,12),b=trial.file.sha256.slice(0,12)
  return '#modell/asset-sprite-adult-'+a+'?v=version-sprite-adult-'+b+'-b'
}

// A looks down +Z. Rig B faces +X. Only turn the opened scene for the family
// viewer, which uses the original camera directions, including in split view.
export function orientSprite(m,opened){
  if(spriteB(m))orientModel(m,opened)
}

// Leave room above the antennae at takeoff and show the flower behind the wing.
export const spriteCamera=Object.freeze(calibrations.flit.camera)

// A phone can have the public board before the new private version has synced.
// Never offer approval on the fallback version when the owner explicitly opened B.
export function missingSpriteB(id,requested,version){
  if(!requested||!trial||'#modell/'+id+'?v='+requested!==spriteReview(trial))return false
  const file=version?.files?.find(f=>f.role==='model')
  return version?.asset!==id||version.id!==requested||version.arch!=='sprite'||version.age!=='adult'||
    file?.hash!==trial.file.sha256||file.bytes!==trial.file.bytes
}
