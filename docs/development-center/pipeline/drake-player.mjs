// Existing tools import this entry. All playback now uses the common timeline.
import {profileForHash} from './player-profile.mjs'
import {rigPlayer} from './rig-player.mjs'
export function drakePlayer(T,root,clips,hash) {
  return profileForHash(hash)?.calibration==='amber'?rigPlayer(T,root,clips,hash):null
}
