// The office in a browser: the example, a popup, and real reports read from a
// private folder that lives in memory.
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const path=require('node:path')
const {createHash}=require('node:crypto')
// Mocked API tests bypass service workers; the real scoped worker is tested in dev-studio-live-mobile.
const playwright=require('playwright')
const {root,server,quiet,hub}=require('./portal-stage.cjs')
const out=path.join(root,'qa-results'),now=new Date().toISOString(),day=now.slice(0,10).replaceAll('-','')
const files=new Map([['kontoret','claude','Lage kontoret','code'],['se-over','gpt','Se over kontoret <img src=x>','review']].map(([id,who,task,station])=>{
  const body=Buffer.from(JSON.stringify({id,who,task,station,step:'Holder på',state:'working',started:now,updated:now,log:[]}))
  return [createHash('sha1').update(body).digest('hex'),{name:day+'-'+id+'.json',body}]
}))
const headers={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}
;(async()=>{
  await mkdir(out,{recursive:true})
  await new Promise(done=>server.listen(0,'127.0.0.1',done))
  const url='http://127.0.0.1:'+server.address().port+'/docs/development-center/'
  const browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.QA_BROWSER?[]:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  try{
    for(const [width,height] of [[320,568],[390,844],[1280,800]]){
      const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height},hasTouch:width<900}),page=await context.newPage(),errors=[],writes=[],git=hub();await quiet(context)
      // A pre-existing private repository, with an empty workspace and agent reports.
      const reports=new Map([...files].map(([sha,f])=>['agents/'+f.name,sha]))
      git.head='initial';git.commits.set(git.head,{tree:'initial-tree'});git.trees.set('initial-tree',new Map(reports))
      // Without a graphics card the drawing takes every moment there is, and a picture may never get its turn. Ten frames a second leaves room.
      if(!process.env.QA_BROWSER)await context.addInitScript(()=>{
        const draw=requestAnimationFrame.bind(window),stop=cancelAnimationFrame.bind(window),on=new Map();let n=0
        window.requestAnimationFrame=f=>{const id=++n;on.set(id,{wait:setTimeout(()=>on.set(id,{draw:draw(t=>{on.delete(id);f(t)})}),100)});return id}
        window.cancelAnimationFrame=id=>{const v=on.get(id);on.delete(id);if(v?.draw)stop(v.draw);else clearTimeout(v?.wait)}
      })
      await context.route(/^https:\/\/api\.github\.com\/repos\/test\/refs(?:\/.*)?$/,r=>{
        const q=r.request(),p=q.url().split('/repos/test/refs')[1]
        if(q.method()==='OPTIONS')return r.fulfill({status:204,headers})
        if(q.method()!=='GET')writes.push({method:q.method(),path:p,body:q.postData()||''})
        if(p==='/contents/agents')return r.fulfill({status:200,headers,contentType:'application/json',body:JSON.stringify([...files].map(([sha,f])=>({type:'file',name:f.name,sha})))})
        const blob=p.startsWith('/git/blobs/')&&files.get(p.slice(11))
        return blob?r.fulfill({status:200,headers,body:blob.body}):git.serve(r)
      })
      page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>m.type()==='error'&&errors.push(m.text()))
      await page.goto(url+'#kontor')
      await page.getByRole('button',{name:'Vis et eksempel'}).click()
      await page.locator('.pin').nth(5).waitFor()
      // Every dragon can be reached, by name in the room or in the list below.
      await page.locator('.agentlist button',{has:page.getByText('Byggeren',{exact:true})}).click()
      await page.locator('dialog[open] .bubble').waitFor()
      await page.screenshot({path:path.join(out,'office-popup-'+width+'.png')})
      await page.getByRole('button',{name:'Lukk'}).click()
      await page.waitForTimeout(3500)
      await page.screenshot({path:path.join(out,'office-'+width+'.png')})
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth),'page overflows at '+width)
      // Zoom with the buttons and the wheel, move by dragging, and back again.
      const held=()=>page.locator('.office').evaluate(e=>e.classList.contains('held'))
      const spot=()=>page.locator('.officelayer').evaluate(e=>[...e.children].map(c=>c.hidden?'':c.style.transform).join())
      const moved=before=>page.waitForFunction(before=>[...document.querySelector('.officelayer').children].map(c=>c.hidden?'':c.style.transform).join()!==before,before,{timeout:15000})
      const whole=await spot()
      await page.getByRole('button',{name:'Zoom inn'}).click();await moved(whole)
      assert.ok(await held());assert.notEqual(await spot(),whole)
      await page.getByRole('button',{name:'Se hele rommet'}).click();assert.ok(!await held())
      const box=await page.locator('.office').boundingBox(),mid=[box.x+box.width/2,box.y+box.height/2]
      await page.mouse.move(...mid);await page.mouse.wheel(0,-600);await page.waitForTimeout(500);assert.ok(await held())
      const before=await spot()
      await page.mouse.down();await page.mouse.move(mid[0]+40,mid[1]+20,{steps:5});await page.mouse.up();await moved(before)
      assert.notEqual(await spot(),before);assert.equal(await page.locator('dialog[open]').count(),0)
      await page.getByRole('button',{name:'Se hele rommet'}).click()
      await page.getByRole('button',{name:'Stor visning'}).click();await page.waitForTimeout(800)
      await page.screenshot({path:path.join(out,'office-big-'+width+'.png')})
      await page.getByRole('button',{name:'Lukk stor visning'}).click()
      // From a popup the camera can go to that dragon.
      await page.locator('.agentlist button',{has:page.getByText('Byggeren',{exact:true})}).click()
      await page.getByRole('button',{name:'Se nærmere'}).click();await page.waitForTimeout(2500)
      assert.ok(await held());assert.equal(await page.locator('dialog[open]').count(),0)
      await page.screenshot({path:path.join(out,'office-close-'+width+'.png')})
      // Connected: what two agents wrote shows up; foreground workspace sync may
      // update its own summaries but must never write back to the agent reports.
      await page.evaluate(()=>sessionStorage.setItem('dragon-isles-reference-shelf',JSON.stringify({repo:'test/refs',key:'test'})))
      await page.reload()
      await page.locator('.pin').nth(1).waitFor()
      assert.equal(await page.locator('.pin').count(),2)
      assert.equal(await page.locator('main img').count(),0,'text stays text')
      await page.locator('.pin.gpt').dispatchEvent('click')
      assert.match(await page.locator('dialog[open]').innerText(),/Se over kontoret <img src=x>/)
      await page.getByRole('button',{name:'Lukk'}).click()
      // Leaving and coming back builds the room again without errors.
      await page.evaluate(()=>{location.hash='mer'});await page.waitForSelector('main[data-page="mer"]')
      await page.evaluate(()=>{location.hash='kontor'});await page.locator('.pin').nth(1).waitFor()
      await page.waitForFunction(async()=>{const s=await import('./studio.mjs');return s.auto.state==='done'})
      assert.ok(writes.every(w=>!w.path.includes('/agents')&&!/"path"\s*:\s*"agents\//.test(w.body)),'office must never write reports')
      assert.deepEqual(new Map([...git.files()].filter(([p])=>p.startsWith('agents/'))),reports);assert.deepEqual(errors,[])
      console.log('office ok at '+width+'x'+height)
      await context.close()
    }
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
