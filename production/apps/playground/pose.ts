import * as T from 'three'

/** Absolute pose sampling for a reversible timeline. Pass an isolated scene in its rest pose. */
export function createSampler(root: T.Object3D, clips: T.AnimationClip[]) {
  const mixer = new T.AnimationMixer(root)
  const actions = new Map<string, T.AnimationAction>()
  for (const clip of clips) {
    const action = mixer.clipAction(clip)
    action.setLoop(T.LoopOnce, 1)
    action.clampWhenFinished = true
    actions.set(clip.name, action)
  }

  // The sparse flight clips omit a number of tracks. A previous procedural
  // turn on one of those joints must not leak into a later sample.
  const rests: (() => void)[] = []
  root.traverse((o) => {
    if (o instanceof T.Bone) {
      const p = o.position.clone(),
        q = o.quaternion.clone(),
        s = o.scale.clone()
      rests.push(() => {
        o.position.copy(p)
        o.quaternion.copy(q)
        o.scale.copy(s)
      })
    }
    if (o instanceof T.Mesh && o.morphTargetInfluences) {
      const morphs = o.morphTargetInfluences
      const saved = [...morphs]
      rests.push(() => {
        for (const [i, value] of saved.entries()) morphs[i] = value
      })
    }
  })

  function play(name: string, phase: number, weight: number) {
    const action = actions.get(name)
    if (!action) throw Error(`Missing animation: ${name}`)
    action.reset().setEffectiveWeight(weight).play()
    action.time = action.getClip().duration * T.MathUtils.clamp(phase, 0, 1)
    action.paused = true
  }
  return {
    pose(name: string, phase: number, second?: string, secondPhase = 0, mix = 0) {
      mixer.stopAllAction()
      for (const reset of rests) reset()
      const weight = second ? T.MathUtils.clamp(mix, 0, 1) : 0
      if (weight < 1) play(name, phase, 1 - weight)
      if (second && weight > 0) play(second, secondPhase, weight)
      mixer.update(0)
    },
    dispose() {
      mixer.stopAllAction()
      mixer.uncacheRoot(root)
    },
  }
}
