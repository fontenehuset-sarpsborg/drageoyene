import { MeshStandardMaterial, Vector3 } from 'three'
import { skin as classicSkin } from '../classic-surface/material.mjs'
import { progress } from './fit.mjs'

export function updateSurface(material, values) {
  const { front, rear } = material.userData
  if (!front) return
  const weights = progress(values)
  front.fromArray(weights)
  rear.fromArray(weights, 3)
}
// Interpolate the adjacent fitted maps in linear colour, region by region.
// The UVs and local weights never change during a stride or wing beat.
export function skin(i, maps, layers, mode) {
  if (mode === 'clay') {
    const clay = new MeshStandardMaterial({ color: 0xc6c7c8, roughness: 0.82 })
    clay.userData.view = mode
    return clay
  }
  if (!['scales', 'paint', 'grid'].includes(mode)) throw new RangeError('Unknown finish')
  for (const key of ['agile', 'balanced', 'heavy'])
    if (!maps?.[key] || !layers?.[key]) throw new Error('Missing Classic maps')
  const material = classicSkin(i, maps.balanced, null, 'paint')
  const front = new Vector3(),
    rear = new Vector3()
  const painted = maps.agile !== maps.balanced || maps.balanced !== maps.heavy
  const detail = mode !== 'paint'
  Object.assign(material.userData, { maps, layers, view: mode, front, rear })
  const base = material.onBeforeCompile
  material.customProgramCacheKey = () => `classic-v3-${mode}-${painted}`
  material.onBeforeCompile = (s) => {
    base(s)
    const uniforms = s.uniforms
    uniforms.uFront = { value: front }
    uniforms.uRear = { value: rear }
    s.vertexShader =
      'attribute vec3 fitFront,fitRear;uniform vec3 uFront,uRear;varying float vBuild;\n' +
      s.vertexShader.replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvBuild=dot(uFront,fitFront)+dot(uRear,fitRear);',
      )
    let header = 'varying float vBuild;\n'
    let paint = '#include <map_fragment>\n'
    if (painted) {
      uniforms.uSmall = { value: maps.agile }
      uniforms.uLarge = { value: maps.heavy }
      header += 'uniform sampler2D uSmall,uLarge;\n'
      paint =
        'diffuseColor *= blendBuild(texture2D(uSmall,vMapUv),texture2D(map,vMapUv),texture2D(uLarge,vMapUv));\n'
    }
    if (mode === 'grid') {
      // One fixed inspection grid. Fading between three grids makes a
      // pattern of double lines which can look like real skin folds.
      uniforms.uMid = { value: layers.balanced }
      header += 'uniform sampler2D uMid;\n'
      paint += 'if(vCoat.w<0.196){diffuseColor.rgb=vec3(pow(texture2D(uMid,vMapUv).g,2.2));}'
    } else if (detail) {
      uniforms.uThin = { value: layers.agile }
      uniforms.uMid = { value: layers.balanced }
      uniforms.uThick = { value: layers.heavy }
      header += 'uniform sampler2D uThin,uMid,uThick;\n'
      paint +=
        'if(vCoat.w<0.196){vec4 layer=blendBuild(texture2D(uThin,vMapUv),texture2D(uMid,vMapUv),texture2D(uThick,vMapUv));'
      paint += 'diffuseColor.rgb*=1.0+1.07*(layer.r*255.0-128.0)/125.0;}'
    }
    s.fragmentShader =
      header +
      'vec4 blendBuild(vec4 a,vec4 b,vec4 c){return mix(b,mix(a,c,step(0.0,vBuild)),clamp(abs(vBuild),0.0,1.0));}\n' +
      s.fragmentShader.replace('#include <map_fragment>', paint)
  }
  return material
}
