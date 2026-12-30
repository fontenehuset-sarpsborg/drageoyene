import {el,fill,date} from '../ui.mjs'
import {studio,syncBar} from '../studio.mjs'
import {approvalPanel} from '../labs/approval-panel.mjs'
import {judge} from '../labs/versions.mjs'
import {assetLab} from './model.mjs'
import {checkedView} from './turnaround.mjs'
import {matchSheet} from './concept-sheet.mjs'
import {adultPortrait,ageGallery,modelPreview,conceptFile} from './plan-gallery.mjs'
import {matches,summary as swipeSummary,votes,scopeLabel} from './swipe-data.mjs'
import {looks} from '../production/element-identities.mjs'
import {ages,title} from './milestones.mjs'
import {nextStep,answered,scope,label,groups,choices,finishes,reviewedIndex,makePlan,proposalKind,markKind} from './work-plan.mjs'
import {pictureTile,localThumbnail} from './pictures.mjs'

const text=s=>el('p',{class:'pl-text'},s)
const row=(...nodes)=>el('div',{class:'pl-row'},...nodes)
const link=(href,s)=>el('a',{href,class:'pl-link'},s)
const button=(s,fn)=>el('button',{type:'button',onclick:fn},s)
const fold=(s,...kids)=>el('details',{class:'pl-fold'},el('summary',{},s),...kids)
const pct=x=>x.toLocaleString('nb-NO',{maximumFractionDigits:1})+' %'
const count=r=>r.done+' av '+r.total
const meter=r=>el('div',{class:'pl-meter'},row(el('strong',{},pct(r.percent)),el('small',{},count(r)+' steg')),
  el('progress',{value:r.done,max:r.total,'aria-label':'Leverte steg'}))
const choice=(key,pairs,current)=>el('select',{'aria-label':key},Object.entries(pairs).map(([v,n])=>el('option',{value:v,selected:v===current},n)))
const path=(p,id='all')=>'#pipeline/'+p.id+'?plan='+id
const formError=e=>e?.plain?e.message:'Kunne ikke lagre. Kontroller lagringsplass og prøv igjen.'
const fileExt={'image/png':'png','image/jpeg':'jpg','image/webp':'webp'}
const edit=(id,box)=>{box.dataset.edit=id;return box}
export const percentText=pct
export function totals(plans){
 const slots=plans.reduce((n,x)=>n+x.models.length,0)
 const done=plans.reduce((n,x)=>n+x.models.filter(m=>m.percent===100).length,0)
 const all=plans.reduce((n,x)=>n+x.proposals.length+x.models.reduce((a,m)=>a+m.proposals.length,0),0)
 return el('div',{class:'pl-summary'},[[plans.length,'Arkitekturer'],[done+' / '+slots,'Modellkort ferdige'],[all,'Forslag her']].map(([n,t])=>el('div',{},el('b',{},n),el('small',{},t))))
}
export function planShortcut(plan){
 const {p}=plan
 return el('a',{class:'pl-jump',href:path(p)},row(el('strong',{},'Modellplan'),el('b',{},pct(plan.percent))),
  el('small',{},plan.models.length+' kort · '+count(plan)+' steg →'))
}
function directions(p,m){
 const look=looks[m?.id]
 const base=p.id==='mech'?'Egen mekanisk kropp med hengslede vinger og god klaring i leddene. Bare Adult.':p.tag
 const info=look?[['Hode',look.head],['Kropp',look.body],['Rygg',look.back],['Hale',look.tail],['Bevegelse',look.motion],['Effekt',look.effect]]:[]
 if(look&&!['serpent','drake','mech'].includes(p.id))info.splice(3,0,['Vinger',look.wing])
 const message=m?.id==='boss'?'Gi bossen et eget omriss, en særbevegelse og en tydelig effekt før angrep.':m?.id==='base'?'Bestem proporsjoner, øyne, ledd og balanse før variantene tegnes.':'Tegn en hel figur. Sjekk om den kjennes igjen som silhuett.'
 return fold('Utgangspunkt for forslag',text(base+' · '+message),
   el('dl',{class:'pl-spec'},(m?.stages||p.stages).map(a=>[el('dt',{},ages[a]),el('dd',{},p.views[a])]),
     info.map(([k,v])=>[el('dt',{},k),el('dd',{},v)])),
   look&&text('Dette er idéer til uttrykk. Tilpass dem til kroppen og prøv omrisset ved 65 piksler.'),
   look&&link('#elementer/utseende?d='+m.id,'Se elementene'),link('#familier/'+p.id,'Stilark for '+title(p)))
}
function card(p,m,index,ws){
 const view=modelPreview(ws,m)
 const responses=index.notes.get(m.target)?.length||0
 return el('a',{href:path(p,m.id),class:'pl-card','data-model':m.id},
   adultPortrait(view,m),
   el('div',{class:'pl-head'},el('strong',{},m.label),el('b',{},pct(m.percent))),
   el('progress',{value:m.done,max:m.total,'aria-label':'Leverte steg for '+m.label,title:count(m)+' steg'}),
   el('div',{class:'pl-stages'},m.byAge.map(a=>el('span',{},ages[a.age]+' '+a.done+'/'+a.total))),
   el('small',{},[m.proposals.length?m.proposals.length+' forslag':'Nytt forslag',responses?responses+' svar':''].filter(Boolean).join(' · '),' →'))
}
function grid(p,plan,index,ws,jump){
 const area=el('div',{class:'pl-grid'}),labelEl=el('span',{role:'status'})
 const filter=choice('Vis modellkort',{all:'Alle modeller',base:'Base og boss',types:'Bare typer',missing:'Gjenstår',proposed:'Med forslag',waiting:'Ubesvarte forslag'},'all')
 const search=el('input',{type:'search','aria-label':'Søk etter modell',placeholder:'Søk i kort'})
 function draw(){
   const shown=plan.models.filter(m=>{
     const f=filter.value,q=search.value.trim().toLocaleLowerCase('nb-NO')
     if(![m.label,scope(p,m)].join(' ').toLocaleLowerCase('nb-NO').includes(q))return false
     return f==='all'||f==='base'&&!looks[m.id]||f==='types'&&looks[m.id]||f==='missing'&&m.done<m.total||
       f==='proposed'&&m.proposals.length||f==='waiting'&&m.proposals.some(r=>!answered(index,r))
   })
   labelEl.textContent=shown.length+' av '+plan.models.length
   fill(area,shown.map(m=>card(p,m,index,ws)),shown.length===0&&text('Ingen modeller passer til utvalget.'))
 }
 filter.onchange=search.oninput=draw
 draw()
 return el('div',{},el('div',{class:'pl-grid-head'},el('h2',{},'Modeller'),labelEl,
   jump('Vurdering ↓','.pl-proposals'),jump('Prosess ↓','.pl-process')),el('div',{class:'pl-tools'},search,filter),area)
}
function tasksUI(tasks,ctx){
 return el('div',{class:'pl-checks'},tasks.map(task=>{
   const {proof,step,id,mark}=task
   const status=choice(task.label,choices,task.state)
   const finish=step==='surface'?choice('Teksturløsning',finishes,task.finish):null
   const note=el('input',{placeholder:step==='surface'?'Materiale, mønster eller metode':'Lenkenavn, versjon eller hva som mangler',maxlength:500,value:mark?.note||'','aria-label':'Merknad om '+task.label})
   const msg=el('small',{role:'status'})
   const caption=el('div',{class:'pl-check'},el('strong',{},task.label),el('span',{class:task.done?'pl-complete':''},proof||(step==='concept'&&!mark&&ctx.m?.proposals.length?'Forslag lagt inn':choices[task.state])))
   if(proof)return caption
   const save=button('Lagre steg',async()=>{
     if(finish&&status.value==='done'&&finish.value==='open'){msg.textContent='Velg teksturløsning først.';return}
     const prev=ctx.ws.get(id),expected=ctx.index.marks.get(id)
     if(prev?.updated!==expected?.updated||prev?.sourceHash!==expected?.sourceHash){msg.textContent='Steget har endret seg. Åpne planen på nytt før du lagrer.';return}
     save.disabled=true
     try{
       await ctx.ws.save('config',{id,updated:expected?.updated,added:expected?.added,kind:markKind,name:task.label,state:status.value,sourceHash:task.hash,finish:finish?.value||'open',note:note.value.trim()})
       ctx.after(task.label+' er oppdatert.',id)
     }catch(e){msg.textContent=formError(e);save.disabled=false}
   })
   const box=fold(caption,finish,el('label',{},'Status',status),note,save,msg)
   box.dataset.task=id
   box.dataset.edit=id
   if(task.step==='surface')box.append(text('Felles, egen eller annen løsning kan velges senere. Et uavklart valg gir ingen fremdrift.'))
   if(task.step==='motion')box.append(text('Planlegg elleve klipp, inkludert hvile, bevegelse og angrep. Beskriv avvik i merknaden.'))
   return box
 }))
}
function feedback(ctx,proposal){
 const {ws,p,m,target,heading}=ctx
 const content=el('textarea',{'aria-label':'Din tilbakemelding',rows:3,maxlength:4000,placeholder:'Hva fungerer, og hva vil du endre?'})
 const options=choice('Tilbakemelding',{note:'Kommentar',keep:'Behold retningen',change:'Endre',hold:'Vent',reject:'Forkast forslaget'},'note')
 const stages=m?.stages||p.stages
 const age=choice('Gjelder alder',Object.fromEntries([...(stages.length===1?[]:[['all','Hele serien']]),...stages.map(a=>[a,ages[a]])]),proposal?.age||(stages.length===1?'adult':'all'))
 const queue=el('input',{type:'checkbox',checked:true})
 const msg=el('p',{role:'status'})
 const send=button('Lagre svar',async()=>{
   if(['note','change'].includes(options.value)&&!content.value.trim()){msg.textContent='Skriv en kort kommentar først.';content.focus();return}
   const selected=proposal?ws.get(proposal.id):null
   if(proposal&&(!selected||selected.updated!==proposal.updated)){msg.textContent='Forslaget ble endret. Åpne det igjen før du svarer.';return}
   send.disabled=true
   try{
     const subject=proposal?proposal.title:heading
     await ws.save('thought',{kind:'studio-comment-v1',title:heading,target,age:age.value,proposal:proposal?.id||'',sourceHash:proposal?.file?.hash||'',proposalUpdated:proposal?.updated||'',
       context:'pipeline/'+p.id+'/'+(m?.id||'all'),origin:path(p,m?.id).slice(1)+(proposal?'&forslag='+proposal.id:''),
       text:[subject,age.selectedOptions[0].textContent,options.selectedOptions[0].textContent,content.value.trim()].filter(Boolean).join(' · '),
       state:queue.checked?'queued':'note',by:'',take:''})
     ctx.after('Svaret er lagret på denne enheten.',proposal?.id||target)
   }catch(e){msg.textContent=formError(e);send.disabled=false}
 })
 return edit(proposal?.id||target,fold(proposal?'Svar på forslaget':m?'Svar på modellen':'Svar på arkitekturen',row(options,(m?.stages||p.stages).length>1?age:null),content,
   el('label',{class:'pl-queue'},queue,'Ta med i AI-køen'),text('Gjenbruk og bestilling avgjøres separat.'),send,msg))
}
function compose(ctx){
 const {p,m,ws,target,heading}=ctx
 const titleField=el('input',{'aria-label':'Tittel på forslag',placeholder:'Tittel på forslag',maxLength:120})
 const area=el('textarea',{'aria-label':'Beskrivelse av forslag',rows:4,placeholder:'Beskriv særpreg, vekst eller det som skal prøves.',maxlength:4000})
 const stages=m?.stages||p.stages
 const age=choice('Forslag for',Object.fromEntries([...(stages.length===1?[]:[['all','Alle aldre']]),...stages.map(a=>[a,ages[a]])]),stages.length===1?'adult':'all')
 const file=el('input',{type:'file',accept:'image/png,image/jpeg,image/webp','aria-label':'Legg ved skisse'})
 const msg=el('p',{role:'status'})
 const save=button('Lagre forslag',async()=>{
   const f=file.files[0]
   if(!titleField.value.trim()||(!area.value.trim()&&!f)){msg.textContent='Gi forslaget en tittel og en beskrivelse eller skisse.';return}
   if(f&&(!Object.hasOwn(fileExt,f.type)||f.size>10*1024*1024||f.size===0)){msg.textContent='Velg et PNG-, JPG- eller WebP-bilde på opptil 10 MB.';return}
   save.disabled=true
   try{
     let media,thumb
     if(f){
       const check=await createImageBitmap(f);check.close()
       const hash=await ws.addFile(f)
       media={hash,name:f.name,bytes:f.size,ext:fileExt[f.type]}
       thumb=await localThumbnail(ws,media).catch(()=>undefined)
     }
     const result=await ws.save('config',{kind:proposalKind,name:heading,target,title:titleField.value.trim(),text:area.value.trim(),age:age.value,arch:p.id,model:m?.id||'all',...(media?{file:media,thumb}:{})})
     ctx.after('Forslaget er lagret på denne enheten.',result.id,'compose')
   }catch(e){msg.textContent=formError(e);save.disabled=false}
 })
 return edit('compose',fold(m?'Nytt modellforslag':'Nytt arkitekturforslag',titleField,age,area,el('label',{},'Skisse · valgfritt',file),save,msg))
}
function comments(ctx,proposal){
 const id=proposal?.id||''
 const rows=ctx.index.notes.get(ctx.target)?.filter(x=>(x.proposal||'')===id)||[]
 return rows.length?fold('Svar · '+rows.length,rows.map(r=>el('div',{},el('small',{},date(r.added),proposal&&(r.proposalUpdated!==proposal.updated||r.sourceHash!==(proposal.file?.hash||''))?' · Tidligere utgave':''),text(r.text))),link('#ideer','Notater og svar')):null
}
function proposals(ctx,view){
 const {m,ws,plan,target,request}=ctx
 const active=request||view?.r.id
 const list=(m||plan).proposals.slice().sort((a,b)=>Number(b.id===active)-Number(a.id===active)||b.updated.localeCompare(a.updated))
 return el('div',{class:'pl-proposals'},
   row(el('h2',{},'Vurdering'),el('small',{},list.length+' forslag')),
   request&&!list.some(r=>r.id===request)&&text('Dette forslaget er ikke tilgjengelig her. Kontroller synk.'),
   list.map(r=>{
    const media=el('div',{class:'pl-picture'})
    if(conceptFile(r.file)){
      const open=button(r.sheetVersion?'Åpne og vurder arket':'Vis hele skissen',async()=>{
        open.disabled=true
        let url
        try{
          const blob=await checkedView(ws,r.file)
          url=URL.createObjectURL(blob)
          const img=el('img',{alt:r.title,src:url})
          await img.decode()
          const current=()=>media.isConnected&&!!matchSheet(ws,r)&&img.src===url&&img.naturalWidth>0
          if(r.sheetVersion){
            if(!current())throw Error('Samlearket mangler eller er endret. Sjekk deling og åpne arket på nytt.')
            await judge(ws,assetLab)
            if(!current())throw Error('Samlearket er endret. Åpne det på nytt.')
          }
          if(!media.isConnected){URL.revokeObjectURL(url);return}
          addEventListener('hashchange',()=>URL.revokeObjectURL(url),{once:true})
          fill(media,el('a',{href:url,target:'_blank',rel:'noopener'},img))
          if(r.sheetVersion){
            const guard=()=>current()&&img.isConnected&&media.contains(img)
            const tag=el('small',{},'Baby · Young · Adult   /   '+r.file.hash.slice(0,10))
            media.append(tag,...approvalPanel(ws,assetLab,{reviewOnly:true,concept:true,guard,only:v=>v.id===r.sheetVersion,
              rejected:'Endringer ønsket',context:()=>r.name+' · '+r.title}))
          }
        }catch(e){if(url)URL.revokeObjectURL(url);open.disabled=false;status.textContent=e.message}
      })
      const status=el('small',{role:'status'})
      if(!view||r.id!==view.r.id)media.append(pictureTile(ws,r))
      media.append(open,status)
    }
    const order=[undefined,...Object.keys(ages)]
    const swipes=ws.all('config',x=>matches(x,r)&&Object.hasOwn(votes,x.vote)).sort((a,b)=>order.indexOf(a.age)-order.indexOf(b.age))
    const box=fold(r.title+' · '+(ages[r.age]||'Hele serien')+(answered(ctx.index,r)?' · Besvart':''),el('small',{},date(r.added)),media,
      swipes.map(s=>text('Sveip · '+scopeLabel(r,s.age)+' · '+swipeSummary(s))),r.text&&text(r.text),feedback(ctx,r),comments(ctx,r))
    box.dataset.anchor=r.id
    box.open=r.id===active||!active&&list.length===1
    return box
   }),el('div',{'data-anchor':target},feedback(ctx),comments(ctx)),compose(ctx))
}

function detailsFor(ctx){
 const {p,m,plan}=ctx
 const head=el('div',{class:'pl-heading'},
   el('small',{},title(p)+' · '+scope(p,m)),el('h1',{},m?m.label:title(p)),meter(m||plan))
 const start=m||plan
 const jump=(name,cls)=>button(name,()=>ctx.area.querySelector(cls)?.scrollIntoView({block:'start'}))
 const next=nextStep(start)
 const first=next&&[next.model!=='all'?label(next.model):'',ages[next.age],next.label].filter(Boolean).join(' · ')
 const go=next&&!m&&next.model!=='all'?link(path(p,next.model),'Åpne '+label(next.model)):null
 const complete=plan.models.filter(item=>modelPreview(ctx.ws,item)?.complete).length
 const prompt=el('div',{class:'pl-next'},
    el('strong',{},complete+' av '+plan.models.length+' kort har bilder for alle aldre'),
    text('Se gjennom forslagene for alle arkitekturer før nye 3D-modeller.'),
    el('small',{},next?'Første åpne produksjonssteg':'Planen er dekket'),row(el('strong',{},first||'Alle steg registrert'),go))
 const process=(...nodes)=>el('div',{class:'pl-process'},el('h2',{},'Prosess'),prompt,...nodes,explain())
 if(m){
   const chosen=ctx.request?{...m,proposals:m.proposals.filter(r=>r.id===ctx.request)}:m
   const view=modelPreview(ctx.ws,chosen)
   return [head,ageGallery(ctx,view),proposals(ctx,view),
     process(directions(p,m),tasksUI([m.tasks[0]],ctx),
     ...m.byAge.slice().reverse().map(({age,items,file,total,done})=>{
       const box=fold(ages[age]+' · '+done+' av '+total,
         text(p.views[age]),m.id==='base'&&link('#pipeline/'+p.id+'?age='+age,file?'Vis '+file.label:'Se alder og referanser'),
         file&&text(file.clips+' registrerte klipp'),tasksUI(items,ctx))
       box.open=age==='adult';box.dataset.anchor=age
       return box
     }),plan.proposals.length>0&&link(path(p),'Se også arkitekturforslagene for '+title(p)))]
 }
 const lanes=el('div',{class:'pl-goals'},plan.breakdown.map(g=>el('div',{},row(el('span',{},g.label),el('b',{},count(g)+' · '+(g.total-g.done)+' igjen')),el('progress',{max:g.total,value:g.done,'aria-label':g.label}))))
 return [head,el('a',{class:'sw-start',href:'#pipeline/'+p.id+'?sveip'},'Sveip gjennom '+title(p)+' →'),grid(p,plan,ctx.index,ctx.ws,jump),proposals(ctx),
   process(fold('Fremdrift per område',lanes),directions(p),
   p.id==='mech'?text('20 unike voksenmodeller. Én base, 18 typer og én boss.'):fold('Seks foreslåtte formfamilier',
     text('Base og 18 typer har tre aldre. Bossen har bare Adult. Grupperingen er foreløpig. En delt form gir ingen automatisk fremdrift.'),
     groups.map(([title,...ids])=>text(title+' · '+ids.map(label).join(', ')))),
   fold('Utstyr for arkitekturen',text('Prøv et lite smykke og et enkelt plagg. Sjekk klaring ved hals, vinger og ledd i alle aktuelle aldre.'),tasksUI(plan.gear,ctx)))]
}
function explain(){
 return fold('Slik måles fremdriften',text('Alle steg teller likt. Ett konseptark per kort, deretter seks steg per alder. Trinkets og enkel bekledning telles én gang per arkitektur.'),
   text('Stilark, aktiv grunnmodell og elleve registrerte klipp leses fra katalogen. Referansemodeller, historikk og eldre delbibliotek gir ingen modellpoeng. Andre steg må registreres som levert. Et forslag eller svar endrer ikke prosentene.'),
   text('Teksturer kan deles, lages separat eller beskrives fritt. Uavklarte valg står åpne. Prosenten viser leveranser, ikke kvalitet, gjenbrukstillatelse eller estimert tid.'))
}
export function workPage(p,id,request,catalogue){
 const page=el('div',{class:'ap pl-page'}),area=el('div',{class:'pl-body'}),notice=el('p',{role:'status',class:'pl-msg'})
 const back=link(id==='all'?'#pipeline':path(p),id==='all'?'‹ Alle arkitekturer':'‹ '+title(p)+' · alle modeller')
 page.append(row(back,link('#pipeline/'+p.id+'?age=adult','Vis grunnmodell')),notice,area)
 let closed=false,unwatch=null
 const dirty=new Set()
 area.addEventListener('input',e=>{
   const section=e.target.closest('[data-edit]')
   if(section)dirty.add(section.dataset.edit)
 })
 addEventListener('hashchange',()=>{closed=true;unwatch?.()},{once:true})
 Promise.all([studio(),catalogue]).then(([ws,c])=>{
   if(closed)return
   let renderId=0
   async function draw(anchor){
     const turn=++renderId,index=await reviewedIndex(ws)
     if(closed||turn!==renderId)return
     const plan=makePlan(p,c,index),m=plan.models.find(x=>x.id===id)
     const target=m?.target||plan.target,heading=title(p)+' · '+(m?.label||'Arkitektur')
     const ctx={area,ws,p,m,index,plan,target,heading,request,after:(message,key,edit=key)=>{
       dirty.delete(edit)
       notice.textContent=message
       draw(key)
     }}
     const old=new Map([...area.querySelectorAll('[data-edit]')].filter(d=>dirty.has(d.dataset.edit)).map(d=>[d.dataset.edit,d]))
     const opened=new Set([...area.querySelectorAll('details[open][data-anchor]')].map(d=>d.dataset.anchor))
     fill(area,detailsFor(ctx))
     for(const d of area.querySelectorAll('[data-edit]'))if(old.has(d.dataset.edit))d.replaceWith(old.get(d.dataset.edit))
     for(const d of area.querySelectorAll('details[data-anchor]'))if(opened.has(d.dataset.anchor))d.open=true
     if(!anchor)return
     const node=[...area.querySelectorAll('[data-anchor],[data-task]')].find(x=>x.dataset.anchor===anchor||x.dataset.task===anchor)
     if(node){
       for(let n=node;n&&n!==area;n=n.parentElement)if(n.tagName==='DETAILS')n.open=true
       node.scrollIntoView({block:anchor===request?'start':'nearest'})
     }
   }
   if(ws.driver!=='browser')notice.textContent='Midlertidig minne. Ta en kopi før du lukker siden.'
   page.append(syncBar(ws))
   void draw(request).catch(()=>{notice.textContent='Fikk ikke åpnet planen. Last inn siden på nytt.'})
   let fingerprint=''
   function watch(){
     const next=JSON.stringify([...ws.all('config'),...ws.all('thought'),...ws.all('version',v=>v.kind==='turnaround'&&v.arch===p.id)].filter(r=>r.kind==='turnaround'||r.target?.startsWith?.('plan-'+p.id+'-')||r.id.startsWith('plan-'+p.id+'-')).map(r=>[r.id,r.updated]))
     if(fingerprint&&fingerprint!==next&&!closed){
       if(dirty.size||area.contains(document.activeElement))notice.textContent='Endringer er mottatt. Fullfør eller lagre før du åpner planen på nytt.'
       else draw()
     }
     fingerprint=next
   }
   watch();unwatch=ws.watch(watch)
 }).catch(()=>{notice.textContent='Fikk ikke åpnet planen. Last inn siden på nytt.'})
 return [page]
}
