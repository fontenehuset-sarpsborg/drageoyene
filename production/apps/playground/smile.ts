import * as T from 'three'

// Recess inside the curved lip. The coordinates are measured on Classic's
// bind pose in glTF axes. The line deforms with the face across UV seams.
function smileLine(material: T.MeshStandardMaterial) {
  const before = material.onBeforeCompile
  const key = material.customProgramCacheKey
  const variant = key.call(material)
  material.customProgramCacheKey = () => `${variant}:classic-smile-2`
  material.onBeforeCompile = function (shader, renderer) {
    before.call(this, shader, renderer)
    shader.vertexShader =
      'varying vec3 vSmile;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSmile = position;')
    shader.fragmentShader =
      'varying vec3 vSmile;\n' +
      shader.fragmentShader.replace(
        '#include <map_fragment>',
        `
      #include <map_fragment>
      float smileFeather=clamp(max(fwidth(vSmile.y),fwidth(vSmile.x))*.67,.0027,.013);
      if(vSmile.x>2.41 && vSmile.y>2.59 && vSmile.y<3.04) {
        float t=atan(abs(vSmile.z),vSmile.x-2.41)/1.39626;
        float endFade=1.-smoothstep(.985,1.075,t);
        float seam=2.723+.229*t*t*t*(.70+.30*t)-.044*smoothstep(.97,1.085,t);
        float h=vSmile.y-seam;
        float top=(.011+.004*smoothstep(.37,.72,t))*endFade;
        float bottom=-(.040+.016*smoothstep(.07,.60,t))*(1.-smoothstep(.44,1.12,t));
        float blush=1.-smoothstep(.005,.028,abs(h-bottom));
        diffuseColor.rgb+=vec3(.036,.012,.004)*blush*endFade;
        float inside=smoothstep(-smileFeather,smileFeather,min(top-h,h-bottom))*endFade;
        float width=max(.001,top-bottom);
        float innerHeight=clamp((h-bottom)/width,0.,1.);
        vec3 mouth=mix(vec3(.12,.015,.019),vec3(.025,.002,.004),smoothstep(.05,.74,innerHeight));
        mouth*=1.-.55*smoothstep(.26,.87,t);
        float tongue=1.-smoothstep(.18,.62,innerHeight+1.3*t*t);
        mouth=mix(mouth,vec3(.405,.06,.054),tongue*.88);
        float edge=smoothstep(.0,.18,min(innerHeight,1.-innerHeight));
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.018,.001,.003),mouth,edge),inside);
      }
    `,
      )
  }
  material.needsUpdate = true
  return () => {
    material.onBeforeCompile = before
    material.customProgramCacheKey = key
    material.needsUpdate = true
  }
}

// Both gently curved canines share one draw and one material. The top ring
// is buried inside the snout, and the tip tapers down towards the lower lip.
function canines() {
  const vertices: number[] = [],
    colors: number[] = [],
    indices: number[] = []
  const n = 14
  // Radial offset from x = 2.41, height, half-width, half-depth and tint.
  const rings = [
    [0.353, 2.804, 0.026, 0.015, 0.28],
    [0.372, 2.775, 0.032, 0.016, 0.67],
    [0.372, 2.754, 0.026, 0.015, 0.98],
    [0.366, 2.733, 0.017, 0.012, 1],
    // biome-ignore lint/suspicious/noApproximativeNumericConstant: measured Y of the canine tip
    [0.358, 2.718, 0.008, 0.006, 1],
    [0.356, 2.715, 0.002, 0.002, 1],
  ] as const
  for (const side of [1, -1]) {
    const base = vertices.length / 3
    for (const [k, [distance, y, w, r, shade]] of rings.entries()) {
      const angle = 0.787 + 0.001 * k * k
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * i) / n
        const d = distance + r * Math.cos(a)
        const b = w * Math.sin(a)
        const x = d * Math.cos(angle) - b * Math.sin(angle)
        const z = d * Math.sin(angle) + b * Math.cos(angle)
        vertices.push(2.41 + x, y + 0.5 * b, side * z)
        colors.push(shade, shade * 0.85, shade * 0.58)
        if (k > 0) {
          const j = base + k * n + i,
            next = base + k * n + ((i + 1) % n)
          indices.push(j - n, next - n, j, next - n, next, j)
        }
      }
    }
    const last = base + n * (rings.length - 1)
    for (let i = 1; i < n - 1; i++) indices.push(base, base + i + 1, base + i, last, last + i, last + i + 1)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  // The other side mirrors both the positions and triangle winding.
  for (let k = indices.length / 2; k < indices.length; k += 3) {
    const a = indices[k],
      b = indices[k + 1]
    if (a !== undefined && b !== undefined) {
      indices[k] = b
      indices[k + 1] = a
    }
  }
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}

export function attachSmile(mesh: T.SkinnedMesh) {
  const skeleton = mesh.skeleton,
    index = skeleton.bones.findIndex((b) => b.name === 'head')
  const head = skeleton.bones[index],
    inverse = skeleton.boneInverses[index]
  if (!head || !inverse || !(mesh.material instanceof T.MeshStandardMaterial))
    throw new Error('Classic smile needs a rigged head and its own surface')
  const restore = smileLine(mesh.material)
  const geometry = canines()
  geometry.applyMatrix4(inverse.clone().multiply(mesh.bindMatrix))
  const material = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.56 })
  const teeth = new T.Mesh(geometry, material)
  teeth.name = 'ClassicTeeth'
  head.add(teeth)
  return {
    dispose() {
      teeth.removeFromParent()
      geometry.dispose()
      material.dispose()
      restore()
    },
  }
}
