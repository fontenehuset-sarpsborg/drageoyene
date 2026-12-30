// The production catalogue remains authoritative for released stage files.
// These exact review snapshots also work before a rig family is registered.
// No owner decisions or private notes. A newer catalogue entry wins.
import {plans} from '../production/family-plans.mjs'
import {resolveStage,revisions} from './deliveries.mjs'
import {versions} from './classic-proof.mjs'
export const families=[...plans].sort((a,b)=>a.order-b.order)
export const ages={baby:'Baby',young:'Young',adult:'Adult'}
export const title=p=>p.id[0].toUpperCase()+p.id.slice(1)
// Sjøkrone is still available through archived(), never as an age of Adult A1.
export function forStage(arch,age,catalogue){
  const model=resolveStage(arch,age,catalogue)
  if(arch==='serpent'&&model?.kind==='history')return
  return model
}
export const originalSet=(p,c)=>p.id!=='serpent'&&p.stages.every(age=>forStage(p.id,age,c)?.file.sha256===revisions.get(p.id+'/'+age)?.at(-1)?.file.sha256)

// Base library counts shapes once, then credits full fits per younger age.
// Figures below document the 29 Dec milestone, independent of file access.
const m11b=revisions.get('serpent/adult')?.find(m=>m.kind==='trial'&&m.revision===2)
const records={
  classic:{
    focus:'Vinger, landinger og levende hale',signature:2,base:72,otherFits:144,surface:3,creator:3,checks:[true,false,true],
    extraIds:['diadem','braid','rosette','crown','quill','greave'],
    next:'Kjør mobiltesten med Kronesett på en fysisk telefon. Har du lagret prøven før, åpner du appen på samme telefon med den private mappen tilkoblet.',
    history:[[25,'Første voksenrigg med fire bevegelser.'],[26,'Kjeve, mimikk, flyging og utskiftbare deler.'],[27,'Egne aldersmodeller og levende hale i Evolution 3.1.'],[28,'Dragon Creator med utstyr og kroppsvalg.'],[29,'Individuell variasjon er satt på pause etter 3.0.'],[29,'72 grunnformer per alder og seks nye spesialdeler i Dragon Creator.']]
  },
  wyvern:{
    focus:'Vekt på vingehender, skulderløft og vingestrekk',signature:2,base:72,otherFits:144,surface:3,creator:3,checks:[true,false,true],
    extraIds:['cheekhook','splitcrest','elbow','rudders','thumbsail','webbing'],
    next:'Kjør mobiltesten med Havbris på en fysisk telefon. Har du lagret prøven før, åpner du appen på samme telefon med den private mappen tilkoblet.',
    history:[[28,'Tre aldersmodeller med bærende vingearmer og bevegelig kjeve.'],[29,'Havbris 2.0 fikk elleve bevegelser og 72 former i alle aldre.'],[29,'I 2.1 følger øyelokkene huden. Kameraet gir vingene mer plass.'],[29,'Havbris i Dragon Creator med kroppsvalg, utstyr, effekter og seks egne spesialdeler.']]
  },
  serpent:{
    focus:'M11b har bevegelig kjeve, blunk, åling, kveil og svømming.',signature:2,
    next:'Prøv bittet og svømmingen på Adult A1 · M11b. Velg «Test og vurder» for å svare på denne versjonen.',
    history:[[29,'Coilback 1.0 hadde tre aldre, elleve bevegelser og 72 former. Den tidligere prøven er arkivert.'],
      [29,'Sjøkrone 1.0 ble bygget fra bunnen av. Baby, Young og Adult har hver sin kropp og elleve bevegelser.'],
      [29,'Sjøkrone hadde 72 grunnformer per alder, seks spesialdeler, utstyr og effekter i Creator. Serien er arkivert.'],
      [29,'Adult A1 · M11b er en ny prøve med elleve klipp. Baby og Young viser stilarket.']]
  },
  titan:{
    reference:true,next:'Kontroller feste mellom manke, rygg og vingefeste før videre arbeid.',
    history:[[25,'Voksen referanse med fire bevegelser.']]
  },
  strider:{
    reference:true,next:'Prøv en ny løsning for vingeslaget med lukket feste.',
    history:[[25,'Første voksenrigg med fire bevegelser.'],[26,'Voksen v2 beholdes til sammenligning.']]
  },
  drake:{
    focus:'Tyngde i steget, bevegelig kjeve, blikk og blunk i Studio',signature:2,base:17,
    next:'Prøv oppbremsing, vending og hornutfall på Rav. Bytt fra vending til gange. Velg «Test og vurder» for å svare på Bevegelse 5.',
    history:[[28,'Voksen kandidat 4 med utskiftbare deler.'],[29,'Kandidat 5 og tredje bevegelsesprøve. Åtte klipp på voksen.'],[29,'17 former i grunngruppene. Fem ansiktsdeler er holdt utenfor ekstramålet.'],[29,'Rav · Bevegelse 4 til vurdering. Åtte klipp i filen. Blikk, blunk og avbrudd styres i Studio.'],[29,'Bevegelse 5 har elleve klipp på voksen. De åtte fra 4 er bevart.']]
  },
  sprite:{
    focus:'Vingeslag, svev og kjeve. Blikk, blunk og glid i Studio.',signature:2,
    next:'Se på bittet og bakbeina i glideflukt på Adult B. Velg «Test og vurder» før vi bygger deler. Adult fullføres først.',
    history:[[28,'Tre originale 3D-modeller lagt inn.'],[29,'Voksen B har elleve bevegelser og eget svev. Blunk og myke overganger vises i Studio. A er bevart.']]
  },
  cockatrice:{next:'Lag første grunnkropp med fjær, nebb og frie klør.'},
  hydra:{next:'Avklar halsfestene for ett, to og tre hoder.'},
  mech:{next:'Planlegg ledd og utskiftbare moduler for Adult. Bygges sist.'}
}

// Six additional silhouettes per body. Proposals do not earn points.
// A completed slot requires a distinct reviewed part ID outside the base library.
const ideas={
  classic:['Delt pannebue','Dobbel nakkeflette','Skuldervifte','Todelt halekrone','Fjæret vingetupp','Bred potekam'],
  wyvern:['Kjevebue','Delt skulderstrøk','Albuekiler','Tredelt haleror','Kort fingerhinne','Tåvifte'],
  serpent:['Trefliket krone','Frie kinnseil','Flettede ribber','Halevimpler','Lang flankefinne','Kjølputer'],
  titan:['Dobbel kile','Skulderkrage','Trinnrygg','Støtpute','Trappevinge','Knokeskjold'],
  strider:['Ørespiss','Kinnbånd','Hoftefinne','Åpen haleløkke','Høy vingebue','Løpeskinner'],
  drake:['Buet pannevern','Delt nakkepute','Tverrygger','Halerive','Sidevern','Trinnklør'],
  sprite:['Delt panneknopp','Viftekrage','Buefliker','Åpen haleklokke','Tre vingeseil','Tåmansjetter'],
  cockatrice:['Bøyd visir','Brystskjegg','Skulderdusker','Høy halefjær','Åpen fjærspiss','Ankelfjær'],
  hydra:['Sidevendt krone','Halskam','Nakkevifte','Halevekter','Lavt vingeseil','Tåbue'],
  mech:['Førerhus med kjeve','Midjeledd','Foldeskjold','Vippehæl','Styreplater','Kjølekassett']
}
const groups={horn:'Horn',mane:'Manke',ridge:'Rygg',tip:'Halespiss',wing:'Vinger',wingarm:'Vingearmer',foot:'Føtter',flank:'Flanke',hood:'Sidefinner',belly:'Buk',beak:'Nebb',necks:'Halser',cockpit:'Førerhus',chassis:'Ramme',wingpack:'Vingepakke',legset:'Bein',tailunit:'Hale',core:'Kjerne'}
export function progress(p,catalogue,record=records[p.id]||{},mobile=false){
  const n=p.stages.length,models=p.stages.map(age=>forStage(p.id,age,catalogue)).filter(Boolean)
  const rigs=models.filter(m=>m.clips>0).length
  const moves=models.reduce((sum,m)=>sum+Math.min(m.clips,11),0)
  const count=12*p.slots.length,base=record.base||0,fits=record.otherFits||0
  const checks=[...(record.checks||[])],extras=ideas[p.id]||Array.from({length:6},(_,i)=>'Del '+(i+1))
  if(mobile&&Object.hasOwn(versions,p.id)&&originalSet(p,catalogue))checks[1]=true
  const completed=new Set(),names=extras.map((name,i)=>{
    const id=record.extraIds?.[i],done=!!id&&!completed.has(id)&&!record.baseIds?.includes(id)
    if(done)completed.add(id)
    return {name,done}
  })
  const body=p.slots.map(k=>k==='mane'&&p.id==='serpent'?'Nakkekrage':groups[k]||k)
  const steps=[]
  function add(label,weight,value,max,detail){
    const points=weight*Math.min(1,Math.max(0,value/max))
    steps.push({label,weight,points,done:points===weight,value,max,detail})
  }
  add('Stilark',5,p.stages.filter(a=>p.views?.[a]).length,n,'Illustrasjon for hver planlagte alder.')
  add('3D-modeller',15,models.length,n,'Én selvstendig modell per alder.')
  add('Rigg i bevegelse',12,rigs,n,'Hver rigg må ha minst ett avspillbart klipp.')
  add('Animasjoner',15,moves,11*n,'Elleve ulike klipp per alder. Samleklipp telles ikke.')
  const signature=p.id==='serpent'&&!models.some(m=>m11b&&m.file.sha256===m11b.file.sha256&&m.file.bytes===m11b.file.bytes)?0:record.signature||0
  add('Mimikk og særbevegelse',8,signature,2,record.focus||'Ansiktsuttrykk og bevegelse tilpasset kroppen.')
  add('Grunnformer',n===1?15:12,base,count,'Tolv i hver gruppe. '+body.join(' · '))
  if(n>1)add('Tilpasning til yngre aldre',3,fits,(n-1)*count,'Samme grunnformer kontrollert på Baby og Young.')
  add('Overflater',6,record.surface||0,3,'Materialvalg, kroppsmønstre og skjell eller tilsvarende overflate.')
  add('Tilpasning i byggeren',6,record.creator||0,3,'Kroppsvalg på Classic-nivå, utstyr og effekter.')
  add('Sluttkontroll',6,checks.filter(Boolean).length,3,['Teknisk prøve','Mobil med fullt sett','Integrasjon i fellesbyggeren'].map((s,i)=>(checks[i]?'✓ ':'○ ')+s).join(' · '))
  add('Seks spesialdeler',12,completed.size,6,'To poeng per ny, særpreget form utenfor grunnbiblioteket.')
  const percent=steps.every(s=>s.done)?100:Math.min(99,Math.round(steps.reduce((a,s)=>a+s.points,0)))
  const history=[[25,'Kroppsbygningen ble valgt.'],...(record.history||[]),[28,n===1?'Stilark for Adult.':'Stilark for Baby, Young og Adult.']].sort((a,b)=>a[0]-b[0])
  return {p,percent,steps,names,extras:completed.size,models:models.length,history,reference:!!record.reference,next:percent===100?'Alle målene er oppfylt.':record.next}
}
