// Every fast test that concerns Dev Studio, found by content. A new test file
// is picked up without editing a list, so nothing can be forgotten.
import { execFileSync } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
export const aboutPortal = text => /development-center|devcenter/.test(text)
export function portalTests() {
  const qa = readdirSync(root + 'qa').filter(name => name.endsWith('.test.mjs')).map(name => 'qa/' + name)
    .filter(file => aboutPortal(readFileSync(root + file, 'utf8')))
  const own = readdirSync(root + 'studio/development-center').filter(name => name.endsWith('.test.mjs'))
    .map(name => 'studio/development-center/' + name)
  return [...qa, ...own].sort()
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const files = portalTests()
  console.log(files.length + ' portal test files')
  try { execFileSync(process.execPath, ['--test', ...files], { cwd: root, stdio: 'inherit' }) }
  catch (error) { process.exitCode = error.status || 1 }
}
