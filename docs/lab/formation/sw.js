// The main game and both art studies keep their own cache scopes.
const cacheName='windfarers-formation-d8f8620455e3cd7b'
const files=['./','index.html','formation.css','board.mjs','layout.mjs','../cove/crew-idle.webp','../combat/combat.css','../combat/battle.mjs','../combat/duel.mjs','../combat/effects.mjs','../combat/stage.mjs','rig.mjs','../combat/sky.webp','../combat/ring.webp','crew-idle.webp','crew-strike.webp','crew-walk.webp','crew-flight.webp','../motion.mjs','breath.mjs','../cove/world.mjs','../../icon-192.png','../../game.mjs','../../identity.mjs','../../traits.mjs','../../lessons.mjs','../../keeper-week.mjs','../../sigils.webp','../../abilities.webp']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
// The regular formation saves no hero data. A preview request warms this
// route's existing cache, even when the first visit has WebGL disabled.
self.addEventListener('message',e=>{
 if(e.data!=='cache-ember')return
 e.waitUntil((async()=>{
   const cache=await caches.open(cacheName)
   const extras=['battle.mjs','breath.mjs','crew-idle.webp','crew-strike.webp','crew-walk.webp','crew-flight.webp']
   const missing=[]
   for(const name of extras){
     const url='../ember/'+name
     if(!await cache.match(url))missing.push(url)
   }
   if(missing.length)await cache.addAll(missing)
   e.source?.postMessage('ember-cached')
 })())
})
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('windfarers-formation-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))
})
