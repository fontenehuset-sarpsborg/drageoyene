import * as T from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { bindClassic, controlAt, profiles, uniformScale } from '../dragon-creator-model/index.mjs'
import { basis, fit, hull } from './camera.mjs'
import { read, valuesOf } from './drafts.mjs'
import {
  categoryOf,
  featureOf,
  featuresOf,
  follows,
  modulesFor,
  placeOf,
  placesOf,
  retire,
} from './features.mjs'

const fov = 24
// Three quarters from the front: narrow enough to fill an upright phone.
const home = 0.98
// The side each part is best seen from when it is picked in the menu.
const best = {
  head: { yaw: 0.63, pitch: 0.06 },
  tail: { yaw: 2.35, pitch: 0.2 },
  ridge: { yaw: -0.55, pitch: 0.54 },
  mane: { yaw: -0.32, pitch: 0.22 },
  horn: { yaw: 0.8, pitch: 0.16 },
  wing: { yaw: home, pitch: 0.2 },
  body: { yaw: 0.7, pitch: 0.1 },
  leg: { yaw: 0.9, pitch: 0.08 },
}
// How much of the free picture a part fills when it is picked.
const share = { wing: 0.62, body: 0.72, leg: 0.85 }
// These change how the dragon looks, not how much room it needs.
const flat = ['material', 'pattern', 'effect']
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

/**
 * The extra files of the modules. A picture is given at once and filled in when
 * it has been read, so only those in use take up memory.
 */
function openFiles(files = new Map(), told = () => {}) {
  const made = new Map()
  let waiting = 0
  let closed = false
  return {
    get waiting() {
      return waiting
    },
    bytes: (id) => files.get(id) ?? null,
    texture(id, { color = true } = {}) {
      const key = `${id}/${color}`
      if (made.has(key)) return made.get(key)
      if (!files.has(id)) return null
      const map = new T.Texture()
      map.flipY = false
      map.wrapS = map.wrapT = T.RepeatWrapping
      if (color) map.colorSpace = T.SRGBColorSpace
      made.set(key, map)
      waiting++
      picture(files.get(id), '')
        .then((read) => {
          if (closed) return read.image.close()
          map.image = read.image
          map.needsUpdate = true
        })
        .catch((e) => console.error(`Dragon Creator: ${id}`, e))
        .finally(() => {
          waiting--
          told()
        })
      return map
    },
    dispose() {
      closed = true
      for (const map of made.values()) {
        map.image?.close?.()
        map.dispose()
      }
    },
  }
}

/** One dragon with its own skeleton, controller and mixer. */
async function build(bytes, profile, textureBytes, files) {
  const loader = new GLTFLoader().register(localPictures)
  const data = await loader.parseAsync(bytes, '')
  const wyvern = profile.id.startsWith('wyvern-')
  const serpent = profile.id.startsWith('serpent-')
  const mesh = data.scene.getObjectByName(serpent ? 'Serpent' : wyvern ? 'Wyvern' : 'body')
  const clips = wyvern ? data.animations.filter((clip) => clip.name !== 'wyvern') : data.animations
  let map = mesh.material.map
  if (!map && textureBytes && !serpent) {
    // A broken picture costs the colours, never the dragon.
    map = await picture(textureBytes).catch(() => null)
    if (map) map.colorSpace = T.SRGBColorSpace
  }
  return assemble(data.scene, mesh, clips, profile, map, files)
}

/** What a dragon looks like on the screen depends on these choices, so what is measured does too. */
const choicesIn = (profile, given) =>
  featuresOf(profile.id)
    .filter((f) => f.module && f.changesShape !== false && f.type !== 'range' && !flat.includes(f.category))
    .map((f) => given.extras[f.module][f.key])
    .join('/')

export function assemble(scene, mesh, animations, profile, map = null, files = openFiles(), twin = false) {
  // An untouched copy, made before the model is bound. A second figure for
  // comparisons grows from it without reading the file again.
  const plain = clone(scene)
  const wrapper = new T.Group()
  wrapper.add(scene)
  wrapper.updateMatrixWorld(true)
  const modules = modulesFor(profile)
  // One module may bring its own controller in place of the classic one.
  let controller = null
  const owner = modules.find((m) => m.bind)
  if (owner)
    try {
      // The other figure of the same age shares the points of the file.
      mesh.geometry = mesh.geometry.clone()
      controller = owner.bind({ mesh, profile, bindClassic, THREE: T })
    } catch (e) {
      // It may have changed the mesh already. Start over from the untouched copy.
      retire(owner.id, e)
      return assemble(plain, plain.getObjectByName(mesh.name), animations, profile, map, files, twin)
    }
  controller ??= bindClassic(mesh, profile)

  // Which part each point belongs to, and what lies next to what. A module may
  // swap the whole mesh, for other wings or horns, so this is worked out anew
  // whenever the mesh is another one than last time.
  const layouts = new WeakMap()
  let firstRegion = null
  function layoutOf() {
    const { geometry } = mesh
    const count = geometry.attributes.position.count
    const key = d.added.map(([, m]) => m.layout ?? '').join('|')
    const known = layouts.get(geometry)
    if (known && known.index === geometry.index && known.count === count && known.key === key) return known
    const made = {
      count,
      key,
      index: geometry.index,
      region: regionOf(count),
      first: null,
      glow: null,
      part: null,
    }
    layouts.set(geometry, made)
    return made
  }
  const askers = () =>
    [...d.added.map(([id, m]) => [id, m]), ...(d.owner ? [[d.owner, controller]] : [])].filter(
      ([, m]) => m.controlAt,
    )
  function regionOf(count) {
    const region = Array.from({ length: count }, (_, i) => categoryOf(controlAt(mesh, profile.id, i)))
    firstRegion ??= region.slice()
    // The model only knows its own mesh. On a swapped one the body keeps its
    // numbers, and new points belong to the part they are joined to.
    if (!region.some(Boolean)) {
      const old = firstRegion.length
      for (let i = 0; i < Math.min(count, old); i++) region[i] = firstRegion[i]
      const index = mesh.geometry.index.array
      for (let round = 0; round < 4; round++)
        for (let i = 0; i < index.length; i += 3) {
          const face = [index[i], index[i + 1], index[i + 2]]
          const near = face.find((k) => region[k])
          if (near !== undefined) for (const k of face) if (k >= old) region[k] ??= region[near]
        }
    }
    // A module knows its own points best.
    for (const [id, m] of askers().reverse())
      for (let i = 0; i < count; i++) {
        const name = m.controlAt(i)
        if (name) region[i] = placeOf(profile.id, name, id)
      }
    return region
  }
  // Neighbours across texture seams count as one point, so the marking has no cracks.
  function seams(p) {
    const first = new Int32Array(p.count)
    const seen = new Map()
    for (let i = 0; i < p.count; i++) {
      const key = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`
      if (!seen.has(key)) seen.set(key, i)
      first[i] = seen.get(key)
    }
    return first
  }
  const light = { value: 0 }
  // The marking goes on top of any material, also one a module brings.
  const painted = new WeakSet()
  const paint = (material) => {
    if (painted.has(material)) return material
    painted.add(material)
    const before = material.onBeforeCompile
    const named = Object.hasOwn(material, 'customProgramCacheKey') ? material.customProgramCacheKey : null
    const text = before.toString()
    material.customProgramCacheKey = () => `${named ? named.call(material) : text}/marked`
    material.onBeforeCompile = (shader, renderer) => {
      before.call(material, shader, renderer)
      shader.uniforms.light = light
      shader.vertexShader = `attribute float glow;\nvarying float vGlow;\n${shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow;')}`
      shader.fragmentShader = `uniform float light;\nvarying float vGlow;\n${shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `float edge = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 1.6);
          outgoingLight += vGlow * light * (0.03 + 0.95 * edge) * vec3(0.12, 0.78, 1.0);
          #include <opaque_fragment>`,
      )}`
    }
    return material
  }
  const color = map
    ? paint(new T.MeshStandardMaterial({ map, roughness: 0.78, metalness: 0, side: T.DoubleSide }))
    : null
  const clay = paint(new T.MeshStandardMaterial({ color: 0xc9c4bd, roughness: 0.82, side: T.DoubleSide }))
  if (!twin) mesh.material.dispose()
  mesh.material = color ?? clay
  mesh.castShadow = true
  mesh.receiveShadow = true

  // The Wyvern root is at floor level. Follow the chest for its moving shadow.
  const hips =
    mesh.skeleton.bones.find((b) => b.name === 'Body18') ??
    mesh.skeleton.bones.find((b) => b.name.startsWith('hips')) ??
    mesh.skeleton.bones.find((b) => b.name === 'chest') ??
    mesh.skeleton.bones[0]
  const mixer = new T.AnimationMixer(scene)
  const actions = new Map(animations.map((clip) => [clip.name, mixer.clipAction(clip)]))

  function mark(id, layout) {
    const { count, region } = layout
    layout.glow ??= new T.BufferAttribute(new Float32Array(count), 1).setUsage(T.DynamicDrawUsage)
    if (layout.part === id) return
    layout.part = id
    const a = layout.glow.array
    if (!id || id === 'all') a.fill(0)
    else {
      layout.first ??= seams(mesh.geometry.attributes.position)
      const { first } = layout
      let from = Float32Array.from(region, (r) => (r === id ? 1 : 0))
      const index = layout.index.array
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
    layout.glow.needsUpdate = true
  }
  const d = {
    profile,
    wrapper,
    scene,
    mesh,
    controller,
    added: [],
    owner: owner?.id ?? null,
    clean: null,
    given: null,
    even: 1,
    twin,
    files,
    spare: () => {
      const copy = clone(plain)
      return assemble(copy, copy.getObjectByName(mesh.name), animations, profile, map, files, true)
    },
    animations,
    mixer,
    actions,
    /** The part each point belongs to, as the mesh is right now. */
    get region() {
      return layoutOf().region
    },
    /** The part that is lit up. */
    part: null,
    /** Our marking is never on the mesh while a module works with it. It would be copied along. */
    bare: () => mesh.geometry.deleteAttribute('glow'),
    dress() {
      const layout = layoutOf()
      mark(d.part, layout)
      if (mesh.geometry.attributes.glow !== layout.glow) mesh.geometry.setAttribute('glow', layout.glow)
    },
    /** The material of the last module that brings one, or the model's own colours. */
    skin(plainly) {
      if (plainly) return clay
      const own = d.added.findLast(([, m]) => m.material)?.[1].material
      return own ? paint(own) : (color ?? clay)
    },
    get coloured() {
      return d.skin(false) !== clay
    },
    light,
    color,
    clay,
    hips,
    rest: hips.getWorldPosition(new T.Vector3()).y,
    frames: new Map(),
    moves: new Map(),
    /** What was measured last: other choices or another mesh means measuring again. */
    shape: '',
  }
  // The module that owns the mesh comes first. The others build on what it made.
  const inOrder = [...modulesFor(profile)].sort((a, b) => (b === owner) - (a === owner))
  for (const m of inOrder)
    try {
      const own = {
        bytes: (id) => files.bytes(`${m.id}/${id}`),
        texture: (id, how) => files.texture(`${m.id}/${id}`, how),
      }
      const part = m.attach({
        mesh,
        profile,
        scene,
        material: mesh.material,
        controller,
        files: own,
        actions,
        THREE: T,
      })
      d.added.push([m.id, part])
    } catch (e) {
      retire(m.id, e)
    }
  // Read once on the untouched mesh, before any choice is put on it.
  layoutOf()
  return d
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
  let clay = false
  let clip = 'idle'
  let playing = !reduced
  let selected = null
  // A second dragon beside or behind the first: { dragon, state, mode, split }.
  let versus = null
  // Hidden behind a full page: nothing moves until it is seen again.
  let resting = false
  // The menu walked round the dragon, not a finger. Then the menu walks back too.
  let walked = false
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
  // The part the camera went to by itself. It goes there again when that part gets another shape.
  let closeTo = null
  let stale = false
  let era = 0
  let measured = ''
  let sized = ''
  const events = { frame: null, clip: null, broken: null, reshaped: null }

  // A draft as the figure needs it: every module gets all of its values.
  const toState = (draft) => {
    const extras = {}
    for (const f of featuresOf(draft.recipe.profile)) {
      if (!f.module) continue
      extras[f.module] ??=
        valuesOf(draft, f.module) ??
        Object.fromEntries(
          featuresOf(draft.recipe.profile)
            .filter((x) => x.module === f.module)
            .map((x) => [x.key, read(draft, x.id)]),
        )
    }
    return { size: draft.size, values: draft.recipe.values, extras }
  }
  const patched = (to, f, v) =>
    f.id === 'size'
      ? { ...to, size: v }
      : f.module
        ? { ...to, extras: { ...to.extras, [f.module]: { ...to.extras[f.module], [f.key]: v } } }
        : { ...to, values: { ...to.values, [f.id]: v } }
  const valueIn = (to, f) =>
    f.id === 'size' ? to.size : f.module ? to.extras[f.module][f.key] : to.values[f.id]
  const call = (d, step, frame) => {
    for (const [id, m] of [...d.added])
      try {
        m[step]?.(frame)
      } catch (e) {
        retire(id, e)
        d.added = d.added.filter((x) => x[0] !== id)
        events.broken?.()
      }
  }
  const pose = (d = dragon) => {
    d.controller.afterPose()
    call(d, 'afterPose')
    d.wrapper.updateMatrixWorld(true)
  }
  const unpose = (d = dragon) => {
    call(d, 'beforePose')
    d.controller.beforePose()
  }
  const repose = (dt = 0) => {
    unpose()
    dragon.mixer.update(dt)
    pose()
  }
  function ground(d) {
    d.hips.getWorldPosition(contact.position)
    const tall = d.rest * d.wrapper.scale.x
    const lift = contact.position.y / tall - 1
    contact.position.y = 0.004
    contact.scale.setScalar(tall * 2.6)
    contact.material.opacity = 0.34 * clamp(1 - lift * 1.4, 0, 1)
  }
  // The only way settings reach a figure. Modules shape on top of the model, so
  // they always start from what the model made, never from their own last try.
  // The one that owns the mesh looks after its own points.
  function give(d, to) {
    d.given = to
    d.wrapper.scale.setScalar(uniformScale(to.size) * d.even)
    d.bare()
    const back = () => {
      if (!d.clean) return
      const { position, normal } = d.mesh.geometry.attributes
      // The mesh may have been swapped since the copy was made.
      if (d.clean.position === position && d.clean.normal === normal) {
        position.array.set(d.clean.p)
        normal.array.set(d.clean.n)
        position.needsUpdate = normal.needsUpdate = true
      }
      d.clean = null
    }
    back()
    // Controls a module has taken over stay neutral in the model below it.
    const still = modulesFor(d.profile).flatMap((m) => m.replaces ?? [])
    const mine = d.added.find((x) => x[0] === d.owner)
    try {
      d.controller.apply({
        ...to.values,
        ...Object.fromEntries(still.filter((id) => id in to.values).map((id) => [id, 0])),
      })
      mine?.[1].apply(to.extras[d.owner])
    } catch (e) {
      if (!d.owner) throw e
      // The whole figure belonged to that module, so it has to be built again.
      retire(d.owner, e)
      events.broken?.(true)
      return
    }
    const rest = d.added.filter((x) => x !== mine)
    if (rest.length) {
      const whole = d.mesh.geometry
      const { position, normal } = d.mesh.geometry.attributes
      d.clean = { position, normal, p: position.array.slice(), n: normal.array.slice() }
      for (const [id, m] of rest)
        try {
          m.apply(to.extras[id])
          if (d.mesh.geometry !== whole) {
            d.mesh.geometry = whole
            throw new Error('Only the module with bind may swap the mesh')
          }
        } catch (e) {
          retire(id, e)
          d.added = d.added.filter((x) => x[0] !== id)
          back()
          events.broken?.()
          return give(d, to)
        }
      const now = d.mesh.geometry.attributes
      now.position.needsUpdate = now.normal.needsUpdate = true
    }
    d.mesh.material = d.skin(clay)
  }
  function mould() {
    give(dragon, state)
    repose()
    dirty = true
  }
  function shape() {
    if (!dragon || !state) return
    mould()
    noticed()
  }
  /** Other wings or horns: what was measured on the old ones is worked out again. */
  function noticed() {
    const { geometry } = dragon.mesh
    const now = [
      choicesIn(dragon.profile, dragon.given),
      geometry.attributes.position.count,
      geometry.index.count,
      ...dragon.added.map(([, m]) => m.layout ?? ''),
    ].join('|')
    if (now === dragon.shape) return
    const before = dragon.shape
    dragon.shape = now
    dragon.moves.clear()
    if (!before) return
    stale = true
    reframe()
    if (!selected) return
    // The same point still means the same place, unless it is gone or belongs to something else.
    if (dragon.region[selected.vertex] !== selected.part)
      selected.vertex = anchor(selected.part, selected.control)
    events.reshaped?.(selected.vertex)
  }
  // The second dragon always stands at the same point of the same movement.
  function follow() {
    const d = versus.dragon
    const action = d.actions.get(clip) ?? d.actions.get('idle')
    unpose(d)
    if (!action.isRunning()) {
      d.mixer.stopAllAction()
      action.reset().setEffectiveWeight(1).play()
    }
    const lead = dragon.actions.get(clip)
    action.time = clamp(lead.time / lead.getClip().duration, 0, 0.9999) * action.getClip().duration
    d.mixer.update(0)
    pose(d)
  }

  /**
   * The shapes that need the most room with the choices the dragon has now, all
   * at the largest size. Other choices are measured when they are made, so a
   * library may have any number of them.
   */
  function extremes(profile, given) {
    const own = Object.fromEntries(profile.controls.map((k) => [k, k === 'wingFold' ? -1 : 1]))
    const less = { ...own, hornWidth: -1, wingFold: 0, wingSpan: 0 }
    const pick = (values) => Object.fromEntries(profile.controls.map((k) => [k, values[k]]))
    const ends = (side) => {
      const extras = structuredClone(given.extras)
      for (const f of featuresOf(profile.id))
        if (f.module && f.changesShape !== false && f.type === 'range' && !flat.includes(f.category))
          extras[f.module][f.key] = f[side]
      return extras
    }
    const all = { size: 1, extras: ends('max'), values: own }
    const sets = [all, { ...all, values: pick(less) }]
    if (Object.keys(given.extras).length) sets.push({ ...all, extras: ends('min') })
    return sets
  }
  // The frame for a movement is fixed: largest size, widest wings, longest
  // parts. A size change is then visible instead of being zoomed away.
  // Havbris carries its adult wings on another skinned mesh. Sample it
  // and any mounted parts in the same pose used to frame the body.
  function attachments(d, out, step, phase = 0) {
    const point = new T.Vector3()
    d.scene.traverseVisible((item) => {
      if (item === d.mesh || !item.isSkinnedMesh || item.skeleton !== d.mesh.skeleton) return
      const count = item.geometry.attributes.position.count
      const stride = Math.min(step, Math.max(1, Math.floor(count / 300)))
      for (let k = phase % stride; k < count; k += stride) {
        item.getVertexPosition(k, point).applyMatrix4(item.matrixWorld)
        out.push(point.x, point.y, point.z)
      }
    })
  }
  function frame(name, dragon) {
    const both = [name, follows[name]].filter((n) => n && dragon.actions.has(n))
    const all = both.map((n) => {
      const key = `${n}|${choicesIn(dragon.profile, dragon.given)}`
      if (dragon.frames.has(key)) return dragon.frames.get(key)
      const { mesh, mixer, actions, given, even } = dragon
      const current = actions.get(clip) ?? actions.get('idle')
      const time = current.time
      const out = []
      const v = new T.Vector3()
      dragon.even = 1
      unpose(dragon)
      mixer.stopAllAction()
      const action = actions.get(n)
      action.reset().setEffectiveWeight(1).play()
      for (const set of extremes(dragon.profile, given)) {
        give(dragon, set)
        const count = mesh.geometry.attributes.position.count
        const step = Math.max(1, Math.floor(count / 1400))
        for (let i = 0; i < 9; i++) {
          unpose(dragon)
          action.time = (action.getClip().duration * i) / 9
          mixer.update(0)
          pose(dragon)
          if (dragon.owner === 'wyvern' || dragon.owner === 'serpent') attachments(dragon, out, 14, i)
          for (let k = i % step; k < count; k += step) {
            mesh.getVertexPosition(k, v).applyMatrix4(mesh.matrixWorld)
            out.push(v.x, v.y, v.z)
          }
        }
      }
      unpose(dragon)
      mixer.stopAllAction()
      current.reset().setEffectiveWeight(1).play()
      current.time = time
      dragon.even = even
      give(dragon, given)
      mixer.update(0)
      pose(dragon)
      const points = hull(out)
      if (dragon.frames.size > 60) dragon.frames.delete(dragon.frames.keys().next().value)
      dragon.frames.set(key, points)
      return points
    })
    return all.length === 1 ? all[0] : Float32Array.from([...all[0], ...all[1]])
  }
  /** Two known dragons need no room for the largest one. Only for this movement. */
  function outline(d) {
    const out = []
    const v = new T.Vector3()
    const action = d.actions.get(clip) ?? d.actions.get('idle')
    const time = action.time
    const count = d.mesh.geometry.attributes.position.count
    unpose(d)
    d.mixer.stopAllAction()
    action.reset().setEffectiveWeight(1).play()
    for (let i = 0; i < 12; i++) {
      unpose(d)
      action.time = (action.getClip().duration * i) / 12
      d.mixer.update(0)
      pose(d)
      if (d.owner === 'wyvern' || d.owner === 'serpent') attachments(d, out, 9, i)
      for (let k = i % 9; k < count; k += 9) {
        d.mesh.getVertexPosition(k, v).applyMatrix4(d.mesh.matrixWorld)
        out.push(v.x, v.y, v.z)
      }
    }
    unpose(d)
    action.time = time
    d.mixer.update(0)
    pose(d)
    return hull(out)
  }
  let framed = null
  const reframe = () => {
    framed = dragon ? frame(clip, dragon) : null
    if (framed && versus)
      framed =
        versus.mode === 'stack'
          ? Float32Array.from([...outline(dragon), ...outline(versus.dragon)])
          : Float32Array.from([...framed, ...frame(clip, versus.dragon)])
    dirty = true
  }

  // Measuring another clip rewinds the mixer. During a Wyvern crossfade,
  // finish closing the jaw first and only keep the last requested motion.
  let fadingUntil = 0
  let queued = null
  function play(name) {
    if (!dragon || !dragon.actions.has(name)) return
    if (playing && dragon.mixer.time < fadingUntil) {
      queued = name === clip ? null : name
      return
    }
    frame(name, dragon)
    if (versus) frame(name, versus.dragon)
    if (name !== clip) start(name)
    reframe()
  }

  function start(name, { fade = true, at = 0 } = {}) {
    const next = dragon.actions.get(name)
    if (!next) return
    const old = dragon.actions.get(clip)
    queued = null
    fadingUntil = 0
    clip = name
    unpose()
    if (fade && !versus && old && old !== next && playing) {
      next.reset().setEffectiveWeight(1).play()
      next.crossFadeFrom(old, 0.22, false)
      if (dragon.owner === 'wyvern' || dragon.owner === 'serpent') fadingUntil = dragon.mixer.time + 0.22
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

  // Two dragons above each other share one camera, each in half the free height.
  const half = () => {
    const h = canvas.clientHeight
    const top = ((1 - window.top) / 2) * h
    const bottom = ((1 - window.bottom) / 2) * h
    const tall = Math.max(40, (bottom - top - 8) / 2)
    return { top, tall, second: top + tall + 8 }
  }
  // Frames are measured at the largest size. Most dragons are smaller, and the
  // picture is better used by them. It gives way when a dragon grows past this.
  const roomy = () => {
    if (versus?.mode === 'stack') return 1
    const sizes = [0.5, dragon.given?.size ?? 0, versus?.dragon.given.size ?? 0]
    return uniformScale(Math.max(...sizes)) / uniformScale(1)
  }
  const spotFor = (yaw, pitch, aspect, window) => {
    const spotted = fit(framed, yaw, pitch, fov, aspect, window)
    const k = roomy()
    return { ...spotted, distance: spotted.distance * k, position: spotted.position.map((x) => x * k) }
  }
  const lens = () =>
    versus?.mode === 'stack'
      ? {
          window: { left: window.left + 0.02, right: window.right - 0.02, bottom: -0.94, top: 0.9 },
          aspect: canvas.clientWidth / half().tall,
        }
      : { window, aspect }

  function look(dt) {
    if (!framed) return
    const { window, aspect } = lens()
    const quick = jump || reduced
    const near = quick ? 1 : settle(dt, 14)
    seen.yaw += (view.yaw - seen.yaw) * near
    seen.pitch += (view.pitch - seen.pitch) * near
    seen.zoom += (view.zoom - seen.zoom) * near
    const spotted = spotFor(seen.yaw, seen.pitch, aspect, window)
    const slow = quick ? 1 : settle(dt, 7)
    seen.distance += (spotted.distance - seen.distance) * slow
    spot.fromArray(spotted.position)
    seen.at.lerp(spot, slow)
    // Closer in, the camera leans towards the chosen part.
    const back = spot.fromArray(spotted.basis.back)
    camera.position.copy(seen.at)
    if (seen.zoom > 1.001) {
      const goal = new T.Vector3()
      if (aim) goal.copy(aim)
      else goal.set(0, dragon.profile.id === 'baby' ? 1 : dragon.profile.id === 'young' ? 1.4 : 2.4, 0)
      seen.focus.lerp(goal, quick ? 1 : settle(dt, closeTo === 'head' ? 14 : 4))
      const midX = (window.left + window.right) / 2
      const midY = (window.top + window.bottom) / 2
      const depth = seen.at.dot(back) - seen.focus.dot(back)
      const close = depth / seen.zoom
      const ty = Math.tan((fov * Math.PI) / 360) * close
      const right = new T.Vector3(...spotted.basis.right)
      const up = new T.Vector3(...spotted.basis.up)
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
    const height = Math.max(1, spotted.distance)
    lamps.rotation.y = seen.yaw
    rim.position.set(-0.9 * height, 0.8 * height, -0.9 * height)
    fill.position.set(0.8 * height, 0.15 * height, height)
    if (
      Math.abs(view.yaw - seen.yaw) + Math.abs(view.pitch - seen.pitch) + Math.abs(view.zoom - seen.zoom) >
        1e-4 ||
      Math.abs(spotted.distance - seen.distance) > 1e-3 ||
      seen.at.distanceToSquared(new T.Vector3(...spotted.position)) > 1e-6
    )
      dirty = true
  }

  const only = (d) => {
    dragon.wrapper.visible = d === dragon
    if (versus) versus.dragon.wrapper.visible = d !== dragon
    ground(d)
  }
  function render(d, height = canvas.height, plain = clay) {
    d.wrapper.updateMatrixWorld(true)
    d.mesh.skeleton.update()
    call(d, 'beforeRender', { time: dragon.mixer.time, clip, camera, height, clay: plain })
    renderer.render(scene, camera)
  }
  function draw() {
    dragon.dress()
    versus?.dragon.dress()
    if (!versus) {
      only(dragon)
      render(dragon)
      return
    }
    follow()
    const [w, h] = [canvas.clientWidth, canvas.clientHeight]
    renderer.setScissorTest(true)
    if (versus.mode === 'stack') {
      const { top, tall, second } = half()
      camera.aspect = w / tall
      camera.updateProjectionMatrix()
      for (const [d, y] of [
        [dragon, top],
        [versus.dragon, second],
      ]) {
        only(d)
        renderer.setViewport(0, h - y - tall, w, tall)
        renderer.setScissor(0, h - y - tall, w, tall)
        render(d, tall * renderer.getPixelRatio())
      }
      renderer.setViewport(0, 0, w, h)
      camera.aspect = aspect
      camera.updateProjectionMatrix()
    } else {
      const x = Math.round(w * versus.split)
      only(versus.dragon)
      renderer.setScissor(0, 0, x, h)
      render(versus.dragon)
      only(dragon)
      renderer.setScissor(x, 0, w - x, h)
      render(dragon)
    }
    renderer.setScissorTest(false)
    dragon.wrapper.visible = true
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
      const extras = {}
      for (const [id, values] of Object.entries(ease.to.extras))
        extras[id] = Object.fromEntries(
          Object.entries(values).map(([n, v]) => {
            const from = ease.from.extras[id]?.[n]
            return [n, Number.isFinite(v) && Number.isFinite(from) ? mix(from, v) : v]
          }),
        )
      state = {
        ...ease.to,
        extras,
        size: mix(ease.from.size, ease.to.size),
        values: Object.fromEntries(
          Object.entries(ease.to.values).map(([n, v]) => [n, mix(ease.from.values[n], v)]),
        ),
      }
      if (ease.t === 1) ease = null
      shape()
    }
    if (playing && !resting) {
      const action = dragon.actions.get(clip)
      const before = action.time
      repose(dt)
      if (queued && dragon.mixer.time >= fadingUntil) play(queued)
      else if (action.time < before && follows[clip] && dragon.actions.has(follows[clip]))
        start(follows[clip], { fade: false })
      dirty = true
    }
    flash = Math.max(0, flash - dt * 1.6)
    const goal = selected ? (selected.part === 'all' ? 0 : calm ? 0.05 : lit) + (calm ? 0 : flash) : 0
    if (Math.abs(goal - light) > 0.003) {
      light += (goal - light) * (reduced ? 1 : settle(dt, 9))
      dirty = true
    }
    dragon.light.value = light
    if (!dirty) return
    dirty = false
    look(dt)
    draw()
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
    const f = dragon && featureOf(dragon.profile.id, control)
    if (!(vertex >= 0) || f?.type !== 'range') return null
    const { given } = dragon
    const now = valueIn(given, f)
    const half = (f.max - f.min) / 4
    const lo = Math.max(f.min, now - half)
    const hi = Math.min(f.max, now + half)
    const at = (v) => {
      unpose()
      give(dragon, patched(given, f, v))
      pose()
      if (vertex >= dragon.mesh.geometry.attributes.position.count) return { x: NaN, y: NaN }
      return toScreen(place(vertex))
    }
    const a = at(lo)
    const b = at(hi)
    unpose()
    give(dragon, given)
    pose()
    const x = (b.x - a.x) / (hi - lo)
    const y = (b.y - a.y) / (hi - lo)
    const length = Math.hypot(x, y)
    // A point that is gone at one end has no direction.
    return !(length >= 1.5) ? { x: 0, y: -1, length: 0 } : { x: x / length, y: y / length, length }
  }

  /** A light outline of the figure, or of one part, as it stands now. */
  function points(part) {
    const out = []
    const v = new T.Vector3()
    for (let i = 0; i < dragon.region.length; i += part ? 3 : 11) {
      if (part && dragon.region[i] !== part) continue
      place(i, v)
      out.push(v.x, v.y, v.z)
    }
    // Saved portraits must include the tips of fitted crowns and fins.
    // Their skinned vertices are separate from the original body regions.
    if (!part) attachments(dragon, out, 1)
    return out
  }

  /** How far each point travels when a control goes from end to end. */
  function travel(f) {
    const { mesh, moves, given } = dragon
    if (moves.has(f.id)) return moves.get(f.id)
    const out = new Float32Array(mesh.geometry.attributes.position.count)
    // The wing position turns the bones, so the points themselves stay.
    if (f.id === 'wingFold') {
      const p = mesh.geometry.attributes.position
      for (let i = 0; i < p.count; i++) out[i] = Math.abs(p.getZ(i))
    } else {
      give(dragon, patched(given, f, f.min))
      const low = mesh.geometry.attributes.position.array.slice()
      give(dragon, patched(given, f, f.max))
      // The mesh may be another one now than it was at the other end.
      const p = mesh.geometry.attributes.position
      for (let i = 0; i < Math.min(out.length, p.count, low.length / 3); i++)
        out[i] = Math.hypot(
          p.array[i * 3] - low[i * 3],
          p.array[i * 3 + 1] - low[i * 3 + 1],
          p.array[i * 3 + 2] - low[i * 3 + 2],
        )
      give(dragon, given)
    }
    moves.set(f.id, out)
    return out
  }
  /** Where a part changes most, on the side that faces the viewer and inside the picture. */
  function anchor(part, control) {
    const f = dragon && featureOf(dragon.profile.id, control)
    if (part === 'all' || f?.type !== 'range') return -1
    const { region } = dragon
    const far = travel(f)
    let most = 0
    for (let i = 0; i < far.length; i++) if (region[i] === part) most = Math.max(most, far[i])
    if (!most) return -1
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

  const face = (yaw, pitch) => {
    const lap = Math.PI * 2
    view.yaw = yaw + Math.round((view.yaw - yaw) / lap) * lap
    view.pitch = pitch
    drift = 0
  }
  // The outer arc of the coil, both horns and the tip read together on this side.
  const homeYaw = () => (dragon?.owner === 'serpent' ? 2.72 : home)
  const sideOf = (part) =>
    best[part] ?? (dragon && placesOf(dragon.profile.id).find((c) => c.id === part)?.view)
  /** Move in on one part, sized to fit. turn: also walk round to its best side. */
  function focus(part, turn = true) {
    const side = { ...sideOf(part) }
    closeTo = part
    stale = false
    if (!dragon || part === 'all' || !dragon.region.includes(part)) {
      view.zoom = 1
      aim = null
      if (walked) face(homeYaw(), 0.13)
      walked = false
      dirty = true
      return
    }
    if (turn && side.yaw !== undefined) {
      face(side.yaw, side.pitch)
      walked = true
    }
    const { right, up, back } = basis(view.yaw, view.pitch)
    const v = new T.Vector3()
    const box = new T.Box3()
    const span = [Infinity, -Infinity, Infinity, -Infinity]
    for (let i = 0; i < dragon.region.length; i += 2) {
      if (dragon.region[i] !== part) continue
      place(i, v)
      // Of two wings, the one on this side is the one to look at.
      if (part === 'wing' && v.z * back[2] < 0) continue
      box.expandByPoint(v)
      const x = v.x * right[0] + v.y * right[1] + v.z * right[2]
      const y = v.x * up[0] + v.y * up[1] + v.z * up[2]
      span[0] = Math.min(span[0], x)
      span[1] = Math.max(span[1], x)
      span[2] = Math.min(span[2], y)
      span[3] = Math.max(span[3], y)
    }
    const all = spotFor(view.yaw, view.pitch, aspect, window)
    const high = 2 * Math.tan((fov * Math.PI) / 360) * all.distance
    const wide = (high * aspect * (window.right - window.left)) / 2
    const tall = (high * (window.top - window.bottom)) / 2
    const most = Math.min(wide / (span[1] - span[0]), tall / (span[3] - span[2]))
    view.zoom = clamp((share[part] ?? 0.54) * most, 1, part === 'head' ? 2.08 : 2.3)
    aim = box.getCenter(new T.Vector3())
    drift = 0
    dirty = true
  }

  return {
    events,
    view,
    focus,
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
      return !!dragon?.coloured
    },
    get progress() {
      const a = dragon?.actions.get(clip)
      return a ? a.time / a.getClip().duration : 0
    },
    /** Resolves when the dragon is ready to show. Safe to call for several at once. */
    async prepare(id, bytes, texture, files) {
      if (dragons.has(id)) return
      const mine = era
      const made = await build(
        bytes,
        profiles.find((p) => p.id === id),
        texture,
        openFiles(files, () => {
          dirty = true
        }),
      )
      if (dead || mine !== era || dragons.has(id)) return drop(made)
      dragons.set(id, made)
    },
    /** Two figures at a time are enough here. The rest are read again when needed. */
    trim() {
      for (const [id, d] of dragons)
        if (dragons.size > 2 && d !== dragon && d !== versus?.dragon) {
          dragons.delete(id)
          drop(d)
        }
    },
    adopt: (id, made) => dragons.set(id, made),
    ready: (id) => dragons.has(id),
    colored: (id) => !!dragons.get(id)?.color,
    forget() {
      this.against(null)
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
        this.against(null)
        if (dragon) {
          scene.remove(dragon.wrapper)
          unpose()
          dragon.mixer.stopAllAction()
        }
        const changedSide = (next?.owner === 'serpent') !== (dragon?.owner === 'serpent')
        dragon = next || null
        if (changedSide) face(homeYaw(), 0.13)
        contact.visible = !!dragon
        selected = null
        jump = true
        if (dragon) {
          scene.add(dragon.wrapper)
          dragon.part = null
          state = toState(draft)
          if (!dragon.actions.has(clip)) clip = 'idle'
          give(dragon, state)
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
      const to = toState(draft)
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
    /** A small picture of a draft, or of one part of it, drawn on demand. All of them share one pose. */
    picture(draft, part = null, wide = 280, high = 240) {
      if (dragon?.files.waiting) return undefined
      if (!dragon || draft.recipe.profile !== dragon.profile.id) return null
      let missed = false
      const kept = { state, light: dragon.light.value }
      const ratio = renderer.getPixelRatio()
      const size = renderer.getSize(new T.Vector2())
      const eye = { ...seen, at: seen.at.clone(), focus: seen.focus.clone() }
      state = toState(draft)
      const lead = dragon.actions.get(clip)
      const time = lead.time
      const calmly = dragon.actions.get('idle') ?? lead
      unpose()
      dragon.mixer.stopAllAction()
      calmly.reset().setEffectiveWeight(1).play()
      mould()
      dragon.mesh.material = dragon.skin(false)
      if (dragon.files.waiting) missed = true
      dragon.light.value = 0
      only(dragon)
      renderer.setPixelRatio(1)
      renderer.setSize(wide, high, false)
      camera.aspect = wide / high
      camera.updateProjectionMatrix()
      // Closer than the frame for movements, so small differences can be seen.
      const close = part && dragon.region.includes(part)
      const { yaw, pitch } = (close && sideOf(part)) || { yaw: homeYaw(), pitch: 0.13 }
      const near = fit(points(close ? part : null), yaw, pitch, fov, wide / high, {
        left: close ? -0.8 : -0.94,
        right: close ? 0.8 : 0.94,
        bottom: close ? -0.78 : -0.92,
        top: close ? 0.78 : 0.94,
      })
      camera.position.fromArray(near.position)
      camera.rotation.set(-pitch, yaw, 0, 'YXZ')
      camera.updateMatrixWorld()
      // The lamps follow the view. Every picture gets them from the same side.
      lamps.rotation.y = yaw
      render(dragon, high, false)
      const copy = document.createElement('canvas')
      copy.width = wide
      copy.height = high
      const g = copy.getContext('2d')
      const sky = g.createLinearGradient(0, 0, 0, high)
      sky.addColorStop(0, '#e4f4ff')
      sky.addColorStop(1, '#a4d2f7')
      g.fillStyle = sky
      g.fillRect(0, 0, wide, high)
      g.drawImage(canvas, 0, 0)
      Object.assign(seen, eye)
      state = kept.state
      dragon.light.value = kept.light
      renderer.setPixelRatio(ratio)
      renderer.setSize(size.x, size.y, false)
      camera.aspect = aspect
      camera.updateProjectionMatrix()
      unpose()
      dragon.mixer.stopAllAction()
      lead.reset().setEffectiveWeight(1).play()
      lead.time = time
      mould()
      step(0)
      // Its colours were still being read, so it is asked for again.
      return missed ? undefined : copy.toDataURL('image/jpeg', 0.84)
    },
    /**
     * A second dragon: { draft, mode }. wipe shows it to the left of a line, at
     * the same place. stack shows it below, with the same camera and light. even:
     * both are shown equally tall.
     */
    against(other) {
      // Finish a glide, so both sides show what the settings say.
      if (ease) {
        state = ease.to
        ease = null
        shape()
      }
      if (versus && (!other || versus.id !== other.draft.recipe.profile)) {
        scene.remove(versus.dragon.wrapper)
        if (versus.dragon.twin) drop(versus.dragon)
        else {
          unpose(versus.dragon)
          versus.dragon.mixer.stopAllAction()
          versus.dragon.even = 1
        }
        versus = null
        if (dragon) dragon.wrapper.visible = true
        reframe()
      }
      if (!other || !dragon) return !other
      const id = other.draft.recipe.profile
      if (!versus) {
        const d = id === dragon.profile.id ? dragon.spare() : dragons.get(id)
        if (!d) return false
        versus = { id, dragon: d, split: 0.5 }
        scene.add(d.wrapper)
      }
      versus.mode = other.mode
      const high = (d) => frame('idle', d).reduce((most, y, i) => (i % 3 === 1 ? Math.max(most, y) : most), 0)
      const tall = (d) => high(d) * uniformScale(d.given.size)
      give(versus.dragon, toState(other.draft))
      versus.dragon.even = other.even ? tall(dragon) / tall(versus.dragon) : 1
      give(versus.dragon, toState(other.draft))
      follow()
      reframe()
      return true
    },
    split(at) {
      if (versus) versus.split = clamp(at, 0, 1)
      dirty = true
    },
    get versus() {
      return (
        versus && {
          mode: versus.mode,
          even: versus.dragon.even !== 1,
          split: versus.split,
          id: versus.id,
          ...half(),
        }
      )
    },
    clay(on) {
      clay = on
      for (const d of [dragon, versus?.dragon]) if (d) d.mesh.material = d.skin(on)
      dirty = true
    },
    select(part, vertex = -1, control) {
      const changed = selected?.part !== part
      selected =
        part && dragon ? { part, control, vertex: vertex >= 0 ? vertex : anchor(part, control) } : null
      // A colour has no point of its own. The view stays on the part.
      if (selected && vertex < 0 && (changed || selected.vertex >= 0))
        aim = selected.vertex < 0 ? null : place(selected.vertex)
      if (dragon && changed) {
        dragon.part = selected ? part : null
        flash = selected ? 0.75 : 0
      }
      dirty = true
      return selected?.vertex ?? -1
    },
    touch,
    direction,
    /** After a finished change: look at the part again if it is another one now. */
    refocus() {
      if (!stale) return
      stale = false
      if (closeTo && closeTo !== 'all' && view.zoom > 1.001) focus(closeTo, false)
    },
    /** Features the model itself holds back right now, so the page can say so. */
    get notes() {
      return (dragon?.added ?? []).flatMap(([, m]) => m.notes?.() ?? [])
    },
    get held() {
      const out = []
      for (const [id, m] of dragon?.added ?? [])
        try {
          for (const k of m.limited?.() ?? []) out.push(`${id}/${k}`)
        } catch (e) {
          console.error(`Dragon Creator: ${id}`, e)
        }
      return out
    },
    /** The middle of a part, or of the whole dragon, across the screen. */
    middle(part) {
      if (!dragon) return 0
      const flat = points(dragon.region.includes(part) ? part : null)
      let [l, r] = [Infinity, -Infinity]
      for (let i = 0; i < flat.length; i += 3) {
        const { x } = toScreen(new T.Vector3(flat[i], flat[i + 1], flat[i + 2]))
        l = Math.min(l, x)
        r = Math.max(r, x)
      }
      return (l + r) / 2
    },
    where(vertex) {
      return dragon && vertex >= 0 ? toScreen(place(vertex)) : null
    },
    play,
    rest(on) {
      resting = on
    },
    run(on) {
      playing = on
      if (!on && queued) play(queued)
      if (dragon && !on) start(clip, { fade: false, at: dragon.actions.get(clip).time })
      dirty = true
    },
    seek(part) {
      if (!dragon) return
      if (queued) {
        start(queued, { fade: false })
        reframe()
      }
      const a = dragon.actions.get(clip)
      start(clip, { fade: false, at: clamp(part, 0, 0.9999) * a.getClip().duration })
    },
    turn(dx, dy) {
      walked = false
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
      closeTo = null
    },
    zoom(to) {
      closeTo = null
      view.zoom = clamp(to, 1, 4)
      dirty = true
    },
    home() {
      face(homeYaw(), 0.13)
      walked = false
      view.zoom = 1
      dirty = true
    },
    /** area: the free part of the picture in CSS pixels. */
    resize(width, height, area, ratio = 1) {
      const key = JSON.stringify([width, height, area, ratio])
      if (!width || !height || key === measured) return
      measured = key
      const size = JSON.stringify([width, height, ratio])
      if (size !== sized) {
        renderer.setPixelRatio(Math.min(2, ratio))
        renderer.setSize(width, height, false)
      }
      const fresh = size !== sized
      sized = size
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
      if (fresh) step(0)
    },
    /** Skip the easing: one frame with the camera and the marking at rest. */
    still() {
      jump = dirty = true
      flash = drift = 0
      if (ease) ease.t = 1
      light = selected && selected.part !== 'all' ? lit : 0
      step(0)
    },
    /** For tests: a frame with an exact step, and the numbers behind it. */
    step(dt) {
      dirty = true
      step(dt)
    },
    inspect: () => ({ dragon, camera, renderer, canvas, state, versus, live: dragons.size }),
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
  d.bare()
  for (const [, m] of d.added.toReversed()) m.dispose?.()
  d.controller.dispose()
  d.mixer.stopAllAction()
  d.mixer.uncacheRoot(d.scene)
  // A twin borrows its colours from the first figure.
  if (!d.twin) {
    const fitted = d.scene.getObjectByName('Fitted')
    if (fitted?.isSkinnedMesh) {
      fitted.geometry.dispose()
      if (fitted.material.map && fitted.material.map !== d.color?.map) {
        fitted.material.map.image?.close?.()
        fitted.material.map.dispose()
      }
      fitted.material.dispose()
      if (fitted.skeleton !== d.mesh.skeleton) fitted.skeleton.dispose()
    }
    d.color?.map?.image?.close?.()
    d.color?.map?.dispose()
    d.files.dispose()
  }
  d.color?.dispose()
  d.clay.dispose()
  d.mesh.geometry.dispose()
  d.mesh.skeleton.dispose()
}
