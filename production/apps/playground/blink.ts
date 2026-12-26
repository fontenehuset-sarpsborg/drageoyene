import * as T from 'three'
import { gazeMap, sampleGaze } from './gaze.ts'

// Measurements in model space, before bones move the head. Only the calibrated
// file receives this shader. Each eye crosses texture seams in different places.
export type Eyelids = {
  center: number[]
  radii: number[]
  slope: number
  side: number
  color: string
  gaze?: boolean
}

const uniform = <V>(value: V): T.IUniform<V> => ({ value })

export function closure(t: number) {
  // Close quickly, pause for a couple of frames, release more gently.
  return T.MathUtils.smoothstep(t, 0, 0.085) * (1 - T.MathUtils.smoothstep(t, 0.135, 0.26))
}

// The standalone playground and the portal use the same timing and uniform.
export function blinkClock(expressive = false) {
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
  if (look) material.customProgramCacheKey = () => 'painted-iris-v1'
  material.onBeforeCompile = (shader) => {
    shader.uniforms.blinkAmount = amount
    if (look) shader.uniforms.eyeLook = look
    shader.uniforms.lidColor = uniform(new T.Color(shape.color))
    const c = Math.cos(shape.slope),
      s = Math.sin(shape.slope)
    shader.uniforms.eyeAxis = uniform(new T.Vector2(c, s))
    shader.uniforms.eyeOrigin = uniform(new T.Vector3(shape.center[0], shape.center[1], shape.side))
    shader.uniforms.eyeRadii = uniform(new T.Vector2(shape.radii[0], shape.radii[1]))
    shader.vertexShader =
      `
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     ` +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `
       #include <begin_vertex>
       vec2 offset = position.xy - eyeOrigin.xy;
       vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
     `,
      )
    shader.fragmentShader =
      `
       ${look ? 'uniform vec3 eyeLook;' : ''}
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     ` +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
       ${look ? gazeMap : '#include <map_fragment>'}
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
