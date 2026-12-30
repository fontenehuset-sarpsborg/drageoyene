// Foreground updates only. A closed or suspended iPhone cannot run this timer.
// All timers are stopped with their view; slow requests never overlap.
export function foreground(work,{interval=60000,now=()=>Date.now(),doc=document,win=window,net=navigator}={}){
  let busy=false,stopped=false,last=-Infinity
  async function tick(force=false){
    if(stopped||busy||doc.visibilityState==='hidden'||net.onLine===false||(!force&&now()-last<interval-1000))return
    busy=true;last=now()
    try{await work()}finally{busy=false}
  }
  const wake=e=>{if(e?.type==='online'||e?.persisted||now()-last>=5000)void tick(true).catch(()=>{})}
  const timer=win.setInterval(()=>void tick().catch(()=>{}),interval)
  doc.addEventListener('visibilitychange',wake);win.addEventListener('focus',wake);win.addEventListener('online',wake);win.addEventListener('pageshow',wake)
  return {tick,stop(){stopped=true;win.clearInterval(timer);doc.removeEventListener('visibilitychange',wake);win.removeEventListener('focus',wake);win.removeEventListener('online',wake);win.removeEventListener('pageshow',wake)}}
}
export const appName='Dragon Isles Dev Studio'
export const safePage=page=>['oversikt','factory','vurdering'].includes(page)
export async function newestRelease(){
  const r=await fetch('release.json',{cache:'no-store'})
  if(!r.ok)return null
  const {release}=await r.json()
  return typeof release==='string'&&/^[a-f0-9]{16}$/.test(release)?release:null
}

// Scope to this app only; the old game's worker and its cache remain untouched.
export async function registerFreshShell(){
  if(!navigator.serviceWorker)return
  const registration=await navigator.serviceWorker.register(new URL('studio-sw.js',import.meta.url),{scope:new URL('./',import.meta.url).pathname,updateViaCache:'none'})
  // The very first visit may not have been controlled during release polling.
  if(navigator.serviceWorker.controller?.scriptURL!==new URL('studio-sw.js',import.meta.url).href){
    navigator.serviceWorker.ready.then(reg=>reg.active?.postMessage('check-shell')).catch(()=>{})
  }
  return registration
}
