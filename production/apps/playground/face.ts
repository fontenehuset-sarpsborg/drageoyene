import * as T from 'three'
import { blinkClock, type Eyelids, eyelids } from './blink.ts'
import { attachEyes } from './expressive-eyes.ts'
import { attachSmile } from './smile.ts'

export type Face = Eyelids | { profile: string }

// Lift baked shadows in the ivory paint without brightening the mouth.
// Values here operate on linear RGB before the scene lights are applied.
export function finishPaint(material: T.MeshStandardMaterial) {
  const before = material.onBeforeCompile
  const key = material.customProgramCacheKey
  const previous = key.call(material)
  const roughness = material.roughness
  material.roughness = 0.78
  material.customProgramCacheKey = () => `${previous}:warm-paint-2`
  material.onBeforeCompile = function (shader, renderer) {
    before.call(this, shader, renderer)
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `
     #include <map_fragment>
     vec3 dye=diffuseColor.rgb;
     float ochre=smoothstep(.20,.39,dye.g/max(.04,dye.r))*smoothstep(.045,.18,dye.r);
     float crimson=(1.-ochre)*smoothstep(.045,.26,dye.r);
     vec3 cream=mix(dye,vec3(1.,.82,.58),.26*(1.-smoothstep(.18,1.,dye.r)));
     vec3 scarlet=dye*vec3(1.05,.99,.95)+vec3(.028,.004,.001);
     diffuseColor.rgb=mix(mix(dye,cream,ochre),scarlet,crimson);
    `,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `
      #include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.067,.053,.04);
    `,
      )
  }
  material.needsUpdate = true
  return () => {
    material.onBeforeCompile = before
    material.customProgramCacheKey = key
    material.roughness = roughness
    material.needsUpdate = true
  }
}

// Called once per actor, after the owning viewer has isolated its materials.
// Gather the original skin first. New lashes and teeth must never be visited as bodies.
export function attachFace(root: T.Object3D, shape: Face) {
  const clock = blinkClock()
  const skins: T.SkinnedMesh[] = []
  root.traverse((o) => {
    if (o instanceof T.SkinnedMesh) skins.push(o)
  })
  if ('profile' in shape) {
    const mesh = skins[0]
    if (
      shape.profile !== 'ember-v2' ||
      skins.length !== 1 ||
      !mesh ||
      !(mesh.material instanceof T.MeshStandardMaterial) ||
      !mesh.skeleton.getBoneByName('head')
    )
      throw new Error('Face profile does not match this skin')
    const eyes = attachEyes(mesh, clock.amount)
    const smile = attachSmile(mesh)
    const restore = finishPaint(mesh.material)
    return {
      ...clock,
      get active() {
        return clock.active
      },
      update(dt: number) {
        clock.update(dt)
        eyes.update(dt)
      },
      dispose() {
        restore()
        smile.dispose()
        eyes.dispose()
      },
    }
  }
  for (const mesh of skins) {
    for (const material of [mesh.material].flat()) {
      if (material instanceof T.MeshStandardMaterial) eyelids(material, shape, clock.amount)
    }
  }
  return {
    get active() {
      return clock.active
    },
    trigger: clock.trigger,
    update: clock.update,
    dispose() {},
  }
}
