const {build}=require('esbuild')
const {createHash}=require('node:crypto')
const path=require('node:path')
const fs=require('node:fs')
const root=path.resolve(__dirname,'..'),out=path.join(root,'docs/lab/arena')

async function buildArena(check=false){
 const {ids}=await import('../docs/lab/arena/rules.mjs')
 const {atlas}=await import('../docs/lab/arena/poses.mjs')
 if(atlas.ids.join()!==ids.join())throw Error('Rebake arena sprites')
 const bundle=await build({absWorkingDir:root,entryPoints:['src/lab/arena/app.ts'],format:'esm',bundle:true,target:'es2020',minify:true,write:false})
 // Bundle the parent replay rules without adding lab artwork to the island cache.
 const host=await build({absWorkingDir:root,entryPoints:['src/league/league.mjs'],format:'esm',bundle:true,target:'es2020',minify:true,write:false})
 const hostFile=path.join(root,'docs/league.mjs')
 if(check){
   if(!fs.readFileSync(hostFile).equals(host.outputFiles[0].contents))throw Error('Stale Sky League bundle')
 }else fs.writeFileSync(hostFile,host.outputFiles[0].contents)
 const file=path.join(out,'arena.mjs')
 if(!check)fs.writeFileSync(file,bundle.outputFiles[0].contents)
 const assets=['./','index.html','arena.css','arena.mjs','crew-idle.webp','crew-strike.webp',
   '../combat/sky.webp','../combat/ring.webp','../../icon-192.png','../bloodline/faces.webp',
   ...ids.map(id=>'../bloodline/'+id+'.webp')]
 const hash=createHash('sha256')
 for(const f of assets.slice(1))hash.update(f).update(fs.readFileSync(path.join(out,f)))
 const version=hash.digest('hex').slice(0,16)
 const source=`// Built by studio/build-arena.cjs. Scoped to the arena, also used for embedded league matches.
const prefix='windfarers-arena5-'
const version=prefix+'${version}'
const files=${JSON.stringify(assets.map(f=>f.endsWith('/faces.webp')?f+'?pages=50':f))}
self.addEventListener('install',e=>e.waitUntil(
 caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
})
`
 const worker=path.join(out,'sw.js')
 if(check){
   if(fs.readFileSync(worker,'utf8')!==source)throw Error('Stale arena cache')
   if(!fs.readFileSync(file).equals(bundle.outputFiles[0].contents))throw Error('Stale combat bundle')
 }else fs.writeFileSync(worker,source)
 console.log('Combat 7.0',ids.length,'species',assets.length,'cached resources',version)
}
module.exports={buildArena}
if(require.main===module)buildArena(process.argv.includes('--check')).catch(e=>{console.error(e);process.exitCode=1})
