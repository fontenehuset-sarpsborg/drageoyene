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
  return {
    // Something that barely matches beside a clear match is noise.
    skills: found.filter((x) => x.points >= top / 3).map((x) => x.item),
    lessons: best(lessons, (l) => l.words, 5).map((x) => x.item),
  }
}

const goingOn =
  /^(ok|ja|kan|du|så|og|now|please|gå|go|on|keep|going|fortsett|fortsette|continue|videre|neste|next|hva|what|nå|er|is|s|det|the|oppgave|oppgaven|task|steg|step|med|with|på|prosjektet|project|arbeidet|work|dragon|isles|start|\s)+$/
/** "Go on" means the task that is written down as the next one. Anything more is a task of its own. */
export function isGoingOn(task: string): boolean {
  const plain = task
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
  return (
    goingOn.test(plain) &&
    /\b(fortsett|fortsette|continue|videre|neste|next|on|nå|now|start)\b/u.test(plain.replace('nå', 'now'))
  )
}
