// Synthetic fixtures only, not estimates of any device's performance.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FrameMeter } from './meter.mjs'

const near = (value, expected) => assert(Math.abs(value - expected) < 1e-6, `${value} ≠ ${expected}`)
function simulate(hz, target, resolution = 0, offset = 37475.314) {
  const m = new FrameMeter(target)
  assert(!m.done && m.elapsedMs === 0)
  const at = (i) => {
    const raw = offset + (i * 1000) / hz
    return resolution ? Math.round(raw / resolution) * resolution : raw
  }
  let i = 0
  while (!m.tick(at(i))) i++
  near(m.elapsedMs, at(i) - at(0))
  assert.equal(m.stats().frames, i)
  return m
}
test('zero anchor, full last interval, durations use the observed time', () => {
  const m = new FrameMeter(200)
  for (const stamp of [0, 25, 75, 125, 175]) assert.equal(m.tick(stamp), false)
  assert.throws(() => m.stats())
  assert.equal(m.tick(281), true)
  assert.equal(m.done, true)
  assert.deepEqual(m.stats(), {
    frames: 5,
    seconds: 0.281,
    fps: 5 / 0.281,
    p95: 106,
    p99: 106,
    max: 106,
    over50: 1,
  })
  assert.throws(() => m.tick(300))
})
test('cadence with exact, sub-ms, 1 ms and 2 ms timestamps', () => {
  for (const hz of [30, 60, 90, 120])
    for (const duration of [26400, 30000, 300000]) {
      for (const resolution of [0, 0.1, 1, 2]) {
        const r = simulate(hz, duration, resolution).stats()
        assert.equal(r.frames, (hz * duration) / 1000)
        near(r.fps, hz)
        near(r.seconds, duration / 1000)
        assert.equal(r.over50, 0)
        assert(r.max <= 1000 / hz + resolution + 1e-6)
        assert(r.p95 <= r.p99 && r.p99 <= r.max)
      }
    }
})
test('phase boundaries counted once, even for recurring fractional intervals', () => {
  const m = new FrameMeter(30000)
  for (let i = 0; i <= 1800; i++) assert.equal(m.tick(87_687.2 + i * (1000 / 60)), i === 1800)
  assert.equal(m.stats().frames, 1800)
})
test('nearest rank percentiles, no false 50 ms overrun due to subtraction noise', () => {
  const m = new FrameMeter(2000)
  let t = 0.3
  m.tick(t)
  for (let i = 0; i < 95; i++) {
    t += 20
    m.tick(t)
  }
  for (let i = 0; i < 4; i++) {
    t += 22
    m.tick(t)
  }
  m.tick(t + 50)
  const r = m.stats()
  assert.deepEqual([r.frames, r.over50], [100, 0])
  near(r.p95, 20)
  near(r.p99, 22)
  near(r.max, 50)
  const n = new FrameMeter(100)
  n.tick(64431.1333)
  n.tick(64481.133300001)
  n.tick(64531.2333)
  assert.equal(n.stats().over50, 1)
})
test('aggregate pools intervals and weights by elapsed time', () => {
  const a = simulate(120, 10000),
    b = simulate(30, 1000)
  const r = FrameMeter.aggregate([a, b])
  near(r.seconds, 11)
  near(r.fps, 1230 / 11)
  near(r.p95, 1000 / 120)
  near(r.p99, 1000 / 30)
  assert.equal(r.frames, 1230)
  assert.deepEqual(FrameMeter.aggregate([a]), a.stats())
})
test('reject invalid clocks, suspended streams, duplicates and incomplete rounds', () => {
  const a = simulate(60, 30000)
  for (const input of [NaN, Infinity, 0, -10, '30000', undefined]) assert.throws(() => new FrameMeter(input))
  for (const input of [null, [], [a, a], [{}, a], [new FrameMeter(30000)]])
    assert.throws(() => FrameMeter.aggregate(input))
  for (const stamp of [0, 1, NaN, Infinity, -1, undefined, 10001, 30001]) {
    const m = new FrameMeter(30000)
    m.tick(1)
    assert.throws(() => m.tick(stamp))
    assert.throws(() => m.tick(2))
    assert.throws(() => m.stats())
    assert(!m.done)
  }
})

test('report all five minutes and keep a frame crossing a boundary intact', () => {
  const m = new FrameMeter(300000)
  assert.throws(() => m.minutes())
  for (let time = 0; time <= 300000; time += 20) {
    if (time >= 59980 && time < 60060) continue
    m.tick(time)
  }
  const minutes = m.minutes()
  assert.equal(minutes.length, 5)
  assert.equal(minutes[0].max, 100)
  assert.equal(minutes[1].max, 20)
  assert.equal(
    minutes.reduce((n, r) => n + r.frames, 0),
    m.stats().frames,
  )
  near(
    minutes.reduce((n, r) => n + r.seconds, 0),
    300,
  )
})
