import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { production } from '../tools/knowledge.ts'

test('chat quote survives unchanged, never authorizes a model and is discovered by brief', (t) => {
  const root = mkdtempSync(path.join(tmpdir(), 'studio-inbox-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  mkdirSync(path.join(root, 'workspace'))
  const run = (command, args, input) =>
    execFileSync(process.execPath, ['tools/' + command + '.ts', ...args], {
      input,
      cwd: production,
      env: { ...process.env, DRAGON_ISLES_REFERENCES: root },
      encoding: 'utf8',
    })
  const words = 'Ja, men  bare lyset.\nIkke vinger.'
  const file = run('from-chat', ['lys-01'], words).trim()
  const result = JSON.parse(readFileSync(path.join(root, file), 'utf8'))
  assert.equal(result.text, words)
  assert.equal(result.type, 'assignment')
  assert.equal(result.approval, undefined)
  assert.equal(result.goal, words)
  assert.equal(result.priceLimit, 0)
  assert.equal(result.assignee, null)
  assert.deepEqual(result.attempts, [])
  assert.equal(result.version, null)
  assert.equal(result.state, 'queued')
  assert.throws(() => run('from-chat', ['lys-01'], 'ny tekst'))
  assert.throws(() => run('from-chat', ['../../lys'], 'feil'))
  const output = run('brief', ['fortsett'])
  assert.ok(output.includes(file))
  assert.ok(output.includes('queued · ledig · 0 forsøk'))
  assert.ok(!output.includes('Ikke vinger'))
})
