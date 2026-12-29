// Build-time reader for the two guidance columns. No model is registered here.
import { readFileSync } from 'node:fs'
import { plans } from './index.mjs'

const file = new URL('../../docs/PART_FITTING.md', import.meta.url)
export function readPartGuides(source = readFileSync(file, 'utf8')) {
  const blocks = source.replaceAll('\r\n', '\n').split(/^## /m)
  const guides = {}
  for (const { id, stages } of plans) {
    const matches = blocks.filter((b) => b.split('\n', 1)[0].trim().toLowerCase() === id)
    if (matches.length !== 1) throw new Error(`Expected one fitting guide for ${id}`)
    const table = matches[0].split('\n').filter((line) => line.startsWith('|'))
    if (table.length !== stages.length + 2 || !table[0].startsWith('| Alder | Lag en ny del | Tilpass '))
      throw new Error(`Check age table for ${id}`)
    guides[id] = Object.fromEntries(
      stages.map((age, i) => {
        const cells = table[i + 2].split('|').map((s) => s.trim())
        const [, name, create, adapt] = cells
        if (cells.length !== 5 || cells[4] || name.toLowerCase() !== age || !create || !adapt)
          throw new Error(`Missing or misplaced guide for ${id}/${age}`)
        return [age, { create, adapt }]
      }),
    )
  }
  return guides
}
