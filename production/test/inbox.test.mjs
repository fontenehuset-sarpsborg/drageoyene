import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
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

test('only explicit receipts retire exact private answers. New edits are unread', (t) => {
  const root = mkdtempSync(path.join(tmpdir(), 'studio-receipts-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const run = (name, ...args) =>
    execFileSync(process.execPath, ['tools/' + name + '.ts', ...args], {
      cwd: production,
      env: { ...process.env, DRAGON_ISLES_REFERENCES: root },
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    })
  const first = '2026-01-02T14:05:05.000Z'
  const file = (type, state) => {
    const folder = path.join(root, 'workspace', type)
    mkdirSync(folder, { recursive: true })
    const row = {
      type,
      schema: 1,
      id: type + '-test',
      updated: first,
      state,
      text: 'ordrett',
      verdict: 'approved',
    }
    const file = path.join(folder, row.id + '.json')
    writeFileSync(file, JSON.stringify(row))
    return file
  }
  const original = file('thought', 'queued')
  file('approval', 'new')
  const brief = () => run('brief', 'fortsett')
  assert.ok(brief().includes('Svar siden sist (2)'))
  assert.ok(brief().includes('workspace/approval/approval-test.json'))
  assert.ok(!brief().includes('ordrett'))
  assert.throws(() => run('reply', 'ChatGPT', 'thought-test', 'feil'))
  const receipt = run('reply', 'Claude', 'thought-test', first).trim()
  assert.equal(JSON.parse(readFileSync(path.join(root, receipt), 'utf8')).state, 'read')
  assert.ok(brief().includes('Svar siden sist (1)'))
  const row = JSON.parse(readFileSync(original, 'utf8'))
  assert.equal(row.text, 'ordrett')
  writeFileSync(original, JSON.stringify({ ...row, updated: '2026-02-02T14:05:05.000Z' }))
  assert.ok(brief().includes('Svar siden sist (2)'))
  assert.throws(() => run('reply', 'Claude', 'thought-test', first))
})

test('replies append exact text, reject stale input and never rewrite the owner’s file', (t) => {
  const root = mkdtempSync(path.join(tmpdir(), 'studio-replies-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const put = (type, row) => {
    const folder = path.join(root, 'workspace', type)
    mkdirSync(folder, { recursive: true })
    const file = path.join(folder, row.id + '.json')
    writeFileSync(file, JSON.stringify({ type, schema: 1, ...row }))
    return file
  }
  const at = '2026-12-30T08:00:00.000Z'
  const src = {
    id: 'thought-model',
    text: 'Original',
    context: 'modell/asset-original',
    updated: at,
    state: 'queued',
    asset: 'asset-original',
    version: 'version-old',
    sha256: 'a'.repeat(64),
  }
  const source = put('thought', src)
  const read = (file) => readFileSync(file, 'utf8')
  const original = read(source)
  const reply = (input, ...args) => {
    const file = execFileSync(process.execPath, ['tools/reply.ts', 'Claude', src.id, at, ...args], {
      input,
      cwd: production,
      env: { ...process.env, DRAGON_ISLES_REFERENCES: root },
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'pipe'],
    }).trim()
    assert.match(file, /^workspace\/reply\/reply-[a-f0-9-]+\.json$/)
    return JSON.parse(read(path.join(root, file)))
  }
  const take = 'Jeg tolker det slik.\nTo  mellomrom.'
  const answer = reply(take, 'review', 'gameplay/resources')
  assert.equal(answer.state, 'review')
  assert.equal(answer.take, take)
  assert.deepEqual(answer.topics, ['gameplay/resources'])
  assert.equal(answer.thought, src.id)
  assert.equal(answer.sourceUpdated, at)
  const question = reply('Hvilken del?', 'question')
  assert.equal(question.state, 'question')
  assert.notEqual(question.id, answer.id)
  assert.equal(read(source), original)
  assert.throws(() => reply('   ', 'review'))
  assert.throws(() => reply('x'.repeat(4001), 'question'))
  assert.throws(() => reply(take, 'review', '../../wrong'))
  assert.throws(() => reply(take, 'approved'))
  const version = {
    asset: src.asset,
    lab: 'assets',
    id: 'version-new',
    files: [{ role: 'model', ext: 'glb', hash: 'b'.repeat(64) }],
    added: '2026-12-30T08:01:00.000Z',
  }
  put('version', { ...version, id: src.version, files: [{ role: 'model', ext: 'glb', hash: src.sha256 }] })
  assert.throws(() => reply('', 'ready', version.id))
  put('version', { ...version, asset: 'asset-other' })
  assert.throws(() => reply('', 'ready', version.id))
  put('version', version)
  const ready = reply('', 'ready', version.id)
  assert.equal(ready.state, 'ready')
  assert.equal(ready.version, version.id)
  assert.equal(read(source), original)
  put('thought', { ...src, state: 'confirmed' })
  assert.throws(() => reply(take, 'review'))
  const latest = put('thought', { ...src, text: 'Nytt tillegg', updated: version.added })
  const changed = read(latest)
  assert.throws(() => reply(take, 'question'))
  assert.equal(read(latest), changed)
})
