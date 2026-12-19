// Exercise the checked-in PWA from an isolated origin without a real account.
// Run with node qa/identity-mobile.cjs or QA_BROWSER=webkit node qa/identity-mobile.cjs.
// QA_MOTION=1 also checks animated WebGL portraits in Chromium.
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
  const {BALANCE:B,startWild,hatch,rename,startPair,personalStats}=await import('../docs/game.mjs')
  const {initialize}=await import('../docs/land.mjs')
  const key='vindfarerne-save-1',errors=[]
  const origin='http://127.0.0.1:'+server.address().port
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.url().startsWith(origin+'/')&&r.status()>=400)errors.push(r.url())})
  await page.context().route('https://**/*',route=>route.abort())
  page.setDefaultTimeout(15000)
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const action=id=>page.locator('[data-action="'+id+'"]').last()
  const tap=id=>action(id).tap()
  const dialog=page.getByRole('dialog')
  const profiles=B.identity.species
  async function growth(id){
    const d=profiles[id]
    const panel=dialog.locator('.identityPanel')
    assert.equal(await panel.locator('.roleBadge').innerText(),d.role)
    assert.deepEqual(await panel.locator('.identityGrowth .nativeBar b').allInnerTexts(),
      [d.hp+' HP','+'+d.hpStep,d.atk+' ATK','+'+d.atkStep])
  }
  const sizes=[[320,568],[390,844],[568,320],[667,375],[844,390]]
  async function resize([width,height]){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
    if(onWebKit)await page.waitForTimeout(550)
  }
  async function layout(name,selector){
    const {width,height}=page.viewportSize(),tag=name+'-'+width+'x'+height
    const root=page.locator(selector)
    await root.waitFor()
    await page.screenshot({path:path.join(dir,'identity-'+tag+'.png'),scale:'css'})
    const issues=await root.evaluate(panel=>{
      const failures=[]
      const modal=panel.closest('[role=dialog]')
      if(modal&&!modal.contains(document.activeElement))failures.push('keyboard focus outside dialog')
      if(document.documentElement.scrollWidth>innerWidth+1)failures.push('page overflow')
      const bounds=modal?.getBoundingClientRect()||{left:0,right:innerWidth}
      if(bounds.left< -1||bounds.right>innerWidth+1)failures.push('dialog outside viewport')
      const columns='.roleBadge,.passiveName,.identityGrowth,.identityPanel,.identityDuel,.dragon-card,.unitTag,.codexContent'
      for(const node of [modal,panel,...panel.querySelectorAll(columns)]){
        if(!node)continue
        const r=node.getBoundingClientRect()
        if(node.scrollWidth>node.clientWidth+1)failures.push(node.className+' overflow')
        if(r.width&&(r.left<bounds.left-1||r.right>bounds.right+1))failures.push(node.className+' clipped')
      }
      for(const row of panel.querySelectorAll('.identityGrowth .nativeBar')){
        const meter=row.querySelector('i')
        if(meter.clientWidth<50)failures.push('growth bars squeezed')
        if(row.scrollHeight>row.clientHeight+1)failures.push('growth numbers clipped')
      }
      if(panel.matches('.combat')){
        for(const el of panel.querySelectorAll('.combatant,.actions button,.abilityButton')){
          const r=el.getBoundingClientRect(),id=el.dataset.action
          if(Math.min(r.width,r.height)<32)failures.push(id+' too small')
          if(!el.disabled&&!el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)))failures.push(id+' blocked')
        }
        for(const fighter of panel.querySelectorAll('.combatant')){
          const glyph=fighter.querySelector('.roleGlyph')?.getBoundingClientRect()
          if(!glyph||Math.min(glyph.width,glyph.height)<10||glyph.left<0||glyph.right>innerWidth||glyph.top<0||glyph.bottom>innerHeight)
            failures.push(fighter.dataset.action+' role icon missing or clipped')
        }
      }
      return [...new Set(failures)]
    })
    if(issues.length)errors.push(tag+' '+issues.join(', '))
  }

  // In the optional WebGL pass, sample two different poses in the actual
  // on-screen canvas. A static first-frame fallback must not pass this test.
  async function animatedPortrait(selector){
    await page.waitForFunction(selector=>{
      const canvas=document.querySelector(selector)
      if(!canvas||canvas.width!==420||canvas.height!==420)return false
      const pixels=canvas.getContext('2d').getImageData(0,0,420,420).data
      let hash=0,visible=0
      for(let i=3;i<pixels.length;i+=148){
        if(pixels[i]>127)visible++
        hash=(Math.imul(hash,31)+pixels[i])|0
      }
      if(visible<150)return false
      if(canvas.dataset.sample===undefined)canvas.dataset.sample=String(hash)
      return canvas.dataset.sample!==String(hash)
    },selector)
  }

  const now=Date.parse('2026-12-28T12:00:00Z')
  await page.clock.setFixedTime(new Date(now))
  await page.goto(origin+'/')
  await action('start:0').waitFor()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  const initial=await save()
  if(onWebKit){
    server.close()
    server.closeAllConnections()
  }else await page.context().setOffline(true)
  await page.reload()

  // Compare the 64-pixel alpha masks. Color swaps cannot count as new silhouettes.
  const masks=await page.evaluate(async()=>{
    const {portraits,portraitImage,poseRect}=await import('./atlas.mjs')
    const {anatomy}=await import('./traits.mjs')
    const c=document.createElement('canvas')
    c.width=c.height=64
    const ctx=c.getContext('2d',{willReadFrequently:true})
    const masks=new Set(),failures=[]
    for(const id of Object.keys(portraits))for(const age of [0,1,2]){
      const rect=poseRect(id,age)
      const [x,y,w,h]=rect
      const source=await portraitImage(id,age)
      // Sample the original atlas, before downscaling or adding ornaments.
      const body=anatomy(id,rect)
      if(body.age!==age)failures.push([id,age,'wrong rig'])
      for(const [anchor,key] of [['head','h'],['shoulder','w'],['tail','t']]){
        const u=Math.round(body[key+'x']*w),v=Math.round(body[key+'y']*h)
        ctx.clearRect(0,0,1,1)
        ctx.drawImage(source,x+u,y+v,1,1,0,0,1,1)
        const alpha=ctx.getImageData(0,0,1,1).data[3]
        if(!(u>=0&&u<w&&v>=0&&v<h&&alpha>=128))failures.push([id,age,anchor,u,v,alpha])
      }
      ctx.clearRect(0,0,64,64)
      ctx.drawImage(source,x,y,w,h,0,0,64,64)
      const pixels=ctx.getImageData(0,0,64,64).data
      let visible=0,mask=''
      for(let i=3;i<pixels.length;i+=4){
        const filled=Number(pixels[i]>=128)
        visible+=filled
        mask+=filled
      }
      if(visible<200||visible>3700||masks.has(mask))failures.push([id,age,visible])
      masks.add(mask)
    }
    return {count:masks.size,failures}
  })
  assert.deepEqual(masks,{count:B.dragons.length*3,failures:[]})
  console.log('PASS',masks.count,'distinct offline growth portraits at 64px and',masks.count*3,'rig anchors')

  await tap('view:dragons')
  const cards=page.locator('.dragon-card:not(.locked)')
  const badge=id=>page.locator('.dragon-card').filter({has:action('inspect:'+id)}).locator('.roleBadge')
  const passive=()=>dialog.locator('.identityPanel .passiveName').innerText()
  assert.equal(await cards.count(),3)
  for(const id of ['ember','brook','fern'])assert.ok((await badge(id).innerText()).includes(profiles[id].role))
  await tap('inspect:ember')
  if(process.env.QA_MOTION)await animatedPortrait('.specimen .displayPet canvas')
  const ember=await passive()
  assert.equal(ember,profiles.ember.passive.name)
  await growth('ember')
  await tap('close')
  await tap('codex')
  await tap('codexEntry:ember')
  assert.equal(await passive(),ember)
  await growth('ember')
  for(const size of sizes){
    await resize(size)
    await layout('collection','.codexPanel')
  }
  await page.keyboard.press('Escape')
  assert.ok(await action('codex').evaluate(el=>document.activeElement===el))
  await tap('view:home')
  await tap('start:0')
  const units=await page.locator('.combat .combatant').evaluateAll(fighters=>fighters.map(f=>[
    f.querySelector('canvas').dataset.dragon,f.querySelector('.roleGlyph')?.getAttribute('aria-label')
  ]))
  assert.equal(units.length,6)
  for(const [id,role] of units)assert.equal(role,profiles[id].role,id+' should announce the correct combat role')
  for(const size of sizes){
    await resize(size)
    await layout('field','.combat')
    await tap('abilities')
    await layout('duel','.abilityPanel')
    const names=await dialog.locator('.identityDuel .passiveName').allInnerTexts()
    assert.deepEqual(names,[ember,profiles.brook.passive.name])
    await page.keyboard.press('Escape')
    assert.ok(await action('abilities').evaluate(el=>document.activeElement===el))
  }
  await tap('target:1')
  await action('abilities').press('Enter')
  await dialog.locator('.identityDuel').waitFor()
  const aimed=await dialog.locator('.identityDuel .passiveName').allInnerTexts()
  await tap('close')
  await tap('pause')
  await tap('view:map')
  await tap('view:dragons')
  await tap('inspect:fern')
  assert.deepEqual(aimed,[ember,await passive()],'The ability panel must follow a changed target')
  await tap('close')
  assert.deepEqual(await save(),initial)

  // Restore a v30 profile with an adult Wild Galespark, pending egg,
  // Academy training, spent skill points and previously claimed rewards.
  const old={...structuredClone(initial),high:1234,coins:745,food:95,
    clears:Object.fromEntries(B.stages.map((_,i)=>[i,{medals:3,score:3000+i}])),
    collection:{claimed:['first']},favorites:['kite'],journey:{worn:'pilot'}}
  assert.ok(startWild(old,['kite','brook'],now-3600000,()=>0))
  const wild=old.egg
  assert.ok(hatch(old,wild,now))
  assert.ok(rename(old,wild,'Bright Storm & Flash'))
  old.levels[wild]=5
  old.mastery={[wild]:{wing:3,scale:0,fang:1}}
  old.academy={[wild]:{best:[4,2,4],build:{power:2,vitality:1,recovery:0,technique:false,skill:true,ultimate:false}}}
  assert.ok(startPair(old,'sunroot',now))
  initialize(old)
  delete old.growthVersion
  const upgraded={...old,growthVersion:3,levels:{...old.levels,[wild]:15}}
  await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,old])
  await page.reload()
  await tap('view:dragons')
  assert.deepEqual(await save(),upgraded,'The old Wild dragon should retain its build at the new adult level')
  await resize(sizes[0])
  const seals=new Set()
  for(const role of Object.keys(B.identity.roles)){
    await tap('filter:'+role)
    const selected=action('filter:'+role)
    assert.ok(await selected.evaluate(button=>{
      const r=button.getBoundingClientRect()
      return button.classList.contains('primary')&&r.width>=32&&r.height>=32&&r.left>=0&&r.right<=innerWidth&&
        button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
    }),role+' must be visible and tappable on a 320px phone')
    const shape=await selected.locator('.roleGlyph path').getAttribute('d')
    assert.ok(shape&&!seals.has(shape),role+' needs a distinct icon')
    seals.add(shape)
    const ids=await page.locator('.dragon-card .illustration canvas').evaluateAll(nodes=>nodes.map(c=>c.dataset.dragon))
    const expected=[wild.split('~')[0],...B.dragons.map(d=>d.id)].filter(id=>profiles[id].role===role)
    assert.deepEqual(ids.sort(),expected.sort(),role+' must match the full roster, including Wild and locked cards')
    const labels=await cards.locator('.roleBadge').allInnerTexts()
    assert.ok(labels.every(label=>label.includes(role)),role+' filter returned a different role')
  }
  await tap('filter:Assassin')
  assert.equal(await cards.count(),2)
  await tap('inspect:kite')
  const trait=await passive()
  assert.equal(trait,profiles.kite.passive.name)
  await tap('close')
  await tap('inspect:'+wild)
  if(process.env.QA_MOTION)await animatedPortrait('.specimen .displayPet canvas')
  assert.equal(await passive(),trait)
  await growth('kite')
  assert.match(await dialog.innerText(),/Bright Storm & Flash/)
  const {hp,atk}=personalStats(upgraded,wild)
  assert.ok((await dialog.innerText()).includes(hp+' HP')&&(await dialog.innerText()).includes(atk+' ATK'))
  await tap('close')
  for(const size of sizes){
    await resize(size)
    await layout('assassins','.library')
    await tap('inspect:'+wild)
    await dialog.locator('.identityPanel').scrollIntoViewIfNeeded()
    await layout('wild','.specimen')
    await tap('close')
  }
  assert.deepEqual(await save(),upgraded,'Viewing identity must preserve the migrated save')
  assert.deepEqual(errors,[])
  console.log('PASS Role filters, Wild builds, target previews, keyboard focus, legacy save and five mobile layouts')
}
async function main(){
  const dir=process.env.QA_DIR||'qa-results'
  await fs.mkdir(dir,{recursive:true})
  const browser=onWebKit?await webkit.launch():await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const profile=onWebKit?devices['iPhone 13']:{}
    const page=await browser.newPage({...profile,deviceScaleFactor:1,viewport:{width:844,height:390},isMobile:true,hasTouch:true,reducedMotion:process.env.QA_MOTION?'no-preference':'reduce'})
    try{await test(page,dir)}catch(e){
      await page.screenshot({path:dir+'/identity-failure.png',timeout:5000}).catch(()=>{})
      throw e
    }
  }finally{
    await browser.close()
    if(server.listening)server.close()
    server.closeAllConnections()
  }
}
main().catch(e=>{console.error(e);process.exitCode=1})
