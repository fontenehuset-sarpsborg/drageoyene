// Exercise the PWA inside iOS Simulator's own Safari. Keep the test driver
// out of the published app and use a new local origin on every run.
import {execFileSync} from 'node:child_process'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'

async function journey(){
  const key='vindfarerne-save-1'
  const save=()=>JSON.parse(localStorage.getItem(key))
  const report=async(stage,detail='')=>{
    const res=await fetch('/api/ios',{method:'POST',body:JSON.stringify({stage,detail})})
    if(!res.ok)throw Error('Unable to report '+stage)
  }
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
  async function until(label,check){
    for(let n=0;n<180;n++){
      const value=check()
      if(value)return value
      await pause(100)
    }
    throw Error('Timed out at '+label)
  }
  function check(ok,label){if(!ok)throw Error(label)}
  const find=selector=>[...document.querySelectorAll(selector)].find(el=>el.offsetWidth&&!el.disabled)
  const click=async(selector)=>{
    const el=await until(selector,()=>find(selector))
    el.scrollIntoView({block:'nearest'})
    await pause(100)
    el.click()
  }
  const act=id=>click('[data-action="'+id+'"]')
  const town=id=>click('[data-town="'+id+'"]')
  const turn=n=>until('turn '+n,()=>document.querySelector('.battle-head')?.textContent.includes('Turn '+n))
  try{
    const phase=sessionStorage.getItem('qaPhase')
    await report('Safari',[navigator.userAgent,innerWidth,innerHeight,phase])
    if(location.pathname.endsWith('/lab/')){
      await until('lab rendering',()=>document.body.dataset.ready==='true')
      await report('Graphics Lab',document.body.dataset.mode)
      await until('lab worker',()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/lab/sw.js'))
      if(phase==='lab'){
        sessionStorage.setItem('qaPhase','labOffline')
        await report('stop serving lab')
        return location.reload()
      }
      check(phase==='labOffline','lab phase')
      const pick=id=>click('#'+id)
      check(document.body.dataset.mode==='baked','iOS reload should use the 2.5D cache')
      await pick('baked')
      await until('2.5D',()=>document.body.dataset.mode==='baked')
      await pick('prev')
      await until('tier two',()=>document.body.dataset.tier==='2')
      await click('[data-move="flight"]')
      await until('flight',()=>document.body.dataset.motion==='flight')
      await pick('compare')
      await until('comparison',()=>document.querySelector('#reference[open]'))
      check(localStorage.getItem(key)===sessionStorage.getItem('labSave'),'lab wrote to the game')
      await click('#reference [data-close]')
      if(!document.getElementById('live').disabled){
        await pick('live')
        await until('3D on demand',()=>document.body.dataset.mode==='live')
        await report('3D restored offline')
      }
      await report('pass','Offline game, growth, collection, Journey, Academy, lab and comparison')
      return
    }
    await until('island',()=>find('[data-action^="start:"]'))
    await until('service worker',()=>navigator.serviceWorker?.controller)
    if(!phase){
      const s=save()
      s.clears[0]={medals:3,score:800}
      delete s.growthVersion
      s.levels.fern=5
      localStorage.setItem(key,JSON.stringify(s))
      sessionStorage.setItem('qaPhase','build')
      await report('cache ready',await caches.keys())
      return location.reload()
    }
    if(phase==='build'){
      const coins=save().coins
      await town('shop:0')
      await town('buy:20')
      await town('confirm')
      check(save().coins===coins-60,'Academy price')
      await click('.placed [data-kind="20"]')
      await act('academy')
      await until('Academy',()=>document.querySelector('.academyPanel'))
      check(document.querySelector('#app').inert,'background interactive')
      await report('placed')
      await act('lesson:1')
      await turn(0)
      await act('move:attack')
      await turn(1)
      await act('move:skill')
      await act('returnAcademy:build')
      await act('equipAlt:skill')
      await act('trainStat:power')
      await act('saveAcademy')
      const training=save().academy.ember
      check(training.best[1]===2&&training.build.skill&&training.build.power===1,'lesson reward')
      await act('close')
      await act('journey')
      await until('Mira',()=>document.querySelector('.journeyPanel .mira')?.naturalWidth)
      await act('collect:beach')
      await act('journalTab:honors')
      await act('wear:pilot')
      check(save().journey.worn==='pilot'&&save().coins===coins-60+20,'Journey reward and crest')
      sessionStorage.setItem('keeper',JSON.stringify(save().journey))
      await report('Reed Beach reward collected and pilot crest equipped')
      sessionStorage.setItem('expected',JSON.stringify(training))
      sessionStorage.setItem('qaPhase','offline')
      await report('stop serving assets')
      return location.reload()
    }
    check(phase==='offline'&&JSON.stringify(save().academy.ember)===sessionStorage.getItem('expected'),'saved build after reload')
    check(JSON.stringify(save().journey)===sessionStorage.getItem('keeper'),'Journey after reload')
    await until('island crest',()=>document.querySelector('.keeperKey .keeperCrest'))
    await act('journey')
    check(!find('[data-action="collect:beach"]'),'repeated reward')
    await act('close')
    await act('view:dragons')
    const before=save()
    await act('codex')
    check(document.querySelectorAll('.codexTile.unknown').length===4,'unseen species')
    await act('codexTab:progress')
    await act('codexFilter:Fire')
    check(document.querySelectorAll('.codexTile').length===6,'Fire filter')
    await act('codexEntry:ember')
    await act('lineage:ember')
    check(document.querySelector('.kinRoot')&&document.querySelector('#app').inert,'family tree')
    await act('codexTab:families')
    await act('codexClaim:first')
    check(save().collection.claimed.includes('first')&&save().coins===before.coins+30&&save().food===before.food+12,'First Flight reward')
    await act('close')
    await act('codex')
    await act('codexTab:families')
    check(!find('[data-action="codexClaim:first"]'),'duplicate family claim')
    const guide=document.querySelector('.codexContent')
    check(guide.scrollWidth<=guide.clientWidth+1,'Collection overflow')
    await report('Collection offline',document.querySelector('.codexTally').textContent)
    await act('close')
    await act('inspect:ember')
    check(document.querySelector('.identityPanel .passiveName')?.textContent==='Last Ember','species passive offline')
    check(document.querySelector('.identityGrowth')?.textContent.includes('116 HP'),'species growth offline')
    check(save().levels.fern===15&&save().growthVersion===3,'legacy adult offline')
    check(document.querySelector('.specimen .growthTrack')?.textContent.includes('Level 1 / 20'),'growth track offline')
    await act('academy:ember')
    await act('academyTab:build')
    const selected=await until('equipped signature',()=>find('[data-action="equipAlt:skill"]'))
    check(selected.getAttribute('aria-pressed')==='true'&&selected.textContent.includes('Phoenix Feather'),'loadout display')
    const panel=document.querySelector('.academyPanel')
    check(panel.scrollWidth<=panel.clientWidth+1,'Academy overflow')
    check(getComputedStyle(panel.querySelector('select')).fontSize==='16px','student font size')
    await report('game complete','Collection, Journey, crest, Academy training and equipped signature after offline reload')
    sessionStorage.setItem('qaPhase','lab')
    sessionStorage.setItem('labSave',localStorage.getItem(key))
    location.href='./lab/'
  }catch(e){await report('fail',String(e))}
}

const types={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.css':'text/css',
  '.webp':'image/webp','.png':'image/png','.webmanifest':'application/manifest+json'}
let offline=false,labOffline=false
function finish(ok){
  clearTimeout(timer)
  process.exitCode=ok?0:1
  server.close()
  setTimeout(()=>server.closeAllConnections(),300).unref()
}
const server=createServer(async(req,res)=>{
  try{
    let file=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
    if(file==='lab/')file='lab/index.html'
    if(file==='api/ios'&&req.method==='POST'){
      let body=''
      for await(const part of req){body+=part;if(body.length>4096)throw Error()}
      const {stage,detail}=JSON.parse(body)
      console.log(JSON.stringify({stage,detail}))
      if(stage==='stop serving assets')offline=true
      if(stage==='stop serving lab')labOffline=true
      res.writeHead(200).end('ok')
      if(stage==='pass'||stage==='fail')finish(stage==='pass'&&offline&&labOffline)
      return
    }
    if(labOffline||(offline&&!file.startsWith('lab/')&&file!=='icon-192.png'))return res.writeHead(503).end()
    const mime=types[extname(file)]
    if(!mime||!/^(lab\/)?[\w.-]+$/.test(file))throw Error()
    let data=await readFile(new URL('../docs/'+file,import.meta.url))
    if(file==='index.html'||file==='lab/index.html')data=data.toString().replace('</body>','<script type="module">('+journey.toString()+')()</script></body>')
    res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store','Content-Security-Policy':"connect-src 'self'"}).end(data)
  }catch{res.writeHead(404).end()}
})
const timer=setTimeout(()=>{console.error('iOS Safari timed out');finish(false)},240000)
server.listen(0,'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/'
  console.log(url)
  if(process.argv[2])execFileSync('xcrun',['simctl','openurl',process.argv[2],url])
})
