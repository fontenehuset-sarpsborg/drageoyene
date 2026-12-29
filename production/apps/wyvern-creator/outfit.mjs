import { attachEffects, effectFeatures } from '../creator-bridge/effect.mjs'
import { attachGear, gearFeatures, gearPatch } from './gear.mjs'

export const outfitFeatures = [...gearFeatures, ...effectFeatures]
const styles = ['water', 'electric', 'stars', 'ice', 'petals', 'dust', 'abyss', 'grove', 'fire', 'venom']
export function outfitPatch(i) {
  return { ...gearPatch(i), fx: styles[i % styles.length], level: 'natural' }
}

// Only resolve attachment points on the original skin. Jaw replacement
// retains those indices. Pose evaluation happens again before every draw.
function effectMounts(mesh) {
  const { position, skinIndex, skinWeight } = mesh.geometry.attributes
  const bones = mesh.skeleton.bones
  const ids = {}
  const scores = {}
  let height = 0
  const keep = (name, i, score) => {
    if (score > (scores[name] ?? -Infinity)) {
      scores[name] = score
      ids[name] = i
    }
  }
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i)
    const y = position.getY(i)
    const z = position.getZ(i)
    height = Math.max(height, y)
    if (skinWeight.getX(i) < 0.35) continue
    const bone = bones[skinIndex.getX(i)].name
    if (bone === 'tail5') keep('tail', i, y)
    if (bone === 'head') {
      keep(z < 0 ? 'left' : 'right', i, y + Math.abs(z) * 0.33)
      keep('nose', i, x - Math.abs(z) * 0.3)
    }
    if (bone === 'chest') keep('dorsal', i, y - Math.abs(z) * 0.4)
  }
  if (Object.keys(ids).length !== 5) throw new Error('Incomplete Wyvern attachment map')
  return {
    name: 'Wyvern · effekter',
    scale: height / 5,
    place(fx, start, end) {
      const mount = {
        water: 'tail',
        venom: 'nose',
        fire: 'tail',
        ice: 'left',
        stars: 'right',
        electric: 'left',
        grove: 'dorsal',
        petals: 'dorsal',
        dust: 'tail',
        abyss: 'dorsal',
      }[fx]
      mesh.getVertexPosition(ids[mount], start)
      if (fx === 'electric') mesh.getVertexPosition(ids.right, end)
    },
  }
}

// Visible triangles, including the adult's second wing mesh and the
// temporarily shortened draw range when the mouth is open.
export function countOutfit(scene) {
  let total = 0
  scene.traverseVisible((o) => {
    if (!o.isMesh) return
    const g = o.geometry
    const count = g.index?.count ?? g.attributes.position.count
    total += Math.max(0, Math.min(count - g.drawRange.start, g.drawRange.count)) / 3
  })
  return total
}

export function attachOutfit(ctx) {
  const effects = attachEffects(ctx, effectMounts(ctx.mesh))
  const gear = attachGear(ctx)
  let total = 0
  return {
    apply(values) {
      effects.apply(values)
      gear.apply(values)
    },
    beforeRender(frame) {
      gear.beforeRender(frame)
      effects.beforeRender(frame)
      total = countOutfit(ctx.scene)
    },
    limited: () => gear.limited?.() ?? [],
    notes: () => [
      ...(gear.notes?.() ?? []),
      ...(total > 25000 ? [`Over mobilmålet · ${Math.ceil(total).toLocaleString('nb-NO')} trekanter`] : []),
    ],
    dispose() {
      effects.dispose()
      gear.dispose()
    },
  }
}
