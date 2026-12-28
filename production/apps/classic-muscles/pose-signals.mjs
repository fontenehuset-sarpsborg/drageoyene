// Pose-driven contraction cues for adult Classic with parts. These are
// artistic controls calibrated to the rig, not physical force estimates.
import { Quaternion } from 'three'

const degrees = 180 / Math.PI
const clamp = (x) => Math.max(0, Math.min(1, x))
function ramp(a, b, value) {
  const t = clamp((value - a) / (b - a))
  return t * t * (3 - 2 * t)
}

// Elbow, wrist and knee flexion in degrees. Local +Y runs along each bone.
// Taking the Y component after rotation ignores twist about the limb.
function bend(bone) {
  const q = bone.quaternion
  return Math.acos(1 - 2 * clamp(q.x * q.x + q.z * q.z)) * degrees
}

/**
 * Sample immediately after animation mixing and before optional wing stance.
 * No world matrix update is required. The result is reused across samples.
 * Order: chest, shoulder L/R, forearm L/R, thigh L/R. Each channel is 0..1.
 */
export function createSignals(mesh) {
  const { bones, boneInverses } = mesh.skeleton
  const find = (name) => {
    const bone = bones.find((b) => b.name.replace('.', '') === name)
    if (!bone) throw new Error(`Missing Classic joint: ${name}`)
    return bone
  }
  // Reconstruct the rest rotation even if binding in the middle of a clip.
  function excursion(name) {
    const b = find(name)
    const parent = boneInverses[bones.indexOf(b.parent)]
    const local = parent.clone().multiply(boneInverses[bones.indexOf(b)].clone().invert())
    const rest = new Quaternion().setFromRotationMatrix(local).normalize()
    return () => rest.angleTo(b.quaternion) * degrees
  }
  const root = find('root'),
    chest = find('chest')
  const neck = excursion('neck1'),
    jaw = excursion('jaw')
  const sides = ['L', 'R'].map((side) => ({
    upper: excursion(`upperarm${side}`),
    elbow: find(`forearm${side}`),
    wrist: find(`hand${side}`),
    hip: excursion(`thigh${side}`),
    knee: find(`shin${side}`),
    wing: excursion(`wingarm${side}`),
    spar: excursion(`wingfore${side}`),
  }))
  const output = new Float32Array(7)
  return function sample() {
    // The original takeoff and landing clips compress the animated root by
    // 0.139 while the feet stay planted. Joint angles alone miss this load.
    const crouch = ramp(0.005, 0.14, -root.position.y)
    const airborne = ramp(0.1, 1.05, root.position.y)
    const lunge = ramp(4, 21, neck())
    const open = ramp(5, 19, jaw())
    const breath = ramp(1, 1.013, chest.scale.x)
    let total = 0
    for (let i = 0; i < 2; i++) {
      const s = sides[i]
      const elbow = bend(s.elbow),
        wrist = bend(s.wrist),
        knee = bend(s.knee)
      // Ground flap is predominantly a shoulder swing. In flight the fore
      // spar closes from ~57 to ~22 degrees as the tip sweeps downward.
      const arm = s.wing(),
        spar = s.spar()
      const spread = ramp(6, 27, spar)
      const drive =
        (1 - spread) * 0.78 * ramp(14, 46, arm) +
        spread * (0.19 + 0.81 * ramp(57, 22, spar)) * ramp(20, 52, arm)
      const pull = ramp(53, 76, elbow)
      const reach = ramp(52, 43, elbow)
      const shoulder = ramp(2, 18, s.upper())
      const hind = ramp(2, 16, s.hip())
      const planted = 1 - 0.73 * airborne
      output[1 + i] = clamp(
        0.57 * drive +
          0.44 * crouch +
          0.26 * lunge +
          planted * (0.39 * shoulder + 0.28 * pull + 0.24 * reach + 0.17 * open),
      )
      output[3 + i] = clamp(
        0.62 * crouch +
          0.19 * lunge +
          planted * (0.48 * pull + 0.3 * reach + 0.26 * ramp(40, 24, wrist) + 0.24 * ramp(42, 48, wrist)),
      )
      output[5 + i] = clamp(
        0.86 * crouch +
          0.14 * lunge +
          planted * (0.45 * ramp(107, 123, knee) + 0.35 * ramp(104, 94, knee) + 0.27 * hind + 0.18 * open),
      )
      total += drive + 0.16 * planted * shoulder
    }
    output[0] = clamp(0.4 * total + 0.1 * breath + 0.21 * crouch + 0.53 * lunge + 0.23 * open)
    return output
  }
}
