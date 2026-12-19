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
  page.on('response',res=>{if(res.url().startsWith(origin+'/')&&res.status()>=400)errors.push(res.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const action=name=>page.locator('[data-action="'+name+'"]').first()
  const tap=name=>action(name).tap()
  const dialog=page.getByRole('dialog')
  const chart=page.locator('.strait')
  const stable=()=>page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  const save=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('vindfarerne-save-1')))
  const capture=async name=>{
    await stable()
    const {width,height}=page.viewportSize(),tag=width+'x'+height+'-'+name
    const issues=await page.evaluate(()=>{
      const problems=[]
      if(document.documentElement.scrollWidth>innerWidth+1)problems.push('page scrolls horizontally')
      const dialog=document.querySelector('.modal')
      if(dialog){
        const r=dialog.getBoundingClientRect()
        if(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1)problems.push('dialog offscreen')
        if(dialog.querySelector('.regionArt')&&dialog.scrollHeight>dialog.clientHeight+1)problems.push('encounter actions below fold')
        if(dialog.scrollWidth>dialog.clientWidth+1)problems.push('dialog content overflow')
      }
      return problems
    })
    if(issues.length)errors.push(tag+' '+issues.join(', '))
    await page.screenshot({path:dir+'/world-'+tag+'.png',timeout:15000})
  }
  const reachable=async selector=>{
    const problem=await action(selector).evaluate(el=>{
      const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2
      const hit=document.elementFromPoint(x,y)
      if(!el.contains(hit))return 'blocked by '+(hit?.dataset.action||hit?.className||'viewport')+' at '+Math.round(x)+','+Math.round(y)
      if(Math.min(r.width,r.height)<30)return 'small touch target'
      return ''
    })
    if(problem)errors.push(page.viewportSize().width+'px '+selector+' '+problem)
  }
  const open=async region=>{
    await tap('region:'+region)
    await stable()
    await capture('region-'+region)
    for(let i=region*4;i<region*4+4;i++)await reachable('node:'+i)
    await reachable('secret:'+region)
  }
  const leave=async()=>{
    await tap('pause')
    await tap('view:map')
    await chart.waitFor()
  }
  const seed=async medals=>{
    await page.evaluate(([points,level])=>{
      const key='vindfarerne-save-1',s=JSON.parse(localStorage.getItem(key))
      s.levels.ember=s.levels.brook=s.levels.fern=level
      s.clears=Object.fromEntries(points.map((n,i)=>[i,{medals:n,score:100+i}]))
      localStorage.setItem(key,JSON.stringify(s))
    },[medals,BALANCE.maxLevel])
    await page.reload()
    await tap('view:map')
    await chart.waitFor()
    await stable()
  }
  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.context().setOffline(true)
  await page.reload()
  await tap('view:map')
  await chart.waitFor()
  await capture('fresh')
  assert.equal(await page.locator('[data-action^="node:"]').count(),12)
  assert.equal(await action('node:0').isEnabled(),true)
  assert.equal(await action('node:1').isEnabled(),false)
  assert.equal(await action('secret:0').isVisible(),false)
  await reachable('node:0')
  await tap('node:0')
  await dialog.locator('[data-action="start:0"]').waitFor()
  await tap('close')
  await seed([3,2])
  assert.equal(await action('secret:0').isVisible(),false)
  await seed([3,3])
  assert.equal(await action('secret:0').isVisible(),true)
  assert.equal(await action('secret:1').isVisible(),false)
  await seed(Array(12).fill(3))
  const prior=await save()
  const arenas=new Set()
  for(const [width,height] of [[844,390],[390,844],[568,320],[320,568]]){
    await page.setViewportSize({width,height})
    await stable()
    for(let r=0;r<3;r++){
      await open(r)
      if(width===844){
        const boss=r*4+3
        await tap('node:'+boss)
        await dialog.locator('[data-action="start:'+boss+'"]').waitFor()
        await capture('boss-info-'+r)
        await tap('start:'+boss)
        await page.locator('.combatant.boss').first().waitFor()
        assert.equal(await page.locator('.combatant').count(),6)
        arenas.add(await page.locator('.formation').evaluate(el=>getComputedStyle(el).backgroundImage))
        await capture('boss-'+r)
        await leave()
      }else if(width===568){
        await tap('node:'+(r*4+3))
        await capture('boss-info-'+r)
        await tap('close')
        await tap('secret:'+r)
        await capture('trial-info-'+r)
        await tap('close')
      }else if(width===390){
        await tap('secret:'+r)
        await dialog.locator('[data-action="trial:'+r+'"]').waitFor()
        await capture('trial-info-'+r)
        await tap('trial:'+r)
        await page.locator('.formation').waitFor()
        const title=await page.locator('.battle-head strong').innerText()
        await capture('trial-'+r)
        await tap('move:guard')
        await page.locator('.battle-head').filter({hasText:'Turn 1'}).waitFor()
        await tap('pause')
        await tap('retry')
        await page.locator('.battle-head').filter({hasText:'Turn 0'}).waitFor()
        assert.equal(await page.locator('.battle-head strong').innerText(),title)
        await leave()
      }
    }
  }
  assert.equal(arenas.size,3,'All three regions have different arena backgrounds')
  const after=await save()
  for(const key of ['clears','team','coins','food','levels','daily'])assert.deepEqual(after[key],prior[key],key+' changed while browsing or abandoning a trial')
  // Win a real trial offline and ensure its reward stays separate from campaign stars.
  await tap('region:0')
  await tap('secret:0')
  await tap('trial:0')
  for(let i=0;i<BALANCE.trials[0].target;i++){
    await page.locator('.battle-head').filter({hasText:'Turn '+i}).waitFor()
    const before=await page.locator('.battle-head').innerText()
    await tap(await action('move:skill').isEnabled()?'move:skill':'move:attack')
    await page.waitForFunction(previous=>document.querySelector('.battle-head')?.innerText!==previous, before)
    if((await save()).trials?.[0])break
  }
  await dialog.waitFor()
  await capture('reward')
  const won=await save()
  assert.equal(won.trials?.[0],true)
  assert.equal(won.coins,prior.coins+BALANCE.trials[0].coins)
  assert.equal(won.food,prior.food+BALANCE.atlas.trialFood)
  assert.deepEqual(won.clears,prior.clears)
  await page.reload()
  await tap('view:map')
  await tap('region:0')
  assert.deepEqual((await save()).trials,won.trials)
  await capture('claimed')
  assert.deepEqual(errors,[])
  console.log('PASS Offline campaign chart, regional navigation, three boss arenas, hidden trials, retry and return')
}
async function main(){
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const page=await browser.newPage({viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
    try{await test(page,dir)}catch(e){
      await page.screenshot({path:dir+'/world-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    server.close()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
