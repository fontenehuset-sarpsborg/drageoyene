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
      if(!phase){
        await click('#focusDragon')
        await click('#reset')
        await click('[data-move="strike"]')
        await until('strike',()=>document.body.dataset.motion==='strike')
        sessionStorage.setItem('labSave',localStorage.getItem(key)??'empty')
        sessionStorage.setItem('qaPhase','labOffline')
        await report('stop serving lab')
        return location.reload()
      }
      check(phase==='labOffline','lab phase')
      const pick=id=>click('#'+id)
      await pick('baked')
      await until('2.5D',()=>document.body.dataset.mode==='baked')
      await pick('prev')
      await until('tier two',()=>document.body.dataset.tier==='2')
      await click('[data-move="flight"]')
      await until('flight',()=>document.body.dataset.motion==='flight')
      await pick('compare')
      await until('comparison',()=>document.querySelector('#reference[open]'))
      check((localStorage.getItem(key)??'empty')===sessionStorage.getItem('labSave'),'lab wrote to the game')
      await report('pass','Isolated Graphics Lab, motion, den, 2.5D, offline and comparison')
      return
    }
    throw Error('Incorrect test path')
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
      if(stage==='pass'||stage==='fail')finish(stage==='pass'&&labOffline)
      return
    }
    if(labOffline||(offline&&!file.startsWith('lab/')&&file!=='icon-192.png'))return res.writeHead(503).end()
    console.log(file)
    const mime=types[extname(file)]
    if(!mime||!/^(lab\/)?[\w.-]+$/.test(file))throw Error()
    let data=await readFile(new URL('../docs/'+file,import.meta.url))
    if(file==='index.html'||file==='lab/index.html')data=data.toString().replace('</body>','<script type="module">('+journey.toString()+')()</script></body>')
    res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-store','Content-Security-Policy':"connect-src 'self'"}).end(data)
  }catch{res.writeHead(404).end()}
})
const timer=setTimeout(()=>{console.error('iOS Safari timed out');finish(false)},240000)
server.listen(0,'127.0.0.1',()=>{
  const url='http://127.0.0.1:'+server.address().port+'/lab/'
  console.log(url)
  if(process.argv[2])execFileSync('xcrun',['simctl','openurl',process.argv[2],url],{timeout:75000})
})
