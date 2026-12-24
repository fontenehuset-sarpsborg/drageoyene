import * as arena from '../../lab/arena/podium'
export const preparePodium=arena.preparePodium
// The three-step podium needs three dragons. Smaller teams get the table only.
export const podium:typeof arena.podium=(canvas,ids,...rest)=>{
  if(ids.length===3)return arena.podium(canvas,ids,...rest)
  canvas.hidden=true
  return ()=>{}
}
