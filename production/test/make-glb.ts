/** Builds tiny GLB files for the tests, so no private dragon is needed in public. */
import { families, required, sockets } from '../src/dragons/families.ts'

type Change = (gltf: Record<string, unknown> & { nodes: { name: string }[] }) => void

export function makeGlb(change: Change = () => {}): Uint8Array {
  const family = families['quadruped-winged']
  if (!family) throw new Error('missing family')
  const needs = required(family)
  const names = [...needs.bones, ...sockets]
  const gltf = {
    asset: { version: '2.0' },
    nodes: [...names.map((name) => ({ name })), { name: 'body', mesh: 0, skin: 0 }],
    skins: [{ joints: names.map((_, i) => i) }],
    materials: [{ pbrMetallicRoughness: { metallicFactor: 0 } }],
    meshes: [
      { primitives: [{ attributes: { POSITION: 0, WEIGHTS_0: 2, JOINTS_0: 2 }, indices: 1, material: 0 }] },
    ],
    accessors: [
      { count: 300, componentType: 5126, type: 'VEC3', min: [-3, 0, -1.6], max: [3, 4.4, 1.6] },
      { count: 900, componentType: 5123, type: 'SCALAR' },
      { count: 300, componentType: 5126, type: 'VEC4' },
      { count: 10, componentType: 5126, type: 'SCALAR', min: [0], max: [1.5] },
    ],
    animations: needs.clips.map((name) => ({
      name,
      samplers: [{ input: 3 }],
      channels: [{ target: { path: 'rotation' } }],
    })),
  }
  change(gltf)
  const json = Buffer.from(JSON.stringify(gltf))
  const padded = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)])
  const head = Buffer.alloc(20)
  head.writeUInt32LE(0x46546c67, 0)
  head.writeUInt32LE(2, 4)
  head.writeUInt32LE(20 + padded.length, 8)
  head.writeUInt32LE(padded.length, 12)
  head.writeUInt32LE(0x4e4f534a, 16)
  return new Uint8Array(Buffer.concat([head, padded]))
}
