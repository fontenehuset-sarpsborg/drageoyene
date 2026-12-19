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

const dir = process.env.QA_DIR||'qa-results'
async function test(page){
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith('http://127.0.0.1:')&&r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(20000)
  const button=action=>page.locator('[data-action="'+action+'"]').first()
  const tap=action=>button(action).tap()
  const turn=n=>page.locator('.battle-head').filter({hasText:'Turn '+n}).waitFor()
  const snap=name=>page.screenshot({path:dir+'/combat-'+name+'.png',timeout:12000})
  const enemyHP=()=>Promise.all([0,1,2].map(async i=>Number(await button('target:'+i).getAttribute('data-hp'))))
  async function checkFormation(width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
    await page.waitForFunction(()=>{
      const portraits=Array.from(document.querySelectorAll('.formation .combatant canvas[data-dragon]'))
      return portraits.length===6&&portraits.every(c=>{
        const ctx=c.getContext('2d')
        const pixels=ctx.getImageData(0,0,c.width,c.height).data
        return pixels.some((value,i)=>i%4===3&&value>127)
      })
    })
    const layout=await page.evaluate(()=>{
      const issues=[]
      const controls=[...document.querySelectorAll('.formation .combatant,.actions button,[data-action="pause"]')]
      for(const el of controls){
        const r=el.getBoundingClientRect()
        if(r.width===0||r.height===0||r.top<-1||r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)
          issues.push([el.dataset.action,'offscreen',r.toJSON()])
        if(!el.disabled&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
          issues.push([el.dataset.action,'blocked'])
      }
      const sprites=[...document.querySelectorAll('.formation .combatant canvas[data-dragon]')].map(c=>c.getBoundingClientRect())
      sprites.forEach((r,i)=>{
        if(r.width<40||r.height<40||r.top<-1||r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1)
          issues.push([i,'cropped or tiny portrait',r.toJSON()])
        sprites.slice(0,i).forEach((q,j)=>{
          const dx=Math.min(r.right,q.right)-Math.max(r.left,q.left)
          const dy=Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)
          if(dx>1&&dy>1)issues.push([i,j,'overlap',dx,dy])
        })
      })
      if(document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1)
        issues.push('page scroll')
      return issues
    })
    await snap((await button('play:attack').count()?'pvp-':'')+width+'x'+height)
    assert.deepEqual(layout,[],width+'×'+height+' formation and controls')
  }
  await page.goto('http://127.0.0.1:'+server.address().port+'/')
  await button('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.context().setOffline(true)
  await page.reload()
  // Win the opening formation with the original starter team.
  await page.emulateMedia({reducedMotion:'reduce'})
  await tap('start:0')
  for(const [index,action] of ['attack','attack','skill','attack','attack'].entries()){
    await turn(index)
    await tap('move:'+action)
  }
  await page.locator('.modal h2').filter({hasText:'Victory!'}).waitFor()
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('vindfarerne-save-1')).clears[0].medals),3)
  await tap('start:1')
  await turn(0)
  await tap('pause')
  await tap('view:map')
  await page.evaluate(()=>{
    const key='vindfarerne-save-1'
    const state=JSON.parse(localStorage.getItem(key))
    for(let i=0;i<5;i++)state.clears[i]={medals:3,score:100}
    localStorage.setItem(key,JSON.stringify(state))
  })
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.reload()
  await tap('start:5')
  await turn(0)
  assert.equal(await page.locator('.formation .combatant').count(),6)
  await checkFormation(844,390)
  const full=await enemyHP()
  assert.equal(full.length,3)
  assert.ok(full.every(hp=>hp>0))
  await tap('target:1')
  await page.locator('#enemy[data-action="target:1"]').waitFor()
  await turn(0)
  assert.deepEqual(await enemyHP(),full)
  assert.equal(await button('move:skill').isDisabled(),true)
  const expected=Number((await button('move:attack').innerText()).match(/(\d+)\s*DMG/i)?.[1])
  assert.ok(expected>0,'Damage preview missing')
  await page.evaluate(()=>{
    window.shots=0
    window.zooms=0
    new MutationObserver(rows=>{
      for(const row of rows)for(const node of row.addedNodes)
        if(node.matches?.('.spell')){
          window.shots++
          if(node.closest('.formation')?.getAnimations().some(a=>a.effect.getKeyframes().some(f=>f.transform?.includes('scale'))))window.zooms++
        }
    }).observe(document.body,{childList:true,subtree:true})
  })
  await tap('move:attack')
  await turn(1)
  assert.ok(await page.evaluate(()=>window.shots>0),'Expected animated cast')
  assert.deepEqual(await enemyHP(),[full[0],full[1]-expected,full[2]],'Only the chosen target should take damage')
  await page.locator('#enemy.lead[data-action="target:1"]').waitFor()
  assert.ok(await button('tagMenu').isEnabled())
  await tap('tagMenu')
  await snap('partners')
  await tap('tagMenu')
  await turn(1)
  await tap('move:guard')
  await turn(2)
  assert.equal(await button('move:skill').isEnabled(),true)
  await tap('move:skill')
  await turn(3)
  assert.ok(await page.evaluate(()=>window.zooms>0),'Special attack should move the camera')
  await tap('pause')
  await tap('retry')
  await turn(0)
  assert.deepEqual(await enemyHP(),full)
  // Interrupt a cast on its first frame, independent of runner speed.
  await page.evaluate(()=>{
    document.querySelector('[data-action="move:attack"]').click()
    document.querySelector('[data-action="pause"]').click()
  })
  await button('resume').waitFor()
  await page.locator('.spell').waitFor({state:'detached'})
  await tap('resume')
  await turn(0)
  assert.deepEqual(await enemyHP(),full,'Pausing an unfinished cast must not commit its damage')
  await page.emulateMedia({reducedMotion:'reduce'})
  await checkFormation(390,844)
  await page.evaluate(()=>{window.shots=0})
  await tap('switch:1')
  await turn(1)
  await page.locator('#player.lead[data-action="switch:1"]').waitFor()
  await tap('target:2')
  await tap('move:attack')
  await turn(2)
  assert.ok((await enemyHP())[2]<full[2])
  assert.match(await button('move:guard').innerText(),/Perfect Guard/)
  await tap('move:guard')
  await turn(3)
  assert.equal(await page.locator('.charge').getAttribute('aria-label'),'3 focus')
  assert.equal(await page.evaluate(()=>window.shots),0,'Reduced motion should suppress projectiles')
  await tap('pause')
  await tap('retry')
  await turn(0)
  await checkFormation(320,568)
  await checkFormation(667,375)
  await tap('move:guard')
  await turn(1)
  await tap('move:attack')
  await turn(2)
  await tap('target:2')
  await tap('tagMenu')
  await snap('power-break')
  const partner=page.locator('.actions [data-action="partner:1"]')
  assert.match(await partner.innerText(),/Break!/)
  const hp=await enemyHP()
  const dmg=Number((await partner.innerText()).match(/(\d+) DMG/)[1])
  const allyHP=await button('allyTag:1').getAttribute('data-hp')
  await page.emulateMedia({reducedMotion:'no-preference'})
  await partner.tap()
  await turn(3)
  assert.equal((await enemyHP())[2],hp[2]-dmg)
  assert.equal(await page.locator('#player').getAttribute('data-hp'),allyHP)
  assert.equal(await page.locator('#player').getAttribute('data-action'),'switch:1')
  assert.match(await page.locator('.battle-log').innerText(),/Power Break/)
  await page.emulateMedia({reducedMotion:'reduce'})
  // Mock both sides of a room, never contacting a live game service.
  await tap('pause')
  await tap('view:map')
  await page.context().setOffline(false)
  const requests=[]
  const state={teams:[['ember','brook','fern'],['kite','opal','cinder']].map(team=>
    team.map(id=>({id,hp:100,max:100,focus:0}))),turn:0,winner:null,active:[0,0],last:null}
  await page.route('**/functions/v1/duel',async route=>{
    const request=route.request()
    if(request.method()==='OPTIONS')return route.fulfill({status:204,headers:{
      'access-control-allow-origin':'*','access-control-allow-methods':'POST',
      'access-control-allow-headers':'apikey, content-type'}})
    const move=request.postDataJSON()
    if(move.op==='play'){
      requests.push(move.move.type)
      state.turn++
      state.teams[1][0].hp=76
      state.last={me:0,hit:24,type:move.move.type}
    }
    return route.fulfill({headers:{'access-control-allow-origin':'*'},json:{state,code:'TEST0001',me:0,rev:state.turn}})
  })
  await tap('view:duel')
  await tap('room:new')
  await button('play:attack').waitFor()
  await checkFormation(844,390)
  await tap('play:attack')
  await page.locator('#enemy[data-hp="76"]').waitFor()
  assert.deepEqual(requests,['attack'])
  assert.equal(await button('target:1').isDisabled(),true,'PvP keeps the server-authoritative target')
  assert.equal(await button('play:attack').isDisabled(),true)
  await snap('duel')
  assert.deepEqual(errors,[])
  console.log('PASS Six-dragon combat, targeting, focus, switching, restart, four offline mobile layouts and mock PvP')
}
async function main(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,
    args:['--enable-unsafe-swiftshader']})
  try{
    await fs.mkdir(dir,{recursive:true})
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true})
    try{await test(page)}catch(e){
      console.error(await page.locator('body').innerText().catch(()=>''))
      await page.screenshot({path:dir+'/combat-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
