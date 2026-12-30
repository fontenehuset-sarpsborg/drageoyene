// Browser check of the Development Center. Writes screens to qa-results.
const assert=require('node:assert/strict')
const {createServer}=require('node:http')
const {readFile,mkdir}=require('node:fs/promises')
const path=require('node:path')
const feedURL='https://api.github.com/repos/fontenehuset-sarpsborg/drageoyene/contents/production/knowledge/capabilities.json?ref=capabilities-feed'
const playwright=require('playwright')
const root=path.resolve(__dirname,'..'),out=path.join(root,'qa-results')
const types={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.webmanifest':'application/manifest+json','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png'}
const server=createServer(async(q,r)=>{
  const file=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'))
  try{if(!file.startsWith(root+path.sep))throw 0;const body=await readFile(file);r.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});r.end(body)}catch{r.writeHead(404);r.end()}
})
const routes=['oversikt','pipeline','nytt','creator','avstemming','arkiv','factory','vurdering','playground','drager','drager/classic','drager/wyvern','drager/serpent?art=ribbon&alder=baby','deler','bygg','animasjoner','effekter','egg','functions',...['play','configuration','design','inspiration','versions','feedback','documentation','approval'].map(t=>'lab/combat/'+t),'lab/farming/play','lab/ui/design','lab/events/documentation','inspirasjon','ressurser','system','stil','mer','kveldslab','kontor','kunnskap','logg','prosjekt','veikart','agenter','verktoy','ko','notater','dok/design/ART-DIRECTION.md']
const live=/^(drager\/|deler|bygg|animasjoner|effekter)/
const corners=[[0,0,0],[9,0,0],[0,9,0],[0,0,9]]
const solid='solid t\n'+[[0,2,1],[0,1,3],[0,3,2],[1,2,3]].map(f=>'facet normal 0 0 0\nouter loop\n'+f.map(i=>'vertex '+corners[i].join(' ')).join('\n')+'\nendloop\nendfacet\n').join('')+'endsolid t'
// Copy the visible canvas right after a drawn frame and count its solid pixels.
const pixels=page=>page.evaluate(()=>new Promise(done=>{
  const look=()=>{
    const c=[...document.querySelectorAll('.screen canvas')].find(c=>c.offsetWidth)
    if(!c)return {n:0,sum:0}
    const t=document.createElement('canvas');t.width=t.height=48
    const pen=t.getContext('2d');pen.drawImage(c,0,0,48,48)
    const d=pen.getImageData(0,0,48,48).data;let n=0,sum=0
    for(let i=0;i<d.length;i+=4)if(d[i+3]>128){n++;sum=(sum*31+d[i]+d[i+1]*3+d[i+2]*7)%1000003}
    return {n,sum}
  }
  let tries=0
  const wait=()=>{const r=look();r.n>60||++tries>400?done(r):requestAnimationFrame(wait)}
  requestAnimationFrame(wait)
}))
;(async()=>{
  await mkdir(out,{recursive:true})
  await new Promise(done=>server.listen(0,'127.0.0.1',done))
  const origin='http://127.0.0.1:'+server.address().port,url=origin+'/docs/development-center/'
  const browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.QA_BROWSER?[]:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  try{
    for(const [width,height] of [[320,568],[568,320],[390,844],[1280,800]]){
      const context=await browser.newContext({viewport:{width,height},hasTouch:width<900}),page=await context.newPage(),errors=[];await require('./portal-stage.cjs').quiet(context)
      const feed=JSON.parse(await readFile(path.join(root,'production/knowledge/capabilities.json'),'utf8'))
      const fixture={...feed,findings:[...feed.findings,{...feed.findings[0],id:'qa-new-capability',origin:'new',title:'Ny testanbefaling'}]}
      let badFeed=false
      await context.route(feedURL,r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(badFeed?{}:{encoding:'base64',content:Buffer.from(JSON.stringify(fixture)).toString('base64')})}))
      page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>m.type()==='error'&&errors.push(m.text()))
      page.on('request',r=>/* only the public list of changes and capability feed */r.url()===feedURL||r.url()==='https://api.github.com/repos/fontenehuset-sarpsborg/drageoyene/pulls?state=all&base=main&sort=updated&direction=desc&per_page=60'||/^(blob:|data:)/.test(r.url())||r.url().startsWith(origin)||errors.push('external '+r.url()))
      page.on('response',r=>r.status()<400||errors.push(r.status()+' '+r.url()))
      await page.goto(url);await page.waitForSelector('.feature')
      await page.evaluate(()=>localStorage.setItem('vindfarerne-save-1','untouched'))
      for(const route of process.env.QA_CAPABILITIES_ONLY?['kunnskap']:routes){
        await page.evaluate(r=>{location.hash=r},route)
        await page.waitForSelector('main[data-page="'+route.split(/[/?]/)[0]+'"]')
        await page.waitForSelector('main h1',{state:'attached'})
        if(route==='arkiv')await page.waitForSelector('.formmap')
        if(route==='playground')await page.waitForSelector('.rig-play')
        if(route==='kunnskap'){
          const first=page.locator('.capability-finding').first()
          await first.getByRole('heading',{name:'Ny testanbefaling'}).waitFor()
          await page.screenshot({path:path.join(out,'capabilities-'+width+'x'+height+'-initial.png')})
          await first.getByRole('button',{name:'Godkjenn utprøving'}).click()
          await page.getByRole('button',{name:'Vis behandlede'}).click()
          await first.getByRole('heading',{name:'Stresstest av modulære dragedeler'}).waitFor()
          await page.getByText('Godkjent for utprøving',{exact:true}).waitFor()
          await page.reload();await page.getByRole('button',{name:'Vis behandlede'}).click()
          await page.getByText('Godkjent for utprøving',{exact:true}).waitFor()
          await page.getByRole('button',{name:'Angre valget',exact:true}).click()
          await page.locator('.capability-finding').first().getByRole('heading',{name:'Ny testanbefaling'}).waitFor()
          const st=await page.evaluate(async()=>{const w=await (await import('/docs/development-center/studio.mjs')).studio();return {decisions:w.all('decision').filter(d=>d.scope==='external-capability').map(d=>d.state),approvals:w.all('approval').length}})
          assert.deepEqual(st,{decisions:['pending'],approvals:0})
          badFeed=true;await page.getByRole('button',{name:'Hent nye funn'}).click()
          await page.getByText(/viser sist mottatte feed/).waitFor()
          await page.locator('.capability-finding').first().getByRole('heading',{name:'Ny testanbefaling'}).waitFor()
          badFeed=false
        }
        if(live.test(route)){await page.waitForSelector('.screen canvas:visible');const seen=await pixels(page);assert.ok(seen?.n>60,route+' drew nothing at '+width)}
        if(route.startsWith('dok/'))await page.waitForSelector('.note h1')
        const bad=await page.evaluate(()=>{
          const found=[],wide=document.documentElement
          if(wide.scrollWidth>wide.clientWidth)found.push('page overflows '+wide.scrollWidth)
          if(!location.hash.startsWith('#dok')&&/\b(false|undefined|null|NaN)/.test(document.querySelector('main').innerText))found.push('raw value on screen')
          if(document.querySelectorAll('main h1').length!==1)found.push('headings '+document.querySelectorAll('main h1').length)
          for(const e of document.querySelectorAll('main button,main .button,main .tabs a,select,input:not([type=radio]):not([type=file]):not([type=checkbox]):not([type=color]),summary,nav a,.choices label,.add label,.tiles a,.plans a')){
            const b=e.getBoundingClientRect()
            if(b.width&&(b.height<(e.matches('.wideonly')?35.5:43.5)||b.width<43.5||!e.closest('.strip,.tabs,.setrow')&&(b.right>innerWidth+1||b.left<-1)))found.push(e.textContent.slice(0,30)+' '+Math.round(b.width)+'x'+Math.round(b.height))
          }
          for(const a of document.querySelectorAll('a[href]'))if(!a.getAttribute('href').startsWith('#')&&!a.hasAttribute('download'))found.push('leaves the portal: '+a.href)
          return found
        })
        assert.deepEqual(bad,[],route+' at '+width+'x'+height)
        await page.screenshot({path:path.join(out,'devcenter-'+width+'x'+height+'-'+route.replace(/\W+/g,'-')+'.png')})
      }
      if(process.env.QA_CAPABILITIES_ONLY){assert.deepEqual(errors,[]);await context.close();console.log('PASS capabilities',width+'x'+height);continue}
      await require('./evening-mobile.cjs')(page,url)
      // Comparing proportions is a display choice. It must not switch the
      // comment target or make a younger Mech available.
      await page.goto(url+'#familier/hydra')
      const compare=page.getByRole('checkbox',{name:'Vis i lik høyde'})
      const figures=page.locator('.family-strip img')
      await compare.waitFor()
      assert.equal(await figures.count(),1)
      await page.locator('.family-question button').click()
      const draft=page.locator('main details.ideas textarea')
      await draft.fill('Hydra i lik høyde')
      await compare.check()
      await figures.evaluateAll(list=>Promise.all(list.map(img=>img.decode())))
      assert.equal(await figures.count(),3)
      const heights=await page.locator('.family-strip .single').evaluateAll(list=>list.map(box=>box.offsetHeight))
      assert.ok(Math.min(...heights)>35&&Math.max(...heights)-Math.min(...heights)<=1)
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      await compare.uncheck()
      assert.equal(await figures.count(),1)
      assert.equal(await draft.inputValue(),'Hydra i lik høyde')
      assert.equal(new URL(page.url()).hash,'#familier/hydra')
      await draft.fill('')
      await page.goto(url+'#familier/mech?alder=baby')
      await page.waitForFunction(()=>location.hash==='#familier/mech')
      assert.equal(await page.locator('.family-ages, .family-compare').count(),0)
      // Architecture first, then species, age, part and back to the whole dragon.
      await page.goto(url+'#drager');await page.click('.plans .classic');await page.waitForSelector('.screen canvas:visible')
      const ember=await pixels(page)
      await page.click('button[aria-label=Neste]');assert.match(page.url(),/art=brook/)
      await page.waitForFunction(()=>document.querySelector('.about h1').textContent==='Reedwing')
      await page.evaluate(()=>{location.hash='drager/classic?art=ashdrift'});await page.waitForFunction(()=>document.querySelector('.about h1')?.textContent==='Ashdrift')
      await page.getByRole('radio',{name:'Baby'}).check();assert.match(page.url(),/alder=baby/)
      assert.notEqual((await pixels(page)).sum,ember.sum)
      await page.getByRole('radio',{name:'Voksen'}).check();await page.getByRole('button',{name:/Røykspiral/}).click()
      assert.match(await page.locator('.screen canvas:visible').getAttribute('aria-label'),/Røykspiral fra Ashdrift/);assert.ok((await pixels(page)).n>60)
      assert.equal(await page.locator('.chips [aria-pressed=true]').innerText().then(t=>/Røykspiral/.test(t)),true)
      await page.getByRole('button',{name:'Hele dragen'}).click();await pixels(page)
      await page.getByRole('button',{name:'Stor visning'}).click()
      assert.deepEqual(await page.evaluate(()=>{const b=document.querySelector('.view').getBoundingClientRect();return [b.width,b.height]}),[width,height])
      const here=page.url()
      await page.goBack();await page.waitForFunction(()=>!document.querySelector('.view.big'));assert.equal(page.url(),here)
      await page.getByRole('button',{name:'Stor visning'}).click();await page.getByRole('button',{name:'Lukk stor visning'}).click();await page.waitForFunction(()=>!document.querySelector('.view.big'));assert.equal(page.url(),here)
      // Search goes straight to the dragon.
      await page.goto(url+'#drager');await page.fill('#sok','solst');await page.click('.results a');await page.waitForFunction(()=>document.querySelector('.about h1')?.textContent==='Solstice')
      // Scrubbing stops playback on the chosen frame.
      await page.goto(url+'#animasjoner');await page.waitForSelector('.player')
      await page.locator('.player input').evaluate(e=>{e.value=500;e.dispatchEvent(new Event('input'))})
      await page.waitForFunction(()=>document.querySelector('.player button').textContent==='Spill av'&&document.querySelector('.clock').textContent==='1,50 s')
      // The mock queue still changes only this rehearsal.
      await page.goto(url+'#ko');const job=page.locator('[data-job="1"]')
      await page.click('button.gold');await job.locator('[data-action=pause]').click();await page.reload();assert.equal(await job.getAttribute('data-state'),'paused')
      await job.locator('[data-action=cancel]').click();assert.equal(await job.getAttribute('data-state'),'cancelled')
      assert.equal(await page.evaluate(()=>localStorage.getItem('vindfarerne-save-1')),'untouched')
      assert.deepEqual(errors,[]);await context.close();console.log('PASS',width+'x'+height)
    }
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
