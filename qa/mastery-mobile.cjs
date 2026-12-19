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

const dir=process.env.QA_DIR||'qa-results'
async function test(page){
  const {BALANCE:B}=await import('../docs/game.mjs')
  const {speciesStats}=await import('../docs/identity.mjs')
  const [firstPoint,,,fourthPoint]=B.mastery.pointLevels
  const foodTo=level=>B.care.serving.slice(0,level-1).reduce((sum,n)=>sum+n*B.care.meals,0)
  const origin='http://127.0.0.1:'+server.address().port
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vindfarerne-save-1')))
  const action=id=>page.locator('[data-action="'+id+'"]').last()
  const tap=id=>action(id).tap()
  const learned=key=>action('talent:'+key).getAttribute('aria-pressed')
  const modal=page.getByRole('dialog')
  const panel=modal.locator('.masteryPanel')
  const closed=()=>modal.waitFor({state:'hidden'})
  const focus=()=>page.locator('.charge').getAttribute('aria-label')
  const hp=async index=>Number(await action('switch:'+index).getAttribute('data-hp'))
  const shot=tag=>page.screenshot({path:path.join(dir,'mastery-'+tag+'.png'),timeout:12000})
  const layout=async(width,height,screen)=>{
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    const issues=await panel.evaluate(el=>{
      const failures=[],dialog=el.closest('.modal')
      if(document.querySelector('#toast.show'))failures.push('stale toast over dialog')
      if(document.documentElement.scrollWidth>innerWidth+1)failures.push('page overflow')
      if(dialog.scrollWidth>dialog.clientWidth+1||el.scrollWidth>el.clientWidth+1)failures.push('panel overflow')
      const box=dialog.getBoundingClientRect()
      if(box.top<-1||box.left<-1||box.right>innerWidth+1||box.bottom>innerHeight+1)failures.push('dialog offscreen')
      for(const button of el.querySelectorAll('button')){
        const r=button.getBoundingClientRect()
        const name=button.dataset.action
        if(!r.width||!r.height)continue
        if(Math.min(r.width,r.height)<32)failures.push(name+' small touch target')
        if(r.left<box.left-1||r.right>box.right+1)failures.push(name+' offscreen')
        // A vertical scrolling area on short screens may hide controls until scrolled.
        const x=r.x+r.width/2,y=r.y+r.height/2
        if(!button.disabled&&y>=box.top&&y<=box.bottom&&!button.contains(document.elementFromPoint(x,y)))failures.push(name+' blocked')
      }
      return failures
    })
    const tag=width+'x'+height+'-'+screen
    if(issues.length)errors.push(tag+' '+issues.join(', '))
    await shot(tag)
  }

  await page.goto(origin+'/')
  await action('view:dragons').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  // A mirror match in Ember Cave avoids both elemental multipliers and the
  // damage cap on low-health targets. Earn all skill points through feeding.
  await page.evaluate(food=>{
    const key='vindfarerne-save-1',s=JSON.parse(localStorage.getItem(key))
    delete s.mastery
    s.food=food
    s.clears[0]={medals:3,score:100}
    s.clears[1]={medals:3,score:100}
    localStorage.setItem(key,JSON.stringify(s))
  },foodTo(fourthPoint)+foodTo(firstPoint))
  await page.context().setOffline(true)
  await page.reload()
  await tap('view:dragons')
  const levelTo=async(id,goal)=>{
    await tap('care:'+id)
    for(let level=2;level<=goal;level++){
      await tap('finishMeal:'+id)
      if(B.growth.includes(level))await tap('skipEvolution')
      assert.equal((await save()).levels[id],level)
    }
    await tap('close')
    await closed()
  }
  await tap('skills:ember')
  await tap('talent:fang:1')
  assert.equal(await learned('fang:1'),'false','Level one cannot spend points')
  assert.ok(await action('saveTalents').isDisabled())
  assert.equal(await panel.locator('[data-action="care:ember"]').count(),1)
  await levelTo('ember',fourthPoint)
  await levelTo('brook',firstPoint)
  await tap('filter:Unspent')
  assert.equal(await page.locator('.dragon-card').count(),2)
  const before=await save()
  assert.equal(before.food,0)
  await tap('skills:ember')
  await panel.waitFor()
  await layout(844,390,'start')
  await tap('talent:fang:3')
  assert.equal(await learned('fang:3'),'false','Preview cannot skip prerequisite ranks')
  assert.ok(await action('saveTalents').isDisabled())
  for(const rank of [1,2,3])await tap('talent:fang:'+rank)
  assert.match(await panel.locator('.skillPet').innerText(),/Sunfang/)
  const appearance=async()=>JSON.parse(await panel.locator('canvas').getAttribute('data-genes')||'{}')
  assert.equal((await appearance()).specialization,'fang')
  await tap('talent:fang:2')
  assert.equal((await appearance()).specialization,undefined)
  assert.equal(await learned('fang:1'),'true')
  assert.equal(await learned('fang:3'),'false','Refund removes dependent ranks')
  for(const rank of [2,3])await tap('talent:fang:'+rank)
  await layout(320,568,'path')
  await tap('talent:wing:1')
  await tap('talent:scale:1')
  assert.equal(await learned('scale:1'),'false','A fifth point must not be spendable')
  await layout(568,320,'hybrid')
  assert.deepEqual(await save(),before,'Draft must not spend points until committed')
  await tap('saveTalents')
  await closed()
  assert.equal(await page.locator('.dragon-card').count(),1)
  const first=await save()
  assert.deepEqual(first.mastery.ember,{fang:3,scale:0,wing:1})
  await tap('skills:brook')
  await tap('talent:scale:1')
  await layout(390,844,'second')
  await tap('saveTalents')
  await closed()
  assert.equal(await action('filter:Unspent').count(),0)
  assert.equal(await page.locator('.skillTitle').first().innerText(),'Sunfang')
  const saved=await save()
  assert.deepEqual(saved.mastery.brook,{fang:0,scale:1,wing:0})
  assert.deepEqual(saved.mastery.ember,first.mastery.ember)
  await tap('skills:ember')
  await tap('resetTalents')
  await tap('close')
  await closed()
  assert.deepEqual(await save(),saved,'Closing a reset draft must retain both builds')
  await page.reload()
  await action('start:2').waitFor()
  assert.deepEqual((await save()).mastery,saved.mastery)
  await tap('start:2')
  await page.locator('.combat').waitFor()
  assert.equal(await focus(),B.mastery.wing.startFocus+' focus')
  assert.equal(await hp(1),speciesStats('brook',firstPoint).hp+B.mastery.scale.hp)
  await tap('target:0')
  const damage=async()=>Number((await action('move:attack').innerText()).match(/(\d+)\s*DMG/)[1])
  const trained=await damage()
  assert.equal(trained,speciesStats('ember',fourthPoint).atk+B.mastery.fang.atk)
  assert.ok(Number(await action('target:0').getAttribute('data-hp'))>trained)
  await shot('campaign')
  // Check focus separately on a foe whose HP is below the trained hit.
  await tap('pause')
  await tap('view:map')
  await tap('node:0')
  await tap('start:0')
  await tap('target:2')
  // Attack a full-health rival. Wing opens at one focus, the attack adds
  // one and the Sunfang knockout passive fills the last pip.
  await tap('move:attack')
  await page.locator('.battle-head').filter({hasText:'Turn 1'}).waitFor()
  assert.equal(await action('target:2').getAttribute('data-hp'),'0')
  assert.equal(await focus(),B.focusMax+' focus')
  await tap('pause')
  await tap('view:map')
  await tap('view:online')
  await tap('daily')
  await page.locator('.combat').waitFor()
  assert.equal(await focus(),'0 focus','Daily must use the fixed team')
  assert.equal(await hp(1),B.dailyTeam.brook[0])
  await tap('pause')
  await tap('view:online')
  await tap('view:dragons')
  await tap('skills:ember')
  await tap('resetTalents')
  await tap('saveTalents')
  await closed()
  const reset=await save()
  assert.equal(reset.mastery.ember,undefined)
  assert.deepEqual(reset.mastery.brook,saved.mastery.brook)
  for(const key of ['food','coins','levels','meals','team','clears','genes','daily'])assert.deepEqual(reset[key],before[key],key+' changed')
  await page.reload()
  await tap('start:2')
  await page.locator('.combat').waitFor()
  assert.equal(await focus(),'0 focus')
  await tap('target:0')
  assert.equal(await damage(),trained-B.mastery.fang.atk,'Reset must remove the damage bonus')
  assert.deepEqual(errors,[])
  console.log('PASS Offline progression, independent builds, draft cancellation, free reset, campaign and Daily on four layouts')
}
async function main(){
  await fs.mkdir(dir,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page)}catch(e){
      console.error(await page.locator('body').innerText().catch(()=>''))
      await page.screenshot({path:path.join(dir,'mastery-failure.png'),timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
