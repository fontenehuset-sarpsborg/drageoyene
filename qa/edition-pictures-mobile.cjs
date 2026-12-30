// Local browser only. Two edits to the public sample stand in for catalogue files.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {readFile,mkdir}=require('node:fs/promises')
const {createHash}=require('node:crypto')
const {server,quiet}=require('./portal-stage.cjs')

;(async()=>{
  const original=await readFile('docs/lab/ember/Embertail.glb')
  const newer=Buffer.from(original)
  const offset=newer.indexOf(Buffer.from('generator'))
  assert.ok(offset>0)
  const pos=newer.indexOf('"',newer.indexOf(':',offset))+1
  newer[pos]=88
  const items=[original,newer].map((data,i)=>({
    id:'classic-adult-base',architecture:'classic',stage:'adult',variant:'base',version:87+i,
    changed:'2030-01-0'+(1+i)+'T12:20:00Z',status:'draft',clips:[],
    file:{bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')}
  }))
  await mkdir('qa-results',{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  let p
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  try{
    const base='http://127.0.0.1:'+server.address().port+'/docs/development-center/'
    const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'})
    const errors=[]
    await context.route('https://**',r=>{errors.push('Unexpected '+r.request().url());return r.abort()})
    await quiet(context)
    await context.route('**/production/data/assets.json*',r=>r.fulfill({json:{version:1,assets:items}}))
    await context.route('**/sample.glb',r=>r.fulfill({body:newer}))
    await context.route('**/original.glb',r=>r.fulfill({body:original}))
    p=await context.newPage()
    p.on('pageerror',e=>errors.push(e.message))
    p.setDefaultTimeout(18000)
    const fit=async()=>assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
    const snap=async name=>p.screenshot({path:'qa-results/editions-'+name+'.png'})
    await p.goto(base+'#pipeline')
    const tile=p.locator('.ap-edition[href$="v=88"]')
    await tile.locator('.ap-art-label').scrollIntoViewIfNeeded()
    await fit()
    const hashes=await p.evaluate(async()=>{
      const ws=await (await import('./studio.mjs')).studio()
      const hashes=[]
      for(const url of ['original.glb','sample.glb'])hashes.push(await ws.addFile(await (await fetch(url)).blob()))
      ws.changed()
      return hashes
    })
    assert.deepEqual(hashes,items.map(r=>r.file.sha256))
    await tile.locator('.ap-portrait').evaluate(img=>img.decode())
    const src=await tile.locator('.ap-portrait').getAttribute('src')
    assert.match(src,/^data:image\/webp;base64,/)
    await tile.evaluate(node=>node.scrollIntoView({block:'center'}))
    await snap('library')
    await p.goto(base)
    await p.locator('.feature .ap-portrait').evaluate(img=>img.decode())
    assert.equal(await p.locator('.feature .ap-portrait').getAttribute('src'),src)
    await fit()
    await snap('home')
    await p.goto(base+'#pipeline')
    await tile.click()
    const selected=p.locator('.ap-editions [aria-current=page]')
    await p.locator('.ap-stage[aria-busy=false] canvas').waitFor()
    assert.match(await selected.textContent(),/^v88/)
    await p.getByRole('button',{name:/Sammenlign med forrige.*v87/}).click()
    await p.locator('.ap-note').filter({hasText:'Felles avspiller'}).waitFor()
    await fit()
    await snap('compare')
    const prior=p.locator('.ap-editions a[href$="v=87"]')
    await prior.click()
    await p.locator('.ap-editions [aria-current=page][href$="v=87"]').waitFor()
    assert.ok(p.url().includes('rev='+items[0].file.sha256+'&v=87'))
    await p.setViewportSize({width:320,height:568})
    await fit()
    await p.goto(base+'#pipeline/classic?age=adult&rev='+items[0].file.sha256+'&v=88')
    await p.getByText(/Denne revisjonen finnes ikke/).waitFor()
    assert.equal(await p.locator('.ap-stage canvas').count(),0)
    await p.goto(base+'#pipeline')
    await tile.scrollIntoViewIfNeeded()
    await tile.locator('.ap-portrait').waitFor()
    await fit()
    await p.evaluate(async file=>{
      const ws=await (await import('./studio.mjs')).studio()
      const blob=await (await fetch('./production/families/wyvern.webp')).blob()
      const ref={hash:await ws.addFile(blob),ext:'webp',name:'wyvern.webp',bytes:blob.size}
      await ws.save('ref',{title:'Lokal prøve',file:{hash:file.sha256,bytes:file.bytes,ext:'glb',name:'prøve.glb'}})
      await ws.save('ref',{title:'Lokalt bilde',file:ref})
    },items[1].file)
    await p.goto(base+'#inspirasjon')
    for(const name of ['Lokal prøve','Lokalt bilde']){
      const ref=p.locator('button.tile').filter({hasText:name})
      await ref.scrollIntoViewIfNeeded()
      await ref.locator('img').evaluate(img=>img.decode())
    }
    await fit()
    await snap('inspiration')
    assert.deepEqual(errors,[])
    console.log('PASS local portraits, home, library, versions, previous and mismatched link')
  }catch(e){
    if(p)console.error((await p.locator('main').innerText()).slice(0,430))
    throw e
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
