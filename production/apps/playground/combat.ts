import { type Attack, strikeAt } from './strike.ts'

export function requireDuelClips(names: Iterable<string>) {
  const available = new Set(names)
  const missing = ['idle', 'hover', 'flight', 'bite', 'takeoff', 'landing'].filter(
    (name) => !available.has(name),
  )
  if (missing.length) throw Error(`Missing clips for --duel: ${missing.join(', ')}`)
}

export type Outcome = 'hit' | 'dodge' | 'block' | 'critical'

export type CombatSettings = {
  attack: Attack
  air: boolean
  /** Select a visual result in this preview. No random rolls or damage multipliers. */
  outcome?: Outcome
  /** Only an explicitly chosen boss gets the extended fall. */
  boss?: boolean
  /** Visual rank in this preview only. */
  level: number
  /** Both numbers use max HP, never remaining HP, as their denominator. */
  damage: number
  health: number
}
const limit = (value: number, lo: number, hi: number, fallback = lo) =>
  Number.isFinite(value) ? Math.max(lo, Math.min(hi, value)) : fallback
const unit = (value: number) => limit(value, 0, 1)

/** Pure time mapping. Seeking cannot trigger a second hit or change a save. */
export function combatFrame(settings: CombatSettings, seconds: number) {
  const { attack, air } = settings
  const choice = settings.outcome
  const outcome: Outcome = choice === 'block' || choice === 'dodge' || choice === 'critical' ? choice : 'hit'
  const defended = outcome === 'block' || outcome === 'dodge'
  const level = limit(settings.level, 1, 50)
  const power = ((level - 1) / 49) ** 0.85
  const startHealth = limit(settings.health, 1, 100, 100)
  const damage = defended ? 0 : limit(settings.damage, 0, 100)
  const severity = damage / 100
  // A critical can accent the recoil without counting damage twice.
  const impactStrength = outcome === 'critical' ? severity + 0.42 * severity * (1 - severity) : severity
  const lethal = damage >= startHealth
  const boss = settings.boss === true
  const actionSeconds = attack === 'dash' ? 1.05 : 1.24
  const hitAt = strikeAt * actionSeconds
  // Contact is fixed for each move. Damage cannot change the attacker's clock.
  const hold =
    outcome === 'dodge'
      ? 0
      : outcome === 'block'
        ? 0.068
        : outcome === 'critical'
          ? 0.085
          : attack === 'dash'
            ? 0.042
            : 0.055
  // One stroke of the 1.6 s hover loop takes 0.8 s. A shorter flinch would
  // accelerate both wings, making the smallest hit look more violent.
  const flinch = air ? 0.8 + 0.16 * severity : 0.33 + 0.5 * Math.sqrt(severity)
  const fall = boss ? (air ? 1.48 : 1.26) : air ? 0.83 : 0.69
  const recoverySeconds = defended ? 0.92 : lethal ? fall : flinch
  const duration =
    Math.max(actionSeconds, hitAt + recoverySeconds) + hold + (lethal ? (boss ? 0.38 : 0.12) : 0.34)
  const time = limit(seconds, 0, duration)
  const hit = time >= hitAt
  const sinceHit = time - hitAt
  const elapsed = Math.max(0, sinceHit - hold)
  const strike = hit ? Math.min(1, strikeAt + elapsed / actionSeconds) : time / actionSeconds
  const reaction = unit(elapsed / recoverySeconds)
  // The body and its shadow remain. Only the HUD follows this envelope.
  const fade = lethal ? unit((reaction - 0.74) / 0.26) : 0
  return {
    plateOpacity: 1 - fade * fade * (3 - 2 * fade),
    boss,
    actionSeconds,
    attack,
    air,
    outcome,
    level,
    power,
    damage,
    severity,
    impactStrength,
    startHealth,
    lethal,
    time,
    duration,
    hitAt,
    hold,
    hit,
    landed: hit && damage > 0,
    sinceHit,
    defenseTime: hit ? elapsed : sinceHit,
    health: hit ? Math.max(0, startHealth - damage) : startHealth,
    progress: time / duration,
    end: time === duration,
    strike,
    reaction,
    recoverySeconds,
    attackerRest: Math.max(0, time - hold - actionSeconds),
    targetRest: !hit ? sinceHit : damage === 0 ? elapsed : Math.max(0, elapsed - recoverySeconds),
  }
}
export type CombatFrame = ReturnType<typeof combatFrame>
