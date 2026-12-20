// Only cache this scene after the player visits. Keep both parent scopes intact.
const cacheName='suncrest-cove-2'
const files=['./','index.html','cove.css','cove.mjs','world.mjs','breath.mjs','live.mjs','ground.webp','perch.webp','towns.webp','crew-idle.webp','crew-walk.webp','crew-flight.webp','crew-strike.webp','../lagoon.webp','../motion.mjs','../../icon-192.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(k=>k.startsWith('suncrest-cove-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))
})
