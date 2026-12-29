import { Vector4 } from 'three'
// Normalised bind-space landmarks. Only attach on the checked Havbris bodies.
// Keep the painted cornea and original brows, mask the lids before lighting.
export const eyes = [
  [0.351, 0.702, 0.116, 0.072, 0.074],
  [0.391, 0.804, 0.065, 0.046, 0.032],
  [0.427, 0.775, 0.066, 0.046, 0.026],
]
const pulse = (u, p, r) => Math.max(0, 1 - Math.abs(u - p) / r) ** 2
export function attachFace(rig, i) {
  const body = rig.getObjectByName('Wyvern'),
    mat = body.material,
    fx = { value: new Vector4() }
  const [x, y, z, w, h] = eyes[i],
    prior = mat.onBeforeCompile
  const code = `
 vec3 q=vec3(hvRest.x,hvRest.y,abs(hvRest.z))-vec3(${x},${y},${z});
 float ex=q.x/${w}, ey=(q.y+q.x*${i === 0 ? 0.21 : 0.32})/${h};
 float side=smoothstep(${i === 0 ? 0.037 : 0.012},${i === 0 ? 0.055 : 0.022},abs(hvRest.z));
 float radius=length(vec2(ex,ey));
 float eyeMask=(1.-smoothstep(.93,1.11,radius))*side;
 float cheekLine=${i === 0 ? 0.616 : i === 1 ? 0.769 : 0.746}-q.x*.17;
 eyeMask*=smoothstep(cheekLine-.003,cheekLine+.005,hvRest.y);
 eyeMask*=1.-smoothstep(.02,.057,max(-q.x-.045,0.));
 float curve=.28*(1.0-ex*ex)-.21;
 float lid=smoothstep(1.01-hvFace.x*1.18,1.12-hvFace.x*1.18,abs(ey-curve));
 vec3 ocean=mix(vec3(.012,.135,.35),vec3(.022,.31,.53),smoothstep(-.1,.95,ey));
 ocean*=1.-.82*(1.-smoothstep(.015,.14,abs(ey-curve)));
 diffuseColor.rgb=mix(diffuseColor.rgb,ocean,eyeMask*lid*min(1.,hvFace.x*5.));
 `
  mat.customProgramCacheKey = () => 'havbris-face-v4-' + i
  mat.onBeforeCompile = (s) => {
    prior(s)
    s.uniforms.hvFace = fx
    s.vertexShader =
      'uniform vec4 hvFace;\n' +
      s.vertexShader.replace(
        'hvRest=havbrisRest;',
        `hvRest=havbrisRest;
   vec3 d=vec3(hvRest.x,hvRest.y,abs(hvRest.z))-vec3(${x},${y},${z});
   vec3 dr=d/vec3(${w},${h},.04);
   float gaze=1.-smoothstep(.22,1.3,length(dr));
   float brow=1.-smoothstep(.3,1.45,length(dr-vec3(-.14,1.32,0.)));
   float cheek=1.-smoothstep(.15,1.25,length((d-vec3(.002,${i === 0 ? -0.052 : -0.037},-.005))/vec3(.042,.023,.046)));
   transformed+=${[3.03347, 4.24913, 5.68066][i]}*vec3(.004*hvFace.y*gaze,
     .0025*hvFace.y*gaze+.007*hvFace.z*brow*(hvFace.y>.002?(hvRest.z<0.?.07:1.):1.)+.005*hvFace.w*cheek,0.);
   `,
      )
    s.fragmentShader =
      'uniform vec4 hvFace;\n' +
      s.fragmentShader.replace(
        '#include <roughnessmap_fragment>',
        code + '\n#include <roughnessmap_fragment>',
      )
  }
  return (rows, values) => {
    let shut = values.lids,
      gaze = values.gaze,
      brow = values.brow,
      smile = values.cheek
    for (const row of values.express ? rows : []) {
      const { name, time, duration, weight: k } = row,
        u = time / duration
      if (name === 'curious') {
        gaze += k * Math.sin(Math.PI * Math.min(1, u / 0.65)) ** 0.55
        brow += k * Math.sin(Math.PI * u) ** 2
        smile += k * Math.sin(Math.PI * Math.max(0, (u - 0.42) / 0.58)) ** 2
      }
      if (name === 'bite') brow -= k * Math.exp(-(((u - 0.31) / 0.17) ** 2))
      if (name === 'startle') {
        shut += k * pulse(u, 0.08, 0.075)
        brow += k * Math.exp(-(((u - 0.25) / 0.14) ** 2))
      }
      if (name === 'idle') shut += k * (pulse(u, 0.23, 0.038) + pulse(u, 0.715, 0.027))
    }
    const limit = (n) => Math.min(1, Math.max(-1, n))
    fx.value.set(limit(shut), limit(gaze), limit(brow), limit(smile))
  }
}
