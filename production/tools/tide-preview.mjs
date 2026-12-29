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

for (const file of ["apps/dragon-creator-ui/main.mjs","apps/creator-bridge/trial.mjs","apps/dragon-creator-ui/features.mjs","apps/dragon-creator-ui/board.mjs","apps/dragon-creator-model/index.mjs","apps/creator-bridge/entry.mjs","apps/dragon-creator-ui/stage.mjs","apps/serpent-creator/body.mjs","apps/serpent-creator/index.mjs","apps/serpent-creator/index.test.mjs","apps/serpent-creator/gear.mjs","apps/serpent-creator/parts-body.mjs","apps/serpent-creator/parts-verify.mjs","apps/serpent-creator/parts.mjs","apps/serpent-creator/parts-draw.mjs","apps/serpent-creator/parts-head.mjs","apps/serpent-creator/skin.mjs","src/dragons/families.ts","src/assets/check.ts","test/chain.test.ts","docs/DRAGON_PRODUCTION_LESSONS.md","knowledge/lessons.json"]) report(file,fs.readFileSync(file))
