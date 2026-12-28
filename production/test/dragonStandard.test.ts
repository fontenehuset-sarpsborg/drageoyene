import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { dragonJournal, loadLessons, loadSkills, production, root } from '../tools/knowledge.ts'

test('both assistants and both production entry points point to the same standard', () => {
  for (const dir of [root, production]) {
    assert.match(readFileSync(`${dir}/CLAUDE.md`, 'utf8'), /^@AGENTS\.md$/m)
    assert.match(
      readFileSync(`${dir}/AGENTS.md`, 'utf8'),
      /\]\((?:production\/)?docs\/DRAGON_PRODUCTION_STANDARD\.md\)/,
    )
  }
  for (const name of ['dragon-references', 'dragon-rigging']) {
    const skill = loadSkills().find((s) => s.name === name)
    assert.ok(skill?.docs.includes('production/docs/DRAGON_PRODUCTION_STANDARD.md'), name)
  }
})

test('the production standard preserves all nine stages, including model selection', () => {
  const standard = readFileSync(`${production}/docs/DRAGON_PRODUCTION_STANDARD.md`, 'utf8')
  const stages = standard.split(/^### /m).slice(1)
  assert.deepEqual(
    stages.map((s) => Number(s.split('.')[0])),
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
  )
  for (const stage of stages) assert.match(stage, /^[^\n]+\n\n\S/)
  assert.match(stages[2] ?? '', /Smart Mesh, Game Mode og 4K/)
})

test('the journal tracks evidence even when the recommendation stays the same', () => {
  const all = loadLessons()
  const current = dragonJournal(all)
  assert.equal(current, readFileSync(`${production}/docs/DRAGON_PRODUCTION_LESSONS.md`, 'utf8'))
  for (const id of [
    'four-views-not-text',
    'check-wing-web',
    'classic-growth-ground',
    'classic-evolution-readability',
    'classic-views-align',
    'check-camera-axes',
    'check-export-coverage',
  ]) {
    const l = all.find((v) => v.id === id)
    assert(l && current.includes(l.lesson), id)
  }
  const next = {
    id: 'extra-trial',
    date: '2026-12-26',
    kind: 'trap' as const,
    words: ['wing'],
    lesson: 'Kontroller vingen',
    evidence: 'Tre prøver',
    lives: 'dragon-rigging',
  }
  for (const lives of ['docs/CLASSIC_EVOLUTION.md', 'docs/ANIMATIONS.md', 'docs/CLASSIC_CREATOR.md']) {
    assert(dragonJournal([{ ...next, lives }]).includes(next.lesson), lives)
  }
  const revised = dragonJournal([...all, next])
  assert(revised.includes(next.evidence))
  assert.notEqual(revised, dragonJournal([...all, { ...next, evidence: 'Fire prøver' }]))
  assert.equal(current, dragonJournal([...all, { ...next, lives: 'development-center' }]))
  assert(!dragonJournal([{ ...next, evidence: '<img src=x>\n# heading' }]).includes('<img'))
})
