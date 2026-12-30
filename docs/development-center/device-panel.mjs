// Keep the short code in this page only. A new tab is intentional on phones.
// GitHub is the only external destination and never receives the Studio URL.
import {el,fill} from './ui.mjs'
import {deviceLogin,approveApp} from './github-app.mjs'

export function devicePanel(available,connected){
  const box=el('div',{class:'studio-device'}),message=el('p',{role:'status'})
  let current
  const start=el('button',{type:'button',class:'gold',onclick:login},'Logg inn med GitHub')
  const cancel=el('button',{type:'button',onclick:()=>{current?.abort();reset('Innloggingen ble avbrutt.')}},'Avbryt')
  function reset(text=''){
    message.textContent=text
    current=null
    fill(box,el('strong',{},'Åpne Studio med ett trykk'),
      el('p',{},'Godkjenn denne nettleseren én gang. Neste gang holder det å åpne lenken. Bruk bare din egen enhet.'),start,message)
    if(text)start.focus({preventScroll:true})
  }
  function show(code){
    const copy=el('button',{type:'button',onclick:async()=>{
      try{await navigator.clipboard.writeText(code);copy.textContent='Kopiert'}
      catch{message.textContent='Hold på koden for å kopiere den.'}
    }},'Kopier kode')
    message.textContent='Venter på GitHub …'
    fill(box,el('strong',{},'Godkjenn denne nettleseren'),
      el('p',{},'Skriv inn koden hos GitHub. Godkjenn Dragon Isles og gå tilbake hit.'),
      el('div',{class:'actions'},el('code',{},code),copy),
      el('div',{class:'actions'},el('a',{class:'button gold',href:'https://github.com/login/device',target:'_blank',rel:'noopener noreferrer',referrerpolicy:'no-referrer'},'Åpne GitHub ↗'),cancel),message)
  }
  async function login(){
    if(current||!available())return
    if(!navigator.locks||!crypto.subtle||!AbortSignal.any)return reset('Oppdater nettleseren for å bruke automatisk innlogging.')
    const controller=current=new AbortController(),signal=controller.signal
    const stop=()=>controller.abort()
    addEventListener('hashchange',stop,{once:true})
    addEventListener('pagehide',stop,{once:true})
    message.textContent='Ber GitHub om en kode …'
    fill(box,message,cancel)
    try{
      const pair=await deviceLogin(show,signal)
      signal.throwIfAborted()
      message.textContent='Kontrollerer tilgang til den private mappen …'
      fill(box,message)
      const next=await approveApp(pair,signal,()=>available()&&box.isConnected)
      if(signal.aborted||controller!==current)return
      reset()
      if(available())connected(next)
    }catch(e){
      if(controller===current)reset(signal.aborted?'Innloggingen ble avbrutt.':e.message)
    }finally{
      removeEventListener('hashchange',stop)
      removeEventListener('pagehide',stop)
    }
  }
  reset()
  return box
}
