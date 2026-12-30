// Compatibility adapter for the original Sprite review tools.
import {SPRITE_EYE_HASH} from './sprite-eyes.mjs'
import {rigPlayer} from './rig-player.mjs'
export const spriteHash=SPRITE_EYE_HASH
export function spritePlayer(T,root,clips,hash,options={}) {
  return hash===spriteHash?rigPlayer(T,root,clips,hash,options):null
}
