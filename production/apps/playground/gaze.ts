import * as T from 'three'

// Saccades lead the head. Holds between cues avoid a constant drifting stare.
// Times are seconds in the authored clip. A missing track rests at neutral.
type Cue = [start: number, end: number, right: number, up: number, alert: number]
type Track = { seconds: number; blinks: number[]; cues: Cue[] }
const tracks = new Map<string, Track>([
  [
    'idle',
    {
      seconds: 6,
      blinks: [1.85, 4.94],
      cues: [
        [0.78, 0.89, -0.52, 0.18, 0],
        [1.39, 1.46, -0.39, -0.15, 0],
        [1.89, 1.98, 0, 0, 0],
        [3.58, 3.69, 0.68, 0.33, 0.23],
        [4.18, 4.27, 0.41, 0.16, 0.12],
        [4.96, 5.09, 0, 0, 0],
      ],
    },
  ],
  [
    'curious',
    {
      seconds: 3,
      blinks: [2.35],
      cues: [
        [0.1, 0.2, 1, 0.54, 0.6],
        [0.53, 0.87, 0.48, 0.27, 0.42],
        [1.18, 1.25, 0.6, 0.07, 0.38],
        [1.74, 1.84, 0.72, 0.63, 0.54],
        [2.36, 2.51, 0, 0, 0],
      ],
    },
  ],
  [
    'startle',
    {
      seconds: 1.5,
      blinks: [0.025],
      cues: [
        [0.07, 0.22, 0.21, 0.84, 1],
        [0.65, 0.76, 0, 0.23, 0.55],
        [0.99, 1.34, 0, 0, 0],
      ],
    },
  ],
  // Fractional cues for the short locomotion and attack cycles.
  [
    'walk',
    {
      seconds: 1,
      blinks: [],
      cues: [
        [0.1, 0.4, 0, -0.27, 0],
        [0.64, 0.92, 0, 0, 0],
      ],
    },
  ],
  [
    'flap',
    {
      seconds: 1,
      blinks: [],
      cues: [
        [0.1, 0.32, 0, 0.33, 0.15],
        [0.61, 0.91, 0, 0, 0],
      ],
    },
  ],
  [
    'bite',
    {
      seconds: 1,
      blinks: [],
      cues: [
        [0.03, 0.14, 0, -0.55, 0],
        [0.56, 0.82, 0, 0, 0],
      ],
    },
  ],
])

// Absolute pose, including blink timing, so scrubbing and replay agree.
// Reuse one vector per actor and return elapsed seconds from the latest blink.
export function sampleGaze(clip: string, phase: number, out: T.Vector3) {
  out.set(0, 0, 0)
  const track = tracks.get(clip)
  if (!track) return -1
  const t = phase * track.seconds
  for (const [start, end, x, y, z] of track.cues) {
    if (t <= start) break
    const k = T.MathUtils.smoothstep(t, start, end)
    out.x += (x - out.x) * k
    out.y += (y - out.y) * k
    out.z += (z - out.z) * k
  }
  let since = -1
  for (const at of track.blinks) if (t >= at) since = t - at
  return since
}

// The two iris patches are continuous inside the eye outline, with different
// orientations. Work in texels of the reference 2K atlas, independent of the
// actual texture resolution. The feather reaches zero before the UV seams.
// The original texture (iris, pupil and painted catchlight) is sampled once.
export const gazeMap = `
  #ifdef USE_MAP
    vec2 irisUV = vMapUv;
    if (abs(vLid.z) > eyeOrigin.z && dot(vLid.xy,vLid.xy) < 1.0) {
      bool right = vLid.z > 0.;
      vec2 center = right ? vec2(1726.,1126.) : vec2(1581.,1482.);
      vec2 along = right ? vec2(.80,.60) : vec2(.96,-.28);
      vec2 up = right ? vec2(.60,-.80) : vec2(.28,.96);
      vec2 delta = vMapUv * 2048. - center;
      vec2 p = vec2(dot(delta,along),dot(delta,up));
      vec2 edge = 1. - smoothstep(vec2(17.,16.),vec2(39.,33.),abs(p));
      float iris = edge.x * edge.y;
      float lid = 1. - smoothstep(.61,1.,length(p/vec2(46.,37.)));
      vec2 slide = right ? vec2(-5.,-1.1) : vec2(4.75,1.);
      vec2 lift = right ? vec2(.7,-3.1) : vec2(-1.1,2.8);
      irisUV -= (iris*(eyeLook.x*slide + eyeLook.y*lift) + lid*up*p.y*.12*eyeLook.z)/2048.;
    }
  #endif
  // Redirect only the color map. Retain Three's standard map and color conversion.
  #define vMapUv irisUV
  #include <map_fragment>
  #undef vMapUv
`
