/** Install selected skeletal and facial clips on the same rig. No retargeting or mesh conversion. */
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { Matrix4, Quaternion, Vector3 } from 'three'
import { checkFormat } from './format.ts'
import { mayWrite } from './private.ts'

type Attributes = Record<string, number>
type View = { buffer: number; byteOffset?: number; byteLength: number; byteStride?: number }
type Accessor = {
  bufferView?: number
  byteOffset?: number
  sparse?: { indices: { bufferView: number }; values: { bufferView: number } }
  count: number
  type: string
  componentType: number
}
type Bone = {
  name?: string
  mesh?: number
  skin?: number
  children?: number[]
  matrix?: number[]
  translation?: number[]
  rotation?: number[]
  scale?: number[]
}
type Clip = {
  name: string
  channels: { sampler: number; target: { node: number; path: string } }[]
  samplers: { input: number; output: number; interpolation?: string }[]
}
type Model = {
  extensionsUsed?: string[]
  nodes: Bone[]
  skins: { joints: number[]; inverseBindMatrices?: number }[]
  meshes?: {
    name?: string
    extras?: { targetNames?: string[] }
    primitives: { attributes: Attributes; indices?: number; targets?: Attributes[] }[]
  }[]
  images?: { bufferView: number }[]
  buffers: [{ byteLength: number; uri?: string }]
  bufferViews: View[]
  accessors: Accessor[]
  animations?: Clip[]
}

function at<T>(items: T[], i: number) {
  const item = items[i]
  if (item === undefined) throw new Error(`Missing glTF index ${i}`)
  return item
}

async function validate(file: Buffer) {
  const issue = (await checkFormat(file)).find((m) => m.level === 'error')
  if (issue) throw new Error(issue.text)
}

async function open(file: Buffer, donor = false) {
  if (file.toString('ascii', 0, 4) !== 'glTF') throw new Error('Expected a GLB')
  await validate(file)
  const end = 20 + file.readUInt32LE(12)
  // Keep the donor's mesh labels for matching. No donor mesh is copied.
  const doc: Model = JSON.parse(file.toString('utf8', 20, end), function (this: object, key, value) {
    if (donor && key === 'extras' && !Object.hasOwn(this, 'primitives')) return undefined
    return value
  })
  if (
    doc.extensionsUsed ||
    doc.buffers?.length !== 1 ||
    doc.buffers[0].uri ||
    doc.images?.some((i) => i.bufferView === undefined) ||
    file.readUInt32LE(end + 4) !== 0x004e4942
  )
    throw new Error('Use a self-contained GLB without extensions')
  // A zero-based sparse morph stores only the vertices that move. Its two
  // views must survive repacking, but animation keys must still be dense.
  const morphs = new Set<number>()
  for (const mesh of doc.meshes ?? [])
    for (const p of mesh.primitives)
      for (const t of p.targets ?? [])
        for (const [kind, i] of Object.entries(t)) if (kind === 'POSITION' || kind === 'NORMAL') morphs.add(i)
  if (
    doc.accessors?.some((a, i) =>
      a.sparse ? !morphs.has(i) || a.bufferView !== undefined : a.bufferView === undefined,
    )
  )
    throw new Error('Only zero-based sparse position and normal morph targets are supported')
  if (doc.skins?.length !== 1) throw new Error('Expected one skin')
  const names = doc.animations?.map((a) => a.name) ?? []
  if (names.some((n) => !n?.trim()) || new Set(names).size !== names.length)
    throw new Error('Clips need unique names')
  return { doc, body: file.subarray(end + 8) }
}

function rest(node: Bone) {
  if (node.matrix) return new Matrix4().fromArray(node.matrix)
  return new Matrix4().compose(
    new Vector3().fromArray(node.translation ?? [0, 0, 0]),
    new Quaternion().fromArray(node.rotation ?? [0, 0, 0, 1]),
    new Vector3().fromArray(node.scale ?? [1, 1, 1]),
  )
}

// Require the whole joint hierarchy and rest pose to agree, including non-joint parents.
function matchRig(base: Model, source: Model) {
  const parents = (doc: Model) =>
    new Map(doc.nodes.flatMap((node, i) => (node.children ?? []).map((child) => [child, i] as const)))
  const from = parents(source),
    to = parents(base)
  const joints = at(base.skins, 0).joints,
    originals = at(source.skins, 0).joints
  if (joints.length !== originals.length) throw new Error('Different joint counts')
  const ids = new Map<number, number>()
  function match(i: number): number {
    const known = ids.get(i)
    if (known !== undefined) return known
    const bone = at(source.nodes, i),
      name = bone.name
    const named = (node: Bone) => node.name === name
    if (!name || source.nodes.filter(named).length !== 1 || base.nodes.filter(named).length !== 1)
      throw new Error(`Missing or ambiguous rig node: ${name}`)
    const j = base.nodes.findIndex(named)
    const parent = from.get(i)
    if ((parent === undefined ? undefined : match(parent)) !== to.get(j))
      throw new Error(`Different parent: ${name}`)
    const pose = rest(at(base.nodes, j))
    if (rest(bone).elements.some((v, k) => Math.abs(v - at(pose.elements, k)) > 1e-5))
      throw new Error(`Different rest pose: ${name}`)
    ids.set(i, j)
    return j
  }
  for (const i of originals) if (!joints.includes(match(i))) throw new Error('Different joint sets')
  // Matching a facial channel must never grant a mesh node permission to
  // receive bone transforms. Weight tracks are positional, so order matters.
  const transforms = new Map(ids)
  const morph = remap((i) => {
    const j = match(i)
    const a = face(source, i),
      b = face(base, j)
    if (
      a.name !== b.name ||
      a.skin !== b.skin ||
      a.names.length !== b.names.length ||
      a.names.some((name, k) => name !== b.names[k])
    )
      throw new Error('Different morph mesh or ordered target names')
    return j
  })
  return { transforms, morph }
}

function face(doc: Model, i: number) {
  const node = at(doc.nodes, i)
  const mesh = node.mesh === undefined ? undefined : doc.meshes?.[node.mesh]
  const names = mesh?.extras?.targetNames
  if (
    !mesh?.name ||
    !Array.isArray(names) ||
    !names.length ||
    names.some((n) => typeof n !== 'string' || !n.trim()) ||
    new Set(names).size !== names.length ||
    mesh.primitives.some((p) => p.targets?.length !== names.length)
  )
    throw new Error('Expected a named mesh with one unique name per morph target')
  return { name: mesh.name, skin: node.skin, names }
}

function pack(doc: Model, body: Buffer) {
  doc.buffers[0].byteLength = body.length
  const json = Buffer.from(JSON.stringify(doc))
  const size = json.length + padding(json.length)
  const file = Buffer.alloc(28 + size + body.length, 0x20)
  file.write('glTF')
  file.writeUInt32LE(2, 4)
  file.writeUInt32LE(file.length, 8)
  file.writeUInt32LE(size, 12)
  file.write('JSON', 16)
  json.copy(file, 20)
  file.writeUInt32LE(body.length, 20 + size)
  file.writeUInt32LE(0x004e4942, 24 + size)
  body.copy(file, 28 + size)
  return file
}

const padding = (length: number) => (4 - (length % 4)) % 4

// Several channels may use the same key times, or share a track with another clip.
function remap(copy: (index: number) => number) {
  const indices = new Map<number, number>()
  return (index: number) => {
    const existing = indices.get(index)
    if (existing !== undefined) return existing
    const id = copy(index)
    indices.set(index, id)
    return id
  }
}

export async function installClips(base: Buffer, donor: Buffer, names: string[]) {
  if (!names.length || new Set(names).size !== names.length) throw new Error('Select distinct clip names')
  const { doc, body } = await open(base)
  const source = await open(donor, true)
  const nodes = matchRig(doc, source.doc)

  // Rebuild from reachable data. Replacing a clip releases its old tracks, even after many edits.
  const parts: Buffer[] = [],
    views: View[] = [],
    accessors: Accessor[] = []
  let offset = 0
  function append(view: View, bytes: Buffer) {
    const index = views.push({ ...view, byteOffset: offset }) - 1
    const pad = padding(bytes.length)
    parts.push(bytes, Buffer.alloc(pad))
    offset += bytes.length + pad
    return index
  }
  const keepView = remap((index) => {
    const view = at(doc.bufferViews, index),
      start = view.byteOffset ?? 0
    return append(view, body.subarray(start, start + view.byteLength))
  })
  const keep = remap((index) => {
    const a = at(doc.accessors, index)
    if (a.bufferView !== undefined) a.bufferView = keepView(a.bufferView)
    if (a.sparse)
      for (const part of [a.sparse.indices, a.sparse.values]) part.bufferView = keepView(part.bufferView)
    return accessors.push(a) - 1
  })
  for (const image of doc.images ?? []) image.bufferView = keepView(image.bufferView)
  for (const mesh of doc.meshes ?? [])
    for (const p of mesh.primitives) {
      if (p.indices !== undefined) p.indices = keep(p.indices)
      for (const attributes of [p.attributes, ...(p.targets ?? [])])
        for (const [key, index] of Object.entries(attributes)) attributes[key] = keep(index)
    }
  for (const skin of doc.skins)
    if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = keep(skin.inverseBindMatrices)

  // A donor view may also hold unrelated data. Copy only the selected float keys.
  const track = remap((index) => {
    const a = at(source.doc.accessors, index)
    if (a.bufferView === undefined || a.sparse) throw new Error('Expected dense animation tracks')
    const view = at(source.doc.bufferViews, a.bufferView)
    const width = { SCALAR: 1, VEC3: 3, VEC4: 4 }[a.type]
    if (!width || a.componentType !== 5126 || view.byteStride) throw new Error('Expected packed float tracks')
    const start = (view.byteOffset ?? 0) + (a.byteOffset ?? 0),
      byteLength = 4 * width * a.count
    const bufferView = append({ buffer: 0, byteLength }, source.body.subarray(start, start + byteLength))
    return accessors.push({ ...a, byteOffset: 0, bufferView }) - 1
  })
  const order = new Set([...(doc.animations ?? []).map((a) => a.name), ...names])
  doc.animations = Array.from(order, (name) => {
    const replace = names.includes(name)
    const clip = (replace ? source.doc : doc).animations?.find((a) => a.name === name)
    if (!clip) throw new Error(`Missing clip: ${name}`)
    if (replace) {
      if (new Set(clip.channels.map((c) => c.sampler)).size !== clip.samplers.length)
        throw new Error(`Unused samplers in ${name}`)
      for (const { target } of clip.channels) {
        if (target.path === 'weights') {
          target.node = nodes.morph(target.node)
          continue
        }
        const node = nodes.transforms.get(target.node)
        if (node === undefined || !['translation', 'rotation', 'scale'].includes(target.path))
          throw new Error(`Unsupported target in ${name}: expected a rig transform`)
        target.node = node
      }
    }
    const copy = replace ? track : keep
    for (const sampler of clip.samplers) {
      sampler.input = copy(sampler.input)
      sampler.output = copy(sampler.output)
    }
    return clip
  })
  doc.accessors = accessors
  doc.bufferViews = views
  const result = pack(doc, Buffer.concat(parts))
  await validate(result)
  return result
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const [base, donor, output, ...names] = process.argv.slice(2)
  if (!base || !donor || !output || !names.length)
    throw new Error('Usage: npm run clips -- base.glb donor.glb output.glb clip [clip ...]')
  mayWrite(output)
  const result = await installClips(readFileSync(base), readFileSync(donor), names)
  writeFileSync(output, result, { flag: 'wx' })
  console.log(`Installed ${names.join(', ')} in ${output}`)
}
