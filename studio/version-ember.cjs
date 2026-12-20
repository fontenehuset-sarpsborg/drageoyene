// Fingerprint the two independent offline caches after successful bakes.
// Never evict an existing battle cache just because the gallery changed.
const {createHash}=require('node:crypto')
const fs=require('node:fs')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const names=['idle','walk','flight','strike']
const shared=['model','head','body','wings','tail']
const source=list=>list.map(n=>'src/lab/emberlab/'+n+'.ts')
const bytes=file=>fs.readFileSync(path.join(root,file))
const hash=files=>{
 const h=createHash('sha256')
 for(const file of files)h.update(file+'\0').update(bytes(file))
 return h.digest('hex').slice(0,16)
}
function version(check=false){
 const groups=[
  ['ember','const version=prefix',[
    ...source([...shared,'studio','viewer','export']),
    'docs/lab/motion.mjs','studio/build-ember.cjs','studio/export-ember.cjs',
    ...['index.html','viewer.css','viewer.mjs','concept.webp','Embertail.glb',...names.map(m=>'turn-'+m+'.webp')].map(f=>'docs/lab/ember/'+f)
  ]],
  ['formation','const cacheName=',[
    ...source([...shared,'lineup']),'studio/bake-hero.cjs',
    ...['battle.mjs','breath.mjs',...names.map(m=>'crew-'+m+'.webp')].map(f=>'docs/lab/ember/'+f),
    'docs/lab/formation/index.html','docs/lab/formation/board.mjs','docs/lab/combat/stage.mjs','docs/lab/combat/battle.mjs'
  ]]
 ]
 for(const [lab,decl,files] of groups){
   const sw='docs/lab/'+lab+'/sw.js'
   const text=bytes(sw).toString()
   const before=text.split('\n').find(s=>s.startsWith(decl))
   if(!before)throw Error('Missing version declaration in '+sw)
   const key=lab==='ember'?"const version=prefix+'":"const cacheName='windfarers-formation-"
   const after=key+hash(files)+"'"
   if(before===after)continue
   if(check)throw Error(lab+' artwork or scripts changed. Run npm run ember:build and commit the refreshed files.')
   fs.writeFileSync(path.join(root,sw),text.replace(before,after))
 }
}
if(require.main===module)version(process.argv.includes('--check'))
module.exports={version}
