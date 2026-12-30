import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdir, readFile} from 'node:fs/promises'
import {gzipSync} from 'node:zlib'
import {readReport, reports, sameProject, unpack} from '../docs/development-center/evening/reports.mjs'

test('private reports require the configured project', () => {
  assert.equal(sameProject(null, 'team/repo'),false)
  assert.equal(sameProject({repo:'team/repo'}, undefined),false)
  assert.equal(sameProject({repo:'other/repo'}, 'team/repo'),false)
  assert.equal(sameProject({repo:'Team/Repo'}, 'team/repo'),true)
})

test('only a valid signed report can reach the viewer', async () => {
  await assert.rejects(readReport('constructor', new Blob()), /Ukjent/)
  const fake = {report:{tool:'kontroll',data:{}}, signature:btoa('x'.repeat(64))}
  await assert.rejects(readReport('kontroll',new Blob([JSON.stringify(fake)])), /stemmer ikke/)
  for (const [id,spec] of Object.entries(reports)) {
    await assert.rejects(readReport(id, new Blob(['{}'])), /stemmer ikke/)
    let consumed = false
    const mark = () => { consumed = true }
    await assert.rejects(readReport(id, {size:spec.limit+1, text:mark, stream:mark}), /stemmer ikke/)
    assert.equal(consumed,false)
  }
})

test('a small gzip stream must stop at the expanded size limit', async () => {
  const spec = {compressed:true,limit:4096}
  const zip = size => new Blob([gzipSync('x'.repeat(size))])
  assert.equal((await unpack(zip(spec.limit),spec)).length,spec.limit)
  const bomb = zip(spec.limit+1)
  assert.ok(bomb.size < spec.limit)
  await assert.rejects(unpack(bomb,spec),RangeError)
})

test('the public folder has only viewers and public experiments', async () => {
  const folder = new URL('../docs/development-center/evening/', import.meta.url)
  for (const id of ['kontroll','bevegelse','avl','modell']) {
    const contents = await readdir(new URL(id+'/',folder))
    for (const path of contents) {
      assert.match(path,/\.(js|html|css)$/)
      const code = await readFile(new URL(id+'/'+path,folder),'utf8')
      assert.doesNotMatch(code,/\b(fetch|localStorage|sessionStorage|indexedDB|XMLHttpRequest|Authorization|WebSocket)\b/)
      if (id in reports) assert.doesNotMatch(code,/[a-f0-9]{40}|data:.*;base64,.{100}/)
      if (path.endsWith('.html')) assert.match(code,/connect-src 'none'|default-src 'none'/)
    }
  }
})
