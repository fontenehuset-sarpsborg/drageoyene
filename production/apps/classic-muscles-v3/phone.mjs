// 6.0 keeps the 5.0 camera, lights, layout and clock. Only muscle flex
// changes across rounds. Every dragon keeps its shape, flight and scales.
import * as T from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { FrameMeter } from '../classic-surface/meter.mjs'
import { lights } from '../classic-surface/phone.mjs'
import { bindShape, presets } from './index.mjs'
import { skin, updateSurface } from './surface.mjs'

export { lights }
export const shapes = Object.freeze(['agile', 'balanced', 'heavy'])
function build(name, values) {
  return Object.freeze({ name, values: Object.freeze({ ...presets.balanced, ...values }) })
}
// Pattern order 0–9, also used in the single-dragon viewer.
export const lineup = Object.freeze([
  build('Balansert', presets.balanced),
  build('Kraftig', presets.heavy),
  build('Smidig', presets.agile),
  build('Brede skuldre', {
    chest: 0.32,
    shoulders: 0.94,
    neck: 0.17,
    back: 0.54,
    forearms: 0.54,
    thighs: -0.15,
  }),
  build('Lettbygd', {
    chest: -0.45,
    shoulders: -0.33,
    neck: -0.63,
    back: -0.28,
    forearms: -0.24,
    thighs: 0.18,
  }),
  build('Sterke bakbein', {
    chest: -0.2,
    shoulders: -0.33,
    neck: -0.25,
    back: 0.23,
    forearms: -0.41,
    thighs: 0.92,
  }),
  build('Kraftig nakke', {
    chest: 0.27,
    shoulders: 0.16,
    neck: 0.94,
    back: 0.25,
    forearms: -0.1,
    thighs: 0.27,
  }),
  build('Bred rygg', { chest: 0.2, shoulders: 0.43, neck: -0.29, back: 0.96, forearms: 0.16, thighs: 0.43 }),
  build('Dypt bryst', { chest: 0.91, shoulders: 0.16, neck: 0.4, back: 0.37, forearms: 0.32, thighs: 0.1 }),
  build('Sterke forbein', {
    chest: 0.08,
    shoulders: 0.45,
    neck: 0.06,
    back: -0.11,
    forearms: 0.96,
    thighs: -0.33,
  }),
])
const width = 780,
  height = 1688
function checkTextures(group) {
  for (const id of shapes) {
    const map = group?.[id]
    if (!map?.isTexture || map.image?.width !== 1024 || map.image.height !== 1024)
      throw new Error('Mobiltesten krever alle mønstre og skjell i 1K.')
  }
}
export function createFlock(file, profile, paint, layers) {
  const clip = file.animations.find((c) => c.name === 'flight')
  if (
    !clip ||
    paint?.length !== lineup.length ||
    new Set(paint.map((m) => m?.balanced)).size !== lineup.length
  )
    throw new Error('Mobiltesten krever flukt og ti forskjellige mønstre.')
  checkTextures(layers)
  for (const triple of paint) checkTextures(triple)
  const scene = new T.Scene(),
    actors = []
  const camera = new T.OrthographicCamera(-390 / 47, 390 / 47, 844 / 47, -844 / 47, 0.1, 100)
  camera.position.z = 30
  lights(scene)
  for (const [i, entry] of lineup.entries()) {
    const copy = clone(file.scene),
      mesh = copy.getObjectByName('body')
    const ctl = bindShape(mesh, profile)
    ctl.apply(entry.values)
    mesh.material = skin(i, paint[i], layers, 'scales')
    updateSurface(mesh.material, ctl.snapshot().values)
    mesh.frustumCulled = false
    const mixer = new T.AnimationMixer(copy)
    mixer.clipAction(clip).play()
    const g = new T.Group()
    g.add(copy)
    g.rotation.set((8 * Math.PI) / 180, (-28 * Math.PI) / 180, 0)
    g.position.set((((i % 2) - 0.5) * 390) / 47 - 0.38, ((2 - Math.floor(i / 2)) * 337.6) / 47 - 3.47, 0)
    scene.add(g)
    actors.push({ mesh, ctl, mixer, phase: (i * clip.duration) / lineup.length })
  }
  let active = 'flex'
  return {
    width,
    height,
    scene,
    camera,
    actors,
    pose(mode, seconds) {
      if (mode !== active) {
        if (mode !== 'flex' && mode !== 'steady') throw new RangeError('Ukjent testmodus.')
        for (const a of actors) a.ctl.apply({ flex: mode === 'flex' ? 1 : 0 })
        active = mode
      }
      for (const a of actors) {
        a.ctl.beforePose()
        a.mixer.setTime(seconds + a.phase)
        a.ctl.afterPose()
      }
    },
    dispose() {
      for (const { mesh, ctl, mixer } of actors) {
        mixer.stopAllAction()
        ctl.dispose()
        mesh.skeleton.dispose()
        mesh.material.dispose()
      }
    },
  }
}
export function startTest(renderer, flock, long = false) {
  if (!renderer.isWebGLRenderer) throw new Error('Mobiltesten krever WebGL 2.')
  renderer.setPixelRatio(1)
  renderer.setSize(flock.width, flock.height, false)
  renderer.sortObjects = false
  const gl = renderer.getContext()
  function valid() {
    if (gl.isContextLost() || gl.drawingBufferWidth !== width || gl.drawingBufferHeight !== height)
      throw new Error('Testen ble avbrutt fordi 3D-visningen endret seg.')
    if (gl.getError() !== gl.NO_ERROR) throw new Error('Grafikkfeil. Start testen på nytt.')
  }
  valid()
  const aa = !!gl.getContextAttributes()?.antialias
  const schedule = long ? ['flex'] : ['steady', 'flex', 'flex', 'steady']
  const duration = long ? 300000 : 26400,
    warm = 3600
  const rounds = schedule.map((mode) => ({ mode, meter: new FrameMeter(duration) }))
  let index = 0,
    start,
    origin,
    previous
  function render(mode, t) {
    flock.pose(mode, t)
    renderer.render(flock.scene, flock.camera)
    if (renderer.info.render.calls !== 10 || renderer.info.render.triangles !== 211060)
      throw new Error('Ikke alle ti dragene ble tegnet. Start på nytt.')
  }
  // Upload all textures before starting the first warm-up.
  render(schedule[0], 0)
  valid()
  if (!renderer.info.programs?.length) throw new Error('3D-klargjøring feilet. Prøv i en vanlig nettleser.')
  return function frame(stamp) {
    if (index === rounds.length) throw new Error('Testen er ferdig.')
    if (!Number.isFinite(stamp) || stamp < 0 || stamp <= previous || stamp - previous >= 10000)
      throw new Error('Testen mistet bildetiden. Start på nytt.')
    previous = stamp
    const trial = rounds[index]
    start ??= stamp
    const ready = stamp - start >= warm
    if (ready) {
      origin ??= stamp
      if (trial.meter.tick(stamp)) {
        valid()
        index++
        start = undefined
        origin = undefined
        if (index === rounds.length) return { done: true, rounds, aa, long }
        return { progress: index / rounds.length, round: index + 1, mode: rounds[index].mode, warming: true }
      }
    }
    const elapsed = ready ? stamp - origin : stamp - start
    render(trial.mode, ((ready ? warm : 0) + elapsed) / 1000)
    return {
      progress: (index + (ready ? warm + elapsed : elapsed) / (duration + warm)) / rounds.length,
      round: index + 1,
      mode: trial.mode,
      warming: !ready,
    }
  }
}
function label(mode) {
  return mode === 'flex' ? 'Med muskelspill' : 'Uten muskelspill'
}
export function report({ rounds, aa, long }) {
  const f = (x) => x.toFixed(1).replace('.', ',')
  const summary = [
    'Classic · Muskler 3.0 · mobiltest 6.0',
    `780 × 1688 · 1K · utjevning ${aa ? 'på' : 'av'} · 10 i flukt · 10 tegnekall`,
    '10 kroppsformer · 10 mønstre med skjell · klassiske vinger · fire deler · uten effekter',
    long
      ? '5 min med muskelspill · 3,6 s oppvarming'
      : 'Muskelspill av → på → på → av · 3,6 s oppvarming + 26,4 s måling per runde',
  ]
  function line(name, r) {
    return `${name} · ${f(r.seconds)} s · ${f(r.fps)} bilder/s · 95 % innen ${f(r.p95)} ms · 99 % innen ${f(r.p99)} ms · ${r.over50} av ${r.frames} over 50 ms · maks ${f(r.max)} ms`
  }
  for (const mode of ['steady', 'flex']) {
    const meters = rounds.filter((r) => r.mode === mode).map((r) => r.meter)
    if (meters.length) summary.push(line(label(mode), FrameMeter.aggregate(meters)))
  }
  if (long) {
    for (const [i, r] of rounds[0].meter.minutes().entries()) summary.push(line(`Minutt ${i + 1}`, r))
  } else {
    for (const [i, r] of rounds.entries())
      summary.push(line(`Runde ${i + 1} · ${label(r.mode)}`, r.meter.stats()))
  }
  return summary.join('\n')
}
