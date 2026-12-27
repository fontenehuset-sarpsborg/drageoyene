import * as T from 'three'

// Measurements in model space, before bones move the head. Only the calibrated
// file receives this shader. Each eye crosses texture seams in different places.
export type Eyelids = {
  center: number[]
  radii: number[]
  slope: number
  side: number
  color: string
  gaze?: boolean
  browMotion?: boolean
  // Optional portrait focus (x, y, scale) and local eye basis (x, z, pupil u, v).
  portrait?: number[]
  socket?: number[]
}

const uniform = <V>(value: V): T.IUniform<V> => ({ value })

export function closure(t: number) {
  // Close quickly, pause for a couple of frames, release more gently.
  return T.MathUtils.smoothstep(t, 0, 0.085) * (1 - T.MathUtils.smoothstep(t, 0.135, 0.26))
}

// The standalone playground and the portal use the same timing and uniform.
export function blinkClock(expressive = false, browMotion = false) {
  const amount = uniform(0)
  const look = expressive ? uniform(new T.Vector3()) : undefined
  const rest = expressive ? Number.NEGATIVE_INFINITY : -2.6
  let timer = rest
  let automatic = 0
  return {
    amount,
    look,
    pose(clip: string, phase: number) {
      if (!look) return
      automatic = closure(sampleGaze(clip, phase, look.value))
      // Sculpted brows already open the eye. Applying the painted stretch
      // as well would pull the pupil out of shape on a surprised face.
      if (browMotion) look.value.z = 0
      amount.value = Math.max(closure(timer), automatic)
    },
    get active() {
      return timer >= 0
    },
    trigger() {
      timer = 0
    },
    update(dt: number) {
      timer += dt
      if (timer > 0.26) timer = expressive ? rest : timer - 4.37
      amount.value = Math.max(closure(timer), automatic)
    },
  }
}

export function eyelids(
  material: T.MeshStandardMaterial,
  shape: Eyelids,
  amount: T.IUniform<number>,
  look?: T.IUniform<T.Vector3>,
) {
  const before = material.onBeforeCompile
  const key = material.customProgramCacheKey
  const socket = shape.socket
  if (socket) material.customProgramCacheKey = () => (look ? 'socket-iris-v1' : 'socket-lids-v1')
  else if (look) material.customProgramCacheKey = () => 'painted-iris-v1'
  material.onBeforeCompile = (shader) => {
    shader.uniforms.blinkAmount = amount
    if (look) shader.uniforms.eyeLook = look
    shader.uniforms.lidColor = uniform(new T.Color(shape.color))
    const c = Math.cos(shape.slope),
      s = Math.sin(shape.slope)
    shader.uniforms.eyeAxis = uniform(new T.Vector2(c, s))
    shader.uniforms.eyeOrigin = uniform(new T.Vector3(shape.center[0], shape.center[1], shape.side))
    shader.uniforms.eyeRadii = uniform(new T.Vector2(shape.radii[0], shape.radii[1]))
    if (socket) shader.uniforms.socket = uniform(new T.Vector4().fromArray(socket))
    shader.vertexShader =
      `
       ${socket ? socketVars : ''}
       ${socket && look ? 'uniform vec3 eyeLook;' : ''}
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     ` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
       #include <begin_vertex>
       ${socket ? socketVertex : paintedVertex}
       ${socket && look ? moveIris : ''}
     `,
      )
    shader.fragmentShader =
      `
       ${socket ? socketVars : ''}
       ${look && !socket ? 'uniform vec3 eyeLook;' : ''}
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     ` +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
       ${look && !socket ? gazeMap : '#include <map_fragment>'}
       ${socket ? socketLids : paintedLids}
     `,
      )
  }
  material.needsUpdate = true
  return () => {
    material.onBeforeCompile = before
    material.customProgramCacheKey = key
    material.needsUpdate = true
  }
}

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
  // Airborne loops share neutral endpoints. Blink on effort and impact,
  // not on every beat of a repeating hover.
  [
    'takeoff',
    {
      seconds: 1.6,
      blinks: [0.18],
      cues: [
        [0.02, 0.13, 0, 0.49, 0],
        [0.48, 0.58, 0.1, 0.67, 0],
        [1.06, 1.38, 0, 0, 0],
      ],
    },
  ],
  [
    'hover',
    {
      seconds: 1.6,
      blinks: [],
      cues: [
        [0.08, 0.21, 0.26, 0.13, 0],
        [0.74, 0.89, -0.2, -0.16, 0],
        [1.26, 1.49, 0, 0, 0],
      ],
    },
  ],
  [
    'flight',
    {
      seconds: 2.4,
      blinks: [],
      cues: [
        [0.04, 0.24, 0, 0.24, 0],
        [1.22, 1.38, 0, 0.1, 0],
        [2, 2.28, 0, 0, 0],
      ],
    },
  ],
  [
    'glide',
    {
      seconds: 2.4,
      blinks: [],
      cues: [
        [0.2, 0.38, 0.27, -0.32, 0],
        [1.48, 1.68, 0.15, -0.09, 0],
        [1.98, 2.25, 0, 0, 0],
      ],
    },
  ],
  [
    'landing',
    {
      seconds: 1.6,
      blinks: [0.899],
      cues: [
        [0.055, 0.2, 0, -0.56, 0],
        [0.82, 0.92, 0, -0.27, 0],
        [1.04, 1.34, 0, 0, 0],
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
function sampleGaze(clip: string, phase: number, out: T.Vector3) {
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
const gazeMap = `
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

const paintedVertex = `
  vec2 offset = position.xy - eyeOrigin.xy;
  vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
`

const paintedLids = `
  if (blinkAmount > 0.0 && abs(vLid.z) > eyeOrigin.z && dot(vLid.xy,vLid.xy) < 1.0) {
     float x = vLid.x, y = vLid.y;
     float mask = 1.0 - smoothstep(0.72,1.0,length(vLid.xy));
     float arc = -0.24 + 0.35*x*x;
     float span = sqrt(1.0-x*x);
     float top = mix(span,arc,blinkAmount);
     float lower = mix(-span,arc,blinkAmount);
     float cover = smoothstep(-.055,.055,max(y-top,lower-y));
     float crease = 1.0 - smoothstep(.01,.115,abs(y-top)+.11*x*x);
     vec3 lid = lidColor * (0.88 + 0.18*y + .18*x);
     vec3 surface = mix(diffuseColor.rgb,lid,cover);
     surface = mix(surface,vec3(.045,.008,.007),crease);
     diffuseColor.rgb = mix(diffuseColor.rgb,surface,mask*smoothstep(0.0,.17,blinkAmount));
  }
`

// Use the socket's tangent in the XZ plane. On these younger heads, both eyes
// face forwards. An XY mask alone misses the pupil or paints the muzzle.
const socketVars = `
  uniform vec4 socket;
  varying float vDepth;
`
const socketVertex = `
  vec3 offset = vec3(position.xy,abs(position.z)) - eyeOrigin;
  float along = dot(offset.xz,socket.xy);
  vLid = vec3(along / eyeRadii.x, (offset.y - along * eyeAxis.y) / eyeRadii.y, position.z);
  vDepth = dot(offset.xz,vec2(-socket.y,socket.x)) / eyeRadii.x;
`

// A pupil crosses multiple UV islands here. Displace the same bind-space
// points on both sides of each seam, without touching the texture coordinates.
const moveIris = `
  if (abs(vDepth) < .38 && dot(vLid.xy,vLid.xy) < 1.) {
    float iris = 1. - smoothstep(.33,.91,length(vLid.xy - socket.zw));
    float edge = 1. - smoothstep(.57,.93,length(vLid.xy));
    float side = sign(position.z);
    vec2 slide = vec2(-side * eyeLook.x * .084,eyeLook.y * .076) * eyeRadii * iris * edge;
    transformed += vec3(socket.x * slide.x, slide.y, side*socket.y*slide.x);
  }
`
const socketLids = `
  if (blinkAmount > 0.0 && abs(vDepth) < .65 && dot(vLid.xy,vLid.xy) < 1.7) {
    float x = vLid.x, y = vLid.y;
    float mask = (1. - smoothstep(.93,1.10,sqrt(length(vLid.xy*vLid.xy)))) * (1. - smoothstep(.25,.42,abs(vDepth)));
    // Keep the golden brow exposed while covering the painted catchlight.
    float gold = smoothstep(.19,.4,diffuseColor.g) * (1. - smoothstep(.04,.13,diffuseColor.b));
    mask *= 1. - gold*smoothstep(.60,.72,y);
    float arc = -.16 + .34*x*x;
    float span = sqrt(max(0.,1.-x*x));
    float top = mix(span,arc,blinkAmount);
    float lower = mix(-span,arc,blinkAmount);
    float cover = smoothstep(-.04,.04,max(y-top,lower-y));
    float crease = 1. - smoothstep(.027,.108,abs(y-top)+.086*x*x);
    vec3 lid = lidColor * (.94 + .10*y + .11*x);
    vec3 surface = mix(diffuseColor.rgb,lid,cover);
    surface = mix(surface,vec3(.038,.006,.006),crease);
    diffuseColor.rgb = mix(diffuseColor.rgb,surface,mask*smoothstep(0.,.17,blinkAmount));
  }
`
