// A separate, network-only worker for Dev Studio. It never owns the game
// scope, cache, player storage, GitHub requests or model downloads.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
const scope=new URL(self.registration.scope)
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url)
  if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return
  event.respondWith(fetch(event.request,{cache:'no-store'}))
})
