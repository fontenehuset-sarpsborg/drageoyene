import assert from 'node:assert/strict'
import test from 'node:test'
import { flightRoute } from '../apps/playground/flight.ts'
import assets from '../data/assets.json' with { type: 'json' }
import profiles from '../data/eyelids.json' with { type: 'json' }

function classic(stage: string, version: number) {
  const entry = assets.assets.find((item) => item.id === `classic-${stage}-base` && item.version === version)
  assert.ok(entry)
  return entry
}

for (const age of ['baby', 'young']) {
  test(`Classic ${age} v3 keeps the face and ground timing and joins the adult flight controls`, () => {
    const ground = classic(age, 2)
    const air = classic(age, 3)
    assert.deepEqual(air.source, ground.source)
    assert.equal(air.triangles, ground.triangles)
    assert.equal(ground.clips.length, 6)
    assert.deepEqual(air.clips.slice(0, 6), ground.clips)
    assert.notEqual(ground.file.sha256, air.file.sha256)
    const eyes = profiles[air.file.sha256 as keyof typeof profiles]
    assert.ok(eyes)
    assert.deepEqual(eyes, profiles[ground.file.sha256 as keyof typeof profiles])
    const extra = air.clips.slice(6)
    assert.equal(extra.length, 5)
    for (const name of ['takeoff', 'hover', 'flight', 'glide', 'landing']) {
      const clip = extra.find((c) => c.name === name)
      assert.ok(clip)
      assert.deepEqual(
        clip,
        classic('adult', 8).clips.find((c) => c.name === name),
      )
    }
    assert.equal(flightRoute(ground.clips.map((c) => c.name)), undefined)
    const route = flightRoute(air.clips.map((c) => c.name))
    assert.ok(route)
    assert.equal(route.request('idle', 'flight'), 'takeoff')
    assert.equal(route.request('takeoff', 'hover'), undefined)
    assert.equal(route.after('takeoff'), 'hover')
    assert.equal(route.request('hover', 'glide'), undefined)
    assert.equal(route.after('hover'), 'glide')
    assert.equal(route.request('glide', 'idle'), undefined)
    assert.equal(route.after('glide'), 'landing')
    assert.equal(route.after('landing'), 'idle')
  })
}
