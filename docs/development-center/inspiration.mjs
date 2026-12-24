// The reference library and its moodboard. One implementation serves every
// lab: a board is the same library, filtered to that lab.
import {el,fill,tag,head,date,choices,multi,field,sheet} from './ui.mjs'
import {categories,priorities} from './brief.mjs'
import {labs,lab as find} from './labs/registry.mjs'
import {versionsOf} from './labs/versions.mjs'
import {studio,sharing,isShared,fetchFile,megabytes} from './studio.mjs'
import {address,classify,extension,imageTypes,modelTypes} from './store.mjs'
import {view3d,loadEngine} from './assets.mjs'
import {glyph} from './icons.mjs'
import {picked} from './picked.mjs'

const videos=['mp4','mov','webm','m4v'],limit=40*1024*1024
export const kindOf=ext=>videos.includes(ext)?'video':classify('x.'+ext)
const kindNames={image:'Bilde',video:'Video',model:'3D-modell',source:'Arbeidsfil'}
const allCategories=ws=>[...categories.map(c=>[c[0],c[0]]),...ws.all('category').map(c=>[c.name,c.name])]
const allTags=ws=>[...new Set(ws.all('ref').flatMap(r=>r.tags))].sort((a,b)=>a.localeCompare(b,'nb'))
const labOptions=labs.map(l=>[l.id,l.name])
// New words typed among the categories become categories for every lab.
async function learn(ws,names){
  const known=new Set(allCategories(ws).map(c=>c[0]))
  for(const n of names)if(!known.has(n))await ws.save('category',{name:n})
}
async function picture(file,kind){
  const c=document.createElement('canvas');c.width=c.height=240
  const put=(node,w,h)=>{const k=Math.max(240/w,240/h);c.getContext('2d').drawImage(node,(240-w*k)/2,(240-h*k)/2,w*k,h*k);return c.toDataURL('image/webp',.72)}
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
export async function addFiles(ws,files,lab,progress=()=>{}){
  const made=[],problems=[]
  for(const [i,f] of files.entries()){
    progress(i+1,files.length)
    const ext=extension(f.name)||({'image/png':'png','image/jpeg':'jpg','image/webp':'webp','video/mp4':'mp4','video/quicktime':'mov'}[f.type]||''),kind=kindOf(ext)
    if(!kind){problems.push(f.name+': filtypen støttes ikke.');continue}
    if(!f.size){problems.push(f.name+': filen er tom.');continue}
    if(f.size>limit){problems.push(f.name+': større enn 40 MB.'+(kind==='video'?' Klipp videoen kortere.':''));continue}
    try{
    const hash=await ws.addFile(f),same=ws.all('ref',r=>r.file.hash===hash)[0]
    if(same){
      // The same picture again: reuse the reference and add this lab to it.
      made.push(lab&&!same.labs.includes(lab.id)?await ws.edit(same.id,{labs:[...same.labs,lab.id]}):same);problems.push(f.name+' fantes fra før og er gjenbrukt.');continue
    }
    made.push(await ws.save('ref',{title:f.name.replace(/\.[^.]+$/,'')||'Uten navn',file:{hash,ext,name:f.name,bytes:f.size},thumb:await picture(f,kind),categories:[],tags:[],labs:lab?[lab.id]:[],priority:2,status:'New',likes:'',dislikes:'',take:'',source:'',favorite:false,pins:[]}))
    }catch(e){problems.push(f.name+': '+(e.save?e.message:'filen kunne ikke leses.'))}
  }
  return {made,problems}
}
// Give many references the same words in one go. Only what is chosen here is
// added; nothing already on a reference is removed.
function bulk(ws,refs,lab,done){
  sheet(refs.length===1?'Merk referansen':'Merk '+refs.length+' referanser',close=>{
    let cats=[],tags=[],where=lab?[lab.id]:[],prio=null
    const say=el('p',{class:'count said',role:'status'}),take=el('textarea',{rows:2,maxlength:1000})
    return el('form',{class:'stackform',onsubmit:async e=>{
      e.preventDefault()
      await learn(ws,cats)
      for(const old of refs){const r=ws.get(old.id);if(r)await ws.save('ref',{...r,categories:[...new Set([...r.categories,...cats])],tags:[...new Set([...r.tags,...tags])],labs:[...new Set([...r.labs,...where])],priority:prio||r.priority,take:take.value.trim()||r.take})}
      close();done()
    }},!lab&&multi('Hvilke laboratorier gjelder det?',labOptions,where,x=>{where=x}),el('div',{class:'thumbs'},refs.slice(0,12).map(r=>r.thumb?el('img',{src:r.thumb,alt:r.title}):el('span',{class:'blank'},r.file.ext.toUpperCase())),refs.length>12&&el('span',{class:'blank'},'+'+(refs.length-12))),
      multi('Hva er relevant?',allCategories(ws),cats,x=>{cats=x},'Egen kategori'),
      multi('Tags',allTags(ws).map(t=>[t,t]),tags,x=>{tags=x},'Ny tag'),
      choices('Prioritet',priorities,prio,x=>{prio=Number(x)}),field('Hva skal vi hente fra dem?',take),
      lab&&el('details',{},el('summary',{},'Bruk i flere laboratorier'),multi('Laboratorier',labOptions,where,x=>{where=x})),say,
      el('button',{type:'submit',class:'gold'},refs.length===1?'Lagre':'Bruk på alle '+refs.length))
  })
}
const views={}
export function board(ws,lab){
  const key=lab?.id||'all',view=views[key]??={cats:[],all:false,sort:'priority',set:'',only:'active',q:''}
  const say=el('p',{class:'count said',role:'status'}),grid=el('div',{class:'mood'}),bar=el('div',{class:'selectbar',hidden:true}),filters=el('div',{class:'stackform'}),sets=el('div',{class:'setrow'})
  let selecting=false,chosen=new Set()
  const input=el('input',{type:'file',id:'nyefiler',multiple:true,accept:'image/*,video/*,'+[...imageTypes,...videos,...modelTypes,'blend','usdz','3mf','step','stp','zip'].map(e=>'.'+e).join(','),onchange:async()=>{
    const files=[...input.files];input.value=''
    if(!files.length)return
    const {made,problems}=await addFiles(ws,files,lab,(i,n)=>{say.textContent='Legger til '+i+' av '+n+' …'})
    say.textContent=[made.length+(made.length===1?' referanse er klar.':' referanser er klare.'),...problems].join(' ')
    draw();if(made.length)bulk(ws,made,lab,draw)
  }})
  const base=()=>ws.all('ref',r=>!lab||r.labs.includes(lab.id))
  function visible(){
    const set=view.set&&ws.get(view.set),q=view.q.trim().toLowerCase()
    return base().filter(r=>(view.only==='archived'?r.status==='Archived':r.status!=='Archived')&&(view.only!=='favorite'||r.favorite)&&(view.only!=='new'||r.status==='New')&&(!set||set.refs.includes(r.id))&&
      (!view.cats.length||(view.all?view.cats.every(c=>r.categories.includes(c)):view.cats.some(c=>r.categories.includes(c))))&&(!q||[r.title,...r.tags,r.take,r.likes].join(' ').toLowerCase().includes(q)))
      .sort((a,b)=>view.sort==='priority'?a.priority-b.priority||b.added.localeCompare(a.added):view.sort==='old'?a.added.localeCompare(b.added):b.added.localeCompare(a.added))
  }
  function drawSets(){
    if(!lab){sets.hidden=true;return}
    const mine=ws.all('set',s=>s.lab===lab.id),ideas=(lab.sets||[]).filter(n=>!mine.some(s=>s.name===n))
    fill(sets,el('button',{type:'button','aria-pressed':!view.set,onclick:()=>{view.set='';draw()}},'Alle'),mine.map(s=>el('button',{type:'button','aria-pressed':view.set===s.id,onclick:()=>{view.set=s.id;draw()}},s.name+' ('+s.refs.filter(id=>ws.get(id)).length+')')),
      el('button',{type:'button',class:'plain',onclick:()=>newSet([...chosen],ideas)},'+ Samling'))
  }
  function newSet(refs,ideas=[]){
    sheet('Ny samling',close=>{
      const name=el('input',{maxlength:60}),make=async n=>{if(!n.trim())return;const s=await ws.save('set',{lab:lab?.id||'',name:n.trim(),refs});view.set=refs.length?view.set:s.id;close();stop();draw()}
      return el('form',{class:'stackform',onsubmit:e=>{e.preventDefault();make(name.value)}},field('Navn',name),ideas.length>0&&el('div',{class:'choices wrap'},el('p',{class:'fine'},'Forslag'),el('div',{class:'actions'},ideas.map(n=>el('button',{type:'button',onclick:()=>make(n)},n)))),el('button',{type:'submit',class:'gold'},'Lag samlingen'))
    })
  }
  const stop=()=>{selecting=false;chosen.clear()}
  function drawBar(){
    bar.hidden=!selecting
    if(!selecting)return
    const refs=[...chosen].map(id=>ws.get(id)).filter(Boolean),n=refs.length
    fill(bar,el('div',{class:'selecttop'},el('strong',{'aria-live':'polite'},n?n+' valgt':'Trykk på bildene du vil bruke'),el('button',{type:'button',onclick:()=>{stop();draw()}},'Ferdig')),el('div',{class:'actions'},
      el('button',{type:'button',disabled:!n,class:'gold',onclick:()=>bulk(ws,refs,lab,()=>{stop();draw()})},'Merk'),
      el('button',{type:'button',disabled:!n,onclick:()=>{const go=id=>{picked.set(id,refs.map(r=>r.id));location.hash='lab/'+id+'/documentation/brief'};lab?go(lab.id):sheet('Hvilket laboratorium?',close=>el('div',{class:'stackform'},labs.map(l=>el('button',{type:'button',onclick:()=>{close();go(l.id)}},l.name))))}},'Lag oppdrag'),
      el('button',{type:'button',disabled:n<2||n>4,onclick:()=>compare(ws,refs)},'Sammenlign'),
      lab&&el('button',{type:'button',disabled:!n,onclick:()=>addToSet(refs)},'I samling'),
      el('button',{type:'button',disabled:!n,onclick:async()=>{for(const r of refs)await ws.edit(r.id,{status:r.status==='Archived'?'Reviewed':'Archived'});stop();draw()}},view.only==='archived'?'Hent tilbake':'Arkiver'),
      el('button',{type:'button',onclick:()=>{for(const r of visible())chosen.add(r.id);draw()}},'Velg alle')))
  }
  function addToSet(refs){
    const mine=ws.all('set',s=>s.lab===lab.id)
    if(!mine.length){newSet(refs.map(r=>r.id),lab.sets||[]);return}
    sheet('Legg i samling',close=>el('div',{class:'stackform'},mine.map(s=>el('button',{type:'button',onclick:async()=>{await ws.edit(s.id,{refs:[...new Set([...(ws.get(s.id)||s).refs,...refs.map(r=>r.id)])]});close();stop();draw()}},s.name)),el('button',{type:'button',class:'plain',onclick:()=>{close();newSet(refs.map(r=>r.id),lab.sets||[])}},'+ Ny samling')))
  }
  function draw(){
    const all=base(),list=visible()
    drawSets();drawBar()
    fill(grid,list.length?list.map(r=>{
      const on=chosen.has(r.id),kind=kindOf(r.file.ext)
      const b=el('button',{type:'button',class:'tile','aria-pressed':selecting?on:null,onclick:()=>{if(selecting){on?chosen.delete(r.id):chosen.add(r.id);draw()}else location.hash='ref/'+r.id+(lab?'?lab='+lab.id:'')}},
        r.thumb?el('img',{src:r.thumb,alt:'',loading:'lazy'}):el('span',{class:'blank'},r.file.ext.toUpperCase()),
        el('span',{class:'marks'},r.favorite&&glyph('star','on'),r.priority===1&&el('i',{},'Høy'),kind!=='image'&&el('i',{},kindNames[kind])),
        el('strong',{},r.title),el('small',{},r.categories.length?r.categories.join(' + '):'Uten kategori'))
      return b
    }):el('p',{class:'empty'},all.length?'Ingen referanser passer filteret.':'Tavla er tom. Legg til skjermbilder, skisser, videoer eller 3D-filer du liker.'))
    tools.hidden=!all.length;drawWords()
    const on=view.cats.length||view.q.trim()||view.only!=='active'||view.set
    fill(filtered,...(on?['Filter på: '+list.length+' av '+all.length+' vises. ',el('button',{type:'button',onclick:()=>{Object.assign(view,{cats:[],q:'',only:'active',set:''});delete words.dataset.key;drawFilters();draw()}},'Fjern filteret')]:[]));filtered.hidden=!on
  }
  // Only words that are in use can narrow the board, so only those are offered.
  const words=el('div'),drawWords=()=>{
    const used=allCategories(ws).filter(([c])=>view.cats.includes(c)||base().some(r=>r.categories.includes(c))),key=used.map(u=>u[0]).join()
    if(words.dataset.key===key)return
    words.dataset.key=key;fill(words,used.length?multi('Kategorier',used,view.cats,x=>{view.cats=x;draw()}):el('p',{class:'fine'},'Merk referansene med kategorier for å filtrere på dem.'))
  }
  const drawFilters=()=>fill(filters,words,
    choices('Treff',[['any','Minst én kategori'],['all','Alle valgte']],view.all?'all':'any',x=>{view.all=x==='all';draw()}),
    choices('Vis',[['active','Alle'],['favorite','Favoritter'],['new','Nye'],['archived','Arkiv']],view.only,x=>{view.only=x;draw()}),
    choices('Rekkefølge',[['priority','Prioritet'],['new','Nyeste'],['old','Eldste']],view.sort,x=>{view.sort=x;draw()}),
    field('Søk',el('input',{type:'search',value:view.q,oninput:e=>{view.q=e.target.value;draw()}})))
  const filtered=el('p',{class:'filtered'})
  drawFilters()
  const tools=el('div',{class:'stackform'},sets,el('div',{class:'actions'},el('button',{type:'button',onclick:()=>{selecting=!selecting;if(!selecting)stop();draw()}},'Velg flere'),el('details',{class:'inline'},el('summary',{},'Filtrer og sorter'),filters)),filtered,!lab&&el('p',{class:'fine'},'Samlinger lages inne i et laboratorium.'))
  draw()
  return [el('div',{class:'add'},el('label',{for:'nyefiler'},'Legg til inspirasjon'),input,el('p',{class:'fine'},'Bilder, videoer og 3D-filer, opptil 40 MB hver. Du kan velge mange samtidig.')),say,tools,grid,bar,el('section',{},el('h2',{},'Lagring og deling'),sharing(ws))]
}
function compare(ws,refs){
  const urls=[]
  const d=sheet('Sammenlign',()=>el('div',{class:'compare n'+refs.length},refs.map(r=>{
    const slot=el('div',{class:'slot'},r.thumb&&el('img',{src:r.thumb,alt:r.title}))
    fetchFile(ws,r).then(async b=>{const u=await address(b,r.file.ext);urls.push(u);const k=kindOf(r.file.ext);if(k==='image')fill(slot,el('img',{src:u,alt:r.title}));if(k==='video')fill(slot,el('video',{src:u,controls:true,playsinline:true}))}).catch(()=>{})
    return el('figure',{},slot,el('figcaption',{},el('strong',{},r.title),el('span',{},r.categories.join(' + ')||'Uten kategori'),r.likes&&el('span',{},'Liker: '+r.likes),r.dislikes&&el('span',{},'Liker ikke: '+r.dislikes)))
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
  studio().then(ws=>fill(box,detail(ws,id,from)))
  return [back,box]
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
  addEventListener('hashchange',flush,{once:true});addEventListener('pagehide',flush,{once:true})
  const long=(label,key,hint)=>{const t=el('textarea',{rows:2,maxlength:2000,placeholder:hint||'',oninput:()=>soon({[key]:t.value})});t.value=r[key]||'';return field(label,t)}
  function drawPins(){
    frame?.querySelectorAll('.pin').forEach(p=>p.remove())
    r.pins.forEach((p,i)=>frame?.append(el('span',{class:'pin',style:'left:'+p.x*100+'%;top:'+p.y*100+'%'},String(i+1))))
    if(kind!=='image')return
    const add=el('button',{type:'button','aria-pressed':placing,onclick:()=>{if(r.pins.length>=40){say.textContent='Et bilde kan ha 40 punkter. Fjern et for å legge til flere.';return}placing=!placing;frame?.classList.toggle('placing',placing);drawPins();if(placing)stage.scrollIntoView({block:'nearest'})}},placing?'Trykk på bildet':'Kommenter et sted i bildet')
    fill(pins,r.pins.map((p,i)=>{const t=el('input',{value:p.text,maxlength:500,'aria-label':'Punkt '+(i+1),oninput:()=>{const list=r.pins.map((q,j)=>j===i?{...q,text:t.value}:q);r={...r,pins:list};soon({pins:list})}});return el('div',{class:'pinrow'},el('b',{},String(i+1)),t,el('button',{type:'button','aria-label':'Fjern punkt '+(i+1),onclick:async()=>{await put({pins:r.pins.filter((_,j)=>j!==i)});drawPins()}},'×'))}),add)
  }
  fetchFile(ws,r).then(async blob=>{
    const url=await address(blob,r.file.ext)
    addEventListener('hashchange',()=>URL.revokeObjectURL(url),{once:true})
    if(kind==='image'){
      const img=el('img',{src:url,alt:r.title});frame=el('div',{class:'pinframe'},img)
      frame.addEventListener('click',async e=>{
        const b=img.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height
        if(!placing){sheet(r.title,()=>el('div',{class:'zoom'},el('img',{src:url,alt:r.title}))).classList.add('full');return}
        placing=false;frame.classList.remove('placing')
        if(x>=0&&x<=1&&y>=0&&y<=1)await put({pins:[...r.pins,{x,y,text:''}]})
        drawPins();pins.querySelector('.pinrow:last-of-type input')?.focus()
      })
      img.onerror=()=>fill(stage,el('p',{class:'viewnote'},'Nettleseren kan ikke vise dette bildet, men filen er lagret.'))
      fill(stage,frame);drawPins()
    }else if(kind==='video')fill(stage,el('video',{src:url,controls:true,playsinline:true}))
    else if(kind==='model'){
      const e=await loadEngine(),object=await e.readModel(blob,r.file.name||'x.'+r.file.ext)
      if(!stage.isConnected)return
      await view3d(stage,v=>{if(v.show({type:'file',object},r.title+'. Dra for å snu modellen.')&&!r.thumb){const t=v.snapshot();if(t)put({thumb:t})}})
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
    choices('Status',['New','Reviewed','Used','Archived'].map(s=>[s,s]),r.status,x=>put({status:x})),
    multi('Brukes i',labOptions,r.labs,x=>put({labs:x})),field('Hører til versjon',link),field('Navn',name),field('Kilde',src),el('div',{class:'actions'},gone)]
}
