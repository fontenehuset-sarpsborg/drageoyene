// Public playback settings. Never resolve by type, age, short hash or "latest".
// Missing profile is fine: use the GLB's own clips and the measured auto-fit.
import catalog from './player-profiles.json' with {type:'json'}

export const calibrations=catalog.calibrations
const profiles=new Map()
for (const row of catalog.files) {
  const {sha256}=row.file
  if (profiles.has(sha256)) throw Error('Duplikat i avspillerprofilene')
  profiles.set(sha256,{...calibrations[row.calibration],...row})
}
export const profileForHash=hash=>profiles.get(hash)
export function profileFor(model) {
  const profile=profileForHash(model?.file?.sha256)
  return profile?.file.bytes===model?.file?.bytes?profile:undefined
}
export function orientModel(model,opened) {
  const angle=profileFor(model)?.rotateY
  if(angle&&opened)opened.root.rotateY(angle*Math.PI/180)
}
export function playbackSettings(model,second) {
  const a=profileFor(model),b=profileFor(second)
  const pane=a?.rotateY?a:b?.rotateY?b:a
  return {
    camera:pane?.camera,rotated:!!pane?.rotateY,
    sides:a?.sides??b?.sides??['front','right','back'],
    start:a?.start??'idle',next:pane?.next??{},
    labels:{...b?.labels,...a?.labels},
    manualBlink:!!(a?.eyes||b?.eyes||a?.eyelids||b?.eyelids)
  }
}
