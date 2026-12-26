// Only local documents can invoke this function. There is no message listener,
// public model endpoint, token, URL parameter or storage key for model bytes.
import {model} from '../build/classic-model.mjs'

function encode(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result.slice(reader.result.indexOf(',')+1))
    reader.onerror=reader.onabort=()=>reject(Error('Kunne ikke lese modellen.'))
    reader.readAsDataURL(blob)
  })
}
async function openClassic(file,meta,tab,draft,remember){
  if(meta.file.sha256!==model.sha||meta.id+'@'+meta.version!==model.key)throw Error('Feil versjon av Classic.')
  const glb=await encode(file)
  globalThis.PACKED=[{id:meta.id,title:'Classic',eyes:model.eyes,walkSpeed:meta.walkSpeed,motions:meta.clips,glb}]
  if(tab==='animasjon')await import('../build/classic-motion.mjs')
  else if(tab==='kamp')await import('../build/classic-battle.mjs')
  else if(tab==='vekst')await import('../build/classic-growth.mjs')
  else{
    const creator=await import('../build/classic-parts.mjs')
    creator.inStudio(tab==='elementer'?'elements':tab==='effekter'?'flame':'parts',draft,remember)
  }
}
if(window.parent!==window&&parent.location.origin===location.origin)
  window.openClassic=openClassic
