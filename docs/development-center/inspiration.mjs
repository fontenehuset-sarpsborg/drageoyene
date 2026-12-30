// The reference library and its moodboard. One implementation serves every
// lab: a board is the same library, filtered to that lab.
import {el,fill,tag,head,date,choices,multi,field,sheet,said} from './ui.mjs'
import {referenceStatuses,referenceName} from './status.mjs'
import {digest} from './workspace.mjs'
import {categories,priorities} from './brief.mjs'
import {labs,lab as find} from './labs/registry.mjs'
import {versionsOf} from './labs/versions.mjs'
import {studio,sharing,isShared,fetchFile,megabytes} from './studio.mjs'
import {address,classify,extension,imageTypes,modelTypes} from './store.mjs'
import {view3d,loadEngine} from './assets.mjs'
import {glyph} from './icons.mjs'
import {picked} from './picked.mjs'
import {pictureTile} from './pipeline/pictures.mjs'

const videos=['mp4','mov','webm','m4v'],limit=40*1024*1024
export const kindOf=ext=>videos.includes(ext)?'video':classify('x.'+ext)
const kindNames={image:'Bilde',video:'Video',model:'3D-modell',source:'Arbeidsfil'}
const allCategories=ws=>[...categories.map(([id])=>[id,referenceName(id)]),...ws.all('category').map(c=>[c.name,c.name])]
const allTags=ws=>[...new Set(ws.all('ref').flatMap(r=>r.tags))].sort((a,b)=>a.localeCompare(b,'nb'))
const labOptions=labs.map(l=>[l.id,l.name])
// New words typed among the categories become categories for every lab.
async function learn(ws,names){
  const known=new Set(allCategories(ws).map(c=>c[0]))
  for(const n of names)if(!known.has(n))await ws.save('category',{name:n})
}
// A square preview. The browser shrinks big photos away from the page's own
// thread where it can, so a hundred of them do not freeze the phone.
async function picture(file,kind){
  const c=document.createElement('canvas');c.width=c.height=240
  const put=(node,w,h)=>{const k=Math.max(240/w,240/h);c.getContext('2d').drawImage(node,(240-w*k)/2,(240-h*k)/2,w*k,h*k);const t=c.toDataURL('image/webp',.72);c.width=0;return t}
  if(kind==='image'&&!/svg/.test(file.type)&&globalThis.createImageBitmap)try{const b=await createImageBitmap(file,{imageOrientation:'from-image',resizeWidth:480,resizeQuality:'medium'});try{return put(b,b.width,b.height)}finally{b.close()}}catch{}
  const url=URL.createObjectURL(file)
  try{
    if(kind==='image'){const i=new Image();i.src=url;await i.decode();return put(i,i.naturalWidth||240,i.naturalHeight||240)}
    if(kind==='video')return await new Promise(ok=>{
      const v=document.createElement('video');v.muted=v.playsInline=true;v.preload='auto';v.src=url
      const stop=setTimeout(()=>ok(null),6000),end=x=>{clearTimeout(stop);ok(x)}
      v.onloadeddata=()=>{v.currentTime=Math.min(.5,(v.duration||1)/2)};v.onseeked=()=>{try{end(put(v,v.videoWidth,v.videoHeight))}catch{end(null)}};v.onerror=()=>end(null)
    })
  }catch{return null}finally{URL.revokeObjectURL(url)}
  return null
}
// Every file is saved before the next one starts. Closing the page halfway loses
// only what had not been reached.
export async function addFiles(ws,files,lab,progress=()=>{},stopped=()=>false){
  const made=[],again=[],problems=[],byHash=new Map(ws.all('ref').map(r=>[r.file.hash,r]))
  for(const [i,f] of files.entries()){
    if(stopped()){problems.push((files.length-i)+' filer ble ikke lagt til, fordi du stoppet.');break}
    progress(i+1,files.length)
    const ext=extension(f.name)||({'image/png':'png','image/jpeg':'jpg','image/webp':'webp','video/mp4':'mp4','video/quicktime':'mov'}[f.type]||''),kind=kindOf(ext)
    if(!kind){problems.push(f.name+': filtypen støttes ikke.');continue}
    if(!f.size){problems.push(f.name+': filen er tom.');continue}
    if(f.size>limit){problems.push(f.name+': større enn 40 MB.'+(kind==='video'?' Klipp videoen kortere.':''));continue}
    try{
      const hash=await ws.addFile(f),old=byHash.get(hash),same=old&&ws.get(old.id)
      // The same picture again: reuse the reference and add this lab to it.
      if(same){again.push(lab&&!same.labs.includes(lab.id)?await ws.edit(same.id,{labs:[...same.labs,lab.id]}):same);continue}
      const r=await ws.save('ref',{title:f.name.replace(/\.[^.]+$/,'')||'Uten navn',file:{hash,ext,name:f.name,bytes:f.size},thumb:await picture(f,kind),categories:[],tags:[],labs:lab?[lab.id]:[],priority:2,status:'New',likes:'',dislikes:'',take:'',source:'',favorite:false,pins:[]})
      byHash.set(hash,r);made.push(r)
    }catch(e){
      // A full disk will not get better with the next file.
      if(e.full){problems.push(e.message+' '+(files.length-i)+' filer gjenstår.');break}
      problems.push(f.name+': '+(e.save?e.message:'filen kunne ikke leses.'))
    }
  }
  return {made,again,problems}
}
// How many of the chosen references already carry each word.
function counted(refs,key){const n=new Map();for(const r of refs)for(const w of r[key])n.set(w,(n.get(w)||0)+1);return [...n].sort((a,b)=>b[1]-a[1]).map(([w,k])=>[w,(key==='categories'?referenceName(w):w)+' ('+k+')'])}
// Change many references in one go. Words are added or taken away; whatever is
// not touched here stays as it was on each reference.
function bulk(ws,refs,lab,done,fresh=false){
  sheet(refs.length===1?'Merk referansen':'Merk '+refs.length+' referanser',close=>{
    let cats=[],tags=[],offCats=[],offTags=[],where=[],away=[],prio=null,state=null
    const say=el('p',{class:'count said',role:'status'}),take=el('textarea',{rows:2,maxlength:1000}),sort=el('button',{type:'submit'},'Sorter i grupper'),go=el('button',{type:'submit',class:'gold'},refs.length===1?'Lagre':'Bruk på alle '+refs.length)
    const hasCats=counted(refs,'categories'),hasTags=counted(refs,'tags'),hasLabs=counted(refs,'labs').map(([id])=>[id,find(id)?.name||id]).filter(([id])=>id!==lab?.id)
    const mix=(old,add,off)=>[...new Set([...old.filter(w=>!off.includes(w)),...add])]
    return el('form',{class:'stackform',onsubmit:async e=>{
      e.preventDefault();go.disabled=true
      const how=e.submitter===sort?'sort':undefined,any=[cats,tags,offCats,offTags,where,away].some(l=>l.length)||prio||state||take.value.trim()
      try{
        await learn(ws,cats);let n=0
        if(any)for(const old of refs){
          const r=ws.get(old.id);if(!r)continue
          if(++n%10===0)say.textContent='Lagrer '+n+' av '+refs.length+' …'
          await ws.edit(r.id,{categories:mix(r.categories,cats,offCats),tags:mix(r.tags,tags,offTags),labs:mix(r.labs,where,away),...(prio?{priority:prio}:{}),...(state?{status:state}:{}),...(take.value.trim()?{take:take.value.trim()}:{})})
        }
      }finally{go.disabled=false}
      close();done(how);if(any)said(refs.length+(refs.length===1?' referanse er oppdatert.':' referanser er oppdatert.'))
    }},el('div',{class:'thumbs'},refs.slice(0,12).map(r=>pictureTile(ws,r)),refs.length>12&&el('span',{class:'blank'},'+'+(refs.length-12))),
      fresh&&refs.length>1&&el('p',{},'Er bildene ulike? ',sort),
      !lab&&multi('Hvilke laboratorier gjelder det?',labOptions,where,v=>{where=v}),
      multi('Hva er relevant?',allCategories(ws),cats,v=>{cats=v},'Egen kategori'),
      multi('Tags',allTags(ws).map(t=>[t,t]),tags,v=>{tags=v},'Ny tag'),
      choices('Prioritet',priorities,prio,v=>{prio=Number(v)}),field('Hva skal vi hente fra dem?',take),
      hasCats.length+hasTags.length+hasLabs.length>0&&el('details',{},el('summary',{},'Fjern noe fra de valgte'),el('div',{class:'stackform'},hasCats.length>0&&multi('Fjern kategorier',hasCats,[],v=>{offCats=v}),hasTags.length>0&&multi('Fjern tags',hasTags,[],v=>{offTags=v}),hasLabs.length>0&&multi('Ta ut av laboratorier',hasLabs,[],v=>{away=v}))),
      el('details',{},el('summary',{},lab?'Flere laboratorier og status':'Status'),el('div',{class:'stackform'},lab&&multi('Bruk også i',labOptions.filter(o=>o[0]!==lab.id),where,v=>{where=v}),choices('Status',referenceStatuses,null,v=>{state=v}))),say,go)
  })
}
const views={}
// The pictures the owner was looking at, for stepping to the next one.
let trail=[]
export function board(ws,lab){
  const key=lab?.id||'all',view=views[key]??={cats:[],all:false,sort:'priority',set:'',only:'active',q:'',shown:60,scroll:0}
  const say=el('p',{class:'count said',role:'status'}),grid=el('div',{class:'mood'}),bar=el('div',{class:'selectbar',hidden:true}),filters=el('div',{class:'stackform'}),sets=el('div',{class:'setrow'})
  let selecting=false,chosen=new Set()
  let busy=false,halt=false
  const input=el('input',{type:'file',id:'nyefiler',multiple:true,accept:'image/*,video/*,'+[...imageTypes,...videos,...modelTypes,'blend','usdz','3mf','step','stp','zip'].map(e=>'.'+e).join(','),onchange:async()=>{
    const files=[...input.files];input.value=''
    if(!files.length||busy)return
    const bar=el('progress',{max:files.length,value:0,'aria-label':'Legger til filer'}),count=el('span',{}),stop=el('button',{type:'button',onclick:()=>{halt=true;stop.disabled=true}},'Stopp'),warn=e=>e.preventDefault()
    busy=true;halt=false;input.disabled=true;fill(say,el('span',{class:'loading'},count,bar,files.length>3&&stop));addEventListener('beforeunload',warn)
    let r
    try{r=await addFiles(ws,files,lab,(i,n)=>{bar.value=i;count.textContent='Legger til '+i+' av '+n;if(i===4||i%20===0)draw()},()=>halt)}finally{busy=false;input.disabled=false;removeEventListener('beforeunload',warn)}
    const {made,again,problems}=r
    fill(say,made.length+(made.length===1?' referanse er lagret.':' referanser er lagret.')+(again.length?' '+again.length+(again.length===1?' fantes':' fantes')+' fra før og er gjenbrukt.':''),
      problems.length>0&&el('details',{open:problems.length<4},el('summary',{},problems.length+(problems.length===1?' fil ble':' filer ble')+' ikke med'),el('ul',{class:'files'},problems.slice(0,50).map(t=>el('li',{},t)))))
    if(!grid.isConnected)return
    draw();if(made.length)bulk(ws,made,lab,how=>{if(how==='sort'){Object.assign(view,{cats:[],q:'',set:'',only:'loose'});drawFilters();selecting=true}draw()},true)
  }})
  const base=()=>ws.all('ref',r=>!lab||r.labs.includes(lab.id))
  function visible(){
    const set=view.set&&ws.get(view.set),q=view.q.trim().toLowerCase()
    return base().filter(r=>(view.only==='archived'?r.status==='Archived':r.status!=='Archived')&&(view.only!=='favorite'||r.favorite)&&(view.only!=='new'||r.status==='New')&&(view.only!=='loose'||!r.categories.length)&&(!set||set.refs.includes(r.id))&&
      (!view.cats.length||(view.all?view.cats.every(c=>r.categories.includes(c)):view.cats.some(c=>r.categories.includes(c))))&&(!q||q.split(/\s+/).every(w=>[r.title,...r.tags,...r.categories,...r.categories.map(referenceName),...r.labs.map(id=>find(id)?.name||''),r.take,r.likes,r.dislikes,r.source,...r.pins.map(p=>p.text)].join(' ').toLowerCase().includes(w))))
      .sort((a,b)=>view.sort==='priority'?a.priority-b.priority||b.added.localeCompare(a.added):view.sort==='old'?a.added.localeCompare(b.added):b.added.localeCompare(a.added))
  }
  function drawSets(){
    if(!lab){sets.hidden=true;return}
    const mine=ws.all('set',s=>s.lab===lab.id),ideas=(lab.sets||[]).filter(n=>!mine.some(s=>s.name===n))
    fill(sets,view.set&&el('button',{type:'button',class:'plain',onclick:editSet},'Endre samlingen'),el('button',{type:'button','aria-pressed':!view.set,onclick:()=>{view.set='';draw()}},'Alle'),mine.map(s=>el('button',{type:'button','aria-pressed':view.set===s.id,onclick:()=>{Object.assign(view,{set:s.id,q:'',cats:[],only:'active'});delete words.dataset.key;drawFilters();draw()}},s.name+' ('+s.refs.filter(id=>ws.get(id)).length+')')),
      el('button',{type:'button',class:'plain',onclick:()=>newSet([...chosen],ideas)},'+ Samling'))
  }
  function editSet(){
    const s=ws.get(view.set);if(!s)return
    sheet('Endre samlingen',close=>{
      let sure=false
      const name=el('input',{maxlength:60,value:s.name}),gone=el('button',{type:'button',onclick:async()=>{if(!sure){sure=true;gone.textContent='Trykk igjen for å slette';return}await ws.remove(s.id);view.set='';close();draw()}},'Slett samlingen')
      return el('form',{class:'stackform',onsubmit:async e=>{e.preventDefault();if(!name.value.trim())return;await ws.edit(s.id,{name:name.value.trim()});close();draw()}},field('Navn',name),el('button',{type:'submit',class:'gold'},'Lagre navnet'),el('p',{class:'fine'},'Bildene blir liggende selv om du sletter samlingen.'),gone)
    })
  }
  function newSet(refs,ideas=[]){
    sheet('Ny samling',close=>{
      const name=el('input',{maxlength:60}),make=async n=>{if(!n.trim())return;const s=await ws.save('set',{lab:lab?.id||'',name:n.trim(),refs});view.set=refs.length?view.set:s.id;close();stop();draw();said(refs.length?refs.length+(refs.length===1?' bilde':' bilder')+' lagt i '+s.name+'.':'Samlingen er laget.')}
      return el('form',{class:'stackform',onsubmit:e=>{e.preventDefault();make(name.value)}},field('Navn',name),ideas.length>0&&el('div',{class:'choices wrap'},el('p',{class:'fine'},'Forslag'),el('div',{class:'actions'},ideas.map(n=>el('button',{type:'button',onclick:()=>make(n)},n)))),el('button',{type:'submit',class:'gold'},'Lag samlingen'))
    })
  }
  const stop=()=>{selecting=false;chosen.clear()}
  function drawBar(){
    bar.hidden=!selecting
    if(!selecting)return
    const refs=[...chosen].map(id=>ws.get(id)).filter(Boolean),n=refs.length
    fill(bar,el('div',{class:'selecttop'},el('strong',{'aria-live':'polite'},n?n+' valgt':view.only==='loose'?'Velg neste gruppe, '+list.length+' igjen':'Trykk på bildene du vil bruke'),el('button',{type:'button',onclick:()=>{stop();draw()}},'Ferdig')),el('div',{class:'actions'},
      el('button',{type:'button',disabled:!n,class:'gold',onclick:()=>bulk(ws,refs,lab,()=>{
        // Sorting a pile: stay ready for the next group until none are left.
        if(view.only==='loose'){chosen.clear();view.q='';drawFilters();selecting=base().some(r=>!r.categories.length&&r.status!=='Archived')}else stop()
        draw()})},'Merk'),
      el('button',{type:'button',disabled:!n,onclick:()=>{const go=id=>{picked.set(id,refs.map(r=>r.id));location.hash='lab/'+id+'/documentation/brief'};lab?go(lab.id):sheet('Hvilket laboratorium?',close=>el('div',{class:'stackform'},labs.map(l=>el('button',{type:'button',onclick:()=>{close();go(l.id)}},l.name))))}},'Lag oppdrag'),
      el('button',{type:'button',disabled:n<2||n>4,onclick:()=>compare(ws,refs)},'Sammenlign'),
      lab&&el('button',{type:'button',disabled:!n,onclick:()=>addToSet(refs)},'I samling'),
      view.set&&el('button',{type:'button',disabled:!n,onclick:async()=>{const s=ws.get(view.set);if(s)await ws.edit(s.id,{refs:s.refs.filter(id=>!chosen.has(id))});stop();draw()}},'Ta ut av samlingen'),
      el('button',{type:'button',disabled:!n,onclick:async()=>{for(const r of refs)await ws.edit(r.id,{status:r.status==='Archived'?'Reviewed':'Archived'});stop();draw()}},view.only==='archived'?'Hent tilbake':'Arkiver'),
      (()=>{const all=visible(),every=all.length>0&&all.every(r=>chosen.has(r.id));return el('button',{type:'button',onclick:()=>{for(const r of all)every?chosen.delete(r.id):chosen.add(r.id);draw()}},every?'Velg ingen':'Velg alle '+all.length)})()))
  }
  function addToSet(refs){
    const mine=ws.all('set',s=>s.lab===lab.id)
    if(!mine.length){newSet(refs.map(r=>r.id),lab.sets||[]);return}
    sheet('Legg i samling',close=>el('div',{class:'stackform'},mine.map(s=>el('button',{type:'button',onclick:async()=>{await ws.edit(s.id,{refs:[...new Set([...(ws.get(s.id)||s).refs,...refs.map(r=>r.id)])]});close();stop();draw();said('Lagt i '+s.name+'.')}},s.name)),el('button',{type:'button',class:'plain',onclick:()=>{close();newSet(refs.map(r=>r.id),lab.sets||[])}},'+ Ny samling')))
  }
  // Tiles come a screenful at a time, so a library of thousands opens at once.
  const more=el('button',{type:'button',class:'more',onclick:()=>grow()}),near=typeof IntersectionObserver==='function'?new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting))grow()},{rootMargin:'600px'}):null
  let list=[],drawn=''
  const mark=()=>[...visible(),...(lab?ws.all('set',s=>s.lab===lab.id):[])].map(r=>r.id+r.updated).join()+base().length
  const tile=r=>{
    const kind=kindOf(r.file.ext),b=el('button',{type:'button',class:'tile','aria-pressed':selecting?chosen.has(r.id):null,onclick:()=>{
      if(selecting){const on=!chosen.has(r.id);on?chosen.add(r.id):chosen.delete(r.id);b.setAttribute('aria-pressed',String(on));drawBar();return}
      view.scroll=scrollY;trail=list.map(r=>r.id);location.hash='ref/'+r.id+(lab?'?lab='+lab.id:'')}},
      pictureTile(ws,r),
      el('span',{class:'marks'},r.favorite&&glyph('star','on'),r.priority===1&&el('i',{},'Høy'),kind!=='image'&&el('i',{},kindNames[kind])),
      el('strong',{},r.title),el('small',{},r.categories.length?r.categories.map(referenceName).join(' + '):'Uten kategori'))
    return b
  }
  function tail(){more.hidden=view.shown>=list.length;more.textContent='Vis flere ('+(list.length-view.shown)+' igjen)'}
  function grow(){if(view.shown>=list.length||!grid.isConnected)return;grid.append(...list.slice(view.shown,view.shown+60).map(tile));view.shown+=60;tail()}
  function draw(){
    const all=base();list=visible();drawn=mark()
    drawSets();drawBar();view.shown=Math.max(60,Math.min(view.shown,Math.ceil(list.length/60)*60));tail()
    fill(grid,list.length?list.slice(0,view.shown).map(tile):el('p',{class:'empty'},all.length?view.only==='loose'?view.q.trim()?'Alle treff på «'+view.q.trim()+'» har fått kategori. Søk etter noe annet, eller fjern søket.':'Alle har fått kategori.':view.set&&!ws.get(view.set)?.refs.length?'Samlingen er tom. Trykk Velg flere under Alle, merk bildene og velg I samling.':'Ingen referanser passer filteret.':'Tavla er tom. Legg til skjermbilder, skisser, videoer eller 3D-filer du liker.'))
    tools.hidden=!all.length;drawWords()
    const on=view.cats.length||view.q.trim()||view.only!=='active'||view.set
    fill(filtered,...(on?['Viser '+list.length+' av '+all.length+': '+[view.q.trim()&&'«'+view.q.trim()+'»',...view.cats.map(referenceName),view.set&&ws.get(view.set)?.name,{loose:'uten kategori',favorite:'favoritter',new:'nye',archived:'arkiv'}[view.only]].filter(Boolean).join(', ')+'. ',el('button',{type:'button',onclick:()=>{Object.assign(view,{cats:[],q:'',only:'active',set:''});delete words.dataset.key;drawFilters();draw()}},'Fjern filteret')]:[]));filtered.hidden=!on
  }
  // Only words that are in use can narrow the board, so only those are offered.
  const words=el('div'),drawWords=()=>{
    const used=allCategories(ws).filter(([c])=>view.cats.includes(c)||base().some(r=>r.categories.includes(c))),key=used.map(u=>u[0]).join()
    if(words.dataset.key===key)return
    words.dataset.key=key;fill(words,used.length?multi('Kategorier',used,view.cats,x=>{view.cats=x;draw()}):el('p',{class:'fine'},'Merk referansene med kategorier for å filtrere på dem.'))
  }
  let typing
  const search=el('div'),drawFilters=()=>{fill(search,field('Søk',el('input',{type:'search',value:view.q,placeholder:'Navn, tag, kategori eller kommentar',oninput:e=>{view.q=e.target.value;clearTimeout(typing);typing=setTimeout(()=>{view.shown=60;draw()},150)}})));fill(filters,words,
    choices('Når du velger flere kategorier',[['any','Vis bilder med minst én'],['all','Bare bilder med alle']],view.all?'all':'any',x=>{view.all=x==='all';draw()}),
    choices('Vis',[['active','Alle'],['favorite','Favoritter'],['loose','Uten kategori'],['new','Nye'],['archived','Arkiv']],view.only,x=>{view.only=x;draw()}),
    choices('Rekkefølge',[['priority','Prioritet'],['new','Nyeste'],['old','Eldste']],view.sort,x=>{view.sort=x;draw()}))}
  const filtered=el('p',{class:'filtered'})
  drawFilters()
  const tools=el('div',{class:'stackform'},sets,el('div',{class:'actions'},el('button',{type:'button',onclick:()=>{selecting=!selecting;if(!selecting)stop();draw()}},'Velg flere'),el('details',{class:'inline'},el('summary',{},'Filtrer og sorter'),filters)),search,filtered,!lab&&el('p',{class:'fine'},'Samlinger lages inne i et laboratorium.'))
  // A sync, a restored backup or another tab may add pictures at any time. Draw
  // only when something differs, so a tap is never lost to a needless redraw.
  let soon;const off=ws.watch(()=>{clearTimeout(soon);soon=setTimeout(()=>{if(grid.isConnected&&!busy&&!selecting&&!document.querySelector('dialog[open]')&&mark()!==drawn)draw()},200)})
  draw();near?.observe(more);addEventListener('hashchange',()=>{near?.disconnect();off();clearTimeout(soon)},{once:true})
  // Back from a picture: the same place on the board.
  if(view.scroll&&trail.back)requestAnimationFrame(()=>scrollTo(0,view.scroll));trail.back=false
  return [el('div',{class:'add'},el('label',{for:'nyefiler'},'Legg til inspirasjon'),input,el('p',{class:'fine'},'Bilder, videoer og 3D-filer, opptil 40 MB hver. Du kan velge mange samtidig.')),say,tools,grid,more,bar,el('section',{},el('h2',{},'Lagring og deling'),sharing(ws))]
}
function compare(ws,refs){
  const urls=[]
  const d=sheet('Sammenlign',()=>el('div',{class:'compare n'+refs.length},refs.map(r=>{
    const slot=el('div',{class:'slot'},r.thumb&&el('img',{src:r.thumb,alt:r.title}))
    fetchFile(ws,r).then(async b=>{const u=await address(b,r.file.ext);urls.push(u);const k=kindOf(r.file.ext);if(k==='image')fill(slot,el('img',{src:u,alt:r.title}));if(k==='video')fill(slot,el('video',{src:u,controls:true,playsinline:true}))}).catch(()=>{})
    return el('figure',{},slot,el('figcaption',{},el('strong',{},r.title),el('span',{},r.categories.map(referenceName).join(' + ')||'Uten kategori'),r.likes&&el('span',{},'Liker: '+r.likes),r.dislikes&&el('span',{},'Liker ikke: '+r.dislikes)))
  })))
  d.classList.add('wide');d.addEventListener('close',()=>urls.forEach(u=>URL.revokeObjectURL(u)))
}
export function library(){
  const box=el('div',{class:'labbody'},el('p',{},'Åpner biblioteket …'))
  studio().then(ws=>fill(box,board(ws,null)))
  return [head('Inspirasjon','Alt du liker, samlet på ett sted. Merk hva hvert bilde gjelder, så henter vi bare det.'),box]
}
export function reference(params,id){
  const box=el('div',{class:'labbody'},el('p',{},'Åpner referansen …')),from=find(params.get('lab'))
  const back=el('a',{class:'back',href:from?'#lab/'+from.id+'/inspiration':'#inspirasjon'},'‹ '+(from?from.name:'Inspirasjon'))
  const at=trail.indexOf(id),step=n=>'#ref/'+trail[at+n]+(from?'?lab='+from.id:''),turn=(n,name,sign)=>el('a',{class:'button round',href:trail[at+n]?step(n):null,'aria-label':name,'aria-disabled':trail[at+n]?null:'true',onclick:e=>{e.preventDefault();if(trail[at+n])location.replace(step(n))}},sign)
  studio().then(ws=>fill(box,detail(ws,id,from)))
  trail.back=true
  return [el('div',{class:'refnav'},back,at>=0&&trail.length>1&&el('span',{class:'turns'},turn(-1,'Forrige bilde','‹'),el('span',{},(at+1)+' av '+trail.length),turn(1,'Neste bilde','›'))),box]
}
function detail(ws,id,from){
  let r=ws.get(id)
  if(!r)return el('p',{class:'notice'},'Referansen finnes ikke på denne enheten. Synkroniser og prøv igjen.')
  const kind=kindOf(r.file.ext),stage=el('div',{class:'screen refscreen '+kind},el('p',{class:'viewnote'},'Åpner filen …')),say=el('p',{class:'count said',role:'status'}),pins=el('div',{class:'stackform'})
  let timer,placing=false,frame=null
  let waiting={}
  const put=async patch=>{clearTimeout(timer);const all={...waiting,...patch};waiting={};try{r=await ws.edit(id,all)||r}catch(e){waiting={...all,...waiting};say.textContent='Ikke lagret.';throw e}say.textContent='Lagret.'}
  const soon=patch=>{waiting={...waiting,...patch};clearTimeout(timer);timer=setTimeout(()=>put({}),350)}
  // A swipe back or a closed tab must not drop the last words.
  const flush=()=>{if(Object.keys(waiting).length&&ws.get(id))put({})}
  addEventListener('pagehide',flush);addEventListener('hashchange',()=>{removeEventListener('pagehide',flush);flush()},{once:true})
  const long=(label,key,hint)=>{const t=el('textarea',{rows:2,maxlength:2000,placeholder:hint||'',oninput:()=>soon({[key]:t.value})});t.value=r[key]||'';return field(label,t)}
  function drawPins(){
    frame?.querySelectorAll('.pin').forEach(p=>p.remove())
    r.pins.forEach((p,i)=>frame?.append(el('span',{class:'pin',style:'left:'+p.x*100+'%;top:'+p.y*100+'%'},String(i+1))))
    if(kind!=='image')return
    const add=el('button',{type:'button','aria-pressed':placing,onclick:()=>{if(r.pins.length>=40){say.textContent='Et bilde kan ha 40 punkter. Fjern et for å legge til flere.';return}placing=!placing;frame?.classList.toggle('placing',placing);drawPins();if(placing)stage.scrollIntoView({block:'nearest'})}},placing?'Trykk på bildet':'Kommenter et sted i bildet')
    fill(pins,r.pins.map((p,i)=>{const t=el('input',{value:p.text,maxlength:500,'aria-label':'Punkt '+(i+1),oninput:()=>{const list=r.pins.map((q,j)=>j===i?{...q,text:t.value}:q);r={...r,pins:list};soon({pins:list})}});return el('div',{class:'pinrow'},el('b',{},String(i+1)),t,el('button',{type:'button','aria-label':'Fjern punkt '+(i+1),onclick:async()=>{await put({pins:r.pins.filter((_,j)=>j!==i)});drawPins()}},'×'))}),add)
  }
  fetchFile(ws,r).then(async blob=>{
    if((r.file.bytes&&r.file.bytes!==blob.size)||await digest(blob)!==r.file.hash)throw Error('Filinnholdet stemmer ikke med denne utgaven.')
    if(!stage.isConnected)return
    const url=await address(blob,r.file.ext)
    addEventListener('hashchange',()=>URL.revokeObjectURL(url),{once:true})
    if(kind==='image'){
      const img=el('img',{src:url,alt:r.title});frame=el('div',{class:'pinframe'},img)
      frame.addEventListener('click',async e=>{
        const b=img.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height
        if(!placing){const big=el('img',{src:url,alt:r.title}),z=el('div',{class:'zoom',onclick:()=>z.classList.toggle('near')},big);sheet(r.title,()=>z,{back:true}).classList.add('full');return}
        placing=false;frame.classList.remove('placing')
        if(x>=0&&x<=1&&y>=0&&y<=1)await put({pins:[...r.pins,{x,y,text:''}]})
        drawPins();pins.querySelector('.pinrow:last-of-type input')?.focus()
      })
      img.onerror=()=>fill(stage,el('p',{class:'viewnote'},'Nettleseren kan ikke vise dette bildet, men filen er lagret.'))
      fill(stage,frame);drawPins()
      const uid=r.id+'/'+r.file.hash
      img.decode().then(()=>import('./inbox.mjs')).then(m=>m.viewed(uid,img)).catch(()=>{})
    }else if(kind==='video')fill(stage,el('video',{src:url,controls:true,playsinline:true,onloadeddata:e=>{const node=e.target;import('./inbox.mjs').then(m=>m.viewed(r.id+'/'+r.file.hash,node))}}))
    else if(kind==='model'){
      const e=await loadEngine(),object=await e.readModel(blob,r.file.name||'x.'+r.file.ext)
      if(!stage.isConnected)return
      await view3d(stage,v=>{if(v.show({type:'file',object},r.title+'. Dra for å snu modellen.')&&!r.thumb){const t=v.snapshot();if(t)put({thumb:t})}})
    }else if(['md','txt','json','csv'].includes(r.file.ext)&&blob.size<=1048576){
      const report=el('pre',{style:'white-space:pre-wrap;overflow:auto;max-height:60svh'},await blob.text())
      fill(stage,report)
      import('./inbox.mjs').then(m=>m.viewed(r.id+'/'+r.file.hash,report))
    }else fill(stage,el('p',{class:'viewnote'},'Arbeidsfiler kan ikke vises her. Legg gjerne ved en GLB av samme modell.'))
  }).catch(e=>fill(stage,el('p',{class:'viewnote'},e.status?'Filen kunne ikke hentes. '+e.message:e.message||'Filen kunne ikke åpnes.')))
  const versions=()=>{const l=from||find(r.labs[0]);return l?versionsOf(ws,l):[]}
  const link=el('select',{onchange:()=>put({version:link.value||null})},el('option',{value:''},'Ingen'),versions().map(v=>el('option',{value:v.id},(v.letter||'')+' · '+v.name)));link.value=r.version||''
  const star=el('button',{type:'button','aria-pressed':!!r.favorite,onclick:async()=>{await put({favorite:!r.favorite});star.setAttribute('aria-pressed',String(r.favorite))}},glyph('star'),'Favoritt')
  const name=el('input',{value:r.title,maxlength:120,oninput:()=>{if(name.value.trim())soon({title:name.value.trim()})}}),src=el('input',{value:r.source||'',maxlength:500,placeholder:'Spill, nettside eller kunstner',oninput:()=>soon({source:src.value})})
  let sure=false
  const gone=el('button',{type:'button',onclick:async()=>{if(!sure){sure=true;gone.textContent='Trykk igjen for å slette';return}await ws.remove(id);await ws.sweep();location.hash=from?'lab/'+from.id+'/inspiration':'inspirasjon'}},'Slett referansen')
  if(kind==='image')drawPins()
  return [stage,el('h1',{},r.title),el('p',{},isShared(ws,id)?tag('actual','Delt'):tag('unverified','Bare på denne enheten'),' '+kindNames[kind]+', '+megabytes(r.file.bytes)+', '+date(r.added)),say,el('div',{class:'actions'},star),pins,
    multi('Hva er relevant?',allCategories(ws),r.categories,async x=>{await learn(ws,x);put({categories:x})},'Egen kategori'),
    long('Hva skal vi hente fra den?','take','For eksempel hvordan livsmåleren krymper'),long('Hva liker du?','likes'),long('Hva liker du ikke?','dislikes'),
    choices('Prioritet',priorities,r.priority,x=>put({priority:Number(x)})),
    multi('Tags',allTags(ws).map(t=>[t,t]),r.tags,x=>put({tags:x}),'Ny tag'),
    choices('Status',referenceStatuses,r.status,x=>put({status:x})),
    multi('Brukes i',labOptions,r.labs,x=>put({labs:x})),field('Hører til versjon',link),field('Navn',name),field('Kilde',src),el('div',{class:'actions'},gone)]
}
