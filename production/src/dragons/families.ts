/**
 * Rig families. Every architecture in a family has the same bone names, so
 * they share clips, sockets and checks. Proportions belong to the architecture.
 * A family is made of modules, so a body can leave out what it does not have.
 */
const sides = (...names: string[]) => names.flatMap((n) => [`${n}.L`, `${n}.R`])
const numbered = (name: string, count: number) => Array.from({ length: count }, (_, i) => `${name}${i + 1}`)

export const sockets = ['mouth', 'crown', 'hit', 'back', 'tailtip'].map((s) => `socket.${s}`)

export type Module = { bones: string[]; clips: string[] }
export type Family = {
  id: string
  /** proven: a real mesh has been rigged and moved. planned: only an idea. */
  state: 'proven' | 'planned'
  modules: Record<string, Module>
}

export const families: Record<string, Family> = {
  'quadruped-winged': {
    id: 'quadruped-winged',
    state: 'proven',
    modules: {
      body: {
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
        ],
        clips: ['idle', 'walk', 'bite'],
      },
      wings: { bones: sides('wingarm', 'wingfore', ...numbered('wingfinger', 3)), clips: ['flap'] },
    },
  },
  'biped-wingarm': { id: 'biped-wingarm', state: 'planned', modules: {} },
  chain: { id: 'chain', state: 'planned', modules: {} },
}

/** What a body must have, after leaving out the modules it goes without. */
export function required(family: Family, without: string[] = []): Module {
  const kept = Object.entries(family.modules).filter(([name]) => !without.includes(name))
  return { bones: kept.flatMap(([, m]) => m.bones), clips: kept.flatMap(([, m]) => m.clips) }
}

/** three.js removes dots from node names when it loads a file. */
export const loadedName = (bone: string) => bone.replaceAll('.', '')
