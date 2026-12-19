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
  const origin='http://127.0.0.1:'+server.address().port
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',res=>{
    if(res.url().startsWith(origin+'/')&&res.status()>=400)errors.push(res.url())
  })
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const action=name=>page.locator('[data-action="'+name+'"]').first()
  const tap=name=>action(name).tap()
  const turn=n=>page.locator('.battle-head').filter({hasText:new RegExp('Turn '+n+'\\b')}).waitFor()
  const capture=name=>page.screenshot({path:path.join(dir,'precision-'+name+'.png')})
  const meter=page.locator('.precision')
  const hp=()=>page.locator('.combatant').evaluateAll(rows=>rows.map(el=>Number(el.dataset.hp)))
  const focus=()=>page.locator('.charge').getAttribute('aria-label')
  const applied=page.locator('#enemy .ailment')
  const charge=async()=>{
    await turn(0)
    assert.equal(await action('move:skill').isEnabled(),false)
    await tap('move:guard')
    await turn(1)
    await tap('move:guard')
    await turn(2)
    assert.equal(await action('move:skill').isEnabled(),true)
    assert.equal(await focus(),'2 focus')
  }
  const fresh=async()=>{
    await tap('pause')
    await tap('retry')
    await turn(0)
    assert.equal(await page.locator('.ailment').count(),0,'Retry clears effects')
    await charge()
  }
  // A slow screenshot must not use up the player's 1.5-second input window.
  // Hold only the casts that need a manual action. Auto-release still runs live.
  const hold=async()=>page.clock.pauseAt(new Date(await page.evaluate(()=>Date.now())+3000))
  async function startCast(width,height,manual=false){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    if(manual)await hold()
    await tap('move:skill')
    await action('release').waitFor()
    const problems=await page.evaluate(()=>{
      const issues=[]
      const frame=document.querySelector('.precision')
      const release=document.querySelector('[data-action="release"]')
      const pause=document.querySelector('[data-action="pause"]')
      if(!frame||!release||!pause)return ['missing controls']
      for(const el of [frame,release,pause]){
        const r=el.getBoundingClientRect()
        if(!r.height||!r.width||r.top<-1||r.left<-1||r.bottom>innerHeight+1||r.right>innerWidth+1)
          issues.push([el.dataset.action||el.className,'out of bounds',r.toJSON()])
        if(el===release||el===pause){
          if(!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))
            issues.push([el.dataset.action,'blocked'])
          if(el===release&&Math.min(r.width,r.height)<40)issues.push(['small release target',r.toJSON()])
        }
      }
      if(document.documentElement.scrollWidth>innerWidth+1||document.documentElement.scrollHeight>innerHeight+1)
        issues.push('page scroll')
      return issues
    })
    assert.deepEqual(problems,[],width+'×'+height+' precision control layout')
  }
  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.evaluate(()=>{
    const key='vindfarerne-save-1'
    const s=JSON.parse(localStorage.getItem(key))
    for(let i=0;i<5;i++)s.clears[i]={medals:3,score:100}
    localStorage.setItem(key,JSON.stringify(s))
  })
  await page.context().setOffline(true)
  await page.reload()
  await tap('start:5')
  await charge()

  // A paused cast neither resolves in the background nor spends focus on resume.
  const initial=await hp()
  await page.clock.install()
  await startCast(844,390,true)
  await capture('844x390')
  await tap('pause')
  await page.clock.resume()
  await tap('resume')
  await meter.waitFor({state:'hidden'})
  await turn(2)
  assert.deepEqual(await hp(),initial)
  assert.equal(await focus(),'2 focus')

  // Ignore the meter. Verify a single standard cast against a surviving target.
  const expected=Number((await action('move:skill').innerText()).match(/(\d+)\s*DMG/i)?.[1])
  assert.ok(expected>0,'Missing standard damage preview')
  const before=Number(await action('target:0').getAttribute('data-hp'))
  await startCast(568,320)
  await capture('568x320')
  await turn(3)
  assert.equal(await focus(),'0 focus')
  assert.equal(Number(await action('target:0').getAttribute('data-hp')),before-expected)
  await applied.waitFor()
  assert.match(await applied.innerText(),/Burning/i)
  await capture('burning')

  // A deliberate release keeps the selected foe and cancels the automatic release.
  await fresh()
  await tap('target:2')
  await page.locator('#enemy[data-action="target:2"]').waitFor()
  await startCast(320,568,true)
  await capture('320x568')
  await tap('release')
  await page.clock.resume()
  await turn(3)
  await meter.waitFor({state:'hidden'})
  await page.locator('#enemy[data-action="target:2"] .ailment').waitFor()
  assert.equal(Number(await action('target:0').getAttribute('data-hp')),before)
  assert.equal(await focus(),'0 focus')
  await capture('release')

  // Freeze the browser clock, step through the sweep to the middle of the
  // actual gold band, then release before any more frames can advance it.
  const {BALANCE}=await import('../docs/game.mjs')
  await fresh()
  await hold()
  await action('move:skill').evaluate(button=>button.click())
  const center=await page.locator('.aimTrack').evaluate(track=>{
    const gold=track.querySelector('.aimGold').getBoundingClientRect()
    const rail=track.getBoundingClientRect()
    return (gold.x+gold.width/2-rail.x)/rail.width
  })
  await page.clock.runFor(Math.round(BALANCE.precision.sweepMs*center)+16)
  await action('release').evaluate(button=>{
    const needle=button.querySelector('.needle').getBoundingClientRect()
    const gold=button.querySelector('.aimGold').getBoundingClientRect()
    const x=needle.x+needle.width/2
    if(x<gold.left||x>gold.right)throw Error('Marker missed the gold band')
    button.click()
  })
  await page.clock.resume()
  await page.locator('.skillFlash').filter({hasText:'Perfect!'}).waitFor()
  await capture('perfect')
  await turn(3)
  const perfect=before-Number(await action('target:0').getAttribute('data-hp'))
  assert.ok(perfect>expected,'Perfect cast must deal more damage than auto-cast')
  assert.equal(await focus(),'0 focus')

  const checkBypass=async()=>{
    await page.evaluate(()=>{
      window.meters=0
      window.meterObserver=new MutationObserver(records=>{
        for(const row of records)for(const el of row.addedNodes)
          if(el.matches?.('.precision')||el.querySelector?.('.precision'))window.meters++
      })
      window.meterObserver.observe(document.body,{childList:true,subtree:true})
    })
    await tap('move:skill')
    await turn(3)
    await applied.waitFor()
    assert.equal(await page.evaluate(()=>{window.meterObserver.disconnect();return window.meters}),0)
    assert.equal(before-Number(await action('target:0').getAttribute('data-hp')),expected)
  }
  // Turning off timing is a persistent choice, with full normal damage.
  await tap('pause')
  assert.match(await action('toggleTiming').innerText(),/Timing on/i)
  await tap('toggleTiming')
  assert.match(await action('toggleTiming').innerText(),/Timing off/i)
  await page.reload()
  await tap('start:5')
  await charge()
  await tap('pause')
  assert.match(await action('toggleTiming').innerText(),/Timing off/i)
  await tap('resume')
  await checkBypass()

  // Restore timing, then confirm that reduced motion bypasses it independently.
  await tap('pause')
  await tap('toggleTiming')
  assert.match(await action('toggleTiming').innerText(),/Timing on/i)
  await tap('resume')
  await page.emulateMedia({reducedMotion:'reduce'})
  await fresh()
  await checkBypass()
  assert.deepEqual(errors,[])
  console.log('PASS Offline precision hit ('+perfect+' vs '+expected+' DMG), interruption, Burning, persistent toggle and reduced motion across three layouts')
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
      await page.screenshot({path:dir+'/precision-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
