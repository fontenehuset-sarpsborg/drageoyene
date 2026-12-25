/**
 * Rig families. Every architecture in a family has the same bone names, so
 * they share clips, sockets and checks. Proportions belong to the architecture.
 */
const sides = (...names: string[]) => names.flatMap((n) => [`${n}.L`, `${n}.R`])
const numbered = (name: string, count: number) => Array.from({ length: count }, (_, i) => `${name}${i + 1}`)

export const sockets = ['mouth', 'crown', 'hit', 'back', 'tailtip'].map((s) => `socket.${s}`)

export type Family = {
  id: string
  /** proven: a real mesh has been rigged and moved. planned: only an idea. */
  state: 'proven' | 'planned'
  bones: string[]
  clips: string[]
}

export const families: Record<string, Family> = {
  'quadruped-winged': {
    id: 'quadruped-winged',
    state: 'proven',
    bones: [
      'root',
      'hips',
      'spine',
      'chest',
      'neck1',
      'neck2',
      'head',
      ...numbered('tail', 5),
      ...sides('thigh', 'shin', 'hock', 'toes', 'upperarm', 'forearm', 'hand'),
      ...sides('wingarm', 'wingfore', ...numbered('wingfinger', 3)),
    ],
    clips: ['idle', 'walk', 'bite', 'flap'],
  },
  'biped-wingarm': { id: 'biped-wingarm', state: 'planned', bones: [], clips: [] },
  chain: { id: 'chain', state: 'planned', bones: [], clips: [] },
}

/** three.js removes dots from node names when it loads a file. */
export const loadedName = (bone: string) => bone.replaceAll('.', '')
