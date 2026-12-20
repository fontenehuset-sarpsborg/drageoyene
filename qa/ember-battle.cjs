// Run on its own or inside the existing Graphics Lab browser job.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const path=require('node:path')
const http=require('node:http')
const {chromium,webkit}=require('playwright')
const root=path.resolve(__dirname,'../docs')
const base='/drageoyene/docs/'
const mime={html:'text/html',css:'text/css',mjs:'text/javascript',js:'text/javascript',webp:'image/webp',png:'image/png'}
const output=process.env.QA_DIR||'qa-results'

async function runEmberBattle(browser){
  await fs.mkdir(output,{recursive:true})
  const seen=new Set(),errors=[]
  let online=true
  const server=http.createServer(async(req,res)=>{
    try{
      if(!online)return res.writeHead(503).end()
      const url=new URL(req.url,'http://localhost')
      const file=url.pathname.slice(base.length)+(url.pathname.endsWith('/')?'index.html':'')
      const ext=file.split('.').pop()
      if(!url.pathname.startsWith(base)||!Object.hasOwn(mime,ext)||
         !/^(?:lab\/(?:cove\/|formation\/|combat\/|ember\/)?)?[\w.-]+$/.test(file))throw Error()
      const data=await fs.readFile(path.join(root,file))
      seen.add(file)
      res.writeHead(200,{'Content-Type':mime[ext],'Cache-Control':'no-store'}).end(data)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  const url='http://127.0.0.1:'+server.address().port+base+'lab/formation/'
  const context=await browser.newContext({hasTouch:true,isMobile:true,reducedMotion:'reduce',viewport:{width:390,height:844}})
  const page=await context.newPage()
  const tap=selector=>page.locator(selector).tap()
  const state=(key,value)=>page.waitForFunction(([key,value])=>document.body.dataset[key]===value,[key,String(value)])
  const shot=name=>page.screenshot({path:path.join(output,'ember-battle-'+name+'.png'),scale:'css'})
  const data=()=>page.evaluate(()=>({...document.body.dataset}))
  const ready=async turn=>{await state('turn',turn);await state('phase','ready')}
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  page.setDefaultTimeout(30000)
  try{
    // A plain 4.1 session must never prefetch the hero model or its textures.
    await page.goto(url)
    await state('ready',true)
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/formation/sw.js'))
    assert.ok(![...seen].some(f=>f.startsWith('lab/ember/')),'ordinary formation prefetched the preview')
    const original=(await data()).mode
    await page.goto(url+'?ember=1')
    await state('ready',true)
    await state('emberCache','ready')
    assert.equal((await data()).mode,original)
    if(browser.browserType().name()==='chromium')assert.equal(original,'live')
    for(const f of ['battle.mjs','breath.mjs','crew-idle.webp','crew-strike.webp','crew-walk.webp','crew-flight.webp']){
      assert.ok(seen.has('lab/ember/'+f),f)
    }
    await shot(original)
    await tap('#pause')
    assert.equal(await page.locator('a[href="../ember/"]').count(),1)
    await tap('#speed')
    await tap('#guide')
    const sample=page.locator('.sample').first()
    const art=()=>sample.evaluate(el=>getComputedStyle(el).backgroundImage)
    assert.match(await art(),/ember\/crew-idle/)
    await tap('#previous')
    assert.match(await art(),/formation\/crew-idle/)
    await tap('#previous')
    await shot('models')
    await tap('#backMenu')
    await tap('#setup')
    const portrait=page.locator('button[data-id="ember"] .portrait')
    assert.match(await portrait.evaluate(el=>getComputedStyle(el).backgroundImage),/ember\/crew-idle/)
    await shot('setup')
    await tap('#start')
    await tap('#commit')
    await ready(1)
    // The previously visited preview must reload and cast even without WebGL.
    online=false
    await context.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext=function(name,...args){
        return /webgl/i.test(name)?null:get.call(this,name,...args)
      }
    })
    await page.setViewportSize({width:844,height:390})
    await page.reload()
    await state('ready',true)
    await state('emberCache','ready')
    assert.equal((await data()).mode,'sprites')
    await shot('sprites')
    await tap('#commit');await ready(1)
    await tap('#commit');await ready(2)
    await tap('button[data-move="ultimate"]')
    await tap('#commit');await ready(3)
    assert.equal((await data()).enemy,'1')
    assert.deepEqual(errors,[])
    console.log('PASS Embertail opt-in battle, regular isolation, portraits, comparison, offline sprites and ultimate')
  }catch(err){
    console.error(await data().catch(()=>null),errors)
    await shot('failure').catch(()=>{})
    throw err
  }finally{
    await context.close()
    server.close();server.closeAllConnections()
  }
}
async function main(){
  const browser=process.env.QA_BROWSER==='webkit'?
    await webkit.launch({executablePath:process.env.WEBKIT_PATH||webkit.executablePath()}):
    await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runEmberBattle(browser)}finally{await browser.close()}
}
module.exports={runEmberBattle}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
