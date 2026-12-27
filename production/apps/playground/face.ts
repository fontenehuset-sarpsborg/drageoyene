import * as T from 'three'
import { blinkClock, type Eyelids, eyelids } from './blink.ts'
import { attachEyes } from './expressive-eyes.ts'
import { attachSmile } from './smile.ts'

export type Face = Eyelids | { profile: string }

// Bind-space target and camera scale. Follow the head bone even in a paused pose.
export function portraitFrame(shape?: Face) {
  if (shape && 'center' in shape) {
    const at = shape.portrait
    const [x = NaN, y = NaN, scale = NaN] = at ?? []
    if (at?.length === 3 && [x, y, scale].every(Number.isFinite) && scale > 0) {
      return { x, y, scale }
    }
    return { x: 2.2, y: (shape.center[1] ?? 3.225) - 0.105, scale: 1 }
  }
  return { x: 2.2, y: 3.12, scale: 1 }
}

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

// Install after attachSmile so the paint shares its undeformed position.
// The texture and socket overlays stay untouched. All colors are linear RGB.
function finishGlaze(material: T.MeshStandardMaterial) {
  const before = material.onBeforeCompile
  const key = material.customProgramCacheKey
  const previous = key.call(material)
  const roughness = material.roughness
  material.roughness = 0.94
  material.customProgramCacheKey = () => `${previous}:warm-paint-21`
  material.onBeforeCompile = function (shader, renderer) {
    before.call(this, shader, renderer)
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      vec3 dye=diffuseColor.rgb;
      vec3 p=vec3(vSmile.xy,abs(vSmile.z));
      // Paint over a few stray gold texels where the wings join the neck.
      vec3 offset=(p-vec3(1.40,2.298,.558))*vec3(2.6,4.15,4.5);
      offset.yz+=offset.x*vec2(.58,-.86);
      dye=mix(dye,vec3(.409,.027,.024)+vec3(.108,.010,-.007)*offset.x,1.-smoothstep(.91,1.92,dot(offset,offset)));
      // Lift the jaw's baked shadow. Keep the dark lip, dorsal red and gold.
      float tone=dye.g/max(.03,dye.r);
      float cheek=smoothstep(1.73,2.08,p.x)*smoothstep(2.39,2.68,p.y)*(1.-smoothstep(3.,3.13,p.y));
      float ivory=smoothstep(.18,.34,tone)*smoothstep(.08,.24,dye.r);
      float scarlet=(1.-smoothstep(.066,.14,tone))*smoothstep(.114,.287,dye.r)*(1.-smoothstep(.54,1.15,dye.b/max(.005,dye.g)));
      vec3 cream=mix(dye,vec3(1.,.73,.399),.40*(1.-smoothstep(.21,1.,dye.r)));
      cream=mix(cream,vec3(1.,.694,.394),.82*cheek);
      vec3 red=mix(dye,vec3(.554,.034,.017),.49-.23*smoothstep(2.2,3.,p.y));
      diffuseColor.rgb=mix(mix(dye,cream,ivory),red,scarlet);
    `,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `
      #include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.096,.048,.024);
    `,
      )
      .replace(
        '#include <opaque_fragment>',
        `
      // Warm rim from the upper left and a softer reflection below.
      float edgeLight=1.-smoothstep(.06,.46,abs(normal.z));
      float warmEdge=smoothstep(-.33,.9,normal.y-.51*normal.x);
      outgoingLight+=edgeLight*warmEdge*vec3(.478,.166,.042)*smoothstep(.04,.24,dye.r);
      outgoingLight+=diffuseColor.rgb*vec3(.178,.091,.012)*(1.-smoothstep(-.8,.1,normal.y));
      #include <opaque_fragment>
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
  const clock = blinkClock('gaze' in shape && shape.gaze, 'browMotion' in shape && shape.browMotion)
  const skins: T.SkinnedMesh[] = []
  root.traverse((o) => {
    if (o instanceof T.SkinnedMesh) skins.push(o)
  })
  if ('profile' in shape) {
    const mesh = skins[0]
    if (
      (shape.profile !== 'ember-v2' && shape.profile !== 'ember-v21') ||
      skins.length !== 1 ||
      !mesh ||
      !(mesh.material instanceof T.MeshStandardMaterial) ||
      !mesh.skeleton.getBoneByName('head')
    )
      throw new Error('Face profile does not match this skin')
    const eyes = attachEyes(mesh, clock.amount)
    const smile = attachSmile(mesh)
    const restore = shape.profile === 'ember-v21' ? finishGlaze(mesh.material) : finishPaint(mesh.material)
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
  const restores = new Set<() => void>()
  for (const mesh of skins) {
    for (const material of [mesh.material].flat()) {
      if (material instanceof T.MeshStandardMaterial)
        restores.add(eyelids(material, shape, clock.amount, clock.look))
    }
  }
  return {
    get active() {
      return clock.active
    },
    trigger: clock.trigger,
    pose: clock.pose,
    update: clock.update,
    dispose() {
      for (const restore of restores) restore()
      restores.clear()
    },
  }
}
