// The production catalogue remains authoritative for released stage files.
// These exact review snapshots also work before a rig family is registered.
// No owner decisions or private notes. A newer catalogue entry wins.
import {plans} from '../production/family-plans.mjs'
import {serpentRelease,versions} from './classic-proof.mjs'
export const families=[...plans].sort((a,b)=>a.order-b.order)
export const ages={baby:'Baby',young:'Young',adult:'Adult'}
export const title=p=>p.id[0].toUpperCase()+p.id.slice(1)
const model=(sha256,bytes,clips,label)=>({file:{sha256,bytes},clips,label})
const snapshots={
  classic:{
    adult:model('d0807eed550cffe193ff8f6300f6dd91f99b4ba42a6e0de434c359fc00290c26',2054572,11,'v8'),
    baby:model('b9ee9d84ef1768ae20e58808b0a968f152ca648c0e1487db64803f06b45d286b',1976044,11,'v3'),
    young:model('3becaf835444a99e484eaca48a2dae999eea964a87616174521a370b7e19041d',1889464,11,'v3')
  },
  strider:{
    adult:model('0ba52f655d22a374d5bbacc41fc17b524fea75ec205e48e04ba2a542cc364d47',1144536,4,'v2')
  },
  titan:{
    adult:model('eeaeaba08d5ab6ea1e5f77e9791838ebabacf7b8d10f3710e38c685cc81ce54e',1097540,4,'v1')
  },
  wyvern:{
    adult:model('a6a7e7b109864f4c1190fc63698b7c8dbafef85bb1f2e5e6699e0ec0773a6ba3',1993532,11,'Havbris 2.1'),
    baby:model('b577ed56ad785b3628f1414693ad375829d083353dc4dfbadfc0eb0d2e448d6a',1725284,11,'Havbris 2.1'),
    young:model('ad003233f1b8de297b193224832e08af4be284251c6fc8be0382865a27997170',1720340,11,'Havbris 2.1')
  },
  serpent:Object.fromEntries(serpentRelease.map(m=>[m.age,model(m.sha256,m.bytes,11,'Sjøkrone 1.0')])),
  sprite:{
    baby:model('845da55d62a8ed6357c2e98783a699e84e68efc489ba66443f150f8b87e4263e',2138640,0,'Grunnmodell'),
    adult:model('966e58ef37a7cf5c96db04b3d3ee82ef067dcd940725afb78d80ab8f9e4937f5',2130136,0,'Grunnmodell'),
    young:model('383a060004177319dd2efac29616e75dc117a94fa935134dc432593cdf759810',2155264,0,'Grunnmodell')
  },
  drake:{
    adult:model('76c87f03af28b4174f88ca7b4d9a06317342070382025e531a8efacef4bc94f6',1463916,8,'Bevegelse 3')
  }
}

export function forStage(id,stage,catalogue){
  const current=catalogue?.current?.find(m=>m.architecture===id&&m.stage===stage&&m.variant==='base')
  if(!current)return snapshots[id]?.[stage]
  return {...model(current.file.sha256,current.file.bytes,new Set(current.clips.map(c=>c.name)).size,'v'+current.version),entry:current}
}

// Base library counts shapes once, then credits full fits per younger age.
// Figures below document the 29 Dec milestone, independent of file access.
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
    focus:'Bevegelig kjeve, krage, åling og svømming',signature:2,base:72,otherFits:144,surface:3,creator:3,checks:[true,false,true],
    extraIds:['trident','cheeksails','weave','pennants','flankfin','keelpads'],
    next:'Kjør mobiltesten med Sjøkrone på en fysisk telefon. Prøven måler åling, svømming og overgangen tilbake til bakken.',
    history:[[29,'Coilback 1.0 hadde tre aldre, elleve bevegelser og 72 former. Den tidligere prøven er arkivert.'],
      [29,'Sjøkrone 1.0 ble bygget fra bunnen av. Baby, Young og Adult har hver sin kropp og elleve bevegelser.'],
      [29,'Dragon Creator har fått 72 nye grunnformer for alle tre aldre, seks egne spesialdeler, utstyr og effekter.']]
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
    focus:'Tyngde i steget og bevegelig kjeve',signature:1,base:17,
    next:'Kontroller voksenbevegelsene mot referansen før neste alder.',
    history:[[28,'Voksen kandidat 4 med utskiftbare deler.'],[29,'Kandidat 5 og tredje bevegelsesprøve. Åtte klipp på voksen.'],[29,'17 former i grunngruppene. Fem ansiktsdeler er holdt utenfor ekstramålet.']]
  },
  sprite:{
    next:'Kontroller form og klargjør rigg når modellarbeidet gjenopptas.',
    history:[[28,'Tre originale 3D-modeller lagt inn. Ingen animasjoner ennå.']]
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
  if(mobile&&Object.hasOwn(versions,p.id)&&p.stages.every(age=>forStage(p.id,age,catalogue)?.file.sha256===snapshots[p.id][age].file.sha256))checks[1]=true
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
  add('Mimikk og særbevegelse',8,record.signature||0,2,record.focus||'Ansiktsuttrykk og bevegelse tilpasset kroppen.')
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
