// Temporary draft preview for the public, model-free Creator page.
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import fs from 'node:fs'
import path from 'node:path'
import {page} from '../apps/dragon-creator-ui/build.mjs'
function report(file,content){
 console.log('PreviewStart',file,createHash('sha256').update(content).digest('hex'))
 for(const line of gzipSync(content).toString('base64').match(/.{1,3500}/g))console.log('PreviewData',line)
 console.log('PreviewEnd',file)
}
const css=fs.readFileSync('apps/creator-bridge/studio.css','utf8')
const html=(await page('../creator-bridge/entry.mjs')).replace('</style>',()=>css+'</style>')
report('creator/index.html',html)
report('apps/creator-bridge/trial.mjs',fs.readFileSync('apps/creator-bridge/trial.mjs','utf8'))
report('docs/DRAGON_PRODUCTION_LESSONS.md',fs.readFileSync('docs/DRAGON_PRODUCTION_LESSONS.md','utf8'))

function mark(candidate){
  const root='../docs/development-center',page=root+'/index.html',marker=root+'/release.json'
  const files=fs.readdirSync(root,{recursive:true}).map(String).filter(f=>/\.(mjs|js|css|html|json|webmanifest|png|webp)$/.test(f)&&f!=='release.json'&&fs.statSync(path.join(root,f)).isFile()).sort()
  const hash=createHash('sha256')
  const stamp=/<meta name="studio-release" content="[a-f0-9]{16}">/
  const html=fs.readFileSync(page,'utf8')
  if(!stamp.test(html))throw Error('Missing studio release meta')
  for(const f of files)hash.update(f+'\0').update(f==='index.html'?html.replace(stamp,'<meta name="studio-release" content="0000000000000000">'):f==='creator/index.html'?candidate:fs.readFileSync(path.join(root,f))).update('\0')
  const version=hash.digest('hex').slice(0,16),next=JSON.stringify({release:version})+'\n',index=html.replace(stamp,'<meta name="studio-release" content="'+version+'">')
  console.log('ExpectedBuild',version,next.length,index.length)
}
mark(html)
