const airLoop = (name: string | null | undefined) => name === 'hover' || name === 'flight' || name === 'glide'

export const isAirClip = (name: string | null | undefined) =>
  name === 'takeoff' || name === 'landing' || airLoop(name)

/**
 * One destination per dragon. The airborne clips share a pose at their ends,
 * so changing course means replacing a destination, never truncating a beat.
 * Older sets keep their ordinary clip player. Flight and glide are optional.
 */
export function flightRoute(names: readonly string[]) {
  const available = new Set(names)
  if (!['idle', 'takeoff', 'hover', 'landing'].every((name) => available.has(name))) return
  let target = 'idle'
  const reset = (name: string) => {
    target = name === 'takeoff' ? 'hover' : name === 'landing' ? 'idle' : name
  }
  return {
    get target() {
      return target
    },
    reset,
    /** Return the clip to start now, or wait for the current clip's boundary. */
    request(current: string | null | undefined, name: string) {
      if (!available.has(name)) return
      reset(name)
      if (isAirClip(current)) return
      return airLoop(target) ? 'takeoff' : target
    },
    /** Return the clip to start at the next boundary, or keep looping. */
    after(current: string) {
      if (current === 'landing') return airLoop(target) ? 'takeoff' : target
      if (!isAirClip(current) || current === target) return
      return airLoop(target) ? target : 'landing'
    },
  }
}
