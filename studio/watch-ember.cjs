// A local iteration loop. Every clean input change is checked before the
// preview is rebuilt. Coalesce further edits while a previous pass is running.
const {watch}=require('node:fs')
const {spawn}=require('node:child_process')
const path=require('node:path')
const root=path.resolve(__dirname,'..')
const tests=[['--test','qa/ember-rig.test.mjs']]
const commands=[...tests,
  ['studio/build-ember.cjs'],['studio/export-ember.cjs'],['studio/bake-hero.cjs'],
  ['studio/version-ember.cjs'],['--test','qa/ember-export.test.mjs','qa/ember-cache.test.mjs'],
  ['qa/ember-mobile.cjs'],['qa/ember-battle.cjs']]
let dirty=true,busy=false,debounce
function run(args){
 return new Promise((resolve,reject)=>{
   const p=spawn(process.execPath,args,{cwd:root,stdio:'inherit'})
   p.on('error',reject)
   p.on('close',code=>code===0?resolve():reject(Error(args.join(' ')+' exited '+code)))
 })
}
async function check(){
 if(busy)return
 busy=true
 try{
   while(dirty){
     dirty=false
     try {
       for(const args of commands){if(dirty)break;await run(args)}
       if(!dirty)process.exitCode=0
       if(!dirty)console.log(new Date().toISOString(),'Embertail checks passed')
     }catch(error){console.error(error.message);process.exitCode=1}
   }
 }finally{busy=false}
}
if(!process.argv.includes('--once')){
 watch(path.join(root,'src/lab/emberlab'),(_,file)=>{
   if(!file?.endsWith('.ts'))return
   clearTimeout(debounce)
   debounce=setTimeout(()=>{dirty=true;check()},350)
 })
}
check()
