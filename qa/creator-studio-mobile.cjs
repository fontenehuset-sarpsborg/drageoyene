// The Studio bridge remains usable without a private model package.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const {server}=require('./portal-stage.cjs')

;(async()=>{
  await mkdir('qa-results',{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  try{
    for(const [width,height] of [[320,568],[390,844]]){
      const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true})
      page.setDefaultTimeout(7000)
      const errors=[]
      page.on('pageerror',err=>errors.push(err.message))
      const photo=name=>page.screenshot({path:`qa-results/creator-${name}-${width}.png`})
      const fit=async selector=>{
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width)
        const small=await page.locator(selector).evaluateAll(nodes=>nodes.filter(el=>{
          const r=el.getBoundingClientRect()
          return r.width<44||r.height<44||r.left<0||r.right>innerWidth
        }).map(el=>el.textContent||el.ariaLabel))
        assert.deepEqual(small,[])
      }
      await page.goto(`http://127.0.0.1:${server.address().port}/docs/development-center/creator/?family=wyvern`)
      await page.waitForSelector('.empty .chip')
      await photo('sky')
      await fit('.parts-link,.pill,.age select,.empty .chip')
      assert.match(await page.locator('#app').evaluate(el=>getComputedStyle(el).backgroundImage),/rgb\(228, 244, 255\)/)
      await page.tap('.parts-link')
      await page.getByRole('button',{name:'Planlagt',exact:true}).tap()
      assert.equal(await page.locator('.atlas-pages [aria-pressed=true]').textContent(),'Planlagt')
      await fit('.atlas-pages button,.atlas header button')
      await photo('plan')
      await page.getByRole('button',{name:'Deler',exact:true}).tap()
      assert.ok(await page.locator('.atlas-box strong').count()>1)
      await page.tap('.atlas header button')
      await page.tap('.pill')
      await page.waitForSelector('.cover h2')
      assert.equal(await page.locator('.cover h2').textContent(),'Mine drager')
      await photo('mine')
      await page.tap('.cover [aria-label=Lukk]')
      // The board renders its controls before loading a file, then hides the
      // panel. Expose only that panel to test layout without a model or rig.
      const showPanel=()=>page.locator('.panel').evaluate(el=>{
        el.hidden=false
        document.querySelector('#app').classList.remove('bare')
        document.querySelector('.empty').hidden=true
      })
      await showPanel()
      await page.locator('.rail button').nth(1).tap()
      await showPanel()
      await page.waitForSelector('.tray .row')
      await photo('panel')
      assert.equal(await page.locator('.rail button').nth(1).getAttribute('aria-pressed'),'true')
      await fit('.tray .step:visible,.tray .lock:visible')
      const checkLabels=async()=>assert.ok(await page.locator('.run').evaluateAll(rows=>rows.length>0&&rows.every(row=>
        row.querySelector('.low').getBoundingClientRect().right+4<=row.querySelector('.high').getBoundingClientRect().left)))
      await checkLabels()
      await page.setViewportSize({width:height,height:width})
      await showPanel()
      await checkLabels()
      const clearance=async()=>assert.ok(await page.locator('.pill').evaluate(el=>{
        const r=el.getBoundingClientRect()
        return r.right+6<=document.querySelector('.panel').getBoundingClientRect().left&&
          document.querySelector('.age select').getBoundingClientRect().right+4<=r.left
      }))
      await clearance()
      await photo('landscape')
      await page.addStyleTag({content:'.top .pill{letter-spacing:1.5px}'})
      await clearance()
      assert.deepEqual(errors,[])
      await page.close()
      console.log(`Creator ${width}×${height} OK`)
    }
  }finally{
    await browser.close()
    server.close()
  }
})().catch(error=>{console.error(error);process.exitCode=1})
