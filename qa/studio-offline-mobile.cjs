// A real service worker on an isolated local origin. The second release lives
// only in memory and deliberately fails once before the same files arrive.
const {createServer}=require('node:http')
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {createHash}=require('node:crypto')
const {chromium}=require('playwright')
const {publication}=require('../studio/development-center/release.cjs')
const base=path.resolve(__dirname,'..'),route='/docs/development-center/'
const types={'.html':'text/html','.css':'text/css','.js':'application/javascript','.mjs':'application/javascript','.json':'application/json','.png':'image/png','.webp':'image/webp','.webmanifest':'application/manifest+json'}
const stamp=publication(),first=JSON.parse(stamp.marker)
const candidate={release:'b0b0b0b0b0b0b0b0',assets:{...first.assets}}
const nextIndex=stamp.index.replace(first.release,candidate.release)
candidate.assets['index.html']=createHash('sha256').update(nextIndex).digest('hex')
let disconnected=false,rollout=false,broken=false,damaged=0
const files=new Map()
for(const file of Object.keys(first.assets))if(file!=='index.html')files.set(new URL(file,'https://localhost'+route).pathname,fs.readFileSync(path.resolve(base,'.'+route,file)))
const server=createServer((req,res)=>{
  if(disconnected){req.socket.destroy();return}
  let name=new URL(req.url,'http://localhost').pathname
  if(name===route)name+='index.html'
  if(!name.startsWith('/docs/')&&!['/production/NOW.md','/production/data/assets.json','/production/data/architectures.json'].includes(name))return res.writeHead(404).end()
  let body=files.get(name)
  if(name===route+'index.html')body=rollout?nextIndex:stamp.index
  if(name===route+'release.json')body=JSON.stringify(rollout?candidate:first)
  if(name===route+'private.json')body='{"private":true}'
  if(name===route+'app.mjs'&&broken){body='// not deployed yet';damaged++}
  if(!body){try{body=fs.readFileSync(path.resolve(base,'.'+name))}catch{return res.writeHead(404).end()}}
  res.writeHead(200,{'Content-Type':types[path.extname(name)]||'application/octet-stream','Cache-Control':'no-store'})
  res.end(body)
})
;(async()=>{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
 const origin='http://127.0.0.1:'+server.address().port,url=origin+route
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{
   const ctx=await browser.newContext({viewport:{width:390,height:844}})
   await ctx.route('https://**/*',r=>r.abort())
   const p=await ctx.newPage()
   p.setDefaultTimeout(13000)
   p.on('pageerror',e=>console.error('Page:',e.message))
   p.on('console',m=>{if(m.type()==='warning'&&m.text().includes('freshness'))console.log(m.text())})
   const prefix='dragon-isles-studio-shell-v1:'+route+':'
   const ready=async version=>{
     for(let i=0;i<120;i++){
       const actual=await p.evaluate(async prefix=>{
         const r=await (await caches.open(prefix+'active')).match(new URL('release.json',location.href))
         return r&&r.text()
       },prefix)
       if(actual===version)return
       await new Promise(ok=>setTimeout(ok,100))
     }
     throw Error('Shell not committed '+version)
   }
   const startup=async(width,version)=>{
     await p.setViewportSize({width,height:width===320?568:844})
     await p.goto(url+'#pipeline',{waitUntil:'domcontentloaded'})
     await p.locator('main h1').first().waitFor()
     assert.equal(await p.locator('main h1').count(),1)
     assert.equal(await p.evaluate(()=>document.querySelector('meta[name=studio-release]').content),version)
     assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),true)
     assert.doesNotMatch(await p.locator('main h1').innerText(),/Fikk ikke|lengre tid/)
   }
   await startup(390,first.release)
   await ready(first.release)
   await p.evaluate(async()=>{await fetch('private.json');await fetch('data.json?q=preview')})
   const cached=await p.evaluate(async prefix=>{
     const c=await caches.open(prefix)
     return (await c.keys()).map(x=>x.url).sort()
   },prefix+first.release)
   assert.deepEqual(cached,Object.keys(first.assets).map(name=>new URL(name,url).href).sort())
   const refresh=()=>p.evaluate(async()=>{const r=await fetch('release.json');return r.ok?(await r.json()).release:null})
   rollout=broken=true
   assert.equal(await refresh(),null)
   assert.ok(damaged>0)
   await ready(first.release)
   await p.goto('about:blank')
   disconnected=true
   await startup(320,first.release)
   console.log('PASS 320 · first shell retained after mixed release')
   disconnected=broken=false
   assert.equal(await refresh(),candidate.release)
   await ready(candidate.release)
   await p.goto('about:blank')
   disconnected=true
   await startup(390,candidate.release)
   const cover=await p.evaluate(async()=>{const r=await fetch('production/families/wyvern.webp?v=2');return r.ok&&(await r.blob()).size})
   assert.ok(cover>1000)
   assert.equal(await p.evaluate(prefix=>caches.has(prefix),prefix+first.release),false)
   await fs.promises.mkdir(path.join(base,'qa-results'),{recursive:true})
   await p.screenshot({path:path.join(base,'qa-results/studio-offline-390.png')})
   console.log('PASS 390 · latest complete public shell offline, no extra files')
   await p.click('nav a[href="#vurdering"]')
   await p.locator('.rig-hub h1').filter({hasText:'Vurdering'}).waitFor()
   await p.getByText(/Lokal oversikt/).first().waitFor()
   await p.evaluate(()=>{location.hash='pipeline/mech?plan=all'})
   await p.locator('.pl-grid').waitFor()
   assert.equal(await p.locator('.pl-card').count(),20)
   console.log('PASS offline review and plan')
 }finally{
   await browser.close()
 }
})().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>{server.closeAllConnections();server.close()})
