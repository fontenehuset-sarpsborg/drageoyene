import {
  DataTexture,
  LinearFilter,
  LinearMipmapLinearFilter,
  NoColorSpace,
  RepeatWrapping,
  SRGBColorSpace,
  Vector2,
} from 'three'
import { skin } from '../classic-muscles-v3/surface.mjs'
import { size } from './paint.mjs'

export function textures({ color, extra }) {
  function make(data, srgb) {
    if (!(data instanceof Uint8Array) || data.length !== size * size * 4)
      throw new RangeError('Invalid coat texture')
    const map = new DataTexture(data, size, size)
    map.colorSpace = srgb ? SRGBColorSpace : NoColorSpace
    map.generateMipmaps = true
    map.wrapS = RepeatWrapping
    map.magFilter = LinearFilter
    map.minFilter = LinearMipmapLinearFilter
    map.needsUpdate = true
    return map
  }
  const pigment = make(color, true),
    relief = make(extra, false)
  return {
    pigment,
    relief,
    dispose() {
      pigment.dispose()
      relief.dispose()
    },
  }
}

const header = `
varying vec4 vHornPath;
uniform sampler2D hornPigment, hornDetail;
uniform vec2 hornFinish;
vec3 safeUnit(vec3 v){return v*inversesqrt(max(dot(v,v),1.e-15));}
`
// The two extra samplers are used only on horn faces. Take derivatives
// before branching, never across the atan discontinuity. Stabilise at the
// cap and the saddle, where the azimuth is intentionally undefined.
const getCoat = `
#include <metalnessmap_fragment>
bool hornFace=vHornPath.w>.5;
vec2 circle=vHornPath.yz;
vec3 hx=dFdx(vHornPath.xyz),hy=dFdy(vHornPath.xyz);
vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
vec4 hornData=vec4(0.);
vec3 hornAlong=vec3(0.),hornRound=vec3(0.);
if(hornFace){
 float radius2=dot(circle,circle);
 vec2 angular=vec2(-circle.y,circle.x)*.159154943/max(.035,radius2);
 vec2 sx=vec2(dot(angular,hx.yz),hx.x),sy=vec2(dot(angular,hy.yz),hy.x);
 vec2 azimuth=radius2<.00001?vec2(1.,0.):circle;
 vec2 coords=vec2(atan(azimuth.y,azimuth.x)*.159154943,vHornPath.x);
 vec4 painted=textureGrad(hornPigment,coords,sx,sy);
 hornData=textureGrad(hornDetail,coords,sx,sy);
 diffuseColor.rgb=painted.rgb;
 roughnessFactor=clamp(painted.a+hornFinish.x,.17,.94);
 metalnessFactor=hornData.b;
 float handed=sign(sx.x*sy.y-sy.x*sx.y);
 hornRound=safeUnit(px*sy.y-py*sx.y)*handed;
 hornAlong=safeUnit(py*sx.x-px*sy.x)*handed;
}
`
const bump = `
#include <normal_fragment_maps>
if(hornFace){
 vec2 slope=(hornData.rg*255.-128.)/127.;
 float fade=smoothstep(.01,.47,dot(circle,circle));
 normal=normalize(normal-clamp(hornFinish.y*fade,0.,1.6)*(slope.x*hornRound+slope.y*hornAlong));
 totalEmissiveRadiance+=diffuseColor.rgb*hornData.a;
}
`
// A broad softbox and narrow grazing highlight separate dark tips from
// the background. Neither uses a second layer of transparent geometry.
const sheen = `
if(hornFace){
 vec3 eyeRay=normalize(vViewPosition);
 vec3 reflection=reflect(-eyeRay,normal);
 float exposed=1.-clamp(dot(normal,eyeRay),0.,1.);
 float gloss=1.-roughnessFactor;
 float band=pow(max(0.,1.-abs(reflection.y-.48)*1.72),4.);
 vec3 tint=mix(vec3(1.),diffuseColor.rgb,metalnessFactor*.76);
 outgoingLight+=tint*(.028+band*.31)*gloss*gloss;
 outgoingLight+=vec3(.57,.76,1.)*exposed*exposed*exposed*(.09+.27*gloss);
 outgoingLight=outgoingLight/(1.+.17*outgoingLight);
} else {
`
function insert(source, marker, replacement) {
  if (!source.includes(marker)) throw new Error('Unsupported Classic shader')
  return source.replace(marker, replacement)
}

// Reuse the scale, body and muscle shader. Override the old antler's
// roughness, creases and highlights entirely, including on a forked pair.
export function hornSkin(index, maps, layers, mode, coat) {
  if (!['paint', 'scales'].includes(mode)) throw new RangeError('Expected painted or scaled Classic')
  if (!coat?.pigment || !coat.relief) throw new TypeError('Missing horn textures')
  const material = skin(index, maps, layers, mode)
  const state = {
    pigment: { value: coat.pigment },
    relief: { value: coat.relief },
    finish: { value: new Vector2(0, 1) },
  }
  material.userData.horn = state
  const base = material.onBeforeCompile,
    program = material.customProgramCacheKey()
  material.customProgramCacheKey = () => `${program}-horns-1`
  material.onBeforeCompile = (s) => {
    base(s)
    Object.assign(s.uniforms, {
      hornPigment: state.pigment,
      hornDetail: state.relief,
      hornFinish: state.finish,
    })
    s.vertexShader =
      'attribute vec4 hornPath; varying vec4 vHornPath;\n' +
      insert(s.vertexShader, '#include <begin_vertex>', '#include <begin_vertex>\n vHornPath=hornPath;')
    let shader = header + insert(s.fragmentShader, '#include <metalnessmap_fragment>', getCoat)
    shader = insert(shader, '#include <normal_fragment_maps>', bump)
    shader = insert(shader, 'vec3 N=normalize(normal);', `${sheen}vec3 N=normalize(normal);`)
    s.fragmentShader = insert(shader, '#include <opaque_fragment>', '}\n#include <opaque_fragment>')
  }
  return material
}
export function updateFinish(material, coat, roughness = 0, relief = 1) {
  const state = material?.userData?.horn
  if (!state || !coat?.pigment || !coat.relief) throw new TypeError('Expected a horn material and both maps')
  if (
    !Number.isFinite(roughness) ||
    Math.abs(roughness) > 0.5 ||
    !Number.isFinite(relief) ||
    relief < 0 ||
    relief > 1.6
  )
    throw new RangeError('Bad surface controls')
  state.pigment.value = coat.pigment
  state.relief.value = coat.relief
  state.finish.value.set(roughness, relief)
}
