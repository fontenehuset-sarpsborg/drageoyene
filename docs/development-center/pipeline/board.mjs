import {el,fill} from '../ui.mjs'
import {readCatalogue} from '../production/registry.mjs'
import {families,progress,title} from './milestones.mjs'
import {proof,reportOf,testLabels,versions} from './classic-proof.mjs'
import {auto,phoneResult} from '../studio.mjs'
import {preview,sketch} from './stage.mjs'

const line=(label,percent)=>el('div',{class:'ap-line',role:'progressbar','aria-label':label,'aria-valuenow':percent,'aria-valuemin':0,'aria-valuemax':100},
  el('span',{style:'width:'+percent+'%'}))
const caption=text=>el('span',{class:'ap-cap'},text)
const index=p=>String(p.order).padStart(2,'0')
function nameplate(r,large=false){
  const name=title(r.p)
  return el('div',{class:'ap-plate'},
    el('div',{class:'ap-between'},el(large?'h1':'strong',{},name),el('b',{},r.percent+' %')),
    line(name,r.percent))
}
function card(r){
  const {p,models,extras}=r
  return el('a',{class:'ap-card',href:'#pipeline/'+p.id},
    sketch(p,p.stages.at(-1),true),
    nameplate(r),
    el('div',{class:'ap-between ap-status'},
      el('span',{class:models?'ap-ready':''},models?'3D '+models+'/'+p.stages.length:'Stilark'),
      el('span',{},extras+'/6 ekstra')))
}

function measurementPanel({row,status,connected},family){
  const date=new Date(row.at)
  const names=testLabels(family)
  return el('section',{class:'ap-measure','aria-label':'Siste beståtte mobiltest'},
    el('div',{class:'ap-between'},el('strong',{},'Mobiltest bestått'),el('time',{datetime:date.toISOString()},
      date.toLocaleString('nb-NO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))),
    el('p',{role:'status'},status),
    !connected&&el('a',{class:'button',href:'#lagring?koble'},'Åpne privat mappe'),
    row.clips.map(r=>el('div',{class:'ap-sample'},
      el('div',{class:'ap-between'},el('strong',{},names[r.clip]),el('b',{},Math.round(1000*r.frames/r.ms)+' b/s')),
      el('small',{},'95 % innen '+Math.ceil(r.p95)+' ms · lengste bilde '+Math.ceil(r.worst)+' ms'))))
}
function milestones(r,mobile,result){
  const family=r.p.id
  const sets={classic:'Kronesett',wyvern:'Havbris',serpent:'Sjøkrone'}
  const test=Object.hasOwn(versions,family)?el('div',{class:'actions'},
    el('a',{class:'button gold',href:'#creator?test='+family},mobile?'Gjenta mobiltest':'Start mobiltest'),
    el('a',{class:'button',href:'#creator?set='+family},'Prøv '+sets[family])):null
  const part=el('details',{class:'ap-more'},
    el('summary',{},'Seks spesialdeler · '+r.extras+'/6'),
    el('p',{class:'ap-muted'},'Seks egne former utover grunnbiblioteket. En farge, speiling eller ny alder gir ingen ekstra poeng.'),
    el('ol',{class:'ap-extras'},r.names.map(x=>el('li',{},x.done?'✓ '+x.name:x.name))))
  const steps=el('details',{class:'ap-more'},el('summary',{},'Slik er '+r.percent+' % beregnet'),
    el('p',{class:'ap-muted'},'Poeng gis forholdsmessig for hvert steg. Summen avrundes til slutt. Alle steg må være fullført for å nå 100 %.'),
    r.steps.map(s=>el('div',{class:'ap-step'},
      el('div',{class:'ap-between'},el('strong',{},s.label),el('span',{},s.value+'/'+s.max)),
      line(s.label,Math.round(s.points*100/s.weight)),
      el('small',{},s.weight+' poeng · '+s.detail))))
  return [el('div',{class:'ap-next'},caption(r.percent===100?'Fullført':'Neste steg'),el('p',{},r.next),test),mobile&&result?.row?measurementPanel(result,family):null,steps,part]
}
function timeline(r){
  const days=new Map()
  for(const [day,text] of r.history){
    if(!days.has(day))days.set(day,[])
    days.get(day).push(text)
  }
  return el('div',{class:'ap-history'},el('h2',{},'Tidslinje'),el('ol',{},
    [...days].reverse().map(([day,events])=>el('li',{},el('time',{datetime:'2026-12-'+day},day+'. desember 2026'),events.map(t=>el('p',{},t))))))
}
export function board(p,age){
  if(!document.querySelector('link[data-pipeline]'))document.head.append(el('link',{rel:'stylesheet','data-pipeline':'',href:new URL('./board.css',import.meta.url).href}))
  const request=readCatalogue({fallback:true}).catch(()=>null)
  const summary=el('div',{class:'ap-summary'})
  const area=el('div',{class:'ap-grid'})
  const info=el('div',{class:'ap-info'})
  const banner=el('div',{class:'ap-heading'})
  let fingerprint='',current=null
  const local={}
  function render(c){
    current=c
    const tests=Object.fromEntries(Object.keys(versions).map(id=>[id,phoneResult(id,local[id])]))
    const rows=families.map(plan=>progress(plan,c,undefined,!!tests[plan.id]?.row))
    const result=p&&tests[p.id]
    const id=JSON.stringify([rows.map(r=>r.steps.map(s=>s.value)),result?.row&&result])
    if(fingerprint===id)return
    fingerprint=id
    if(p){
      const r=rows.find(v=>v.p===p)
      fill(banner,caption('Arkitektur '+index(p)+(r.reference?' · Referanse':'')),nameplate(r,true))
      fill(info,milestones(r,r.percent===100,result),timeline(r),el('a',{class:'ap-reference',href:'#familier/'+p.id},'Se hele stilarket ↗'))
      return
    }
    const count=rows.reduce((n,x)=>n+x.models,0),total=families.reduce((n,x)=>n+x.stages.length,0)
    fill(summary,caption('Arkitekturer'),el('span',{},count+' av '+total+' aldre i 3D'))
    fill(area,rows.map(card))
  }
  render(null)
  const refresh=()=>{if(area.isConnected||info.isConnected)render(current)}
  auto.watch.add(refresh)
  addEventListener('hashchange',()=>auto.watch.delete(refresh),{once:true})
  for(const family of Object.keys(versions))if(!p||p.id===family)proof(undefined,family).then(row=>{
    local[family]=reportOf(row,family)
    refresh()
  }).catch(()=>{})
  request.then(c=>{if(c&&(area.isConnected||info.isConnected))render(c)})
  if(p)return [el('div',{class:'ap'},
    el('a',{class:'ap-back',href:'#pipeline'},'‹ Alle arkitekturer'),
    el('div',{class:'ap-reader'},el('div',{class:'ap-media'},banner,preview(p,age,request)),info))]
  return [el('div',{class:'ap'},
    el('div',{class:'ap-title'},el('h1',{},'Asset Pipeline'),el('button',{type:'button',class:'ap-jump',onclick:()=>{const h=document.getElementById('ap-library');h?.focus();h?.scrollIntoView({block:'start'})}},'Bibliotek ↓')),
    summary,area,
    el('details',{class:'ap-more'},el('summary',{},'Hva kreves for 100 %?'),
      el('p',{},'Classic er målestokken. Modeller, bevegelser, delbibliotek, overflater, utstyr og kontroll gir inntil 88 poeng. Seks ekstra spesialdeler gir to poeng hver.'),
      el('p',{},'Åpne et kort for å se beregningen og historikken. Titan og Strider er referanser. Mech trenger bare Adult. Prosenten viser fremdrift og gir ingen godkjenning.')))]
}
