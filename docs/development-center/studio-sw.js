// A separate worker for Dev Studio. It never owns the game scope, cache, player
// storage, GitHub requests or model downloads.
// Every file that passes here is checked with the server on every visit. "no-cache"
// lets the server answer "unchanged" instead of sending it all again.
// Only the tab switching releases gets an unconditional start.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
const scope=new URL(self.registration.scope)
const updating=new Map()
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url)
  if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return
  const now=Date.now(),navigation=event.request.mode==='navigate'
  for(const [id,until] of updating)if(until<=now)updating.delete(id)
  const fresh=navigation?/^[a-f0-9]{16}$/.test(url.searchParams.get('studio')):updating.has(event.clientId)
  if(navigation&&fresh&&event.resultingClientId)updating.set(event.resultingClientId,now+60000)
  event.respondWith(fetch(event.request,fresh?{cache:'reload'}:{cache:'no-cache'}))
})

// Only fixed labels and destinations are allowed on a lock screen.
self.addEventListener('push',event=>{
  const kind=event.data?.text()
  const body=kind==='model'?'En modell er klar til vurdering.':kind==='test'?'Pushvarsler er aktivert.':kind==='ideas'?'Du har fått svar på en kommentar.':kind==='failed'?'Et oppdrag trenger oppfølging.':kind==='done'?'Et oppdrag er fullført.':'Ny aktivitet i Dev Studio.'
  event.waitUntil(self.registration.showNotification('Dragon Isles Dev Studio',{
    body,icon:new URL('icons/studio-192.png',scope).href,data:{ideas:kind==='ideas',model:kind==='model'}
  }))
})
self.addEventListener('notificationclick',event=>{
  event.notification.close()
  const url=new URL(event.notification.data?.ideas?'#ideer?vis=svar':event.notification.data?.model?'#vurdering':'#oversikt',scope)
  event.waitUntil((async()=>{
    const tabs=await self.clients.matchAll({type:'window'})
    const tab=tabs.find(t=>t.url===url.href)
    if(tab)return tab.focus()
    return self.clients.openWindow(url.href)
  })())
})
