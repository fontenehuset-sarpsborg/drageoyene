import {revisions} from './deliveries.mjs'

// Archived Pipeline facts at 480e77d6, checked against private file bytes.
// Never include this family in the active catalogue or measurement queue.
const coilback={
  adult:['67debf0f5bb97f4c32e65f60a958a59110d3cc2cc5617f156f5b88046eaeaa09',1592196],
  baby:['08e3efe4293336b83f3a90d5cb7c0c0187bf96ba6aa13b8cb63275e9f531610c',959868],
  young:['ece63a7db42e04badd41c3f2803bd3c9e3cf35cab8a84d4879a74180f0fe6eba',1247944]
}
export function archived(arch,age,collection){
  if(arch!=='serpent'||!Object.hasOwn(coilback,age))return
  if(['1','sjokrone'].includes(collection))return revisions.get('serpent/'+age)?.find(r=>r.kind==='history'&&r.version===1)
  if(collection!=='coilback')return
  const [sha256,bytes]=coilback[age]
  return {architecture:arch,stage:age,id:'serpent-'+age+'-coilback',version:1,file:{sha256,bytes},label:'Coilback 1.0',kind:'history',clips:11}
}
