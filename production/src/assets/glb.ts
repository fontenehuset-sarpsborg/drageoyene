/** Reads facts out of a GLB file without drawing it. Pure: bytes in, facts out. */
type Accessor = { count: number; componentType: number; type: string; min?: number[]; max?: number[] }
type Gltf = {
  asset: { generator?: string }
  extensionsRequired?: string[]
  accessors?: Accessor[]
  meshes?: { primitives: { attributes: Record<string, number>; indices?: number; material?: number }[] }[]
  nodes?: { name?: string; mesh?: number; skin?: number; children?: number[] }[]
  skins?: { joints: number[] }[]
  animations?: { name?: string; samplers: { input: number }[]; channels: { target: { path: string } }[] }[]
  materials?: { pbrMetallicRoughness?: { metallicFactor?: number; metallicRoughnessTexture?: unknown } }[]
  images?: { bufferView?: number; mimeType?: string; uri?: string }[]
  bufferViews?: { byteOffset?: number; byteLength: number }[]
}

export type GlbFacts = {
  bytes: number
  triangles: number
  drawCalls: number
  materials: number
  joints: number
  skins: number
  influences: number
  nodes: string[]
  clips: { name: string; start: number; seconds: number; tracks: number }[]
  images: { type: string; width: number; height: number; bytes: number }[]
  /** Pictures that are not packed in the file. */
  external: boolean
  extensions: string[]
  /** Names of the bones the surface can follow. */
  skinned: string[]
  shiny: boolean
  min: [number, number, number]
  max: [number, number, number]
}

const text = new TextDecoder()

export function readGlb(file: Uint8Array): GlbFacts {
  const view = new DataView(file.buffer, file.byteOffset, file.byteLength)
  if (file.byteLength < 20 || view.getUint32(0, true) !== 0x46546c67) throw new Error('Not a GLB file')
  if (view.getUint32(8, true) !== file.byteLength) throw new Error('The file is cut short or has extra bytes')
  const length = view.getUint32(12, true)
  const gltf = JSON.parse(text.decode(file.subarray(20, 20 + length))) as Gltf
  const body = file.subarray(20 + length + 8)
  const accessor = (i: number | undefined) => (i === undefined ? undefined : gltf.accessors?.[i])

  const facts: GlbFacts = {
    bytes: file.byteLength,
    triangles: 0,
    drawCalls: 0,
    materials: gltf.materials?.length ?? 0,
    joints: Math.max(0, ...(gltf.skins ?? []).map((s) => s.joints.length)),
    skins: gltf.skins?.length ?? 0,
    influences: 0,
    nodes: (gltf.nodes ?? []).map((n) => n.name ?? ''),
    clips: (gltf.animations ?? []).map((a) => ({
      name: a.name ?? '',
      start: Math.min(...a.samplers.map((s) => accessor(s.input)?.min?.[0] ?? 0)),
      seconds: Math.max(0, ...a.samplers.map((s) => accessor(s.input)?.max?.[0] ?? 0)),
      tracks: a.channels.length,
    })),
    images: [],
    external: (gltf.images ?? []).some((i) => i.bufferView === undefined),
    extensions: gltf.extensionsRequired ?? [],
    skinned: (gltf.skins ?? []).flatMap((s) => s.joints.map((j) => gltf.nodes?.[j]?.name ?? '')),
    // glTF counts a missing value as fully metallic.
    shiny: (gltf.materials ?? []).some((m) => (m.pbrMetallicRoughness?.metallicFactor ?? 1) > 0),
    min: [Infinity, Infinity, Infinity],
    max: [-Infinity, -Infinity, -Infinity],
  }
  for (const node of gltf.nodes ?? []) {
    const mesh = node.mesh === undefined ? undefined : gltf.meshes?.[node.mesh]
    for (const p of mesh?.primitives ?? []) {
      const position = accessor(p.attributes.POSITION)
      facts.drawCalls++
      facts.triangles += Math.floor((accessor(p.indices)?.count ?? position?.count ?? 0) / 3)
      const sets = Object.keys(p.attributes).filter((k) => k.startsWith('WEIGHTS_')).length
      facts.influences = Math.max(facts.influences, sets * 4)
      for (const i of [0, 1, 2] as const) {
        facts.min[i] = Math.min(facts.min[i], position?.min?.[i] ?? Infinity)
        facts.max[i] = Math.max(facts.max[i], position?.max?.[i] ?? -Infinity)
      }
    }
  }
  for (const image of gltf.images ?? []) {
    const at = image.bufferView === undefined ? undefined : gltf.bufferViews?.[image.bufferView]
    if (!at) continue
    const bytes = body.subarray(at.byteOffset ?? 0, (at.byteOffset ?? 0) + at.byteLength)
    facts.images.push({ type: image.mimeType ?? 'unknown', bytes: at.byteLength, ...imageSize(bytes) })
  }
  return facts
}

function imageSize(b: Uint8Array): { width: number; height: number } {
  const view = new DataView(b.buffer, b.byteOffset, b.byteLength)
  if (b.byteLength > 24 && view.getUint32(0) === 0x89504e47) {
    return { width: view.getUint32(16), height: view.getUint32(20) }
  }
  if (b.byteLength > 4 && view.getUint16(0) === 0xffd8) {
    let at = 2
    while (at + 9 < b.byteLength) {
      const marker = view.getUint16(at)
      const isFrame = marker >= 0xffc0 && marker <= 0xffcf && ![0xffc4, 0xffc8, 0xffcc].includes(marker)
      if (isFrame) return { height: view.getUint16(at + 5), width: view.getUint16(at + 7) }
      at += 2 + view.getUint16(at + 2)
    }
  }
  return { width: 0, height: 0 }
}
