// Run with node qa/combat-lab-mobile.cjs or QA_BROWSER=webkit node qa/combat-lab-mobile.cjs.
// Uses Playwright and two fresh origins so a previous worker cannot satisfy a missing asset.
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const http = require('node:http')
const path = require('node:path')
const {chromium, webkit, devices} = require('playwright')

const safari = process.env.QA_BROWSER === 'webkit'
const docs = path.resolve(__dirname, '../docs')
const output = process.env.QA_DIR || 'qa-results'
const prefix = '/drageoyene/docs/'
const limit = 44
const sizes = [[320,568],[390,844],[568,320],[667,375],[844,390],[1024,768]]
const mime = {html:'text/html',mjs:'text/javascript',js:'text/javascript',css:'text/css',
  webp:'image/webp',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',json:'application/json'}
const saves = {'vindfarerne-save-1':'{"coins":789}', 'vindfarerne-save-1:account':'{"food":123}', 'tidehaven-sky':'Rain'}

async function host() {
  let online=true
  const server=http.createServer(async(req,res)=>{
    if (!online) return res.writeHead(503).end()
    try {
      const url=new URL(req.url,'http://localhost').pathname
      if (url===prefix+'lab/seed') return res.writeHead(200,{'Content-Type':mime.html}).end('<!doctype html>')
      if (!url.startsWith(prefix) || req.method!=='GET') throw Error()
      const file=url.slice(prefix.length)+(url.endsWith('/')?'index.html':'')
      const ext=file.split('.').pop()
      if (!/^(?:lab\/(?:cove\/|combat\/)?)?[\w.-]+$/.test(file) || !Object.hasOwn(mime,ext)) throw Error()
      const bytes=await fs.readFile(path.join(docs,file))
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(bytes)
    } catch { res.writeHead(404).end() }
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  return {
    origin:'http://127.0.0.1:'+server.address().port,
    offline(){ online=false },
    close(){ server.close(); server.closeAllConnections() }
  }
}

// Registered taps must go to the displayed action, including when the
// viewport rotates. Scrolling an open panel vertically is allowed.
function checkLayout(minimum) {
  const errors=[]
  const dialog=document.querySelector('dialog[open]')
  const root=dialog || document.body
  const doc=document.documentElement
  const onscreen=r=>r.left>=-1 && r.top>=-1 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1
  if (doc.scrollWidth>innerWidth+1 || doc.scrollHeight>innerHeight+1) errors.push('page overflow')
  if (dialog) {
    if (!dialog.contains(document.activeElement)) errors.push('lost dialog focus')
    if (!onscreen(dialog.getBoundingClientRect()) || dialog.scrollWidth>dialog.clientWidth+1) errors.push('dialog clipped')
  }
  const targets=root.querySelectorAll('button, a[href], [role="button"], input:not([type="hidden"]), summary')
  let count=0
  for (const el of targets) {
    const r=el.getBoundingClientRect()
    if (!r.width || !r.height || getComputedStyle(el).visibility==='hidden' || el.closest('[inert]')) continue
    const name=el.getAttribute('aria-label') || el.textContent.trim() || el.getAttribute('aria-labelledby') || el.labels?.[0]?.textContent
    const key=el.id || el.dataset.move || name || el.tagName
    if (!name) errors.push('missing accessible name '+key)
    if (Math.min(r.width,r.height)<minimum-.1) errors.push(key+' small '+r.width.toFixed(1)+'×'+r.height.toFixed(1))
    if (el.scrollWidth>el.clientWidth+1) errors.push(key+' content spills')
    if (r.left< -1 || r.right>innerWidth+1) errors.push(key+' outside viewport width')
    if (dialog && !onscreen(r)) continue
    if (!onscreen(r)) errors.push(key+' outside viewport height')
    if (dialog && (r.top<dialog.getBoundingClientRect().top || r.bottom>dialog.getBoundingClientRect().bottom)) continue
    const top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)
    if (!el.disabled && !el.contains(top)) errors.push(key+' covered by '+(top?.id || top?.tagName))
    count++
  }
  if (!count) errors.push('no visible controls')
  return errors
}

async function run(browser, fallback) {
  const label='combat-lab-'+(safari?'webkit':'chromium')+'-'+(fallback?'fallback':'normal')+'-'
  const server=await host()
  const base=server.origin+prefix+'lab/'
  const context=await browser.newContext({...(safari?devices['iPhone 13']:{}),
    viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:1,
    reducedMotion:fallback?'reduce':'no-preference'})
  const page=await context.newPage()
  const errors=[]
  const tap=selector=>page.locator(selector).tap()
  // A timing window can close while Playwright waits two stable animation
  // frames on a busy software renderer. Aim at the visible button directly.
  async function timedTap(id) {
    const {x,y}=await page.evaluate(id=>{
      const el=document.getElementById(id)
      const r=el.getBoundingClientRect()
      const x=r.x+r.width/2, y=r.y+r.height/2
      if (!r.width || !el.contains(document.elementFromPoint(x,y))) throw Error('Cannot tap '+id)
      return {x,y}
    },id)
    await page.touchscreen.tap(x,y)
  }
  const state=(key,value)=>page.waitForFunction(([k,v])=>document.body.dataset[k]===v,[key,String(value)])
  const data=()=>page.evaluate(()=>({...document.body.dataset}))
  const settle=()=>page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done(true)))))
  const shot=name=>page.screenshot({path:path.join(output,label+name+'.png'),scale:'css'})
  async function resize(width,height) {
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w && innerHeight===h,[width,height])
    if (safari) await page.waitForTimeout(350)
    await settle()
  }
  async function layout(name) {
    await settle()
    const issues=await page.evaluate(checkLayout,limit)
    errors.push(...issues.map(error=>name+' '+error))
    await shot(name)
  }
  const phase=value=>state('phase',value)
  const pause=async()=>{await tap('#pause'); await phase('paused')}
  const resume=async()=>{await tap('#resume'); await phase('ready')}
  async function select(type) {
    const before=await data()
    await tap('[data-move="'+type+'"]')
    await state('choice',type)
    assert.equal((await data()).turn,before.turn,'preview spent a turn')
  }
  async function partner(index,choice) {
    const before=await data()
    await tap('#team')
    await phase('team')
    await tap('[data-ally="'+index+'"]')
    await layout(choice+'-pick')
    await tap('#'+choice)
    await phase('ready')
    await state('choice',choice)
    const preview=await data()
    assert.equal(preview.turn,before.turn)
    assert.equal(preview.player,before.player,'switched before commit')
  }
  async function complete(turn,end='ready') {
    await state('turn',turn)
    await phase(end)
    assert.equal((await data()).turn,String(turn),'wrong number of turns')
  }
  async function play(type,turn,end='ready') {
    await select(type)
    await tap('#commit')
    await complete(turn,end)
  }
  async function training() {
    await select('ultimate')
    assert.ok(await page.locator('#commit').isDisabled(),'a 3-focus cast was available with 1 focus')
    await tap('#info')
    await phase('info')
    await layout('info')
    await tap('#close')
    await phase('ready')
    await select('attack')
    await tap('#target')
    await phase('target')
    await layout('target')
    await tap('button[data-enemy="1"]')
    await phase('ready')
    await state('enemy',1)
    assert.equal((await data()).turn,'0','targeting spent a turn')
    await select('technique')
    await layout('technique')
    await tap('#commit')
    await complete(1)
    await partner(1,'switch')
    await tap('#commit')
    await complete(2)
    assert.equal((await data()).player,'1')
    await select('guard')
    await layout('power-turn')
    await tap('#commit')
    await complete(3)
    await select('skill')
    await tap('#commit')
    await phase('timing')
    // No timing input. The skill should still resolve once on its own.
    await complete(4)
    await pause()
    await tap('#restart')
    await complete(0)
    const initial=await data()
    assert.equal(initial.player,'0')
    assert.equal(initial.enemy,'0')
    assert.equal(initial.status,'active')
  }
  async function win() {
    await select('attack')
    // Hit the same coordinates twice without locator retries. Waiting on
    // disabled controls would turn the second tap into a new intentional move.
    const r=await page.locator('#commit').boundingBox()
    const confirm=()=>page.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)
    await confirm()
    await confirm()
    await complete(1)
    await play('attack',2)
    await select('ultimate')
    await layout('ultimate')
    await tap('#commit')
    await phase('timing')
    await timedTap('pause')
    await phase('paused')
    // A full timing sweep would have expired if the paused clock kept running.
    const paused=await data()
    await page.waitForTimeout(1700)
    assert.deepEqual(await data(),paused)
    await tap('#resume')
    await phase('timing')
    await timedTap('strikeNow')
    await complete(3)
    assert.equal((await data()).enemy,'1','ultimate should take down the first opponent')
    await play('attack',4)
    await partner(2,'tag')
    await tap('#commit')
    await complete(5)
    const tagged=await data()
    assert.equal(tagged.player,'2')
    assert.equal(tagged.enemy,'2')
    await play('attack',6)
    await play('attack',7,'result')
    assert.equal((await data()).status,'won')
    await layout('win')
    await resize(568,320)
    await layout('short-win')
    await tap('#again')
    await complete(0)
    assert.equal((await data()).status,'active')
  }
  async function setup() {
    await resize(320,568)
    await pause()
    await tap('#setup')
    await phase('setup')
    await layout('setup')
    await tap('button[data-id="ember"]')
    assert.ok(await page.locator('#start').isDisabled(),'started with a missing teammate')
    await tap('button[data-id="fern"]')
    await tap('button[data-stage="1"]')
    await tap('#start')
    await complete(0)
    assert.equal((await data()).arena,'1')
    assert.match(await page.locator('#hero').textContent(),/Reedwing/)
    await layout('veteran')
    await pause()
    await tap('#setup')
    await phase('setup')
    await tap('button[data-stage="2"]')
    await tap('#start')
    await complete(0)
    assert.equal((await data()).arena,'2')
    await layout('expert')
    if (!fallback && !safari) {
      const before=await data()
      const lost=await page.evaluate(()=>{
        const gl=document.querySelector('#gpu').getContext('webgl2')
        const ext=gl?.getExtension('WEBGL_lose_context')
        ext?.loseContext()
        return !!ext
      })
      assert.ok(lost,'Expected the WebGL context loss extension')
      await state('mode','sprites')
      assert.deepEqual(await data(),{...before,mode:'sprites'})
      await layout('context-lost')
    }
    await play('guard',1)
  }
  try {
    page.setDefaultTimeout(18000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if (r.status()>=400) errors.push(r.status()+' '+r.url())})
    page.on('console',m=>{if (m.text().startsWith('Combat accessed save')) errors.push(m.text())})
    await context.route('**/*',route=>{
      const url=route.request().url()
      if (url.startsWith(server.origin+'/')) return route.continue()
      errors.push('external request '+url)
      return route.abort()
    })
    await page.goto(base+'seed')
    await page.evaluate(data=>{for (const [k,v] of Object.entries(data)) localStorage.setItem(k,v)},saves)
    await page.addInitScript(({keys,fallback})=>{
      for (const name of ['getItem','setItem','removeItem','clear']) {
        const original=Storage.prototype[name]
        Storage.prototype[name]=function(key,...args) {
          if (this===localStorage && (keys.includes(key)||name==='clear')) console.error('Combat accessed save '+name)
          return original.call(this,key,...args)
        }
      }
      if (fallback) {
        const get=HTMLCanvasElement.prototype.getContext
        HTMLCanvasElement.prototype.getContext=function(type,...args){
          return /webgl/i.test(type)?null:get.call(this,type,...args)
        }
      }
    },{keys:Object.keys(saves),fallback})
    if (fallback) {
      await page.evaluate(()=>navigator.serviceWorker.register('./sw.js'))
      await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/sw.js'))
    }
    await page.goto(base+'combat/')
    await state('ready',true)
    await phase('ready')
    const initial=await data()
    if (!safari || fallback) assert.equal(initial.mode,fallback?'sprites':'live')
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/combat/sw.js'))
    server.offline()
    if (!safari) await context.setOffline(true)
    await page.reload()
    await state('ready',true)
    await phase('ready')
    const mode=(await data()).mode
    if (fallback) assert.equal(mode,'sprites')
    await pause()
    assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),String(fallback))
    if (mode!==initial.mode) {
      await tap('#renderer')
      await state('mode',initial.mode)
    }
    await resume()
    for (const [w,h] of sizes) {
      await resize(w,h)
      await layout(w+'x'+h)
      if (Math.min(w,h)===320) {
        await pause()
        await layout('pause-'+w+'x'+h)
        await resume()
      }
    }
    await resize(390,844)
    await training()
    await resize(844,390)
    await win()
    await setup()
    assert.deepEqual(await page.evaluate(()=>({...localStorage})),saves)
    assert.deepEqual(errors,[])
    console.log('PASS',label,initial.mode,sizes.length,'layouts, offline, target, switch, auto and manual timing, pause, double taps, tag, win, replay, setup, saves')
  } catch (e) {
    await shot('failure').catch(()=>{})
    console.error(label,errors,await data().catch(()=>null))
    throw e
  } finally {
    await context.close()
    server.close()
  }
}

async function main() {
  await fs.mkdir(output,{recursive:true})
  const browser=safari?
    await webkit.launch({executablePath:process.env.WEBKIT_PATH || webkit.executablePath()}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined,args:['--enable-unsafe-swiftshader']})
  try {
    await run(browser,true)
    await run(browser,false)
  } finally { await browser.close() }
}
main().catch(e=>{console.error(e);process.exitCode=1})
