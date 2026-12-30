// A separate worker for Dev Studio. It never owns the game scope, cache, player
// storage, GitHub requests or model downloads.
// Each release is a complete, verified public shell. A failed update never
// replaces the previous one. Only explicit public files may enter this cache.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
const scope=new URL(self.registration.scope)
const prefix='dragon-isles-studio-shell-v1:'+scope.pathname+':'
const marker=new URL('release.json',scope).href
const symbols=new URL('../lab/arena/icons.mjs',scope).href
const validVersion=v=>/^[a-f0-9]{16}$/.test(v)
function publicFile(name){
  return ['index.html','data.json','pipeline/revisions.json','pipeline/player-profiles.json',
    'manifest.webmanifest','start.js','../lab/arena/icons.mjs'].includes(name)||
    /^(?:[a-z0-9-]+\/)*[\w.-]+\.(?:css|mjs)$/.test(name)||
    /^(?:icons\/studio-\d+\.png|production\/families\/[a-z-]+\.webp)$/.test(name)
}
async function active(){
  const key=await (await caches.open(prefix+'active')).match(marker)
  return key&&key.text()
}
async function collect({release,assets}){
  if(!validVersion(release)||!assets?.['index.html']||!assets['app.mjs']||!assets['data.json']||!assets['../lab/arena/icons.mjs'])return false
  const list=Object.entries(assets)
  if(!list.every(([name,hash])=>publicFile(name)&&/^[a-f0-9]{64}$/.test(hash)))return false
  if(await active()===release&&await caches.has(prefix+release)){
    const cache=await caches.open(prefix+release)
    if((await cache.keys()).length===list.length)return true
  }
  // Fetch only credential-free public paths. Abort on stale CDN contents,
  // incomplete deploys, error pages or unexpected redirects.
  const verified=[]
  async function next(){
    while(list.length){
      const [file,hash]=list.pop(),url=new URL(file,scope)
      const r=await fetch(url,{cache:'no-cache',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)})
      if(!r.ok||r.redirected||r.status!==200)throw Error('Incomplete Studio release')
      const bytes=await r.clone().arrayBuffer()
      const digest=await crypto.subtle.digest('SHA-256',bytes)
      const actual=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('')
      if(actual!==hash)throw Error('Mixed Studio releases')
      verified.push([url.href,r])
    }
  }
  await Promise.all(Array.from({length:6},next))
  const name=prefix+release,cache=await caches.open(name)
  await Promise.all(verified.map(([url,r])=>cache.put(url,r)))
  const meta=await caches.open(prefix+'active')
  await meta.put(marker,new Response(release))
  for(const key of await caches.keys()){
    if(key.startsWith(prefix)&&validVersion(key.slice(prefix.length))&&key!==name)await caches.delete(key)
  }
  return true
}
let task=Promise.resolve()
function update(r){
  if(!r.ok||r.redirected||r.url!==marker)return
  // Keep one candidate in flight. A later foreground poll will retry if a
  // deployment was interrupted or the device was full.
  task=task.then(async()=>collect(await r.json())).catch(()=>false)
  return task
}
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('message',event=>{
  if(event.data!=='check-shell'||!event.source?.url?.startsWith(scope.href))return
  event.waitUntil(fetch(marker,{cache:'no-cache',credentials:'omit',redirect:'error'}).then(update).catch(()=>false))
})
async function fallback(key,cause){
  const current=await active()
  if(current&&validVersion(current)){
    const r=await (await caches.open(prefix+current)).match(key)
    if(r)return r
  }
  throw cause
}
const updating=new Map()
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url)
  url.hash=''
  if(event.request.method!=='GET'||url.origin!==scope.origin||event.request.headers?.has('authorization')||event.request.headers?.has('range'))return
  if(!url.pathname.startsWith(scope.pathname)&&url.href!==symbols)return
  const now=Date.now(),navigation=event.request.mode==='navigate'
  for(const [id,until] of updating)if(until<=now)updating.delete(id)
  const fresh=navigation?/^[a-f0-9]{16}$/.test(url.searchParams.get('studio')):updating.has(event.clientId)
  if(navigation&&fresh&&event.resultingClientId)updating.set(event.resultingClientId,now+60000)
  if(url.href===marker){
    // Don't trigger the page's reload while a CDN is returning a mix of old
    // and new files. The next foreground poll will try the same release.
    event.respondWith(fetch(event.request,{cache:'no-cache'}).then(async r=>{
      if(!r.ok)return r
      const complete=await update(r.clone())
      return complete?r:new Response(null,{status:503})
    }))
    return
  }
  if(navigation&&fresh)url.searchParams.delete('studio')
  if(/^\?v=\d+$/.test(url.search)&&/\/production\/families\/[a-z-]+\.webp$/.test(url.pathname))url.search=''
  if(url.search)return
  if(url.href===scope.href)url.pathname+='index.html'
  if(url.href!==symbols&&!publicFile(url.pathname.slice(scope.pathname.length)))return
  if(url.href===symbols&&navigation)return
  const request=fetch(event.request,fresh?{cache:'reload'}:{cache:'no-cache'})
  event.respondWith(request.then(r=>r?.status>=500?fallback(url.href).catch(()=>r):r,cause=>fallback(url.href,cause)))
})

// Only fixed labels and destinations are allowed on a lock screen.
self.addEventListener('push',event=>{
  const kind=event.data?.text()
  const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Oslo',hour:'2-digit',hourCycle:'h23'}).format(new Date()))
  if(hour<7||hour>=22||!['ideas','owner','model','delivery'].includes(kind))return
  event.waitUntil(self.registration.showNotification('Dragon Isles Dev Studio',{
    body:'Noe venter på svaret ditt.',tag:'studio-review',icon:new URL('icons/studio-192.png',scope).href
  }))
})
self.addEventListener('notificationclick',event=>{
  event.notification.close()
  const url=new URL('#nytt?venter',scope)
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:'window'})
    const tab=tabs.find(t=>t.url===url.href)
    if(tab)return tab.focus()
    return self.clients.openWindow(url.href)
  })())
})
