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

async function test(page,dir){
  const errors=[]
  const {BALANCE}=await import('../docs/game.mjs')
  const origin='http://127.0.0.1:'+server.address().port
  page.on('pageerror',error=>errors.push(error.message))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.url())})
  page.setDefaultTimeout(15000)
  await page.context().route('https://**/*',route=>route.abort())
  const action=key=>page.locator('[data-action="'+key+'"]').first()
  const tap=key=>action(key).tap()
  const turn=n=>page.locator('.battle-head').filter({hasText:'Turn '+n+' '}).waitFor()
  const hp=async key=>Number(await action(key).getAttribute('data-hp'))
  const field=()=>page.locator('.formation .combatant').evaluateAll(rows=>rows.map(r=>r.dataset.hp))
  const strip=page.locator('.guardianStrip')
  const state=()=>strip.evaluate(el=>[el.dataset.phase,el.dataset.remaining,el.dataset.breaks,el.getAttribute('aria-label')])
  async function capture(name,width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    const issues=await page.evaluate(()=>{
      const failures=[]
      const rect=el=>el.getBoundingClientRect()
      const bar=document.querySelector('.guardianStrip')
      const formation=document.querySelector('.formation')
      const controls=[...document.querySelectorAll('.combatant,.actions button,[data-action="pause"]')]
      for(const el of [bar,...controls]){
        const r=rect(el),label=el.dataset.action||el.className
        if(r.left< -1||r.top< -1||r.right>innerWidth+1||r.bottom>innerHeight+1||!r.height||!r.width)failures.push(label+' offscreen')
        if(el===bar)continue
        if(!el.disabled&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))failures.push(label+' blocked')
        if(el.closest('.actions')&&Math.min(r.height,r.width)<40)failures.push(label+' small button')
      }
      if(bar.scrollWidth>bar.clientWidth+1||bar.scrollHeight>bar.clientHeight+1)failures.push('guardian notice overflows')
      if(!bar.innerText.trim())failures.push('guardian notice empty')
      const portraits=[...formation.querySelectorAll('.combatant canvas[data-dragon]')].map(rect)
      if(portraits.length!==6)failures.push('missing dragon')
      for(const r of portraits){
        if(Math.min(r.width,r.height)<40)failures.push('small portrait')
        if(Math.min(r.bottom,rect(bar).bottom)-Math.max(r.top,rect(bar).top)>1)failures.push('notice obscures portrait')
      }
      if(document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1)failures.push('page scroll')
      return failures
    })
    const tag=width+'x'+height+'-'+name
    await page.screenshot({path:path.join(dir,'guardian-'+tag+'.png')})
    if(issues.length)errors.push(tag+' '+issues.join(', '))
  }

  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  // Seed an existing campaign only. The live app computes each phase and counter.
  await page.evaluate(level=>{
    const key='vindfarerne-save-1',s=JSON.parse(localStorage.getItem(key))
    s.levels.ember=s.levels.brook=s.levels.fern=level
    // Mossback survives an uninterrupted Nightfall, so its full damage is measurable.
    s.team=['fern','brook','ember']
    s.clears=Object.fromEntries(Array.from({length:11},(_,i)=>[i,{medals:3,score:100+i}]))
    localStorage.setItem(key,JSON.stringify(s))
  },BALANCE.maxLevel)
  await page.context().setOffline(true)
  await page.reload()
  await tap('view:map')

  const trigger=async()=>{
    const max=await hp('target:2')
    let turns=0
    await tap('target:2')
    while(await hp('target:2')>max*BALANCE.encounters.threshold&&turns<5){
      await tap('move:attack')
      await turn(++turns)
    }
    assert.ok(await hp('target:2')>0,'Guardian must survive the phase change')
    return turns
  }
  await page.evaluate(()=>{
    window.castNames=[]
    new MutationObserver(records=>{
      for(const record of records)for(const node of record.addedNodes)
        if(node.matches?.('.surgeTitle'))window.castNames.push(node.textContent)
    }).observe(document.body,{childList:true,subtree:true})
  })
  for(const [region,reply] of ['move:guard','move:skill','switch:1'].entries()){
    const stage=region*4+3
    await tap('region:'+region)
    await tap('node:'+stage)
    await tap('start:'+stage)
    await turn(0)
    await strip.waitFor()
    const initial=await field()
    const first=await state()
    assert.equal(first[0],'1')
    const turns=await trigger()
    const warning=await state()
    assert.equal(warning[0],'2')
    assert.equal(warning[1],region===1?'2':'1')
    const before=await field()
    await capture('warning-'+stage,568,320)
    await capture('warning-'+stage,320,568)
    await tap('pause')
    await tap('resume')
    await turn(turns)
    assert.deepEqual(await state(),warning,'Pause must preserve the warning')
    assert.deepEqual(await field(),before,'Pause must preserve the formation')
    const lead=await hp('switch:0')
    const target=await hp('target:2')
    const partner=await hp('switch:1')
    const predicted=reply==='move:skill'?Number((await action(reply).innerText()).match(/(\d+)\s*DMG/)?.[1]):0
    await tap(reply)
    await turn(turns+1)
    const broken=await state()
    assert.equal(broken[2],'1')
    assert.equal(broken[1],'3')
    assert.ok(await hp('switch:0')>=lead,'Successful break prevents the counter')
    assert.equal(await hp('switch:1'),partner)
    if(reply==='move:skill'){
      assert.ok(predicted>0,'Missing skill forecast')
      assert.equal(target-await hp('target:2'),predicted,'Skill forecast must match damage')
    }
    if(reply==='switch:1')assert.equal(await page.locator('#player').getAttribute('data-action'),reply)
    await capture('interrupted-'+stage,844,390)
    await tap('pause')
    await tap('retry')
    await turn(0)
    assert.deepEqual(await field(),initial)
    assert.deepEqual(await state(),first,'Retry must reset guardian phase, warning and break count')
    // Retargeting a reserve must not prevent the charged attack from landing.
    let replay=await trigger()
    if(region===1){
      await tap('move:guard')
      await turn(++replay)
    }
    assert.equal((await state())[1],'1')
    assert.equal(await page.evaluate(()=>window.castNames.length),region)
    await tap('target:0')
    const hpBefore=await hp('switch:0')
    const forecast=Number((await page.locator('.battle-log').innerText()).match(/Take (\d+)/)?.[1])
    assert.ok(forecast>0,'Missing special damage preview')
    await page.emulateMedia({reducedMotion:'no-preference'})
    await tap('move:attack')
    await turn(replay+1)
    assert.equal(hpBefore-await hp('switch:0'),forecast,'Guardian must replace the usual counter')
    assert.equal((await state())[1],'3')
    assert.equal((await state())[2],'0')
    const spec=BALANCE.encounters.guardians[BALANCE.stages[stage].trait]
    assert.equal(await page.evaluate(()=>window.castNames.at(-1)),spec.name)
    if(spec.restore)assert.equal(await hp('target:2'),target+spec.restore)
    await capture('landed-'+stage,390,844)
    await page.emulateMedia({reducedMotion:'reduce'})
    await tap('pause')
    await tap('view:map')
  }
  assert.deepEqual(errors,[])
  console.log('PASS Three offline guardian phase changes, distinct interrupts, preview, pause, restart and touch layouts')
}
async function main(){
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page,dir)}catch(e){
      await page.screenshot({path:dir+'/guardian-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
