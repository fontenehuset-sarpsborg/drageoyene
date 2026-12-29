import { BufferGeometry, MeshStandardMaterial, SkinnedMesh, Vector3 } from 'three'
import { belly, hood, ridge } from './parts-body.mjs'
import { build, fit } from './parts-draw.mjs'
import { horn, mane, tip } from './parts-head.mjs'

// IDs survive age changes and are independent of the presentation order of the tabs.
export const slots = ['horn', 'mane', 'ridge', 'tip', 'hood', 'belly']
export const specials = {
  horn: { id: 'trident', name: 'Trefliket krone' },
  mane: { id: 'cheeksails', name: 'Frie kinnseil' },
  ridge: { id: 'weave', name: 'Flettede ribber' },
  tip: { id: 'pennants', name: 'Halevimpler' },
  hood: { id: 'flankfin', name: 'Lang flankefinne' },
  belly: { id: 'keelpads', name: 'Kjølputer' },
}
export const names = {
  horn: [
    'Ravknopper',
    'Sjøgress',
    'Skytsbuer',
    'Bølgekam',
    'Gaffelhorn',
    'Bambusskudd',
    'Rullende sjø',
    'Sporer',
    'Sigd',
    'Tvillinghorn',
    'Kongegevir',
    'Nordlys',
  ],
  mane: [
    'Svaleører',
    'Tungeblad',
    'Åreslag',
    'Havvifte',
    'Fiol',
    'Smale seil',
    'Piggruff',
    'Kamskjell',
    'Nedovervendt krage',
    'Perledykk',
    'Fjærkrans',
    'Sommerfugl',
  ],
  ridge: [
    'Duggdråper',
    'Sagtenner',
    'Rekefinner',
    'Kronblader',
    'Dobbelt spor',
    'Tårn',
    'Glasskjøl',
    'Skjold',
    'Halvmåner',
    'Spydrekke',
    'Dragehaler',
    'Korallskog',
  ],
  tip: [
    'Gnisten',
    'Pileblad',
    'Svalestjert',
    'Månesigd',
    'Kronen',
    'Vimpel',
    'Fiskespor',
    'Sjøhest',
    'Delfin',
    'Drageblad',
    'Manet',
    'Lyslilje',
  ],
  hood: [
    'Kinnperler',
    'Vannliljer',
    'Styreårer',
    'Korte finner',
    'Foss',
    'Piggpar',
    'Doble blad',
    'Tidevann',
    'Armfinner',
    'Gullbuer',
    'Små seil',
    'Solvifte',
  ],
  belly: [
    'Halsperle',
    'Bukskjell',
    'Dråperekke',
    'Kinnskjold',
    'Ravbånd',
    'Gullknapp',
    'Sjøstjerne',
    'Små ruter',
    'Halsring',
    'Porselensplater',
    'Kamsøm',
    'Sjakkmønster',
  ],
}

const shapes = { horn, mane, ridge, tip, hood, belly }
const bases = { HornL: 'horn', HornR: 'horn', HoodL: 'mane', HoodR: 'mane', Fin: 'tip' }

// Each active combination draws once. Its vertices are already bound to the
// original joints, so rendering a frame needs no new geometry or CPU skinning.
export function openParts(mesh, age) {
  if (!mesh?.isSkinnedMesh || mesh.name !== 'Serpent' || !['baby', 'young', 'adult'].includes(age))
    throw Error('Unknown Serpent profile')
  const rig = fit(mesh)
  const replace = Object.entries(bases).map(([name, slot]) => {
    const { bone } = rig[name]
    return { bone, original: bone.scale.clone(), slot }
  })
  const hidden = new Vector3(0.0001, 0.0001, 0.0001)
  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.51, metalness: 0.05 })
  const object = new SkinnedMesh(new BufferGeometry(), material)
  object.name = 'SerpentSpecials'
  object.frustumCulled = false
  object.visible = false
  object.castShadow = mesh.castShadow
  object.receiveShadow = mesh.receiveShadow
  object.position.copy(mesh.position)
  object.quaternion.copy(mesh.quaternion)
  object.scale.copy(mesh.scale)
  object.bind(mesh.skeleton, mesh.bindMatrix)
  mesh.parent.add(object)
  let key
  let selection = {}
  function sync() {
    for (const item of replace) item.bone.scale.copy(selection[item.slot] ? hidden : item.original)
  }

  return {
    object,
    sync,
    apply(choices, colors = {}, size = {}) {
      const next = {}
      for (const slot of slots) {
        const n = choices[slot] ?? 0
        if (!Number.isInteger(n) || n < 0 || n > 13) throw Error('Invalid Serpent part')
        if (n) next[slot] = n
      }
      const signature = JSON.stringify([
        Object.entries(next).map(([slot, n]) => [slot, n, colors[slot], size[slot]]),
        rig.body.map(({ bone }) => bone.userData.thickness ?? 1),
      ])
      if (signature === key) return
      const pen = build(rig, age)
      for (const [slot, n] of Object.entries(next)) {
        const gain = Math.min(1.2, Math.max(0.8, size[slot] ?? 1))
        pen.part(slot, n, shapes[slot], colors[slot], gain)
      }
      const geometry = pen.geometry()
      object.geometry.dispose()
      object.geometry = geometry
      object.visible = Object.keys(next).length > 0
      object.userData.ranges = pen.ranges
      selection = next
      key = signature
      sync()
    },
    beforeRender(matte) {
      object.material = matte ?? material
    },
    dispose() {
      object.removeFromParent()
      object.geometry.dispose()
      material.dispose()
      selection = {}
      sync()
    },
  }
}
