// Run alone, or reuse the installed browser from lab-mobile.cjs.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const http=require('node:http')
const path=require('node:path')
const {chromium,webkit}=require('playwright')
const docs=path.resolve(__dirname,'../docs')
const prefix='/drageoyene/docs/'
const output=process.env.QA_DIR||'qa-results'
const mime={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',
  webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',glb:'model/gltf-binary'}

function layoutIssues(){
  const issues=[],dialog=document.querySelector('dialog[open]')
  if(document.documentElement.scrollWidth>innerWidth+1)issues.push('horizontal overflow')
  for(const el of (dialog||document).querySelectorAll('button,a[href]')){
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
    const name=el.id||el.dataset.pick||el.textContent.trim().slice(0,25)
    if(Math.min(r.width,r.height)<43.9)issues.push(name+' under 44px')
    if(!(el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.textContent.trim()))issues.push(name+' unnamed')
    if(el.hasAttribute('data-dragon')&&el.scrollHeight>el.clientHeight+1)issues.push(name+' overflowing roster row')
    // The portrait rail and roster can be scrolled. Test exposed controls only.
    const x=r.x+r.width/2,y=r.y+r.height/2
    if(y<0||y>=innerHeight||x<0||x>=innerWidth)continue
    if(el.hasAttribute('data-pick')||el.hasAttribute('data-dragon')||el.hasAttribute('data-entry'))continue
    if(!el.disabled&&!el.contains(document.elementFromPoint(x,y)))issues.push(name+' obscured')
  }
  return issues
}

async function runBloodline(browser){
  const {ids:pages,book}=await import('../docs/lab/bloodline/book.mjs')
  const {newNest,guide,hatch}=await import('../docs/lab/bloodline/nest.mjs')
  const engine=browser.browserType().name()
  await fs.mkdir(output,{recursive:true})
  let offline=false
  const server=http.createServer(async(req,res)=>{
    if(offline)return res.writeHead(503).end()
    try{
      const url=new URL(req.url,'http://localhost').pathname
      if(url===prefix+'seed')return res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html>')
      const file=url.slice(prefix.length)+(url.endsWith('/')?'index.html':'')
      const ext=file.split('.').pop()
      if(!url.startsWith(prefix)||!/^[\w./-]+$/.test(file)||file.includes('..')||!Object.hasOwn(mime,ext))throw Error()
      const bytes=await fs.readFile(path.join(docs,file))
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(bytes)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const base='http://127.0.0.1:'+server.address().port+prefix
  const url=base+'lab/bloodline/'
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
  const errors=[]
  async function open(){
    const p=await ctx.newPage()
    p.setDefaultTimeout(12000)
    p.on('pageerror',e=>errors.push(e.message))
    p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
    return p
  }
  let page=await open()
  const tap=selector=>page.locator(selector).tap()
  const state=values=>page.waitForFunction(values=>Object.entries(values).every(([k,v])=>
    document.body.dataset[k]===String(v)),values)
  const nest=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('windfarers-bloodline-v2')))
  const shot=name=>page.screenshot({path:path.join(output,'bloodline-'+engine+'-'+name+'.png'),scale:'css'})
  async function check(name){
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
    for(const issue of await page.evaluate(layoutIssues))errors.push(name+' '+issue)
    return shot(name)
  }
  // A selected label alone cannot distinguish a missing model from a correct
  // one. Sample only the central region of the composited stage in CSS pixels.
  async function pigment(image){
    return page.locator('#stage').evaluate(async(el,data)=>{
      const img=new Image()
      img.src='data:image/png;base64,'+data
      await img.decode()
      const r=el.getBoundingClientRect(),size=Math.min(r.width,r.height)*.74
      const c=document.createElement('canvas')
      c.width=c.height=80
      const pen=c.getContext('2d')
      pen.drawImage(img,r.left+(r.width-size)/2,r.top+(r.height-size)/2,size,size,0,0,80,80)
      const pixels=pen.getImageData(0,0,80,80).data
      let dark=0,yellow=0,warm=0
      for(let i=0;i<pixels.length;i+=4){
        const r=pixels[i],g=pixels[i+1],b=pixels[i+2]
        if(r>g+35&&r>100)warm++
        if(b>r&&b<165&&r<100&&g<110)dark++
        if(r>175&&g>110&&b<110&&r>1.6*b)yellow++
      }
      return {dark,yellow,warm}
    },image.toString('base64'))
  }
  // Exercise the same growth controls in live WebGL and the cached atlas.
  // Previewing a species must never unlock it or advance the breeding clock.
  async function growthPreview(tag){
    const old=await nest()
    for(const [id,family] of [['hook','wyvern'],['ribbon','serpent']]){
      await tap('#openBook')
      await page.fill('#search',family)
      await tap('[data-entry="'+id+'"]')
      await state({species:id,family,age:'Adult'})
      for(const [age,label] of ['Baby','Young','Adult'].entries()){
        await tap('[data-age-pick="'+age+'"]')
        await state({age:label})
        await page.waitForSelector('#stage[data-shown="'+id+'-'+age+'"]')
        const params=new URL(page.url()).searchParams
        assert.equal(params.get('age'),age===2?null:label.toLowerCase())
        assert.equal(await page.innerText('#ages [aria-pressed=true]'),label)
        const photo=await check(tag+'-'+id+'-'+label)
        const {warm}=await pigment(photo)
        assert.ok(warm>180,id+' missing colour in '+tag+' '+label+' '+warm)
      }
    }
    assert.deepEqual(await nest(),old)
  }
  async function resize(width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
  }
  try{
    const campaign='vindfarerne-save-1'
    await page.goto(base+'seed')
    await page.evaluate(key=>localStorage.setItem(key,'{"coins":7261}'),campaign)
    await page.goto(url)
    await state({view:'gallery',species:'nightveil',tier:0,count:5})
    await page.waitForFunction(()=>['live','atlas'].includes(document.body.dataset.renderer))
    const renderer=await page.getAttribute('body','data-renderer')
    if(engine==='chromium')assert.equal(renderer,'live')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/bloodline/sw.js'))
    const black=await pigment(await check('common'))
    if(renderer==='live'){
      const stage=page.locator('#stage')
      const yaw=Number(await stage.getAttribute('data-yaw'))
      const r=await stage.boundingBox()
      await page.mouse.move(r.x+r.width*.5,r.y+r.height*.5)
      await page.mouse.down()
      await page.mouse.move(r.x+r.width*.67,r.y+r.height*.5,{steps:3})
      await page.mouse.up()
      await page.waitForFunction(yaw=>Math.abs(+document.querySelector('#stage').dataset.yaw-yaw)>5,yaw)
    }
    assert.equal(await page.locator('[data-tier-pick],[data-mark-pick]').count(),0)
    await tap('#openBook')
    await page.waitForSelector('#bookDialog[open]')
    const entries=page.locator('#bookDialog button[data-entry]:visible')
    const ids=await entries.evaluateAll(items=>items.map(el=>el.dataset.entry))
    assert.equal(ids.length,50)
    assert.equal(new Set(ids).size,50)
    assert.deepEqual(ids,pages)
    await check('bestiary')
    const filter=page.locator('#rarity')
    const legends=await filter.locator('option').evaluateAll(options=>
      options.find(o=>/legendary/i.test(o.textContent))?.value)
    assert.ok(legends,'Legendary filter missing')
    await filter.selectOption(legends)
    assert.deepEqual(await entries.evaluateAll(items=>items.map(el=>el.dataset.entry)),
      pages.filter(id=>book[id].tier===4))
    await page.fill('#search','starflare')
    await page.waitForSelector('#bookDialog [data-entry="star"]')
    assert.equal(await entries.count(),1)
    await tap('#bookDialog [data-entry="star"]')
    await state({view:'gallery',species:'star',tier:4})
    await check('legendary')
    await tap('#profile')
    await page.waitForSelector('#detail[open]')
    assert.equal(await page.innerText('#bioName'),'Starflare')
    await check('details')
    await tap('#detail [data-close]')
    await tap('[data-pick="voltclaw"]')
    await state({species:'voltclaw',tier:0})
    const gold=await pigment(await check('voltclaw'))
    assert.ok(black.dark>150&&gold.yellow>black.yellow+120,JSON.stringify({black,gold}))
    // Some mobile font stacks have a wider bold face. Use the actual 320 px viewport.
    const wide=await page.addStyleTag({content:'body{font-family:"DejaVu Sans",system-ui,sans-serif}'})
    for(const [width,height] of [[320,568],[568,320],[844,390],[1024,768]]){
      await resize(width,height)
      await check(width+'x'+height)
    }
    await wide.evaluate(el=>el.remove())
    await resize(390,844)
    await tap('#nest')
    await state({view:'nest'})
    await check('nest')
    await tap('#parentB')
    await page.waitForSelector('#choose[open]')
    assert.ok(await page.locator('#choose [data-dragon="1"]').isDisabled())
    await tap('#choose [data-dragon="2"]')
    await page.waitForSelector('#choose',{state:'hidden'})
    assert.equal(await page.innerText('#outcome h2'),'Cinderwing')
    await tap('#guide')
    const pathToWraith=['ashdrift','cinderwing','duskfire','nightveil','wraith']
    for(const [i,species] of pathToWraith.entries()){
      const preview=await page.innerText('#outcome h2')
      await tap('#hatch')
      await page.waitForSelector('#result[open]')
      assert.equal(await page.innerText('#bornName'),preview)
      const {roster}=await nest(),child=roster.at(-1)
      assert.ok(!('tier' in child)&&!('mark' in child))
      assert.equal(roster.length,i+6)
      assert.equal(child.species,species)
      assert.equal(new Set(child.parents).size,2)
      if(species==='wraith'){
        assert.deepEqual(child.parents.map(id=>roster[id-1].species).sort(),['ashdrift','nightveil'])
        await check('wraith')
        await tap('#inspect')
        await state({view:'gallery',species,tier:3,count:10})
      }else await tap('#keep')
    }
    await resize(320,568)
    await growthPreview('growth')
    await resize(390,844)
    const saved=await nest()
    // A fresh tab without WebGL or access to the server must use the cached
    // gallery and reopen the same nest under a deep link.
    await page.close()
    offline=true
    await ctx.addInitScript(()=>{
      const original=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return /webgl/i.test(type)?null:original.call(this,type,...args)
      }
    })
    page=await open()
    await page.goto(url+'?species=star&tier=0')
    await state({renderer:'atlas',view:'gallery',species:'star',tier:4,count:saved.roster.length})
    await check('offline')
    await resize(568,320)
    await growthPreview('cached')
    await resize(390,844)
    await tap('#nest')
    await state({view:'nest'})
    assert.deepEqual(await nest(),saved)
    await resize(320,568)
    await tap('#history')
    await page.waitForSelector('#choose[open]')
    assert.equal(await page.locator('#roster [data-dragon]').count(),saved.roster.length)
    await check('history')
    await tap('#choose [data-close]')
    await tap('#guide')
    await tap('#hatch')
    await page.waitForSelector('#result[open]')
    assert.equal((await nest()).roster.at(-1).species,'sunburst')
    // Continue an old full collection in the offline viewer. The node test
    // separately checks the exact historical v2 record against restore().
    let old=newNest()
    for(const id of pages.slice(0,36)){
      for(let step=guide(old,id);step;step=guide(old,id))old=hatch(old,...step.parents)
    }
    assert.equal(old.roster.length,37)
    await page.evaluate(value=>localStorage.setItem('windfarers-bloodline-v2',JSON.stringify(value)),old)
    await page.goto(url+'?species=solstice')
    await state({view:'gallery',renderer:'atlas',species:'solstice',tier:4,count:37})
    assert.equal(await page.innerText('#pageCount'),'50 / 50')
    const images=await page.evaluate(async()=>{
      const strip=new Image()
      strip.src='faces.webp'
      await strip.decode()
      const face=document.querySelector('[data-pick="solstice"] .face')
      const style=getComputedStyle(face)
      return [strip.naturalWidth,strip.naturalHeight,parseFloat(style.backgroundPositionX),parseFloat(style.backgroundSize)]
    })
    assert.deepEqual(images,[7200,144,100,5000])
    await check('solstice-offline')
    await tap('#target')
    await state({view:'nest'})
    assert.match(await page.innerText('#goal'),/Solstice.*14 left/)
    for(let i=0;i<14;i++){
      await tap('#hatch')
      await page.waitForSelector('#result[open]')
      const child=(await nest()).roster.at(-1)
      assert.equal(await page.innerText('#bornName'),book[child.species].name)
      await tap('#keep')
    }
    const complete=await nest()
    assert.deepEqual(complete.roster.slice(0,37),old.roster)
    assert.equal(complete.roster.at(-1).species,'solstice')
    assert.equal(new Set(complete.roster.map(d=>d.species)).size,50)
    assert.match(await page.innerText('#discovered'),/50 \/ 50/)
    assert.ok(await page.locator('#guide').isHidden())
    await page.reload()
    await state({view:'gallery',renderer:'atlas',species:'solstice',count:51})
    assert.deepEqual(await nest(),complete)
    assert.equal(await page.evaluate(k=>localStorage.getItem(k),campaign),'{"coins":7261}')
    assert.deepEqual(errors,[])
    console.log('PASS Bloodline Lab',renderer,'gallery, 50 species, five sizes, Wraith, old nest to Solstice offline and isolated save')
  }catch(e){
    console.error(errors,await page.evaluate(()=>({...document.body.dataset})).catch(()=>null))
    await shot('failure').catch(()=>{})
    throw e
  }finally{
    await ctx.close()
    server.close();server.closeAllConnections()
  }
}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'?
    await webkit.launch({executablePath:process.env.WEBKIT_PATH||webkit.executablePath()}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runBloodline(browser)}finally{await browser.close()}
}
module.exports={runBloodline}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
