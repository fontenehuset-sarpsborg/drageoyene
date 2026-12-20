// Focused phone test of the shipped parent, Adventure iframe and both workers.
// Run after the foundation build with node qa/foundation-adventure.cjs.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const {host}=require('./world-collection-mobile.cjs')
const {layout}=require('./adventure-mobile.cjs')
const key='vindfarerne-save-1',party=['hook','ribbon','fern']

async function fixture(){
  const {newSave}=await import('../docs/game.mjs')
  const {newNest,guide,hatch}=await import('../docs/pairings.mjs')
  const {readStarfall}=await import('../docs/starfall.mjs')
  const {rosterOf,readAdventure,apply}=await import('../src/adventure/progress.mjs')
  const {solution}=await import('../src/adventure/story.mjs')
  // Follow the real pedigree to Galehook, whose first parent is the Serpent.
  let nest=newNest()
  for(let step=guide(nest,'hook');step;step=guide(nest,'hook')){
    nest=hatch(nest,...step.parents)
    nest.roster.at(-1).born=nest.roster.length*22*86400000
  }
  const starfall=readStarfall({nursery:nest})
  const roster=rosterOf(starfall)
  assert.ok(party.every(id=>roster.includes(id)))
  const adventure=apply(readAdventure(null,roster),{action:'attempt',id:'m1',answers:solution('m1')},roster)
  return {...newSave(),name:'Keeper',muted:true,starfall,adventure}
}

// Read just the dragon layer, excluding labels, hit effects and background.
function painted(unit){
  const canvas=document.querySelector('.abArea canvas:not(.abFloor):not(.abFx)')
  const area=canvas.getBoundingClientRect(),box=unit.getBoundingClientRect()
  const tile=document.createElement('canvas')
  tile.width=tile.height=48
  const pen=tile.getContext('2d')
  pen.drawImage(canvas,box.left-area.left,box.top-area.top,box.width,box.height-32,0,0,48,48)
  const data=pen.getImageData(0,0,48,48).data
  let opaque=0
  for(let i=3;i<data.length;i+=4)if(data[i]>128)opaque++
  return opaque
}

async function run(){
  const {preview}=await import('../src/adventure/combat.mjs')
  const {buildFight}=await import('../src/adventure/progress.mjs')
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  const server=await host()
  try{
    const page=await browser.newPage({viewport:{width:320,height:568},deviceScaleFactor:1,isMobile:true,hasTouch:true})
    page.setDefaultTimeout(20000)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
    await page.route(/^https?:/,r=>r.request().url().startsWith(server.url)?r.continue():r.abort())
    await page.goto(server.url+'seed')
    await page.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,await fixture()])
    const save=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
    const frame=async()=>{
      const f=await (await page.waitForSelector('#adventureFrame')).contentFrame()
      await f.waitForSelector('body[data-ready=true]')
      return f
    }
    await page.goto(server.url+'#adventure')
    let game=await frame()
    const tap=selector=>game.locator(selector).tap()
    const original=(await save()).starfall
    await tap('#party')
    for(const [i,id] of party.slice(0,2).entries()){
      await tap('[data-slot="'+i+'"]')
      await tap('[data-dragon="'+id+'"]')
    }
    assert.deepEqual(await game.evaluate(layout),[],'team layout')
    await tap('#backMap')
    const selected=await save()
    assert.deepEqual(selected.adventure.party,party)
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/docs/sw.js'))
    await game.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/adventure/sw.js'))
    for(const renderer of ['live','sprites']){
      if(renderer==='sprites'){
        server.disconnect()
        await page.context().setOffline(true)
        await page.setViewportSize({width:568,height:320})
        await page.emulateMedia({reducedMotion:'reduce'})
        await page.reload()
        game=await frame()
        assert.deepEqual((await save()).adventure,selected.adventure,'offline lineup')
      }
      await tap('#questLog')
      await tap('[data-mission=m2]')
      await tap('#beginQuest')
      let state=buildFight(selected.adventure,'m2')
      for(const actor of [0,1]){
        const ally=game.locator('[data-unit="0-'+actor+'"]')
        if(actor)await ally.tap()
        await game.waitForSelector('.abBattle[data-phase=ready][data-actor="'+actor+'"]')
        assert.deepEqual(await game.evaluate(layout),[],renderer+' battle layout')
        assert.equal(await ally.getAttribute('data-id'),party[actor])
        assert.equal(await game.locator('.abBattle').getAttribute('data-render'),renderer)
        assert.ok(await ally.evaluate(painted)>100,renderer+' empty dragon '+party[actor])
        await tap('[data-ab=cast]')
        state=preview(state,{actor,move:'attack',target:0}).after
        await game.waitForSelector('.abBattle[data-phase=ready][data-turn="'+state.turn+'"]')
        assert.equal(await game.locator('.abBattle').getAttribute('data-render'),renderer)
        assert.equal(Number(await game.locator('[data-unit="1-0"]').getAttribute('data-hp')),state.teams[1][0].hp)
        assert.equal(Number(await ally.getAttribute('data-focus')),state.teams[0][actor].focus)
      }
    }
    assert.deepEqual((await save()).starfall,original,'battle changed the nursery')
    assert.deepEqual(errors,[])
    console.log('PASS Wyvern and Serpent in Adventure, WebGL strikes, saved party, offline portrait strikes and both phone orientations')
  }finally{server.close();await browser.close()}
}
if(require.main===module)run().catch(e=>{console.error(e);process.exitCode=1})
