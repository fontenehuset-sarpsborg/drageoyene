import { validateBytes } from 'gltf-validator'
import type { Finding } from '../src/assets/validate.ts'

/** The official check of the file format itself, from Khronos. */
export async function checkFormat(bytes: Uint8Array): Promise<Finding[]> {
  const official = await validateBytes(new Uint8Array(bytes), {
    ignoredIssues: ['NODE_SKINNED_MESH_NON_ROOT'],
  })
  return official.issues.messages
    .filter((m) => m.severity < 2)
    .map((m) => ({
      level: m.severity ? 'warning' : 'error',
      id: 'gltf',
      text: `${m.code} at ${m.pointer}`,
    }))
}
