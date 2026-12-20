// Standalone: node qa/arena-mobile.cjs, or QA_BROWSER=webkit node qa/arena-mobile.cjs.
// Studio QA calls runArena(browser) after the earlier labs on a new origin.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const http=require('node:http')
const {chromium,webkit}=require('playwright')
const docs=path.resolve(__dirname,'../docs')
const scope='/drageoyene/docs/'
const output=process.env.QA_DIR||'qa-results'
const sizes=[[320,568],[568,320],[667,375],[844,390],[1024,768],[390,844]]
const mime={html:'text/html',js:'text/javascript',mjs:'text/javascript',css:'text/css',
  webp:'image/webp',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2',json:'application/json'}
const home=['ember','brook','voltclaw']
const unit=(side,i)=>'button[data-'+(side?'rival':'friend')+'="'+i+'"]'
const spell=name=>'button[data-move="'+name+'"]'

async function host(){
  let online=true
  const server=http.createServer(async(req,res)=>{
    if(!online)return res.writeHead(503).end()
    try{
      const url=new URL(req.url,'http://localhost').pathname
      if(!url.startsWith(scope)||req.method!=='GET')throw Error()
      const file=url.slice(scope.length)+(url.endsWith('/')?'index.html':'')
      if(file==='seed')return res.writeHead(200,{'Content-Type':mime.html}).end('<!doctype html>')
      const ext=file.split('.').pop()
      if(!/^[\w./-]+$/.test(file)||file.includes('..')||!Object.hasOwn(mime,ext))throw Error()
      const bytes=await fs.readFile(path.join(docs,file))
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(bytes)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  return {base:'http://127.0.0.1:'+server.address().port+scope,offline(){online=false},
    close(){server.close();server.closeAllConnections()}}
}

// Check the browser's actual hit-test results, including after orientation changes.
function inspectLayout(){
  const errors=[]
  const dialog=document.querySelector('dialog[open]')
  const root=dialog||document.body
  const html=document.documentElement
  if(html.scrollWidth>innerWidth+1||html.scrollHeight>innerHeight+1)errors.push('page overflow')
  if(dialog){
    const r=dialog.getBoundingClientRect()
    if(r.top< -1||r.bottom>innerHeight+1||r.left< -1||r.right>innerWidth+1)errors.push('dialog clipped')
    if(dialog.scrollWidth>dialog.clientWidth+1)errors.push('dialog scrolls horizontally')
  }
  for(const el of root.querySelectorAll('button,a[href]')){
    const r=el.getBoundingClientRect()
    if(!r.width||!r.height||getComputedStyle(el).visibility==='hidden')continue
    const label=el.getAttribute('aria-label')||el.getAttribute('aria-labelledby')||el.textContent.trim()
    const name=el.id||el.dataset.move||label||el.outerHTML.slice(0,60)
    if(!label)errors.push(name+' unnamed')
    if(Math.min(r.width,r.height)<43.9)errors.push(name+' below 44px')
    const x=r.left+r.width/2,y=r.top+r.height/2
    // Offscreen cards are allowed in scrollable lists. Uncovered rows must be usable.
    if(dialog){
      let outside=false
      for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){
        if(getComputedStyle(p).overflowY==='visible'&&getComputedStyle(p).overflowX==='visible')continue
        const a=p.getBoundingClientRect()
        if(x<a.left||x>a.right||y<a.top||y>a.bottom)outside=true
      }
      if(outside)continue
    }
    if(r.left< -1||r.right>innerWidth+1||r.top< -1||r.bottom>innerHeight+1)errors.push(name+' clipped')
    const hit=document.elementFromPoint(x,y)
    if(!el.disabled&&!el.contains(hit))errors.push(name+' under '+(hit?.id||hit?.tagName))
  }
  return errors
}

async function runArena(browser){
  const {start,preview,ids,intent}=await import('../docs/lab/arena/rules.mjs')
  const {newNest,hatch}=await import('../docs/lab/bloodline/nest.mjs')
  const {book}=await import('../docs/lab/bloodline/book.mjs')
  const saves={'vindfarerne-save-1':'{"coins":7261}','vindfarerne-save-1:account':'{"food":339}',
    'tidehaven-sky':'Rain','windfarers-bloodline-v2':JSON.stringify(hatch(newNest(),1,3))}
  const engine=browser.browserType().name()
  await fs.mkdir(output,{recursive:true})
  const server=await host()
  const url=server.base+'lab/arena/'
  const ctx=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,
    deviceScaleFactor:1,reducedMotion:'reduce'})
  const issues=[]
  async function open(){
    const p=await ctx.newPage()
    p.setDefaultTimeout(16000)
    p.on('pageerror',e=>issues.push(e.message))
    p.on('response',r=>{if(r.status()>=400)issues.push(r.status()+' '+r.url())})
    return p
  }
  let page=await open()
  const tap=selector=>page.locator(selector).tap()
  // Chromium sometimes follows touch pointerup with click(detail=0), just
  // like keyboard activation. Replaying it makes double taps reproducible.
  const touchClick=selector=>page.locator(selector).evaluate(b=>{
    b.dispatchEvent(new PointerEvent('click',{pointerType:'touch',detail:0,bubbles:true}))
  })
  const state=()=>page.evaluate(()=>({...document.body.dataset}))
  const shot=name=>page.screenshot({path:path.join(output,'arena-'+engine+'-'+name+'.png'),scale:'css'})
  const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
  const ready=turn=>page.waitForFunction(turn=>{
    const d=document.body.dataset
    return d.ready==='true'&&d.turn===String(turn)&&d.phase==='ready'
  },turn)
  async function check(name){
    await settle()
    issues.push(...(await page.evaluate(inspectLayout)).map(e=>name+' '+e))
    await shot(name)
  }
  async function resize(width,height){
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await settle()
  }
  async function centre(selector){
    const r=await page.locator(selector).boundingBox()
    assert.ok(r?.width&&r.height,'No hit area for '+selector)
    return {x:r.x+r.width/2,y:r.y+r.height/2}
  }
  // Chromium drives the native touch recognizer including touchcancel. WebKit
  // runs pointer capture with a real mouse and independently tests touch taps.
  let cdp=null
  async function press(move){
    let a=await centre(spell(move))
    const touch=(type,p)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p?[p]:[]})
    if(cdp)await touch('touchStart',a)
    else{
      await page.mouse.move(a.x,a.y)
      await page.mouse.down()
    }
    return {
      async over(to){
        const b=typeof to==='string'?await centre(to):to
        if(cdp){
          for(let i=1;i<=4;i++)await touch('touchMove',{x:a.x+(b.x-a.x)*i/4,y:a.y+(b.y-a.y)*i/4})
        }else await page.mouse.move(b.x,b.y,{steps:4})
        a=b
      },
      async release(cancel=false){
        if(cdp){
          // Release a stationary finger, avoiding the native high-speed fling gesture.
          await page.waitForTimeout(100)
          await touch(cancel?'touchCancel':'touchEnd')
        }else{
          if(cancel)await page.keyboard.press('Escape')
          await page.mouse.up()
        }
      }
    }
  }
  async function drag(move,to,cancel=false){
    const pointer=await press(move)
    await pointer.over(to)
    await pointer.release(cancel)
  }
  // Read the painted stripes as well as their numeric labels. A cancelled
  // gesture must restore the previous spell, target, forecast and focus.
  const snapshot=()=>page.evaluate(()=>({
    state:{...document.body.dataset},
    cards:Array.from(document.querySelectorAll('.fighter'),b=>[
      b.getAttribute('aria-label'),b.dataset.impact,b.dataset.loss,b.dataset.gain,b.dataset.factor,b.dataset.critical,
      b.querySelectorAll('.focus .on').length,b.innerText
    ]),
    forecast:document.getElementById('forecast').innerText
  }))
  async function targeting(s,actor,move,target=null){
    await settle()
    const compare=target===null
    const d=await state()
    assert.equal(d.aim,compare?'compare':'target')
    assert.equal(d.turn,String(s.turn))
    assert.equal(d.phase,'ready')
    const cards=await page.locator('button[data-rival]').evaluateAll(buttons=>buttons.map(b=>{
      const bar=b.querySelector('.hp span')
      const width=el=>el?.getBoundingClientRect().width||0
      const stripe=width(bar.querySelector('.loss'))-width(bar.querySelector('i'))
      const factor=b.querySelector('.tag .factor')
      const rect=factor?.getBoundingClientRect()
      return {impact:b.dataset.impact,loss:b.dataset.loss,factor:b.dataset.factor,
        critical:b.dataset.critical==='true',badge:/CRIT/.test(b.innerText),
        tag:b.querySelector('.tag').innerText,number:b.querySelector('.hp b').innerText,
        stripe:Math.max(0,stripe)/width(bar),multiplier:factor?.innerText,
        visible:!!rect?.width&&!!rect.height&&rect.left>=0&&rect.right<=innerWidth&&rect.top>=0&&rect.bottom<=innerHeight}
    }))
    const beat=i=>preview(s,{actor,move,target:target??i}).beats[0]
    for(const [i,u] of s.teams[1].entries()){
      const card=cards[i],loss=u.hp-beat(i).after.teams[1][i].hp
      const label=u.id+' '+move+' '+(compare?'comparison':'target '+target)
      assert.equal(card.loss,String(loss),label+' preview damage')
      assert.equal(Math.round(card.stripe*u.max),loss,label+' projected HP bar')
      if(!loss)continue
      assert.equal(card.impact,compare?'option':target===i?'primary':'secondary',label+' effect')
      assert.match(card.number,new RegExp('[−-]'+loss+'$'),label+' displayed damage')
      assert.ok(card.visible,label+' multiplier hidden or clipped')
      assert.equal(Number(card.multiplier.replace(/[^0-9.]/g,'')),Number(card.factor),label+' multiplier')
    }
    return cards
  }
  function criticalOnly(cards,primary=-1){
    for(const [i,card] of cards.entries()){
      assert.equal(card.critical,i===primary,'Wrong critical target on rival '+i)
      assert.equal(card.badge,i===primary,'Missing or stale CRIT badge on rival '+i)
    }
  }
  async function firePreview(s){
    const before=await snapshot()
    assert.equal(before.state.aim,'idle')
    const pointer=await press('skill')
    const rivals=await targeting(s,0,'skill')
    assert.deepEqual(rivals.map(c=>Number(c.factor)),[1.45,1,.76],'Fire bonus, neutral and resistance')
    assert.deepEqual(rivals.map(c=>Number(c.loss)),[41,31,26],'Fire preview must include defensive passives')
    await check('fire-hold-'+before.state.mode)
    for(const target of [0,2]){
      await pointer.over(unit(1,target))
      const cards=await targeting(s,0,'skill',target)
      for(const [i,other] of cards.entries())if(i!==target){
        assert.equal(other.impact,'none','Stale marker on a rival outside the attack')
        assert.ok(!other.visible&&!Number(other.loss),'Stale damage on a rival outside the attack')
      }
    }
    await pointer.release(true)
    await settle()
    assert.deepEqual(await snapshot(),before,'Cancelled aim left a stale preview')
    await drag('skill',unit(0,2))
    await settle()
    assert.deepEqual(await snapshot(),before,'Release over an ally changed the turn')
    const still=await press('skill')
    await settle()
    await still.release()
    await targeting(s,0,'skill',0)
    assert.equal((await state()).move,'skill','Stationary release selects without casting')
    await tap(spell('attack'))
  }
  async function healingPreview(s){
    const before=await snapshot()
    const cast=preview(s,{actor:1,move:'skill',target:1}).beats[0]
    const gain=cast.after.teams[0][1].hp-s.teams[0][1].hp
    assert.equal(gain,14)
    const pointer=await press('skill')
    await pointer.over(unit(1,1))
    await targeting(s,1,'skill',1)
    const caster=page.locator(unit(0,1))
    assert.equal(await caster.getAttribute('data-impact'),'support')
    assert.equal(await caster.getAttribute('data-gain'),String(gain))
    assert.equal(await caster.locator('.hp b').innerText(),'+'+gain)
    await check('healing-aim')
    await pointer.release(true)
    await settle()
    assert.deepEqual(await snapshot(),before,'Cancelled heal changed the next move')
  }
  async function checkSaves(){
    const actual=await page.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(saves))
    assert.deepEqual(actual,saves,'Arena modified the campaign or Dragon Book')
  }
  async function board(expected){
    const actual=await page.evaluate(()=>{
      const buttons=[]
      for(const side of ['friend','rival']){
        buttons.push([0,1,2].map(i=>{
          const el=document.querySelector('button[data-'+side+'="'+i+'"]')
          if(!el||el.disabled||!el.offsetWidth||getComputedStyle(el).visibility==='hidden')return null
          return {label:el.getAttribute('aria-label'),focus:el.querySelectorAll('.focus .on').length}
        }))
      }
      return buttons
    })
    for(const side of [0,1])for(const [i,u] of expected.teams[side].entries()){
      const card=actual[side][i]
      if(!u.hp)assert.equal(card,null,'KO remains targetable')
      else{
        const label=card?.label
        assert.ok(label?.includes(book[u.id].name),u.id+' not on field. Found '+label)
        assert.ok(label.includes(u.hp+' / '+u.max+' HP'),'Wrong HP for '+u.id+' on turn '+expected.turn+' · '+label)
        assert.equal(card.focus,u.focus,'Wrong focus for '+u.id+' on turn '+expected.turn)
      }
    }
  }
  // Isolate the actual composited actor layer. Accessible names and bars
  // can all be correct while a failed shader leaves an empty perch.
  async function painted(){
    const bytes=await page.screenshot({scale:'css',style:
      '#board>*:not(#scene),#scene>*:not(#actors){visibility:hidden!important}'+
      'body,#board,#scene{background:#ff00ff!important}'})
    const coverage=await page.evaluate(async data=>{
      const image=new Image()
      image.src='data:image/png;base64,'+data
      await image.decode()
      const c=document.createElement('canvas')
      c.width=c.height=48
      const g=c.getContext('2d',{willReadFrequently:true})
      return Array.from(document.querySelectorAll('button[data-friend],button[data-rival]'),button=>{
        const r=button.getBoundingClientRect()
        g.drawImage(image,r.x,r.y,r.width,r.height,0,0,48,48)
        const pixels=g.getImageData(0,0,48,48).data
        let body=0
        for(let i=0;i<pixels.length;i+=4){
          if(pixels[i]<220||pixels[i+1]>30||pixels[i+2]<220)body++
        }
        return body/(48*48)
      })
    },bytes.toString('base64'))
    assert.equal(coverage.length,6)
    assert.ok(coverage.every(v=>v>.08&&v<.95),'Missing actor or opaque canvas '+coverage)
  }
  async function take(s,actor,move,target,gesture=false){
    const forecast=preview(s,{actor,move,target})
    assert.ok(forecast,'illegal scripted move')
    const side=forecast.beats[0].targetSide
    const recipient=unit(side,target)
    if(+(await state()).actor!==actor)await tap(unit(0,actor))
    assert.equal((await state()).actor,String(actor))
    if(gesture)await drag(move,recipient)
    else{
      await tap(spell(move))
      assert.equal((await state()).move,move,'Tap should select '+move+' exactly once')
      if(!side||+(await state()).target!==target)await tap(recipient)
      const selected=await state()
      assert.equal(selected.move,move)
      assert.equal(selected.actor,String(actor))
      assert.equal(selected.side,String(side))
      assert.equal(selected.target,String(target))
      assert.equal(await page.locator(spell(move)).getAttribute('aria-pressed'),'true')
      assert.equal(await page.locator(recipient).getAttribute(side?'aria-pressed':'data-main'),'true')
      await tap('#commit')
    }
    return outcome(forecast)
  }
  async function outcome(forecast){
    const next=forecast.after
    if(next.winner===null){
      await ready(next.turn)
      await board(next)
      const d=await state()
      assert.equal(d.move,'attack')
      assert.ok(next.teams[0][+d.actor]?.hp,'Next actor already knocked out')
      assert.ok(next.teams[1][+d.target]?.hp,'Next target already knocked out')
    }else{
      await page.waitForSelector('#result[open]')
      assert.equal((await state()).phase,'ended')
      assert.equal(await page.locator('#ending').textContent(),['Victory!','Defeat','Draw'][next.winner])
    }
    return next
  }
  async function cooldown(value){
    const button=page.locator(spell('signature'))
    assert.equal(await button.getAttribute('aria-disabled'),String(!!value))
    if(value){
      assert.equal(await button.getAttribute('data-cooldown'),String(value))
      assert.ok((await button.innerText()).includes(String(value)),'Missing visible recharge count')
    }
  }
  async function healingRain(s){
    // Two wounded allies: compare the healer with the reserve and move the
    // same pointer back onto a rival. Invalid release must spend nothing.
    const source=1
    await tap(unit(0,source))
    const plan=target=>preview(s,{actor:source,move:'signature',target})
    const before=await snapshot()
    const pointer=await press('signature')
    await settle()
    assert.equal((await state()).aim,'compare')
    assert.equal(await page.locator('[data-friend][data-impact=option]').count(),3)
    assert.equal(await page.locator('[data-rival][data-impact=option]').count(),0)
    for(const target of [source,2]){
      await pointer.over(unit(0,target))
      await settle()
      const card=page.locator(unit(0,target))
      const hit=plan(target).beats[0]
      assert.equal(hit.targetSide,0)
      const amount=hit.after.teams[0][target].hp-s.teams[0][target].hp
      assert.ok(amount>0)
      assert.equal(await page.locator('[data-friend][data-main=true]').count(),1)
      assert.equal(await card.getAttribute('data-main'),'true')
      assert.equal(await card.getAttribute('data-impact'),'support')
      assert.equal(await card.locator('.hp b').innerText(),'+'+amount)
      const gains=await page.locator('button[data-friend]').evaluateAll(team=>team.map(b=>{
        const bar=b.querySelector('.hp span')
        const stripe=bar.querySelector('.heal')
        const width=el=>el.getBoundingClientRect().width
        return stripe?(width(stripe)-width(bar.querySelector('i')))/width(bar):0
      }))
      for(const [i,u] of s.teams[0].entries())
        assert.equal(Math.round(gains[i]*u.max),hit.after.teams[0][i].hp-u.hp,'Healing Rain preview for '+u.id)
    }
    await check('rain-reserve')
    await pointer.over(unit(1,2))
    await pointer.release()
    await settle()
    assert.deepEqual(await snapshot(),before,'Dropped heal on a rival')
    // Tap a reserve, then the caster. Neither tap may swap the acting unit
    // or open the detail dialog while selecting an ally for a spell.
    await tap(spell('signature'))
    await touchClick(spell('signature'))
    assert.equal((await state()).move,'signature','Compatibility click cancelled Healing Rain')
    for(const target of [2,source]){
      await tap(unit(0,target))
      const d=await state()
      assert.deepEqual([d.actor,d.side,d.target,d.move],['1','0',String(target),'signature'])
      assert.equal(await page.locator('dialog[open]').count(),0)
    }
    await tap('#commit')
    s=await outcome(plan(source))
    await cooldown(2)
    s=await take(s,source,'attack',0)
    await cooldown(1)
    const locked=await snapshot()
    const point=await centre(spell('signature'))
    await page.touchscreen.tap(point.x,point.y)
    assert.deepEqual(await snapshot(),locked,'Recharging signature changed the selection')
    s=await take(s,source,'attack',0)
    await cooldown(0)
    await take(s,source,'signature',2,true)
  }
  async function interrupt(s){
    await tap(unit(0,2))
    const before=await snapshot()
    await drag('signature',unit(0,0))
    await settle()
    assert.deepEqual(await snapshot(),before,'Dropped hostile signature on an ally')
    const next=await take(s,2,'signature',intent(s).actor,true)
    assert.ok(next.teams[1][0].hp>0,'Stun case must leave the attacker alive')
    assert.deepEqual(next.teams[0].map(u=>u.hp),s.teams[0].map(u=>u.hp),'Stun failed to interrupt')
    await cooldown(2)
    await check('stun')
  }
  async function thornArmor(){
    await page.goto(url+'?species=fern&arena=0')
    await ready(0)
    const s=start(['fern','ember','voltclaw'])
    await board(s)
    const target=intent(s).target
    assert.notEqual(target,0)
    const plan=preview(s,{actor:0,move:'signature',target})
    const next=await take(s,0,'signature',target)
    assert.ok(next.teams[1][0].hp<plan.beats[0].after.teams[1][0].hp,'Thorns should reflect the counter')
  }
  async function result(s){
    const win=s.winner===0
    const team=s.teams[0].map(u=>u.id)
    await page.waitForSelector('canvas#podium[data-ready=true]')
    await check(win?'victory':'defeat')
    const rows=await page.locator('#score [data-performance]').evaluateAll(list=>list.map(el=>({
      id:el.dataset.performance,points:parseInt(el.querySelector('strong').innerText,10)
    })))
    assert.deepEqual(rows.map(r=>r.id).sort(),[...team].sort(),'Missing result for a teammate')
    assert.ok(rows[0].points>0&&rows[0].points>=rows[1].points&&rows[1].points>=rows[2].points)
    assert.equal(rows[0].id,win?'voltclaw':'ember')
    assert.equal(await page.locator('#score [data-mvp]').getAttribute('data-mvp'),rows[0].id)
    assert.equal(await page.locator('#advance').isVisible(),win)
    // Reduced motion must paint a frame without waiting for a second tick.
    assert.ok(await page.locator('#podium').evaluate(c=>{
      const pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data
      const shades=new Set()
      for(let i=0;i<pixels.length;i+=64)if(pixels[i+3]>100){
        shades.add((pixels[i]<<16)|(pixels[i+1]<<8)|pixels[i+2])
        if(shades.size>32)return true
      }
      return false
    }),'Blank podium')
    await tap('#report')
    await page.waitForSelector('#record[open]')
    const turns=await page.locator('#entries h3').allInnerTexts()
    assert.equal(turns.length,s.turn,'Battle log is missing turns')
    assert.equal(turns[0],'Turn '+s.turn)
    await tap('#record [data-close]')
    await page.waitForSelector('#result[open]')
    await tap('#retry')
    await ready(0)
    assert.equal(await page.locator('dialog[open]').count(),0)
    await board(start(team,s.arena))
  }
  async function lose(s){
    // Eclipse Peak punishes repeated Strikes. Use the actual commit control
    // after each counter, including after an ally has been knocked out.
    while(s.winner===null&&s.turn<20){
      const d=await state()
      assert.equal(d.move,'attack')
      const plan=preview(s,{actor:+d.actor,target:+d.target,move:d.move})
      assert.ok(plan)
      await tap('#commit')
      s=await outcome(plan)
    }
    assert.equal(s.winner,1,'The defeat scenario should finish with a rival win')
    await result(s)
  }
  async function win(s){
    // A reproducible starter strategy. The first knockout must release the
    // old target, and a defeated ally must be replaced without a dead turn.
    let knockout=false,lostLead=false
    while(s.winner===null&&s.turn<30){
      const actor=s.teams[0][2].hp?2:s.teams[0].findIndex(d=>d.hp)
      const target=intent(s).actor
      const f=s.teams[0][actor].focus
      s=await take(s,actor,f===3?'ultimate':f===0?'attack':'mark',target)
      if(s.winner===null&&!s.teams[0][actor].hp)lostLead=true
      if(!knockout&&s.teams[1].some(d=>!d.hp)){
        knockout=true
        await check('knockout')
      }
    }
    assert.ok(knockout)
    assert.ok(lostLead,'The scripted match should exercise automatic lead replacement')
    assert.equal(s.winner,0,'Starter team must win Sunlit Grove')
    await result(s)
  }
  async function editor(){
    await tap('#squad')
    await page.waitForSelector('#editor[open]')
    const choice=id=>'button[data-team="'+id+'"]'
    const visible=()=>page.locator('#editor button[data-team]:visible').evaluateAll(list=>list.map(b=>b.dataset.team).sort())
    await tap('#all')
    assert.equal(new Set(ids).size,11,'Expected 11 named dragons in the arena')
    assert.deepEqual(await visible(),[...ids].sort())
    const portraits=await page.locator('#editor button[data-team] img').evaluateAll(async images=>{
      await Promise.all(images.map(img=>img.decode()))
      return images.filter(img=>img.naturalWidth&&img.naturalHeight).length
    })
    assert.equal(portraits,11,'Missing offline squad portraits')
    await check('squad')
    await tap(choice('fern'))
    assert.equal(await page.locator(choice('fern')).getAttribute('aria-pressed'),'false','Fourth dragon selected')
    await tap('#mine')
    assert.deepEqual(await visible(),[...new Set(JSON.parse(saves['windfarers-bloodline-v2']).roster.map(d=>d.species))].sort())
    await tap('#all')
    await tap(choice('brook'))
    assert.ok(await page.locator('#launch').isDisabled(),'Incomplete squad may start')
    await tap(choice('umbra'))
    await tap('#editor button[data-arena="2"]')
    const selected=await page.locator('#editor button[data-team][aria-pressed="true"]').evaluateAll(list=>list.map(b=>b.dataset.team))
    assert.deepEqual(selected.sort(),['ember','umbra','voltclaw'])
    await tap('#launch')
    await page.waitForSelector('#editor',{state:'hidden'})
    await ready(0)
    const team=[]
    for(let i=0;i<3;i++){
      const label=await page.locator(unit(0,i)).getAttribute('aria-label')
      team.push(selected.find(id=>label.includes(book[id].name)))
    }
    assert.deepEqual([...team].sort(),selected)
    let s=start(team,2)
    await board(s)
    const i=team.indexOf('umbra')
    if(i!==0)await tap(unit(0,i))
    await check('eclipse')
    s=await take(s,i,'mark',0)
    assert.equal(s.teams[0][i].focus,3)
    assert.ok(preview(s,{actor:i,move:'ultimate',target:0}))
    await tap(spell('ultimate'))
    assert.match(await page.locator('#action').textContent(),/Total Eclipse/)
    const eclipse=await targeting(s,i,'ultimate',0)
    assert.equal(eclipse.filter(c=>c.impact==='secondary').length,2)
    await check('eclipse-aim')
    await take(s,i,'ultimate',0,true)
    // Open pause in the same task as the next cast, even on a fast CPU.
    await page.evaluate(()=>{
      document.querySelector('#commit').click()
      document.querySelector('#pause').click()
    })
    assert.equal((await state()).phase,'casting')
    await check('pause')
    await tap('#restart')
    await ready(0)
    assert.ok(await page.locator('#commit').isEnabled(),'Restart after pause left casting locked')
    await board(start(team,2))
    await lose(start(team,2))
    await checkSaves()
  }
  async function smokeScreen(){
    // Nightveil is susceptible to the secondary effect, Wraith is Smoke.
    await page.goto(url+'?species=ashdrift&arena=1')
    await ready(0)
    let s=start(['ashdrift','ember','voltclaw'],1)
    await board(s)
    s=await take(s,0,'mark',0)
    await tap(spell('ultimate'))
    const cards=await targeting(s,0,'ultimate',0)
    assert.equal(cards[1].impact,'secondary')
    assert.match(cards[1].tag,/haze/i)
    assert.equal(cards[2].impact,'blocked')
    assert.match(cards[2].tag,/no haze/i)
    for(const i of [1,2]){
      assert.equal(cards[i].loss,'0')
      assert.ok(!cards[i].visible,'No damage multiplier for status-only effects')
    }
    await check('smoke-aim')
    s=await take(s,0,'ultimate',0)
    assert.ok(s.teams[1][1].haze&&!s.teams[1][2].haze)
    assert.match(await page.locator(unit(1,1)).innerText(),/haze/i)
    assert.doesNotMatch(await page.locator(unit(1,2)).innerText(),/haze/i)
  }
  try{
    await page.goto(server.base+'seed')
    await require('./arena-outline.cjs').runOutline(page,ids)
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},saves)
    await page.goto(url)
    await ready(0)
    const mode=(await state()).mode
    if(engine==='chromium')assert.equal(mode,'live')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/arena/sw.js'))
    let battle=start(home)
    await board(battle)
    const spells=await page.locator('button[data-move]').evaluateAll(buttons=>buttons.map(b=>b.dataset.move))
    assert.deepEqual(spells,['attack','mark','skill','signature','ultimate'])
    await check('start')
    await painted()
    const wide=await page.addStyleTag({content:'body{font-family:"DejaVu Sans",system-ui,sans-serif}'})
    for(const [w,h] of sizes){
      await resize(w,h)
      await check(w+'x'+h)
    }
    await wide.evaluate(el=>el.remove())
    await tap('#info')
    await page.waitForSelector('#details[open]')
    await check('details')
    await tap('#details [data-close]')
    cdp=engine==='chromium'?await ctx.newCDPSession(page):null
    await firePreview(battle)
    assert.equal(await page.locator(spell('ultimate')).getAttribute('aria-disabled'),'true')
    const locked=await centre(spell('ultimate'))
    await page.touchscreen.tap(locked.x,locked.y)
    assert.equal((await state()).move,'attack')
    if(cdp)await drag('attack',unit(1,2),true)
    await drag('attack',{x:2,y:2})
    await drag('attack',unit(0,2))
    await settle()
    assert.equal((await state()).phase,'ready')
    assert.equal((await state()).turn,'0','Cancelled drag committed a turn')
    await board(battle)
    battle=await take(battle,1,'mark',1,true)
    await check('marked')
    assert.match(await page.locator('#live').textContent(),/Voltclaw.*Shock/)
    await healingPreview(battle)
    await tap(unit(0,2))
    // A slow paint can delay the compatibility click. The old position of
    // Voltclaw now belongs to Reedwing. The first touch selected Voltclaw.
    await page.waitForTimeout(650)
    await page.locator(unit(0,1)).dispatchEvent('click',{detail:1})
    await touchClick(unit(0,1))
    assert.equal((await state()).actor,'2','A delayed click switched the ally twice')
    assert.equal((await state()).move,'skill','Tapping the suggested ally should preview its combo')
    assert.equal((await state()).turn,'1','Preview must not spend a turn')
    assert.equal(preview(battle,{actor:2,move:'skill',target:1}).beats[0].combo,'Shock')
    const chain=await targeting(battle,2,'skill',1)
    criticalOnly(chain,1)
    assert.deepEqual(chain.map(c=>+c.loss),[0,66,34],'Only the marked rival should take the 25% critical bonus')
    assert.match(await page.locator('#forecast').innerText(),/crit/i)
    assert.equal(chain.filter(c=>c.impact==='secondary').length,1)
    assert.ok(chain.some(c=>c.impact==='secondary'&&+c.loss>0&&+c.loss<+chain[1].loss))
    assert.equal(chain.filter(c=>c.impact==='none'&&!c.visible).length,1)
    await check('shock-aim')
    await tap('#info')
    await page.waitForSelector('#details[open]')
    const guide=await page.locator('#guide').innerText()
    assert.match(guide,/crit/i)
    assert.match(guide,/25%/)
    const effects=await page.locator('#guide .effect').allInnerTexts()
    assert.equal(effects.filter(text=>/CRIT/.test(text)).length,1)
    assert.match(effects.find(text=>/CRIT/.test(text)),/Ashdrift.*66 HP.*25%/)
    await check('critical-guide')
    await tap('#details [data-close]')
    const selected=await snapshot()
    const redirect=await press('skill')
    criticalOnly(await targeting(battle,2,'skill'),1)
    await redirect.over(unit(1,2))
    const redirected=await targeting(battle,2,'skill',2)
    criticalOnly(redirected)
    assert.equal(redirected[1].impact,'secondary','The former target should now receive only the chain')
    await redirect.release(true)
    await settle()
    assert.deepEqual(await snapshot(),selected,'Aiming should restore a previously selected combo on cancel')
    battle=await take(battle,2,'skill',1)
    await page.locator(unit(0,1)).press('Enter')
    assert.equal((await state()).actor,'1','Keyboard should still work after a tap')
    await page.locator(unit(0,0)).click()
    assert.equal((await state()).actor,'0','Mouse should still work after a tap')
    await healingRain(battle)
    await checkSaves()

    // A new tab has no page-level image cache to hide gaps in the worker.
    await page.close()
    cdp=null
    server.offline()
    await ctx.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return /webgl/i.test(type)?null:get.call(this,type,...args)
      }
    })
    page=await open()
    await page.goto(url)
    await ready(0)
    assert.equal((await state()).mode,'sprites')
    await resize(844,390)
    battle=start(home)
    await board(battle)
    await check('offline')
    await painted()
    await firePreview(battle)
    await win(battle)
    await interrupt(battle)
    await resize(320,568)
    await editor()
    await smokeScreen()
    await thornArmor()
    // A quick team must also work with the game server offline. Previewing a
    // suggested signature by switching allies must not spend a second turn.
    await resize(568,320)
    await tap('#squad')
    const presets=await page.locator('#presets [data-preset]').evaluateAll(bs=>bs.map(b=>b.dataset.preset))
    assert.deepEqual(presets.sort(),['frost','guard','storm','venom'])
    await tap('[data-preset="venom"]')
    await check('quick-teams')
    const launch=await page.locator('#launch').boundingBox()
    assert.ok(launch.y>=0&&launch.y+launch.height<=320,'Landscape Battle button hidden')
    await tap('#launch')
    await ready(0)
    const venom=start(['ashdrift','duskfire','cinderwing'])
    await board(venom)
    const poisoned=await take(venom,0,'signature',0,true)
    await tap(unit(0,1))
    assert.equal((await state()).move,'signature')
    assert.equal((await state()).turn,'1')
    await targeting(poisoned,1,'signature',0)
    await tap('#commit')
    await outcome(preview(poisoned,{actor:1,target:0,move:'signature'}))
    await checkSaves()
    assert.deepEqual(issues,[])
    console.log('PASS arena '+engine,mode,'six sizes, hold aim, HP, cancel, critical chain, typed status, KO, victory, defeat, MVP, battle log, offline, signature, allies, cooldown, stun and thorns')
  }catch(e){
    console.error('Arena',engine,await state().catch(()=>null),issues)
    await shot('failure').catch(()=>{})
    throw e
  }finally{
    await ctx.close()
    server.close()
  }
}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'?
    await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runArena(browser)}finally{await browser.close()}
}
module.exports={runArena}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
