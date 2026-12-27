import { unzipSync } from 'three/examples/jsm/libs/fflate.module.js'
import { profiles } from '../dragon-creator-model/index.mjs'
import { digest } from './sha256.mjs'

// Models stay on this device: read from a file the owner picks, checked by
// content, and optionally remembered in the browser's own database.
const biggest = 80 * 2 ** 20
const texture = '01-1024.jpg'
const base = (path) => path.split(/[\\/]/).pop()

/** Every known model in the picked files. ZIP files are opened, one inside another at most. */
export async function readFiles(files) {
  const found = new Map()
  const problems = []
  const visit = async (name, bytes, depth) => {
    if (/\.zip$/i.test(name)) {
      if (depth > 1) return
      let total = 0
      let inside
      try {
        inside = unzipSync(bytes, {
          filter(f) {
            if (!/\.(glb|zip)$/i.test(f.name) && base(f.name) !== texture) return false
            total += f.originalSize
            if (total > 2 * biggest) throw new RangeError()
            return true
          },
        })
      } catch {
        problems.push(`${base(name)} kunne ikke åpnes.`)
        return
      }
      for (const [n, b] of Object.entries(inside)) await visit(n, b, depth + 1)
    } else if (/\.glb$/i.test(name)) {
      const sha256 = await digest(bytes)
      const profile = profiles.find((p) => p.sha256 === sha256)
      if (profile) found.set(profile.id, bytes.slice().buffer)
      else if (!depth) problems.push(`${base(name)} er ikke en av de avtalte modellene.`)
    } else if (base(name) === texture) found.set('texture', bytes.slice().buffer)
    else if (!depth) problems.push(`${base(name)} kan ikke brukes. Velg en ZIP- eller GLB-fil.`)
  }
  for (const file of files) {
    if (file.size > biggest) problems.push(`${file.name} er for stor.`)
    else await visit(file.name, new Uint8Array(await file.arrayBuffer()), 0)
  }
  if (![...found.keys()].some((k) => k !== 'texture') && !problems.length)
    problems.push('Fant ingen av de avtalte modellene i filen.')
  return { found, problems }
}

const wait = (request) =>
  new Promise((done, fail) => {
    request.onsuccess = () => done(request.result)
    request.onerror = () => fail(request.error)
  })
async function store(mode) {
  const open = globalThis.indexedDB.open('dragon-creator-models', 1)
  open.onupgradeneeded = () => open.result.createObjectStore('files')
  const db = await wait(open)
  return { db, files: db.transaction('files', mode).objectStore('files') }
}
/** Each call answers false or an empty map where the browser has no lasting storage. */
export const shelf = {
  async load() {
    try {
      const { db, files } = await store('readonly')
      const [keys, values] = await Promise.all([wait(files.getAllKeys()), wait(files.getAll())])
      db.close()
      const out = new Map()
      for (const [i, key] of keys.entries()) {
        const bytes = values[i]
        const known =
          key === 'texture' ||
          profiles.find((p) => p.id === key)?.sha256 === (await digest(new Uint8Array(bytes)))
        if (known) out.set(key, bytes)
      }
      return out
    } catch {
      return new Map()
    }
  },
  async save(found) {
    try {
      const { db, files } = await store('readwrite')
      await Promise.all([...found].map(([k, v]) => wait(files.put(v, k))))
      db.close()
      return true
    } catch {
      return false
    }
  },
  async clear() {
    try {
      const { db, files } = await store('readwrite')
      await wait(files.clear())
      db.close()
      return true
    } catch {
      return false
    }
  },
}
