// Exercise the checked-in PWA from an isolated origin without a real account.
const assert = require('node:assert/strict')
const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const {chromium} = require('playwright')
const docs = path.resolve(__dirname, '../docs')
const dir = process.env.QA_DIR||'qa-results'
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

async function test(page) {
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:') && r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(20000)
  const tap = command=>page.locator('[data-action="'+command+'"]').first().tap()
  const town = command=>page.locator('[data-town="'+command+'"]').first().tap()
  const plot = i=>page.locator('.placed [data-index="'+i+'"]').tap()
  const save = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vindfarerne-save-1')))
  const screenshot = name=>page.screenshot({path:path.join(dir,name+'.png'),timeout:12000})
  const noOverflow = async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1))
  await page.goto('http://127.0.0.1:'+server.address().port+'/')
  await page.locator('[data-action="start:0"]').waitFor()
  await noOverflow()
  await screenshot('landscape')
  const {coins,food}=await save()
  await tap('pantry')
  await tap('openFarms')
  await town('buy:19')
  assert.equal((await save()).coins,coins)
  await town('confirm')
  const farm=(await save()).sites.findIndex(p=>p?.t===19)
  assert.ok(farm>=0)
  await plot(farm)
  await town('plant:'+farm+':0')
  const crop=(await save()).sites[farm].crop
  assert.equal(crop.food,8)
  assert.equal((await save()).coins,coins-25)
  await town('shop:0')
  await town('buy:1')
  await town('confirm')
  const den=(await save()).homes.ember
  assert.ok(den>=0)
  await plot(den)
  await town('care:ember')
  assert.equal(await page.locator('.feedPortrait canvas').getAttribute('data-age'),'0')
  await tap('meal:ember')
  assert.equal((await save()).food,food-4)
  await tap('finishMeal:ember')
  assert.equal((await save()).levels.ember,2)
  assert.equal(await page.locator('.feedPortrait canvas').getAttribute('data-age'),'0','Level two is still a hatchling')
  assert.equal(await page.locator('[data-action="skipEvolution"]').count(),0,'No evolution before level five')
  await tap('close')
  console.log('PASS Island placement, farm purchase and feeding')

  await tap('breed')
  await tap('parent:fern')
  await tap('parent:ember')
  await tap('mate')
  const start=(await save()).pairedAt
  assert.equal((await save()).egg,'sunroot')
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.context().setOffline(true)
  await page.clock.setFixedTime(new Date(start+1800000))
  await page.setViewportSize({width:390,height:844})
  await page.reload()
  const invalid = await page.evaluate(async()=>{
    const {portraits,portraitImage,poseRect}=await import('./atlas.mjs')
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=64
    const ctx=canvas.getContext('2d',{willReadFrequently:true})
    const missing=[]
    for(const id of Object.keys(portraits))for(const age of [0,1,2]){
      const [x,y,w,h]=poseRect(id,age)
      const image=await portraitImage(id,age)
      ctx.clearRect(0,0,64,64)
      ctx.drawImage(image,x,y,w,h,0,0,64,64)
      const rgba=ctx.getImageData(0,0,64,64).data
      let visible=0
      for(let i=3;i<rgba.length;i+=4)if(rgba[i]>127)visible++
      if(x<0||y<0||x+w>image.width||y+h>image.height||visible<100)missing.push([id,age])
    }
    return missing
  })
  assert.deepEqual(invalid,[],'Missing, empty or clipped portrait rectangles')
  console.log('PASS All portraits decode offline and have visible pixels')
  await tap('pantry')
  await tap('gather')
  assert.equal((await save()).food,food-16+crop.food)
  assert.ok(!(await save()).sites[farm].crop)
  await tap('close')
  await tap('breed')
  await page.getByText(/Hatching · 30:00/).first().waitFor()
  await noOverflow()
  await screenshot('portrait-incubation')
  assert.equal(await page.locator('[data-action="crack:sunroot"]').count(),0)
  await page.clock.setFixedTime(new Date(start+3600000))
  await tap('crack:sunroot')
  await page.locator('.born').waitFor()
  assert.deepEqual((await save()).hatched,['sunroot'])
  await screenshot('hatchling')
  await tap('care:sunroot')
  await tap('close')
  console.log('PASS Offline harvest, automatic egg transfer and hatch')

  await page.setViewportSize({width:844,height:390})
  await tap('start:0')
  await screenshot('arena')
  await tap('move:attack')
  await page.locator('.battle-head').filter({hasText:'Turn 1'}).waitFor()
  await tap('move:guard')
  await page.locator('.battle-log.warning').waitFor()
  await tap('move:skill')
  await page.locator('.battle-head').filter({hasText:'Turn 3'}).waitFor()
  await tap('pause')
  await tap('retry')
  await page.locator('.battle-head').filter({hasText:'Turn 0'}).waitFor()
  await tap('pause')
  await tap('view:map')
  await tap('view:duel')
  await page.locator('[data-action="room:new"]').waitFor()
  assert.equal(await page.locator('#code').getAttribute('maxlength'),'8')
  await screenshot('duel-lobby')
  assert.deepEqual(errors,[])
  console.log('PASS Attack, pause, retry, exit and offline duel lobby')
}

async function main(){
  await fs.mkdir(dir,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
    args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page)}catch(e){
      console.error(await page.locator('body').innerText().catch(()=>''))
      await page.screenshot({path:path.join(dir,'failure.png'),timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
