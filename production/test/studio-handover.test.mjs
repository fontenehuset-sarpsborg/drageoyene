import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('both assistants can find the Studio protocol without overwriting the source or promising test pushes', () => {
  const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
  for (const path of ['NOW.md', 'docs/DELIVERIES.md', 'docs/DECISIONS.md'])
    assert.match(read(path), /Dev Studio, runde 2/i)
  const notes = read('docs/STUDIO_NOTES.md')
  for (const field of [
    'tools/reply.ts',
    'workspace/assignment',
    'tools/from-chat.ts',
    'workspace/reply/',
    'sourceUpdated',
  ])
    assert.ok(notes.includes(field), field)
  assert.doesNotMatch(notes, /filavtrykk stemmer med køen/)
  const push = read('docs/STUDIO_PUSH.md')
  assert.match(push, /22–07/)
  assert.doesNotMatch(push, /utløser et prøvevarsel/)
  assert.ok(read('docs/DEVELOPMENT_CENTER.md').includes('Mine drager'))
})
