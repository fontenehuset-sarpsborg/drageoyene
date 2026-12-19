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
  const {BALANCE:B,ability,academyAbility,academyPlan,dragon,damage}=await import('../docs/game.mjs')
  const origin='http://127.0.0.1:'+server.address().port
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vindfarerne-save-1')))
  const plan=async(id='ember')=>academyPlan(await save(),id)
  const action=id=>page.locator('[data-action="'+id+'"]').last()
  const tap=id=>action(id).tap()
  const town=id=>page.locator('[data-town="'+id+'"]').first().tap()
  const turn=n=>page.locator('.battle-head').filter({hasText:new RegExp('Turn '+n+'\\b')}).waitFor()
  const move=async(type,n)=>{await tap('move:'+type);await turn(n)}
  const panel=page.locator('.academyPanel')
  const student=panel.getByRole('combobox',{name:'Choose a dragon'})
  const slots=['technique','skill','ultimate']
  const shot=name=>page.screenshot({path:path.join(dir,'academy-'+name+'.png')})
  const enterFromBook=async id=>{
    await tap('view:dragons')
    await tap('inspect:'+id)
    await tap('academy:'+id)
    await panel.waitFor()
  }
  const study=async index=>{
    await tap('lesson:'+index)
    await turn(0)
    assert.ok((await page.locator('.battle-head').innerText()).includes(B.academy.lessons[index].name))
  }
  const finish=async(index,turns)=>{
    await action('returnAcademy').waitFor()
    const result=await plan()
    assert.ok((await page.locator('.lessonResult').innerText()).includes(academyAbility('ember',slots[index],true).name))
    assert.equal(result.best[index],turns)
    assert.equal(result.unlocked[index],true)
    await shot('result-'+index)
    await tap('returnAcademy')
    await panel.waitFor()
  }
  const sizes=onWebKit?[[375,667],[390,664],[390,844],[812,320],[844,390]]:[[320,568],[390,844],[568,320],[667,375],[844,390]]
  async function layouts(view,screens=sizes){
    for(const [width,height] of screens){
      await page.setViewportSize({width,height})
      await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
      await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
      const tag=view+'-'+width+'x'+height
      await shot(tag)
      const issues=await page.evaluate(()=>{
        const problems=[]
        const panel=document.querySelector('.academyPanel')
        const modal=panel?.closest('[role="dialog"]')
        const root=modal||document.querySelector('.combat')
        if(!root)return ['missing academy or combat screen']
        const bounds=root.getBoundingClientRect()
        if(document.documentElement.scrollWidth>innerWidth+1)problems.push('page horizontal overflow')
        if(bounds.left< -1||bounds.top< -1||bounds.right>innerWidth+1||bounds.bottom>innerHeight+1)problems.push('offscreen')
        if(root.scrollWidth>root.clientWidth+1||panel?.scrollWidth>panel?.clientWidth+1)problems.push('horizontal overflow')
        const controls=root.querySelectorAll(modal?'button':'.actions button,.abilityButton,[data-action="pause"]')
        for(const el of controls){
          const r=el.getBoundingClientRect(),id=el.dataset.action
          if(!r.width||!r.height)continue
          if(Math.min(r.width,r.height)<32)problems.push(id+' small touch target')
          if(r.left<bounds.left-1||r.right>bounds.right+1)problems.push(id+' outside panel')
          if(el.scrollWidth>el.clientWidth+1)problems.push(id+' overflow')
          const x=r.x+r.width/2,y=r.y+r.height/2
          // Short screens can scroll inside a dialog.
          if(!el.disabled&&y>bounds.top&&y<bounds.bottom&&!el.contains(document.elementFromPoint(x,y)))problems.push(id+' blocked')
        }
        return problems
      })
      // A landscape Dragon Book is taller than the viewport behind the modal.
      // Only dialog content should move during a scroll.
      if(onWebKit){
        // Mobile WebKit has no mouse wheel. Check scroll locking on both roots.
        if(await page.evaluate(()=>!!document.querySelector('.academyPanel')&&
          [document.body,document.documentElement].some(el=>getComputedStyle(el).overflowY!=='hidden')))
          issues.push('background unlocked')
      }else{
        const top=await page.evaluate(()=>scrollY)
        await page.mouse.move(3,Math.floor(height/2))
        await page.mouse.wheel(0,180)
        await page.waitForTimeout(120)
        if(await page.evaluate(()=>scrollY)!==top)issues.push('background scrolled')
      }
      if(issues.length)errors.push(tag+' '+issues.join(', '))
    }
  }

  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  // Start from a legacy save. Seed only the campaign win required by the shop.
  await page.evaluate(()=>{
    const key='vindfarerne-save-1',s=JSON.parse(localStorage.getItem(key))
    s.clears[0]={medals:3,score:900}
    delete s.academy
    localStorage.setItem(key,JSON.stringify(s))
  })
  // Stop serving the game. Mobile WebKit's network emulation can reject
  // navigation before it reaches an installed service worker.
  if(onWebKit){
    server.close()
    server.closeAllConnections()
  }else await page.context().setOffline(true)
  await page.reload()
  await action('start:1').waitFor()
  const price=B.land.goods[B.academy.building][1],coins=(await save()).coins
  await town('shop:0')
  await town('buy:'+B.academy.building)
  await town('confirm')
  const before=await save()
  assert.equal(before.coins,coins-price)
  await page.locator('.placed [data-kind="'+B.academy.building+'"]').tap()
  await tap('academy')
  await panel.waitFor()
  await layouts('lessons')
  assert.equal(await page.locator('#app').evaluate(el=>el.inert),true)
  assert.ok(await student.evaluate(el=>parseFloat(getComputedStyle(el).fontSize))>=16)
  await page.keyboard.press('Shift+Tab')
  assert.equal(await page.locator('#app').evaluate(el=>el.contains(document.activeElement)),false)
  await page.keyboard.press('Escape')
  await panel.waitFor({state:'hidden'})
  assert.equal(await page.locator('#app').evaluate(el=>el.inert),false)
  assert.equal(await page.evaluate(()=>document.activeElement.dataset.kind),String(B.academy.building))
  await enterFromBook('ember')
  assert.equal((await plan()).earned,0)
  await tap('academyTab:build')
  for(const key of slots)assert.ok(await action('equipAlt:'+key).isDisabled())
  assert.ok(await action('trainStat:power').isDisabled())
  await tap('academyTab:lessons')

  // A failed lesson and a restart must spend nothing.
  await study(1)
  await move('attack',1)
  await tap('move:attack')
  await action('retry').waitFor()
  assert.deepEqual(await save(),before)
  await shot('lesson-failed')
  await tap('retry')
  await turn(0)
  await layouts('interrupt',[[320,568],[568,320]])
  await move('attack',1)
  await tap('move:skill')
  await finish(1,2)
  assert.equal((await plan()).earned,1)

  await study(0)
  await move('guard',1)
  await tap('pause')
  await tap('resume')
  await turn(1)
  await move('guard',2)
  await tap('abilities')
  await tap('move:technique')
  await turn(3)
  await tap('tagMenu')
  await shot('relay')
  await tap('partner:1')
  await finish(0,4)

  await study(2)
  await move('attack',1)
  await move('attack',2)
  await move('guard',3)
  await tap('abilities')
  await tap('move:ultimate')
  await finish(2,4)
  const learned=await plan()
  assert.equal(learned.earned,3)
  assert.equal(learned.free,3)
  const second=await plan('brook')
  assert.equal(second.earned,0)
  assert.deepEqual(second.unlocked,[true,true,true])

  // A preview is private, even when it contains a complete set of changes.
  const unedited=await save()
  await tap('academyTab:build')
  await student.selectOption('brook')
  assert.equal(await student.inputValue(),'brook')
  assert.ok(await action('trainStat:power').isDisabled())
  assert.ok(await action('equipAlt:technique').isEnabled())
  await student.selectOption('ember')
  await tap('trainStat:power')
  await tap('equipAlt:technique')
  assert.ok(await student.isDisabled())
  assert.equal(await action('equipAlt:technique').getAttribute('aria-pressed'),'true')
  await layouts('build')
  assert.deepEqual(await save(),unedited)
  await tap('close')
  assert.deepEqual(await save(),unedited)

  await enterFromBook('ember')
  await tap('academyTab:build')
  for(const key of ['power','vitality','recovery'])await tap('trainStat:'+key)
  for(const key of slots)await tap('equipAlt:'+key)
  await tap('saveAcademy')
  const trained=await plan()
  assert.deepEqual(trained.build,{power:1,vitality:1,recovery:1,technique:true,skill:true,ultimate:true})
  assert.equal(trained.free,0)
  assert.deepEqual(await plan('brook'),second)
  await student.selectOption('brook')
  await tap('equipAlt:technique')
  await tap('saveAcademy')
  const partner=await plan('brook')
  assert.equal(partner.build.technique,true)
  assert.equal(partner.earned,0)
  assert.deepEqual(await plan(),trained)
  await student.selectOption('ember')
  const committed=await save()
  await tap('resetAcademy')
  assert.equal(await action('equipBase:technique').getAttribute('aria-pressed'),'true')
  assert.ok(await action('trainStat:power').isEnabled())
  await tap('resetAcademy')
  assert.equal(await action('equipAlt:technique').getAttribute('aria-pressed'),'true')
  assert.ok(await action('saveAcademy').isDisabled())
  assert.deepEqual(await save(),committed)
  for(const key of Object.keys(before))if(key!=='academy')assert.deepEqual(committed[key],before[key],'Unexpected change in '+key)

  // Verify both equipped previews and a real hit after an offline restart.
  await page.reload()
  await action('start:1').waitFor()
  assert.deepEqual(await save(),committed)
  await tap('start:1')
  await turn(0)
  assert.equal(Number(await action('switch:0').getAttribute('data-hp')),dragon('ember').hp+B.academy.vitality)
  const attack=Number((await action('move:attack').innerText()).match(/(\d+)\s*DMG/)?.[1])
  assert.equal(attack,damage({...dragon('ember'),atk:dragon('ember').atk+B.academy.power},dragon(B.stages[1].foes[0])))
  await move('guard',1)
  await tap('abilities')
  const spells=await page.locator('.abilityPanel').innerText()
  for(const key of slots){
    assert.ok(spells.includes(academyAbility('ember',key,true).name),key+' alternate is missing')
    assert.ok(!spells.includes(ability('ember',key).name),key+' original remains equipped')
  }
  await shot('equipped')
  const predicted=Number((await action('move:technique').innerText()).match(/(\d+)\s*DMG/)?.[1])
  const hp=async()=>Number(await action('target:0').getAttribute('data-hp'))
  const initialHP=await hp()
  await tap('move:technique')
  await turn(2)
  assert.equal(initialHP-await hp(),predicted)
  await tap('pause')
  await tap('view:map')
  await tap('view:online')
  await tap('daily')
  await turn(0)
  assert.equal(Number(await action('switch:0').getAttribute('data-hp')),B.dailyTeam.ember[0])
  assert.ok((await action('move:skill').innerText()).includes(ability('ember','skill').name))
  assert.equal(await action('abilities').count(),0)
  assert.deepEqual(errors,[])
  console.log('PASS Offline Academy shop, three lessons, retry, stats, alternatives, save, campaign and Daily on five layouts')
}
async function main(){
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const browser=onWebKit?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const profile=onWebKit?devices['iPhone 13']:{}
    const page=await browser.newPage({...profile,viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page,dir)}catch(e){
      await page.screenshot({path:dir+'/academy-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    if(server.listening)server.close()
    server.closeAllConnections()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
