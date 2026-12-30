// Dragon Isles · adapted from Claude’s Drake Adult motion 4 eye calibration.
import {calibrations} from './player-profile.mjs'
// Blink and gaze for the Drake, laid on by the viewer as the project does for Classic. No extra faces, joints or draw calls.
// The painted eye is flat and has one island in the picture, shared by both sides. All lengths below are in the eye's own frame.
const LID = 0xe8741c

const HEAD = `
  varying vec3 vEye; varying float vSide;
  const float EK = 0.9640289990108044;
`
const VERTEX = `
  { vec3 q = vec3(position.x, abs(position.z), position.y);
    q = (q - vec3(-0.167390, 0., -0.006183)) / EK;
    q = vec3(2.1, 0., 2.9) + (q - vec3(2.24, 0., 2.88)) / 1.13 - vec3(2.304990, 0.359052, 3.236292); // the head was enlarged after the eye was measured
    vEye = vec3(dot(q, vec3(-0.762089, 0.647473, 0.)), dot(q, vec3(-0.078770, -0.092714, 0.992572)), dot(q, vec3(0.642663, 0.756428, 0.121658)));
    vSide = position.z < 0. ? 1. : -1.; }
`
const LIB = `
  uniform float uBlink; uniform vec2 uLook; uniform vec3 uLid;
  float eyeTop(float k){ return .1597+k*(.0796+k*(-.132+k*(.0114+k*(.1291+k*(-.0316-k*.1478))))); }
  float eyeLow(float k){ return -.1386+k*(.0832+k*(.0801+k*(-.0575+k*(-.1473+k*(.0247+k*.1645))))); }
  float eyeRoom(vec2 p){ float k = (p.x - .00406) / .20688, c = clamp(k, -1., 1.); return min(min(eyeTop(c) - p.y, p.y - eyeLow(c)), (1. - abs(k)) * .2); }
`
const MAP = `
#ifdef USE_MAP // the grey model has no picture, and then no eyes to move
  vec2 eyeUV = vMapUv; float gone = 0.;
  float eK = (vEye.x - .00406) / .20688, eT = eyeTop(clamp(eK, -1., 1.)), eL = eyeLow(clamp(eK, -1., 1.));
  bool onEye = vEye.z > -.03 && vEye.z < .034 && abs(vEye.x) < .27 && abs(vEye.y) < .27;
  if (onEye) { // the iris slides under the lids, whose painted edge stays
    vec2 go = vec2(vSide * uLook.x, uLook.y) * smoothstep(.0, .012, eyeRoom(vEye.xy));
    gone = (1. - smoothstep(.012, .024, eyeRoom(vEye.xy - go))) * smoothstep(0., .004, length(go));
    eyeUV -= go.x * vec2(-.2755, .1396) + go.y * vec2(-.0557, -.3193);
  }
  #define vMapUv eyeUV
  #include <map_fragment>
  #undef vMapUv
  // where the slide would fetch the painted edge, plain white of the eye instead
  if (gone > 0.) diffuseColor.rgb = mix(diffuseColor.rgb, texture2D(map, vMapUv - (vEye.x - .12) * vec2(-.2755, .1396) - (vEye.y - .02) * vec2(-.0557, -.3193)).rgb * mix(.80, 1., smoothstep(.0, .05, eT - vEye.y)), gone);
  if (onEye && uBlink > 0.) {
    float edge = abs(eK) < 1. ? 0. : (abs(eK) - 1.) * .2;
    float out_ = max(max(vEye.y - eT, eL - vEye.y), edge); // below zero inside the eye
    float meet = mix(eL, eT, .24), top = mix(eT, meet, uBlink), low = mix(eL, meet, uBlink);
    float lid = max(smoothstep(-.004, .004, vEye.y - top), smoothstep(-.004, .004, low - vEye.y));
    float area = 1. - smoothstep(.016, .034, out_);
    float high = clamp((vEye.y - meet) / max(eT - meet, .02), 0., 1.2);
    vec3 skin = uLid * mix(1.08, .74, high * high) * (vEye.y < meet ? .84 : 1.);
    vec3 c = mix(diffuseColor.rgb, skin, lid * smoothstep(0., .12, uBlink));
    float lash = 1. - smoothstep(.007, .015, abs(vEye.y - top));
    c = mix(c, vec3(.033, .005, .004), lash * step(abs(eK), 1.05) * smoothstep(0., .1, uBlink));
    diffuseColor.rgb = mix(diffuseColor.rgb, c, area);
  }
#endif
`

export function eyes(T, material) {
  const before = material.onBeforeCompile, key = material.customProgramCacheKey
  const program = key.call(material) + ':drake-eyes-1'
  const u = {
    uBlink: { value: 0 },
    uLook: { value: new T.Vector2() },
    uLid: { value: new T.Color(LID) },
  }
  material.onBeforeCompile = function (s, renderer) {
    before.call(this, s, renderer)
    Object.assign(s.uniforms, u)
    s.vertexShader =
      HEAD + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + VERTEX)
    s.fragmentShader = HEAD + LIB + s.fragmentShader.replace('#include <map_fragment>', MAP)
  }
  material.customProgramCacheKey = () => program
  material.needsUpdate = true
  return {
    blink: (v) => {
      u.uBlink.value = v
    },
    look: (left, up) => u.uLook.value.set(left * 0.062, up * 0.034),
    dispose() {
      material.onBeforeCompile = before
      material.customProgramCacheKey = key
      material.needsUpdate = true
    },
  }
}

const smooth = (t, a, b) => {
  const k = Math.min(Math.max((t - a) / (b - a), 0), 1)
  return k * k * (3 - 2 * k)
}
// the project's own timing: shut fast, rest two pictures, open softly
export const closure = (t) => (t < 0 ? 0 : smooth(t, 0, 0.085) * (1 - smooth(t, 0.135, 0.28)))

// Seconds in the clip. blinks, and where the eyes go: [start, end, left, up]. The eyes lead, the head follows.
const TRACKS = calibrations.amber.gaze
// Same answer for the same moment, also when scrubbed backwards.
export function gaze(clip, t) {
  const k = Object.hasOwn(TRACKS,clip) && TRACKS[clip]
  let x = 0,
    y = 0,
    b = 0
  if (!k) return [0, 0, 0]
  for (const [a, e, l, u] of k.cues) {
    if (t < a) break
    const s = smooth(t, a, e)
    x += (l - x) * s
    y += (u - y) * s
  }
  for (const a of k.blinks) b = Math.max(b, closure(t - a))
  return [x, y, b]
}
