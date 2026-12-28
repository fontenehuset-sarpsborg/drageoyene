// RAF cadence on this page. No GPU synchronization or estimated render times.
// One fresh instance per measured round. tick(stamp) BEFORE draw: the first
// call starts the clock. The last closes a full interval without a new draw.
const EPS = 1e-6 // ms, for subtraction of fractional timestamps

export class FrameMeter {
  #target
  #first
  #last
  #times = []
  #failed = false

  constructor(durationMs) {
    if (!Number.isFinite(durationMs) || durationMs <= 0) throw new RangeError('Ugyldig måletid.')
    this.#target = durationMs
  }

  get elapsedMs() {
    return this.#first === undefined ? 0 : this.#last - this.#first
  }

  get done() {
    return !this.#failed && this.#times.length > 0 && this.elapsedMs + EPS >= this.#target
  }

  tick(stamp) {
    if (this.done || this.#failed) throw new Error('Start en ny målerunde.')
    if (!Number.isFinite(stamp) || stamp < 0 || stamp <= this.#last) {
      this.#failed = true
      throw new Error('Nettleseren ga ikke gyldige bildetider. Prøv igjen i Safari eller Chrome.')
    }
    if (this.#first === undefined) {
      this.#first = this.#last = stamp
      return false
    }
    const dt = stamp - this.#last
    if (dt >= 10000) {
      this.#failed = true
      throw new Error('For lang pause mellom to bilder. Hold siden åpen og start på nytt.')
    }
    this.#times.push(dt)
    this.#last = stamp
    return this.done
  }

  stats() {
    return FrameMeter.aggregate([this])
  }

  // Assign a whole frame to the minute where it started, even across a boundary.
  minutes() {
    if (!this.done) throw new Error('Målingen er ufullstendig.')
    const groups = []
    let elapsed = 0
    for (const dt of this.#times) {
      const i = Math.floor((elapsed + EPS) / 60000)
      groups[i] ??= []
      groups[i].push(dt)
      elapsed += dt
    }
    return groups.map((times) => FrameMeter.summary(times, times.reduce((a, b) => a + b, 0) / 1000))
  }

  // Pool raw intervals. Neither FPS nor percentiles are averages of round summaries.
  static aggregate(rounds) {
    if (
      !Array.isArray(rounds) ||
      rounds.length === 0 ||
      new Set(rounds).size !== rounds.length ||
      rounds.some((r) => !(r instanceof FrameMeter) || !r.done)
    ) {
      throw new Error('Målingene er ufullstendige eller gjentatt.')
    }
    const times = rounds.flatMap((r) => r.#times)
    const seconds = rounds.reduce((s, r) => s + r.elapsedMs, 0) / 1000
    return FrameMeter.summary(times, seconds)
  }

  static summary(times, seconds) {
    times.sort((a, b) => a - b)
    const frames = times.length
    const percentile = (rank) => times[Math.ceil((frames * rank) / 100) - 1]
    return {
      frames,
      seconds,
      fps: frames / seconds,
      p95: percentile(95),
      p99: percentile(99),
      max: times[frames - 1],
      over50: times.reduce((s, dt) => s + Number(dt > 50 + EPS), 0),
    }
  }
}
