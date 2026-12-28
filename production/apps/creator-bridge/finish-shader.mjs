// The six libraries normally paint the whole dragon. Allow each library
// (and each of foot skin and claws) to return to Original independently.
// Keep the Creator's begin_vertex and opaque_fragment hooks for selection.
const header = `
uniform vec4 creatorPath;
uniform vec3 creatorOther;
uniform vec3 hornTint,maneTint,ridgeTint,tipTint,wingTint,footTint,clawTint;
uniform bool creatorPattern, creatorScale;
vec3 creatorTint(vec3 base,vec3 color){
 if(all(greaterThanEqual(color,vec3(.999))))return base;
 float lightness=dot(base,vec3(.2126,.7152,.0722));
 return mix(base,lightness*(color+.035)*1.65,.86);
}
`
function replace(text, hook, replacement) {
  if (!text.includes(hook)) throw new Error(`Unsupported Classic finish: ${hook}`)
  return text.replace(hook, replacement)
}
export function isolate(m, { path, other, tint, body, scales, fallback, material }) {
  const base = m.onBeforeCompile,
    key = m.customProgramCacheKey()
  const pattern = { value: false },
    detail = { value: false }
  // Creator decodes verified local maps in the background. Keep showing the
  // original until the bitmap is ready, including if a decode fails.
  const refresh = () => {
    pattern.value = !!body?.image
    detail.value = !!scales?.image
    m.map = pattern.value ? body : fallback
    if (pattern.value) m.color.set(0xffffff)
    else m.color.copy(material.color)
  }
  refresh()
  m.onBeforeRender = refresh
  m.customProgramCacheKey = () => `${key}-creator-isolated-1`
  m.onBeforeCompile = (s, renderer) => {
    base(s, renderer)
    Object.assign(s.uniforms, {
      creatorPath: { value: path },
      creatorOther: { value: other },
      creatorPattern: pattern,
      creatorScale: detail,
    })
    for (const [name, color] of Object.entries(tint)) s.uniforms[`${name}Tint`] = { value: color }
    s.vertexShader =
      'uniform vec4 creatorPath;\n' +
      replace(s.vertexShader, 'if(hornPath.w>3.5){', 'if(hornPath.w>3.5 && creatorPath.w>.5){')
    let frag = s.fragmentShader
    const patch = (marker, code) => {
      frag = replace(frag, marker, code)
    }
    if (scales) patch('if(vCoat.w<0.196){', 'if(creatorScale && vCoat.w<0.196){')
    // The original body must neither gain the library's highlights nor change
    // roughness just because a horn was painted.
    patch(
      'diffuseColor.rgb*=1.-.60*clamp(crease,0.,1.);',
      `
    if(creatorPattern) diffuseColor.rgb*=1.-.60*clamp(crease,0.,1.);
    else roughnessFactor=roughness;
  `,
    )
    patch('vec3 N=normalize(normal);', 'if(creatorPattern || coverage>.0001){\nvec3 N=normalize(normal);')
    patch('#include <opaque_fragment>', '}\n#include <opaque_fragment>')
    patch(
      'vec2 circle=vHornPath.yz;',
      `
   hornFace=hornFace && (tipFace?creatorPath.w:ridgeFace?creatorPath.z:maneFace?creatorPath.y:creatorPath.x)>.5;
   vec2 circle=vHornPath.yz;
  `,
    )
    patch(
      'float tipMix=',
      `
    painted.rgb=creatorTint(painted.rgb,tipFace?tipTint:ridgeFace?ridgeTint:maneFace?maneTint:hornTint);
    float tipMix=`,
    )
    patch('float membrane=', 'float membrane=creatorOther.x*')
    patch(
      'sRGBTransferEOTF(vec4(pigment,1.)).rgb',
      'creatorTint(sRGBTransferEOTF(vec4(pigment,1.)).rgb,wingTint)',
    )
    patch(
      'if(coverage>.0001){',
      `
   float nailMix=smoothstep(.255,.36,toeUV.y);
   coverage*=mix(creatorOther.y,creatorOther.z,nailMix);
   if(coverage>.0001){`,
    )
    patch(
      'float joint=smoothstep(.255,.36,lengthAlong);',
      'float joint=creatorOther.z<.5?0.:(creatorOther.y<.5?1.:nailMix);',
    )
    patch(
      'sRGBTransferEOTF(hide).rgb,sRGBTransferEOTF(nail).rgb',
      'creatorTint(sRGBTransferEOTF(hide).rgb,footTint),creatorTint(sRGBTransferEOTF(nail).rgb,clawTint)',
    )
    s.fragmentShader = header + frag
  }
}
