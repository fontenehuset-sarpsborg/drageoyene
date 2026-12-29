/**
 * Rig families. Every architecture in a family has the same bone names, so
 * they share clips, sockets and checks. Proportions belong to the architecture.
 * A family is made of modules, so a body can leave out what it does not have.
 */
const sides = (...names: string[]) => names.flatMap((n) => [`${n}.L`, `${n}.R`])
const numbered = (name: string, count: number) => Array.from({ length: count }, (_, i) => `${name}${i + 1}`)

export const sockets = ['mouth', 'crown', 'hit', 'back', 'tailtip'].map((s) => `socket.${s}`)

export type Module = { bones: string[]; clips: string[]; optional?: boolean }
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
      jaw: { bones: ['jaw'], clips: [], optional: true },
      wings: { bones: sides('wingarm', 'wingfore', ...numbered('wingfinger', 3)), clips: ['flap'] },
    },
  },
  'biped-wingarm': {
    id: 'biped-wingarm',
    state: 'proven',
    modules: {
      // The wrists bear weight on the ground. Wings cannot be removed from this body.
      // Younger exports can add intermediate tail, leg and membrane joints.
      body: {
        bones: [
          'root',
          'chest',
          'sternum',
          'neck2',
          'head',
          'jaw',
          'tail1',
          'tail3',
          'tail5',
          ...sides(
            'shoulder',
            'hock',
            'wingarm',
            'wingfore',
            'leading',
            'wrist',
            ...numbered('wingfinger', 2),
          ),
        ],
        clips: ['idle', 'walk', 'bite', 'takeoff', 'hover', 'flight', 'glide', 'landing'],
      },
    },
  },
  chain: {
    id: 'chain',
    state: 'proven',
    modules: {
      body: {
        bones: [
          'Root',
          ...Array.from({ length: 40 }, (_, i) => 'Body' + String(i).padStart(2, '0')),
          'Tip',
          'head',
          'jaw',
          'EyeL',
          'EyeR',
          'HoodL',
          'HoodR',
        ],
        clips: ['idle', 'walk', 'bite', 'flare', 'tail', 'rise', 'swim', 'settle'],
      },
    },
  },
}

/** An architecture can leave out wings. Individual exports can add a hinged jaw. */
export function required(family: Family, without: string[] = [], enabled: string[] = []): Module {
  const kept = Object.entries(family.modules).filter(
    ([name, part]) => !without.includes(name) && (!part.optional || enabled.includes(name)),
  )
  return { bones: kept.flatMap(([, m]) => m.bones), clips: kept.flatMap(([, m]) => m.clips) }
}

/** three.js removes dots from node names when it loads a file. */
export const loadedName = (bone: string) => bone.replaceAll('.', '')
