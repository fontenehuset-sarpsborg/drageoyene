// Built by studio/frostspire/build.cjs. Never claim the campaign or world map.
const prefix='windfarers-frostspire-lake-',name=prefix+'74606d861468957d'
const folder=new URL('./',self.registration.scope),file=new URL('index.html',folder)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.add(new Request(file.href,{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==folder.origin||![folder.pathname,file.pathname].includes(url.pathname))return
 event.respondWith(caches.open(name).then(cache=>cache.match(file.href)).then(hit=>hit||fetch(event.request)))
})
