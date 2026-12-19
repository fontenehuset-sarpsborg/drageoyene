// Exercise the checked-in PWA from an isolated origin without a real account.
const assert = require('node:assert/strict')
const http = require('node:http')
const fs = require('node:fs/promises')
const path = require('node:path')
const {chromium,webkit,devices} = require('playwright')
const onWebKit=process.env.QA_BROWSER==='webkit'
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
  const {BALANCE:B,startPair,startWild,hatch,rename}=await import('../docs/game.mjs')
  const key='vindfarerne-save-1',errors=[]
  const origin='http://127.0.0.1:'+server.address().port
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const save=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
  const action=id=>page.locator('[data-action="'+id+'"]').last()
  const tap=id=>action(id).tap()
  const panel=page.locator('.codexPanel')
  const book=page.locator('.bookHead')
  const open=async()=>{await tap('codex');await panel.waitFor()}
  const close=async()=>{await tap('close');await panel.waitFor({state:'hidden'})}
  const tab=id=>tap('codexTab:'+id)
  const sizes=[[320,568],[390,844],[568,320],[667,375],[844,390]]
  const shot=name=>page.screenshot({path:path.join(dir,'collection-'+name+'.png'),scale:'css'})
  async function resize([width,height]){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    // Mobile WebKit reports the viewport before the rotation frame settles.
    if(onWebKit)await page.waitForTimeout(650)
  }
  async function discovery(name,dragon){
    const scene=page.locator('.discovery')
    assert.match(await scene.innerText(),dragon)
    await shot(name)
    for(const size of [sizes[0],sizes[1],sizes[2]]){
      await resize(size)
      const tag=name+'-'+size.join('x')
      await shot(tag)
      const dialog=page.getByRole('dialog')
      assert.ok(await dialog.evaluate(el=>el.scrollWidth<=el.clientWidth+1),tag+' horizontal overflow')
      const next=dialog.locator(name==='hatch'?'[data-action="close"]':'[data-action="start:1"]')
      assert.ok(await next.evaluate(el=>{
        const r=el.getBoundingClientRect()
        return r.width>=32&&r.height>=32&&el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
      }),tag+' next action is blocked')
    }
    await resize(sizes[4])
  }
  async function layout(name) {
    const {width,height}=page.viewportSize(),tag=name+'-'+width+'x'+height
    // The immediate canvas fallback is 320 × 240. Require actual sprite sheets.
    if(name==='species'||name==='lineage')await page.waitForFunction(()=>{
      const dragons=Array.from(document.querySelectorAll('.codexPanel canvas[data-dragon]'))
      return dragons.length>0&&dragons.every(c=>c.height>=320)
    })
    await shot(tag)
    const issues=await page.evaluate(isBook=>{
      const problems=[]
      const content=document.querySelector(isBook?'.bookHead':'.codexPanel')
      const dialog=document.querySelector('[role="dialog"]')
      if(!content||(isBook?dialog:!dialog))return ['missing or unexpected collection panel']
      if(document.querySelector('#app').inert===isBook)problems.push('incorrect background focus state')
      if(dialog&&!dialog.contains(document.activeElement))problems.push('keyboard focus outside dialog')
      if(document.documentElement.scrollWidth>innerWidth+1)problems.push('page overflow')
      const bounds=dialog?.getBoundingClientRect()||{left:0,top:0,right:innerWidth,bottom:innerHeight}
      if(bounds.left< -1||bounds.top< -1||bounds.right>innerWidth+1||bounds.bottom>innerHeight+1)problems.push('dialog outside viewport')
      for(const el of [dialog,content,content.querySelector('.codexContent')]){
        if(el&&el.scrollWidth>el.clientWidth+1)problems.push(el.className+' overflow')
      }
      for(const el of content.querySelectorAll('button')){
        const r=el.getBoundingClientRect(),id=el.dataset.action
        if(!r.width||!r.height)continue
        if(Math.min(r.width,r.height)<32)problems.push(id+' small touch target')
        if(!el.innerText.trim()&&!el.getAttribute('aria-label')&&!el.querySelector('img[alt]'))problems.push(id+' missing label')
        if(r.left<bounds.left-1||r.right>bounds.right+1)problems.push(id+' outside panel')
        if(el.scrollWidth>el.clientWidth+1)problems.push(id+' text overflow')
        const x=r.x+r.width/2,y=r.y+r.height/2
        // Skip controls below the fold of a vertically scrolling section.
        let clipped=false
        for(let p=el.parentElement;p&&p!==dialog;p=p.parentElement){
          if(!['auto','scroll'].includes(getComputedStyle(p).overflowY))continue
          const box=p.getBoundingClientRect()
          if(y<box.top||y>box.bottom){clipped=true;break}
        }
        if(!clipped&&!el.disabled&&y>bounds.top&&y<bounds.bottom&&!el.contains(document.elementFromPoint(x,y)))problems.push(id+' blocked')
      }
      return problems
    },name==='book')
    if(issues.length)errors.push(tag+' '+issues.join(', '))
  }

  const now=Date.parse('2026-12-28T12:00:00Z')
  await page.clock.setFixedTime(new Date(now))
  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  const initial=await save()
  assert.deepEqual(initial.hatched,[])
  // All following loads must be served by the installed offline shell.
  if(onWebKit){
    server.close()
    server.closeAllConnections()
  }else await page.context().setOffline(true)
  await page.reload()
  await tap('view:dragons')
  assert.match(await book.innerText(),/3 \/ 24 species/)
  assert.ok(await page.evaluate(async()=>{
    const image=new Image()
    image.src='./discovery.webp'
    await image.decode()
    return image.naturalWidth>0
  }),'Discovery art is unavailable offline')
  for(const size of sizes){
    await resize(size)
    await layout('book')
    await open()
    for(const name of ['species','progress','families','variants','tree']){
      await tab(name)
      assert.equal(await action('codexTab:'+name).getAttribute('aria-current'),'page')
      await layout(name)
      if(name==='species'){
        assert.match(await panel.locator('.codexTally').innerText(),/3 \/ 24 · 13%/)
        assert.equal(await panel.locator('.codexTile').count(),B.collection.pageSize)
        assert.equal(await panel.locator('.codexTile.unknown').count(),B.collection.pageSize-3)
        assert.doesNotMatch(await panel.innerText(),/Galespark/)
      }
      if(name==='families')assert.equal(await panel.locator('[data-action^="codexClaim:"]:enabled').count(),0)
    }
    await close()
  }
  await tap('filter:Owned')
  await open()
  await tab('species')
  await tap('codexEntry:kite')
  assert.match(await panel.innerText(),/Clear Reed Beach/)
  assert.ok(await panel.locator('[data-action="view:map"]').isEnabled())
  await layout('campaign-hint')
  await tap('codexBack')
  await tap('codexPage:1')
  await tap('codexEntry:sunroot')
  assert.match(await panel.innerText(),/Embertail \+ Mossback/)
  assert.ok(await panel.locator('[data-action="recipe:sunroot"]').isEnabled())
  await layout('recipe-hint')
  await tap('codexBack')
  await tab('progress')
  await tap('codexFilter:Fire')
  assert.equal(await panel.locator('.codexTile').count(),B.dragons.filter(d=>d.element==='Fire').length)
  await tab('progress')
  await tap('codexFilter:Common')
  assert.equal(await panel.locator('.codexTile').count(),5)
  await close()
  assert.equal(await page.locator('.dragon-card').count(),3,'Keep Dragon Book filter')
  await tap('filter:All')
  assert.deepEqual(await save(),initial,'Browsing must not change progress')

  // Enter both destinations directly from the locked species clues.
  await tap('codexEntry:kite')
  await panel.locator('[data-action="view:map"]').tap()
  await page.locator('main[data-screen="map"]').waitFor()
  await tap('view:dragons')
  await tap('codexEntry:sunroot')
  await panel.locator('[data-action="recipe:sunroot"]').tap()
  await tap('mate')
  const pending=await save()
  assert.equal(pending.egg,'sunroot')
  await tap('close')
  await open()
  await tap('codexPage:1')
  await tap('codexEntry:sunroot')
  assert.match(await panel.innerText(),/In the Nest · Breeding/)
  await tab('families')
  assert.equal(await panel.locator('[data-action="codexClaim:roots"]:enabled').count(),0,'An egg cannot complete a family')
  await close()
  await page.clock.setFixedTime(new Date(now+3600000))
  await tap('view:home')
  await tap('breed')
  await tap('crack:sunroot')
  await page.locator('.born').waitFor()
  await discovery('hatch',/Sunroot/)
  await tap('codexFamily:roots')
  assert.equal(await panel.locator('[aria-current="page"]').getAttribute('data-action'),'codexTab:families')
  await close()
  assert.match(await book.innerText(),/4 \/ 24 species/)
  await open()
  await tab('families')
  assert.ok(await action('codexClaim:roots').isEnabled())
  await close()
  await tap('view:home')
  await tap('start:0')
  const turn=n=>page.locator('.battle-head').filter({hasText:new RegExp('Turn '+n+'\\b')}).waitFor()
  await turn(0)
  await tap('move:guard')
  for(let i=1;i<=5;i++){
    await turn(i)
    await tap('move:attack')
  }
  await page.getByRole('dialog').locator('[data-action="journey"]').waitFor()
  await discovery('campaign',/Galespark/)
  const won=await save()
  assert.equal(won.clears[0].medals,3)
  await tap('codexFamily:first')
  assert.match(await book.innerText(),/5 \/ 24 species/)
  assert.equal(await panel.locator('[aria-current="page"]').getAttribute('data-action'),'codexTab:families')
  await layout('rewards')
  await tap('codexClaim:first')
  assert.match(await page.locator('#toast.show').innerText(),/First Flight/)
  const paid=await save()
  assert.deepEqual(paid.collection.claimed,['first'])
  assert.equal(paid.coins,won.coins+30)
  assert.equal(paid.food,won.food+12)
  await close()
  await page.reload()
  await tap('view:dragons')
  await open()
  await tab('families')
  assert.equal(await panel.locator('[data-action="codexClaim:first"]:enabled').count(),0)
  assert.deepEqual(await save(),paid)
  await tap('codexClaim:roots')
  assert.deepEqual((await save()).collection.claimed.slice().sort(),['first','roots'])
  await close()

  // Restore a pre-Collection save with duplicate wild species, a named child
  // with mutations, a second generation and an active selective egg.
  const old={...initial,coins:9999,food:9999,high:2200,
    clears:Object.fromEntries(B.stages.map((_,i)=>[i,{medals:3,score:2200}])),
    levels:{...initial.levels,ember:5},mastery:{ember:{fang:3,scale:0,wing:1}},
    academy:{ember:{best:[4,2,4],build:{power:2,vitality:1,recovery:0,technique:false,skill:true,ultimate:false}}},
    favorites:['ember']}
  delete old.collection
  delete old.growthVersion
  const hour=3600000
  const wild=(parents,start)=>{
    assert.ok(startWild(old,parents,start,()=>0))
    const child=old.egg
    assert.ok(hatch(old,child,start+hour))
    return child
  }
  const first=wild(['ember','brook'],now-3*hour)
  assert.ok(rename(old,first,'Blue Tide'))
  const second=wild([first,'fern'],now-2*hour)
  assert.ok(rename(old,second,'Winter Tide'))
  wild(['ember','kite'],now-hour)
  wild(['ember','fern'],now)
  assert.ok(startPair(old,'sunroot',now+hour))
  await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,old])
  await page.reload()
  await tap('view:dragons')
  const migrated=await save()
  assert.equal(migrated.growthVersion,3)
  assert.deepEqual(migrated.levels,{...old.levels,ember:15},'Legacy level five keeps its four mastery points')
  for(const field of ['coins','food','high','clears','mastery','academy','egg','pairedAt','hatched','genes','favorites','team'])
    assert.deepEqual(migrated[field],old[field],field+' changed on migration')
  assert.match(await book.innerText(),/9 \/ 24 species · 13 dragons/)
  await open()
  await tab('variants')
  await tap('codexVariants:colors')
  assert.match(await panel.innerText(),/×4/)
  await layout('colors')
  await tap('codexVariants:mutations')
  assert.match(await panel.innerText(),/Prismatic/)
  await layout('mutations')
  await tap('codexTrait:6')
  assert.equal(await panel.locator('.codexTile').count(),4)
  await layout('carriers')
  await tab('tree')
  await tap('lineagePage:1')
  assert.ok(await action('lineagePage:2').isDisabled())
  await tap('lineage:'+first)
  assert.match(await panel.locator('.kinRoot').innerText(),/Blue Tide/)
  assert.match(await panel.locator('.kinGroup.kinPast').innerText(),/Reedwing/)
  assert.match(await panel.locator('.kinGroup.kinNext').innerText(),/Winter Tide/)
  await layout('lineage')
  await resize(sizes[0])
  await layout('lineage')
  await tap('lineage:'+second)
  await tap('genes:'+second)
  assert.equal(await page.locator('#petName').inputValue(),'Winter Tide')
  await tap('lineage:'+second)
  await tap('lineage:'+first)
  assert.match(await panel.locator('.kinRoot').innerText(),/Blue Tide/)
  await close()
  assert.deepEqual(await save(),migrated)
  assert.deepEqual(errors,[])
  console.log('PASS Offline collection, discovery, family rewards, lineage, legacy progress and five mobile layouts')
}
async function main(){
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const browser=onWebKit?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const profile=onWebKit?devices['iPhone 13']:{}
    const page=await browser.newPage({...profile,deviceScaleFactor:1,viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page,dir)}catch(e){
      await page.screenshot({path:dir+'/collection-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    if(server.listening)server.close()
    server.closeAllConnections()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
