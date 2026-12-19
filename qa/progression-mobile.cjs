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
  const {BALANCE:B,mastery,personalStats}=await import('../docs/game.mjs')
  const {initialize}=await import('../docs/land.mjs')
  const origin='http://127.0.0.1:'+server.address().port
  const key='vindfarerne-save-1',errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const action=id=>page.locator('[data-action="'+id+'"]').last()
  const tap=id=>action(id).tap()
  const dialog=page.getByRole('dialog')
  const care=dialog.locator('.care')
  const skills=dialog.locator('.masteryPanel')
  const portrait=care.locator('.feedPortrait canvas')
  const sizes=[[320,568],[568,320],[390,844],[667,375],[844,390]]
  const turn=async(number,move)=>{
    if(move.startsWith('partner:'))await tap('tagMenu')
    await tap(move)
    const next=page.locator('.combat').filter({hasText:new RegExp('Turn '+number+'\\b')})
      .locator('[data-action="move:attack"]:enabled')
    await next.or(action('retry')).first().waitFor()
    return await action('retry').count()!==0
  }
  const openCare=async id=>{
    await tap('view:dragons')
    await tap('care:'+id)
    await care.waitFor()
  }
  const reload=async state=>{
    if(state)await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,state])
    await page.reload()
    await action('view:dragons').waitFor()
    return save()
  }
  async function capture(name){
    const {width,height}=page.viewportSize(),tag=name+'-'+width+'x'+height
    await page.locator('#toast.show').waitFor({state:'hidden'})
    await page.screenshot({path:path.join(dir,'growth-'+tag+'.png'),scale:'css'})
    const issues=await page.evaluate(()=>{
      const problems=[]
      if(document.documentElement.scrollWidth>innerWidth+1)problems.push('page overflow')
      const modal=document.querySelector('[role=dialog]')
      const box=modal?.getBoundingClientRect()
      if(modal&&(box.left< -1||box.top< -1||box.right>innerWidth+1||box.bottom>innerHeight+1))
        problems.push('dialog outside viewport')
      const growth='.growthTrack,.growthNext,.feedPortrait,.care,.masteryPanel,.skillPet'
      for(const el of modal?[modal,...modal.querySelectorAll(growth)]:[]){
        const r=el.getBoundingClientRect()
        if(r.width&&(r.left<box.left-1||r.right>box.right+1||el.scrollWidth>el.clientWidth+1))
          problems.push(el.className+' clipped')
      }
      const controls=modal?.querySelectorAll('.care button,.masteryPanel button,.masterHeader~.stack button')||
        document.querySelectorAll('[data-action="storyMap"],[data-action="masterNode:0"]')
      for(const el of controls){
        const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2
        if(Math.min(r.width,r.height)<30)problems.push(el.dataset.action+' small')
        if(modal&&(y<box.top||y>box.bottom))continue
        if(!el.disabled&&!el.contains(document.elementFromPoint(x,y)))problems.push(el.dataset.action+' blocked')
      }
      return problems
    })
    if(issues.length)errors.push(tag+' '+issues.join(', '))
  }
  async function layouts(name){
    for(const [width,height] of sizes){
      await page.setViewportSize({width,height})
      await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
      // Wait for the dock to finish moving between the bottom and left edges.
      // On WebKit the viewport can resize before its fixed-position layers.
      if(name==='master')await page.waitForFunction(()=>{
        const nav=document.querySelector('.nav.voyage')?.getBoundingClientRect()
        return nav&&nav.bottom<=innerHeight+1&&nav.right<=innerWidth+1&&
          (innerWidth>innerHeight?nav.right<innerWidth/4:nav.top>innerHeight/2)
      })
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
      if(onWebKit)await page.waitForTimeout(550)
      await capture(name)
    }
  }
  async function checkCare(id,level,age,done,food){
    const s=await save(),{hp,atk}=personalStats(s,id)
    assert.equal(s.levels[id],level)
    assert.equal(s.meals[id]||0,done)
    assert.equal(s.food,food)
    assert.equal(await portrait.getAttribute('data-age'),String(age))
    const label=await care.locator('.feedPortrait').innerText()
    assert.ok(label.includes('Lv. '+level)&&label.includes(hp+' HP')&&label.includes(atk+' ATK'),label)
    assert.equal(await care.locator('.growthTitle b').innerText(),'Level '+level+' / 20')
    const stops=await care.locator('.growthStop.reached b').allInnerTexts()
    assert.deepEqual(stops,['1','5','12','20'].filter(n=>Number(n)<=level))
    const bar=await care.locator('.growthRail>div').evaluate(el=>parseFloat(el.style.width))
    assert.ok(Math.abs(bar-(level-1+done/4)*100/19)<.001,'Meals must advance the progress bar')
    const next=await care.locator('.growthNext').innerText()
    if(level===B.maxLevel){
      assert.equal(next,'Max level reached')
      assert.equal(await action('meal:'+id).count(),0)
      assert.equal(await action('finishMeal:'+id).count(),0)
      return
    }
    const point=B.mastery.pointLevels.find(n=>n>level)
    assert.ok(next.includes('Skill point at '+point),next)
    if(age<2)assert.ok(next.includes(age===0?'Young at 5':'Adult at 12'),next)
    assert.equal(await care.locator('.servings .fed').count(),done)
    const cost=B.care.serving[level-1],left=B.care.meals-done
    assert.equal(await action('meal:'+id).isEnabled(),food>=cost)
    if(left>1)assert.equal(await action('finishMeal:'+id).isEnabled(),food>=cost*left)
  }

  await page.clock.setFixedTime(new Date('2026-12-28T12:00:00Z'))
  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  const fresh=await save()
  assert.equal(fresh.growthVersion,3)
  assert.deepEqual(B.growth,[1,5,12])
  assert.equal(B.maxLevel,20)
  assert.deepEqual(B.mastery.pointLevels,[2,7,12,15,20])
  assert.equal(B.care.meals,4)
  assert.equal(B.care.serving.length,19)
  if(onWebKit){
    server.close()
    server.closeAllConnections()
  }else await page.context().setOffline(true)
  assert.deepEqual(await reload(),fresh)

  // The initial allotment buys a level and a first skill, not a transformation.
  const first=B.care.serving[0],food=fresh.food
  await openCare('ember')
  await checkCare('ember',1,0,0,food)
  await tap('meal:ember')
  await checkCare('ember',1,0,1,food-first)
  await layouts('one-meal')
  const partial=await save()
  assert.deepEqual(await reload(),partial)
  await openCare('ember')
  await checkCare('ember',1,0,1,food-first)
  await tap('finishMeal:ember')
  await checkCare('ember',2,0,0,food-4*first)
  assert.equal(await care.locator('.evolution').count(),0)
  assert.equal(mastery(await save(),'ember').free,1)
  await tap('skills:ember')
  await skills.waitFor()
  await tap('talent:fang:1')
  assert.equal(await action('talent:fang:1').getAttribute('aria-pressed'),'true')
  await tap('talent:wing:1')
  assert.equal(await action('talent:wing:1').getAttribute('aria-pressed'),'false')
  await tap('saveTalents')
  await dialog.waitFor({state:'hidden'})
  const trained=await save()
  assert.deepEqual(trained.mastery.ember,{fang:1,wing:0,scale:0})
  assert.equal(trained.coins,fresh.coins)
  assert.equal(trained.food,food-4*first)
  assert.deepEqual(await reload(),trained)
  await tap('view:dragons')
  await tap('inspect:ember')
  await dialog.locator('.growthTrack').waitFor()
  await dialog.locator('.growthNext').scrollIntoViewIfNeeded()
  await layouts('profile')
  await tap('close')
  await tap('view:map')
  assert.ok(!await action('masterMap').count()||await action('masterMap').isDisabled())
  console.log('PASS Fresh offline game, partial meals, first skill and level 2 hatchling persisted')

  // Play through the original pacing complaint without granting any resources.
  await tap('view:home')
  let budget=trained.food
  for(let i=0;i<3;i++){
    await tap('start:'+i)
    await action('move:attack').waitFor()
    for(let n=1;n<=15;n++)if(await turn(n,'move:attack'))break
    await dialog.waitFor()
    const after=await save()
    assert.ok(after.clears[i],B.stages[i].name+' should be clearable by the starter team')
    const reward=B.progression.firstFood[i]+B.progression.replayFood[i]
    assert.ok((await dialog.innerText()).includes('+'+reward+' food'),'Victory must show the exact food awarded')
    budget+=reward
    assert.equal(after.food,budget)
  }
  await tap('view:map')
  await openCare('ember')
  for(const level of [3,4]){
    await tap('finishMeal:ember')
    budget-=4*B.care.serving[level-2]
    await checkCare('ember',level,0,0,budget)
    assert.equal(mastery(await save(),'ember').free,0)
  }
  assert.ok(await action('finishMeal:ember').isDisabled())
  await capture('three-clears')
  console.log('PASS Three Story wins fund a level 4 hatchling with one skill')

  // An unmarked v30 save exercises every legacy level, including an in-progress
  // meal, specializations, an incubating egg, completed Story and claimed rewards.
  const old={...structuredClone(fresh),high:3900,food:728,coins:462,
    levels:{ember:5,brook:4,fern:3,kite:2,cinder:1},
    meals:{ember:0,brook:1,fern:2,kite:3,cinder:0},
    mastery:{ember:{fang:3,wing:1,scale:0},brook:{fang:0,wing:0,scale:3}},
    favorites:['fern'],collection:{claimed:['first']},
    clears:Object.fromEntries(B.stages.map((_,i)=>[i,{medals:3,score:3800+i}])),
    egg:'sunroot',pairedAt:Date.parse('2026-12-28T11:20:00Z')}
  initialize(old)
  delete old.growthVersion
  const levels={ember:15,brook:12,fern:8,kite:5,cinder:1}
  const migrated=await reload(old)
  assert.deepEqual(migrated,{...old,levels,growthVersion:3},'Only the legacy levels and version may change')
  assert.deepEqual(await reload(),migrated,'A second launch must never promote the same dragons twice')
  assert.equal(mastery(migrated,'ember').free,0)
  assert.equal(mastery(migrated,'brook').specialization,'scale')
  await openCare('kite')
  await checkCare('kite',5,1,3,migrated.food)
  await tap('meal:kite')
  await checkCare('kite',6,1,0,migrated.food-B.care.serving[4])
  assert.equal(mastery(await save(),'kite').earned,1)
  await tap('finishMeal:kite')
  await checkCare('kite',7,1,0,migrated.food-B.care.serving[4]-4*B.care.serving[5])
  assert.equal(mastery(await save(),'kite').earned,2)
  await tap('close')
  console.log('PASS v30 conversion, old builds, egg, partial meals, second point and repeat launch')

  // The last meal must unlock one final point and then disable further feeding.
  const last=B.care.serving[18],almost=structuredClone(migrated)
  almost.levels.ember=19
  almost.meals.ember=3
  almost.food=last
  await reload(almost)
  await openCare('ember')
  await checkCare('ember',19,2,3,last)
  await tap('meal:ember')
  await checkCare('ember',20,2,0,0)
  await capture('cap')
  await tap('skills:ember')
  assert.equal(mastery(await save(),'ember').free,1)
  await tap('talent:wing:2')
  await tap('saveTalents')
  await dialog.waitFor({state:'hidden'})
  const capped=await save()
  assert.deepEqual(capped.mastery.ember,{fang:3,wing:2,scale:0})
  assert.equal(mastery(capped,'ember').free,0)
  assert.deepEqual(await reload(),capped)
  console.log('PASS Adult cap, final skill and saved build')

  await action('masterMap').waitFor()
  await page.locator('#havly.settled,#havly.basic').waitFor()
  await capture('island')
  await tap('masterMap')
  await action('masterNode:0').waitFor()
  await tap('storyMap')
  await action('node:0').waitFor()
  await tap('view:home')
  await tap('view:map')
  await tap('masterMap')
  await action('masterNode:0').waitFor()
  assert.equal(await page.locator('[data-action^="masterNode:"]').count(),B.masterStages.length)
  assert.ok(await action('masterNode:1').isDisabled())
  await layouts('master')
  await tap('masterNode:0')
  await action('masterStart:0').waitFor()
  await capture('master-node')
  await tap('masterStart:0')
  await page.locator('.combat').waitFor()
  assert.equal(await page.locator('.combatant').count(),6)
  assert.equal(Number(await action('switch:0').getAttribute('data-hp')),personalStats(capped,'ember').hp)
  // Clear Glasswater with the starter trio. Tag twice to qualify for the third star.
  const plan=['attack','partner:1','attack','partner:0','attack','skill',
    'attack','skill','partner:1','attack','partner:0','attack']
  for(const [index,move] of plan.entries()){
    if(await turn(index+1,move.startsWith('partner:')?move:'move:'+move))break
    if(index===3)await capture('master-turn')
  }
  await dialog.locator('.masterHeader').waitFor()
  await layouts('master-victory')
  const won=await save(),stage=B.masterStages[0]
  assert.equal(won.masterClears[0].medals,3)
  assert.deepEqual(won.clears,capped.clears)
  assert.equal(won.food-capped.food,stage.food+stage.firstFood)
  assert.equal(won.coins-capped.coins,B.progression.masterReplayCoins+
    B.progression.masterFirstCoins+3*B.progression.masterStarCoins)
  assert.ok((await dialog.innerText()).includes('+'+(won.food-capped.food)+' food'))
  await tap('retry')
  assert.ok((await page.locator('.battle-head').innerText()).includes(stage.name))
  await tap('pause')
  await tap('view:map')
  assert.ok(await action('masterNode:1').isEnabled())
  await tap('storyMap')
  await action('node:0').waitFor()
  assert.deepEqual(await save(),won,'Leaving a retry must not grant another reward')
  assert.deepEqual(await reload(),won)
  assert.deepEqual(errors,[])
  console.log('PASS Master map, three-star victory, retry and return to Story across five mobile layouts')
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
      await page.screenshot({path:dir+'/growth-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    if(server.listening)server.close()
    server.closeAllConnections()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
