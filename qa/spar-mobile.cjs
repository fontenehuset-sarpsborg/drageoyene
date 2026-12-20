// Compare the sparring adapter against the unmodified 3v3 resolver and board.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const http=require('node:http')
const {chromium,webkit}=require('playwright')
const root=path.resolve(__dirname,'../docs')
const base='/drageoyene/docs/'
const mime={html:'text/html',css:'text/css',mjs:'text/javascript',js:'text/javascript',webp:'image/webp',png:'image/png'}
const output=process.env.QA_DIR||'qa-results'

async function runSpar(browser){
 const {start,preview}=await import('../docs/lab/combat/duel.mjs')
 const {book}=await import('../docs/lab/bloodline/book.mjs')
 await fs.mkdir(output,{recursive:true})
 const seen=new Set(),errors=[]
 const server=http.createServer(async(req,res)=>{
   try{
     const url=new URL(req.url,'http://localhost')
     const file=url.pathname.slice(base.length)+(url.pathname.endsWith('/')?'index.html':'')
     const ext=file.split('.').pop()
     if(!url.pathname.startsWith(base)||!Object.hasOwn(mime,ext)||
        !/^(?:lab\/(?:cove\/|formation\/|combat\/|bloodline\/|spar\/)?)?[\w.-]+$/.test(file))throw Error()
     const bytes=await fs.readFile(path.join(root,file))
     seen.add(file)
     res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(bytes)
   }catch{res.writeHead(404).end()}
 })
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 const lab='http://127.0.0.1:'+server.address().port+base+'lab/'
 const context=await browser.newContext({hasTouch:true,isMobile:true,reducedMotion:'reduce',viewport:{width:390,height:844}})
 const page=await context.newPage()
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
 page.setDefaultTimeout(25000)
 const tap=selector=>page.locator(selector).tap()
 const state=(key,value)=>page.waitForFunction(([key,value])=>document.body.dataset[key]===value,[key,String(value)])
 const shot=async name=>{
   if(name!=='failure'){
     // WebKit can commit a pending layout change one render after the first
     // WebGL frame. Verify each team's island has actually been painted.
     await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>
       requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))))
     assert.ok(await page.evaluate(()=>{
       const floor=document.getElementById('floor'),c=floor.getContext('2d')
       const {width:w,height:h}=floor
       return [0,h/2].every(y=>{
         const a=c.getImageData(0,y,w,Math.floor(h/2)).data
         let coverage=0
         for(let i=3;i<a.length;i+=64)if(a[i]>200)coverage++
         return coverage>w*h*.0005
       })
     }),'Missing islands')
   }
   await page.screenshot({path:path.join(output,'spar-'+name+'.png'),scale:'css'})
 }
 const data=()=>page.evaluate(()=>({...document.body.dataset}))
 const text=selector=>page.locator(selector).textContent()
 const ready=async turn=>{await state('turn',turn);await state('phase','ready')}
 const visit=async path=>{await page.goto(lab+path);await state('ready',true);await ready(0)}
 const checkFrame=async expected=>{
   assert.equal(await page.locator('#field button:visible').count(),6)
   for(const [side,units] of [['friend',expected.players],['rival',expected.enemies]]){
     for(const [i,u] of units.entries()){
       const label=await page.locator('[data-'+side+'="'+i+'"]').getAttribute('aria-label')
       assert.ok(label.includes(u.hp+' / '+u.max+' HP'),label)
     }
   }
 }
 try{
   // Capture the baseline on the real lab. The old route must not download
   // any of the new rigs or artwork.
   await visit('formation/')
   assert.match(await text('#hero .name'),/Embertail/)
   const baseline=await text('#forecast')
   const originalMode=(await data()).mode
   assert.ok(![...seen].some(f=>/^lab\/(bloodline|spar)\//.test(f)))
   await visit('spar/?species=nightveil')
   const {mode,mark,tier}=await data()
   assert.equal(tier,String(book.nightveil.tier))
   assert.equal(mode,originalMode)
   if(browser.browserType().name()==='chromium')assert.equal(mode,'live')
   assert.equal(await page.evaluate(()=>!!navigator.serviceWorker?.controller),false)
   assert.equal(await text('#forecast'),baseline)
   assert.match(await text('#hero .name'),/Nightveil/)
   assert.match(await text('#alert'),/Preview/)
   assert.match(await page.locator('[data-friend="0"]').getAttribute('aria-label'),/Nightveil/)
   assert.ok(seen.has('lab/bloodline/nightveil.webp'))
   await checkFrame(start())
   await shot(mode)
   // A drag must still target the correct opponent and commit the exact
   // same damage, heal, and counter as an ordinary Embertail action.
   const move=await page.locator('[data-move="attack"]').boundingBox()
   const rival=await page.locator('[data-rival="2"]').boundingBox()
   await page.mouse.move(move.x+move.width/2,move.y+move.height/2)
   await page.mouse.down()
   await page.mouse.move(rival.x+rival.width/2,rival.y+rival.height/2,{steps:5})
   assert.match(await text('#tip'),/Reedwing/)
   await page.mouse.up()
   await ready(1)
   await checkFrame(preview(start(),{type:'attack',target:2}).after)
   await tap('#pause')
   assert.match(await text('#inside'),/Cosmetic preview/)
   assert.match(await text('#inside'),/Embertail/)
   const back=page.locator('a[href^="../bloodline/"]')
   assert.equal(await back.getAttribute('href'),'../bloodline/?species=nightveil')
   await tap('#guide')
   const sample=page.locator('.sample').first()
   const image=()=>sample.evaluate(el=>getComputedStyle(el).backgroundImage)
   assert.match(await image(),/nightveil\.webp/)
   await tap('#previous')
   assert.match(await image(),/formation\/crew-idle/)
   await tap('#backMenu')
   await tap('#setup')
   assert.match(await text('[data-id="ember"]'),/Nightveil/)
   const portrait=page.locator('[data-id="ember"] .portrait')
   assert.match(await portrait.evaluate(el=>getComputedStyle(el).backgroundImage),/bloodline\/faces/)
   await tap('[data-stage="1"]')
   await tap('#start')
   await ready(0)
   await tap('[data-rival="1"]')
   assert.match(await text('#foe .name'),/Embertail/)
   assert.match(await text('#hero .name'),/Nightveil/)
   assert.match(await page.locator('[data-rival="1"]').getAttribute('aria-label'),/Embertail/)
   await page.setViewportSize({width:320,height:568})
   await shot('opponent')
   await tap('#commit')
   await ready(1)
   await checkFrame(preview(start(1),{type:'attack',target:1}).after)
   await page.setViewportSize({width:430,height:932})
   await visit('spar/?species=eclipse&tier=0&mark=invalid')
   assert.equal((await data()).tier,String(book.eclipse.tier))
   assert.ok((await text('#hero .name')).includes(book.eclipse.name))
   assert.equal(await text('#forecast'),baseline)
   assert.equal((await data()).mode,mode)
   await shot('legendary')
   // Last cell of the expanded portrait strip. A stale 36-page adapter
   // would substitute Nightveil or show the wrong crop here.
   await visit('spar/?species=solstice')
   assert.equal((await data()).species,'solstice')
   assert.equal(await text('#forecast'),baseline)
   assert.match(await text('#hero .name'),/Solstice/)
   await checkFrame(start())
   await tap('#pause')
   await tap('#setup')
   const crop=await portrait.evaluate(el=>{
     const style=getComputedStyle(el)
     return [parseFloat(style.backgroundPositionX),parseFloat(style.backgroundSize)]
   })
   assert.deepEqual(crop,[100,5000])
   await page.setViewportSize({width:320,height:568})
   await context.addInitScript(()=>{
     const get=HTMLCanvasElement.prototype.getContext
     HTMLCanvasElement.prototype.getContext=function(name,...args){
       return /webgl/i.test(name)?null:get.call(this,name,...args)
     }
   })
   // Reject unknown ids and legacy appearance overrides even on fallback.
   await visit('spar/?species=__proto__&tier='+(tier==='0'?4:0)+'&mark=unknown')
   const fallback=await data()
   assert.equal(fallback.mode,'sprites')
   assert.equal(fallback.species,'nightveil')
   assert.equal(fallback.mark,mark)
   assert.equal(fallback.tier,tier)
   await shot('fallback')
   await page.setViewportSize({width:844,height:390})
   await visit('spar/?species=voltclaw')
   assert.equal((await data()).mode,'sprites')
   assert.match(await text('#hero .name'),/Voltclaw/)
   assert.ok(seen.has('lab/bloodline/voltclaw.webp'))
   await shot('wide')
   await tap('#commit')
   await ready(1)
   await checkFrame(preview(start(),{type:'attack'}).after)
   assert.deepEqual(errors,[])
   console.log('PASS sparring · '+mode+' · drag and tap · same damage · unmodified rival · fixed appearances · no-WebGL fallback')
 }catch(err){
   console.error(await data().catch(()=>null),errors)
   await shot('failure').catch(()=>{})
   throw err
 }finally{
   await context.close()
   server.close();server.closeAllConnections()
 }
}
async function main(){
 const browser=process.env.QA_BROWSER==='webkit'?
   await webkit.launch({executablePath:process.env.WEBKIT_PATH||webkit.executablePath()}):
   await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{await runSpar(browser)}finally{await browser.close()}
}
module.exports={runSpar}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
