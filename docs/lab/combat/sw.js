// The main game and both art studies keep their own cache scopes.
const cacheName='windfarers-combat-lab-2'
const files=['./','index.html','combat.css','battle.mjs','duel.mjs','effects.mjs','stage.mjs','rig.mjs','sky.webp','ring.webp','../cove/crew-idle.webp','../cove/crew-strike.webp','../cove/crew-walk.webp','../cove/crew-flight.webp','../motion.mjs','../cove/breath.mjs','../cove/world.mjs','../../icon-192.png','../../game.mjs','../../identity.mjs','../../traits.mjs','../../lessons.mjs','../../keeper-week.mjs','../../sigils.webp','../../abilities.webp']
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('windfarers-combat-lab-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(caches.open(cacheName).then(c=>c.match(e.request,{ignoreSearch:true})).then(hit=>hit||fetch(e.request)))
})
