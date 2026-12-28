// The browser's own hash where it exists. A page opened straight from a file
// can lack it, so the same sum is worked out here instead.
const primes = []
for (let n = 2; primes.length < 64; n++) if (primes.every((p) => n % p)) primes.push(n)
const part = (x) => ((x - Math.floor(x)) * 2 ** 32) >>> 0
const start = primes.slice(0, 8).map((p) => part(Math.sqrt(p)))
const K = Uint32Array.from(primes, (p) => part(Math.cbrt(p)))
const turn = (x, n) => (x >>> n) | (x << (32 - n))

export function sha256(bytes) {
  const size = bytes.length
  const data = new Uint8Array((((size + 8) >> 6) + 1) << 6)
  data.set(bytes)
  data[size] = 128
  const view = new DataView(data.buffer)
  view.setUint32(data.length - 8, Math.floor(size / 2 ** 29))
  view.setUint32(data.length - 4, (size << 3) >>> 0)
  const h = Uint32Array.from(start)
  const w = new Uint32Array(64)
  for (let at = 0; at < data.length; at += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(at + i * 4)
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15]
      const b = w[i - 2]
      w[i] =
        w[i - 16] +
        w[i - 7] +
        (turn(a, 7) ^ turn(a, 18) ^ (a >>> 3)) +
        (turn(b, 17) ^ turn(b, 19) ^ (b >>> 10))
    }
    let [a, b, c, d, e, f, g, z] = h
    for (let i = 0; i < 64; i++) {
      const p = (z + (turn(e, 6) ^ turn(e, 11) ^ turn(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0
      const q = ((turn(a, 2) ^ turn(a, 13) ^ turn(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0
      z = g
      g = f
      f = e
      e = (d + p) | 0
      d = c
      c = b
      b = a
      a = (p + q) | 0
    }
    for (const [i, x] of [a, b, c, d, e, f, g, z].entries()) h[i] += x
  }
  return Array.from(h, (x) => x.toString(16).padStart(8, '0')).join('')
}
export async function digest(bytes) {
  const subtle = globalThis.crypto?.subtle
  if (!subtle) return sha256(bytes)
  const sum = new Uint8Array(await subtle.digest('SHA-256', bytes))
  return Array.from(sum, (n) => n.toString(16).padStart(2, '0')).join('')
}
