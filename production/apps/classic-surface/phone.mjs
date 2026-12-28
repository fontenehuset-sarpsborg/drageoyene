// Measured RAF intervals only. Drive this runner in place of the viewer loop.
import * as T from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { bindMantle, presets } from '../classic-mantle/index.mjs'
import { skin } from './material.mjs'
import { FrameMeter } from './meter.mjs'

export const shapes = ['agile', 'balanced', 'heavy']
export function lights(scene) {
  scene.add(new T.HemisphereLight(0xfffaff, 0xd2e2ff, 1.48))
  for (const [x, y, z, color, intensity] of [
    [1.35, 2.1, 1.4, 0xffeee4, 2.23],
    [-1.2, 1.6, -1.8, 0xddecff, 3.6],
    [-1, 0.3, 1.6, 0xd7f2ff, 0.65],
  ]) {
    const lamp = new T.DirectionalLight(color, intensity)
    lamp.position.set(x, y, z)
    scene.add(lamp)
  }
}
export function createFlock(file, profile, paint, layers) {
  const scene = new T.Scene(),
    actors = []
  const width = 780,
    height = 1688
  const camera = new T.OrthographicCamera(-390 / 47, 390 / 47, 844 / 47, -844 / 47, 0.1, 100)
  camera.position.z = 30
  lights(scene)
  const clip = file.animations.find((c) => c.name === 'flight')
  for (let i = 0; i < 10; i++) {
    const copy = clone(file.scene),
      mesh = copy.getObjectByName('body')
    const shape = shapes[(i + 1) % 3]
    const ctl = bindMantle(mesh, profile)
    ctl.apply(presets[shape])
    const mixer = new T.AnimationMixer(copy)
    mixer.clipAction(clip).play()
    const g = new T.Group()
    g.add(copy)
    g.rotation.set((8 * Math.PI) / 180, (-28 * Math.PI) / 180, 0)
    g.position.set((((i % 2) - 0.5) * 390) / 47 - 0.38, ((2 - Math.floor(i / 2)) * 337.6) / 47 - 3.47, 0)
    scene.add(g)
    const base = skin(i, paint[i], null, 'paint'),
      full = skin(i, paint[i], layers[shape], 'scales')
    mesh.material = base
    mesh.frustumCulled = false
    actors.push({ mesh, ctl, mixer, base, full, phase: (i * clip.duration) / 10 })
  }
  return {
    width,
    height,
    scene,
    camera,
    actors,
    pose(mode, seconds) {
      for (const a of actors) {
        a.mesh.material = mode === 'paint' ? a.base : a.full
        a.ctl.beforePose()
        a.mixer.setTime(seconds + a.phase)
        a.ctl.afterPose()
      }
    },
    dispose() {
      for (const { mesh, ctl, mixer, base, full } of actors) {
        mixer.stopAllAction()
        ctl.dispose()
        mesh.skeleton.dispose()
        base.dispose()
        full.dispose()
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
    if (gl.isContextLost() || gl.drawingBufferWidth !== 780 || gl.drawingBufferHeight !== 1688)
      throw new Error('Testen ble avbrutt fordi 3D-visningen endret seg.')
  }
  valid()
  const aa = !!gl.getContextAttributes()?.antialias
  const schedule = long ? ['scales'] : ['paint', 'scales', 'scales', 'paint']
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
  // Upload maps, compile both variants, then warm every round independently.
  if (!long) render('paint', 0)
  render('scales', 0)
  if (!renderer.info.programs?.length || gl.getError() !== gl.NO_ERROR)
    throw new Error('3D-klargjøring feilet. Prøv i en vanlig nettleser.')
  return function frame(stamp) {
    if (!Number.isFinite(stamp) || stamp <= previous || stamp - previous >= 10000)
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
export function report({ rounds, aa, long }) {
  const f = (x) => x.toFixed(1).replace('.', ',')
  const summary = [
    'Classic B · Skjell og mønstre · mobiltest 5.0 · bc06e87e',
    `780 × 1688 · 1K · utjevning ${aa ? 'på' : 'av'} · 10 i flukt · 10 tegnekall`,
    '3 Smidig · 4 Balansert · 3 Kraftig · Klassisk · muskelspill på · uten effekter',
    long
      ? '5 min med ekstra skjell · 3,6 s oppvarming'
      : 'Mønster → Skjell → Skjell → Mønster · 3,6 s oppvarming + 26,4 s måling per runde',
  ]
  function line(label, m, r = FrameMeter.aggregate(m)) {
    return `${label} · ${f(r.seconds)} s · ${f(r.fps)} bilder/s · 95 % innen ${f(r.p95)} ms · 99 % innen ${f(r.p99)} ms · ${r.over50} av ${r.frames} over 50 ms · maks ${f(r.max)} ms`
  }
  for (const mode of ['paint', 'scales']) {
    const a = rounds.filter((r) => r.mode === mode).map((r) => r.meter)
    if (a.length) summary.push(line(mode === 'paint' ? 'Mønster' : 'Med ekstra skjell', a))
  }
  if (!long) for (const [i, r] of rounds.entries()) summary.push(line(`Runde ${i + 1}`, [r.meter]))
  if (long)
    for (const [i, r] of rounds[0].meter.minutes().entries()) summary.push(line(`Minutt ${i + 1}`, null, r))
  return summary.join('\n')
}
