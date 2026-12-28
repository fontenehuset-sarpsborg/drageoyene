// Material extension for Classic adult-parts. Both coats use the same
// longitudinal and circular coordinates. W identifies the surface.
// The horn shader is versioned with PR 66. Fail early if a hook changes.
import { Vector2 } from 'three'
import { finishes, hornSkin, paint, textures, updateFinish } from '../classic-horn-finish/index.mjs'
import { bindManedClassic } from '../classic-manes/index.mjs'
import { manePath, paintMane } from './index.mjs'

export function bindColouredClassic(mesh, profile) {
  const body = bindManedClassic(mesh, profile)
  function writePath() {
    const g = mesh.geometry,
      map = g.attributes.hornPath
    if (map?.itemSize !== 4) throw new Error('Missing Classic horn coordinates')
    const path = manePath(g)
    for (let j = 10547; j < 12203; j++) map.setXYZW(j, path.getX(j), path.getY(j), path.getZ(j), 2)
    map.needsUpdate = true
  }
  try {
    writePath()
  } catch (e) {
    body.dispose()
    throw e
  }
  function load(recipe) {
    const old = body.horns.id
    const result = body.horns.load(recipe)
    if (old !== body.horns.id) writePath()
    return result
  }
  const horns = Object.freeze({
    get id() {
      return body.horns.id
    },
    snapshot: body.horns.snapshot,
    load,
    select(id) {
      return load({ ...body.horns.snapshot(), id })
    },
    resize(length, spread) {
      return load({ ...body.horns.snapshot(), length, spread })
    },
  })
  return Object.freeze({
    ...body,
    horns,
    selectWing(id) {
      const old = mesh.geometry
      try {
        body.selectWing(id)
      } finally {
        if (old !== mesh.geometry) writePath()
      }
    },
  })
}

export function pigments(key, colors, horn) {
  const pair = finishes.find((f) => f.key === horn)
  if (!pair) throw new RangeError('Invalid horn finish')
  return { mane: paintMane(key, colors), horn: paint(pair.key, pair.colors) }
}
export function loadCoats(pixels) {
  const horn = textures(pixels.horn)
  let mane
  try {
    mane = textures(pixels.mane)
  } catch (e) {
    horn.dispose()
    throw e
  }
  return {
    horn,
    mane,
    dispose() {
      horn.dispose()
      mane.dispose()
    },
  }
}
export function updateMane(material, coats, roughness = 0, relief = 1) {
  const m = material?.userData?.mane
  if (!m || !coats?.mane?.pigment || !coats.mane.relief) throw new RangeError('Missing Classic mane coat')
  if (
    !Number.isFinite(roughness) ||
    Math.abs(roughness) > 0.5 ||
    !Number.isFinite(relief) ||
    relief < 0 ||
    relief > 1.6
  )
    throw new RangeError('Invalid mane finish settings')
  updateFinish(material, coats.horn)
  m.pigment.value = coats.mane.pigment
  m.relief.value = coats.mane.relief
  m.finish.value.set(roughness, relief)
}
export function maneSkin(i, maps, layers, mode, coats) {
  const m = hornSkin(i, maps, layers, mode, coats.horn)
  const base = m.onBeforeCompile,
    key = m.customProgramCacheKey()
  const state = { pigment: { value: null }, relief: { value: null }, finish: { value: new Vector2() } }
  m.userData.mane = state
  updateMane(m, coats)
  m.customProgramCacheKey = () => `${key}-mane-1`
  m.onBeforeCompile = (s, renderer) => {
    base(s, renderer)
    Object.assign(s.uniforms, {
      manePigment: state.pigment,
      maneDetail: state.relief,
      maneFinish: state.finish,
    })
    const replace = (old, value) => {
      if (!s.fragmentShader.includes(old)) throw new Error('Unsupported Classic shader hook')
      s.fragmentShader = s.fragmentShader.replace(old, value)
    }
    replace(
      'bool hornFace=vHornPath.w>.5;',
      `
   bool hornFace=vHornPath.w>.5;
   bool maneFace=vHornPath.w>1.5;
   vec2 coatFinish=maneFace?maneFinish:hornFinish;
  `,
    )
    for (const [horn, mane] of [
      ['hornPigment', 'manePigment'],
      ['hornDetail', 'maneDetail'],
    ]) {
      const sample = `textureGrad(${horn},coords,sx,sy)`
      replace(sample, `(maneFace?textureGrad(${mane},coords,sx,sy):${sample})`)
    }
    replace('hornFinish.x', 'coatFinish.x')
    replace('hornFinish.y', 'coatFinish.y')
    s.fragmentShader = `uniform sampler2D manePigment,maneDetail;uniform vec2 maneFinish;\n${s.fragmentShader}`
  }
  return m
}
