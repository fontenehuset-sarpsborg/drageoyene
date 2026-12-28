import { unzipSync } from 'three/examples/jsm/libs/fflate.module.js'
import { profiles } from '../dragon-creator-model/index.mjs'
import { moduleFiles } from './features.mjs'
import { digest } from './sha256.mjs'

// Models stay on this device: read from a file the owner picks, checked by
// content, and optionally remembered in the browser's own database.
const biggest = 80 * 2 ** 20
const texture = {
  id: 'texture',
  name: '01-1024.jpg',
  sha256: '14fe90c12b678cd022159901b7b243f4d02ce7c3afc9bf894daf19b15d88422b',
}
/** Everything the page may take in. A name is only a hint, the content decides. */
const agreed = () => [
  ...profiles.map((p) => ({ id: p.id, name: `${p.id}.glb`, sha256: p.sha256 })),
  texture,
  ...moduleFiles(),
]
const base = (path) => path.split(/[\\/]/).pop()

/** Every known model in the picked files. ZIP files are opened, one inside another at most. */
export async function readFiles(files) {
  const found = new Map()
  const problems = []
  const wanted = agreed()
  const known = (name) => wanted.some((w) => w.name === base(name))
  // Counted across every file and every ZIP inside a ZIP.
  let total = 0
  const visit = async (name, bytes, depth) => {
    if (/\.zip$/i.test(name)) {
      if (depth > 1) return
      let inside
      try {
        inside = unzipSync(bytes, {
          filter(f) {
            const sure = /\.(glb|zip)$/i.test(f.name) || known(f.name)
            // A picture may have another name here. It is looked at when there is room.
            if (!sure && !(/\.(jpe?g|png|webp)$/i.test(f.name) && total + f.originalSize < biggest))
              return false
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
    } else {
      const sha256 = await digest(bytes)
      const all = wanted.filter((w) => w.sha256 === sha256)
      // Two modules may want the same file.
      for (const file of all) found.set(file.id, bytes.slice().buffer)
      if (all.length) return
      if (/\.glb$/i.test(name)) {
        if (!depth) problems.push(`${base(name)} er ikke en av de avtalte modellene.`)
      } else if (known(name)) problems.push(`${base(name)} har feil innhold og er ikke tatt i bruk.`)
      else if (!depth) problems.push(`${base(name)} kan ikke brukes. Velg en ZIP- eller GLB-fil.`)
    }
  }
  for (const file of files) {
    if (file.size > biggest) problems.push(`${file.name} er for stor.`)
    else
      try {
        await visit(file.name, new Uint8Array(await file.arrayBuffer()), 0)
      } catch {
        problems.push(`${file.name} kunne ikke leses.`)
      }
  }
  if (!found.size && !problems.length) problems.push('Fant ingen av de avtalte modellene i filen.')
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
  const work = db.transaction('files', mode)
  // Only a finished transaction is really kept. A full disk shows up here.
  const done = new Promise((ok, fail) => {
    work.oncomplete = ok
    work.onabort = work.onerror = () => fail(work.error)
  })
  done.catch(() => {})
  return { db, files: work.objectStore('files'), done }
}
/** Each call answers false or an empty list where the browser has no lasting storage. */
export const shelf = {
  /** What is kept here, without reading the models themselves. */
  async names() {
    try {
      const { db, files } = await store('readonly')
      const keys = await wait(files.getAllKeys())
      db.close()
      const wanted = agreed()
      return keys.filter((k) => wanted.some((w) => w.id === k))
    } catch {
      return []
    }
  },
  /** One file, checked again by content. Throws when it is gone or not what it was. */
  async one(id) {
    const { db, files } = await store('readonly')
    const bytes = await wait(files.get(id))
    db.close()
    if (!bytes) throw new RangeError('Missing file')
    const file = agreed().find((w) => w.id === id)
    if (file?.sha256 !== (await digest(new Uint8Array(bytes)))) throw new RangeError('Changed file')
    return bytes
  },
  async save(found) {
    try {
      const { db, files, done } = await store('readwrite')
      for (const [k, v] of found) files.put(v, k)
      await done.finally(() => db.close())
      return true
    } catch {
      return false
    }
  },
  async clear() {
    try {
      const { db, files, done } = await store('readwrite')
      files.clear()
      await done.finally(() => db.close())
      return true
    } catch {
      return false
    }
  },
}
