// The viewer never serves responses for the game's battle routes.
const prefix='windfarers-ember-viewer-'
const version=prefix+'877700b22aabe2a6'
const files=['./','index.html','viewer.css','viewer.mjs','concept.webp','../combat/sky.webp',
  '../../sigils.webp','../../icon-192.png','turn-idle.webp','turn-walk.webp','turn-flight.webp','turn-strike.webp']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))
})
