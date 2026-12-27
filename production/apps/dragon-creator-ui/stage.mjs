import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { bindClassic, controlAt, defaults, profiles, uniformScale } from '../dragon-creator-model/index.mjs'
import { fit, hull } from './camera.mjs'
import { follows, partOf } from './labels.mjs'

const fov = 24
// Three quarters from the front: narrow enough to fill an upright phone.
const home = 0.98
const settle = (dt, speed) => 1 - Math.exp(-dt * speed)
const clamp = T.MathUtils.clamp
// How strongly the chosen part stays marked.
const lit = 0.2

// Decode the picture inside the model without asking the network for a blob
// address. Strict pages refuse that, and the bytes are already here.
const localPictures = (parser) => ({
  name: 'local-pictures',
  async loadTexture(index) {
    const def = parser.json.textures[index]
    const image = parser.json.images[def.source]
    if (image.bufferView === undefined) throw new Error('Model with an outside picture')
    const bytes = await parser.getDependency('bufferView', image.bufferView)
    const map = await picture(bytes, image.mimeType)
    parser.associations.set(map, { textures: index })
    return map
  },
})
async function picture(bytes, type = 'image/jpeg') {
  const bitmap = await createImageBitmap(new Blob([bytes], { type }), {
    colorSpaceConversion: 'none',
    premultiplyAlpha: 'none',
  })
  const map = new T.Texture(bitmap)
  map.flipY = false
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.needsUpdate = true
  return map
}

/** One dragon with its own skeleton, controller and mixer. */
async function build(bytes, profile, textureBytes) {
  const loader = new GLTFLoader().register(localPictures)
  const data = await loader.parseAsync(bytes, '')
  const mesh = data.scene.getObjectByName('body')
  let map = mesh.material.map
  if (!map && textureBytes) {
    // A broken picture costs the colours, never the dragon.
    map = await picture(textureBytes).catch(() => null)
    if (map) map.colorSpace = T.SRGBColorSpace
  }
  return assemble(data.scene, mesh, data.animations, profile, map)
}

export function assemble(scene, mesh, animations, profile, map = null) {
  const wrapper = new T.Group()
  wrapper.add(scene)
  wrapper.updateMatrixWorld(true)
  const controller = bindClassic(mesh, profile)
  const geometry = mesh.geometry
  const count = geometry.attributes.position.count
  const region = Array.from({ length: count }, (_, i) => partOf(controlAt(mesh, profile.id, i)))
  const glow = new T.BufferAttribute(new Float32Array(count), 1)
  glow.setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('glow', glow)

  // Neighbours across texture seams count as one point, so the marking has no cracks.
  const first = new Int32Array(count)
  const seen = new Map()
  const p = geometry.attributes.position
  for (let i = 0; i < count; i++) {
    const key = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`
    if (!seen.has(key)) seen.set(key, i)
    first[i] = seen.get(key)
  }
  const light = { value: 0 }
  const paint = (material) => {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.light = light
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float glow;\nvarying float vGlow;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow;')
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float light;\nvarying float vGlow;')
        .replace(
          '#include <opaque_fragment>',
          `float edge = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 1.6);
          outgoingLight += vGlow * light * (0.03 + 0.95 * edge) * vec3(0.12, 0.78, 1.0);
          #include <opaque_fragment>`,
        )
    }
    return material
  }
  const color = map
    ? paint(new T.MeshStandardMaterial({ map, roughness: 0.78, metalness: 0, side: T.DoubleSide }))
    : null
  const clay = paint(new T.MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.82, side: T.DoubleSide }))
  mesh.material.dispose()
  mesh.material = color ?? clay
  mesh.castShadow = true
  mesh.receiveShadow = true

  const hips = mesh.skeleton.bones.find((b) => b.name.startsWith('hips')) ?? mesh.skeleton.bones[0]
  const mixer = new T.AnimationMixer(scene)
  const actions = new Map(animations.map((clip) => [clip.name, mixer.clipAction(clip)]))

  function mark(id) {
    const a = glow.array
    if (!id || id === 'body') a.fill(id ? 0.55 : 0)
    else {
      let from = Float32Array.from(region, (r) => (r === id ? 1 : 0))
      const index = geometry.index.array
      for (let round = 0; round < 3; round++) {
        const sum = new Float32Array(count)
        const n = new Float32Array(count)
        for (let i = 0; i < index.length; i += 3) {
          const t = [first[index[i]], first[index[i + 1]], first[index[i + 2]]]
          const v = (from[index[i]] + from[index[i + 1]] + from[index[i + 2]]) / 3
          for (const k of t) {
            sum[k] += v
            n[k]++
          }
        }
        from = from.map((x, i) => (n[first[i]] ? (x + sum[first[i]] / n[first[i]]) / 2 : x))
      }
      a.set(from)
    }
    glow.needsUpdate = true
  }
  return {
    profile,
    wrapper,
    scene,
    mesh,
    controller,
    animations,
    mixer,
    actions,
    region,
    mark,
    light,
    color,
    clay,
    hips,
    rest: hips.getWorldPosition(new T.Vector3()).y,
    frames: new Map(),
    moves: new Map(),
  }
}

/**
 * The 3D picture. It draws, answers what a finger touched, and tells how a
 * control moves on the screen. It never decides what a drag means.
 */
export function createStage(canvas, { reduced = false } = {}) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.outputColorSpace = T.SRGBColorSpace
  renderer.toneMapping = T.NoToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(fov, 1, 0.1, 200)
  const sun = new T.DirectionalLight(0xfff0dc, 2.2)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.bias = -0.0006
  sun.shadow.normalBias = 0.03
  sun.shadow.radius = 5
  const rim = new T.DirectionalLight(0xffd9a8, 2.4)
  const fill = new T.DirectionalLight(0xdcefff, 0.8)
  const lamps = new T.Group()
  lamps.add(rim, fill, rim.target, fill.target)
  scene.add(new T.HemisphereLight(0xfffaf2, 0xb3bfe6, 1.35), sun, sun.target, lamps)
  const floor = new T.Mesh(
    new T.CircleGeometry(1, 72),
    new T.ShadowMaterial({ color: 0x1d2550, opacity: 0.13 }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)
  // A soft dark spot under the belly ties the feet to the ground. It fades as the dragon lifts.
  const contact = new T.Mesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ map: spotMap(), color: 0x1d2550, transparent: true, depthWrite: false }),
  )
  contact.rotation.x = -Math.PI / 2
  contact.renderOrder = -1
  contact.visible = false
  scene.add(contact)

  const dragons = new Map()
  let dragon = null
  let state = null
  let original = false
  let clay = false
  let clip = 'idle'
  let playing = !reduced
  let selected = null
  let window = { left: -0.94, right: 0.94, bottom: -0.3, top: 0.8 }
  let aspect = 1
  const view = { yaw: home, pitch: 0.13, zoom: 1 }
  const seen = { yaw: home, pitch: 0.13, zoom: 1, distance: 0, at: new T.Vector3(), focus: new T.Vector3() }
  let jump = true
  let dirty = true
  let drift = 0
  let light = 0
  let flash = 0
  let calm = false
  let dead = false
  let ease = null
  // What a close look is aimed at. A drag on the dragon never moves it.
  let aim = null
  let era = 0
  let measured = ''
  const events = { frame: null, clip: null }

  const pose = () => {
    dragon.controller.afterPose()
    dragon.wrapper.updateMatrixWorld(true)
    dragon.hips.getWorldPosition(contact.position)
    const lift = contact.position.y / (dragon.rest * dragon.wrapper.scale.x) - 1
    contact.position.y = 0.004
    contact.scale.setScalar(dragon.rest * dragon.wrapper.scale.x * 2.6)
    contact.material.opacity = 0.34 * clamp(1 - lift * 1.4, 0, 1)
  }
  const repose = (dt = 0) => {
    dragon.controller.beforePose()
    dragon.mixer.update(dt)
    pose()
  }
  function shape() {
    if (!dragon || !state) return
    const size = original ? 0 : state.size
    dragon.wrapper.scale.setScalar(uniformScale(size))
    dragon.controller.apply(original ? defaults(dragon.profile.id) : state.values)
    repose()
    dirty = true
  }

  // The frame for a movement is fixed: largest size, widest wings, longest
  // parts. A size change is then visible instead of being zoomed away.
  function frame(name) {
    const both = [name, follows[name]].filter((n) => n && dragon.actions.has(n))
    const all = both.map((n) => {
      if (dragon.frames.has(n)) return dragon.frames.get(n)
      const { controller, mesh, wrapper, mixer, actions } = dragon
      const kept = controller.snapshot().values
      const scale = wrapper.scale.x
      const current = actions.get(clip)
      const time = current.time
      const out = []
      const v = new T.Vector3()
      const count = mesh.geometry.attributes.position.count
      const step = Math.max(1, Math.floor(count / 1400))
      wrapper.scale.setScalar(uniformScale(1))
      const ends = Object.fromEntries(dragon.profile.controls.map((k) => [k, k === 'wingFold' ? -1 : 1]))
      controller.beforePose()
      mixer.stopAllAction()
      const action = actions.get(n)
      action.reset().setEffectiveWeight(1).play()
      for (const set of [ends, { ...ends, hornWidth: -1, wingFold: 0, wingSpan: 0 }]) {
        controller.apply(Object.fromEntries(dragon.profile.controls.map((k) => [k, set[k]])))
        for (let i = 0; i < 9; i++) {
          controller.beforePose()
          action.time = (action.getClip().duration * i) / 9
          mixer.update(0)
          pose()
          for (let k = i % step; k < count; k += step) {
            mesh.getVertexPosition(k, v).applyMatrix4(mesh.matrixWorld)
            out.push(v.x, v.y, v.z)
          }
        }
      }
      controller.beforePose()
      mixer.stopAllAction()
      current.reset().setEffectiveWeight(1).play()
      current.time = time
      wrapper.scale.setScalar(scale)
      controller.apply(kept)
      mixer.update(0)
      pose()
      const points = hull(out)
      dragon.frames.set(n, points)
      return points
    })
    return all.length === 1 ? all[0] : Float32Array.from([...all[0], ...all[1]])
  }
  let framed = null
  const reframe = () => {
    framed = dragon ? frame(clip) : null
    dirty = true
  }

  function start(name, { fade = true, at = 0 } = {}) {
    const next = dragon.actions.get(name)
    if (!next) return
    const old = dragon.actions.get(clip)
    clip = name
    dragon.controller.beforePose()
    if (fade && old && old !== next && playing) {
      next.reset().setEffectiveWeight(1).play()
      next.crossFadeFrom(old, 0.22, false)
    } else {
      dragon.mixer.stopAllAction()
      next.reset().setEffectiveWeight(1).play()
      next.time = at
    }
    dragon.mixer.update(0)
    pose()
    dirty = true
    events.clip?.(name)
  }

  const spot = new T.Vector3()
  const place = (vertex, out = new T.Vector3()) =>
    dragon.mesh.getVertexPosition(vertex, out).applyMatrix4(dragon.mesh.matrixWorld)
  const toScreen = (v) => {
    v.project(camera)
    return { x: ((v.x + 1) / 2) * canvas.clientWidth, y: ((1 - v.y) / 2) * canvas.clientHeight }
  }

  function look(dt) {
    if (!framed) return
    const quick = jump || reduced
    const near = quick ? 1 : settle(dt, 14)
    seen.yaw += (view.yaw - seen.yaw) * near
    seen.pitch += (view.pitch - seen.pitch) * near
    seen.zoom += (view.zoom - seen.zoom) * near
    const best = fit(framed, seen.yaw, seen.pitch, fov, aspect, window)
    const slow = quick ? 1 : settle(dt, 7)
    seen.distance += (best.distance - seen.distance) * slow
    spot.fromArray(best.position)
    seen.at.lerp(spot, slow)
    // Closer in, the camera leans towards the chosen part.
    const back = spot.fromArray(best.basis.back)
    camera.position.copy(seen.at)
    if (seen.zoom > 1.001) {
      const goal = new T.Vector3()
      if (aim) goal.copy(aim)
      else goal.set(0, dragon.profile.id === 'baby' ? 1 : dragon.profile.id === 'young' ? 1.4 : 2.4, 0)
      seen.focus.lerp(goal, quick ? 1 : settle(dt, 4))
      const midX = (window.left + window.right) / 2
      const midY = (window.top + window.bottom) / 2
      const depth = seen.at.dot(back) - seen.focus.dot(back)
      const close = depth / seen.zoom
      const ty = Math.tan((fov * Math.PI) / 360) * close
      const right = new T.Vector3(...best.basis.right)
      const up = new T.Vector3(...best.basis.up)
      const target = seen.focus
        .clone()
        .addScaledVector(back, close)
        .addScaledVector(right, -midX * ty * aspect)
        .addScaledVector(up, -midY * ty)
      camera.position.lerp(target, clamp((seen.zoom - 1) / 0.6, 0, 1))
    } else seen.focus.copy(seen.at).addScaledVector(back, -seen.distance)
    camera.rotation.set(-seen.pitch, seen.yaw, 0, 'YXZ')
    camera.updateMatrixWorld()
    jump = false
    const height = Math.max(1, best.distance)
    lamps.rotation.y = seen.yaw
    rim.position.set(-0.9 * height, 0.8 * height, -0.9 * height)
    fill.position.set(0.8 * height, 0.15 * height, height)
    if (
      Math.abs(view.yaw - seen.yaw) + Math.abs(view.pitch - seen.pitch) + Math.abs(view.zoom - seen.zoom) >
        1e-4 ||
      Math.abs(best.distance - seen.distance) > 1e-3 ||
      seen.at.distanceToSquared(new T.Vector3(...best.position)) > 1e-6
    )
      dirty = true
  }

  let last = 0
  let ticket = 0
  function tick(now) {
    if (dead) return
    ticket = requestAnimationFrame(tick)
    step(Math.min(0.05, Math.max(0, (now - last) / 1000)))
    last = now
  }
  function step(dt) {
    if (!dragon) {
      if (dirty) renderer.render(scene, camera)
      dirty = false
      return
    }
    if (drift && !reduced) {
      view.yaw += drift * dt
      drift *= Math.exp(-dt * 5)
      if (Math.abs(drift) < 0.02) drift = 0
      dirty = true
    }
    if (ease) {
      ease.t = Math.min(1, ease.t + dt / 0.35)
      const k = 1 - (1 - ease.t) ** 3
      const mix = (a, b) => (ease.t === 1 ? b : a + (b - a) * k)
      state = {
        size: mix(ease.from.size, ease.to.size),
        values: Object.fromEntries(
          Object.entries(ease.to.values).map(([n, v]) => [n, mix(ease.from.values[n], v)]),
        ),
      }
      if (ease.t === 1) ease = null
      shape()
    }
    if (playing) {
      const action = dragon.actions.get(clip)
      const before = action.time
      repose(dt)
      if (action.time < before && follows[clip] && dragon.actions.has(follows[clip]))
        start(follows[clip], { fade: false })
      dirty = true
    }
    flash = Math.max(0, flash - dt * 1.6)
    const goal =
      selected && !original ? (selected.part === 'body' ? 0 : calm ? 0.05 : lit) + (calm ? 0 : flash) : 0
    if (Math.abs(goal - light) > 0.003) {
      light += (goal - light) * (reduced ? 1 : settle(dt, 9))
      dirty = true
    }
    dragon.light.value = light
    if (!dirty) return
    dirty = false
    look(dt)
    renderer.render(scene, camera)
    events.frame?.()
  }
  ticket = requestAnimationFrame(tick)
  canvas.addEventListener('webglcontextrestored', () => {
    dirty = true
  })

  const hold = new T.Vector3()
  /** The part under a finger, or the nearest one when the finger just missed. */
  function touch(x, y) {
    if (!dragon) return null
    const { mesh, region } = dragon
    const count = region.length
    const on = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      place(i, hold).project(camera)
      on[i * 3] = ((hold.x + 1) / 2) * canvas.clientWidth - x
      on[i * 3 + 1] = ((1 - hold.y) / 2) * canvas.clientHeight - y
      on[i * 3 + 2] = hold.z
    }
    const index = mesh.geometry.index.array
    let near = 1
    let face = null
    for (let i = 0; i < index.length; i += 3) {
      const a = index[i] * 3
      const b = index[i + 1] * 3
      const c = index[i + 2] * 3
      // The finger is at 0, 0. Each value is the weight of the corner across from an edge.
      const u = on[b] * on[c + 1] - on[c] * on[b + 1]
      const v = on[c] * on[a + 1] - on[a] * on[c + 1]
      const w = on[a] * on[b + 1] - on[b] * on[a + 1]
      if ((u < 0 || v < 0 || w < 0) && (u > 0 || v > 0 || w > 0)) continue
      const sum = u + v + w
      if (!sum) continue
      const z = (u * on[a + 2] + v * on[b + 2] + w * on[c + 2]) / sum
      if (z < -1 || z >= near) continue
      near = z
      face = [index[i], index[i + 1], index[i + 2]]
    }
    if (face) {
      // A direct touch on the head or a paw means just that.
      const vertex = face.find((i) => region[i]) ?? -1
      return { part: region[vertex] ?? null, vertex }
    }
    let best = 16 ** 2
    let vertex = -1
    for (let i = 0; i < count; i++) {
      const d = on[i * 3] ** 2 + on[i * 3 + 1] ** 2
      if (d < best && region[i]) {
        best = d
        vertex = i
      }
    }
    return vertex < 0 ? null : { part: region[vertex], vertex }
  }

  /** How far and which way the point under the finger goes on screen for a full step. */
  function direction(control, vertex) {
    if (!dragon || vertex < 0) return null
    const { controller, wrapper } = dragon
    const kept = controller.snapshot().values
    const scale = wrapper.scale.x
    const now = control === 'size' ? state.size : kept[control]
    const lo = Math.max(-1, now - 0.5)
    const hi = Math.min(1, now + 0.5)
    const at = (v) => {
      controller.beforePose()
      if (control === 'size') wrapper.scale.setScalar(uniformScale(v))
      else controller.apply({ [control]: v })
      pose()
      return toScreen(place(vertex))
    }
    const a = at(lo)
    const b = at(hi)
    controller.beforePose()
    wrapper.scale.setScalar(scale)
    controller.apply(kept)
    pose()
    const x = (b.x - a.x) / (hi - lo)
    const y = (b.y - a.y) / (hi - lo)
    const length = Math.hypot(x, y)
    return length < 1.5 ? { x: 0, y: -1, length: 0 } : { x: x / length, y: y / length, length }
  }

  /** How far each point travels when a control goes from end to end. */
  function travel(control) {
    const { controller, mesh, moves } = dragon
    if (moves.has(control)) return moves.get(control)
    const p = mesh.geometry.attributes.position
    const out = new Float32Array(p.count)
    if (control === 'wingFold') for (let i = 0; i < p.count; i++) out[i] = Math.abs(p.getZ(i))
    else {
      const kept = controller.snapshot().values
      controller.apply({ [control]: -1 })
      const low = p.array.slice()
      controller.apply({ [control]: 1 })
      for (let i = 0; i < p.count; i++)
        out[i] = Math.hypot(
          p.array[i * 3] - low[i * 3],
          p.array[i * 3 + 1] - low[i * 3 + 1],
          p.array[i * 3 + 2] - low[i * 3 + 2],
        )
      controller.apply(kept)
    }
    moves.set(control, out)
    return out
  }
  /** Where a part changes most, on the side that faces the viewer and inside the picture. */
  function anchor(part, control) {
    if (!dragon || part === 'body') return -1
    const { region } = dragon
    const far = travel(control)
    let most = 0
    for (let i = 0; i < far.length; i++) if (region[i] === part) most = Math.max(most, far[i])
    const v = new T.Vector3()
    let best = -Infinity
    let at = -1
    for (let i = 0; i < far.length; i++) {
      if (region[i] !== part || far[i] < most * 0.7) continue
      place(i, v).project(camera)
      const inside = Math.abs(v.x) < 0.76 && v.y < window.top - 0.06 && v.y > window.bottom + 0.06
      const score = far[i] / (most || 1) - v.z * 8 + (inside ? 10 : 0)
      if (score > best) {
        best = score
        at = i
      }
    }
    return at
  }

  return {
    events,
    view,
    get profile() {
      return dragon?.profile ?? null
    },
    get clip() {
      return clip
    },
    get playing() {
      return playing
    },
    get clips() {
      return dragon ? [...dragon.actions.keys()] : []
    },
    get hasColor() {
      return !!dragon?.color
    },
    get progress() {
      const a = dragon?.actions.get(clip)
      return a ? a.time / a.getClip().duration : 0
    },
    /** Resolves when the dragon is ready to show. Safe to call for several at once. */
    async prepare(id, bytes, texture) {
      if (dragons.has(id)) return
      const mine = era
      const made = await build(
        bytes,
        profiles.find((p) => p.id === id),
        texture,
      )
      if (dead || mine !== era || dragons.has(id)) drop(made)
      else dragons.set(id, made)
    },
    adopt: (id, made) => dragons.set(id, made),
    ready: (id) => dragons.has(id),
    colored: (id) => !!dragons.get(id)?.color,
    forget() {
      era++
      ease = null
      if (dragon) scene.remove(dragon.wrapper)
      dragon = null
      for (const d of dragons.values()) drop(d)
      dragons.clear()
      contact.visible = false
      dirty = true
    },
    show(id, draft) {
      const next = id && dragons.get(id)
      ease = null
      if (next !== dragon) {
        aim = null
        if (dragon) {
          scene.remove(dragon.wrapper)
          dragon.controller.beforePose()
          dragon.mixer.stopAllAction()
        }
        dragon = next || null
        contact.visible = !!dragon
        selected = null
        jump = true
        if (dragon) {
          scene.add(dragon.wrapper)
          dragon.mesh.material = (clay ? null : dragon.color) ?? dragon.clay
          dragon.mark(null)
          state = { size: draft.size, values: draft.recipe.values }
          if (!dragon.actions.has(clip)) clip = 'idle'
          start(clip, { fade: false })
          shape()
          reframe()
          const tall = Math.max(...framed.filter((_, i) => i % 3 === 1))
          sun.position.set(tall * 1.2, tall * 2.4, tall * 1.5)
          const s = sun.shadow.camera
          s.left = s.bottom = -tall * 1.25
          s.right = s.top = tall * 1.25
          s.near = 0.1
          s.far = tall * 6
          s.updateProjectionMatrix()
          sun.shadow.normalBias = tall * 0.006
          floor.scale.setScalar(tall * 3)
        }
      }
      dirty = true
    },
    /** soft: glide there. Any later change, and still(), ends the glide. */
    set(draft, soft = false) {
      const to = { size: draft.size, values: draft.recipe.values }
      ease = soft && !reduced && state ? { from: state, to, t: 0 } : null
      if (!ease) {
        state = to
        shape()
      }
      dirty = true
    },
    /** Dim the marking while a part is being shaped, so its real look shows. */
    calm(on) {
      calm = on
      dirty = true
    },
    /** A small picture of a draft for the list. It is drawn on demand and never stored. */
    picture(draft, side = 160) {
      if (!dragon || draft.recipe.profile !== dragon.profile.id) return null
      const kept = { state, original, light: dragon.light.value, material: dragon.mesh.material }
      const ratio = renderer.getPixelRatio()
      const size = renderer.getSize(new T.Vector2())
      const eye = { ...seen, at: seen.at.clone(), focus: seen.focus.clone() }
      original = false
      dragon.mesh.material = dragon.color ?? dragon.clay
      state = { size: draft.size, values: draft.recipe.values }
      shape()
      dragon.light.value = 0
      renderer.setPixelRatio(1)
      renderer.setSize(side, side, false)
      camera.aspect = 1
      camera.updateProjectionMatrix()
      const best = fit(framed, home, 0.13, fov, 1, { left: -0.98, right: 0.98, bottom: -0.98, top: 0.98 })
      camera.position.fromArray(best.position)
      camera.rotation.set(-0.13, home, 0, 'YXZ')
      camera.updateMatrixWorld()
      renderer.render(scene, camera)
      const copy = document.createElement('canvas')
      copy.width = copy.height = side
      copy.getContext('2d').drawImage(canvas, 0, 0)
      Object.assign(seen, eye)
      state = kept.state
      original = kept.original
      dragon.light.value = kept.light
      dragon.mesh.material = kept.material
      renderer.setPixelRatio(ratio)
      renderer.setSize(size.x, size.y, false)
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      shape()
      step(0)
      return copy.toDataURL()
    },
    original(on) {
      original = on
      shape()
    },
    clay(on) {
      clay = on
      if (dragon) dragon.mesh.material = (on ? null : dragon.color) ?? dragon.clay
      dirty = true
    },
    select(part, vertex = -1, control) {
      const changed = selected?.part !== part
      selected = part && dragon ? { part, vertex: vertex >= 0 ? vertex : anchor(part, control) } : null
      if (selected && vertex < 0) aim = selected.vertex < 0 ? null : place(selected.vertex)
      if (dragon && changed) {
        dragon.mark(selected ? part : null)
        flash = selected ? 0.75 : 0
      }
      dirty = true
      return selected?.vertex ?? -1
    },
    touch,
    direction,
    where(vertex) {
      return dragon && vertex >= 0 ? toScreen(place(vertex)) : null
    },
    play(name) {
      if (!dragon) return
      // Measure first. Measuring borrows the mixer, and would cut a fade short.
      frame(name)
      if (name !== clip) start(name)
      reframe()
    },
    run(on) {
      playing = on
      if (dragon && !on) start(clip, { fade: false, at: dragon.actions.get(clip).time })
      dirty = true
    },
    seek(part) {
      if (!dragon) return
      const a = dragon.actions.get(clip)
      start(clip, { fade: false, at: clamp(part, 0, 0.9999) * a.getClip().duration })
    },
    turn(dx, dy) {
      view.yaw -= dx * 0.0085
      view.pitch = clamp(view.pitch + dy * 0.005, -0.12, 0.95)
      drift = 0
      dirty = true
    },
    spin(speed) {
      drift = clamp(-speed * 0.0085, -5, 5)
      dirty = true
    },
    /** A finger on the picture stops the spin where it is. */
    hold() {
      drift = 0
      view.yaw = seen.yaw
      view.pitch = seen.pitch
      view.zoom = seen.zoom
      if (seen.zoom > 1.001) aim = seen.focus.clone()
    },
    zoom(to) {
      view.zoom = clamp(to, 1, 4)
      dirty = true
    },
    home() {
      const lap = Math.PI * 2
      view.yaw = home + Math.round((view.yaw - home) / lap) * lap
      view.pitch = 0.13
      view.zoom = 1
      drift = 0
      dirty = true
    },
    /** area: the free part of the picture in CSS pixels. */
    resize(width, height, area, ratio = 1) {
      const key = JSON.stringify([width, height, area, ratio])
      if (!width || !height || key === measured) return
      measured = key
      renderer.setPixelRatio(Math.min(2, ratio))
      renderer.setSize(width, height, false)
      aspect = width / height
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      window = {
        left: (area.left / width) * 2 - 1,
        right: (area.right / width) * 2 - 1,
        top: 1 - (area.top / height) * 2,
        bottom: 1 - (area.bottom / height) * 2,
      }
      dirty = true
      // A new size empties the picture. Fill it before the browser shows it.
      step(0)
    },
    /** Skip the easing: one frame with the camera and the marking at rest. */
    still() {
      jump = dirty = true
      flash = drift = 0
      if (ease) ease.t = 1
      light = selected && !original && selected.part !== 'body' ? lit : 0
      step(0)
    },
    /** For tests: a frame with an exact step, and the numbers behind it. */
    step(dt) {
      dirty = true
      step(dt)
    },
    inspect: () => ({ dragon, camera, renderer, canvas, state, original }),
    dispose() {
      dead = true
      cancelAnimationFrame(ticket)
      this.forget()
      contact.material.map.dispose()
      renderer.dispose()
    },
  }
}

function spotMap() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const fade = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  fade.addColorStop(0, '#ffff')
  fade.addColorStop(0.5, '#fff7')
  fade.addColorStop(1, '#fff0')
  g.fillStyle = fade
  g.fillRect(0, 0, 128, 128)
  return new T.CanvasTexture(c)
}

function drop(d) {
  d.controller.dispose()
  d.mixer.stopAllAction()
  d.mixer.uncacheRoot(d.scene)
  d.color?.map?.image?.close?.()
  d.color?.map?.dispose()
  d.color?.dispose()
  d.clay.dispose()
  d.mesh.geometry.dispose()
  d.mesh.skeleton.dispose()
}
