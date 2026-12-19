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

async function test(page) {
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:') && r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(20000)
  const dir = process.env.QA_DIR||'qa-results'
  const button = command=>page.locator('[data-action="'+command+'"]').last()
  const tap = command=>button(command).tap()
  const save = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vindfarerne-save-1')))
  const dialog = page.locator('.modal')
  const search = page.getByRole('searchbox',{name:'Find dragons'})
  const duet = dialog.locator('.duet')
  const capture = async name=>{
    const animals = dialog.locator('.havenMeadow canvas')
    assert.equal(await animals.count(),2)
    assert.ok(await animals.evaluateAll(list=>list.every(el=>{
      const {left,right,top,bottom,width,height}=el.getBoundingClientRect()
      if(width<55||height<55||left<0||right>innerWidth||top<0||bottom>innerHeight)return false
      const pixels=el.getContext('2d').getImageData(0,0,el.width,el.height).data
      return pixels.some((alpha,i)=>i%4===3&&alpha>127)
    })),name+' missing or cropped dragon')
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name+' page overflow')
    assert.ok(await dialog.evaluateAll(list=>list.every(el=>el.scrollWidth<=el.clientWidth+2)),name+' modal overflow')
    await page.screenshot({path:dir+'/sanctuary-'+name+'.png',timeout:12000})
  }
  const open = async()=>{
    await tap('view:dragons')
    await tap('sanctuary')
    await button('favorite:ember').waitFor()
  }
  await page.goto('http://127.0.0.1:'+server.address().port+'/')
  await open()
  const initial=await save()
  assert.deepEqual(initial.favorites||[],[])
  await capture('landscape')
  await tap('favorite:ember')
  assert.deepEqual((await save()).favorites,['ember'])
  await tap('favorites')
  assert.equal(await button('visit:brook').isVisible(),false)
  await button('visit:ember').waitFor()
  await capture('favorites')
  await tap('allDragons')
  await tap('visit:brook')
  await button('favorite:brook').waitFor()
  await tap('pickFriend')
  assert.equal(await button('visit:brook').isDisabled(),true)
  await search.fill('not a dragon')
  assert.equal(await dialog.locator('.guest').count(),0)
  await search.fill('naTurE')
  assert.equal(await dialog.locator('.guest').count(),1)
  await tap('visit:fern')
  assert.match(await duet.innerText(),/Mossback/)
  await search.fill('')
  await tap('playTogether')
  assert.match(await duet.innerText(),/^Reedwing /)
  await capture('play')
  await tap('playTogether')
  assert.match(await duet.innerText(),/^Mossback /)
  await capture('friend')
  await dialog.locator('.havenMeadow:not(.playing)').waitFor()
  assert.match(await duet.innerText(),/^With Mossback/)
  await tap('genes:brook')
  assert.equal(await page.locator('#petName').inputValue(),'Reedwing')
  await tap('close')
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.context().setOffline(true)
  await page.setViewportSize({width:390,height:844})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.reload()
  assert.ok(await page.evaluate(async()=>{
    const panorama=new Image()
    panorama.src='./sanctuary.webp'
    await panorama.decode()
    return panorama.naturalWidth>0
  }),'Sanctuary panorama unavailable offline')
  await open()
  assert.deepEqual((await save()).favorites,['ember'])
  assert.equal(await button('favorite:ember').getAttribute('aria-pressed'),'true')
  await capture('portrait')
  await tap('favorites')
  await tap('favorite:ember')
  assert.deepEqual((await save()).favorites,[])
  await tap('allDragons')
  await tap('visit:brook')
  await tap('playTogether')
  await capture('portrait-play')
  await dialog.locator('[data-action="inspect:brook"]').tap()
  await dialog.locator('.specimen h2').filter({hasText:'Reedwing'}).waitFor()
  await tap('close')
  const end=await save()
  for(const field of ['team','coins','food','homes','levels','hatched','genes']){
    assert.deepEqual(end[field],initial[field],field+' changed on a visit')
  }
  assert.deepEqual(errors,[])
  console.log('PASS Sanctuary favorites, search, friend play, inspection, genetics, portrait offline reload and account-free play')
}
async function main(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
    args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true})
    try{await test(page)}catch(e){
      console.error(await page.locator('body').innerText().catch(()=>''))
      await page.screenshot({path:(process.env.QA_DIR||'qa-results')+'/sanctuary-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
