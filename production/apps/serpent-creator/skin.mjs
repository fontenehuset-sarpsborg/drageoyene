import { Color, DoubleSide, MeshStandardMaterial } from 'three'

export const coats = [
  ['none', 'Original'],
  ['breakers', 'Bølgebånd'],
  ['stars', 'Stjernehav'],
  ['braid', 'Strømflette'],
  ['arrows', 'Pilspisser'],
  ['diamonds', 'Ruter'],
  ['pearls', 'Perlesnor'],
  ['mist', 'Sjødis'],
  ['rays', 'Solstriper'],
  ['spots', 'Flekkmønster'],
  ['ribbons', 'Vimpler'],
  ['current', 'Virvler'],
  ['tide', 'Tidevann'],
].map(([id, name]) => ({ id, name }))

// Use a continuous length and the cosine of the angle around each body ring.
// No UV seam, sampled textures, or repainting of the eyes, teeth and jaw.
const paint = `
  float q = vCoast.x;
  float h = vCoast.y;
  float mask = vCoast.w * smoothstep(0., 2., q) * smoothstep(0., 3., 39.-q);
  mask *= smoothstep(-.62, -.24, h);
  float scaleArc = 0.;
  float scaleFade = 0.;
  if (tidalScales) {
    float latitude = acos(clamp(h,-.999,.999)) * 4.45;
    scaleArc = q * 1.5 + .21 * cos(6.283185 * latitude);
    scaleFade = 1. - smoothstep(.22,.63,fwidth(scaleArc));
  }
  if (mask > 0.0) {
    float t = q * 1.96;
    float w = h * 8.;
    float u = w + sin(t);
    float v = t + sin(w*.54);
    float stripe = 0.;
    if (tidalCoat == 1) stripe = cos(u*1.38);
    else if (tidalCoat == 2) stripe = cos(v*2.) * cos(w*1.73);
    else if (tidalCoat == 3) stripe = cos(u) - .44*cos(w-sin(t));
    else if (tidalCoat == 4) stripe = sin(t-w*.95);
    else if (tidalCoat == 5) stripe = abs(sin(t)+cos(w))-.85;
    else if (tidalCoat == 6) stripe = 1.0-abs(h-.1)*4.-.26*sin(3.*t);
    else if (tidalCoat == 7) stripe = .9*sin(.48*v+.32*u)+.2*cos(t-w);
    else if (tidalCoat == 8) stripe = cos(v*1.53);
    else if (tidalCoat == 9) stripe = cos(t+sin(w))*sin(w+cos(t));
    else if (tidalCoat == 10) stripe = sin(2.*v)*.7+.45*h;
    else if (tidalCoat == 11) stripe = cos(u-v);
    else if (tidalCoat == 12) stripe = sin(t*.53+cos(u))*.74+.36*sin(w*.7);
    vec3 ink = diffuseColor.rgb;
    if (tidalDye) {
      float edge = smoothstep(-.45,.95,h);
      ink = mix(ink, mix(tidalMid, tidalDeep, edge), .77);
    }
    if (tidalCoat != 0) {
      float pattern = smoothstep(.37,.9,stripe);
      ink = mix(ink * .93, tidalBright, pattern * .67);
    }
    if (tidalScales) {
      float ridge = cos(6.283185 * scaleArc);
      float lip = (smoothstep(.65,1.,ridge) - smoothstep(.68,1.,cos(6.283185 * scaleArc-.8)));
      ink = ink*(1.+.23*lip*scaleFade) + .025*max(0.,lip)*scaleFade;
    }
    diffuseColor.rgb = mix(diffuseColor.rgb, ink, mask);
  }`

export function skin() {
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.64, side: DoubleSide })
  const uniforms = {
    tidalCoat: { value: 0 },
    tidalScales: { value: false },
    tidalDye: { value: false },
    tidalDeep: { value: new Color() },
    tidalMid: { value: new Color() },
    tidalBright: { value: new Color() },
  }
  material.customProgramCacheKey = () => 'serpent-coast-1'
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = `attribute vec4 coast;
      varying vec4 vCoast;
      ${shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCoast = coast;')}`
    shader.fragmentShader = `varying vec4 vCoast;
      uniform int tidalCoat;
      uniform bool tidalScales, tidalDye;
      uniform vec3 tidalDeep, tidalMid, tidalBright;
      ${shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + paint)}`
  }
  return {
    material,
    apply(v, colors) {
      uniforms.tidalCoat.value = coats.findIndex((c) => c.id === v.coat)
      uniforms.tidalScales.value = v.scales
      uniforms.tidalDye.value = !!colors
      uniforms.tidalDeep.value.set(colors?.[0] ?? '#06555d')
      uniforms.tidalMid.value.set(colors?.[1] ?? '#26c4a0')
      uniforms.tidalBright.value.set(v.customInk ? v.ink : (colors?.[2] ?? '#adffed'))
    },
    dispose: () => material.dispose(),
  }
}
