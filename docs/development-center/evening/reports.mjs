// The two snapshots are signed locally. No project identifiers, private file
// hashes, signing key or report data are included in the public application.
const verificationKey = {"kty":"EC","x":"Vrsmt3tK_hnOHF_1YK04nFLMbpzxFc5t7ZL07b6TQMQ","y":"ixOk1FQtK-H3orYK3DXfuRv6UVy5epsgphbVjXcYwYM","crv":"P-256"}
export const reports = Object.freeze({
  bevegelse: {file:'bevegelse.json.gz', compressed:true, limit:16*1024*1024},
  kontroll: {file:'kontroll.json', compressed:false, limit:128*1024},
})

export async function unpack(blob, spec) {
  if (!blob?.size || blob.size > spec.limit) throw new Error()
  if (!spec.compressed) return blob.text()
  const reader = blob.stream().pipeThrough(new DecompressionStream('gzip')).getReader()
  const chunks = []
  let size = 0
  try {
    for (;;) {
      const {value,done} = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > spec.limit) throw new RangeError('Utvidet rapport er for stor.')
      chunks.push(value)
    }
  } finally {
    await reader.cancel().catch(() => {})
  }
  return new Blob(chunks).text()
}

export async function readReport(tool, blob) {
  if (!Object.hasOwn(reports,tool)) throw new Error('Ukjent rapport.')
  const spec = reports[tool]
  if (spec.compressed && !globalThis.DecompressionStream)
    throw new Error('Bruk en oppdatert nettleser for den komprimerte visningen.')
  try {
    const {report, signature} = JSON.parse(await unpack(blob, spec))
    if (report?.tool !== tool || typeof signature !== 'string' || signature.length !== 88) throw new Error()
    const key = await crypto.subtle.importKey('jwk', verificationKey,
      {name:'ECDSA', namedCurve:'P-256'},false,['verify'])
    const valid = await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},key,
      Uint8Array.from(atob(signature),c => c.charCodeAt(0)),new TextEncoder().encode(JSON.stringify(report)))
    if (!valid) throw new Error()
    return report.data
  } catch {
    throw new Error('Filen stemmer ikke med denne utgaven. Prøv igjen med '+spec.file+'.')
  }
}

export function sameProject(active, expected) {
  return typeof expected === 'string' && !!expected && active?.repo?.toLowerCase() === expected.toLowerCase()
}
