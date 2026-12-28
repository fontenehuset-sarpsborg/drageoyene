import { AnimationMixer, Group } from 'three'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { bindArmor } from '../classic-armor/index.mjs'
import { bindClothes } from '../classic-clothes/index.mjs'
import { bindFinishedFeet } from '../classic-foot-finish/material.mjs'
import { bindJewelry } from '../classic-jewelry/index.mjs'
import { shapeAt } from '../classic-muscles-v3/index.mjs'
import { effectAnchors } from './anchors.mjs'
import { fastGear } from './fit.mjs'
import { roster } from './roster.mjs'

export { createGearBatch } from './batch.mjs'

export { roster }
export const limit = 25000

export function countTriangles(mesh) {
  const g = mesh.geometry
  return Math.min(g.drawRange.count, g.index?.count ?? g.attributes.position.count) / 3
}
export function createActor(gltf, profile, i) {
  const recipe = roster[i]
  if (!Number.isInteger(i) || !recipe) throw new RangeError('Unknown Classic outfit')
  const model = clone(gltf.scene)
  const group = new Group()
  group.name = recipe.name
  group.add(model)
  const mesh = model.getObjectByName('body')
  const c = bindFinishedFeet(mesh, profile)
  const mixer = new AnimationMixer(model)
  let dead = false,
    action,
    clip,
    armor,
    clothes,
    jewelry,
    gear,
    fit
  const alive = () => {
    if (dead) throw new Error('Disposed Classic')
  }
  function dispose() {
    if (dead) return
    dead = true
    group.removeFromParent()
    mixer.stopAllAction()
    mixer.uncacheRoot(model)
    jewelry?.dispose()
    clothes?.dispose()
    armor?.dispose()
    c.dispose()
    mesh.skeleton.dispose()
  }
  function pose(seconds, name = 'flight', equipped = true) {
    alive()
    if (!Number.isFinite(seconds)) throw new RangeError('Invalid animation time')
    if (clip !== name) {
      const next = gltf.animations.find((a) => a.name === name)
      if (!next) throw new RangeError('Unknown Classic motion')
      c.beforePose()
      action?.stop()
      clip = name
      action = mixer.clipAction(next).reset().play()
    } else c.beforePose()
    action.time = seconds % action.getClip().duration
    mixer.update(0)
    c.afterPose()
    group.parent?.updateWorldMatrix(true, false)
    group.updateMatrixWorld(true)
    mesh.skeleton.update()
    for (const rig of gear) rig.object.visible = !!equipped
    if (equipped) fit(seconds)
  }
  try {
    c.horns.select(recipe.horn)
    c.selectWing(recipe.wing)
    c.mane.select(recipe.mane)
    c.ridge.select(recipe.ridge)
    c.ridge.resize(0, recipe.ridgeWidth)
    c.tip.select(recipe.tip)
    c.feet.select(recipe.foot)
    group.updateMatrixWorld(true)
    mesh.skeleton.update()
    mesh.frustumCulled = false
    const detail = { detail: 'game' }
    armor = bindArmor(mesh, c, detail)
    clothes = bindClothes(mesh, c, detail)
    jewelry = bindJewelry(mesh, c, detail)
    gear = [armor, clothes, jewelry]
    for (const [id, rig] of [
      ['armor', armor],
      ['clothes', clothes],
      ['jewelry', jewelry],
    ]) {
      rig.equip(recipe[id])
      for (const slot of Object.keys(recipe[id])) rig.paint(slot, recipe.colors)
    }
    fit = fastGear(mesh, gear)
    c.apply(shapeAt(recipe.shape))
    pose(0)
    const triangles = [mesh, ...gear.map((r) => r.object)].reduce((n, m) => n + countTriangles(m), 0)
    if (triangles > limit) throw new RangeError('Classic equipment over budget')
    return {
      group,
      model,
      mesh,
      c,
      armor,
      clothes,
      jewelry,
      recipe,
      triangles,
      pose,
      get clip() {
        return clip
      },
      dispose,
    }
  } catch (error) {
    dispose()
    throw error
  }
}

export function createEffects(actors, { makeEffects, natural }) {
  const scene = new Group()
  const fx = makeEffects(scene)
  const object = fx.mesh
  object.removeFromParent()
  const sources = actors.map((a) => {
    const anchors = effectAnchors(a.mesh.geometry, a.recipe)
    const mesh = {
      get matrixWorld() {
        return a.mesh.matrixWorld
      },
      getVertexPosition(index, out) {
        return a.mesh.getVertexPosition(anchors[index] ?? index, out)
      },
    }
    return {
      g: a.group,
      mesh,
      signature: a.recipe.fx,
      get clip() {
        return a.clip
      },
    }
  })
  let time = 0,
    dead = false
  const drive = (i) => natural(time, i, ['flight', 'glide', 'hover'].includes(sources[i].clip))
  return {
    object,
    update(seconds, enabled = true) {
      if (dead || !Number.isFinite(seconds)) throw new RangeError('Invalid Classic effect state')
      time = seconds
      return fx.update(sources, seconds, enabled, drive)
    },
    dispose() {
      if (dead) return
      dead = true
      object.removeFromParent()
      object.geometry.dispose()
      object.material.map?.dispose()
      object.material.dispose()
    },
  }
}
