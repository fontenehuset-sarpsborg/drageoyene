// Real Studio navigation and queue, with a private repository in memory.
const assert=require('node:assert/strict')
const {mkdir,readFile}=require('node:fs/promises')
const {join}=require('node:path')
const {chromium}=require('playwright')
const {server,hub,root,quiet}=require('./portal-stage.cjs')

async function run(){
  const revision='a'.repeat(64),jobs=[],git=hub()
  for(const design of ['classic','swift','moth'])for(const age of ['baby','young','adult']){
    const id=design+'-'+age,images={}
    for(const view of ['hero','front','side']){
      const fixture=process.env.QUEUE_FIXTURE
      const file=fixture?join(fixture,id,'1','out',view+'.png'):join(root,'docs/lab/ember/crew-idle.webp')
      images[view]='data:image/'+(fixture?'png':'webp')+';base64,'+await readFile(file,'base64')
    }
    jobs.push({id,design,age,images,version:1,status:'review',attempts:1,priority:10})
  }
  git.seedFile('workshop/queue.json',Buffer.from(JSON.stringify({jobs,revision,paused:false,readonly:false})))
  await mkdir('qa-results',{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
  try{
    await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
    const url='http://127.0.0.1:'+server.address().port+'/docs/development-center/'
    const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block',locale:'nb-NO'})
    await ctx.route('**/*',r=>r.request().url().startsWith(new URL(url).origin+'/')?r.continue():r.abort())
    await ctx.route('https://api.github.com/repos/test/refs**',git.serve)
    await quiet(ctx)
    await ctx.addInitScript(()=>sessionStorage.setItem('dragon-isles-reference-shelf',JSON.stringify({repo:'test/refs',key:'fake'})))
    const p=await ctx.newPage(),errors=[]
    p.on('pageerror',e=>errors.push(e.message))
    p.setDefaultTimeout(10000)
    const tiles=p.locator('.di-queue .dq-tile')
    const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow')
    await p.goto(url+'#vurdering')
    await p.locator('a[href="#produksjonsko"]').first().click()
    await tiles.first().waitFor()
    assert.equal(await p.locator('h1:visible').count(),1)
    assert.equal(await tiles.count(),9)
    await tiles.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())))
    await fits()
    await p.screenshot({path:'qa-results/production-queue-mobile.png'})
    await tiles.first().click()
    const dialog=p.getByRole('dialog'),comment='Rundere ytterkant'
    await dialog.locator('textarea').fill(comment)
    await dialog.getByRole('button',{name:'Send tilbake'}).click()
    const pending=tiles.first().getByText(/Venter på neste synk/)
    await pending.waitFor()
    const replies=[...git.files()].filter(([path])=>path.startsWith('workshop/actions/'))
    assert.equal(replies.length,1)
    assert.deepEqual(JSON.parse(git.blobs.get(replies[0][1])),{revision,action:'revise',id:'classic-baby',version:1,comment})
    await p.setViewportSize({width:320,height:568})
    await p.goto(url+'#mer')
    await p.locator('a[href="#produksjonsko"]').first().click()
    await pending.waitFor()
    await p.reload()
    await pending.waitFor()
    await fits()
    await tiles.first().click()
    await dialog.waitFor()
    assert.equal(await dialog.locator('textarea').count(),0)
    assert.deepEqual(errors,[])
    console.log('Production queue mobile passed at 390 and 320 px')
  }finally{await browser.close();server.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
