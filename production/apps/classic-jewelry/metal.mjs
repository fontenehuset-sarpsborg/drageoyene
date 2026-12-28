import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  ShaderMaterial,
  Vector3 as V,
} from 'three'

// One opaque pass for all pieces. Studio reflections are analytic, so this
// material consumes no texture units and requires no environment image.
export function polished() {
  return new ShaderMaterial({
    side: DoubleSide,
    vertexShader: `
   attribute vec4 alloy;
   varying vec3 vN,vEye;
   varying vec4 vTint;
   void main(){
    vec4 pos=modelViewMatrix*vec4(position,1.);
    vN=normalMatrix*normal;
    vEye=-pos.xyz;
    vTint=alloy;
    gl_Position=projectionMatrix*pos;
   }
  `,
    fragmentShader: `
   varying vec3 vN,vEye;
   varying vec4 vTint;
   void main(){
    vec3 n=normalize(vN);
    vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vEye);
    if(dot(n,eye)<0.)n=-n;
    vec3 r=reflect(-eye,n);
    vec3 key=normalize(vec3(-.41,.68,.59));
    float k=dot(n,key);
    float edge=pow(1.-clamp(dot(n,eye),0.,1.),2.);
    float sky=smoothstep(-.14,.55,r.y);
    float bounce=smoothstep(.06,.64,-r.y);
    float strip=pow(max(0.,1.-abs(dot(r,vec3(.26,.94,.17))-.57)),20.);
    float glint=pow(max(0.,dot(r,key)),23.)+.63*pow(max(0.,dot(r,normalize(vec3(.84,.26,.44)))),34.);
    vec3 c=vTint.rgb;
    if(vTint.w<.5){
     vec3 spec=mix(c,vec3(1.),.38);
     c*=.17+1.14*sky+.65*bounce+.24*max(0.,k);
     c+=spec*(.68*strip+.45*edge)+vec3(1.,.92,.78)*1.04*glint;
    }else if(vTint.w<1.5){
     float flash=pow(max(0.,dot(r,normalize(vec3(.31,-.78,.37)))),4.);
     c*=.29+.8*max(0.,k)+1.44*flash+.43*edge;
     c+=vec3(.64,.89,1.)*(.6*strip+.76*glint+.12*edge);
    }else{
     c*=.42+.72*max(0.,k)+.3*sky;
     c+=vec3(.83,.89,1.)*(.22*edge+.71*glint);
    }
    gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `,
  })
}

const tau = 2 * Math.PI
export const vec = (x = 0, y = 0, z = 0) => new V(x, y, z)
export function palette(colors) {
  if (
    !Array.isArray(colors) ||
    colors.length !== 3 ||
    !Array.from(colors).every((c) => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c))
  )
    throw new RangeError('Three hex colours required')
  const [metal, gem, pearl] = colors.map((c) => new Color(c))
  return [
    metal,
    gem,
    pearl,
    metal.clone().multiplyScalar(0.23),
    gem.clone().multiplyScalar(0.22),
    metal.clone().lerp(pearl, 0.33),
  ]
}
export function build(game = false, compact = false) {
  const p = [],
    n = [],
    index = [],
    ink = [],
    runs = [],
    ranges = []
  const tint = 0
  function use(matrix) {
    runs.push({ matrix, begin: p.length })
  }
  function vertex(v, normal, t = tint) {
    n.push(normal.x, normal.y, normal.z)
    p.push(v.x, v.y, v.z)
    ink.push(t)
    return ink.length - 1
  }
  function face(a, b, c, t) {
    const q = b.clone().sub(a).cross(c.clone().sub(a)).normalize()
    index.push(vertex(a, q, t), vertex(b, q, t), vertex(c, q, t))
  }
  function join(a, b) {
    // Two edges define a double-sided ribbon. Do not duplicate its back face.
    for (let i = 0; i < (a.length === 2 ? 1 : a.length); i++) {
      const j = (i + 1) % a.length
      index.push(a[i], a[j], b[i], a[j], b[j], b[i])
    }
  }
  function part(slot, owner, fn) {
    const start = ink.length
    fn()
    ranges.push({ slot, owner, start, count: ink.length - start })
  }
  // A curved wire with regular sections. The tilt rotates a link along
  // its long axis, making it possible to alternate links in a chain.
  function link(x, y, z, rx, ry, r, t = 0, tilt = 0, div = 16, sides = 6) {
    // Keep link centres and openings at a distance, with fewer wire faces.
    if (game) {
      div = r < 0.011 ? 4 : rx > 0.14 ? 12 : rx > 0.07 ? 8 : 6
      sides = r < 0.018 ? 3 : 4
    }
    if (compact) {
      div = rx < 0.05 ? 4 : rx < 0.14 ? 6 : 10
      sides = 2
    }
    const u = vec(1, 0, 0),
      v = vec(0, Math.cos(tilt), Math.sin(tilt)),
      w = u.clone().cross(v)
    let prev, first
    for (let i = 0; i < div; i++) {
      const a = (tau * i) / div,
        c = Math.cos(a),
        s = Math.sin(a)
      const center = vec(x, y, z)
        .addScaledVector(u, rx * c)
        .addScaledVector(v, ry * s)
      const side = u
        .clone()
        .multiplyScalar(c / Math.abs(rx))
        .addScaledVector(v, s / Math.abs(ry))
        .normalize()
      const row = []
      for (let j = 0; j < sides; j++) {
        const b = (tau * j) / sides
        const d = side.clone().multiplyScalar(Math.cos(b)).addScaledVector(w, Math.sin(b))
        row.push(vertex(center.clone().addScaledVector(d, r), compact ? w : d, t))
      }
      if (prev) join(prev, row)
      else first = row
      prev = row
    }
    join(prev, first)
  }
  function bead(x, y, z, r, t = 2, div = 10, steps = 6) {
    if (game) {
      div = r >= 0.08 ? 7 : r >= 0.05 ? 6 : 5
      steps = r >= 0.08 ? 4 : r >= 0.05 ? 3 : 2
    }
    if (compact) {
      div = 4
      steps = 2
    }
    const top = vertex(vec(x, y + r, z), vec(0, 1, 0), t)
    const bottom = vertex(vec(x, y - r, z), vec(0, -1, 0), t)
    let prev
    for (let j = 1; j < steps; j++) {
      const a = (Math.PI * j) / steps,
        row = []
      for (let i = 0; i < div; i++) {
        const b = (tau * i) / div
        const d = vec(Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b))
        row.push(vertex(vec(x, y, z).addScaledVector(d, r), d, t))
      }
      if (prev) join(prev, row)
      else for (let i = 0; i < div; i++) index.push(top, row[i], row[(i + 1) % div])
      prev = row
    }
    for (let i = 0; i < div; i++) index.push(bottom, prev[(i + 1) % div], prev[i])
  }
  function cut(x, y, z, points, depth, t = 1, table = 0.56) {
    const ring = (k, d) => points.map(([a, b]) => vec(x + a * k, y + b * k, z + depth * d))
    const front = ring(table, 0.84),
      rim = ring(1, 0.21),
      back = ring(0.91, -0.36)
    const crown = vec(x, y, z + depth),
      base = vec(x, y, z - depth * 0.72)
    for (let i = 0; i < points.length; i++) {
      const j = (i + 1) % points.length
      // Preserve the outline and both faces of every stone at game distance.
      if (game) {
        face(crown, rim[i], rim[j], t)
        if (!compact) face(base, rim[j], rim[i], t)
        continue
      }
      face(crown, front[i], front[j], t)
      face(front[i], rim[i], rim[j], t)
      face(front[i], rim[j], front[j], t)
      face(rim[i], back[i], back[j], t)
      face(rim[i], back[j], rim[j], t)
      face(base, back[j], back[i], t)
    }
  }
  function finish(colors) {
    const g = new BufferGeometry(),
      positions = new BufferAttribute(new Float32Array(p.length), 3),
      normals = new BufferAttribute(new Float32Array(n.length), 3)
    positions.setUsage(DynamicDrawUsage)
    normals.setUsage(DynamicDrawUsage)
    const alloy = new BufferAttribute(new Float32Array(ink.length * 4), 4)
    g.setAttribute('position', positions)
    g.setAttribute('normal', normals)
    g.setAttribute('alloy', alloy)
    g.setIndex(index)
    const local = new Float32Array(p),
      axes = new Float32Array(n)
    for (let i = 0; i < runs.length; i++) runs[i].end = runs[i + 1]?.begin ?? p.length
    function paint(owner, swatches) {
      const pal = palette(swatches)
      for (const range of ranges) {
        if (range.owner !== owner) continue
        for (let i = range.start; i < range.start + range.count; i++) {
          const code = ink[i],
            c = pal[code]
          alloy.setXYZW(i, c.r, c.g, c.b, code === 2 ? 2 : code === 1 || code === 4 ? 1 : 0)
        }
      }
      alloy.needsUpdate = true
    }
    for (const [owner, swatches] of Object.entries(colors)) paint(owner, swatches)
    function transform() {
      const a = positions.array,
        b = normals.array
      for (const run of runs) {
        const e = run.matrix.elements
        for (let k = run.begin; k < run.end; k += 3) {
          const x = local[k],
            y = local[k + 1],
            z = local[k + 2],
            u = axes[k],
            v = axes[k + 1],
            w = axes[k + 2]
          for (let j = 0; j < 3; j++) {
            a[k + j] = e[j] * x + e[j + 4] * y + e[j + 8] * z + e[12 + j]
            b[k + j] = e[j] * u + e[j + 4] * v + e[j + 8] * w
          }
        }
      }
      positions.needsUpdate = normals.needsUpdate = true
      g.boundingSphere = g.boundingBox = null
    }
    return { g, paint, transform, ranges: Object.freeze(ranges.map(Object.freeze)) }
  }
  return { game, compact, use, vertex, face, join, part, link, bead, cut, finish }
}

export function star(r, points = 4, inner = 0.52, h = 1, turn = 0) {
  return Array.from({ length: points * 2 }, (_, i) => {
    const t = turn + (Math.PI * i) / points,
      a = (i % 2 ? inner : 1) * r
    return [Math.sin(t) * a, Math.cos(t) * a * h]
  })
}
