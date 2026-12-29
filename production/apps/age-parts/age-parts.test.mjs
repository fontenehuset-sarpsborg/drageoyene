import assert from 'node:assert/strict'
import test from 'node:test'
import { Vector3 } from 'three'
import { profiles } from '../dragon-creator-model/index.mjs'
import { featuresOf, moduleFiles, modulesFor } from '../dragon-creator-ui/features.mjs'
import { catalogue, reference } from './catalogue.mjs'
import { fits } from './fits.mjs'
import { installAges } from './index.mjs'
import { hornOffset } from './shape.mjs'
import { specials } from './specials.mjs'

test('Three age profiles share six choices and one independent band. The full builder keeps its own controls.', () => {
  const uninstall = installAges()
  try {
    for (const p of profiles) {
      const added = featuresOf(p.id).filter((f) => f.module === 'growth')
      if (p.id === 'adult-parts') {
        assert.equal(added.length, 0)
        continue
      }
      assert.equal(
        added.filter((f) => f.type === 'choice' && f.options.length === 16 && f.neutral === 'original')
          .length,
        6,
      )
      const previous = {
        horn: ['arch', 'spire'],
        mane: ['plume', 'sweep'],
        ridge: ['crest', 'sail'],
        tip: ['leaf', 'fork'],
        wing: ['sickle', 'fan'],
        foot: ['broad', 'talon'],
      }
      for (const [slot, standard] of Object.entries(catalogue)) {
        const options = added.find((f) => f.key === slot).options.map((o) => o.id)
        assert.equal(standard.length, 12)
        assert.equal(new Set(options).size, 16)
        assert.deepEqual(options, [
          'original',
          ...previous[slot],
          ...standard.map((o) => 'lib-' + o.id),
          specials[slot].id,
        ])
      }
      assert.equal(moduleFiles(p).find((f) => f.id === 'growth/reference').sha256, reference.sha256)
      assert.equal(added.find((f) => f.key === 'ring').neutral, false)
      assert.equal(modulesFor({ ...p, sha256: '0'.repeat(64) }).length, 0)
    }
  } finally {
    uninstall()
  }
  for (const p of profiles) assert.ok(!featuresOf(p.id).some((f) => f.module === 'growth'))
})

test('Form changes mirror around the head. They end at the horn roots.', () => {
  for (const fit of Object.values(fits)) {
    const [center, dir, radius] = fit.horn
    const right = new Vector3(...center)
    const left = right.clone()
    left.z *= -1
    const base = right.clone().addScaledVector(new Vector3(...dir).normalize(), -radius)
    for (const kind of ['arch', 'spire']) {
      const d = hornOffset(fit, right, kind)
      assert.ok(d.length() > 0)
      d.z *= -1
      assert.deepEqual(d, hornOffset(fit, left, kind))
      assert.equal(hornOffset(fit, base, kind), null)
    }
    assert.equal(hornOffset(fit, right, 'original'), null)
  }
})
