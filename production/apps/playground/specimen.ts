import * as T from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import type { Stage } from '../../src/assets/manifest.ts'
import { blinkClock, eyelids } from './blink.ts'
import { fallContact } from './collapse.ts'
import type { Dragon } from './herd.ts'
import { livingFrame, type Preview, transition } from './living.ts'
import { createOrnaments } from './ornaments.ts'
import { createSampler } from './pose.ts'
import { createReaction } from './reaction.ts'
import type { Recipe } from './recipe.ts'
import { createSteam } from './steam.ts'
import { createStrike } from './strike.ts'
import { createTip, reshapeTail } from './tail.ts'

// Temporary colour studies on the existing painted scales. The eyes and
// belly retain their texture. Tail bounce light is local to this material.
function coat(mat: T.MeshStandardMaterial) {
  const ink = { value: new T.Color() }
  const flame = { value: new T.Vector3() }
  const warmth = { value: 0 }
  const mineral = { value: 0 }
  const heat = { value: 0 }
  const painted = mat.onBeforeCompile
  const key = mat.customProgramCacheKey()
  mat.customProgramCacheKey = () => `${key}-species`
  mat.onBeforeCompile = (shader, renderer) => {
    painted.call(mat, shader, renderer)
    Object.assign(shader.uniforms, { ink, flame, warmth, mineral, heat })
    shader.vertexShader =
      'attribute float wingMask; varying float fin; varying vec3 spot,rest;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\nrest=position; fin=wingMask; spot=(modelMatrix*vec4(transformed,1.)).xyz;',
      )
    shader.fragmentShader =
      'varying float fin; varying vec3 spot,rest; uniform vec3 ink, flame; uniform float warmth, mineral, heat;\n' +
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
        if(mineral>0.){
          // Bind-space pigment masks ride on the skin, including the wings.
          float hot=step(1.5,mineral);
          float membrane=smoothstep(.07,.5,fin);
          float mask=max(red, smoothstep(.14,.45,c.r-c.g*1.4)*(1.-eyes));
          vec3 slate=vec3(.063,.083,.15);
          vec3 scale=mix(vec3(.046,.46,.49),slate,hot);
          vec3 mineralInk=c.r*scale+c.g*vec3(.25,.53,.51);
          float pale=smoothstep(1.35,2.6,rest.y+.22*rest.x);
          vec3 silk=mix(vec3(.3,.74,.75),vec3(.94,.95,.75),pale);
          vec3 sail=mix(silk,vec3(1.,.124+.35*pale,.036),hot);
          float skin=1.-smoothstep(.46,.81,fin);
          float ivory=smoothstep(3.98,4.08,rest.y)*smoothstep(.215,.305,abs(rest.z))*(1.-smoothstep(2.05,2.18,rest.x));
          float iris=eyes*(1.-smoothstep(.12,.82,blinkAmount));
          float side=smoothstep(.18,.36,abs(rest.z));
          float brow=side*smoothstep(3.67,3.78,rest.y)*smoothstep(2.09,2.24,rest.x);
          mask*=1.-smoothstep(.12,.37,brow)*smoothstep(.11,.23,c.g);
          float cheek=smoothstep(1.97,2.43,rest.x)*smoothstep(2.28,2.61,rest.y)*(1.-smoothstep(2.92,3.19,rest.y))*smoothstep(.12,.41,c.g);
          mask*=1.-cheek;
          vec3 cloth=mix(mineralInk*.75,c.r*sail*1.09,smoothstep(.05,.38,c.g));
          vec3 coat=mix(c,mineralInk,mask);
          vec3 paint=mix(coat,cloth,membrane);
          // Pen strokes at the shoulder, haunch and along the lifted tail.
          float x=rest.x;
          float y=rest.y;
          vec2 mark=vec2(x+.85+.44*(y-1.5),y-1.27);
          float row=abs(fract(mark.x*3.18)-.5);
          float stroke=(1.-smoothstep(.062,.105,row+.305*abs(mark.y)));
          stroke*=smoothstep(-1.7,-1.23,x)*(1.-smoothstep(-.68,-.47,x));

          float band=y-.92-.095*x*x+.13*sin(x*3.27);
          float outer=1.-smoothstep(.014,.047,abs(band-.095)-.026);
          float stripe=(1.-smoothstep(.007,.029,abs(band+.065)))*.83;
          float plume=(outer+stripe)*smoothstep(-2.54,-2.19,x)*(1.-smoothstep(-1.74,-1.43,x));
          float markX=x-1.49+.24*(y-1.13);
          float armY=y-1.03-.36*markX;
          float arm=length(vec2(markX+.055*sin(armY*7.3),armY*.66))+.08*armY;
          float gem=(1.-smoothstep(.092,.121,arm))*smoothstep(.42,.69,abs(rest.z));
          float fleck=(1.-smoothstep(.03,.049,abs(arm-.194)))*smoothstep(.45,.66,abs(rest.z));
          float brush=max(max(stroke,plume),.79*gem+.67*fleck)*skin*mask;
          vec3 seam=mix(vec3(.5,.975,.79),vec3(1.,.22,.024),hot);
          paint=mix(paint,seam,brush*(.73+.24*heat));
          vec3 horn=mix(vec3(.79,.361,.094),vec3(1.,.898,.586),smoothstep(4.04,4.57,y));
          paint=mix(paint,horn,ivory);
          diffuseColor.rgb=mix(paint,c,iris);
        }else if(ink.b>0.){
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
  return { ink, flame, warmth, mineral, heat }
}
/** The age study is a view of one specimen, never part of the saved recipe. */
export type Study = {
  stage: Stage
  shape: (root: T.Object3D, stage: Study['stage']) => () => void
}
export function createSpecimen(dragon: Dragon, study?: Study) {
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
  const roughness = mat.roughness
  const grow = study?.shape(root, study.stage)
  const ornaments = createOrnaments(root)
  const sampler = createSampler(root, dragon.clips)
  const strike = createStrike(root, dragon.clips)
  const reaction = createReaction(root, dragon.clips)
  const tip = createTip()
  parent.add(tip.root)
  const steam = createSteam()
  parent.add(steam.mist)
  const emit = (p: T.Vector3, i: number) => {
    const jet = steam.tips[i + 1]
    if (jet) parent.worldToLocal(jet.copy(p))
  }
  const nozzle = new T.Vector3()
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
  const pose = (r: Recipe, p: Preview, motion?: 'walk' | 'bite', solid = false) => {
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
    tint.mineral.value = r.coat === 'steam' ? 1 : r.coat === 'fire-steam' ? 2 : 0
    tint.heat.value = element.life * (0.33 + 0.64 * element.power)
    mat.roughness = tint.mineral.value === 1 ? 0.47 : roughness
    const clip = motion ?? (air ? 'hover' : 'idle')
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
    if (motion) {
      root.rotation.set(0, 0, 0)
      root.position.set(0, 0, 0)
      sampler.pose(motion, cycle)
    } else if (moving && t < transition) {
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
    grow?.()
    parent.updateMatrixWorld(true)
    // The cap moves with the joint, the fire grows upward even on a rolled tail.
    tip.root.position.copy(socket).applyMatrix4(bone.matrixWorld)
    tint.flame.value.copy(tip.root.position)
    parent.worldToLocal(tip.root.position)
    tip.pose(r.tail, element, settled)
    steam.pose(element, r.back === 'steam', r.tail === 'steam')
    if (steam.mist.visible) {
      if (r.back === 'steam') ornaments.sources(emit)
      if (r.tail === 'steam') steam.tips[0]?.copy(parent.worldToLocal(tip.source(nozzle)))
    }
    tint.warmth.value =
      r.tail === 'fire' ? element.intensity * element.life * (0.35 + 0.18 * element.power) : 0
    const weight = shade.material.uniforms.weight
    if (weight)
      weight.value = 1 - 0.61 * (air && fall ? 1 - T.MathUtils.smoothstep(phase, 0, fallContact) : lift)
    shade.visible = !solid
    tip.root.visible = !((solid || (study && p.view === 'head')) && r.tail === 'fire')
    if (solid || (study && p.view === 'head')) steam.mist.visible = false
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
      steam.dispose()
      geometry.dispose()
      skeleton.dispose()
      mat.dispose()
      shade.geometry.dispose()
      shade.material.dispose()
      parent.removeFromParent()
    },
  }
}
