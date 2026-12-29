// Draft only. Reproduce the public page and formatting in the project's locked environment.
// No input from environment variables, private models, drafts or user data.
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import fs from 'node:fs'
import path from 'node:path'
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
  'apps/age-parts/verify-specials.mjs',
  'apps/age-parts/age-parts.test.mjs',
  'apps/creator-bridge/gear.mjs',
  'apps/creator-bridge/profiles.test.mjs',
  'apps/dragon-creator-ui/stage.mjs'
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
  if(r.stdout && r.stdout!==input){report(file,r.stdout)}
  if(r.status)console.log(file, r.stderr.slice(0,900))
}
const css = await readFile('apps/creator-bridge/studio.css','utf8')
const html = (await page('../creator-bridge/entry.mjs')).replace('</style>',()=>css+'</style>')
report('creator/index.html',html)

const skill=spawnSync('npm',['run','skills','--','--write'],{encoding:'utf8'})
if(skill.status)throw Error(skill.stderr)
report('docs/DRAGON_PRODUCTION_LESSONS.md',await readFile('docs/DRAGON_PRODUCTION_LESSONS.md','utf8'))
console.log(spawnSync('npm',['run','brief','--','kronesett'],{encoding:'utf8'}).stdout.slice(0,1450))
function mark(candidate){
  const root='../docs/development-center',page=root+'/index.html',marker=root+'/release.json'
  const files=fs.readdirSync(root,{recursive:true}).map(String).filter(f=>/\.(mjs|js|css|html|json|webmanifest|png|webp)$/.test(f)&&f!=='release.json'&&fs.statSync(path.join(root,f)).isFile()).sort()
  const hash=createHash('sha256')
  const stamp=/<meta name="studio-release" content="[a-f0-9]{16}">/
  const html=fs.readFileSync(page,'utf8')
  if(!stamp.test(html))throw Error('Missing studio release meta')
  for(const f of files)hash.update(f+'\0').update(f==='index.html'?html.replace(stamp,'<meta name="studio-release" content="0000000000000000">'):f==='creator/index.html'?candidate:fs.readFileSync(path.join(root,f))).update('\0')
  const version=hash.digest('hex').slice(0,16),next=JSON.stringify({release:version})+'\n',index=html.replace(stamp,'<meta name="studio-release" content="'+version+'">')
  console.log('ExpectedBuild',version)
}
mark(html)
