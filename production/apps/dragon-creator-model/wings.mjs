import { Quaternion, Vector3 } from 'three'

// Tune the resting aperture of the original Classic wings. Only the existing
// arm, forearm and three rays move. This does not replace the wing or add
// a membrane rig. The caller identifies the exact asset before binding it.
const adult = { open: 19, tuck: 9, spread: 3, armLimit: 0.69, foreLimit: 0.36 }
const young = { open: 12, tuck: 9, spread: 2, armLimit: 0.43, foreLimit: 0.23 }
const profiles = new Map([
  [8050, adult],
  [14007, adult],
  [12793, young],
])
const disabled = Object.freeze({ supported: false, reset() {}, apply() {} })
const rad = Math.PI / 180

/** Call reset() before the mixer and apply(-1..+1) after it, before world
 * matrices, attachment points and effects. -1 opens, 0 restores, +1 tucks.
 * Baby is excluded: folding introduced additional intersections in testing.
 */
export function createWings(mesh) {
  const profile = profiles.get(mesh.geometry.attributes.position.count)
  if (!profile) return disabled
  const { bones, boneInverses } = mesh.skeleton
  const hinges = []
  for (const side of ['L', 'R']) {
    const mirror = side === 'L' ? -1 : 1
    for (const name of ['wingarm', 'wingfore', 'wingfinger1', 'wingfinger2', 'wingfinger3']) {
      const index = bones.findIndex((b) => b.name.replace('.', '') === name + side)
      const bone = bones[index]
      const parent = bones.indexOf(bone?.parent)
      if (parent < 0) return disabled
      // Convert hinge axes from the +X-forward, +Y-up rest model to the
      // parent's bind frame. They follow the chest, not the camera.
      const inv = boneInverses[parent]
      const bind = inv.clone().multiply(boneInverses[index].clone().invert())
      const arm = name === 'wingarm',
        fore = name === 'wingfore'
      const axis = new Vector3(arm || fore ? 0.28 : 0, 1, 0).transformDirection(inv)
      const tuckAxis = new Vector3(1, 0.47, 0).transformDirection(inv)
      const weight = arm ? 0.66 : fore ? 0.34 : Number(name.slice(-1)) / 3
      const radians = mirror * weight * rad
      hinges.push({
        bone,
        axis,
        tuckAxis,
        base: new Quaternion(),
        rest: new Quaternion().setFromRotationMatrix(bind).normalize(),
        open: radians * (arm || fore ? profile.open : profile.spread),
        tuck: radians * (arm || fore ? profile.tuck : 1),
      })
    }
  }
  const tmp = new Quaternion()
  let active = false

  function reset() {
    if (!active) return
    for (let i = 0; i < hinges.length; i++) {
      const h = hinges[i]
      h.bone.quaternion.copy(h.base)
    }
    active = false
  }

  function apply(fold) {
    reset()
    if (!Number.isFinite(fold) || !fold) return
    // Preserve the authored stroke at large excursions. Both sides share
    // the same continuous taper, including during takeoff and landing.
    let used = 0
    for (let i = 0; i < hinges.length; i += 5) {
      const arm = hinges[i],
        fore = hinges[i + 1]
      used = Math.max(
        used,
        arm.bone.quaternion.angleTo(arm.rest) / profile.armLimit,
        fore.bone.quaternion.angleTo(fore.rest) / profile.foreLimit,
      )
    }
    const u = Math.max(0, Math.min(1, (used - 0.35) / 0.65))
    const amount = Math.max(-1, Math.min(1, fold)) * (1 - u * u * (3 - 2 * u))
    if (!amount) return
    for (let i = 0; i < hinges.length; i++) {
      const h = hinges[i]
      h.base.copy(h.bone.quaternion)
      tmp.setFromAxisAngle(fold < 0 ? h.axis : h.tuckAxis, -amount * (fold < 0 ? h.open : h.tuck))
      h.bone.quaternion.premultiply(tmp)
    }
    active = true
  }
  return { supported: true, apply, reset }
}
