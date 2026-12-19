const CACHE='vindfarerne-cloud-v3';
const ASSETS=['./','./index.html','./app.mjs','./cloud.mjs','./cloud-config.mjs','./supabase-client.mjs','./game.mjs','./art.mjs','./world.mjs','./style.css','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vindfarerne-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==location.origin||url.pathname.includes('/api/'))return;e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))});
self.addEventListener('push',e=>{let data={};try{data=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(data.title||'Drageøyene',{body:data.body||'Dagens ekspedisjon er klar.',icon:'./icon-192.png',badge:'./icon-192.png',tag:'daily-arena',data:{url:'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
