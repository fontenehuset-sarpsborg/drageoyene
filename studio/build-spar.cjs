// An isolated adapter around the existing 3 vs 3 arena. All substitutions
// apply to in-memory modules only. Fail the build on source contract drift.
const path=require('node:path')
const fs=require('node:fs/promises')
const {build}=require('esbuild')
const root=path.resolve(__dirname,'..')
const dir=path.join(root,'docs/lab')
const study=path.join(root,'src/lab/bloodline/battle.ts')
function edit(code,replacements){
 for(const [find,replace,count=1] of replacements){
   if(typeof find==='string'&&code.split(find).length-1!==count||
      typeof find!=='string'&&!find.test(code))throw Error('Missing sparring adapter hook '+find)
   code=typeof find==='string'?code.replaceAll(find,()=>replace):code.replace(find,()=>replace)
 }
 return code
}
const adapter={
 'combat/battle.mjs':[
   // The display name and portrait reflect the selected skin, even when
   // Embertail is in reserve. Never change the resolver's units or stats.
   [/const ember=formation[\s\S]*?\nlet board/,'study.apply()\nconst ember=false\nlet board'],
   ['const d=u=>dragon(u.id),',`const show=(id,rival=false)=>id==='ember'&&!rival?{...dragon(id),name:study.look.name,color:study.look.main}:dragon(id)
const rival=u=>u.rival||b?.enemies.includes(u)
const d=u=>show(u.id,rival(u)),`],
   ['const crop=ember&&i===0?', 'const crop=i===0&&!rival(u)?study.portrait:ember&&i===0?'],
   ['const u={...unit,hp:visibleHP.get(unit)}','const u={...unit,rival:!!i,hp:visibleHP.get(unit)}'],
   ['commit:confirmMove,dragon,sigil,ids','commit:confirmMove,dragon:show,sigil,ids'],
   ['portrait({id})+dragon(id).name','portrait({id})+show(id).name'],
   ['dragon(t.recipient).name','show(t.recipient).name'],
   [`ember?'Embertail preview':formation?'Combat Lab 4.1':'Combat Lab 4.0'`,"'Sparring · '+study.look.name"],
   [`(ember?'<a href="../ember/">Back to Embertail</a>':'')`,'study.note+study.back'],
   [`'<a href="../cove/">Graphics Lab</a>',false`,'study.back,false'],
   [`'<p>'+desc(pick.type)`,`study.note+'<p>'+desc(pick.type)`],
   // Registration here would share the old worker's prefetch list. This
   // page loads on demand and leaves all other labs' offline scopes intact.
   [/ if\('serviceWorker' in navigator\)\{[\s\S]*?\n \}\n\}/,'}']
 ],
 'formation/board.mjs':[
   ['slots.push({...point,id:api.ids.indexOf(u.id),dir})',
    "slots.push({...point,id:!side&&u.id==='ember'?study.previewSlot:api.ids.indexOf(u.id),dir})"],
   ['api.dragon(u.id)','api.dragon(u.id,side)'],
   ['[next].id).name','[next].id,side).name'],
   ["'Drag a move to a rival'","'Preview · Drag to attack'"],
   ["'Flame tail'","'Fire moves'"],
   ["'4.0 models'","'4.1 models'"],
   ["$(key).setAttribute('aria-pressed',String(yes))",`$(key).setAttribute('aria-pressed',String(yes))
     if(key==='previous')document.querySelector('.roster b').textContent=yes?'Embertail':study.look.name`]
 ],
 'combat/stage.mjs':[
   [/ const heroJaw=ember[^\n]*/,''],
   [/       const bundle=ember[^\n]*\n       gl=\(await bundle\).actors\(gpu\)/,'       gl=actors(gpu)'],
   ["const pending=[load('ring','../combat/ring.webp')]","const pending=[load('ring','../combat/ring.webp'),load('study',study.picture)]"],
   [/   pending.push\(load\(key,[^\n]*\n   if\(ember\)pending.push\(load\([^\n]*/,"   pending.push(load(key,'../formation/'+name))"],
   [/   const hero=ember&&id===0[\s\S]*?\(hero\?heroJaw:anchors\[id\]\)\[frame\]/,`   if(id===study.previewSlot)return study.drawStudy(base,images.study,o)
   base.drawImage(images[pose],frame*224,id*192,224,192,-width/2,-center-height/2,width,height)
   base.restore()
   const [a,b]=anchors[id][frame]`],
   ['element:breeds[source.id][1]','element:source.id===study.previewSlot?study.effect:breeds[source.id][1]']
 ],
 'combat/effects.mjs':[
   ['const c=ctx,t=tones[element]||tones.Fire,unit=size/180',`const c=ctx,t=element==='Lineage'?study.tones:tones[element]||tones.Fire,unit=size/180
  if(element==='Lineage')element=study.look.tip==='volt'?'Storm':'Fire'`]
 ]
}
async function main(){
 const html=edit(await fs.readFile(path.join(dir,'formation/index.html'),'utf8'),[
   ['href="formation.css"','href="../formation/formation.css"'],
   [/<style>[\s\S]*?<\/style>/,`<style>
.roster:not(.previous)>div:first-child .sample{background:var(--study)}
.roster.previous .sample{background-image:url(../formation/crew-idle.webp)}
@media(max-width:460px){#hero .name{font-size:clamp(12px,3.95vw,18px)}}
</style>`],
   ['Combat Lab 4.1 · Sky Formation','Practice Arena'],
   ['src="../combat/battle.mjs"','src="arena.mjs"']
 ])
 const bundle=await build({
   absWorkingDir:root,entryPoints:['docs/lab/combat/battle.mjs'],write:false,format:'esm',
   target:'es2020',bundle:true,minify:true,external:['../../game.mjs','../../identity.mjs','../../traits.mjs'],
   plugins:[{name:'sparring',setup(b){
     b.onResolve({filter:/^study$/},()=>({path:study}))
     b.onResolve({filter:/^spar-actors$/},()=>({path:path.join(root,'src/lab/duel-live.ts')}))
     b.onResolve({filter:/^\.\/brood$/},a=>a.importer===path.join(root,'src/lab/cove-live.ts')?{path:study}:null)
     b.onLoad({filter:/\.mjs$/},async a=>{
       const file=path.relative(dir,a.path).split(path.sep).join('/')
       if(!adapter[file])return
       const imports="import * as study from 'study'\n"+(file==='combat/stage.mjs'?"import {actors} from 'spar-actors'\n":'')
       return {contents:imports+edit(await fs.readFile(a.path,'utf8'),adapter[file]),loader:'js'}
     })
   }}]
 })
 const out=path.join(dir,'spar')
 if(process.argv.includes('--check')){
   if(!(await fs.readFile(path.join(out,'arena.mjs'))).equals(bundle.outputFiles[0].contents)||
     await fs.readFile(path.join(out,'index.html'),'utf8')!==html)throw Error('Stale sparring preview')
   return
 }
 await fs.mkdir(out,{recursive:true})
 await fs.writeFile(path.join(out,'arena.mjs'),bundle.outputFiles[0].contents)
 await fs.writeFile(path.join(out,'index.html'),html)
}
main().catch(e=>{console.error(e);process.exitCode=1})
