import * as T from 'three'

/** Local seconds and normalized animation channels. The caller owns the socket
 * and death timing. out is negative until the last tongue goes dark. */
export type EmberFrame = {
  time: number
  size: number
  intensity: number
  motion: number
  particles: number
  power: number
  wind: number
  shock: number
  life: number
  out: number
  reduced: boolean
}

// Corresponding left/right points of the curling silhouette, with a depth
// offset so the S also reads in profile. The small foot dips into the socket.
type Profile = readonly [leftX: number, leftY: number, rightX: number, rightY: number, z: number][]

export type FlameShape = 'drop' | 'fork' | 'curl'

function volume(shape: FlameShape) {
  const pos: number[] = [],
    surface: number[] = [],
    index: number[] = []
  function sweep(profile: Profile, sides: number, tongue: boolean) {
    const left = new T.CatmullRomCurve3(
      profile.map(([x, y, , , z]) => new T.Vector3(x, y, z)),
      false,
      'catmullrom',
    )
    const right = new T.CatmullRomCurve3(
      profile.map(([, , x, y, z]) => new T.Vector3(x, y, z)),
      false,
      'catmullrom',
    )
    const rows = (profile.length - 1) * 2,
      first = pos.length / 3
    for (let i = 0; i <= rows; i++) {
      const l = left.getPoint(i / rows),
        r = right.getPoint(i / rows)
      for (let j = 0; j < sides; j++) {
        const a = (j * 2 * Math.PI) / sides,
          u = Math.cos(a),
          v = Math.sin(a)
        const p = l.clone().lerp(r, 0.5 + 0.5 * u)
        p.z += v * (r.x - l.x) * 0.45
        pos.push(p.x, p.y, p.z)
        // Continue the main colour bands across the short licking tip.
        if (tongue) surface.push((p.x - 0.47) * 1.61, (p.z + 0.059) * 1.85)
        else surface.push(u, v)
        if (i > 0) {
          const k = first + (i - 1) * sides + j,
            n = first + (i - 1) * sides + ((j + 1) % sides)
          index.push(k, k + sides, n, n, k + sides, n + sides)
        }
      }
    }
  }
  if (shape === 'drop') {
    // One round, unbroken tongue for a hatchling. Keep the foot sunk in the tip.
    sweep(
      [
        [0, -0.045, 0, -0.045, 0],
        [-0.13, 0.05, 0.14, 0.04, 0],
        [-0.39, 0.23, 0.3, 0.18, 0],
        [-0.53, 0.5, 0.44, 0.39, 0.015],
        [-0.55, 0.77, 0.46, 0.68, 0.036],
        [-0.44, 1.02, 0.39, 0.89, 0.05],
        [-0.22, 1.24, 0.25, 1.16, 0.06],
        [-0.14, 1.47, 0.12, 1.49, 0.035],
        [-0.17, 1.68, -0.03, 1.7, 0],
        [-0.24, 1.84, -0.24, 1.84, -0.04],
      ],
      14,
      false,
    )
  } else if (shape === 'fork') {
    // Overlapping bases keep the two tips joined through the entire beat.
    sweep(
      [
        [0, -0.025, 0, -0.025, 0],
        [-0.11, 0.066, 0.14, 0.044, 0],
        [-0.36, 0.24, 0.35, 0.22, 0.025],
        [-0.41, 0.45, 0.47, 0.46, 0.066],
        [-0.27, 0.71, 0.5, 0.71, 0.089],
        [-0.07, 0.98, 0.43, 0.92, 0.064],
        [0.01, 1.2, 0.35, 1.17, 0.025],
        [-0.01, 1.42, 0.31, 1.4, 0],
        [-0.16, 1.68, 0.15, 1.63, -0.045],
        [-0.21, 1.93, -0.21, 1.93, -0.085],
      ],
      14,
      false,
    )
    sweep(
      [
        [-0.15, 0.22, -0.15, 0.22, -0.015],
        [-0.38, 0.36, 0.05, 0.43, -0.03],
        [-0.56, 0.6, -0.09, 0.61, -0.055],
        [-0.61, 0.81, -0.27, 0.86, -0.073],
        [-0.57, 1.04, -0.39, 1.04, -0.08],
        [-0.61, 1.25, -0.61, 1.25, -0.098],
      ],
      10,
      false,
    )
  } else {
    sweep(
      [
        [0, -0.11, 0, -0.11, 0],
        [-0.135, 0, 0.135, 0, 0],
        [-0.092, 0.146, 0.319, 0.14, 0.03],
        [-0.295, 0.285, 0.495, 0.225, 0.067],
        [-0.435, 0.423, 0.566, 0.346, 0.109],
        [-0.472, 0.617, 0.524, 0.447, 0.123],
        [-0.384, 0.8, 0.499, 0.51, 0.101],
        [-0.196, 0.941, 0.631, 0.568, 0.04],
        [0.092, 0.988, 0.847, 0.706, -0.016],
        [0.235, 1.095, 0.93, 0.925, -0.097],
        [0.256, 1.24, 0.89, 1.15, -0.15],
        [0.139, 1.399, 0.772, 1.342, -0.13],
        [-0.005, 1.569, 0.55, 1.48, -0.068],
        [-0.016, 1.724, 0.236, 1.59, 0.04],
        [0.089, 1.86, 0.191, 1.771, 0.1],
        [0.318, 1.96, 0.318, 1.96, 0.15],
      ],
      14,
      false,
    )
    sweep(
      [
        [-0.04, 0.65, 0.12, 0.65, 0.02],
        [-0.1, 0.9, 0.2, 0.98, 0],
        [-0.186, 1.009, 0.072, 1.13, -0.02],
        [-0.26, 1.023, -0.18, 1.123, -0.04],
        [-0.38, 0.947, -0.38, 0.947, -0.06],
      ],
      8,
      true,
    )
  }
  const g = new T.BufferGeometry()
  g.setIndex(index)
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setAttribute('surface', new T.Float32BufferAttribute(surface, 2))
  return g
}
// Light, drifting cinders, and the little breath of smoke share a single
// transparent pass. Only these details face the viewer.
function motes() {
  const positions: number[] = [],
    index: number[] = [],
    mote: number[] = []
  // 0 halo, 1–4 smoke, 5–15 sparks.
  for (let i = 0; i < 16; i++) {
    const k = i * 4
    positions.push(-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0)
    mote.push(i, i, i, i)
    index.push(k, k + 1, k + 2, k, k + 2, k + 3)
  }
  const g = new T.BufferGeometry()
  g.setIndex(index)
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('mote', new T.Float32BufferAttribute(mote, 1))
  return g
}

const channels = `
  uniform float seconds, motion, power, shock, wind, warmth, life, age, density;
 `
const drift = `
  vec3 drift(vec3 p){
    float h=max(p.y,0.)*.51;
    float wave=seconds*5.1-7.8*h;
    float sway=motion*h;
    p.x+=sway*(.126*sin(wave)+.064*sin(1.24*wave+.8)) - wind*h*(.64+.43*h);
    p.z+=sway*(.15*cos(.83*wave)-.06*sin(1.47*wave));
    p.y+=sway*(.071*sin(wave*.78)+.036*cos(1.47*wave));
    return p;
  }
`

/** A tail ornament in local Y-up space. No accumulated state, scene lights,
 * texture lookups or per-frame geometry uploads, even on a reverse seek. */
export function createEmber(shape: FlameShape = 'curl') {
  const root = new T.Group()
  const uniforms = {
    seconds: { value: 0 },
    motion: { value: 0 },
    power: { value: 0 },
    shock: { value: 0 },
    wind: { value: 0 },
    warmth: { value: 0 },
    life: { value: 0 },
    age: { value: 0 },
    density: { value: 0 },
  }
  const body = new T.Mesh(
    volume(shape),
    new T.ShaderMaterial({
      uniforms,
      toneMapped: false,
      vertexShader:
        channels +
        drift +
        `
      attribute vec2 surface;
      varying vec2 shape;
      void main(){
        vec3 p=drift(position);
        float h=max(position.y,0.)*.51;
        // Project the local rings across the eye, for painted bands of
        // constant width around the real mesh even as the neck bends.
        vec2 across=vec2(modelViewMatrix[2].z,-modelViewMatrix[0].z);
        across/=max(length(across),.001);
        vec2 core=vec2(-.12*sin(10.5*h-2.1),.075*cos(10.*h));
        shape=vec2(dot(surface-core,across),h);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,
      fragmentShader:
        channels +
        `
      varying vec2 shape;
      void main(){
        float y=shape.y;
        float heat=1.-abs(shape.x)-.92*smoothstep(.45,.95,y)-.68*(1.-smoothstep(.0,.2,y));
        heat+=.063*motion*sin(y*12.-seconds*5.1)+.19*(warmth-.8)+.09*power;
        vec3 c=mix(vec3(.84,.038,.001),vec3(1.,.128,.002),smoothstep(-.18,.22,heat));
        c=mix(c,vec3(1.,.341,.007),smoothstep(.14,.41,heat));
        c=mix(c,vec3(1.,.70,.052),smoothstep(.43,.59,heat));
        c=mix(c,vec3(1.,.96,.36),smoothstep(.675,.785,heat));
        c=mix(vec3(.66,.04,.008),c,.32+.68*life);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }
    `,
    }),
  )
  const sparks = new T.Mesh(
    motes(),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      vertexShader:
        channels +
        drift +
        `
      attribute float mote;
      varying vec3 tile;
      varying vec4 tint;
      void main(){
        float i=mote;
        float seed=fract(i*.693);
        vec3 p;
        vec2 radius;
        float angle=0.;
        if(i<1.) {
          float ember=age<0.?0.:density*(1.-smoothstep(.0,.35,age));
          p=drift(vec3(.12,.72,0.))*life+vec3(0.,.14*ember,0.);
          radius=vec2(1.45,1.48)*life+.68*ember;
          tint=vec4(1.,.57,.19,(.39*warmth+.09*power)*life+.57*ember);
        }else if(i<5.){
          float t=max(0.,age-.09*(i-1.));
          p=vec3(.17*sin(5.*t+seed*2.)-.20*t,.04+t*(.9+.24*seed),.1*seed);
          radius=vec2(.08+.3*t);
          tint=vec4(.25,.19,.20, density*.38*smoothstep(0.,.13,t)*(1.-smoothstep(.2,1.0,t)));
        }else{
          float n=i-5.;
          float t=fract(seed+seconds*(.56+.26*seed));
          float a=i*2.68+.83*t;
          float span=.59+.44*sin(t*2.9);
          p=drift(vec3(.22+span*cos(a),.38+t*1.89,span*sin(a)))*life;
          float f=smoothstep(0.,.2,t)*(1.-smoothstep(.6,1.,t))*life;
          float count=density*(9.+2.*max(shock,power));
          if(age>=0.){
            // Once detached, no wrapping or resampling the live cycle.
            a=i*2.68+.48*age;
            t=age*(1.25+.64*seed);
            p=vec3(.60*cos(a),1.13+.38*seed,.60*sin(a))*t;
            p.y+=.071-.68*t*t;
            f=1.-smoothstep(.02,.96,t);
            count=density*8.;
          }
          angle=sin(a)*.76-wind*.43;
          radius=vec2(.051,.126)*(.64+.44*seed)*f;
          tint=vec4(1.,.37,.006,clamp(count-n,0.,1.)*f);
        }
        tile=vec3(position.xy,mote);
        vec4 center=modelViewMatrix*vec4(p,1.);
        vec2 d=tint.a>0.?position.xy*radius:vec2(0.);
        center.xy+=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*d*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }
    `,
      fragmentShader: `
      varying vec3 tile;
      varying vec4 tint;
      void main(){
        float r=dot(tile.xy,tile.xy);
        vec4 c=tint;
        if(tile.z<5.) c.a*=pow(max(0.,1.-r),3.);
        else{
          float leaf=abs(tile.x)+tile.y*tile.y;
          c.a*=1.-smoothstep(.82,1.,leaf);
          c.rgb=mix(vec3(1.,1.,.44),tint.rgb,smoothstep(.08,.70,leaf));
        }
        gl_FragColor=c;
        #include <colorspace_fragment>
      }
    `,
    }),
  )
  // Both meshes move outside their bind bounds in the vertex shaders.
  body.frustumCulled = sparks.frustumCulled = false
  body.name = 'flame'
  sparks.name = 'cinders'
  root.add(body, sparks)
  function pose(f: EmberFrame) {
    const still = f.reduced,
      life = f.life
    uniforms.seconds.value = still || !f.motion ? 0 : f.time
    uniforms.motion.value = still ? 0 : f.motion
    uniforms.power.value = f.power
    uniforms.shock.value = f.shock
    uniforms.wind.value = f.wind
    uniforms.life.value = life
    uniforms.age.value = f.out
    uniforms.warmth.value = f.intensity
    uniforms.density.value = still ? 0 : f.particles
    root.scale.setScalar(f.size)
    const width = Math.sqrt(life) * (1 + 0.1 * f.power + 0.09 * f.shock)
    body.scale.set(width, life * (0.93 + 0.17 * f.power - 0.19 * f.shock), width)
    body.visible = life > 0
    sparks.visible = life > 0 || (!still && f.particles > 0 && f.out >= 0 && f.out < 1.27)
    root.visible = body.visible || sparks.visible
  }
  function dispose() {
    root.removeFromParent()
    for (const mesh of [body, sparks]) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
  }
  return { root, pose, dispose }
}
