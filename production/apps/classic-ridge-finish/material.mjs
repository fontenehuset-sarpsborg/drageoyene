import { Vector2 } from 'three'
import { textures } from '../classic-horn-finish/index.mjs'
import { styles as manes } from '../classic-mane-finish/index.mjs'
import { pigments as basePixels, loadCoats as loadBase, maneSkin } from '../classic-mane-finish/material.mjs'
import { bindRidgedClassic } from '../classic-ridges/index.mjs'
import { paintRidge, styles } from './index.mjs'

// One attribute is shared with horns and mane. The longitudinal parameter
// is fixed in the rest mesh. The circle lives in two channels until shading
// so interpolation across the last sector never crosses a texture seam.
const start = 12203,
  count = 14 * 128
function ridgePath() {
  const out = new Float32Array(4 * count)
  for (let i = 0; i < 14; i++) {
    const shift = [0, 0.023, -0.019, 0.009, -0.022, 0.016, 0.014, -0.013, 0.021, -0.019][i >= 10 ? i - 4 : i]
    function write(j, r, k) {
      const theta = 2 * Math.PI * ((k % 8) / 8 + shift)
      out.set(
        [[0, 0.218, 0.563, 0.839, 1][r], r === 4 ? 0 : Math.cos(theta), r === 4 ? 0 : Math.sin(theta), 3],
        (128 * i + j) * 4,
      )
    }
    for (let k = 0; k < 8; k++) {
      let j = k * 15
      for (let h = 0; h < 3; h++) {
        write(j++, h, k)
        write(j++, h, k + 1)
        write(j++, h + 1, k + 1)
        write(j++, h + 1, k)
      }
      write(j++, 3, k)
      write(j++, 3, k + 1)
      write(j, 4, 0)
      write(120 + k, 0, 7 - k)
    }
  }
  return out
}
const band = ridgePath()
export function bindFinishedRidges(mesh, profile) {
  const body = bindRidgedClassic(mesh, profile)
  function attach() {
    const attr = mesh.geometry.attributes.hornPath
    if (attr?.itemSize !== 4 || attr.count < start + count) throw new Error('Incorrect Classic finish layout')
    attr.array.set(band, 4 * start)
    attr.needsUpdate = true
  }
  try {
    attach()
  } catch (e) {
    body.dispose()
    throw e
  }
  const load = (recipe) => {
    const before = body.horns.id
    try {
      return body.horns.load(recipe)
    } finally {
      if (before !== body.horns.id) attach()
    }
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
        if (mesh.geometry !== old) attach()
      }
    },
  })
}
export function pigments(key, colors, horn, mane) {
  const style = styles.find((s) => s.key === key)
  if (!style) throw new RangeError('Unknown ridge finish')
  const hair = manes.find((s) => s.key === (mane ?? style.mane))
  if (!hair) throw new RangeError('Unknown mane finish')
  return { ...basePixels(hair.key, hair.colors, horn ?? style.horn), ridge: paintRidge(key, colors) }
}
export function loadCoats(pixels) {
  const base = loadBase(pixels)
  try {
    const ridge = textures(pixels.ridge)
    return {
      ...base,
      ridge,
      dispose() {
        base.dispose()
        ridge.dispose()
      },
    }
  } catch (e) {
    base.dispose()
    throw e
  }
}
// Pass just {ridge} for an isolated edit, or all three surfaces for a preset.
// Neither operation resets the finish sliders of the other two surfaces.
export function updateRidge(material, coats, roughness = 0, relief = 1) {
  const flags = material?.userData
  if (
    !Number.isFinite(roughness) ||
    Math.abs(roughness) > 0.5 ||
    !Number.isFinite(relief) ||
    relief < 0 ||
    relief > 1.6
  )
    throw new RangeError('Invalid ridge surface settings')
  const fields = ['ridge', 'horn', 'mane'].filter((x) => x === 'ridge' || Object.hasOwn(coats ?? {}, x))
  for (const x of fields)
    if (!flags?.[x]?.finish || !coats?.[x]?.pigment?.isTexture || !coats[x].relief?.isTexture)
      throw new RangeError(`Missing Classic ${x} finish`)
  for (const x of fields) {
    flags[x].pigment.value = coats[x].pigment
    flags[x].relief.value = coats[x].relief
  }
  flags.ridge.finish.value.set(roughness, relief)
}
export function ridgeSkin(i, maps, layers, mode, coats) {
  const m = maneSkin(i, maps, layers, mode, coats)
  const base = m.onBeforeCompile,
    key = m.customProgramCacheKey()
  const s = { pigment: { value: null }, relief: { value: null }, finish: { value: new Vector2() } }
  m.userData.ridge = s
  try {
    updateRidge(m, coats)
  } catch (e) {
    m.dispose()
    throw e
  }
  m.customProgramCacheKey = () => `${key}-ridge-1`
  m.onBeforeCompile = (shader, renderer) => {
    base(shader, renderer)
    const replace = (a, b) => {
      if (!shader.fragmentShader.includes(a)) throw new Error('Unsupported Classic surface hook')
      shader.fragmentShader = shader.fragmentShader.replace(a, b)
    }
    Object.assign(shader.uniforms, { ridgePigment: s.pigment, ridgeDetail: s.relief, ridgeFinish: s.finish })
    replace(
      'vec2 coatFinish=maneFace?maneFinish:hornFinish;',
      `
   bool ridgeFace=vHornPath.w>2.5;
   vec2 coatFinish=ridgeFace?ridgeFinish:(maneFace?maneFinish:hornFinish);
  `,
    )
    for (const name of ['Pigment', 'Detail']) {
      const src = `textureGrad(mane${name},coords,sx,sy)`
      replace(src, `(ridgeFace?textureGrad(ridge${name},coords,sx,sy):${src})`)
    }
    shader.fragmentShader = `uniform sampler2D ridgePigment,ridgeDetail;uniform vec2 ridgeFinish;\n${shader.fragmentShader}`
  }
  return m
}
