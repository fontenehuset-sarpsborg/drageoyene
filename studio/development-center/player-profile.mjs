// node studio/development-center/player-profile.mjs path/to/file.glb
// Read-only. Review the result before adding it to player-profiles.json ("files").
// No source paths, account details or approvals belong in a public profile.
// Optional settings: camera {yaw,pitch,zoom,x,y}, rotateY in degrees, start,
// next {takeoff:"hover",landing:"idle"}, labels {clipName:"Norsk navn"}.
// Keep camera null for auto-fit. Supply measured eyelids separately if available.
import {createHash} from 'node:crypto'
import {readFileSync,statSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {analyse,openGLB,needs} from '../../docs/development-center/pipeline/gltf.mjs'

export function inspectPlayer(bytes) {
  const {json}=openGLB(bytes)
  if (needs(json).length)throw Error('Legg alle bilder og modelldata i samme GLB-fil.')
  const facts=analyse(bytes,'glb')
  if (!facts.meshes||facts.unreadable.length||facts.problems.length) {
    throw Error('Kontroller modellfilen i Asset Pipeline før du lager en profil.')
  }
  const names=new Set()
  const clips=facts.animations.map(({name,seconds,channels},i)=>{
    const original=json.animations[i].name
    if(!original||original!==name||names.has(name))throw Error('Gi hvert klipp et eget, kort navn.')
    names.add(name)
    return {name,seconds,channels}
  })
  return {
    file:{sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length},
    bones:facts.bones,triangles:facts.triangles,textures:facts.textures.length,
    bounds:facts.box,clips,start:clips.find(c=>c.name.toLowerCase()==='idle')?.name??clips[0]?.name??null,
    // Neither a painted iris nor a facing direction is reliable from bounds alone.
    camera:null,eyelids:null
  }
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const file=process.argv[2]
  try {
    if(process.argv.length!==3||!file?.toLowerCase().endsWith('.glb'))throw Error('Bruk node studio/development-center/player-profile.mjs modell.glb')
    const info=statSync(file)
    if(!info.isFile()||info.size>95000000)throw Error('Velg én GLB-fil på inntil 95 MB.')
    console.log(JSON.stringify(inspectPlayer(readFileSync(file)),null,2))
  } catch(e) {
    console.error(e.code?'Kunne ikke lese den angitte modellfilen.':e.message)
    process.exitCode=1
  }
}
