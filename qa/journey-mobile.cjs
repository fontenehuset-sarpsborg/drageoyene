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
  const {journey}=await import('../docs/journey.mjs')
  const {findSpace,place,purchaseAction,unlock}=await import('../docs/land.mjs')
  const origin='http://127.0.0.1:'+server.address().port
  const key='vindfarerne-save-1', errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const save=()=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key)
  const action=id=>page.locator('[data-action="'+id+'"]').last()
  const tap=id=>action(id).tap()
  const town=id=>page.locator('[data-town="'+id+'"]').first().tap()
  const panel=page.locator('.journeyPanel')
  const open=async()=>{await tap('journey');await panel.waitFor()}
  const close=async()=>{await tap('close');await panel.waitFor({state:'hidden'})}
  const tab=id=>tap('journalTab:'+id)
  const shots=name=>page.screenshot({path:path.join(dir,'journey-'+name+'.png'),scale:'css'})
  const sizes=[[320,568],[390,844],[568,320],[667,375],[844,390]]
  async function layout(name,[width,height]){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    // Mobile WebKit reports the new viewport before the rotation frame settles.
    if(onWebKit)await page.waitForTimeout(650)
    const tag=name+'-'+width+'x'+height
    await shots(tag)
    const issues=await page.evaluate(island=>{
      const problems=[]
      const content=document.querySelector('.journeyPanel')
      const dialog=content?.closest('[role="dialog"]')
      if(island?dialog:!dialog)return ['unexpected or missing journal']
      if(document.documentElement.scrollWidth>innerWidth+1)problems.push('page overflow')
      const bounds=dialog?.getBoundingClientRect()||{left:0,top:0,right:innerWidth,bottom:innerHeight}
      if(bounds.left< -1||bounds.top< -1||bounds.right>innerWidth+1||bounds.bottom>innerHeight+1)problems.push('offscreen')
      if(dialog&&(dialog.scrollWidth>dialog.clientWidth+1||content.scrollWidth>content.clientWidth+1))problems.push('content overflow')
      const buttons=dialog?content.querySelectorAll('button'):
        document.querySelectorAll('.top button,.nav button,.islandActions button,.lens button,.weather,[data-action="journey"]')
      if(island){
        const key=document.querySelector('.keeperKey')?.getBoundingClientRect()
        if(!key?.width||!key.height)problems.push('missing Journey button')
        else for(const el of document.querySelectorAll('.islandName strong,.islandName small,.weather')){
          if(getComputedStyle(el).visibility==='hidden')continue
          const r=el.getBoundingClientRect()
          if(Math.min(key.right,r.right)-Math.max(key.left,r.left)>1&&Math.min(key.bottom,r.bottom)-Math.max(key.top,r.top)>1)
            problems.push('Journey covers '+el.textContent.trim())
        }
      }
      for(const el of buttons){
        const r=el.getBoundingClientRect(),id=el.dataset.action||el.dataset.town||el.dataset.camera
        if(!r.width||!r.height)continue
        if(Math.min(r.width,r.height)<(island?30:32))problems.push(id+' small touch target')
        if(r.left<bounds.left-1||r.right>bounds.right+1)problems.push(id+' outside panel')
        if(!dialog&&(r.top< -1||r.bottom>innerHeight+1))problems.push(id+' outside viewport')
        if(dialog&&el.scrollWidth>el.clientWidth+1)problems.push(id+' text overflow')
        const x=r.x+r.width/2,y=r.y+r.height/2
        // A quest can be below the fold of an inner scroll region.
        let clipped=false
        for(let p=el.parentElement;p&&p!==dialog;p=p.parentElement){
          if(!['auto','scroll'].includes(getComputedStyle(p).overflowY))continue
          const box=p.getBoundingClientRect()
          if(y<box.top||y>box.bottom){clipped=true;break}
        }
        if(!clipped&&!el.disabled&&y>bounds.top&&y<bounds.bottom&&!el.contains(document.elementFromPoint(x,y)))problems.push(id+' blocked')
      }
      return problems
    },name.startsWith('island'))
    if(issues.length)errors.push(tag+' '+issues.join(', '))
  }

  // Make Stand firm the active weekly goal regardless of the CI run date.
  const monday='2026-12-28',now=Date.parse(monday+'T12:00:00Z')
  await page.clock.setFixedTime(new Date(now))
  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  const initial=await save()
  assert.deepEqual(initial.clears,{})
  assert.equal(journey(initial,now).level,1)
  // Disallow game assets from the network for the rest of the session.
  if(onWebKit){
    server.close()
    server.closeAllConnections()
  }else await page.context().setOffline(true)
  await page.reload()
  await action('start:0').waitFor()
  await page.locator('#havly.settled,#havly.basic').waitFor()
  for(const size of sizes)await layout('island',size)
  await open()
  await panel.locator('img.mira').evaluate(image=>image.decode())
  assert.ok(await action('journalPage:1').isDisabled())
  for(const size of sizes)await layout('story',size)
  for(const id of ['side','weekly','honors']){
    await tab(id)
    assert.equal(await panel.locator('.questRow').count(),3)
    if(id==='weekly')assert.ok(await action('guide:guard').isEnabled())
    else{
      await tap('journalPage:1')
      await tap('journalPage:2')
      assert.equal(await panel.locator('.questRow').count(),3)
      if(id==='honors'){
        await tap('journalPage:3')
        assert.equal(await panel.locator('.questRow').count(),3)
        assert.match(await panel.textContent(),/Eclipse Master/)
        assert.ok(await action('journalPage:4').isDisabled())
      }else assert.ok(await action('journalPage:3').isDisabled())
    }
    for(const size of [sizes[0],sizes[2]])await layout(id,size)
  }
  await close()
  assert.equal(await page.locator('#app').evaluate(el=>el.inert),false)
  assert.equal((await save()).coins,initial.coins)
  assert.equal((await save()).food,initial.food)
  await page.setViewportSize({width:390,height:844})
  await open()
  await tab('story')

  // Follow the guide to the nursery and collect one reward before turning a page.
  await tap('guide:meal')
  await tap('meal:ember')
  const fed=await save()
  assert.equal(fed.meals.ember,1)
  await tap('close')
  await open()
  await tap('collect:meal')
  const meal=await save()
  assert.equal(meal.food,fed.food+8)
  assert.deepEqual(meal.journey.claimed,['meal'])
  assert.equal(journey(meal,now).xp,30)
  await close()
  await page.reload()
  await open()
  assert.equal(await panel.locator('[data-action="collect:meal"]:enabled').count(),0)
  assert.equal((await save()).food,meal.food)

  // Opening the shop is free. Only placing a building counts as owning it.
  await tap('guide:farm')
  await town('buy:19')
  assert.equal((await save()).coins,meal.coins)
  await town('confirm')
  assert.ok((await save()).sites.some(p=>p?.t===19&&!p.stored))
  await open()
  await action('collect:farm').waitFor()
  await tap('guide:beach')
  await page.getByRole('dialog').locator('[data-action="start:0"]').tap()
  const turn=n=>page.locator('.battle-head').filter({hasText:new RegExp('Turn '+n+'\\b')}).waitFor()
  await turn(0)
  await tap('move:guard')
  await turn(1)
  for(let i=0;i<5;i++){
    await tap('move:attack')
    if(i<4)await turn(i+2)
  }
  await page.getByRole('dialog').locator('[data-action="journey"]').waitFor()
  const won=await save()
  assert.equal(won.clears[0].medals,3)
  assert.equal(won.journey.week.key,monday)
  assert.deepEqual(won.journey.week.done,['guard'])
  assert.equal(won.journey.weekXP,10)
  await tap('journey')
  await panel.waitFor()
  await shots('rewards')
  await tap('collect:beach')
  const beach=await save()
  assert.equal(beach.coins,won.coins+20)
  assert.ok(beach.journey.claimed.includes('beach'))
  await tap('collect:farm')
  const chapter=await save()
  assert.deepEqual(chapter.journey.claimed.slice().sort(),['beach','farm','meal'])
  assert.equal(journey(chapter,now).level,2)
  assert.equal(journey(chapter,now).xp,110)
  assert.equal(journey(chapter,now).current,1)
  assert.ok(await action('guide:grow').isVisible(),'Collecting the chapter advances the story')
  await tap('journalPage:0')
  assert.equal(await panel.locator('.questRow.paid').count(),3)
  await tap('journalPage:1')
  assert.ok(await action('guide:grow').isEnabled())
  await tab('weekly')
  assert.equal(await panel.locator('.questRow.paid').count(),1)
  await tab('honors')
  await tap('wear:pilot')
  const equipped=await save()
  assert.equal(equipped.journey.worn,'pilot')
  assert.equal(equipped.coins,chapter.coins)
  assert.deepEqual(equipped.levels,chapter.levels)
  assert.equal(equipped.food,chapter.food)
  await close()
  await page.reload()
  await action('start:1').waitFor()
  assert.deepEqual(await save(),equipped)
  assert.ok(await action('journey').locator('.keeperCrest').isVisible())
  await layout('island-pilot',sizes[0])
  await layout('island-pilot',sizes[2])

  // Restore a pre-Journey account with a campaign record, loadout and active egg.
  const old={
    ...equipped,coins:9999,food:9999,high:2200,
    clears:Object.fromEntries(Array.from({length:12},(_,n)=>[n,{medals:3,score:2200}])),
    levels:{...equipped.levels,ember:5},mastery:{ember:{fang:3,scale:0,wing:1}},
    academy:{ember:{best:[4,2,4],build:{power:2,vitality:1,recovery:0,technique:false,skill:true,ultimate:false}}},
    trials:{0:true},egg:'sunroot',pairedAt:now
  }
  delete old.journey
  delete old.growthVersion
  delete old.meals.ember
  assert.ok(place(old,findSpace(old,20,15,15)))
  assert.ok(place(old,findSpace(old,1,8,11)))
  assert.ok(purchaseAction(old,old.sites.length-1,'upgrade'))
  assert.ok(unlock(old,1))
  await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,old])
  await page.reload()
  await action('masterMap').waitFor()
  const migrated=await save()
  assert.equal(migrated.growthVersion,3)
  assert.deepEqual(migrated.levels,{...old.levels,ember:15},'Legacy level five keeps its four mastery points')
  for(const field of ['coins','food','high','clears','mastery','academy','sites','egg','pairedAt','isles','trials'])
    assert.deepEqual(migrated[field],old[field],field+' changed on migration')
  const ready=journey(migrated,now)
  assert.ok(ready.complete,'v26 campaign should qualify for every chapter')
  assert.equal(ready.xp,0)
  await layout('island-returning',sizes[0])
  await layout('island-returning',sizes[2])
  await open()
  await action('collect:all').waitFor()
  await shots('returning')
  await tap('collect:all')
  const paid=await save()
  const ids=paid.journey.claimed
  assert.deepEqual(ids.slice().sort(),ready.ready.map(t=>t.id).sort())
  assert.equal(journey(paid,now).ready.length,0)
  assert.equal(journey(paid,now).xp,ready.ready.reduce((n,t)=>n+t.xp,0))
  assert.equal(new Set(ids).size,ids.length)
  assert.equal(paid.coins,old.coins+ready.ready.reduce((n,t)=>n+t.coins,0))
  assert.equal(paid.food,old.food+ready.ready.reduce((n,t)=>n+t.food,0))
  await close()
  await page.reload()
  await open()
  assert.deepEqual(await save(),paid)
  assert.equal(await panel.locator('[data-action="collect:beach"]:enabled').count(),0)
  await close()
  assert.deepEqual(errors,[])
  console.log('PASS Offline journal, story, cosmetics, persistence and legacy progress on five mobile layouts')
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
      await page.screenshot({path:dir+'/journey-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    if(server.listening)server.close()
    server.closeAllConnections()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
