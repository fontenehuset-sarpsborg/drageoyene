import { ClampToEdgeWrapping, Vector2 } from 'three'
import { textures } from '../classic-horn-finish/index.mjs'
import {
  pigments as basePixels,
  loadCoats as loadBase,
  ridgeSkin,
} from '../classic-ridge-finish/material.mjs'
import { bindTippedClassic } from '../classic-tailtips/index.mjs'
import { count, first, seam } from '../classic-tailtips/sculpt.mjs'
import { paintTip, styles } from './index.mjs'

// A single continuous projection across forks in the rest mesh. Retain a
// little depth for the edges. The duplicate socket ring belongs to the tip,
// its coincident body vertices must never inherit the material.
function project({ position: p, hornPath: path }) {
  if (path?.itemSize !== 4 || path.count < seam + 12) throw new Error('Invalid Classic tip layout')
  const visit = (fn) => {
    for (let i = first; i < first + count; i++) fn(i)
    for (let i = seam; i < seam + 12; i++) fn(i)
  }
  const u = (i) => p.getX(i) + 0.16 * p.getZ(i)
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity
  visit((i) => {
    const x = u(i),
      y = p.getY(i)
    x0 = Math.min(x0, x)
    x1 = Math.max(x1, x)
    y0 = Math.min(y0, y)
    y1 = Math.max(y1, y)
  })
  if (!(x1 > x0 && y1 > y0)) throw new Error('Invalid Classic tip extents')
  // Project onto the contour of the original socket only on part changes.
  // Z carries the angle along the half-ring, mirrored on the opposite side.
  const center = (p.getX(seam) + p.getX(seam + 6)) / 2
  const radius = p.getX(seam) - center
  visit((i) => {
    const t = Math.acos(Math.max(-1, Math.min(1, (p.getX(i) - center) / radius))) / Math.PI
    path.setXYZW(i, (u(i) - x0) / (x1 - x0), (p.getY(i) - y0) / (y1 - y0), t, 4)
  })
  path.needsUpdate = true
}

export function bindFinishedTips(mesh, profile) {
  const body = bindTippedClassic(mesh, profile)
  const attach = () => project(mesh.geometry.attributes)
  try {
    attach()
  } catch (e) {
    body.dispose()
    throw e
  }
  // Horn swaps can rewrite the entire attribute, wings replace the clone,
  // and the final row of plates can change the lean of the tip.
  const refresh =
    (fn) =>
    (...args) => {
      const { hornPath, position } = mesh.geometry.attributes
      const version = position.version,
        oldPath = hornPath.version
      try {
        return fn(...args)
      } finally {
        const a = mesh.geometry.attributes
        if (
          a.hornPath !== hornPath ||
          oldPath !== hornPath.version ||
          position !== a.position ||
          version !== position.version
        )
          attach()
      }
    }
  const wrap = (part) =>
    Object.freeze({
      get id() {
        return part.id
      },
      snapshot: part.snapshot,
      select: refresh(part.select),
      load: refresh(part.load),
      resize: refresh(part.resize),
    })
  return Object.freeze({
    ...body,
    tip: wrap(body.tip),
    ridge: wrap(body.ridge),
    horns: wrap(body.horns),
    selectWing: refresh(body.selectWing),
  })
}
export function pigments(key, colors, horn, mane, ridge) {
  const s = styles.find((x) => x.key === key)
  if (!s) throw new RangeError('Unknown Classic tip finish')
  const tip = paintTip(key, colors)
  return { ...basePixels(ridge ?? s.ridge, undefined, horn ?? s.horn, mane ?? s.mane), tip }
}
export function loadCoats(pixels) {
  const base = loadBase(pixels)
  try {
    const tip = textures(pixels.tip)
    return {
      ...base,
      tip,
      dispose() {
        base.dispose()
        tip.dispose()
      },
    }
  } catch (e) {
    base.dispose()
    throw e
  }
}
export function updateTip(material, coats, roughness = 0, relief = 1) {
  const flags = material?.userData
  if (
    !Number.isFinite(roughness) ||
    Math.abs(roughness) > 0.5 ||
    !Number.isFinite(relief) ||
    relief < 0 ||
    relief > 1.6
  )
    throw new RangeError('Invalid tip surface settings')
  const fields = ['tip', 'horn', 'mane', 'ridge'].filter((x) => x === 'tip' || Object.hasOwn(coats ?? {}, x))
  for (const x of fields)
    if (!flags?.[x]?.finish || !coats?.[x]?.pigment?.isTexture || !coats[x].relief?.isTexture)
      throw new RangeError(`Missing Classic ${x} finish`)
  // Unlike the circular horn map, the two edges of this map are distinct.
  for (const map of [coats.tip.pigment, coats.tip.relief]) {
    if (map.wrapS !== ClampToEdgeWrapping) {
      map.wrapS = ClampToEdgeWrapping
      map.needsUpdate = true
    }
  }
  for (const x of fields) {
    flags[x].pigment.value = coats[x].pigment
    flags[x].relief.value = coats[x].relief
  }
  flags.tip.finish.value.set(roughness, relief)
}
export function tipSkin(i, maps, layers, mode, coats) {
  const m = ridgeSkin(i, maps, layers, mode, coats)
  const base = m.onBeforeCompile,
    key = m.customProgramCacheKey()
  const s = { pigment: { value: null }, relief: { value: null }, finish: { value: new Vector2() } }
  m.userData.tip = s
  try {
    updateTip(m, coats)
  } catch (e) {
    m.dispose()
    throw e
  }
  m.customProgramCacheKey = () => `${key}-tip-1`
  m.onBeforeCompile = (shader, renderer) => {
    base(shader, renderer)
    const replace = (a, b) => {
      if (!shader.fragmentShader.includes(a)) throw new Error('Unsupported Classic surface hook')
      shader.fragmentShader = shader.fragmentShader.replace(a, b)
    }
    // The socket and the torso share positions but use different islands
    // in the body map. Fit the curved edge of the adult-parts body island
    // before blending. Never interpolate across unrelated atlas regions.
    const hook = '#include <uv_vertex>'
    if (!shader.vertexShader.includes(hook)) throw new Error('Missing Classic map coordinates')
    shader.vertexShader = shader.vertexShader.replace(
      hook,
      `${hook}
     if(hornPath.w>3.5){
       float t=hornPath.z;
       vMapUv=vec2(.12173+.0121*t+.00996*t*t,.42652+.04114*t);
     }
    `,
    )
    Object.assign(shader.uniforms, { tipPigment: s.pigment, tipDetail: s.relief, tipFinish: s.finish })
    replace(
      'vec2 coatFinish=ridgeFace?',
      'bool tipFace=vHornPath.w>3.5;\n vec2 coatFinish=tipFace?tipFinish:ridgeFace?',
    )
    const uv = 'vec2 coords=vec2(atan(azimuth.y,azimuth.x)*.159154943,vHornPath.x);'
    replace(uv, `${uv}\n if(tipFace){ coords=vHornPath.xy; sx=hx.xy; sy=hy.xy; }`)
    for (const name of ['Pigment', 'Detail']) {
      const sample = `textureGrad(ridge${name},coords,sx,sy)`
      replace(sample, `(tipFace?textureGrad(tip${name},coords,sx,sy):${sample})`)
    }
    // Match the original hide at the seam before the first sculpted ring.
    replace(
      'diffuseColor.rgb=painted.rgb;',
      `
      float tipMix=tipFace?smoothstep(.009,.106,vHornPath.y):1.;
      diffuseColor.rgb=mix(diffuseColor.rgb,painted.rgb,tipMix);
      hornData.ba*=tipMix;
    `,
    )
    // Match the matte socket (201/255) under both soft and raking light.
    replace(
      'roughnessFactor=clamp(painted.a+coatFinish.x,.17,.94);',
      'roughnessFactor=mix(201./255.,clamp(painted.a+coatFinish.x,.17,.94),tipMix);',
    )
    replace('float fade=smoothstep(', 'float fade=tipFace?smoothstep(.009,.106,vHornPath.y):smoothstep(')
    shader.fragmentShader = `uniform sampler2D tipPigment,tipDetail;uniform vec2 tipFinish;\n${shader.fragmentShader}`
  }
  return m
}
