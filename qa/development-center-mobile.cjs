// Browser check of the Development Center. Writes screens to qa-results.
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {readFile,mkdir}=require('node:fs/promises')
const path=require('node:path')
const playwright=require('playwright')
const root=path.resolve(__dirname,'..'),out=path.join(root,'qa-results')
const types={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png'}
const server=createServer(async(q,r)=>{
  const file=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'))
  try{if(!file.startsWith(root+path.sep))throw 0;const body=await readFile(file);r.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});r.end(body)}catch{r.writeHead(404);r.end()}
})
;(async()=>{
  await mkdir(out,{recursive:true})
  await new Promise(done=>server.listen(0,'127.0.0.1',done))
  const origin='http://127.0.0.1:'+server.address().port,url=origin+'/docs/development-center/'
  const browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined})
  try{
    for(const [width,height] of [[320,568],[568,320],[390,844],[1280,800]]){
      const context=await browser.newContext({viewport:{width,height},hasTouch:width<900,reducedMotion:'reduce'})
      const page=await context.newPage(),errors=[]
      page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>m.type()==='error'&&errors.push(m.text()))
      page.on('request',r=>r.url().startsWith(origin)||errors.push('external '+r.url()))
      page.on('response',r=>r.status()<400||errors.push(r.status()+' '+r.url()))
      await page.goto(url);await page.waitForSelector('.formmap')
      await page.evaluate(()=>localStorage.setItem('vindfarerne-save-1','untouched'))
      for(const name of ['oversikt','drager','veikart','agenter','verktoy','ko']){
        await page.click('nav a[href="#'+name+'"]');await page.waitForSelector('main[data-page="'+name+'"]')
        assert.equal(await page.locator('nav a[aria-current=page]').count(),1)
        assert.equal(await page.locator('main h1').count(),1,name)
        const bad=await page.evaluate(()=>{
          const found=[],wide=document.documentElement
          if(wide.scrollWidth>wide.clientWidth)found.push('page overflows '+wide.scrollWidth)
          for(const e of document.querySelectorAll('button,select,input,summary,nav a,header a,.links a')){
            const b=e.getBoundingClientRect()
            if(b.width&&(b.height<43.5||b.right>innerWidth+1||b.left<0))found.push(e.textContent.slice(0,30)+' '+Math.round(b.width)+'x'+Math.round(b.height))
          }
          return found
        })
        assert.deepEqual(bad,[],name+' at '+width+'x'+height)
        await page.screenshot({path:path.join(out,'devcenter-'+width+'x'+height+'-'+name+'.png'),fullPage:name!=='drager'})
      }
      // Pause and cancel must change this rehearsal and survive a reload.
      const job=page.locator('[data-job="1"]')
      await page.click('button.gold');assert.equal(await job.getAttribute('data-state'),'running')
      await job.locator('[data-action=pause]').click();assert.equal(await job.getAttribute('data-state'),'paused')
      await page.reload();assert.equal(await job.getAttribute('data-state'),'paused')
      await job.locator('[data-action=resume]').focus();await page.keyboard.press('Enter');assert.equal(await job.getAttribute('data-state'),'queued')
      await job.locator('[data-action=cancel]').click();assert.equal(await job.getAttribute('data-state'),'cancelled')
      assert.equal(await page.evaluate(()=>localStorage.getItem('vindfarerne-save-1')),'untouched')
      // Filters, deep links and the two family pages.
      await page.goto(url+'#drager?kropp=wyvern');await page.waitForSelector('.dragon')
      assert.equal(await page.locator('.dragon').count(),1);assert.match(await page.locator('.dragon').innerText(),/Galehook/)
      await page.click('.filters button');await page.waitForFunction(()=>document.querySelectorAll('.dragon').length===50)
      await page.selectOption('#alder','baby');assert.equal(await page.locator('.dragon').count(),46)
      await page.fill('#sok','zzz');assert.equal(await page.locator('.dragon').count(),0);assert.match(await page.locator('.count').innerText(),/Ingen drager/)
      await page.goBack();assert.deepEqual(errors,[])
      await context.close();console.log('PASS',width+'x'+height)
    }
    const page=await browser.newPage()
    await page.goto(origin+'/docs/lab/bloodline/?species=hook&age=young');await page.waitForFunction(()=>/Galehook/.test(document.body.innerText))
    console.log('PASS Dragon Book link')
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
