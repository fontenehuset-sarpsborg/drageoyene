// Planned anatomy is distinct from a verified model fit. A sketch never enables a control.
import data from '../../data/architectures.json' with { type: 'json' }

export const plans = [...data.list].sort((a, b) => a.concept.order - b.concept.order)
export function layout(id, stage) {
  const plan = plans.find((p) => p.id === id)
  if (!plan?.stages.includes(stage)) throw new RangeError('Unsupported architecture or age')
  return { id, stage, family: plan.family, lifecycle: plan.lifecycle, slots: [...plan.slots] }
}

// Each adapter must opt into a specific digest, age and set of fitted slots.
// No nearest-age fallback or loose matches by file name.
export function registerFits(entries) {
  const byHash = new Map()
  const ids = new Set()
  for (const { profile, architecture, stage, sha256, slots, adapter } of entries) {
    const plan = layout(architecture, stage)
    if (!profile || !adapter || !/^[0-9a-f]{64}$/.test(sha256) || ids.has(profile) || byHash.has(sha256))
      throw new TypeError('Duplicate or missing fit identity')
    if (!slots.length || new Set(slots).size !== slots.length || slots.some((s) => !plan.slots.includes(s)))
      throw new RangeError('Incompatible slots')
    ids.add(profile)
    byHash.set(sha256, Object.freeze({ ...plan, slots: Object.freeze([...slots]), profile, adapter }))
  }
  return (profile) => {
    const fit = byHash.get(profile?.sha256)
    return fit && fit.profile === profile.id ? fit : undefined
  }
}
