// Built by studio/build-arena.cjs. Scoped to the arena, also used for embedded league matches.
const prefix='windfarers-arena5-'
const version=prefix+'54ae1e76258c461f'
const files=["./","index.html","arena.css","arena.mjs","crew-idle.webp","crew-strike.webp","../combat/sky.webp","../combat/ring.webp","../../icon-192.png","../bloodline/faces.webp?pages=50","../bloodline/ember.webp","../bloodline/brook.webp","../bloodline/fern.webp","../bloodline/voltclaw.webp","../bloodline/ashdrift.webp","../bloodline/cinderwing.webp","../bloodline/duskfire.webp","../bloodline/nightveil.webp","../bloodline/wraith.webp","../bloodline/nightbolt.webp","../bloodline/umbra.webp"]
self.addEventListener('install',e=>e.waitUntil(
 caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
})
