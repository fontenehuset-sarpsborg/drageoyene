// Exercise the actual island, its scoped arena and the save bridge on one origin.
// Run with node qa/league-mobile.cjs and again with QA_BROWSER=webkit.
const assert=require('node:assert/strict')
const fs=require('node:fs/promises')
const http=require('node:http')
const path=require('node:path')
const {chromium,webkit}=require('playwright')
const root=path.resolve(__dirname,'../docs')
const scope='/drageoyene/docs/'
const folder=process.env.QA_DIR||'qa-results'
const key='vindfarerne-save-1'
const labKey='windfarers-arena-v1'
const types={html:'text/html',css:'text/css',webmanifest:'application/manifest+json',
  js:'text/javascript',mjs:'text/javascript',webp:'image/webp',png:'image/png',svg:'image/svg+xml'}
const storm=['brook','voltclaw','ember']
const opening=[
  [0,'mark',1],[1,'skill',1],[0,'ultimate',1],[2,'mark',1],
  [2,'ultimate',0],[2,'mark',0],[2,'skill',0],[0,'mark',0],
  [0,'signature',2],[2,'mark',2],[0,'mark',2],[2,'ultimate',2]
]

async function host(){
  let online=true
  const server=http.createServer(async(req,res)=>{
    if(!online)return res.writeHead(503).end()
    try{
      const url=new URL(req.url,'http://localhost').pathname
      if(!url.startsWith(scope)||req.method!=='GET')throw Error()
      const rel=url.slice(scope.length)+(url.endsWith('/')?'index.html':'')
      if(rel==='seed')return res.writeHead(200,{'Content-Type':types.html}).end('<!doctype html>')
      const ext=rel.split('.').pop()
      if(!/^[\w./-]+$/.test(rel)||rel.includes('..')||!Object.hasOwn(types,ext))throw Error()
      const body=await fs.readFile(path.join(root,rel))
      res.writeHead(200,{'Content-Type':types[ext],'Cache-Control':'no-store'}).end(body)
    }catch{res.writeHead(404).end()}
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  return {url:'http://127.0.0.1:'+server.address().port+scope,
    offline(){online=false},close(){server.close();server.closeAllConnections()}}
}

// An authenticated deep link must never initialize the guest's season.
// Deliberately hold session resolution until the league route is visible.
async function checkFirstVisit(browser){
  const server=await host()
  const context=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844}})
  try{
    const {newSave}=await import('../docs/game.mjs')
    const {openLeague}=await import('../src/league/progress.mjs')
    const owner=newSave()
    openLeague(owner).records.c1m1={actors:1,bits:1,best:15}
    const mock=`
      export const sb={auth:{
        getSession:()=>new Promise(done=>window.finishAuth=()=>done({data:{session:{user:{id:'player'}}}})),
        onAuthStateChange:fn=>window.logout=()=>fn('SIGNED_OUT',null)
      }}
      export const api=async()=>null,leaderboard=async()=>[],writeProgress=async()=>8
      export const loadProgress=async()=>({revision:7,save:${JSON.stringify(owner)}})
    `
    await context.route(/^https?:/,r=>{
      if(r.request().url()===server.url+'cloud.mjs')return r.fulfill({contentType:types.mjs,body:mock})
      return r.request().url().startsWith(server.url)?r.continue():r.abort()
    })
    const page=await context.newPage()
    const guest=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k))?.skyLeague,key)
    await page.goto(server.url+'#league')
    await page.waitForFunction(()=>typeof window.finishAuth==='function')
    assert.equal(await guest(),undefined)
    assert.equal(await page.locator('[data-fight]').count(),0)
    await page.evaluate(()=>window.finishAuth())
    await page.waitForSelector('[data-fight=c1m2]')
    assert.equal(await guest(),undefined)
    await page.evaluate(()=>window.logout())
    await page.waitForSelector('[data-fight=c1m1]')
    assert.deepEqual((await guest()).records,{})
    assert.equal(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).skyLeague.records.c1m1.bits,key+':player'),1)
  }finally{
    await context.close()
    server.close()
  }
}

async function runLeague(browser){
  await checkFirstVisit(browser)
  const {newSave}=await import('../docs/game.mjs')
  const {newNest}=await import('../docs/lab/bloodline/nest.mjs')
  const {start,preview}=await import('../docs/lab/arena/rules.mjs')
  const engine=browser.browserType().name()
  const standalone={squad:['nightveil','ember','fern'],arena:2,sprites:true,mute:true,low:true,speed:2}
  const unrelated={[key+':other']:JSON.stringify({...newSave(),name:'Other account'}),
    'windfarers-bloodline-v2':JSON.stringify(newNest())}
  const seed={...unrelated,[labKey]:JSON.stringify(standalone),
    'windfarers-sky-prefs-v1':JSON.stringify({sprites:true,speed:2,low:true}),
    [key]:JSON.stringify({...newSave(),coins:431,muted:true,name:'Island keeper'})}
  const errors=[]
  await fs.mkdir(folder,{recursive:true})
  const server=await host()
  const context=await browser.newContext({isMobile:true,hasTouch:true,deviceScaleFactor:1,
    viewport:{width:390,height:844},reducedMotion:'reduce'})
  await context.route(/^https?:/,r=>r.request().url().startsWith(server.url)?r.continue():r.abort())
  const page=await context.newPage()
  page.setDefaultTimeout(18000)
  page.on('pageerror',e=>errors.push(e.stack||e.message))
  const shot=name=>page.screenshot({path:path.join(folder,'league-'+engine+'-'+name+'.png'),scale:'css'})
  const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  const tap=selector=>page.locator(selector).tap()
  const ready=(frame,turn)=>frame.waitForSelector('body[data-ready=true][data-phase=ready][data-turn="'+turn+'"]')
  const resize=async(width,height)=>{
    await page.setViewportSize({width,height})
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
  }
  async function inspect(name){
    const issues=await page.evaluate(()=>{
      const hub=document.querySelector('#skyLeague')
      const list=[]
      if(hub.scrollWidth>hub.clientWidth+1||document.documentElement.scrollWidth>innerWidth+1)list.push('horizontal overflow')
      for(const b of hub.querySelectorAll('button')){
        const r=b.getBoundingClientRect()
        if(!r.width||!r.height||getComputedStyle(b).visibility==='hidden')continue
        const label=b.getAttribute('aria-label')||b.textContent.trim()
        if(!label||Math.min(r.width,r.height)<43.9)list.push((label||'unnamed')+' below touch size')
      }
      return list
    })
    await shot(name)
    assert.deepEqual(issues,[],name+' layout')
  }
  async function enter(){
    await tap('[data-action="view:duel"]')
    await page.locator('[data-action="room:new"]').waitFor({state:'attached'})
    await tap('[data-action=league]')
    await page.locator('#skyLeague').waitFor()
  }
  async function launch(id){
    await tap('[data-fight="'+id+'"]')
    const frame=await (await page.waitForSelector('iframe#skyFrame')).contentFrame()
    await ready(frame,0)
    assert.equal(await frame.locator('body').getAttribute('data-mode'),'sprites')
    return frame
  }
  async function leave(frame){
    await frame.locator('#pause').tap()
    await frame.locator('#leagueExit').tap()
    await page.locator('#skyFrame').waitFor({state:'hidden'})
    await page.locator('#skyLeague').waitFor()
  }
  async function compare(frame,s){
    const hp=await frame.evaluate(()=>['friend','rival'].map(side=>
      Array.from(document.querySelectorAll('button[data-'+side+']'),el=>el.hidden?0:+el.querySelector('.hp b').textContent)))
    assert.deepEqual(hp,s.teams.map(t=>t.map(u=>u.hp)),'HP mismatch on turn '+s.turn)
  }
  async function play(frame,s,[actor,move,target]){
    const outcome=preview(s,{actor,move,target})
    const side=outcome.beats[0].targetSide
    const state=()=>frame.evaluate(()=>({...document.body.dataset}))
    const hit=sel=>frame.locator(sel).tap()
    if(+(await state()).actor!==actor)await hit('button[data-friend="'+actor+'"]')
    if((await state()).move!==move)await hit('button[data-move="'+move+'"]')
    if(+(await state()).target!==target)await hit('button[data-'+(side?'rival':'friend')+'="'+target+'"]')
    const choice=await state()
    assert.deepEqual([+choice.actor,choice.move,+choice.target,+choice.side],[actor,move,target,side])
    if(outcome.beats[0].critical){
      assert.deepEqual(await frame.locator('[data-rival][data-critical=true]').evaluateAll(bs=>bs.map(b=>+b.dataset.rival)),[target])
    }
    await hit('#commit')
    if(outcome.after.winner===null){
      await ready(frame,outcome.after.turn)
      await compare(frame,outcome.after)
    }
    return outcome.after
  }
  const campaign=({skyLeague,...all})=>all
  try{
    await page.goto(server.url+'seed')
    await page.evaluate(values=>{for(const [k,v] of Object.entries(values))localStorage.setItem(k,v)},seed)
    await page.goto(server.url)
    await page.waitForSelector('#havly')
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
    const original=campaign(await save())
    await enter()
    assert.deepEqual(errors,[])
    assert.equal(await page.locator('[data-pick]:not(:disabled)').count(),1)
    assert.equal(await page.locator('[data-pick=c1m2]').isDisabled(),true)
    for(const [w,h] of [[320,568],[568,320],[390,844]]){
      await resize(w,h)
      await inspect('route-'+w)
    }
    await tap('.skyChapter [data-archive]')
    assert.equal(await page.locator('.skyDialog [data-chapter]').count(),12)
    assert.equal(await page.locator('.skyDialog [data-chapter]:not(:disabled)').count(),1)
    await inspect('chapters')
    await tap('.skyDialog [data-dismiss]')
    const frame=await launch('c1m1')
    await frame.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/arena/sw.js'))
    let s=start(storm)
    await compare(frame,s)
    await shot('embedded')
    // An unrelated message cannot settle a match in the middle of a turn.
    const moves=opening.map(([actor,move,target])=>({actor,move,target}))
    await page.evaluate(({moves,team})=>window.postMessage({type:'sky-result',token:'stale',team,moves},location.origin),{moves,team:storm})
    for(const action of opening){
      if(!s.turn||s.turn===6)assert.deepEqual((await save()).skyLeague.records,{})
      if(s.turn===3)await resize(568,320)
      if(s.turn===7)await resize(320,568)
      s=await play(frame,s,action)
    }
    assert.equal(s.winner,0)
    await frame.waitForSelector('#leagueStars[aria-label="3 of 3 stars"]')
    await frame.waitForSelector('#podium[data-ready=true]')
    assert.equal(await frame.locator('#ending').textContent(),'Victory!')
    const won=(await save()).skyLeague.records
    assert.equal(won.c1m1.bits,7)
    assert.equal(won.c1m1.best,s.turn)
    assert.deepEqual(Object.keys(won),['c1m1'])
    await shot('win')
    await frame.locator('#leagueReturn').tap()
    await page.waitForSelector('#skyLeague')
    await page.waitForSelector('#skyFrame',{state:'hidden'})
    assert.equal(await page.locator('[data-pick=c1m2]').getAttribute('aria-pressed'),'true')
    await shot('after-win')
    await tap('[data-close-league]')
    if(!await page.locator('#havly').isVisible())await tap('[data-action="view:home"]')
    await page.waitForSelector('#havly')
    assert.deepEqual(campaign(await save()),original)
    // Both workers must survive reloading the island without an available server.
    server.offline()
    // WebKit's automation-level offline switch also blocks SW navigations.
    // The local origin now returns 503 for every resource on both engines.
    if(engine!=='webkit')await context.setOffline(true)
    await page.reload()
    await page.waitForSelector('#havly')
    await enter()
    assert.deepEqual(errors,[])
    assert.deepEqual((await save()).skyLeague.records,won)
    await tap('[data-pick=c1m1]')
    const rematch=await launch('c1m1')
    await play(rematch,start(storm),opening[0])
    await leave(rematch)
    assert.deepEqual((await save()).skyLeague.records,won)
    await tap('[data-league-tab=trials]')
    assert.equal(await page.locator('[data-pick]:not(:disabled)').count(),11)
    await inspect('trials')
    await tap('[data-pick=t-umbra]')
    const trial=await launch('t-umbra')
    const team=await trial.locator('button[data-friend]').evaluateAll(bs=>bs.map(b=>b.getAttribute('aria-label')))
    assert.ok(team.some(label=>label.includes('Umbracrown')),'The trial must include its loan dragon')
    await leave(trial)
    await tap('[data-league-tab=crests]')
    await inspect('crests')
    assert.equal(await page.locator('[data-equip]').count(),0)
    await tap('[data-league-tab=route]')
    assert.equal(await page.locator('[data-pick=c1m2]').isDisabled(),false)
    assert.deepEqual((await save()).skyLeague.records,won)
    assert.deepEqual(campaign(await save()),original)
    for(const [k,v] of Object.entries(unrelated))assert.equal(await page.evaluate(k=>localStorage.getItem(k),k),v)
    const lab=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),labKey)
    assert.deepEqual(lab.squad,standalone.squad)
    assert.equal(lab.arena,standalone.arena)
    assert.deepEqual(errors,[])
    console.log('PASS Sky League '+engine+', embedded 12-turn win, goal stars, saves, offline retry and hero trial')
  }catch(e){
    console.error(engine,errors,page.frames().map(f=>f.url()))
    await shot('failure').catch(()=>{})
    throw e
  }finally{
    await context.close()
    server.close()
  }
}

async function main(){
  const browser=process.env.QA_BROWSER==='webkit'
    ?await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
    :await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{await runLeague(browser)}finally{await browser.close()}
}

module.exports={runLeague}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
