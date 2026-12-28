// Simulated RAF timestamps and a fake renderer. No device results.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { lineup, report, startTest } from './phone.mjs'

function mock() {
  const gl = {
    lost: false,
    getContextAttributes: () => ({ antialias: true }),
    isContextLost() {
      return this.lost
    },
    NO_ERROR: 0,
    getError: () => 0,
  }
  const renderer = {
    isWebGLRenderer: true,
    getContext: () => gl,
    info: { render: { calls: 10, triangles: 211060 }, programs: [{}] },
    setPixelRatio(d) {
      assert.equal(d, 1)
    },
    setSize(w, h, c) {
      assert.equal(c, false)
      gl.drawingBufferWidth = w
      gl.drawingBufferHeight = h
    },
    render() {},
  }
  const flock = {
    width: 780,
    height: 1688,
    pose(mode, t) {
      this.mode = mode
      this.time = t
    },
  }
  return { gl, renderer, flock }
}

test('ten different builds with full flex', () => {
  assert.equal(lineup.length, 10)
  assert.equal(new Set(lineup.map((entry) => entry.name)).size, 10)
  assert.equal(new Set(lineup.map((entry) => JSON.stringify(entry.values))).size, 10)
  for (const { values } of lineup) {
    assert.deepEqual(Object.keys(values).sort(), [
      'back',
      'chest',
      'flex',
      'forearms',
      'neck',
      'shoulders',
      'thighs',
    ])
    assert.equal(values.flex, 1)
    for (const v of Object.values(values)) assert(Number.isFinite(v) && Math.abs(v) <= 1)
  }
})

test('ABBA and sustained timings at 30, 60 and 120 Hz', () => {
  for (const hz of [30, 60, 120])
    for (const long of [false, true]) {
      const { renderer, flock } = mock()
      const tick = startTest(renderer, flock, long)
      const expected = long ? ['flex'] : ['steady', 'flex', 'flex', 'steady']
      let progress = -1,
        result
      const measured = []
      for (let i = 0; i < 40000; i++) {
        result = tick(Math.round((i * 1000) / hz) + 1234)
        if (result.done) break
        assert(result.progress >= progress && result.progress <= 1)
        assert.equal(result.round, Math.floor(result.progress * expected.length) + 1)
        progress = result.progress
        if (!result.warming && result.round > measured.length) {
          assert.equal(result.mode, flock.mode)
          assert.equal(flock.time, 3.6)
          measured.push(flock.mode)
        }
      }
      assert(result.done && result.aa)
      assert.deepEqual(measured, expected)
      assert.deepEqual(
        result.rounds.map((trial) => trial.mode),
        expected,
      )
      for (const trial of result.rounds) {
        const stats = trial.meter.stats()
        assert.equal(stats.frames, Math.round(hz * (long ? 300 : 26.4)))
        assert.equal(stats.fps, hz)
        assert.equal(stats.over50, 0)
      }
      const text = report(result)
      assert.match(text, /mobiltest 6\.0/)
      assert(text.includes(long ? '300,0 s' : '52,8 s'))
      assert.equal(text.match(long ? /^Minutt /gm : /^Runde /gm)?.length, long ? 5 : 4)
    }
})

test('slow frames inside the test are measured, warm-up is excluded', () => {
  const { renderer, flock } = mock()
  const tick = startTest(renderer, flock, true)
  tick(0)
  tick(3600)
  let r
  for (let i = 1; i <= 15000; i++) if (i !== 3000 && i !== 3001) r = tick(3600 + 20 * i)
  assert(r.done)
  const [first, second] = r.rounds[0].meter.minutes()
  assert.equal(first.max, 60)
  assert.equal(first.over50, 1)
  assert.equal(second.max, 20)
  assert.equal(second.over50, 0)
  assert.equal(r.rounds[0].meter.stats().frames, 14998)
})

test('context, geometry, clocks and hangs fail safely', () => {
  for (const mutate of [
    (x) => {
      x.renderer.isWebGLRenderer = false
    },
    (x) => {
      x.renderer.info.render.calls = 9
    },
    (x) => {
      x.renderer.info.render.triangles = 211059
    },
    (x) => {
      x.renderer.info.programs = []
    },
    (x) => {
      x.gl.lost = true
    },
    (x) => {
      x.gl.getError = () => 1282
    },
  ]) {
    const x = mock()
    mutate(x)
    assert.throws(() => startTest(x.renderer, x.flock))
  }
  for (const invalid of [NaN, Infinity, 0, -1, 10000]) {
    const x = mock(),
      tick = startTest(x.renderer, x.flock)
    tick(0)
    assert.throws(() => tick(invalid))
  }
  for (const mutate of [
    (x) => {
      x.gl.drawingBufferWidth = 777
    },
    (x) => {
      x.gl.lost = true
    },
    (x) => {
      x.gl.getError = () => 1282
    },
  ]) {
    const x = mock(),
      tick = startTest(x.renderer, x.flock)
    tick(0)
    mutate(x)
    assert.throws(() => {
      for (let i = 1; i <= 40; i++) tick(i * 1000)
    })
  }
})
