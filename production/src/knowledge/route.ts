import bodies from '../../data/architectures.json' with { type: 'json' }
import type { Lesson } from './lessons.ts'
import type { Skill } from './skills.ts'

/**
 * Finds what a task needs by plain words, Norwegian or English. No AI, no
 * network, and the same answer every time. A long word says more than a short
 * one and may go on in any way. A short one takes only ordinary endings, or
 * "side" would find "sideeffekt".
 */
const ending = '(e|en|et|er|ene|a|n|ne|r|t|s|ing|ed)?'
const score = (task: string, words: string[]) => {
  const text = ` ${task.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')} `
  return words
    .filter((w) => (w.length > 4 ? text.includes(` ${w}`) : new RegExp(` ${w}${ending} `).test(text)))
    .reduce((sum, w) => sum + Math.min(w.length, 8), 0)
}

// An architecture name alone says little about a specific fix. Keep those
// lessons when someone asks about the body itself, e.g. "What do we know about X?".
const bodyNames = new Set(bodies.list.map((b) => b.id))
const generic = new Set(['test', 'kontroll', 'check', 'ferdig', 'front', 'side'])

/** More than three skills at once helps less than two or three, so three is the most. */
export function route(
  task: string,
  skills: Skill[],
  lessons: Lesson[],
): { skills: Skill[]; lessons: Lesson[] } {
  const best = <T>(items: T[], words: (i: T) => string[], most: number) =>
    items
      .map((item) => ({ item, points: score(task, words(item)) }))
      .filter((x) => x.points > 2)
      .sort((a, b) => b.points - a.points)
      .slice(0, most)
  const found = best(skills, (s) => s.triggers, 3)
  const top = found[0]?.points ?? 0
  const chosen = found.filter((x) => x.points >= top / 3).map((x) => x.item)
  const cues = (l: Lesson) => {
    if (!chosen.length) return l.words
    // "Kontroller vingen" should not bring up every testing lesson in the project.
    const related = chosen.some((s) => s.name === l.lives)
    return l.words.filter((w) => !bodyNames.has(w) && (related || !generic.has(w)))
  }
  return { skills: chosen, lessons: best(lessons, cues, 5).map((x) => x.item) }
}

// Match the whole request. An added constraint, name or different version must
// go to the router as written, even if the first words are "kjør på".
const project = /^(?:dragon isles|prosjektet|arbeidet|game ?dev ?2(?: [012])?|2 [12])(?: planen)?$/
const nextStep =
  /^(?:neste(?: (?:oppgave|steg|trinn))?|planen|det du anbefaler|det vi egentlig skulle|din anbefaling)$/
const action =
  /^(?:fortsett(?:e)?(?: videre)?|gå videre|kjør(?:e)?(?: på| videre)?|start(?:e)?(?: opp)?|sett i gang)(?: (?:med )?(.+))?$/
const english =
  /^(?:go on|keep going|continue)(?: (?:with )?(?:the )?(?:next )?(?:task|step|project|work|dragon isles|now))?$/
export function isGoingOn(task: string): boolean {
  const plain = task
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .replace(/^(?:(?:ok|okei|ja|kan du|jeg stoler på (?:deg|dine anbefalinger|din anbefaling)|please) )+/, '')
  if (/^(?:hva nå|nå|videre|now|gjør(?: det| som| det som) du anbefaler)$/.test(plain)) return true
  if (/^(?:hva (?:er )?)?neste(?: oppgave| steg| trinn)?$/.test(plain)) return true
  if (english.test(plain) || /^(?:what(?: is| s)? next|next)(?: task| step)?$/.test(plain)) return true
  const start = action.exec(plain.replace(/ nå$/, ''))
  if (!start) return false
  return !start[1] || nextStep.test(start[1]) || project.test(start[1])
}
