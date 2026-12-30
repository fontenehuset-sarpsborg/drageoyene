import {entries,filtered,observe} from '../inbox.mjs'
import {isClassic} from './classic-tabs.mjs'
import {el,fill,tag} from '../ui.mjs'
import {glyph} from '../icons.mjs'
import {studio,auto,shareInfo} from '../studio.mjs'
import {foreground} from '../live.mjs'
import {onCatalogue,readCatalogue,decisions,key,route,reviewStatus} from './registry.mjs'

import {reviewLabels as labels} from '../status.mjs'
import {waitingProposals} from '../pipeline/work-plan.mjs'
const ref=m=>({classic:'ember',strider:'storm',titan:'nature'})[m.architecture]
const portrait=m=>ref(m)?el('span',{class:'rig-art '+ref(m),role:'img','aria-label':'Stilreferanse for '+m.name}):glyph('assets')
const tile=(id,name,icon,sub)=>el('a',{class:'rig-link',href:'#'+id},glyph(icon),el('span',{},el('strong',{},name),el('small',{},sub)))
const action=(link,text)=>el('a',{class:'button gold',href:link},text)
const growthTask=(c,m)=>isClassic(m)&&!c.unmatched&&!c.separate&&/2\.14|vekst|Baby.*Young/i.test(c.heading)
const familyTile=()=>tile('familier','Arkitekturer','inspiration','Se og kommenter alle aldrene')
const creatorTile=()=>tile('creator','Dragon Creator','assets','Bygg din egen Classic')
const wyvernTrials=()=>el('div',{class:'rig-links'},
  el('a',{class:'rig-link',href:'#wyvern'},glyph('progression'),el('span',{},el('strong',{},'Wyvern · mobiltest'),el('small',{},'Ti drager i flukt · 48 s eller 5 min'))),
  el('a',{class:'rig-link',href:'#wyvern/horn'},glyph('assets'),el('span',{},el('strong',{},'Månesigd'),el('small',{},'Prøv Classic-horn på tre aldre'))))
const growthTile=()=>tile('classic/vekst','Vekst 2.14','progression','Baby · Young · Adult')
const back=()=>el('a',{class:'back',href:'#oversikt'},'‹ Oversikt')
function item(m,d,known=true){
  const value=reviewStatus(m,d)
  return el('a',{class:'rig-row',href:route(m)},portrait(m),
    el('span',{},el('strong',{},m.name),el('small',{},m.age+(m.variant==='base'?'':' · '+m.variant)+' · v'+m.version)),
    value==='ownerwait'&&!known?tag('planned','Sist kjent'):tag(...labels[value]),el('span',{'aria-hidden':true},'›'))
}
function hero(c,m){
  const elements=c.heading.includes('18 typer')&&c.heading.includes('Classic')
  const gallery=c.heading.startsWith('Se gjennom arkitekturene')
  const growth=growthTask(c,m)
  return el('div',{class:'rig-hero'},
    el('div',{class:'rig-description'},
      el('p',{class:'rig-kicker'},'NESTE OPPGAVE'),
      c.cached&&el('p',{class:'fine',role:'status'},'Lokal oversikt · sjekker etter nyere versjoner.'),
      el('h1',{},c.heading.replace(/\.$/,'')),
      gallery?el('p',{},'Se hver alder og legg igjen en kommentar før vi bygger videre.'):growth?el('p',{class:'fine'},'Se Baby, Young og Adult side om side.'):
      elements?el('p',{class:'fine'},'Prøv balansen og utseendet før vi velger regler.'):isClassic(m)&&!c.unmatched&&!c.separate?el('p',{class:'fine'},'Åpne Classic for å prøve bevegelse, kamp, deler og effekter.'):c.separate?el('p',{},'Åpne den lokale testfilen. Denne prøven finnes ikke i Studio.'):
        c.unmatched?el('p',{},'Ingen test er koblet til oppgaven.'):m&&el('p',{},m.label+' · modell v'+m.version+' · '+m.clips.length+' bevegelser'),
      gallery?action('#familier','Åpne skissene'):growth?action('#classic/vekst','Sammenlign i 3D'):
      elements?action('#elementer','Åpne elementer'):c.unmatched?el('a',{href:'#factory'},'Se alle modeller ›'):c.separate?(m&&el('a',{class:'rig-alternative',href:route(m)},'Se grunnmodellen i Playground ›')):
      isClassic(m)?action('#classic','Åpne Classic'):m?action(route(m),'Åpne Playground'):action('#pipeline','Åpne Asset Pipeline')),
    m&&ref(m)&&el('a',{href:'#stil',class:'rig-concept',title:'Stilreferanse'},portrait(m)))
}
function overview(c,d,ws){
  const metrics=['ownerwait','pending','parked','changes','approved','deferred'].map(s=>[s,labels[s]]).map(([s,[,name]])=>['vurdering?vis='+s,c.current.filter(m=>reviewStatus(m,d)===s).length,name])
  return [hero(c,c.focus),
    el('div',{class:'classic-quick'},
      familyTile(),creatorTile(),!growthTask(c,c.focus)&&growthTile(),
      tile('classic','Classic 2.9–2.14','assets','Prøv i 3D'),
      tile('typer','Typer','star','Alle 48 forslag'),
      tile('elementer','Elementer 1.0','combat','18 typer · balanse'),
      tile('classic/elementer','Classic i 3D','inspiration','Ild og Damp')),
    el('p',{class:'fine'},shareInfo(ws).known?'Modellstatus':'Modellstatus · private svar er ikke verifisert'),
    el('div',{class:'rig-stats'},metrics.map(([link,n,name])=>el('a',{href:'#'+link},el('strong',{},n),el('span',{},name)))),
    el('div',{class:'rig-title'},el('h2',{},'Dragon Factory'),el('a',{href:'#factory'},'Vis alle ('+c.current.length+') ›')),
    el('div',{class:'rig-list'},[c.focus,...c.current.filter(m=>m!==c.focus)].filter(Boolean).slice(0,3).map(m=>item(m,d))),
    el('div',{class:'rig-links'},tile('vurdering','Vurdering','star','Se AI-ens vurderinger'),tile('pipeline','Asset Pipeline','assets','Importer og sjekk filer'),tile('stil','Style DNA','inspiration','Åpne konseptarket'),tile('kunnskap','Kunnskap','adventure','Erfaringer og metoder'),tile('ideer/gameplay','Gameplay','minigames','Planlegg spillfunksjoner'),tile('arkiv','Arkiv','island','Prototypen og laboratoriene'))]
}
function factory(c,d){
  const groups=Array.from(c.bodies,([id,name])=>({id,name,items:c.current.filter(m=>m.architecture===id)}))
  return [back(),el('h1',{},'Dragon Factory'),familyTile(),creatorTile(),wyvernTrials(),
    el('p',{class:'fine'},groups.filter(g=>g.items.length).length+' av '+groups.length+' kroppstyper har riggede modeller. Hver rad viser siste aktive versjon.'),
    el('div',{class:'rig-list'},c.current.map(m=>item(m,d))),
    el('details',{},el('summary',{},'Uten registrert rigg'),el('p',{},groups.filter(g=>!g.items.length).map(g=>g.name).join(', ')||'Alle har en rigg.')),
    el('div',{class:'rig-links'},growthTile(),tile('classic','Classic','assets','Alle visningene'),tile('typer','Typer','star','Alle 48 forslag'),
      tile('elementer','Elementer 1.0','combat','18 typer · balanse'),
      tile('classic/elementer','Classic i 3D','inspiration','Ild og Damp'),tile('pipeline','Asset Pipeline','assets','Importer modeller og se historikk'),tile('stil','Style DNA','inspiration','Åpne konseptarket'))]
}
// A newer version must not hide a deferred decision or inherit its answer.
export const reviewModels=(c,filter)=>filter==='deferred'?c.all:c.current
function queue(c,d,q,ws,proposals){
  const filter=q.get('vis')
  const waiting=filtered(new URLSearchParams('venter')).filter(x=>!x.proposal)
  const selected=Object.hasOwn(labels,filter)?filter:waiting.length?'ownerwait':['ownerwait','pending','parked','changes','approved','deferred'].find(s=>c.current.some(m=>reviewStatus(m,d)===s))||'pending'
  const owner=selected==='ownerwait'
  // Preserve the explicitly labelled last-known view when offline.
  const items=owner&&shareInfo(ws).known?[]:reviewModels(c,selected).filter(m=>reviewStatus(m,d)===selected)
  const extra=owner?waiting:selected==='deferred'?entries().filter(r=>r.deferred):[]
  const requests=extra.map(x=>x.m?.entry?item(x.m.entry,d):el('a',{class:'rig-link',href:x.href},
    glyph('star'),el('span',{},el('strong',{},x.label),el('small',{},x.detail))))
  // Use the same checked set of pending sheets as the shared badge.
  return [back(),el('h1',{},'Vurdering'),
    el('div',{class:'actions'},el('a',{href:'#nytt?venter'},'Alle åpne vurderinger'),el('a',{href:'#nytt'},'Leveranser og svar'),
      el('a',{href:'#ideer'},'Notater og svar'),el('a',{href:'#ideer?vis=ko'},'AI-kø')),
    proposals.length>0&&el('details',{class:'rig-proposals',open:proposals.length<=5},el('summary',{},'Ubesvarte forslag · '+proposals.length),
      el('div',{class:'rig-links'},proposals.map(r=>el('a',{class:'rig-link',href:'#pipeline/'+r.arch+'?plan='+r.model+'&forslag='+r.id},
        glyph('star'),el('span',{},el('strong',{},r.title),el('small',{},r.name)))))),
    el('h2',{},'Modeller til vurdering'),
    c.cached&&el('p',{class:'fine',role:'status'},'Lokal oversikt · sjekker etter nyere versjoner.'),
    !shareInfo(ws).known&&el('p',{class:'fine'},'Viser kjente modeller. Private eiersvar er ikke bekreftet nå. ',el('a',{href:'#lagring?koble'},'Sjekk deling')),
    el('div',{class:'rig-filters'},['ownerwait','pending','parked','changes','approved','deferred'].map(s=>[s,labels[s]]).map(([s,[,name]])=>el('a',{class:'button',href:'#vurdering?vis='+s,'aria-current':selected===s?'page':null},s==='ownerwait'&&!shareInfo(ws).known?'Til vurdering':name))),
    items.length||requests.length?el('div',{class:'rig-list'},requests,items.map(m=>[item(m,d,shareInfo(ws).known),d.get(key(m))?.comment&&el('p',{class:'rig-comment'},d.get(key(m)).comment)])):el('p',{},'Ingen modeller i denne listen.'),
    el('a',{href:'#logg'},'Se tidligere vurderinger i loggen')]
}
let firstOverview=true
export function productionPage(mode,q){
  const box=el('div',{class:'rig-hub'},el('h1',{},'Dragon Factory'),el('p',{role:'status'},'Henter drager …'))
  const load=async()=>{
    try{
      const localFirst=mode==='review'&&!navigator.onLine||mode==='overview'&&firstOverview
      if(mode==='overview')firstOverview=false
      let [c,ws]=await Promise.all([readCatalogue({localFirst,fallback:mode!=='factory'}),studio()])
      if(!box.isConnected)return
      let turn=0
      const draw=async()=>{
        const mine=++turn,d=await decisions(ws,reviewModels(c,mode==='review'?q.get('vis'):null))
        const proposals=mode==='review'?await waitingProposals(ws):[]
        if(mine!==turn||!box.isConnected)return
        fill(box,mode==='factory'?factory(c,d):mode==='review'?queue(c,d,q,ws,proposals):overview(c,d,ws))
      }
      if(mode==='review')observe(()=>void draw().catch(console.warn))
      await draw()
      const off=ws.watch(()=>{if(box.isConnected)draw().catch(()=>off())})
      let known=shareInfo(ws).known
      const watch=()=>{if(known!==shareInfo(ws).known){known=!known;void draw()}}
      auto.watch.add(watch)
      const unsubscribe=onCatalogue(next=>{
        if(!box.isConnected)return
        if(!c.cached&&JSON.stringify(next.all)===JSON.stringify(c.all)&&next.heading===c.heading&&JSON.stringify([...next.bodies])===JSON.stringify([...c.bodies])&&JSON.stringify(next.pose)===JSON.stringify(c.pose))return
        c=next;draw().catch(()=>{})
      })
      const live=foreground(()=>readCatalogue({fallback:false}),{interval:45000})
      // A second immediate fetch can occupy the first scheduled refresh.
      if(c.cached)void live.tick(true).catch(()=>{})
      addEventListener('hashchange',()=>{off();live.stop();unsubscribe();auto.watch.delete(watch)},{once:true})
    }catch{
      fill(box,el('h1',{},'Dragon Factory'),mode!=='review'&&familyTile(),mode!=='review'&&creatorTile(),mode==='factory'&&wyvernTrials(),el('p',{role:'alert'},'Kunne ikke lese drageoversikten. Sjekk nettet og prøv igjen.'),
        el('div',{class:'actions'},el('button',{onclick:load},'Prøv igjen'),el('a',{href:'#arkiv'},'Åpne arkivet')))
    }
  }
  load()
  return box
}
