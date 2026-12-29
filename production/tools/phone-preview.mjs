// Temporary draft preview for the public, model-free Creator page.
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import fs from 'node:fs'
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
