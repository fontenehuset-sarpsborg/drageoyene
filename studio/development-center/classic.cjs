// Reuse the private Playground entry points. Only the empty documents,
// reviewed program and calibration are public. The GLB stays in the user's workspace.
const fs=require('node:fs')
const root='production/apps/playground/'
const screens={motion:['index','main'],battle:['duel','duel'],parts:['creator','creator'],growth:['growth','growth']}
const entries=Object.fromEntries(Object.entries(screens).map(([id,[,script]])=>['classic-'+id,root+script+'.ts']))

function shells(out){
  const {base}=require('../../production/apps/playground/recipe.ts')
  const {assets}=require('../../production/data/assets.json')
  const model=assets.find(m=>m.id+'@'+m.version===base&&m.status!=='retired')
  const eyes=model&&require('../../production/data/eyelids.json')[model.file.sha256]
  if(!model||!eyes)throw Error('Missing Classic calibration')
  const meta={key:base,sha:model.file.sha256,eyes}
  const files=[[out+'/classic-model.mjs','export const model='+JSON.stringify(meta)+'\n']]
  for(const [id,[file]] of Object.entries(screens)){
    const template=fs.readFileSync(root+file+'.html','utf8')
    const slot='<script type="module">/*SCRIPT*/</script>'
    if(!template.includes(slot)||template.split('<script').length!==2)throw Error('Unexpected Classic template')
    const doc=template.replace('<head>',`<head>
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; img-src 'self' data: blob:; connect-src blob: data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">`)
      .replace(slot,'<script type="module" src="../production/preview.mjs"></script>')
    files.push([out+'/classic-'+id+'.html',doc])
  }
  return files
}
module.exports={entries,shells}
