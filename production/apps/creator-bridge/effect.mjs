import { effectAnchors } from '../classic-integration/anchors.mjs'
import { roster } from '../classic-integration/roster.mjs'

// A small camera-facing preview. No private sprites, textures or runtime imports.
// Each tip is resolved again for a new shape, even when it reuses the same buffers.
const presets = {
  fire: [8794, '#ff531f', '#ffdf68'],
  ice: [12345, '#60dfff', '#edffff'],
  grove: [12473, '#44b24c', '#c3eb79'],
  stars: [12345, '#b896ff', '#fff4b1'],
  water: [8794, '#61bcff', '#ddffff'],
  electric: [9580, '#73d0ff', '#fffbd5'],
  petals: [12473, '#ff739c', '#fff0e3'],
  abyss: [8602, '#00cbda', '#a5ffe1'],
  dust: [8602, '#fc942f', '#ffe084'],
  venom: [8794, '#86e421', '#e7ffa7'],
}
export const effectFeatures = [
  {
    category: 'effect',
    type: 'choice',
    id: 'fx',
    name: 'Effekt',
    neutral: 'none',
    options: [
      { id: 'none', name: 'Ingen' },
      ...roster.map((r) => ({ id: r.fx, name: r.effect, colors: presets[r.fx].slice(1) })),
    ],
  },
  {
    category: 'effect',
    type: 'choice',
    id: 'level',
    name: 'Styrke',
    neutral: 'natural',
    when: (v) => v.fx !== 'none',
    options: [
      { id: 'quiet', name: 'Rolig' },
      { id: 'natural', name: 'Naturlig' },
      { id: 'strong', name: 'Kraftig' },
    ],
  },
]
export function attachEffects({ mesh, THREE: T }, mountsForBody = null) {
  let fx = 'none',
    level,
    key,
    origin,
    indices
  const g = new T.BufferGeometry()
  const count = 32
  const attr = (name, n) => {
    const a = new T.BufferAttribute(new Float32Array(count * n), n)
    g.setAttribute(name, a)
    return a
  }
  const pos = attr('position', 3),
    shade = attr('tint', 3),
    data = attr('life', 2)
  const m = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ratio: { value: 1 }, form: { value: 0 } },
    vertexShader: `
 attribute vec3 tint;
 attribute vec2 life;
 varying vec4 ink;
 uniform float ratio;
 void main(){
 ink=vec4(tint,life.y);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 gl_PointSize=clamp(ratio*life.x/gl_Position.w,1.,110.);
 }`,
    fragmentShader: `
 uniform float form;
 varying vec4 ink;
 void main(){
 vec2 p=gl_PointCoord*2.-1.;
 float d=length(p);
 float a=1.-smoothstep(.2,1.,d);
 if(form==1.) a=1.-smoothstep(.75,1.,length(vec2(p.x*1.65*(1.2-p.y*.68),p.y)));
 if(form==2.) a=1.-smoothstep(.55,.92,abs(p.x*p.y)*7.+.9*d);
 if(form==3.) a=1.-smoothstep(.72,.98,length(vec2((p.x+p.y)*1.4,(p.x-p.y)*.7)));
 if(form==4.) a=(1.-smoothstep(.72,.97,d))*(.3+.7*smoothstep(.48,.74,d));
 gl_FragColor=vec4(ink.rgb,ink.a*a);
 #include <colorspace_fragment>
 }`,
  })
  const sparks = new T.Points(g, m)
  sparks.name = mountsForBody?.name ?? 'Classic · effekter'
  sparks.visible = false
  sparks.frustumCulled = false
  sparks.renderOrder = 2
  mesh.add(sparks)
  const base = new T.Vector3(),
    other = new T.Vector3(),
    c = new T.Color(),
    light = new T.Color(),
    o = new T.Color()
  return {
    apply(v) {
      fx = v.fx
      level = v.level
      const mounts = [
        v.tip,
        v.horn,
        v.ridge,
        v.tipLength,
        v.hornLength,
        v.ridgeHeight,
        v.hornSpread,
        v.tipWidth,
        v.ridgeWidth,
      ].join()
      if (!mountsForBody && fx !== 'none' && (key !== mounts || origin !== mesh.geometry)) {
        indices = effectAnchors(mesh.geometry, v)
        origin = mesh.geometry
        key = mounts
      }
    },
    beforeRender({ time: t, camera, clay, clip, height }) {
      sparks.visible = fx !== 'none' && !clay
      if (!sparks.visible) return
      const [anchor, a, b] = presets[fx]
      if (mountsForBody) mountsForBody.place(fx, base, other)
      else mesh.getVertexPosition(indices[anchor], base)
      const scale = mountsForBody?.scale ?? 1
      const k =
        level === 'strong'
          ? 1.35
          : level === 'quiet'
            ? 0.48
            : (clip === 'flight' ? 0.9 : 0.72) + 0.15 * Math.sin(t * 2)
      const n = Math.round(17 * k)
      const size = mesh.matrixWorld.getMaxScaleOnAxis()
      m.uniforms.ratio.value = height * camera.projectionMatrix.elements[5] * size * scale * 0.5
      m.uniforms.form.value = { fire: 1, ice: 2, stars: 2, petals: 3, grove: 3, venom: 4, water: 4 }[fx] ?? 0
      if (!mountsForBody && fx === 'electric') mesh.getVertexPosition(indices[10456], other)
      c.set(a)
      light.set(b)
      for (let i = 0; i < n; i++) {
        const q = (t * (fx === 'fire' ? 1.4 : fx === 'water' ? 0.88 : 0.48) + i * 0.618034) % 1
        const r = i * 5.17 + t * 2
        let x = 0.56 * q * Math.cos(r),
          z = 0.42 * q * Math.sin(r),
          y = 0.8 * q,
          s = 0.13,
          alpha = Math.sin(q * Math.PI)
        switch (fx) {
          case 'fire':
            x = q * 0.25 * Math.sin(t * 7 + q * 4)
            z *= 0.32
            y = q * 0.94
            s = 0.49 * (1 - q) + 0.04
            alpha = (1 - q) * 0.92
            break
          case 'ice':
            x = q * 0.97
            y = 0.23 + Math.sin(4 * q) * 0.4
            break
          case 'water':
            y = 0.96 * Math.sin(3.6 * q)
            x = q * 0.9
            break
          case 'electric': {
            const u = i / (n - 1),
              j = Math.floor(t * 14)
            x = (other.x - base.x) * u
            y =
              (other.y - base.y) * u +
              0.25 * Math.sin(Math.PI * u) +
              0.07 * k * Math.sin(i * 12 + j) * Math.sin(Math.PI * u)
            z = (other.z - base.z) * u
            alpha = Math.sin(t * 4) > 0.5 ? 0.98 : i === 0 || i === n - 1 ? 0.63 : 0
            s = 0.27
            break
          }
          case 'stars':
            y = 0.35 + 0.36 * Math.sin(r)
            s = 0.21
            break
          case 'grove':
          case 'petals':
            x = 1.1 * q
            y = 0.48 * Math.sin(4 * q) + 0.14 * Math.cos(r)
            s = 0.22
            break
          case 'abyss':
            x = q * 1.3
            y = 0.32 * Math.sin(q * 6 + t * 3)
            s = 0.32
            break
          case 'dust':
            x = 0.58 * Math.sin(t * 5 + q * 11) * q
            z = 0.6 * q * Math.cos(t * 5 + q * 11)
            s = 0.2
            break
          case 'venom':
            s = 0.24 * (1 - q) + 0.05
            break
        }
        const reach = fx === 'electric' ? 1 : k * scale
        pos.setXYZ(i, base.x + x * reach, base.y + y * reach, base.z + z * reach)
        o.copy(c).lerp(light, fx === 'fire' ? 1 - q : (i % 5) / 4)
        shade.setXYZ(i, o.r, o.g, o.b)
        data.setXY(i, s * Math.sqrt(k), alpha)
      }
      g.setDrawRange(0, n)
      pos.needsUpdate = shade.needsUpdate = data.needsUpdate = true
    },
    dispose() {
      sparks.removeFromParent()
      g.dispose()
      m.dispose()
    },
  }
}
