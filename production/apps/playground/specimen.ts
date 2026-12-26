import * as T from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { blinkClock, eyelids } from './blink.ts'
import { fallContact } from './collapse.ts'
import type { Dragon } from './herd.ts'
import { livingFrame, type Preview, transition } from './living.ts'
import { createOrnaments } from './ornaments.ts'
import { createSampler } from './pose.ts'
import { createReaction } from './reaction.ts'
import type { Recipe } from './recipe.ts'
import { createStrike } from './strike.ts'
import { createTip, reshapeTail } from './tail.ts'

// Temporary colour studies on the existing painted scales. The eyes and
// belly retain their texture. Tail bounce light is local to this material.
function coat(mat: T.MeshStandardMaterial) {
  const ink = { value: new T.Color() }
  const flame = { value: new T.Vector3() }
  const warmth = { value: 0 }
  const painted = mat.onBeforeCompile
  const key = mat.customProgramCacheKey()
  mat.customProgramCacheKey = () => `${key}-species`
  mat.onBeforeCompile = (shader, renderer) => {
    painted.call(mat, shader, renderer)
    Object.assign(shader.uniforms, { ink, flame, warmth })
    shader.vertexShader =
      'attribute float wingMask; varying float fin; varying vec3 spot;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nfin=wingMask; spot=(modelMatrix*vec4(transformed,1.)).xyz;',
      )
    shader.fragmentShader =
      'varying float fin; varying vec3 spot; uniform vec3 ink, flame; uniform float warmth;\n' +
      shader.fragmentShader
        .replace(
          '#include <color_fragment>',
          `
        #include <color_fragment>
        vec3 c=diffuseColor.rgb;
        float red=smoothstep(-.12,.32,(c.r-c.g*2.32)/max(c.r,.05));
        float crest=smoothstep(.55,.92,vLid.y)*smoothstep(.0,.22,c.r-c.g*1.21);
        float eyes=step(eyeOrigin.z,abs(vLid.z))*(1.-smoothstep(.48,.74,length(vLid.xy)));
        red=max(red,crest)*(1.-eyes*(1.-smoothstep(.08,.84,blinkAmount)));
        if(ink.b>0.){
          vec3 scales=c.r*ink+vec3(c.b*.5,c.g*.78,c.g*.66);
          vec3 sail=vec3(.065,.87,.54)*c.g+ink*(c.r+.18*c.g);
          diffuseColor.rgb=mix(mix(c,scales,red),sail,smoothstep(.17,.86,fin));
        }
      `,
        )
        .replace(
          '#include <opaque_fragment>',
          `
        float edge=1.-smoothstep(.055,.36,abs(dot(normalize(vViewPosition),normal)));
        outgoingLight*=1.-edge*.32;
        outgoingLight+=vec3(1.,.29,.037)*warmth*(1.-smoothstep(.14,1.25,length(spot-flame)));
        #include <opaque_fragment>
      `,
        )
  }
  return { ink, flame, warmth }
}
export function createSpecimen(dragon: Dragon) {
  const root = clone(dragon.scene)
  const parent = new T.Group()
  parent.add(root)
  root.updateMatrixWorld(true)
  const body = root.getObjectByName('body')
  const head = root.getObjectByName('head')
  if (!(body instanceof T.SkinnedMesh) || !head) throw Error('Missing body or head')
  const skeleton = body.skeleton
  const joint = skeleton.bones.findIndex((b) => b.name === 'tail5')
  const bone = skeleton.bones[joint]
  if (!bone) throw Error('Missing joint')
  const { geometry, anchor } = reshapeTail(body.geometry, joint)
  const index = geometry.getAttribute('skinIndex'),
    weights = geometry.getAttribute('skinWeight')
  const mask = new T.BufferAttribute(new Float32Array(index.count), 1)
  for (let i = 0; i < index.count; i++) {
    let sum = 0
    for (let k = 0; k < 4; k++)
      if (skeleton.bones[index.getComponent(i, k)]?.name.startsWith('wing')) sum += weights.getComponent(i, k)
    mask.setX(i, sum)
  }
  geometry.setAttribute('wingMask', mask)
  body.geometry = geometry
  const socket = bone.worldToLocal(body.localToWorld(anchor))
  const mat = (body.material as T.MeshStandardMaterial).clone()
  body.material = mat
  const eyes = blinkClock(true, true)
  if (!dragon.eyes || !('center' in dragon.eyes)) throw Error('Missing eye calibration')
  eyelids(mat, dragon.eyes, eyes.amount, eyes.look)
  const tint = coat(mat)
  const ornaments = createOrnaments(root)
  const sampler = createSampler(root, dragon.clips)
  const strike = createStrike(root, dragon.clips)
  const reaction = createReaction(root, dragon.clips)
  const tip = createTip()
  parent.add(tip.root)
  const shade = new T.Mesh(
    new T.PlaneGeometry(6.95, 1.06),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { weight: { value: 1 } },
      vertexShader:
        'varying vec2 p; void main(){p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 p; uniform float weight; void main(){gl_FragColor=vec4(.037,.129,.248,weight*.38*(1.-smoothstep(.05,1.,length(p))));}',
    }),
  )
  shade.position.set(0, -0.23, -0.9)
  shade.renderOrder = -2
  parent.add(shade)
  const lengths = new Map(dragon.clips.map((c) => [c.name, c.duration]))
  const focus = new T.Vector3()
  const pose = (r: Recipe, p: Preview) => {
    const {
      t,
      air,
      lift,
      strike: attacking,
      receive,
      fall,
      rise,
      strength,
      moving,
      reaction: phase,
      element,
      combat: c,
    } = livingFrame(r, p)
    const { action } = p
    ornaments.select(r)
    tint.ink.value.setHex(r.coat === 'fire' ? 0 : r.coat === 'tide' ? 0x1688d9 : 0x7ca532)
    const clip = air ? 'hover' : 'idle'
    let seconds = t,
      close = 0
    if (moving) seconds -= transition
    if (attacking) seconds -= c.actionSeconds + c.hold
    if (receive) seconds -= c.hitAt + (c.hit ? c.hold + c.recoverySeconds : 0)
    if (rise) seconds -= 1.32
    const cycle = T.MathUtils.euclideanModulo(
      ((action === 'sleep' ? 0.25 : 1) * seconds) / (lengths.get(clip) ?? 1),
      1,
    )
    eyes.pose(clip, cycle)
    if (moving && t < transition) {
      root.rotation.set(0, 0, 0)
      root.position.set(0, 0, 0)
      sampler.pose(action === 'land' ? 'landing' : 'takeoff', t / transition)
    } else if (attacking && seconds < 0) close = strike.sample(c.attack, air, c.power, c.strike)
    else if ((rise && phase > 0) || (receive && c.hit && (fall || phase < 1)))
      close = reaction.sample(air, strength, fall, phase)
    else reaction.rest(air, cycle)
    if (action === 'sleep') close = 1
    if (action === 'weak') close = 0.38
    eyes.amount.value = Math.max(eyes.amount.value, close)
    eyes.look?.value.multiplyScalar(1 - close)
    const settled = fall ? T.MathUtils.smoothstep(phase, 0, 1) : 0
    ornaments.pose(p.reduced ? 0 : fall ? Math.min(t, 2) * (1 - settled) : t)
    parent.updateMatrixWorld(true)
    // The cap moves with the joint, the fire grows upward even on a rolled tail.
    tip.root.position.copy(socket).applyMatrix4(bone.matrixWorld)
    tint.flame.value.copy(tip.root.position)
    parent.worldToLocal(tip.root.position)
    tip.pose(r.tail, element, settled)
    tint.warmth.value =
      r.tail === 'fire' ? element.intensity * element.life * (0.35 + 0.18 * element.power) : 0
    const weight = shade.material.uniforms.weight
    if (weight)
      weight.value = 1 - 0.61 * (air && fall ? 1 - T.MathUtils.smoothstep(phase, 0, fallContact) : lift)
    shade.position.x = root.position.x
    if (p.view === 'tail') focus.copy(tint.flame.value).y += 0.73
    else head.getWorldPosition(focus)
  }
  return {
    parent,
    pose,
    focus,
    dispose() {
      ornaments.dispose()
      sampler.dispose()
      strike.dispose()
      reaction.dispose()
      tip.dispose()
      geometry.dispose()
      skeleton.dispose()
      mat.dispose()
      shade.geometry.dispose()
      shade.material.dispose()
      parent.removeFromParent()
    },
  }
}
