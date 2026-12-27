import * as T from 'three'

const metal = [0.75, 0.6, 0.28, 1.35, 0.72, 1.5, 0.5, 0.3, 1.3, 0.7]
const radiance = [1.02, 0.9, 0.5, 1.2, 0.6, 1.4, 0.45, 1.45, 0.45, 1.3]
// One opaque material. Both benchmark paths keep the same albedo and lighting.
// Only the fitted mode samples a second map. Grid is for inspection only.
export function skin(i, map, detail, mode) {
  if (!map || !['paint', 'scales', 'grid'].includes(mode) || (!detail && mode !== 'paint'))
    throw new Error('Missing Classic maps or mode')

  const m = new T.MeshStandardMaterial({ map, color: 0xffffff, metalness: 0, roughness: 0.8 })
  m.customProgramCacheKey = () => `classic-surface-${mode}`
  m.userData.layer = detail
  m.userData.view = mode
  m.onBeforeCompile = (s) => {
    if (mode !== 'paint') {
      s.uniforms.uScales = { value: detail }
      const detailCode =
        mode === 'grid'
          ? 'diffuseColor.rgb=vec3(pow(texture2D(uScales,vMapUv).g,2.2));'
          : 'diffuseColor.rgb*=1.0+1.07*(texture2D(uScales,vMapUv).r*255.0-128.0)/125.0;'
      s.fragmentShader =
        'uniform sampler2D uScales;\n' +
        s.fragmentShader.replace(
          '#include <map_fragment>',
          `#include <map_fragment>\n if(vCoat.w<0.196){${detailCode}}`,
        )
    }
    s.uniforms.uFinish = { value: new T.Vector2(metal[i], radiance[i]) }
    s.vertexShader =
      'attribute vec4 _coat; varying vec4 vCoat;\n' +
      s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vCoat = _coat;')
    s.fragmentShader = `varying vec4 vCoat;uniform vec2 uFinish;\n${s.fragmentShader}`
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <roughnessmap_fragment>',
        `
   float surface=floor(vCoat.w*5.0+.01);
   float crease=(vCoat.w*255.-surface*51.)/42.;
   float horn=1.-step(.1,abs(surface-2.));
   float crystal=step(3.95,surface);
   float roughnessFactor=clamp(vCoat.r*(1.+.21*horn*(1.-uFinish.x)),.18,.90);
   diffuseColor.rgb*=1.-.60*clamp(crease,0.,1.);
  `,
      )
      .replace(
        '#include <opaque_fragment>',
        `
   vec3 N=normalize(normal);
   vec3 look=normalize(vViewPosition);
   float fres=pow(1.-clamp(dot(N,look),0.,1.),3.);
   vec3 brightColor=mix(diffuseColor.rgb,vec3(1.),.28);
   float shine=vCoat.g*mix(1.,uFinish.x,horn);
   vec3 rv=reflect(-look,N);
   float band=pow(max(0.,1.-abs(rv.y-.46)*1.6),4.);
   float glow=vCoat.b*uFinish.y;
   outgoingLight+=brightColor*(glow+shine*(.3+1.8*band));
   outgoingLight+=vec3(.6,.77,1.)*fres*(.052+crystal*.18+shine*.5);
   outgoingLight=outgoingLight/(1.+.17*outgoingLight);
   #include <opaque_fragment>
  `,
      )
  }
  return m
}
