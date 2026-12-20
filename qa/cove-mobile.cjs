// node qa/cove-mobile.cjs, optionally QA_BROWSER=webkit.
// CHROMIUM_PATH and WEBKIT_PATH override Playwright's bundled executables.
// Playwright is the only dependency. The server never serves a player save or a game API.
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const http = require('node:http')
const path = require('node:path')
const {chromium, webkit, devices} = require('playwright')
const safari = process.env.QA_BROWSER === 'webkit'
const root = path.resolve(__dirname, '../docs')
const output = process.env.QA_DIR || 'qa-results'
const prefix = '/drageoyene/docs/'
const screens = [[844,390],[390,844],[320,568],[568,320],[667,375],[1024,768]]
const types = {html:'text/html', mjs:'text/javascript', js:'text/javascript', css:'text/css',
  webp:'image/webp', png:'image/png', svg:'image/svg+xml', json:'application/json', woff2:'font/woff2'}

// A pixel check of crowd readability, independent of the ocean or HUD. Walk
// from nearest to farthest, recording opaque pixels already used by a dragon.
// This measures sprite silhouettes only. Moving wings and 3D still need review.
async function silhouettes(page) {
  const results = await page.evaluate(async()=>{
    const {flock,animate,tile,sp}=await import('./world.mjs')
    const {DURATION}=await import('../motion.mjs')
    const image=new Image()
    image.src='crew-idle.webp'
    await image.decode()
    const atlas=document.createElement('canvas')
    atlas.width=image.width
    atlas.height=image.height
    const ctx=atlas.getContext('2d')
    ctx.drawImage(image,0,0)
    const pixels=ctx.getImageData(0,0,atlas.width,atlas.height).data
    const cellW=atlas.width/8, cellH=atlas.height/4, [w,h,cy]=tile.dragon
    const scale=50, width=14*scale, height=9*scale, mask=new Uint8Array(width*height)
    const worst={6:0,12:0}
    for (const count of [6,12]) for (let seed=0;seed<4;seed++) for (let frame=0;frame<8;frame++) {
      mask.fill(0)
      const pose=flock(count,seed).map((d,i)=>animate(d,frame*DURATION.idle/8,'idle',i===0,false))
      for (const {x,z,s,species,dir,p} of pose.sort((a,b)=>b.z-a.z)) {
        const W=Math.round(w*scale*s),H=Math.round(h*scale*s)
        const left=Math.round(width/2+x*scale-W/2),top=Math.round(height/2+(z*sp-s*cy)*scale-H/2)
        let area=0,hidden=0
        for (let j=0;j<H;j++) for (let i=0;i<W;i++) {
          const col=Math.floor(p*8)*cellW+Math.floor((dir===1?i:W-i-1)/W*cellW)
          const row=species*cellH+Math.floor(j/H*cellH)
          if (pixels[(row*atlas.width+col)*4+3]<180) continue
          const pixel=(top+j)*width+left+i
          area++
          hidden+=mask[pixel]
          mask[pixel]=1
        }
        if (!area) throw Error('Empty dragon silhouette for species '+species)
        worst[count]=Math.max(worst[count],hidden/area)
      }
    }
    return worst
  })
  for (const [count,ratio] of Object.entries(results)) {
    console.log(count+' dragons, worst idle occlusion '+(ratio*100).toFixed(1)+'%')
    assert.ok(ratio<=.2, count+' dragons: a silhouette lost more than 20%')
  }
}

async function run(browser, fallback) {
  const tag = 'cove-' + (safari ? 'webkit-' : 'chromium-') + (fallback ? 'fallback-' : 'normal-')
  const errors = []
  let offline = false
  const server = http.createServer(async (req,res) => {
    if (offline) return res.writeHead(503).end()
    try {
      const url = new URL(req.url, 'http://localhost').pathname
      if (url === prefix + 'lab/seed') return res.writeHead(200, {'Content-Type':'text/html'}).end('<!doctype html>')
      if (!url.startsWith(prefix)) throw Error()
      const file = url.slice(prefix.length) + (url.endsWith('/') ? 'index.html' : '')
      const ext = file.split('.').pop()
      if (!/^(?:lab\/(?:cove\/)?[\w.-]+|icon-192\.png)$/.test(file) || !Object.hasOwn(types,ext)) throw Error()
      const bytes = await fs.readFile(path.join(root, file))
      res.writeHead(200, {'Content-Type':types[ext], 'Cache-Control':'no-store'}).end(bytes)
    } catch { res.writeHead(404).end() }
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const origin = 'http://127.0.0.1:' + server.address().port
  const base = origin + prefix + 'lab/'
  const page = await browser.newPage({...(safari ? devices['iPhone 13'] : {}),
    hasTouch:true, isMobile:true, deviceScaleFactor:1, viewport:{width:844,height:390},
    reducedMotion:fallback ? 'reduce' : 'no-preference'})
  const context = page.context()
  const shot = name => page.screenshot({path:path.join(output,tag+name+'.png'), scale:'css'})
  const tap = selector => page.locator(selector).tap()
  const state = (key,value) => page.waitForFunction(([k,v]) => document.body.dataset[k] === v, [key,String(value)])
  const settle = () => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done(true)))))
  const modal = page.locator('dialog[open]')
  async function close() {
    if (await modal.isVisible()) await tap('dialog[open] [data-close]')
    await modal.waitFor({state:'hidden'})
    await settle()
  }
  async function size(width,height) {
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h]) => innerWidth===w && innerHeight===h, [width,height])
    if (safari) await page.waitForTimeout(400)
    await settle()
  }
  async function layout(label) {
    const issues = await page.evaluate(() => {
      const bad = [], dialog = document.querySelector('dialog[open]'), container = dialog || document.body
      const fullyVisible = r => r.left>=-1 && r.top>=-1 && r.right<=innerWidth+1 && r.bottom<=innerHeight+1
      const doc = document.documentElement
      if (doc.scrollWidth>innerWidth+1 || doc.scrollHeight>innerHeight+1) bad.push('page scrolls')
      if (dialog) {
        if (!dialog.contains(document.activeElement)) bad.push('dialog lost focus')
        if (!fullyVisible(dialog.getBoundingClientRect()) || dialog.scrollWidth>dialog.clientWidth+1) bad.push('dialog clipped')
      } else {
        const stage = document.querySelector('#stage')
        if (!stage.contains(document.elementFromPoint(innerWidth/2,innerHeight/2))) bad.push('stage blocked')
        const mode=document.body.dataset.mode
        for (const [id,visible] of [['gpu',mode!=='baked'],['sheet',mode!=='live']]) {
          const canvas=document.getElementById(id)
          const bounds=canvas.getBoundingClientRect()
          if (!!(canvas.width && canvas.height && bounds.width && bounds.height)!==visible)
            bad.push(id+' visibility in '+mode)
        }
      }
      for (const el of container.querySelectorAll('button,a[href]')) {
        const r = el.getBoundingClientRect(), css=getComputedStyle(el)
        if (!r.width || !r.height || css.visibility==='hidden') continue
        const name = el.id || el.dataset.move || el.getAttribute('aria-label') || el.textContent.trim()
        if (!el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby') && !el.textContent.trim())
          bad.push('unnamed '+el.tagName+' '+name)
        if (Math.min(r.width,r.height)<43.9) bad.push(name+' small '+r.width+'×'+r.height)
        if (el.scrollWidth>el.clientWidth+1) bad.push(name+' label spills')
        if (r.left < -1 || r.right>innerWidth+1) bad.push(name+' cropped horizontally')
        if (dialog && !el.hasAttribute('data-close')) continue // Scrollable dialog body.
        if (!fullyVisible(r)) bad.push(name+' off-screen')
        const top = document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
        if (!el.disabled && !el.contains(top)) bad.push(name+' covered by '+top?.tagName)
      }
      return bad
    })
    errors.push(...issues.map(issue=>label+' '+issue))
    return shot(label)
  }

  // Sample composited pixels, not the backing WebGL buffer, which may be discarded
  // after presentation. Exclude the HUD so a changed button alone cannot pass.
  async function scene(label) {
    await settle()
    const image = await shot(label)
    return page.evaluate(async source => {
      const img = new Image()
      img.src = 'data:image/png;base64,' + source
      await img.decode()
      const canvas = document.createElement('canvas')
      canvas.width = 192
      canvas.height = 80
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, .14*img.width,.21*img.height,.72*img.width,.58*img.height, 0,0,192,80)
      return Array.from(ctx.getImageData(0,0,192,80).data)
    }, image.toString('base64'))
  }
  function changed(a,b,label) {
    let n=0
    for (let i=0;i<a.length;i+=4) {
      if (Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>90) n++
    }
    assert.ok(n>30, label+' did not visibly change the island ('+n+' samples)')
  }

  async function exercise(mode) {
    await state('mode',mode)
    await settle()
    await layout(mode+'-overview')
    let previous
    for (const count of [1,6,12]) {
      await tap('[data-count="'+count+'"]')
      await state('count',count)
      const current = await scene(mode+'-'+count)
      if (previous) changed(previous,current,mode+' count '+count)
      previous=current
    }
    await tap('[data-count="6"]')
    await state('count',6)
    let last = await scene(mode+'-tier3')
    for (const tier of [1,2,3]) {
      await tap('#tier')
      await state('tier',tier)
      const current = await scene(mode+'-tier'+tier)
      changed(last,current,mode+' tier '+tier)
      last=current
    }
    await tap('#focus')
    await state('focus',true)
    for (const species of [1,2,3,0]) {
      await tap('#nextDragon')
      await state('species',species)
      await state('focus',true)
      await settle()
      await shot(mode+'-detail-'+species)
    }
    await tap('#focus')
    await state('focus',false)
    for (const move of ['walk','flight','strike','idle']) {
      await tap('[data-move="'+move+'"]')
      await state('move',move)
      await settle()
      if (move!=='idle') await shot(mode+'-'+move)
    }
    // Tap the den and both treasures on the landscape island. In Mix,
    // inspecting a fixed object switches the view entirely to the GPU.
    for (const [id,x,y] of [['den',545,115],['chest',433,212],['egg',657,212]]) {
      await page.touchscreen.tap(x,y)
      await state('focus',true)
      await settle()
      const label=await page.evaluate(async id=>{
        const {houses,treasures}=await import('./world.mjs')
        return [...houses,...treasures].find(o=>o.id===id).label
      },id)
      assert.equal(await page.locator('#message').textContent(),label)
      if (mode==='hybrid') assert.ok(await page.locator('#sheet').isHidden())
      await shot(mode+'-'+id)
      await page.touchscreen.tap(90,180)
      await state('focus',false)
      await settle()
      if (mode==='hybrid') assert.ok(await page.locator('#sheet').isVisible())
    }
  }

  try {
    page.setDefaultTimeout(15000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if (r.status()>=400) errors.push(r.status()+' '+r.url())})
    await context.route('**/*',route=>{
      const url = route.request().url()
      if (url.startsWith(origin+'/')) return route.continue()
      errors.push('external request '+url)
      return route.abort()
    })
    if (fallback) await page.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(type,...args) {
        return /webgl/i.test(type) ? null : get.call(this,type,...args)
      }
    })
    await page.goto(base+'seed')
    const saves = {'vindfarerne-save-1':'{"coins":323}', 'vindfarerne-save-1:account':'{"food":443}', 'tidehaven-sky':'Rain'}
    await page.evaluate(data=>Object.entries(data).forEach(([k,v])=>localStorage.setItem(k,v)),saves)
    // Detect attempts to read a game save even if it is never changed. Keep the
    // storage API functional and check all stored values again after the run.
    page.on('console',message=>{
      if (message.text().startsWith('Cove accessed save')) errors.push(message.text())
    })
    await page.addInitScript(keys=>{
      for (const name of ['getItem','setItem','removeItem']) {
        const original=Storage.prototype[name]
        Storage.prototype[name]=function(key,...args) {
          if (this===localStorage && keys.includes(key)) console.error('Cove accessed save '+name+' '+key)
          return original.call(this,key,...args)
        }
      }
    },Object.keys(saves))
    if (fallback) {
      await page.evaluate(()=>navigator.serviceWorker.register('./sw.js'))
      await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/sw.js'))
    }
    await page.goto(base+'cove/')
    await state('ready',true)
    await state('count',6)
    await state('species',0)
    await state('tier',3)
    if (fallback || !safari) await state('mode', fallback?'baked':'live')
    const hasGL = await page.locator('body').getAttribute('data-mode')==='live'
    const hybrid = await page.locator('#hybrid').count() > 0
    const live = page.locator('#live')
    if (fallback) assert.ok(await live.isDisabled() || !await live.isVisible())
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/cove/sw.js'))
    offline=true
    if (!safari) await context.setOffline(true)
    await page.reload()
    await state('ready',true)
    if (hasGL && await page.locator('body').getAttribute('data-mode')!=='live') await tap('#live')
    await state('mode',hasGL?'live':'baked')
    if (fallback) {
      // iOS reload defers the WebGL probe until the first request for 3D.
      if (safari && await live.isVisible() && await live.isEnabled()) await live.tap()
      await page.waitForFunction(()=>document.querySelector('#live:is(:disabled,[hidden])'))
      if (hybrid) assert.ok(await page.locator('#hybrid').isDisabled())
      await state('mode','baked')
    }
    await tap('#settings')
    await modal.waitFor()
    assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),String(fallback))
    if (!fallback) {
      await tap('#motion')
      assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'true')
    }
    await close()
    for (const [w,h] of screens) {
      await size(w,h)
      await layout(w+'x'+h)
      if (Math.min(w,h)===320) {
        await tap('#settings')
        await modal.waitFor()
        await layout('options-'+w+'x'+h)
        await close()
      }
    }
    await size(844,390)
    if (hasGL) {
      await exercise('live')
      if (hybrid) {
        await tap('#hybrid')
        await exercise('hybrid')
      }
      await tap('#baked')
    }
    await exercise('baked')
    if (fallback) await silhouettes(page)
    if (hasGL) {
      await tap('#live')
      await state('mode','live')
      await tap('#settings')
      await tap('#motion')
      assert.equal(await page.locator('#motion').getAttribute('aria-pressed'),'false')
      await close()
      await tap('[data-move="strike"]')
      await state('move','strike')
      await state('move','idle')
      await tap('#nextDragon')
      await tap('#tier')
      await tap('#focus')
      await tap('#settings')
      await tap('#test')
      await state('running',true)
      await tap('#cancel')
      await state('running',false)
      await state('species',1)
      await state('tier',1)
      await state('count',6)
      await state('focus',true)
      if (!safari) {
        const lost = await page.evaluate(()=>{
          const gl=document.getElementById('gpu').getContext('webgl2')
          const ext=gl.getExtension('WEBGL_lose_context')
          ext?.loseContext()
          return !!ext
        })
        assert.ok(lost,'Chromium needs WEBGL_lose_context for this check')
        await state('mode','baked')
        await state('species',1)
        await state('focus',true)
        await settle()
        await shot('gpu-lost')
        await tap('#focus')
        await state('focus',false)
      }
    }
    assert.deepEqual(await page.evaluate(()=>({...localStorage})), saves)
    assert.deepEqual(errors,[])
    const modes=hasGL ? (hybrid ? '3D + Mix + sprites' : '3D + sprites') : 'sprites'
    console.log('PASS',tag,modes,screens.length,'layouts, offline, motion, crew, buildings, items, focus, saves')
  } catch (error) {
    await shot('failure').catch(()=>{})
    console.error({tag,errors,state:await page.evaluate(()=>({...document.body.dataset})).catch(()=>null)})
    throw error
  } finally {
    await context.close()
    server.close()
    server.closeAllConnections()
  }
}

async function main() {
  await fs.mkdir(output,{recursive:true})
  // Launch the bundled headless WebKit directly. Linux uses WPE here, which
  // does not need the GTK dependencies of the headed Playwright browser.
  const browser = safari ? await webkit.launch({
    executablePath:process.env.WEBKIT_PATH || webkit.executablePath()}) : await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH || undefined,args:['--enable-unsafe-swiftshader']})
  try {
    await run(browser,true)
    await run(browser,false)
  } finally { await browser.close() }
}
main().catch(error=>{console.error(error);process.exitCode=1})
