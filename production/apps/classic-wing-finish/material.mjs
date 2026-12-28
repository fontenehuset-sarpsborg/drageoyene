import { DataArrayTexture, LinearFilter, LinearMipmapLinearFilter, Vector3 } from 'three'
import { size } from '../classic-horn-finish/index.mjs'
import {
  pigments as basePixels,
  loadCoats as loadBase,
  tipSkin,
  updateTip,
} from '../classic-tailtip-finish/material.mjs'
import { paintWing, styles } from './index.mjs'

export { bindFinishedWings } from './bind.mjs'
export function pigments(key, colors, horn, mane, ridge, tip) {
  const s = styles.find((x) => x.key === key)
  if (!s) throw new RangeError('Unknown Classic wing finish')
  const wing = paintWing(key, colors)
  return { ...basePixels(tip ?? s.tip, undefined, horn ?? s.horn, mane ?? s.mane, ridge ?? s.ridge), wing }
}
// One WebGL2 sampler. Each layer gets an independent mip chain with
// clamped edges. 0 = ink, 1 = surface, 2 = tint and coverage of ribs.
export function wingTexture(pixels) {
  const stride = size * size * 4
  const data = new Uint8Array(stride * 3)
  for (const [i, k] of ['color', 'extra', 'veins'].entries()) {
    if (!(pixels?.[k] instanceof Uint8Array) || pixels[k].length !== stride)
      throw new RangeError('Invalid wing texture')
    data.set(pixels[k], stride * i)
  }
  const wing = new DataArrayTexture(data, size, size, 3)
  wing.generateMipmaps = true
  wing.magFilter = LinearFilter
  wing.minFilter = LinearMipmapLinearFilter
  wing.needsUpdate = true
  return wing
}
export function loadCoats(pixels) {
  const wing = wingTexture(pixels?.wing)
  try {
    const base = loadBase(pixels)
    return {
      ...base,
      wing,
      dispose() {
        base.dispose()
        wing.dispose()
      },
    }
  } catch (e) {
    wing.dispose()
    throw e
  }
}
export function updateWing(m, coats, roughness = 0, relief = 1, veins = 1) {
  const f = m?.userData
  if (
    !f?.wing ||
    !coats?.wing?.isDataArrayTexture ||
    coats.wing.image.depth !== 3 ||
    coats.wing.image.width !== size ||
    coats.wing.image.height !== size
  )
    throw new TypeError('Missing Classic wing layers')
  if (
    !Number.isFinite(roughness) ||
    Math.abs(roughness) > 0.5 ||
    [relief, veins].some((x) => !Number.isFinite(x) || x < 0 || x > 1.6)
  )
    throw new RangeError('Invalid wing surface settings')
  if (['horn', 'mane', 'ridge', 'tip'].some((k) => Object.hasOwn(coats, k))) {
    const v = f.tip.finish.value
    updateTip(m, { tip: { pigment: f.tip.pigment.value, relief: f.tip.relief.value }, ...coats }, v.x, v.y)
  }
  f.wing.atlas.value = coats.wing
  f.wing.finish.value.set(roughness, relief, veins)
}
const header = `
varying vec4 vWingPath;
uniform highp sampler2DArray wingAtlas;
uniform vec3 wingFinish;
`
const surface = `
vec2 wingUV=vWingPath.xy;
vec2 du=dFdx(wingUV),dv=dFdy(wingUV);
float membrane=smoothstep(.0,.88,vWingPath.w)*smoothstep(.24,.87,vWingPath.z);
vec4 wingData=vec4(0.);
if(membrane>.0001){
 vec4 ink=textureGrad(wingAtlas,vec3(wingUV,0.),du,dv);
 wingData=textureGrad(wingAtlas,vec3(wingUV,1.),du,dv);
 vec4 veins=textureGrad(wingAtlas,vec3(wingUV,2.),du,dv);
 vec3 pigment=mix(ink.rgb,veins.rgb,clamp(veins.a*wingFinish.z,0.,1.));
 diffuseColor.rgb=mix(diffuseColor.rgb,sRGBTransferEOTF(vec4(pigment,1.)).rgb,membrane);
 roughnessFactor=mix(roughnessFactor,clamp(ink.a+wingFinish.x,.16,.95),membrane);
 metalnessFactor=mix(metalnessFactor,wingData.b,membrane);
}
#include <normal_fragment_maps>
if(membrane>.0001){
 float mirror=sign(du.x*dv.y-du.y*dv.x);
 vec3 across=safeUnit(px*dv.y-py*du.y)*mirror;
 vec3 along=safeUnit(py*du.x-px*dv.x)*mirror;
 vec2 slope=(wingData.rg*255.-128.)/127.;
 normal=normalize(normal-wingFinish.y*membrane*(slope.x*across+slope.y*along));
 totalEmissiveRadiance+=membrane*diffuseColor.rgb*wingData.a;
}
`
function inject(source, hook, code) {
  if (!source.includes(hook)) throw new Error('Unsupported Classic shader hook')
  return source.replace(hook, code)
}
export function wingSkin(i, maps, layers, mode, coats) {
  const m = tipSkin(i, maps, layers, mode, coats)
  const base = m.onBeforeCompile,
    key = m.customProgramCacheKey()
  const s = { atlas: { value: null }, finish: { value: new Vector3() } }
  m.userData.wing = s
  try {
    updateWing(m, coats)
  } catch (e) {
    m.dispose()
    throw e
  }
  m.customProgramCacheKey = () => `${key}-wing-1`
  m.onBeforeCompile = (shader, renderer) => {
    base(shader, renderer)
    Object.assign(shader.uniforms, { wingAtlas: s.atlas, wingFinish: s.finish })
    const begin = '#include <begin_vertex>'
    shader.vertexShader =
      'attribute vec4 wingPath; varying vec4 vWingPath;\n' +
      inject(shader.vertexShader, begin, `${begin}\n vWingPath=wingPath;`)
    const fragment = inject(shader.fragmentShader, '#include <normal_fragment_maps>', surface)
    shader.fragmentShader =
      header +
      inject(fragment, 'if(hornFace){\n vec3 eyeRay', 'if(hornFace || membrane>.0001){\n vec3 eyeRay')
  }
  return m
}
