// Draft only. Reproduce the public page and formatting in the project's locked environment.
// No input from environment variables, private models, drafts or user data.
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { page } from '../apps/dragon-creator-ui/build.mjs'

const files = [
  'apps/creator-bridge/bridge.mjs',
  'apps/creator-bridge/entry.mjs',
  'apps/creator-bridge/trial.mjs',
  'apps/creator-bridge/studio.css',
  'apps/classic-wings/index.mjs',
  'apps/age-parts/index.mjs',
  'apps/age-parts/details.mjs',
  'apps/age-parts/catalogue.mjs',
  'apps/age-parts/profiles.mjs',
  'apps/age-parts/fits.mjs',
  'apps/age-parts/verify.mjs',
  'apps/age-parts/specials.mjs',
  'apps/age-parts/modular.mjs',
  'apps/age-parts/verify-specials.mjs'
]
function report(file,content) {
  const sum = createHash('sha256').update(content).digest('hex')
  console.log('PreviewStart', file, sum)
  for (const line of gzipSync(content).toString('base64').match(/.{1,3500}/g)) console.log('PreviewData',line)
  console.log('PreviewEnd',file)
}
for (const file of files) {
  const input = await readFile(file, 'utf8')
  const r = spawnSync('node_modules/.bin/biome', ['check','--write','--stdin-file-path='+file], {input,encoding:'utf8'})
  if(r.stdout && r.stdout!==input)report(file,r.stdout)
  if(r.status)console.log(file, r.stderr.slice(0,900))
}
const css = await readFile('apps/creator-bridge/studio.css','utf8')
const html = (await page('../creator-bridge/entry.mjs')).replace('</style>',()=>css+'</style>')
report('creator/index.html',html)
