import { attachJaw } from './jaw.mjs'
import { attachMuscle } from './muscle.mjs'

const range = (category, id, name, low, high, min = -1) => ({
  id,
  category,
  name,
  low,
  high,
  type: 'range',
  min,
  max: 1,
  neutral: 0,
  changesShape: true,
})
export const shapeFeatures = [
  range('body', 'chest', 'Bryst', 'Smalt', 'Bredt'),
  range('body', 'shoulders', 'Skuldre', 'Smalere', 'Bredere'),
  range('body', 'arch', 'Ryggbue', 'Flat', 'Kraftig'),
  range('body', 'collar', 'Nakke', 'Slank', 'Fyldig'),
  range('body', 'flex', 'Muskelspill', 'Rolig', 'Tydelig', 0),
  range('leg', 'thighs', 'Lår', 'Spinkle', 'Sterke'),
  range('leg', 'footSize', 'Fotlengde', 'Korte', 'Lange'),
  range('leg', 'footWidth', 'Potebredde', 'Smal', 'Bred'),
  range('head', 'headSize', 'Hodestørrelse', 'Lite', 'Stort'),
  range('head', 'muzzle', 'Snute', 'Kort', 'Lang'),
  range('head', 'neckHeight', 'Halslengde', 'Kort', 'Lang'),
  range('head', 'gaze', 'Blikk', 'Bakover', 'Fremover'),
  range('head', 'brow', 'Øyenbryn', 'Lave', 'Høye'),
  range('head', 'cheek', 'Kinn', 'Smale', 'Runde'),
  range('head', 'lids', 'Øyelokk', 'Åpne', 'Lukket', 0),
  range('head', 'jaw', 'Kjeve i hvile', 'Lukket', 'Åpen', 0),
  {
    category: 'head',
    type: 'toggle',
    id: 'express',
    name: 'Levende ansikt',
    neutral: true,
    changesShape: false,
  },
  range('wing', 'wingSpan', 'Vingespenn', 'Smalt', 'Bredt'),
  range('wing', 'wingDepth', 'Vingedybde', 'Grunn', 'Dyp'),
  range('wing', 'wingFold', 'Vingefold', 'Åpen', 'Samlet'),
  range('wing', 'armWidth', 'Vingearm', 'Slank', 'Kraftig'),
  range('tail', 'tailLength', 'Halelengde', 'Kort', 'Lang'),
  range('tail', 'tailLift', 'Haleføring', 'Lav', 'Høy'),
  range('tail', 'tailTurn', 'Halesving', 'Venstre', 'Høyre'),
  range('horn', 'hornLength', 'Hornlengde', 'Kort', 'Lang'),
  range('wing', 'hookSize', 'Håndpynt', 'Liten', 'Stor', 0),
  range('tail', 'finSize', 'Størrelse på halefinne', 'Liten', 'Stor'),
]
const effort = {
  idle: 0.25,
  walk: 0.95,
  takeoff: 1,
  flight: 1,
  glide: 0.34,
  hover: 1,
  landing: 0.92,
  bite: 0.7,
  curious: 0.36,
  startle: 0.87,
  flap: 0.94,
}
const cycles = {
  idle: [2, 2, 2],
  walk: [4, 4, 4],
  takeoff: [2, 1.75, 1],
  flight: [5, 4, 2],
  glide: [1, 1, 1],
  hover: [4, 3, 2],
  landing: [2, 1.75, 1],
  bite: [1, 1, 1],
  curious: [2, 2, 2],
  startle: [1, 1, 1],
  flap: [1, 1, 1],
}
const tau = Math.PI * 2
const smooth = (t) => t * t * (3 - 2 * t)
const clamp = (t) => Math.max(0, Math.min(1, t))
const ease = (a, b, x) => smooth(clamp((x - a) / (b - a)))
export function biteProfile(u) {
  return ease(0.064, 0.31, u) * ease(0.46, 0.347, u)
}

export function activeRows(actions) {
  const rows = []
  for (const [name, action] of actions) {
    if (!cycles[name] || !action.enabled || !action.isScheduled()) continue
    const weight = action.getEffectiveWeight()
    if (weight > 0) rows.push({ name, time: action.time, duration: action.getClip().duration, weight })
  }
  return rows
}

// Read the mix, including outgoing actions, rather than replaying a private
// clock. A cancelled attack closes continuously as its weight approaches zero.
function sample(index, rows) {
  let cos = 0,
    sin = 0,
    sum = 0,
    biteWeight = 0,
    bite = 0,
    curious = 0
  for (const { name, time, duration, weight } of rows) {
    const u = clamp(time / duration)
    sum += weight
    const oneShot = ['bite', 'takeoff', 'landing', 'startle'].includes(name)
    const power = effort[name] * weight * (oneShot ? Math.sin(Math.PI * u) ** 2 : 1)
    const phase = tau * u * cycles[name][index]
    cos += power * Math.cos(phase)
    sin += power * Math.sin(phase)
    if (name === 'bite') {
      biteWeight += weight
      bite += weight * biteProfile(u)
    }
    if (name === 'curious')
      curious +=
        ((weight * ((2 * Math.PI) / 180)) / [0.33, 0.57, 0.536][index]) *
        ease(0.26, 0.43, u) *
        ease(0.64, 0.43, u)
  }
  const n = Math.max(1, sum)
  const k = smooth(clamp(biteWeight / n))
  return {
    engaged: biteWeight > 1e-7,
    open: clamp((biteWeight > 0 ? (k * bite) / biteWeight : 0) + (curious / n) * (1 - k)),
    phase: Math.atan2(sin, cos) / tau,
    effort: Math.hypot(cos, sin) / n,
  }
}

function control(mesh) {
  const { skinWeight: weights, skinIndex: indices } = mesh.geometry.attributes
  const names = mesh.skeleton.bones.map((b) => b.name)
  return Array.from({ length: weights.count }, (_, i) => {
    let best = 0
    for (let c = 1; c < 4; c++) if (weights.getComponent(i, c) > weights.getComponent(i, best)) best = c
    const name = names[indices.getComponent(i, best)]
    if (name === 'jaw') return 'jaw'
    if (name === 'head') return 'headSize'
    if (name === 'neck2') return 'collar'
    if (name.startsWith('tail')) return 'tailLength'
    if (name.startsWith('shoulder')) return 'shoulders'
    if (/^(wing|leading|web|wrist)/.test(name)) return 'wingSpan'
    if (/^(hock|toes)/.test(name)) return 'footSize'
    if (/^(thigh|shin)/.test(name)) return 'thighs'
    return 'chest'
  })
}

// Keep the mixer-authored translations and rotations. Restore transforms
// before every update, including seeking, comparisons and portrait rendering.
function poseLayer(mesh, height) {
  const bones = mesh.skeleton.bones.map((b) => ({
    b,
    name: b.name.replaceAll('.', ''),
    p: b.position.clone(),
    q: b.quaternion.clone(),
    s: b.scale.clone(),
  }))
  let active = false
  function reset() {
    if (!active) return
    for (const { b, p, q, s } of bones) {
      b.position.copy(p)
      b.quaternion.copy(q)
      b.scale.copy(s)
    }
    active = false
  }
  function set(v) {
    reset()
    active = true
    for (const { b, p, q, s, name } of bones) {
      p.copy(b.position)
      q.copy(b.quaternion)
      s.copy(b.scale)
      if (name === 'head') {
        b.scale.multiplyScalar(1 + 0.074 * v.headSize)
        b.scale.x *= 1 + 0.082 * v.muzzle
        b.position.y += 0.022 * height * v.neckHeight
      } else if (name === 'tail1') {
        b.scale.x *= 1 + 0.14 * v.tailLength
        b.rotateZ(-0.074 * v.tailLift)
        b.rotateY(0.145 * v.tailTurn)
      } else if (name.startsWith('hock')) {
        b.scale.x *= 1 + 0.099 * v.footSize
        b.scale.z *= 1 + 0.1 * v.footWidth
      } else if (name.startsWith('wingarm')) {
        // Scale across the body, preserving vertical ground support.
        b.scale.z *= 1 + 0.105 * v.wingSpan
      } else if (name.startsWith('wingfore')) {
        b.scale.z *= 1 + 0.048 * v.armWidth
      } else if (name.startsWith('wingfinger')) {
        b.scale.x *= 1 + 0.077 * v.wingDepth
        b.rotateY((name.endsWith('R') ? 1 : -1) * 0.065 * v.wingFold)
      }
    }
  }
  return { set, reset }
}

export function motion(scene, age) {
  const index = ['Baby', 'Young', 'Adult'].indexOf(age)
  const mesh = scene.getObjectByName('Wyvern')
  const layer = poseLayer(mesh, [3.03347468, 4.24913692, 5.68066406][index])
  const muscles = attachMuscle(scene, age)
  let jaw
  try {
    jaw = attachJaw(scene, age)
  } catch (e) {
    muscles.dispose()
    throw e
  }
  const names = control(mesh)
  const mouth = scene.getObjectByName('WyvernBite')
  return {
    mouth,
    controlAt: (i) => names[i] ?? null,
    unpose: layer.reset,
    pose(v, rows) {
      const mix = sample(index, rows)
      layer.set(v)
      muscles.set(
        { chest: v.chest, shoulders: v.shoulders, neck: v.collar, back: v.arch, thighs: v.thighs },
        mix.phase,
        v.flex * mix.effort,
      )
      const open = Math.max(v.jaw * 0.62, mix.open)
      jaw.set(open > 1e-7 ? open : 0, mix.engaged || open > 1e-7)
      mesh.boundingBox = mesh.boundingSphere = null
    },
    dispose() {
      jaw.dispose()
      muscles.dispose()
      layer.reset()
    },
  }
}
