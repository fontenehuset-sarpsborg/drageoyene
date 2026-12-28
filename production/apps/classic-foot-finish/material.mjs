import {
  BufferAttribute,
  BufferGeometry,
  DataArrayTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  Vector4,
} from 'three'
import { basis } from '../classic-feet/forms.mjs'
import { bindFootedClassic } from '../classic-feet/index.mjs'
import { size as coatSize } from '../classic-horn-finish/paint.mjs'
import {
  pigments as basePixels,
  loadCoats as loadBase,
  updateWing,
  wingSkin,
} from '../classic-wing-finish/material.mjs'
import { paintFoot, style } from './index.mjs'
import { size } from './paint.mjs'

// Coordinates are fitted before the feet, muscles and wings can move.
// Each digit has its own longitudinal coordinate, even on the three
// splayed toes of Padlefot. The skin flows across the whole paw.
function project(mesh, g) {
  const { position: p, skinIndex: j, skinWeight: w } = g.attributes
  const foot = new BufferAttribute(new Float32Array(4 * p.count), 4)
  const nail = new BufferAttribute(new Float32Array(2 * p.count), 2)
  const joints = mesh.skeleton.bones.map((b) => /^(toes|hand)[LR]$/.test(b.name))
  for (let i = 0; i < 8050; i++) {
    if (p.getY(i) >= 0.7) continue
    let weight = 0
    for (let k = 0; k < 4; k++) if (joints[j.getComponent(i, k)]) weight += w.getComponent(i, k)
    if (weight <= 0.01) continue
    const { x, y, z, center, scale, ground, b, t, skin } = basis(p.getX(i), p.getY(i), p.getZ(i))
    const height = (y - ground) / scale
    const u = (z - 1.15) / scale,
      v = (x - center) / scale
    const radius = 1.08 - 0.85 * height
    foot.setXYZW(i, 0.5 + u * radius * 0.58, 0.48 + (v - 0.1) * radius * 0.55, y, weight > 0.1 ? skin : 0)
    nail.setXY(i, 0.5 + b * 2.04, t)
  }
  g.setAttribute('footPath', foot)
  g.setAttribute('nailPath', nail)
}
const live = new WeakSet()
export function bindFinishedFeet(mesh, profile) {
  if (
    !mesh?.isSkinnedMesh ||
    !mesh.skeleton ||
    mesh.geometry?.attributes.position?.count !== 14007 ||
    !mesh.geometry.index
  )
    throw new RangeError('Expected adult Classic with parts')
  if (live.has(mesh)) throw new Error('Feet already active')
  const src = mesh.geometry
  // The existing controller clones its input. Give it a read-only view of
  // the original buffers plus our paths, without retaining another whole copy.
  const g = new BufferGeometry()
  g.index = src.index
  g.attributes = { ...src.attributes }
  g.morphAttributes = src.morphAttributes
  g.morphTargetsRelative = src.morphTargetsRelative
  g.groups = src.groups
  g.drawRange = src.drawRange
  g.name = src.name
  g.userData = src.userData
  let body,
    dead = false
  try {
    project(mesh, g)
    mesh.geometry = g
    body = bindFootedClassic(mesh, profile)
  } catch (error) {
    mesh.geometry = src
    g.dispose()
    throw error
  }
  live.add(mesh)
  return Object.freeze({
    ...body,
    dispose() {
      if (dead) return
      dead = true
      body.dispose()
      if (mesh.geometry === g) mesh.geometry = src
      g.dispose()
      live.delete(mesh)
    },
  })
}

export function pigments(key, colors, horn, mane, ridge, tip, wing, clawKey) {
  const s = style(key),
    foot = paintFoot(key, colors, clawKey)
  return {
    ...basePixels(wing ?? s.wing, undefined, horn ?? s.horn, mane ?? s.mane, ridge ?? s.ridge, tip ?? s.tip),
    foot,
  }
}
export function footTexture(pixels) {
  if (!(pixels instanceof Uint8Array) || pixels.length !== size * size * 16)
    throw new RangeError('Invalid foot pixels')
  const atlas = new DataArrayTexture(pixels, size, size, 4)
  atlas.generateMipmaps = true
  atlas.magFilter = LinearFilter
  atlas.minFilter = LinearMipmapLinearFilter
  atlas.needsUpdate = true
  return atlas
}
export function loadCoats(pixels) {
  const foot = footTexture(pixels?.foot)
  try {
    const base = loadBase(pixels)
    return {
      ...base,
      foot,
      dispose() {
        foot.dispose()
        base.dispose()
      },
    }
  } catch (error) {
    foot.dispose()
    throw error
  }
}
export function updateFoot(m, coats, skinRoughness = 0, skinRelief = 1, clawRoughness = 0, clawRelief = 1) {
  const s = m?.userData,
    foot = coats?.foot
  if (
    !s?.foot ||
    !foot?.isDataArrayTexture ||
    foot.image.width !== size ||
    foot.image.height !== size ||
    foot.image.depth !== 4
  )
    throw new TypeError('Expected a complete foot finish')
  if (
    [skinRoughness, clawRoughness].some((x) => !Number.isFinite(x) || Math.abs(x) > 0.5) ||
    [skinRelief, clawRelief].some((x) => !Number.isFinite(x) || x < 0 || x > 1.6)
  )
    throw new RangeError('Invalid foot settings')
  if (coats.wing) {
    const { x, y, z } = s.wing.finish.value
    updateWing(m, coats, x, y, z)
  }
  s.foot.atlas.value = foot
  s.foot.finish.value.set(skinRoughness, skinRelief, clawRoughness, clawRelief)
}

const vary = `
varying vec4 vFootPath;
varying vec2 vNailPath;
`
const header =
  vary +
  `
uniform highp sampler2DArray footAtlas;
uniform vec4 footFinish;
vec3 safeUnit(vec3 v);
vec3 footSlope(vec2 dx,vec2 dy,vec2 rg,vec3 sx,vec3 sy){
 float flip=sign(dx.x*dy.y-dx.y*dy.x);
 vec2 slope=(rg*255.-128.)/127.;
 return flip*(slope.x*safeUnit(sx*dy.y-sy*dx.y)+slope.y*safeUnit(sy*dx.x-sx*dy.x));
}
`
const surface = `
#include <normal_fragment_maps>
vec2 pawUV=vFootPath.xy, toeUV=vNailPath;
float coverage=smoothstep(.0,.03,vFootPath.w)*(1.-smoothstep(.437,.52,vFootPath.z));
vec2 pu=dFdx(pawUV),pv=dFdy(pawUV),tu=dFdx(toeUV),tv=dFdy(toeUV);
if(coverage>.0001){
 float lengthAlong=toeUV.y;
 float joint=smoothstep(.255,.36,lengthAlong);
 float socket=mix(.215,1.,smoothstep(.0,.131,abs(lengthAlong-.289)));
 float under=mix(.54,1.,smoothstep(.0,.125,vFootPath.z));
 vec4 hide=textureGrad(footAtlas,vec3(pawUV,0.),pu,pv);
 vec4 pore=textureGrad(footAtlas,vec3(pawUV,1.),pu,pv);
 vec4 nail=textureGrad(footAtlas,vec3(toeUV,2.),tu,tv);
 vec4 ridge=textureGrad(footAtlas,vec3(toeUV,3.),tu,tv);
 vec3 tint=mix(sRGBTransferEOTF(hide).rgb,sRGBTransferEOTF(nail).rgb,joint);
 vec2 reflectance=mix(pore.ba,ridge.ba,joint);
 float gloss=mix(hide.a+footFinish.x,nail.a+footFinish.z,joint);
 vec3 bumpSkin=footSlope(pu,pv,pore.rg,px,py);
 vec3 bumpNail=footSlope(tu,tv,ridge.rg,px,py);
 vec3 delta=mix(bumpSkin*footFinish.y,bumpNail*footFinish.w,joint);
 normal=normalize(normal-coverage*(delta-normal*dot(normal,delta)));
 diffuseColor.rgb=mix(diffuseColor.rgb,tint*socket*under,coverage);
 roughnessFactor=mix(roughnessFactor,clamp(gloss,.17,.95),coverage);
 metalnessFactor=mix(metalnessFactor,reflectance.x,coverage);
 totalEmissiveRadiance+=coverage*diffuseColor.rgb*reflectance.y;
}
`
function inject(src, hook, code) {
  if (!src.includes(hook)) throw new Error('Unexpected Classic shader')
  return src.replace(hook, code)
}
// Three different body maps plus three different scale maps leave no room
// for a shadow on a 16-sampler device. The first three relief maps have the
// same size, encoding and wrap. Group only those, and keep the clamped tail
// separate. A material change copies just the affected layers before drawing.
function groupedDetails(m) {
  const fields = ['horn', 'mane', 'ridge']
  const last = [],
    versions = []
  const stride = coatSize * coatSize * 4
  const buffer = new Uint8Array(stride * fields.length)
  const atlas = new DataArrayTexture(buffer, coatSize, coatSize, fields.length)
  atlas.magFilter = LinearFilter
  atlas.minFilter = LinearMipmapLinearFilter
  atlas.generateMipmaps = true
  atlas.wrapS = RepeatWrapping
  const refresh = () => {
    let dirty = false
    for (let i = 0; i < fields.length; i++) {
      const map = m.userData[fields[i]].relief.value
      if (map === last[i] && map.version === versions[i]) continue
      if (map.image?.data?.length !== stride || map.wrapS !== RepeatWrapping)
        throw new RangeError('Invalid Classic relief')
      buffer.set(map.image.data, i * stride)
      last[i] = map
      versions[i] = map.version
      dirty = true
    }
    if (dirty) atlas.needsUpdate = true
  }
  refresh()
  m.onBeforeRender = refresh
  m.addEventListener('dispose', () => atlas.dispose())
  return (shader, frag) => {
    shader.uniforms.sharedDetails = { value: atlas }
    for (const [i, name] of fields.entries()) {
      frag = inject(
        frag,
        `textureGrad(${name}Detail,coords,sx,sy)`,
        `textureGrad(sharedDetails,vec3(coords,${i}.),sx,sy)`,
      )
    }
    return `uniform highp sampler2DArray sharedDetails;\n${frag}`
  }
}
export function footSkin(i, maps, layers, mode, coats) {
  const m = wingSkin(i, maps, layers, mode, coats)
  const base = m.onBeforeCompile,
    key = m.customProgramCacheKey()
  const shared = mode === 'scales' && layers.agile === layers.balanced && layers.heavy === layers.balanced
  const s = { atlas: { value: null }, finish: { value: new Vector4() } }
  m.userData.foot = s
  try {
    updateFoot(m, coats)
  } catch (e) {
    m.dispose()
    throw e
  }
  const group = mode === 'scales' && !shared && (maps.agile !== maps.balanced || maps.balanced !== maps.heavy)
  const pack = group ? groupedDetails(m) : null
  m.customProgramCacheKey = () => `${key}-feet-1-${shared}-${group}`
  m.onBeforeCompile = (shader, renderer) => {
    base(shader, renderer)
    Object.assign(shader.uniforms, { footAtlas: s.atlas, footFinish: s.finish })
    const begin = '#include <begin_vertex>'
    shader.vertexShader =
      'attribute vec4 footPath; attribute vec2 nailPath;' +
      vary +
      inject(shader.vertexShader, begin, `${begin}\n vFootPath=footPath; vNailPath=nailPath;`)
    let frag = inject(shader.fragmentShader, '#include <normal_fragment_maps>', surface)
    if (pack) frag = pack(shader, frag)
    // One shared scale map is enough in the mobile viewer.
    if (shared)
      frag = inject(
        frag,
        'blendBuild(texture2D(uThin,vMapUv),texture2D(uMid,vMapUv),texture2D(uThick,vMapUv))',
        'texture2D(uMid,vMapUv)',
      )
    frag = inject(
      frag,
      'float shine=vCoat.g*mix(1.,uFinish.x,horn);',
      'float shine=mix(vCoat.g*mix(1.,uFinish.x,horn),.27*pow(1.-roughnessFactor,2.),coverage);',
    )
    shader.fragmentShader =
      header + inject(frag, 'float glow=vCoat.b*uFinish.y;', 'float glow=vCoat.b*uFinish.y*(1.-coverage);')
  }
  return m
}
