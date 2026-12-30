// One backdrop for every dragon in Studio. The light sky is the start, as in
// Creator. Dark is a choice, for flames and glow, and is remembered on the device.
import {el} from '../ui.mjs'
import {cacheSettings as device} from '../studio.mjs'
const key='dragon-isles-scene',names={sky:'Himmel',dark:'Mørk'}
export function scene(){try{const x=device().getItem(key);return Object.hasOwn(names,x)?x:'sky'}catch{return 'sky'}}
export function sceneChoice(box){
  const start=scene()
  return el('select',{'aria-label':'Bakgrunn',onchange:e=>{
    box.settings({background:e.target.value})
    try{device().setItem(key,e.target.value)}catch{}
  }},Object.entries(names).map(([k,n])=>el('option',{value:k,selected:k===start},n)))
}
