// Four private views share one version and the usual owner decision.
// The list reads metadata only. A deep link always selects an exact revision.
import {block,el,fill,sheet,tag} from '../ui.mjs'
import {digest,validHash} from '../workspace.mjs'
import {fetchFile} from '../studio.mjs'
import {canonical,content,contentHash} from '../approval.mjs'
import {judge,journeyOf} from '../labs/versions.mjs'
import {approvalPanel} from '../labs/approval-panel.mjs'
import {assetLab,maxBytes} from './model.mjs'

import {plans} from '../production/family-plans.mjs'

const cap=x=>x[0].toUpperCase()+x.slice(1)
const label=v=>cap(v.arch)+' · '+(v.arch==='classic'&&v.age==='young'?'Juvenile':cap(v.age))
const views=[['front','Forfra'],['left','Venstre side'],['back','Bakfra'],['right','Høyre side']]
const types={png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp'}
const candidate=v=>v?.type==='version'&&v.lab===assetLab.id&&v.kind==='turnaround'&&plans.some(p=>p.id===v.arch&&p.stages.includes(v.age))
const title=v=>label(v)+' · '+v.letter

export function validTurnaround(v){
  return candidate(v)&&!v.asset&&!v.productionKey&&!v.file&&!v.builtIn&&typeof v.letter==='string'&&/^[A-Z]{1,3}$/.test(v.letter)&&
    v.id==='version-'+v.arch+'-'+v.age+'-turn-'+v.letter.toLowerCase()&&v.name===label(v)&&
    Array.isArray(v.files)&&v.files.length===views.length&&v.files.every((f,i)=>
      f?.role==='view'&&f.view===views[i][0]&&validHash(f.hash)&&typeof f.ext==='string'&&Object.hasOwn(types,f.ext)&&
      Number.isSafeInteger(f.bytes)&&f.bytes>0&&f.bytes<=maxBytes)&&new Set(v.files.map(f=>f.hash)).size===views.length
}

// Verify the local cache too. The remote can return an untyped binary blob.
export async function checkedView(ws,file){
  const blob=await fetchFile(ws,{file})
  if(blob.size!==file.bytes||await digest(blob)!==file.hash)throw Error('Bildet stemmer ikke med denne versjonen.')
  return blob.slice(0,blob.size,types[file.ext])
}

export function turnaroundList(ws){
  const list=ws.all('version',candidate).sort((a,b)=>a.arch.localeCompare(b.arch)||a.age.localeCompare(b.age)||b.letter.length-a.letter.length||b.letter.localeCompare(a.letter))
  if(!list.length)return null
  return block('Modellreferanser',el('div',{class:'tasks'},list.map(v=>{
    const status=journeyOf(ws,v.id,assetLab)?.status
    const badge=!validTurnaround(v)?tag('blocked','Ufullstendig'):status==='rejected'?tag('blocked','Endringer ønsket'):
      ['approved','ready','integrated'].includes(status)?tag('actual','Godkjent'):tag('review','Se fire vinkler')
    return el('a',{href:'#pipeline?views='+v.id},el('strong',{},title(v)),badge)
  })))
}

function picture(img,label){
  const enlarge=()=>sheet(label,()=>el('img',{src:img.src,alt:label,style:'display:block;width:100%;max-height:74svh;object-fit:contain'}),{back:true})
  // Reserve a caption row independently of the source ratio, also on rotation in Safari.
  return el('button',{type:'button',class:'tile',style:'display:block;min-width:0;min-height:calc(var(--preview) + 2.6rem);text-align:center','aria-label':'Forstørr · '+label,onclick:enlarge},
    img,el('strong',{style:'display:block;overflow:visible'},label))
}

export function turnaroundPage(ws,id){
  const box=el('div',{class:'stackform'}),urls=[]
  let shown,stale=false
  const release=()=>{for(const url of urls.splice(0))URL.revokeObjectURL(url)}
  const stamp=()=>{const v=ws.get(id);return candidate(v)?canonical(content(v)):null}
  async function load(v){
    const current=()=>box.isConnected&&!stale&&shown===stamp()
    const grid=el('div',{class:'mood',style:'grid-template-columns:repeat(2,minmax(0,1fr));--preview:clamp(132px,min(43vw,44svh),300px)'}),progress=el('p',{role:'status'})
    fill(box,el('h2',{},title(v)),v.note&&el('p',{},v.note),grid,progress)
    // Give Safari one full-size file at a time. No decision until all four decode.
    try{
      for(const [i,file] of v.files.entries()){
        const label=views[i][1]
        progress.textContent='Henter bilde '+(i+1)+' av 4 …'
        const blob=await checkedView(ws,file)
        if(!current())return
        const src=URL.createObjectURL(blob);urls.push(src)
        const img=el('img',{src,alt:title(v)+' · '+label,style:'display:block;height:var(--preview);aspect-ratio:auto;object-fit:contain;background:white'})
        await img.decode()
        if(!img.naturalWidth||!img.naturalHeight)throw Error('Uleselig bilde')
        if(!current())return
        grid.append(picture(img,label))
      }
      await judge(ws,assetLab)
      if(!current())return
      const uid=v.id+'/'+await contentHash(v)
      if(!current())return
      import('../inbox.mjs').then(m=>{if(current())m.viewed(uid,grid)})
      progress.textContent='Du vurderer bare disse fire bildene. Ingen bestilling sendes. Tripo krever et eget ja til prisen.'
      box.append(...approvalPanel(ws,assetLab,{reviewOnly:true,views:true,only:x=>x.id===id,guard:current,no:'Be om endringer',rejected:'Endringer ønsket',context:()=>title(v)+' · fire modellreferanser'}))
    }catch{
      if(!current())return
      release()
      fill(box,el('h2',{},title(v)),el('p',{class:'notice',role:'alert'},'Kunne ikke hente og kontrollere alle fire bildene. Sjekk tilkoblingen til den private mappen og prøv igjen.'),
        el('div',{class:'actions'},el('button',{type:'button',onclick:()=>load(v)},'Prøv igjen'),el('a',{class:'button',href:'#lagring'},'Lagring og deling')))
    }
  }
  function draw(){
    if(!box.isConnected||stale)return
    const next=stamp()
    if(shown===next)return // An approval or a change to another set keeps this view open.
    if(shown){stale=true;release();fill(box,el('p',{class:'notice',role:'alert'},'Versjonen ble endret. Åpne bildene på nytt fra Asset Pipeline.'));return}
    shown=next
    if(!shown){fill(box,el('p',{class:'notice',role:'status'},'Denne versjonen finnes ikke på enheten ennå. Hent nytt fra den private mappen.'));return}
    const v=ws.get(id)
    if(!validTurnaround(v)){fill(box,el('p',{class:'notice',role:'alert'},'Bildesettet er ufullstendig eller feilmerket. Be om en ny versjon.'));return}
    load(v)
  }
  const off=ws.watch(draw)
  addEventListener('hashchange',()=>{off();release()},{once:true})
  queueMicrotask(draw)
  return box
}
