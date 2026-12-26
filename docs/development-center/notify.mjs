import {el,fill} from './ui.mjs'
import {registerFreshShell} from './live.mjs'
import {connection,isShared} from './studio.mjs'

const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b)))
const deviceId=async sub=>'push-'+[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(sub.endpoint)))].slice(0,20).map(x=>x.toString(16).padStart(2,'0')).join('')

// Only this installation's sender can recover the browser subscription.
export async function seal(subscription,key){
  const pub=await crypto.subtle.importKey('spki',bytes(key),{name:'RSA-OAEP',hash:'SHA-256'},false,['wrapKey'])
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const secret=await crypto.subtle.generateKey({name:'AES-GCM',length:256},true,['encrypt'])
  const box=await crypto.subtle.encrypt({name:'AES-GCM',iv},secret,new TextEncoder().encode(JSON.stringify(subscription)))
  const wrapped=await crypto.subtle.wrapKey('raw',secret,pub,'RSA-OAEP')
  return {wrapped:encode(wrapped),box:encode(box),iv:encode(iv)}
}

export function notificationPanel(ws){
  const body=el('div'),status=el('p',{class:'fine',role:'status'})
  const panel=el('details',{},el('summary',{},'Pushvarsler'),status,body)
  const say=text=>{status.textContent=text}
  async function draw(){
    fill(body)
    if(!('PushManager' in window&&'Notification' in window)){
      say('På iPhone må du åpne Dev Studio fra hjemskjermen. Denne visningen støtter ikke push.');return
    }
    const reg=await registerFreshShell()
    if(!reg?.active){say('Åpne varslene igjen når appen er ferdig lastet.');return}
    const sub=await reg.pushManager.getSubscription(),id=sub&&await deviceId(sub),saved=id&&ws.get(id)
    const cfg=ws.get('push-config')
    const ready=connection()&&cfg?.type==='pushdevice'&&isShared(ws,cfg.id)&&cfg.vapid&&cfg.encryption
    const action=(label,work)=>el('button',{type:'button',onclick:async e=>{
      e.currentTarget.disabled=true
      const button=e.currentTarget
      try{if(await work()===false){button.disabled=false;return}await draw()}catch{await draw().catch(()=>{});say('Kunne ikke endre varslene. Sjekk tillatelse, lagring og tilkobling.')}
    }},label)
    if(sub)body.append(action('Slå av på denne enheten',async()=>{
      if(!await sub.unsubscribe())throw Error('unsubscribe')
      if(saved?.type==='pushdevice')await ws.remove(id)
    }))
    if(!ready){say(connection()?'Venter på oppsett av senderen på Mac eller PC og synkronisering.':'Koble til den private mappen under Lagring for å sette opp push.');return}
    if(sub&&encode(sub.options.applicationServerKey)!==cfg.vapid){say('Senderen er endret. Slå av og på igjen.');return}
    if(Notification.permission==='denied'){say('Varsler er blokkert. Tillat dem i enhetens innstillinger.');return}
    const choice=(label,on)=>{const box=el('input',{type:'checkbox',checked:on});body.append(el('label',{style:'display:flex;align-items:center;min-height:44px;gap:8px'},box,label));return box}
    const ideas=choice('Svar på kommentarer',saved?.ideas!==false)
    const jobs=choice('Fullførte og mislykkede oppdrag',saved?.jobs!==false)
    say(saved?(isShared(ws,id)?'Abonnementet er delt. Senderen må kjøre for at varsler skal komme.':'Abonnementet er lagret her og venter på synkronisering.'):'Senderen må kjøre på Mac eller PC. Ingen kommentar blir vist på låseskjermen.')
    body.append(action(saved?'Lagre varselvalg':'Slå på pushvarsler',async()=>{
      if(!ideas.checked&&!jobs.checked){say('Velg minst én type varsel eller slå av.');return false}
      if(Notification.permission!=='granted'&&await Notification.requestPermission()!=='granted')return
      if(!connection()||ws.get('push-config')?.vapid!==cfg.vapid)throw Error('config')
      const s=sub||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(cfg.vapid)})
      try{
        const sealed=await seal(s.toJSON(),cfg.encryption)
        await ws.save('pushdevice',{id:await deviceId(s),sealed,ideas:ideas.checked,jobs:jobs.checked,vapid:cfg.vapid})
      }catch(e){if(!sub)await s.unsubscribe();throw e}
    }))
  }
  panel.ontoggle=()=>{if(panel.open)draw().catch(()=>say('Kunne ikke lese varslene. Prøv igjen.'))}
  return panel
}
