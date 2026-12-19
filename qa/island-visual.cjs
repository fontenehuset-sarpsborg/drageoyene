// Exercise the checked-in PWA from an isolated origin without a real account.
const assert = require('node:assert/strict')
const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const {chromium} = require('playwright')
const docs = path.resolve(__dirname, '../docs')
const mime = {html:'text/html',css:'text/css',mjs:'text/javascript',js:'text/javascript',
  webmanifest:'application/manifest+json',webp:'image/webp',png:'image/png'}
const server = http.createServer(async (req,res)=>{
  try {
    const filename = new URL(req.url,'http://localhost').pathname.slice(1) || 'index.html'
    const ext = filename.split('.').pop()
    if (!/^[\w.-]+$/.test(filename) || !Object.hasOwn(mime,ext)) throw Error()
    const bytes = await fs.readFile(path.join(docs,filename))
    res.writeHead(200,{'Content-Type':mime[ext]}).end(bytes)
  } catch { res.writeHead(404).end() }
})

// Exercise a complete save without touching accounts, the live API or remote assets.
async function populatedSave(){
  const {newSave,BALANCE:B}=await import('../docs/game.mjs')
  const {initialize,findSpace,place,unlock,purchaseAction}=await import('../docs/land.mjs')
  const {moveIn,fits}=await import('../docs/care.mjs')
  const s=newSave()
  s.coins=25000
  B.stages.forEach((_,n)=>s.clears[n]={score:500,medals:3})
  s.hatched=B.dragons.filter(d=>d.recipe).map(d=>d.id)
  B.dragons.forEach((d,n)=>s.levels[d.id]=1+n%5)
  initialize(s)
  assert.ok(unlock(s,1)&&unlock(s,2))
  for(const [i,p] of s.sites.entries())if(p&&p.t>=16&&p.t<=18)assert.ok(purchaseAction(s,i,'clear'))
  for(const [t,x,y,l] of [[1,8,10,3],[2,14,10,3],[3,7,16,3],[4,14,16,3],
    [1,5,13,3],[2,17,13,3],[3,9,19,3],[4,13,19,3],[19,29,7,1],[19,32,7,2],[19,27,20,3]]){
    assert.ok(place(s,findSpace(s,t,x,y)))
    for(let n=1;n<l;n++)assert.ok(purchaseAction(s,s.sites.length-1,'upgrade'))
  }
  for(const d of B.dragons)if(s.homes[d.id]===-1){
    const i=s.sites.findIndex((_,j)=>fits(s,d.id,j))
    assert.ok(i>=0&&moveIn(s,d.id,i))
  }
  assert.equal(Object.values(s.homes).filter(i=>i>=0).length,B.dragons.length)
  return s
}
const key='vindfarerne-save-1'
async function exercise(browser,basic){
 const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:844,height:390},
   reducedMotion:basic?'reduce':'no-preference',serviceWorkers:'block'})
 const tag=basic?'basic':'webgl'
 const issues=[]
 page.setDefaultTimeout(22000)
 page.on('pageerror',e=>issues.push(e.message))
 page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:')&&r.status()>=400)issues.push(r.url())})
 await page.context().route('https://**/*',route=>route.abort())
 if(basic)await page.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext
   HTMLCanvasElement.prototype.getContext=function(type,...args){
     return type.includes('webgl')?null:get.call(this,type,...args)
   }
 })
 const snap=name=>page.screenshot({path:(process.env.QA_DIR||'qa-results')+'/island-'+tag+'-'+name+'.png',timeout:20000})
 const settle=async()=>{
   await page.locator(basic?'#havly.basic':'#havly:not(.basic) > canvas').first().waitFor()
   await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
   if(!basic)assert.ok(await page.evaluate(()=>Array.from(document.querySelectorAll('#havly > canvas')).some(c=>!!c.getContext('webgl2'))))
 }
 const town=action=>page.locator('[data-town="'+action+'"]').first().tap()
 const camera=amount=>page.locator('[data-camera="'+amount+'"]').tap()
 const zoom=()=>page.locator('.townLayer').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a)
 const check=async()=>{
   const result=await page.evaluate(()=>{
     const occluded=[]
     for(const b of document.querySelectorAll('.nav button,.islandActions button,.lens button,.buildBar button,.top button,.weather')){
       const r=b.getBoundingClientRect()
       if(r.width&&r.height&&!b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
         occluded.push(b.textContent||b.getAttribute('aria-label'))
     }
     return {width:innerWidth,height:innerHeight,occluded,scroll:document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1}
   })
   if(result.occluded.length||result.scroll)issues.push(result)
 }
 try{
   await page.goto('http://127.0.0.1:'+server.address().port+'/')
   await settle()
   await snap('fresh')
   await check()
   const sky=async mode=>{
     await page.locator('#havly[data-sky="'+mode+'"]').waitFor()
     assert.equal(await page.evaluate(()=>localStorage.getItem('tidehaven-sky')),mode)
   }
   await town('weather')
   await sky('Rain')
   await snap('rain')
   await town('weather')
   await sky('Twilight')
   const save=await populatedSave()
   await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,save])
   await page.reload()
   await settle()
   await sky('Twilight')
   await snap('twilight')
   await town('weather')
   await sky('Sunshine')
   await snap('full')
   const saved=()=>page.evaluate(k=>JSON.parse(localStorage[k]),key)
   assert.deepEqual((await saved()).homes,save.homes)
   for(const direction of [1,1,-1]){
     const before=await zoom()
     await camera(direction===1?'1.3':'.77')
     await page.waitForFunction(({before,direction})=>{
       const after=new DOMMatrix(getComputedStyle(document.querySelector('.townLayer')).transform).a
       return (after-before)*direction>0
     },{before,direction})
     if(direction===-1)await snap('zoom')
   }
   const initial=await zoom()
   const den=save.sites.findIndex(p=>p?.t===1)
   await page.locator('.placed [data-index="'+den+'"]').tap()
   await page.locator('.tierLine .currentTier').filter({hasText:'Lv. 3'}).waitFor()
   await town('look:'+den)
   await page.waitForFunction(scale=>new DOMMatrix(getComputedStyle(document.querySelector('.townLayer')).transform).a>scale,initial)
   await settle()
   await snap('closeup')
   await camera('0')
   await town('edit')
   await page.locator('.cells').waitFor({state:'visible'})
   await check()
   await snap('edit')
   await town('end')
   await page.locator('.cells').waitFor({state:'hidden'})
   for(const [width,height] of [[390,844],[320,568],[568,320]]){
     await page.setViewportSize({width,height})
     await settle()
     await check()
     await snap(width)
   }
   await page.setViewportSize({width:390,height:844})
   await page.reload()
   await settle()
   await sky('Sunshine')
   await snap('portrait-launch')
   await check()
   assert.deepEqual((await saved()).sites,save.sites)
   assert.equal((await saved()).coins,save.coins)
   assert.deepEqual(issues,[],tag+' '+JSON.stringify(issues))
   console.log('PASS',tag,'island, full occupancy, camera, editor, weather persistence and touch controls')
 }finally{await page.close()}
}
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  for(const basic of [true,false])await exercise(browser,basic)
 }finally{await browser.close();server.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
