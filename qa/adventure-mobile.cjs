// node qa/adventure-mobile.cjs for the first quests and a 50-species nursery.
// QA_FULL_ADVENTURE=1 for all 30 sites with only the four original species.
// QA_BROWSER=webkit switches engines. QA_LIVE=1 enables WebGL and motion.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const {chromium,webkit}=require('playwright')
const {host}=require('./world-collection-mobile.cjs')

const key='vindfarerne-save-1'
const dir=process.env.QA_DIR||'qa-results'
const full=process.env.QA_FULL_ADVENTURE==='1',live=process.env.QA_LIVE==='1'
const devices=[[320,568],[568,320],[667,375],[844,390],[1024,768],[390,844]]
const group=(letter,n)=>Array.from({length:n},(_,i)=>letter+(i+1))
const sites=[...group('m',15),...group('s',10),...group('h',5)]

async function island(complete){
  const {newSave}=await import('../docs/game.mjs')
  const player={...newSave(),name:'Keeper',muted:true,coins:431,
    skyLeague:{records:{c1m1:{bits:7,best:12,actors:11}}}}
  if(!complete)return player
  // Build the second campaign with normal pedigree records, never a list
  // of unlocked IDs. Both campaigns begin with no adventure progress.
  const {newNest,guide,hatch}=await import('../docs/pairings.mjs')
  const {readStarfall}=await import('../docs/starfall.mjs')
  let nest=newNest()
  for(let step=guide(nest);step;step=guide(nest)){
    nest=hatch(nest,...step.parents)
    nest.roster.at(-1).born=Date.now()-(60-nest.roster.length)*22*86400000
  }
  player.starfall=readStarfall({nursery:{...nest,featured:'solstice'},book:{ember:2},cover:'ember',sky:'day'})
  assert.equal(new Set(player.starfall.nursery.roster.map(d=>d.species)).size,50)
  return player
}

// Check the panel in front. Off-screen choices in scrollable lists must
// still have names and full-size targets once the player scrolls to them.
async function layout(){
  await document.fonts.ready
  await Promise.all([...document.images].map(image=>image.decode()))
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))
  const errors=[],doc=document.documentElement
  if(doc.scrollWidth>innerWidth+1||doc.scrollHeight>innerHeight+1)errors.push('viewport overflow')
  const box=document.querySelector('dialog[open]')||document.body
  const bounds=box.getBoundingClientRect()
  if(box.scrollWidth>box.clientWidth+1)errors.push('horizontal overflow')
  if(bounds.left< -1||bounds.top< -1||bounds.right>innerWidth+1||bounds.bottom>innerHeight+1)errors.push('panel outside viewport')
  for(const el of box.querySelectorAll('button,select,a[href],input,summary')){
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden'||el.closest('[inert]'))continue
    const name=el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.textContent.trim()
    const label=(el.id||name||el.className).slice(0,46)
    if(!name)errors.push('unlabelled '+label)
    if(Math.min(r.width,r.height)<43.9)errors.push(label+' '+r.width.toFixed(1)+' × '+r.height.toFixed(1))
  }
  return errors
}

// Replay each exchange independently and compare the on-screen participants
// before committing the next action. No writes to the browser's combat state.
async function battle(frame,id,state,rotate,inspect){
  const {preview,targetSide}=await import('../src/adventure/combat.mjs')
  const {choose}=await import('./adventure-bot.mjs')
  // The long run sends actual touchscreen coordinates to the stationary
  // battle controls. Playwright's bounding boxes are in main-page pixels.
  const tap=async selector=>{
    const el=frame.locator(selector)
    if(!full)return el.tap()
    const r=await el.boundingBox()
    assert.ok(r&&r.width&&r.height,'missing combat control '+selector)
    const page=typeof frame.page==='function'?frame.page():frame
    await page.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)
  }
  const arena=frame.locator('.abBattle')
  await arena.waitFor()
  if(!live)assert.equal(await arena.getAttribute('data-render'),'sprites')
  if(full){
    await tap('[data-ab=speed]')
    assert.equal(await frame.locator('[data-ab=speed]').getAttribute('aria-pressed'),'true')
  }
  if(id==='m2'&&!full){
    await rotate('battle')
    await tap('[data-ab=pause]')
    await frame.waitForSelector('.abBattle[data-phase=paused]')
    await inspect('paused')
    await tap('[data-ab=resume]')
  }
  while(state.winner===null){
    assert.ok(state.turn<30,'unresolved battle '+id)
    await frame.waitForFunction(turn=>{
      const live=document.querySelector('.abBattle')?.dataset
      return live?.phase==='ready'&&Number(live.turn)===turn
    },state.turn)
    const view=await arena.evaluate(el=>({
      actor:Number(el.dataset.actor),
      units:[...el.querySelectorAll('[data-unit]')].filter(u=>!u.hidden).map(u=>
        [u.dataset.unit,u.dataset.id,Number(u.dataset.hp),Number(u.dataset.focus)])
    }))
    assert.equal(view.units.length,state.teams.flat().filter(u=>u.hp>0).length,'living combatants')
    for(const [slot,species,hp,focus] of view.units){
      const [side,index]=slot.split('-').map(Number)
      const u=state.teams[side][index]
      assert.deepEqual([species,hp,focus],[u.id,u.hp,u.focus],id+' turn '+state.turn+' '+u.id)
    }
    const action=choose(state)
    const {actor,move,target}=action
    const side=targetSide(state,actor,move)
    if(view.actor!==actor)await tap('[data-unit="0-'+actor+'"]')
    if(move!=='attack')await tap('[data-move="'+move+'"]')
    const match='[data-target="'+target+'"][data-side="'+side+'"]'
    if(!await frame.locator('.abBattle'+match).count())await tap('[data-unit="'+side+'-'+target+'"]')
    await frame.waitForSelector('.abBattle'+match+'[data-move="'+move+'"][data-actor="'+actor+'"]')
    await tap('[data-ab=cast]')
    state=preview(state,action).after
  }
  return state.winner===0
}

async function journey(browser,complete=false){
  const engine=browser.browserType().name()
  const label=['adventure',engine,live?'live':'fallback',full?'all':complete?'roster':'first'].join('-')
  const server=await host()
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,
    hasTouch:true,deviceScaleFactor:1,reducedMotion:live?'no-preference':'reduce'})
  await context.route(/^https?:/,r=>r.request().url().startsWith(server.url)?r.continue():r.abort())
  if(!live)await context.addInitScript(()=>{
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(type,...args){
      return /webgl/i.test(type)?null:get.call(this,type,...args)
    }
  })
  const errors=[],page=await context.newPage()
  page.setDefaultTimeout(18000)
  page.on('pageerror',error=>errors.push(error.message))
  const photograph=name=>page.screenshot({path:path.join(dir,label+'-'+name+'.png'),scale:'css'})
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const progress=async()=>{
    const raw=await save()
    return raw.adventure||readAdventure(null,rosterOf(raw.starfall))
  }
  const {ids}=await import('../docs/species.mjs')
  const {solution}=await import('../src/adventure/story.mjs')
  const {encounter}=await import('../src/adventure/encounters.mjs')
  const {level,buildFight,reward,readAdventure,rosterOf}=await import('../src/adventure/progress.mjs')
  let frame
  const tap=s=>frame.locator(s).tap()
  async function ready(){
    frame=await (await page.waitForSelector('iframe#adventureFrame')).contentFrame()
    await frame.waitForSelector('body[data-ready=true]')
  }
  async function inspect(name,width,height){
    if(width){
      await page.setViewportSize({width,height})
      await frame.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    }
    const issues=await frame.evaluate(layout)
    await photograph(name)
    assert.deepEqual(issues,[],name+' layout')
  }
  async function rotate(name){
    for(const [w,h] of devices)await inspect(name+'-'+w,w,h)
  }
  async function disconnect(){
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/adventure/sw.js'))
    // WebKit intercepts navigation before the worker under protocol offline
    // mode. The origin itself goes offline for both engines.
    server.disconnect()
    if(engine==='chromium')await context.setOffline(true)
  }
  async function puzzle(id){
    await frame.waitForSelector('.advPuzzle[data-puzzle-id="'+id+'"]')
    const steps=solution(id)
    assert.ok(steps.length>0,id+' has an answer')
    if(full&&['m3','m6','s1'].includes(id))await inspect('puzzle-'+id)
    if(id==='m1'&&!full){
      await rotate('puzzle')
      await tap('[data-piece="'+(steps[0]+1)%4+'"]')
      assert.match(await frame.innerText('.pqStatus'),/Try again/i)
      await tap('[data-puzzle=clue]')
      await tap('[data-puzzle=reset]')
    }
    for(const n of steps)await tap('[data-piece="'+n+'"]')
    await tap('[data-puzzle=finish]')
  }
  async function checkMap(){
    await rotate('map')
    const width=()=>frame.locator('.awLand').evaluate(el=>el.clientWidth)
    const baseline=await width()
    assert.ok(await frame.locator('[data-node=m2]').isDisabled())
    assert.equal(await frame.locator('[data-secret]').count(),0)
    await tap('#zoomIn')
    assert.ok(await width()>baseline,'map zoom')
    await tap('#center')
    assert.equal(await width(),baseline,'reset view')
    await tap('#questLog')
    assert.equal(await frame.locator('[data-mission]').count(),sites.length)
    assert.ok(await frame.locator('[data-mission=h5]').isDisabled())
    await inspect('log')
    await tap('#backMap')
  }
  async function roster(){
    const expected=complete?ids:['ember','brook','fern','voltclaw']
    await tap('#party')
    await tap('[data-slot="0"]')
    const available=await frame.locator('[data-dragon]').evaluateAll(all=>all.map(button=>button.dataset.dragon))
    assert.deepEqual(available.sort(),[...expected].sort(),'eligible dragons')
    if(complete){
      await rotate('team')
      await tap('[data-dragon=brook]')
      assert.deepEqual((await progress()).party,['brook','ember','fern'],'swap existing members')
      for(const [slot,id] of ['solstice','dawn','rime'].entries()){
        if(slot)await tap('[data-slot="'+slot+'"]')
        await tap('[data-dragon="'+id+'"]')
      }
      await inspect('squad')
    }
    await tap('#backMap')
    await frame.waitForSelector('#questLog')
    if(complete)assert.deepEqual((await progress()).party,['solstice','dawn','rime'])
  }
  async function openQuest(id){
    if(id==='m1'&&!full){
      await tap('[data-node=m1]')
    }else{
      await tap('#questLog')
      await tap('[data-mission="'+id+'"]')
      if(id.startsWith('h')){
        if(id==='h1')await inspect('hidden')
        await tap('[data-secret="'+id+'"]')
      }
    }
    await frame.waitForSelector('#beginQuest')
  }
  async function play(id){
    if(id==='m2'&&!full){
      for(const mode of ['story','master','classic']){
        await tap('[data-mode="'+mode+'"]')
        await page.waitForFunction(([k,m])=>JSON.parse(localStorage.getItem(k)).adventure.mode===m,[key,mode])
      }
      await tap('#party')
      await tap('#returnQuest')
      await inspect('battle-brief')
    }
    const before=await progress()
    const prior=before.records[id]?.wins||0
    await tap('#beginQuest')
    if(encounter(id)){
      const win=await battle(frame,id,buildFight(before,id),rotate,inspect)
      assert.ok(win,id+' unexpected loss with '+before.party)
    }else{
      await puzzle(id)
    }
    await page.waitForFunction(([k,id,prior])=>
      JSON.parse(localStorage.getItem(k)).adventure?.records?.[id]?.wins===prior+1,[key,id,prior])
    const after=await progress(),entry=after.records[id]
    const expected={...before.xp}
    for(const d of before.party)expected[d]=Math.min(63,(expected[d]||0)+reward(before,id))
    assert.deepEqual(after.xp,expected,id+' training credited to active team only')
    assert.ok(entry.stars>=1&&entry.stars<=3,id+' stars')
    assert.deepEqual(after.party,before.party,'winning changed lineup')
    await frame.waitForSelector('#backMap')
    if(!full||['m15','s10','h5'].includes(id))await inspect('result-'+id)
    console.log(label,id,'stars',entry.stars)
  }
  async function reload(){
    const previous=await progress()
    await page.reload()
    await ready()
    await frame.waitForSelector('#questLog')
    assert.deepEqual(await progress(),previous,'offline reload changed progress')
  }
  try{
    const other={[key+':other']:JSON.stringify({...await island(false),coins:818}),
      'windfarers-arena-v1':'{"low":true,"speed":2}','windfarers-bloodline-v2':'{"seen":["ember"]}'}
    const initial=await island(complete)
    await page.goto(server.url+'seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},
      {...other,[key]:JSON.stringify(initial)})
    await page.goto(server.url+'#adventure')
    await ready()
    await disconnect()
    const campaign=({adventure,...rest})=>rest
    const baseline=campaign(await save())
    if(!full&&!complete)await checkMap()
    await roster()
    if(full){
      for(const id of sites){
        await openQuest(id)
        await play(id)
        await tap('#backMap')
        if(id==='m15'||id==='s10')await reload()
      }
      assert.deepEqual(Object.keys((await progress()).records).sort(),[...sites].sort())
      await inspect('complete')
    }else{
      await openQuest('m1')
      await inspect('briefing')
      await play('m1')
      await tap('#nextQuest')
      await frame.waitForSelector('#beginQuest')
      await play('m2')
      await tap('#backMap')
      await openQuest('m3')
      await play('m3')
      await tap('#backMap')
    }
    const final=await progress()
    for(const d of final.party)assert.equal(level(final,d),full?10:2,d+' training')
    await reload()
    await inspect('offline')
    if(full){
      await tap('#questLog')
      assert.equal(await frame.locator('[data-mission]:disabled').count(),0)
      await inspect('ledger')
      await tap('#backMap')
    }
    await tap('#party')
    for(let i=0;i<3;i++)assert.match(await frame.innerText('[data-slot="'+i+'"]'),full?/Lv 10/i:/Lv 2/i)
    await inspect('training')
    assert.deepEqual(campaign(await save()),baseline,'other campaign data changed')
    for(const [k,v] of Object.entries(other))assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),v)
    assert.deepEqual(errors,[])
    console.log('PASS',label,full?'15 main, 10 side, 5 secret':'three quests, six layouts','offline reload and separate saves')
  }catch(error){
    await photograph('failure').catch(()=>{})
    console.error(label,errors,(await frame?.locator('body').innerText({timeout:800}).catch(()=>''))?.slice(-700))
    throw error
  }finally{await context.close();server.close()}
}

async function main(){
  await fs.mkdir(dir,{recursive:true})
  const browser=process.env.QA_BROWSER==='webkit'
    ?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
    :await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await journey(browser)
    if(!full)await journey(browser,true)
  }finally{await browser.close()}
}
module.exports={island,battle,layout,journey}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
