import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { route } from '../src/knowledge/route.ts'
import { loadLessons, loadSkills, production } from '../tools/knowledge.ts'

const skills = loadSkills()
const lessons = loadLessons()
test('both modelling workflows lead to the current standard', () => {
  const standard = 'production/docs/DRAGON_PRODUCTION_STANDARD.md'
  assert.match(
    readFileSync(production + '/docs/DRAGON_PRODUCTION_STANDARD.md', 'utf8'),
    /^# Dragon Production Standard 1\.2\n/,
  )
  for (const task of [
    'Dragon Production Standard 1.1',
    'Dragon Production Standard 1.2',
    'Lag referansebilder av en drage',
    'Rigge en wyvern',
  ]) {
    assert.ok(
      route(task, skills, lessons).skills.some((s) => s.docs.includes(standard)),
      task,
    )
  }
})
for (const [id, no, en] of [
  ['serpent-silhouette-order', 'Serpent aldersprøve', 'Serpent silhouette age test'],
  ['shape-the-reference-first', 'Avklar proporsjonene på én figur', 'Set head shape before reference views'],
  ['redraw-a-wrong-shape', 'Tegn om halefinnen med feil omriss', 'Redraw the bent tail fin'],
  [
    'prove-the-check-can-fail',
    'Kontroller hudavstand med en påført feil',
    'Test skin clearance with a deliberate fault',
  ],
  [
    'isolate-parallel-builds',
    'Bygg modellen parallelt i separate mapper',
    'Reproduce parallel exports in separate folders',
  ],
  ['interrupt-open-bite', 'Avbryt bittet med åpen kjeve', 'Interrupt a bite during the jaw animation'],
  [
    'check-side-sight',
    'Vingehånden skjuler øyet i svev',
    'Wing obscures the eye in side view while hovering',
  ],
] as const) {
  test('brief retrieves ' + id + ' in either language', () => {
    for (const task of [no, en])
      assert.ok(
        route(task, skills, lessons).lessons.some((l) => l.id === id),
        task,
      )
  })
}
