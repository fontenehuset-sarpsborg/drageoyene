import { spawnSync } from 'node:child_process'
import { existsSync, realpathSync } from 'node:fs'
import path from 'node:path'
import { root } from './knowledge.ts'

/** The models are private and this repository is public. Inside it only ignored places will do. */
export function mayWrite(file: string) {
  const full = path.resolve(file)
  const folder = existsSync(path.dirname(full)) ? realpathSync(path.dirname(full)) : path.dirname(full)
  const real = path.join(folder, path.basename(full))
  const outside = path.relative(realpathSync(root), real).split(path.sep)[0] === '..'
  if (!outside && spawnSync('git', ['check-ignore', '-q', real], { cwd: root }).status !== 0)
    throw new Error('The page holds private dragons. Write it under private/ or outside the repository')
}
