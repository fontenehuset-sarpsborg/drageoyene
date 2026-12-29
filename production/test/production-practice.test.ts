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
  ['tripo-connected-account', 'Bruk Tripo-koblingen', 'Tripo connector recovery'],
  ['tripo-private-delivery', 'Hent Tripo FBX fra privat levering', 'Fetch Tripo FBX from Studio backup'],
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
  ['bite-at-game-size', 'Serpent bitt i 65 px', 'Full body bite at game size'],
  ['blink-after-seek', 'Blunk og øyelokk etter spoling', 'Eyelid blink after seek'],
  [
    'collar-and-belly-clearance',
    'Nakkekrage og bukplate',
    'Collar rim and belly plate clearance',
  ],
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

test('Tripo jobs start with the connector and recover an existing submission', () => {
  const step = readFileSync(production + '/docs/DRAGON_PRODUCTION_STANDARD.md', 'utf8')
    .split('### 3. Velg råmodell')[1]
    ?.split('### 4.')[0]
  assert.ok(step)
  assert.match(step, /Tripo Studio MCP/)
  assert.match(step, /tripo_get_model_task_by_idempotency_key/)
  assert.match(step, /øvre grense/)
  assert.match(step, /eiersvar i Asset Pipeline/)
  for (const query of ['Tripo innlogging', 'Tripo Studio MCP', 'ny Serpent Tripo']) {
    const found = route(query, skills, lessons)
    assert.ok(
      found.skills.some((s) => s.name === 'dragon-references'),
      query,
    )
    assert.ok(
      found.lessons.some((l) => l.id === 'tripo-connected-account'),
      query,
    )
  }
})
