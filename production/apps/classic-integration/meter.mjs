import { FrameMeter } from '../classic-surface/meter.mjs'
export const names = { fast: 'Rask prøve', compare: 'Sammenligning', long: 'Lang prøve' }
const full = { A: 'Uten utstyr eller effekter', B: 'Utstyr uten effekter', C: 'Utstyr og effekter' }
const short = { A: 'Uten', B: 'Utstyr', C: 'Alt på' }
const order = { fast: ['C'], compare: ['A', 'B', 'C', 'C', 'B', 'A'], long: ['C'] }
const targets = { fast: 20000, compare: 10000, long: 300000 }
const s = (x) => x.toFixed(1).replace('.', ',')
const range = (a, b) => (a === b ? String(a) : `${a}–${b}`)
const initial = () => ({ lo: Infinity, hi: -1, min: Infinity, max: 0 })
function record(info, stats) {
  stats.lo = Math.min(stats.lo, info.calls)
  stats.hi = Math.max(stats.hi, info.calls)
  stats.min = Math.min(stats.min, info.triangles)
  stats.max = Math.max(stats.max, info.triangles)
}
function countText(rows) {
  const lo = Math.min(...rows.map((x) => x.lo)),
    hi = Math.max(...rows.map((x) => x.hi))
  const min = Math.min(...rows.map((x) => x.min)),
    max = Math.max(...rows.map((x) => x.max))
  return `${range(lo, hi)} tegnekall · ${range(min, max)} trekanter`
}
function line(title, x, stats) {
  return `${title} · ${s(x.seconds)} s · ${s(x.fps)} bilder/s · 95 % innen ${s(x.p95)} ms · 99 % innen ${s(x.p99)} ms · ${x.over50} av ${x.frames} over 50 ms · maks ${s(x.max)} ms · ${countText(stats)}`
}
export function run(stage, mode, progress, limits) {
  const target = limits?.target ?? targets[mode],
    warm = limits?.warm ?? 3600
  const { draw, profile, aa, actors, check } = stage
  const schedule = order[mode]
  const rounds = schedule.map((key) => ({
    key,
    meter: new FrameMeter(target),
    totals: initial(),
    minutes: [],
  }))
  const total = rounds.length * (warm + target)
  const base = actors.reduce((n, a) => n + a.mesh.geometry.index.count / 3, 0)
  const outfit = actors.reduce((n, a) => n + a.triangles, 0)
  if (actors.length !== 10 || !(outfit > base && base > 0)) throw Error('Fant ikke ti komplette drager.')
  function paint(key, time) {
    const info = draw(time, key !== 'A', key === 'C')
    const expected = key === 'A' ? base : outfit
    if (
      info.calls < 10 ||
      !Number.isInteger(info.triangles) ||
      (key === 'C' ? info.triangles <= expected : info.triangles !== expected)
    )
      throw Error('Alle ti må være synlige med riktig utstyr. Start på nytt.')
    return info
  }
  stage.resize(true)
  stage.grid(true)
  stage.verify()
  for (const key of new Set(schedule)) paint(key, 0.24)
  check()
  let round = 0,
    start,
    measuring,
    prevUI = -Infinity,
    last,
    previousWarm
  function tick(stamp) {
    if (!Number.isFinite(stamp) || (last !== undefined && (stamp <= last || stamp - last >= 10000)))
      throw Error('For langt opphold i visningen. Start på nytt.')
    last = stamp
    stage.verify()
    const item = rounds[round]
    start ??= stamp
    const isWarm = stamp - start < warm
    const { meter, key, minutes, totals } = item
    if (!isWarm) {
      measuring ??= stamp
      if (meter.tick(stamp)) {
        check()
        round++
        start = measuring = undefined
        prevUI = -Infinity
        if (round === rounds.length) return summary()
        paint(rounds[round].key, 0)
        return
      }
    }
    const elapsed = isWarm ? stamp - start : meter.elapsedMs
    const info = paint(key, isWarm ? elapsed / 1000 : (warm + elapsed) / 1000)
    if (!isWarm) {
      record(info, totals)
      const minute = Math.floor((elapsed + 1e-6) / 60000)
      minutes[minute] ??= initial()
      record(info, minutes[minute])
    }
    if (stamp - prevUI > 245 || previousWarm !== isWarm) {
      prevUI = stamp
      previousWarm = isWarm
      const done = round * (warm + target) + (isWarm ? elapsed : warm + elapsed)
      progress({
        ratio: done / total,
        remaining: Math.ceil((total - done) / 1000),
        step: round + 1,
        n: rounds.length,
        key,
        description: full[key],
        warm: isWarm,
        calls: info.calls,
        triangles: info.triangles,
      })
    }
  }
  function summary() {
    const parts = [
      `Classic Integration 1.0 · mobiltest 7.0 · ${profile.sha256.slice(0, 8)}`,
      `780 × 1688 · 1K · utjevning ${aa ? 'på' : 'av'} · 10 i flukt med muskelspill og skjell`,
      `${names[mode]} · ${mode === 'compare' ? `${schedule.join(' → ')} · ` : ''}${s(target / 1000)} s per runde · ${s(warm / 1000)} s oppvarming per runde utenom målingen`,
    ]
    const cards = []
    for (const key of new Set(schedule)) {
      const same = rounds.filter((r) => r.key === key)
      const stats = FrameMeter.aggregate(same.map((r) => r.meter))
      const title = (rounds.length > 1 ? `${key} · ` : '') + full[key]
      parts.push(
        line(
          title,
          stats,
          same.map((r) => r.totals),
        ),
      )
      if (mode === 'compare') {
        cards.push([short[key], s(stats.fps)])
      } else {
        cards.push(
          ['Bilder/s', s(stats.fps)],
          ['99 % innen', `${s(stats.p99)} ms`],
          ['Over 50 ms', String(stats.over50)],
        )
      }
    }
    if (mode === 'compare') {
      parts.push('')
      rounds.forEach((r, i) => {
        parts.push(line(`Runde ${i + 1} · ${r.key}`, r.meter.stats(), [r.totals]))
      })
    }
    if (mode === 'long') {
      parts.push('')
      rounds[0].meter.minutes().forEach((m, i) => {
        parts.push(line(`Minutt ${i + 1}`, m, [rounds[0].minutes[i]]))
      })
    }
    return { mode, cards, report: parts.join('\n') }
  }
  return tick
}
