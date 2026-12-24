import {state,el,tag,head,block,choices,source,number,date} from './ui.mjs'
import {classify,check,drafts,shared,modelTypes,imageTypes} from './store.mjs'
import {view3d,loadEngine} from './assets.mjs'

const place='dragon-isles-reference-shelf'
const kindNames={image:'Stilreferanse',model:'3D-modell',source:'Arbeidsfil'}
const abouts=['Drager','Bygg','Effekter','Animasjoner','Annet']
const megabytes=n=>n<1048576?Math.max(1,Math.round(n/1024)).toLocaleString('nb-NO')+' KB':(n/1048576).toLocaleString('nb-NO',{maximumFractionDigits:1})+' MB'
let session=null
function connection(){
  if(session)return session
  try{const c=JSON.parse(sessionStorage.getItem(place)||localStorage.getItem(place));if(c?.repo&&c?.key)session=c}catch{}
  return session
}
function remember(c,keep){
  session=c
  try{sessionStorage.removeItem(place);localStorage.removeItem(place);if(c)(keep?localStorage:sessionStorage).setItem(place,JSON.stringify(c))}catch{}
}
export function references(){
  const host=el('div',{class:'screen',hidden:true}),detail=el('div',{class:'about'}),message=el('p',{class:'count',role:'status'})
  // Each answer appears beside the button that caused it.
  const line=()=>el('p',{class:'count said',role:'status'}),itemLine=line(),linkLine=line()
  const grid=el('div',{class:'shelf'}),link=el('div')
  let mine=[],theirs=[],open=null,address=null,memory=false,turn=0
  const say=(t,where=message)=>{for(const m of [message,itemLine,linkLine])m.textContent=m===where?t:''}
  const input=el('input',{type:'file',id:'filer',multiple:true,accept:[...imageTypes,...modelTypes,'blend','usdz','3mf','step','stp','zip'].map(e=>'.'+e).join(',')+',image/*',onchange:()=>{add([...input.files]);input.value=''}})
  async function add(files){
    let last,problem=''
    for(const f of files){
      const bad=check(f)
      if(bad){problem=f.name+': '+bad;continue}
      const item={id:crypto.randomUUID(),name:f.name.replace(/\.[^.]+$/,''),file:f.name,kind:classify(f.name),about:'Drager',note:'',added:new Date().toISOString(),blob:f}
      try{await drafts.save(item)}catch{memory=true}
      mine.unshift(item);last=item
    }
    draw()
    if(last)show(last)
    say(problem||(last?'Lagt til. Skriv gjerne hva vi skal ta med oss fra den.':''))
  }
  function release(){if(address){URL.revokeObjectURL(address);address=null}}
  async function show(item){
    open=item;const t=++turn;release();draw()
    host.hidden=false;host.replaceChildren(el('p',{class:'viewnote'},'Åpner filen …'))
    form(item)
    host.scrollIntoView({block:'start'})
    try{
      const blob=item.blob??=await shared(connection().repo,connection().key).file(item)
      if(t!==turn)return
      if(item.kind==='model'){
        await loadEngine()
        const object=await (await import('./build/viewer.mjs')).readModel(blob,item.file)
        if(t!==turn)return
        await view3d(host,v=>{if(v.show({type:'file',object},item.name+'. Dra for å snu modellen.'))keepThumb(item,v.snapshot())})
      }else if(item.kind==='image'){
        address=URL.createObjectURL(blob)
        const img=el('img',{src:address,alt:item.name});img.onerror=()=>host.replaceChildren(el('p',{class:'viewnote'},'Nettleseren kan ikke vise dette bildet, men filen er lagret.'))
        img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=160;const k=Math.max(160/img.naturalWidth,160/img.naturalHeight),w=img.naturalWidth*k,h=img.naturalHeight*k;c.getContext('2d').drawImage(img,(160-w)/2,(160-h)/2,w,h);keepThumb(item,c.toDataURL('image/webp',.8))}
        host.replaceChildren(el('div',{class:'view picture'},img))
      }else host.replaceChildren(el('p',{class:'viewnote'},'Arbeidsfiler kan ikke vises her. Legg gjerne ved en GLB av samme modell.'))
    }catch(e){
      console.warn(e)
      if(t===turn)host.replaceChildren(el('p',{class:'viewnote'},item.shared&&!item.blob?e.message:'Filen kunne ikke åpnes. Prøv å eksportere den som GLB med teksturene inkludert.'))
    }
  }
  function keepThumb(item,data){
    if(item.thumb||!data)return
    item.thumb=data;if(!item.shared)drafts.save(item).catch(()=>{});draw()
  }
  function form(item){
    if(item.shared){
      detail.replaceChildren(el('h2',{},item.name),itemLine,el('p',{},tag('actual','Delt med Claude og ChatGPT')),el('p',{},kindNames[item.kind]+' for '+(item.about||'Annet').toLowerCase()+', '+megabytes(item.bytes||0)),item.note&&el('p',{},item.note));return
    }
    let timer
    const save=async()=>{clearTimeout(timer);try{await drafts.save(item);say('Lagret på enheten.',itemLine)}catch{memory=true}draw()}
    const soon=()=>{clearTimeout(timer);timer=setTimeout(save,400)}
    const send=el('button',{type:'button',class:'gold',onclick:async()=>{
      const c=connection()
      if(!c){link.querySelector('details').open=true;say('Koble til den delte mappen først. Filen ligger trygt på enheten imens.',linkLine);link.scrollIntoView();return}
      send.disabled=true;send.textContent='Deler …'
      try{
        const done=await shared(c.repo,c.key).upload(item)
        done.blob=item.blob;done.id=item.id
        await drafts.remove(item.id).catch(()=>{})
        mine=mine.filter(x=>x!==item);theirs.unshift(done);open=done;draw();form(done);say(item.name+' er delt.',itemLine)
      }catch(e){send.disabled=false;send.textContent='Del med Claude og ChatGPT';say(e.message,itemLine)}
    }},'Del med Claude og ChatGPT')
    let sure=false
    const remove=el('button',{type:'button',onclick:async()=>{
      if(!sure){sure=true;remove.textContent='Trykk igjen for å fjerne';return}
      await drafts.remove(item.id).catch(()=>{});mine=mine.filter(x=>x!==item);open=null;turn++;release();host.hidden=true;detail.replaceChildren();draw();say(item.name+' er fjernet fra telefonen.')
    }},'Fjern')
    detail.replaceChildren(
      el('p',{},tag('unverified','Bare på denne enheten'),' '+kindNames[item.kind]+', '+megabytes(item.blob.size)),
      el('label',{for:'refnavn'},'Navn'),el('input',{id:'refnavn',value:item.name,maxlength:80,oninput:e=>{if(e.target.value.trim()){item.name=e.target.value.trim();soon()}}}),
      choices('Gjelder',abouts.map(a=>[a,a]),item.about,v=>{item.about=v;save()},'wrap'),
      el('label',{for:'refnotat'},'Hva skal vi ta med oss?'),el('textarea',{id:'refnotat',rows:3,maxlength:2000,placeholder:'For eksempel vingeformen, fargene eller materialet',oninput:e=>{item.note=e.target.value;soon()}},item.note),
      itemLine,el('div',{class:'actions'},send,remove))
  }
  function draw(){
    const list=[...mine,...theirs]
    grid.replaceChildren(...(list.length?list.map(i=>el('button',{type:'button','aria-pressed':i===open,onclick:()=>show(i)},i.thumb?el('img',{src:i.thumb,alt:''}):el('span',{class:'blank'},i.file.split('.').pop().toUpperCase()),el('strong',{},i.name),el('span',{},kindNames[i.kind]),i.shared?tag('actual','Delt'):tag('unverified','Bare her'))):[el('p',{},'Ingen filer ennå. Bilder, skisser og modeller du legger til, vises her.')]))
    if(memory)say('Nettleseren lar oss ikke lagre på enheten. Del filen før du lukker siden.')
  }
  function connect(){
    const c=connection()
    if(c){
      link.replaceChildren(el('div',{class:'notice'},linkLine,el('p',{},'Koblet til ',el('code',{},c.repo),'.'),el('div',{class:'actions'},el('button',{type:'button',onclick:fetchShared},'Oppdater listen'),el('button',{type:'button',onclick:()=>{remember(null);theirs=[];if(open?.shared){open=null;turn++;host.hidden=true;detail.replaceChildren()}connect();draw();say('Koblingen er fjernet fra denne enheten.',linkLine)}},'Koble fra'))));return
    }
    const repo=el('input',{id:'repo',value:state.data.references.repo,autocapitalize:'none',autocomplete:'off',spellcheck:'false'}),key=el('input',{id:'nokkel',type:'password',autocomplete:'off'}),keep=el('input',{type:'checkbox',id:'husk'})
    const go=el('button',{type:'submit',class:'gold'},'Koble til')
    link.replaceChildren(el('details',{},el('summary',{},'Koble til den delte mappen'),
      el('p',{},'Mappen er et privat område på GitHub. Når den er satt opp og Claude og ChatGPT har fått tilgang der, kan begge hente filene dine. Be gjerne Claude om å gå gjennom oppsettet med deg.'),
      el('ol',{},el('li',{},'Åpne github.com/new. Bruk navnet under, og velg «Private».'),el('li',{},'Lag en nøkkel på github.com/settings/personal-access-tokens/new. Velg bare denne mappen, og sett «Contents» til «Read and write».'),el('li',{},'Lim inn nøkkelen her. Ikke send den i en chat.')),
      el('form',{class:'connect',onsubmit:async e=>{
        e.preventDefault();go.disabled=true
        try{
          const next={repo:repo.value.trim(),key:key.value.trim()}
          if(!next.key)throw Error('Lim inn nøkkelen først.')
          await shared(next.repo,next.key).inspect();remember(next,keep.checked);connect();await fetchShared()
        }catch(err){say(err.message,linkLine);go.disabled=false}
      }},el('label',{for:'repo'},'Navn på mappen'),repo,el('label',{for:'nokkel'},'Nøkkel'),key,el('label',{class:'tick'},keep,'Husk på denne enheten'),linkLine,go,el('p',{class:'fine'},'Nøkkelen lagres bare i nettleseren og sendes bare til GitHub.'))))
  }
  async function fetchShared(){
    const c=connection()
    if(!c)return
    say('Henter delte filer …',linkLine)
    try{theirs=await shared(c.repo,c.key).list();draw();say(theirs.length?theirs.length+(theirs.length===1?' delt fil':' delte filer'):'Den delte mappen er tom.',linkLine)}catch(e){say(e.message,linkLine)}
  }
  connect();draw()
  drafts.all().then(list=>{mine=list.sort((a,b)=>b.added.localeCompare(a.added));draw()}).catch(()=>{memory=true;draw()}).then(fetchShared)
  return [head('Referanser','Dine egne stilbilder og 3D-filer, samlet for videre bygging.'),
    el('div',{class:'add'},el('label',{class:'gold',for:'filer'},'Legg til filer'),input,el('p',{class:'fine'},'Bilder, GLB, STL, OBJ, PLY, FBX og Blender-filer, opptil 40 MB. GLB viser farger og teksturer best.')),
    message,host,detail,block('Hylla',grid),link]
}
