import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readdir, readFile} from 'node:fs/promises'
import {readReport, reports, sameProject} from '../docs/development-center/evening/reports.mjs'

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
    await assert.rejects(readReport(id, new Blob([new Uint8Array(spec.limit+1)])), /stemmer ikke/)
  }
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
