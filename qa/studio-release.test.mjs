import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import {runInNewContext} from 'node:vm'
import {collect} from '../studio/development-center/deliveries.mjs'
import {publication} from '../studio/development-center/release.cjs'

const document=name=>readFileSync(new URL('../docs/development-center/'+name,import.meta.url),'utf8')
test('development-center release contains complete static startup dependencies and no model or private data',()=>{
  const a=publication()
  assert.deepEqual(a,publication())
  const {release,assets}=JSON.parse(a.marker)
  assert.match(release,/^[a-f0-9]{16}$/)
  assert.ok(a.index.includes('name="studio-release" content="'+release+'"'))
  for(const item of ['index.html','app.mjs','start.js','data.json','pipeline/revisions.json','pipeline/player-profiles.json','../lab/arena/icons.mjs','production/families/wyvern.webp']){
    assert.match(assets[item],/^[a-f0-9]{64}$/)
  }
  for(const [,name] of a.index.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g))assert.ok(assets[name],name)
  for(const file of Object.keys(assets))assert.doesNotMatch(file,/^https?:|^workspace\/|[?#]|\.glb$|\.fbx$|^release\.json$/i)
  const src=document('studio-sw.js')
  const box={self:{registration:{scope:'https://test.invalid/dev/'},addEventListener(){}},URL}
  runInNewContext(src,box)
  for(const file of Object.keys(assets))assert.ok(box.publicFile(file),file)
  for(const file of ['private.json','workspace/approval/note.json','../game.js','app.mjs?key=123','model.glb','/outside.mjs'])assert.equal(box.publicFile(file),false)
})

test('delivery fragments sort deterministically and preserve manual history',()=>{
  const history='# Logg\n\n## Levert\n\n- Eksisterende linje\n\n## Åpent\n\nBevar meg.\n'
  const records={'2026-12-15-dragon.md':'- Første dag','2026-12-29-studio.md':'- Andre dag'}
  const updated=collect(history,records)
  assert.equal(collect(updated,records),updated)
  assert.equal(collect(history,Object.fromEntries(Object.entries(records).reverse())),updated)
  assert.ok(updated.indexOf('Andre dag')<updated.indexOf('Første dag'))
  assert.ok(updated.endsWith('- Eksisterende linje\n\n## Åpent\n\nBevar meg.\n'))
  assert.throws(()=>collect(history,{'2026-01-42-foo.md':'- Ugyldig'}))
  assert.throws(()=>collect(history,{'2026-12-15-foo.md':'- To\n- linjer'}))
  assert.throws(()=>collect(history,{...records,'2026-12-29-third.md':'- Første dag'}))
  assert.throws(()=>collect(updated.replace('<!-- deliveries:end -->',''),records))
})
