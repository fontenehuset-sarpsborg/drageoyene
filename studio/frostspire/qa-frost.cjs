// node studio/frostspire/qa-frost.cjs [chromium|webkit]
// CHROMIUM_PATH or WEBKIT_PATH may override Playwright's executable paths.
const fs=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {chromium,webkit}=require('playwright')
const F=require('./ice.js')
const key='windfarers-frostspire-v1'
const file=pathToFileURL(path.join(__dirname,'../../proof/Dragon-Isles-Frostspire.html')).href
const out=path.join(__dirname,'../../qa-results/frostspire')
const sizes=[[390,844],[320,568],[568,320],[667,375],[375,667],[412,915],[844,390],[768,1024]]
const dirs=['up','left','right','down']
const vectors={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}
const campaign=['vindfarerne-save-1','windfarers-standalone-adventure-v11-1','windfarers-standalone-emberfall-v11-1']
const pars=[2,4,5,6,7,8,11]

// Model each lane as an ordered list of cells ending at the first rock.
// Verify every hint against distances to the bell in the reverse graph.
function verifyRules(){
 let total=0,edges=0
 for(const [i,level] of F.levels.entries()){
   const id=s=>25*s.mask+s.at
   const source=F.begin(level),states=[source],seen=new Set([id(source)]),parents=new Map()
   assert.equal(level.par,pars[i])
   for(const s of states){
     if(F.won(level,s))continue
     for(const [dir,[dx,dy]] of Object.entries(vectors)){
       const route=Array.from({length:4},(_,j)=>[s.at%5+(j+1)*dx,Math.floor(s.at/5)+(j+1)*dy])
       const cells=[]
       for(const [x,y] of route){
         if(Math.min(x,y)<0||Math.max(x,y)>4||level.rocks.includes(5*y+x))break
         cells.push(5*y+x)
       }
       const next={at:cells.at(-1)??s.at,mask:level.shards.reduce((v,pos,j)=>cells.includes(pos)?v|(1<<j):v,s.mask)}
       assert.deepEqual(F.move(level,s,dir),next)
       const k=id(next)
       if(!seen.has(k)){seen.add(k);states.push(next)}
       if(!parents.has(k))parents.set(k,[])
       parents.get(k).push(id(s))
       edges++
     }
   }
   const win=25*((1<<level.shards.length)-1)+level.bell
   const queue=[win],dist=new Map([[win,0]])
   for(const k of queue){
     for(const from of parents.get(k)||[])if(!dist.has(from)){
       dist.set(from,1+dist.get(k));queue.push(from)
     }
   }
   for(const s of states){
     const steps=F.solve(level,s)
     if(!dist.has(id(s))){assert.equal(steps,null);continue}
     assert.equal(steps.length,dist.get(id(s)))
     const end=steps.reduce((p,dir)=>F.move(level,p,dir),s)
     assert.equal(id(end),win)
   }
   assert.equal(dist.get(id(source)),level.par)
   total+=states.length
 }
 assert.equal(F.levels.length,7)
 console.log('PASS 7 lakes,',total,'reachable states,',edges,'slides, par',pars.reduce((a,b)=>a+b))
}
function inspect(){
 const errors=[],w=innerWidth,h=innerHeight,doc=document.documentElement
 for(const el of [doc,document.body])if(el.scrollWidth>w+1||el.scrollHeight>h+1)
   errors.push([el.tagName,'scroll',el.scrollWidth,el.scrollHeight,w,h])
 const active=document.querySelector('dialog[open]')||document
 const controls=[...active.querySelectorAll('button,select,input,a[href]')]
 for(const el of (active===document?[document.getElementById('board'),...controls]:[active,...controls])){
   const r=el.getBoundingClientRect(),style=getComputedStyle(el),button=el.matches('button,input,a,select')
   if(!r.width||!r.height||style.visibility==='hidden'||style.display==='none')continue
   const name=el.id||el.dataset.dir||el.textContent.trim().slice(0,22)
   if(r.left < -1||r.top< -1||r.right>w+1||r.bottom>h+1)
      errors.push([name,'outside',...[r.x,r.y,r.width,r.height].map(Math.round)])
   if(button){
     if(Math.min(r.width,r.height)<43.9)errors.push([name,'small',+r.width.toFixed(1),+r.height.toFixed(1)])
     if(!el.getAttribute('aria-label')&&!el.title&&!el.textContent.trim())errors.push([name,'no accessible label'])
     const target=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
     if(!el.disabled&&!el.contains(target))errors.push([name,'covered',target?.id||target?.tagName])
   }
 }
 return errors
}
async function browserRun(name){
 const browser=name==='chromium'?await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']}):
   await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
    reducedMotion:process.env.QA_LIVE?'no-preference':'reduce',offline:name==='chromium'})
 const network=[],errors=[],issues=[]
 await ctx.route(/^https?:/,route=>{network.push(route.request().url());return route.abort()})
 const page=await ctx.newPage()
 page.setDefaultTimeout(8000)
 page.on('pageerror',e=>errors.push(e.message))
 const cdp=name==='chromium'?await ctx.newCDPSession(page):null
 const tap=selector=>page.locator(selector).tap()
 const shot=label=>page.screenshot({path:path.join(out,name+'-'+label+'.png'),scale:'css'})
 const data=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 const read=()=>page.locator('#board').evaluate(b=>({level:+b.dataset.level,at:+b.dataset.at,mask:+b.dataset.mask}))
 const arrows=dir=>page.keyboard.press('Arrow'+dir[0].toUpperCase()+dir.slice(1))
 const paint=()=>page.evaluate(async()=>{
    await document.fonts.ready
    await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode()))
    const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
    await next()
    const effects=document.getAnimations().filter(a=>a.effect?.getComputedTiming().endTime<1100)
    if(effects.length)await Promise.allSettled(effects.map(a=>a.finished))
    await next()
 })
 async function size([width,height],label,capture=true){
   await page.setViewportSize({width,height})
   await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[width,height])
   await paint()
   const problems=await page.evaluate(inspect)
   const id=label+'-'+width+'x'+height
   if(problems.length){issues.push([id,...problems]);console.warn(name,id,JSON.stringify(problems))}
   if(problems.length||capture)await shot(id)
 }
 async function swipe(dir){
    const r=await page.locator('#board').boundingBox()
    const sx=r.x+r.width/2,sy=r.y+r.height/2,d=.31*Math.min(r.width,r.height)
    const [dx,dy]=vectors[dir]
    if(cdp){
      for(let i=0;i<=5;i++)await cdp.send('Input.dispatchTouchEvent',{type:i?'touchMove':'touchStart',
       touchPoints:[{x:sx+(dx*d*i)/5,y:sy+(dy*d*i)/5,id:1}]})
      await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    }else{
      await page.mouse.move(sx,sy);await page.mouse.down()
      await page.mouse.move(sx+dx*d,sy+dy*d,{steps:5})
      await page.mouse.up()
    }
 }
 let i=0,l=F.levels[i],state=F.begin(l),moves=[]
 const expected=()=>({...state,level:i+1})
 async function verify(){
   const want=expected()
   await page.waitForFunction(({at,mask,level})=>{
     const b=document.getElementById('board')?.dataset
     return +b?.at===at&&+b?.mask===mask&&+b?.level===level
   },want)
   await paint()
   assert.deepEqual(await read(),want)
   if(F.won(l,state))return
   const cell=await page.locator('#board').evaluate(b=>{
     const r=b.getBoundingClientRect(),d=b.querySelector('#dragon').getBoundingClientRect()
     return [5*(d.x+d.width/2-r.x)/r.width,5*(d.y+d.height/2-r.y)/r.height]
   })
   assert.ok(Math.abs(cell[0]-.5-state.at%5)<.45&&Math.abs(cell[1]-.5-Math.floor(state.at/5))<.45,
     'Dragon missed cell '+state.at+' '+JSON.stringify(cell))
 }
 async function move(dir,kind='tap'){
   const next=F.move(l,state,dir)
   if(kind==='key')await arrows(dir)
   else if(kind==='swipe')await swipe(dir)
   else await tap('[data-dir="'+dir+'"]')
   if(next!==state)moves.push(dir)
   state=next
   await verify()
 }
 async function resume(){
    const before=await data()
    assert.equal(before.level,i)
    assert.deepEqual(before.moves,moves)
    await page.reload()
    await verify()
    assert.deepEqual(await data(),before)
 }
 async function hint(){
   const dir=F.solve(l,state)[0]
   await tap('#hint')
   await page.waitForSelector('[data-dir="'+dir+'"].hinted')
   assert.equal(await page.locator('#board .target').getAttribute('data-idx'),String(F.move(l,state,dir).at))
   assert.deepEqual(await read(),expected())
 }
 async function reset(selector='#reset'){
   await tap(selector)
   state=F.begin(l);moves=[]
   await verify()
 }
 try{
   await page.goto(file)
   await page.waitForSelector('#board #dragon')
   await verify()
   await page.evaluate(keys=>keys.forEach(k=>localStorage.setItem(k,'other campaign')),campaign)
   for(const s of sizes)await size(s,'lake',s[0]<400||s[1]<400)
   await size(sizes[0],'start')
   await tap('#sound')
   assert.equal((await data()).sound,true)
   await tap('#sound')
   assert.equal((await data()).sound,false)
   await tap('#book')
   await page.waitForSelector('dialog[open]')
   assert.equal(await page.locator('#daily:visible').count(),0)
   assert.equal(await page.locator('[data-stage]:disabled').count(),6)
   await shot('chooser')
   for(const s of [sizes[1],sizes[2],sizes[0]])await size(s,'choices',false)
   await arrows('left')
   assert.deepEqual(await read(),expected())
   await page.keyboard.press('Escape')
   await page.waitForSelector('dialog[open]',{state:'hidden'})
   await move('right','key')
   await move('right','swipe')
   assert.equal(moves.length,0)
   if(await page.locator('[data-dir=right]').isEnabled())await move('right')
   await hint()
   await shot('hint')
   await move('up','swipe')
   await reset('#undo')
   await tap('[data-idx="0"]')
   await verify()
   await page.keyboard.press('h')
   await tap('#board .target')
   moves.push('up');state=F.move(l,state,'up')
   await verify()
   await page.keyboard.press('z')
   moves=[];state=F.begin(l)
   await verify()
   await move('left','key')
   await reset()
   console.log(name,'swipe, blocked directions, undo, hint and reset')
   for(i=0;i<F.levels.length;i++){
     l=F.levels[i];state=F.begin(l);moves=[]
     await verify()
     await size(sizes[[0,1,2,3,4,5,6][i]],'level'+(i+1),i===6)
     if(i!==0)await hint()
     const route=F.solve(l,state)
     for(const [j,dir] of route.entries()){
       const old=state
       await move(dir,(i+j)%3===1?'key':'tap')
       if(i===1&&state.mask!==old.mask){
         await tap('#undo');moves.pop();state=old
         await verify()
         await move(dir)
       }
       if((i===1||i===6)&&j===Math.floor(route.length/2))await resume()
     }
     await page.waitForSelector('#next')
     assert.ok(F.won(l,state))
     const record=await data()
     assert.deepEqual(record.best.slice(0,i+1),pars.slice(0,i+1))
     if(i===0){
       for(const s of [sizes[1],sizes[2],sizes[0]])await size(s,'win')
       await arrows('left')
       assert.deepEqual(await data(),record,'input leaked behind win dialog')
       await reset('#again')
       for(const dir of ['down','up','right'])await move(dir)
       await page.waitForSelector('#next')
       assert.equal((await data()).best[0],2,'slower replay changed personal best')
     }
     console.log(name,'lake',i+1,'complete',record.best)
     await tap('#next')
   }
   for(const s of [sizes[1],sizes[2],sizes[0]])await size(s,'recap')
   assert.equal(await page.locator('[data-stage]:enabled').count(),7)
   assert.ok(await page.locator('#daily').isVisible())
   assert.match(await page.locator('dialog[open]').innerText(),/43 best moves/)
   assert.deepEqual((await data()).best,pars)
   await tap('#close')
   i=0;l=F.levels[0];state=F.begin(l);moves=[]
   await verify()
   await page.reload()
   await page.waitForSelector('#board')
   assert.deepEqual((await data()).best,pars)
   assert.ok(await page.evaluate(keys=>keys.every(k=>localStorage.getItem(k)==='other campaign'),campaign))
   await page.addInitScript(()=>{
     for(const name of ['localStorage','sessionStorage'])Object.defineProperty(window,name,{
       get(){throw new DOMException('Storage blocked','SecurityError')}
     })
   })
   await page.reload()
   i=0;l=F.levels[0];state=F.begin(l);moves=[]
   await verify()
   await move('up','key')
   await move('right')
   await page.waitForSelector('#next')
   assert.deepEqual(network,[])
   assert.deepEqual(errors,[])
   assert.deepEqual(issues,[])
   console.log('PASS',name,'all seven in local file, offline, resume and bests verified')
 }catch(e){
    await shot('error').catch(()=>{})
    console.error(name,'expected',expected(),'actual',await read().catch(()=>null),'moves',moves,'errors',errors,'network',network)
    console.error(await page.locator('body').innerText().catch(()=>null))
    throw e
 }finally{await browser.close()}
}
async function main(){
 fs.mkdirSync(out,{recursive:true})
 verifyRules()
 if(process.argv[2]==='rules')return
 const rows=await Promise.allSettled((process.argv[2]?[process.argv[2]]:['chromium','webkit']).map(browserRun))
 for(const row of rows)if(row.status==='rejected'){console.error(row.reason);process.exitCode=1}
}
module.exports={inspect}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
