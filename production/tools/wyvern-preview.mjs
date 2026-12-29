// Draft-only review of the generated, public Dragon Creator page.
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import fs from 'node:fs'
import path from 'node:path'
const files = ["apps/dragon-creator-ui/stage.mjs","apps/dragon-creator-ui/features.mjs","apps/dragon-creator-ui/main.mjs","apps/dragon-creator-ui/board.mjs","apps/dragon-creator-ui/sheets.mjs","apps/creator-bridge/entry.mjs","apps/creator-bridge/effect.mjs","apps/wyvern-creator/outfit.mjs","apps/creator-bridge/trial.mjs","apps/wyvern-creator/accents.mjs","apps/wyvern-creator/crest-forms.mjs","apps/wyvern-creator/crest-names.mjs","apps/wyvern-creator/face.mjs","apps/wyvern-creator/fit-mount.mjs","apps/wyvern-creator/fit.mjs","apps/wyvern-creator/gear.mjs","apps/wyvern-creator/gear.test.mjs","apps/wyvern-creator/hand.mjs","apps/wyvern-creator/index.mjs","apps/wyvern-creator/index.test.mjs","apps/wyvern-creator/jaw.mjs","apps/wyvern-creator/looks.mjs","apps/wyvern-creator/motion.mjs","apps/wyvern-creator/muscle.mjs","apps/wyvern-creator/rack-hand.mjs","apps/wyvern-creator/rack-names.mjs","apps/wyvern-creator/rack-shapes.mjs","apps/wyvern-creator/registry.mjs","apps/wyvern-creator/seas.mjs","apps/wyvern-creator/specials.mjs","apps/wyvern-creator/specials.test.mjs","apps/wyvern-creator/surface.mjs","apps/wyvern-creator/verify-specials.mjs","apps/wyvern-creator/verify.mjs","apps/dragon-creator-model/index.mjs"]
function report(file,content){
 const sum=createHash('sha256').update(content).digest('hex')
 console.log('PreviewStart',file,sum)
 for(const line of gzipSync(content).toString('base64').match(/.{1,3500}/g))console.log('PreviewData',line)
 console.log('PreviewEnd',file)
}
const dir='node_modules/wyvern-preview/production/'
fs.cpSync('apps',dir+'apps',{recursive:true})
fs.cpSync('data',dir+'data',{recursive:true})
fs.mkdirSync(dir+'../docs/development-center/pipeline',{recursive:true})
fs.copyFileSync('../docs/development-center/pipeline/classic-proof.mjs',dir+'../docs/development-center/pipeline/classic-proof.mjs')
for(const file of files){
 const input=fs.readFileSync(file,'utf8')
 const r=spawnSync('node_modules/.bin/biome',['check','--write','--stdin-file-path='+file],{input,encoding:'utf8'})
 if(r.stdout&&r.stdout!==input){report(file,r.stdout);fs.writeFileSync(dir+file,r.stdout)}
 if(r.status)console.log(file,r.stderr.slice(0,550))
}
const {page}=await import('../'+dir+'apps/dragon-creator-ui/build.mjs')
const css=fs.readFileSync(dir+'apps/creator-bridge/studio.css','utf8')
const html=(await page('../creator-bridge/entry.mjs')).replace('</style>',()=>css+'</style>')
report('creator/index.html',html)
const skill=spawnSync('npm',['run','skills','--','--write'],{encoding:'utf8'})
if(skill.status)throw Error(skill.stderr)
report('docs/DRAGON_PRODUCTION_LESSONS.md',fs.readFileSync('docs/DRAGON_PRODUCTION_LESSONS.md','utf8'))
console.log(spawnSync('npm',['run','brief','--','wyvern havbris'],{encoding:'utf8'}).stdout.slice(0,1450))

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
