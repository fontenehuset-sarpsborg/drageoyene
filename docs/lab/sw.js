// A separate scope keeps the lab assets off the regular game download.
const CACHE='dragon-lab-3'
const files=['./','index.html','lab.css','ui.mjs','poses.mjs','motion.mjs','live.mjs','export.mjs','lagoon.webp','idle.webp','flight.webp','walk.webp','strike.webp','isle-1.webp','isle-2.webp','isle-3.webp','game-art.webp','lab-art.webp','../icon-192.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('dragon-lab-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||url.origin!==location.origin)return
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))
})
