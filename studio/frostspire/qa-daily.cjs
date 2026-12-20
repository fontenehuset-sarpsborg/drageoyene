// node studio/frostspire/qa-daily.cjs [chromium|webkit]
// Cold starts from an old-format local save with only six bells restored.
const assert=require('node:assert/strict')
const path=require('node:path')
const fs=require('node:fs')
const {pathToFileURL}=require('node:url')
const {chromium,webkit}=require('playwright')
const F=require('./ice.js')
const layouts=require('./daily.json')
const {inspect}=require('./qa-frost.cjs')
const key='windfarers-frostspire-v1',out=path.join(__dirname,'../../qa-results/frostspire')
const file=pathToFileURL(path.join(__dirname,'../../proof/Dragon-Isles-Frostspire.html')).href
const sizes=[[320,568],[568,320],[375,667],[667,375],[390,844]]
const pars=F.levels.map(l=>F.solve(l).length)
const axes=['left','down','right','up']
// Oslo midnight falls on the previous UTC date. These dates also include
// a 23-hour day where adding 24 hours would miss the next local midnight.
const dates=[
 ['2027-03-27T22:59:30Z','2027-03-27'],
 ['2027-03-27T23:00:30Z','2027-03-28'],
 ['2027-03-28T22:00:30Z','2027-03-29']
].map(([instant,day])=>{
 const number=Date.parse(day+'T00:00:00Z')/86400000
 return {instant,day,number,level:layouts[((number%365)+365)%365]}
})
const sorted=nums=>[...nums].sort((a,b)=>a-b)
function checkPack(){
 assert.equal(layouts.length,365)
 for(const l of layouts){
   const taken=[l.start,l.bell,...l.rocks,...l.shards]
   assert.ok(taken.every(n=>Number.isInteger(n)&&n>=0&&n<25))
   assert.equal(new Set(taken).size,taken.length)
   const path=F.solve(l)
   assert.ok(path?.length)
   assert.equal(path.length,l.par)
   assert.ok(F.won(l,path.reduce((s,d)=>F.move(l,s,d),F.begin(l))))
 }
 console.log('PASS 365 daily routes checked against par')
}
// Find a legal detour that still finishes, to distinguish best from latest.
function detour(l){
 const root=F.begin(l),queue=[[root,[]]]
 for(const [state,path] of queue){
   for(const dir of axes){
     const next=F.move(l,state,dir)
     if(next===state||F.won(l,next))continue
     const tail=F.solve(l,next)
     if(!tail)continue
     const longer=[...path,dir,...tail]
     if(longer.length>l.par)return longer
     if(path.length<3)queue.push([next,[...path,dir]])
   }
 }
 throw Error('No legal slower replay')
}
async function run(name){
 const browser=name==='chromium'?await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined}):
     await webkit.launch({executablePath:process.env.WEBKIT_PATH||undefined})
 const ctx=await browser.newContext({timezoneId:'Europe/Oslo',locale:'en-GB',
   isMobile:true,hasTouch:true,viewport:{width:390,height:844},offline:name==='chromium',reducedMotion:'reduce'})
 const network=[],errors=[],layout=[]
 await ctx.route(/^https?:/,req=>{network.push(req.request().url());return req.abort()})
 const page=await ctx.newPage()
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(8000)
 const shot=label=>page.screenshot({path:path.join(out,name+'-daily-'+label+'.png'),scale:'css'})
 const tap=s=>page.locator(s).tap()
 const data=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
 const nextFrame=()=>page.evaluate(async()=>{
   await document.fonts.ready
   await Promise.all([...document.images].map(i=>i.decode()))
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
 })
 async function size(label){
   for(const [width,height] of sizes){
     await page.setViewportSize({width,height})
     await page.waitForFunction(([w,h])=>w===innerWidth&&h===innerHeight,[width,height])
     await nextFrame()
     const errors=await page.evaluate(inspect),id=label+'-'+width
     if(errors.length){layout.push([id,...errors]);console.warn(name,id,JSON.stringify(errors))}
     if(errors.length||width===568||width===390||width===320)await shot(id)
   }
 }
 let day=dates[0],l=F.levels[6],state=F.begin(l),moves=[],results={}
 async function time(i){
   day=dates[i]
   await page.clock.setFixedTime(new Date(day.instant))
   if(i)await page.reload()
   else await page.goto(file)
   await page.waitForSelector('#board #dragon')
   const actual=await page.evaluate(()=>{
     const d=new Date()
     return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')
   })
   assert.equal(actual,day.day.split('-').map(Number).join('-'))
 }
 async function check(){
   const view=await page.locator('#board').evaluate(board=>{
     const positions=selector=>[...board.querySelectorAll(selector)].map(icon=>+icon.closest('.cell').dataset.idx)
     return {at:+board.dataset.at,mask:+board.dataset.mask,index:+board.dataset.level,
       rocks:positions('.rock'),shards:positions('.shard'),bell:positions('.gong')}
   })
   assert.deepEqual(view,{...state,index:l===F.levels[6]?7:8,rocks:sorted(l.rocks),bell:[l.bell],
      shards:sorted(l.shards.filter((_,i)=>!(state.mask&(1<<i))))})
 }
 async function progress(){
   const save=await data()
   assert.equal(save.level,7)
   assert.equal(save.day,day.number)
   assert.deepEqual(save.results,results)
   assert.deepEqual(save.best,pars)
   assert.deepEqual(save.moves,moves)
 }
 async function begin(){
   l=day.level;state=F.begin(l);moves=[]
   await page.waitForSelector('#board[data-level="8"]')
   await check()
   await progress()
   await tap('#hint')
   const first=F.solve(l)[0]
   assert.ok(await page.locator('[data-dir="'+first+'"].hinted').isVisible())
 }
 async function play(route){
   for(const dir of route){
     const next=F.move(l,state,dir)
     assert.notEqual(state,next)
     await tap('[data-dir="'+dir+'"]')
     state=next;moves.push(dir)
     await check()
   }
   if(!F.won(l,state))return
   await page.waitForSelector('#next')
   if(l===day.level){
     results[day.number]=Math.min(results[day.number]??Infinity,moves.length)
     assert.deepEqual((await data()).results,results)
     assert.deepEqual((await data()).best,pars)
     console.log(name,day.day,'moves',moves.length,'best',results[day.number])
   }
 }
 try{
   await time(0)
   const legacy={level:6,sound:false,best:[...pars.slice(0,6),0],moves:[]}
   await page.evaluate(([key,seed])=>localStorage.setItem(key,JSON.stringify(seed)),[key,legacy])
   await page.reload()
   await check()
   await tap('#book')
   assert.equal(await page.locator('#daily:visible').count(),0)
   await tap('#close')
   await play(F.solve(l))
   await tap('#next')
   await tap('#daily')
   await begin()
   await size('ice')
   const route=F.solve(l),half=Math.floor(route.length/2)
   await play(route.slice(0,half))
   await progress()
   await page.reload()
   await check()
   await progress()
   await play(route.slice(half))
   await size('win')
   await tap('#again')
   await begin()
   await play(detour(l))
   assert.equal(results[day.number],l.par)
   await tap('#next')
   await page.waitForSelector('#daily')
   await size('recap')
   await tap('[data-stage="2"]')
   await page.waitForSelector('#board[data-level="3"]')
   assert.deepEqual((await data()).results,results)
   await tap('#book')
   await size('book')
   await tap('#daily')
   await begin()
   await play(F.solve(l).slice(0,1))
   await progress()
   await time(1)
   await begin()
   await play(detour(l))
   assert.ok(results[day.number]>l.par)
   await tap('#again')
   await begin()
   await play(F.solve(l))
   assert.equal(results[day.number],l.par)
   await tap('#again')
   await begin()
   await play(F.solve(l).slice(0,1))
   await time(2)
   await begin()
   await play(F.solve(l))
   await tap('#next')
   await page.waitForSelector('#daily')
   assert.deepEqual((await data()).results,results)
   assert.deepEqual(network,[])
   assert.deepEqual(errors,[])
   assert.deepEqual(layout,[])
   console.log('PASS',name,'unlock, optimal and slower replay, reload, return, Oslo midnight and DST')
 }catch(e){
   await shot('error').catch(()=>{})
   console.error(name,day.day,'storage',await data().catch(()=>null),'errors',errors,'network',network)
   console.error(await page.locator('body').innerText().catch(()=>null))
   throw e
 }finally{await browser.close()}
}
async function main(){
 fs.mkdirSync(out,{recursive:true})
 checkPack()
 if(process.argv[2]==='rules')return
 const rows=await Promise.allSettled((process.argv[2]?[process.argv[2]]:['chromium','webkit']).map(run))
 for(const row of rows)if(row.status==='rejected'){console.error(row.reason);process.exitCode=1}
}
main().catch(e=>{console.error(e);process.exitCode=1})
