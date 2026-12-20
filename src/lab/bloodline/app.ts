import {bodyPlans,bodyPlanFor} from './anatomy'
import {fieldNote} from './movements'
import {book,ids,rarities,affinity,getLook} from './spec'
import {newNest,guide,predict,recipe,hatch,restore} from '../../../docs/lab/bloodline/nest.mjs'
import {turntable} from './turntable'

const $=(id:string)=>document.getElementById(id)!
const modal=(id:string)=>$(id) as HTMLDialogElement
const icon=(name:string)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ico-'+name+'"/></svg>'
const art=(id:string)=>'<img draggable="false" class="art" src="'+id+'.webp" alt="">'
const head=(id:string)=>'<span class="face" style="background-position:'+100*ids.indexOf(id)/(ids.length-1)+'% center"></span>'
const num=(id:string)=>String(book[id].no).padStart(2,'0')
const text=(id:string,value:string)=>{$(id).textContent=value}
const markup=(id:string,value:string)=>{$(id).innerHTML=value}
const key='windfarers-bloodline-v2'
let data=newNest(),memoryOnly=false
try{data=restore(localStorage.getItem(key))}catch{memoryOnly=true}
const owned=(id:string)=>data.roster.some(d=>d.species===id)
const byId=(n:number)=>data.roster[n-1]
const names=(id:string)=>book[id].parents.map((p:string)=>book[p].name).join(' + ')
const link=(id:string)=>'<button class="pill" data-spec="'+id+'">'+head(id)+book[id].name+'</button>'
const badge=(id:string)=>'<span class="badge t'+book[id].tier+'">'+icon('star')+book[id].rarity+'</span>'
const known=()=>new Set(data.roster.map(d=>d.species)).size
const state=document.body.dataset
document.body.style.setProperty('--strip',ids.length*100+'%')
const display=turntable()
const requested=new URLSearchParams(location.search).get('species')
let current=requested&&ids.includes(requested)?requested:'nightveil'
let pair=[1,3],goal:string|undefined,selectedParent=0,child=0,timer=0
function announce(s:string){
 text('status',s);$('status').hidden=false
 clearTimeout(timer);timer=window.setTimeout(()=>{$('status').hidden=true},4200)
}
function open(id:string){
 const d=modal(id);d.showModal();d.scrollTop=0
}
for(const el of document.querySelectorAll<HTMLButtonElement>('[data-close]')){
 el.innerHTML=icon('x')
 el.onclick=()=>el.closest('dialog')!.close()
}
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{
 const b=d.getBoundingClientRect()
 if(e.target===d&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))d.close()
})
function switchPage(name:string){
 for(const tab of ['gallery','nest']){
   $(tab+'View').hidden=tab!==name
   $(tab).setAttribute('aria-pressed',String(tab===name))
 }
 state.view=name;state.count=String(data.roster.length)
 display.setActive(name==='gallery')
}
function scroll(id:string){
 const rail=$('rail'),el=rail.querySelector<HTMLElement>('[data-pick="'+id+'"]')!
 rail.scrollLeft=el.offsetLeft-(rail.clientWidth-el.clientWidth)/2
}
function match(id:string){
 const a=data.roster.find(d=>d.species===id)
 if(!a)return null
 const valid=data.roster.filter(b=>a.id!==b.id&&recipe(id,b.species))
 const b=valid.find(b=>!owned(recipe(id,b.species)))||valid[0]
 if(b)return {pair:[a.id,b.id],again:false}
 // A fully discovered leaf can always be bred again from its actual parents.
 return a.parents.length?{pair:[...a.parents],again:true}:null
}
function updateTarget(){
 const option=match(current)
 markup('target',icon(option?'egg':'compass')+(option?(option.again?'Hatch again':'Breed'):'Find parents'))
}
const ageLabels=['Baby','Young','Adult']
const familyName=(id:string)=>bodyPlans[bodyPlanFor(id)].name
function showAge(age:number){
 const id=current,d=book[id]
 if(!d.parents.length)age=2
 state.grow=d.parents.length?'yes':'no'
 state.age=ageLabels[age]
 state.family=bodyPlanFor(id)
 $('ages').hidden=!d.parents.length
 for(const el of $('ages').querySelectorAll('button'))el.setAttribute('aria-pressed',String(Number(el.dataset.agePick)===age))
 $('stage').setAttribute('aria-label',d.name+' · '+state.age+' '+familyName(id)+'. Drag to rotate, pinch or scroll to zoom. Arrow keys rotate. Home resets.')
 display.select(id,age)
 const query=new URLSearchParams({species:id})
 if(age!==2)query.set('age',ageLabels[age].toLowerCase())
 try{history.replaceState(null,'','?'+query)}catch{}
}
for(const el of $('ages').querySelectorAll('button'))el.onclick=()=>showAge(Number(el.dataset.agePick))
function select(id:string,age=2){
 const d=book[id]
 current=id
 for(const element of document.querySelectorAll('dialog[open]'))(element as HTMLDialogElement).close()
 switchPage('gallery')
 Object.assign(state,{species:id,tier:String(d.tier)})
 document.title=d.name+' · Dragon Book · Dragon Isles'
 const look=getLook(id)
 document.body.style.setProperty('--tone',look.main)
 text('name',d.name)
 markup('tier','Nº '+num(id)+' <i></i> '+d.rarity+' <i></i> '+familyName(id))
 text('affinity',affinity(id));text('role',d.role)
 markup('power',icon('bolt')+d.power)
 text('pageCount',d.no+' / '+ids.length)
 markup('summary','<div class="mini"><b>'+d.trait+'</b><span>'+d.skill+'</span></div><h3>'+d.passive+'</h3><p>'+d.effect+'</p><h3>'+(d.parents.length?'Breeding clue':'Starter dragon')+'</h3><p>'+d.hint+'</p>')
 updateTarget()
 $('spar').setAttribute('href','../spar/?species='+id)
 for(const item of $('rail').querySelectorAll<HTMLButtonElement>('button'))item.setAttribute('aria-pressed',String(item.dataset.pick===id))
 showAge(age);scroll(id)
}
markup('rail',ids.map((id:string)=>'<button data-pick="'+id+'" aria-label="'+book[id].name+'" title="'+book[id].name+'" class="t'+book[id].tier+'">'+head(id)+'</button>').join(''))
$('rail').addEventListener('click',e=>{
 const id=(e.target as HTMLElement).closest<HTMLElement>('[data-pick]')?.dataset.pick
 if(id)select(id)
})
$('rail').onwheel=e=>{
 if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();$('rail').scrollLeft+=e.deltaY}
}
$('prev').onclick=()=>select(ids[(ids.indexOf(current)+ids.length-1)%ids.length])
$('next').onclick=()=>select(ids[(ids.indexOf(current)+1)%ids.length])
$('gallery').onclick=()=>select(current)
$('nest').onclick=()=>showNest()
addEventListener('resize',()=>{if(state.view==='gallery')scroll(current)})
const search=$('search') as HTMLInputElement,rarity=$('rarity') as HTMLSelectElement
rarity.innerHTML='<option value="">All rarities</option>'+rarities.map((r:string,i:number)=>'<option value="'+i+'">'+r+'</option>').join('')
function entries(){
 const q=search.value.trim().toLowerCase()
 const visible=ids.filter((id:string)=>{
   const d=book[id]
   return (!rarity.value||d.tier===Number(rarity.value))&&[d.name,d.role,affinity(id),familyName(id),d.skill,d.trait,d.passive].join(' ').toLowerCase().includes(q)
 })
 markup('entries',visible.map((id:string)=>{
   const d=book[id]
   return '<button class="entry t'+d.tier+'" data-entry="'+id+'"><span class="no">'+num(id)+'</span>'+
     (owned(id)?'<span class="check" title="In your nest">✓</span>':'')+art(id)+'<b>'+d.name+'</b>'+badge(id)+'<small>'+affinity(id)+'</small></button>'
 }).join('')||'<p>No species match. Try another name or element.</p>')
 $('entries').scrollTop=0
 text('bookTitle','Dragon book · '+known()+'/'+ids.length)
}
search.oninput=rarity.onchange=entries
$('openBook').onclick=()=>{search.value=rarity.value='';entries();open('bookDialog')}
$('entries').onclick=e=>{
 const id=(e.target as HTMLElement).closest<HTMLElement>('[data-entry]')?.dataset.entry
 if(id)select(id)
}
function goalPath(id:string,order:string[]=[]){
 if(owned(id)||order.includes(id))return order
 for(const p of book[id].parents)goalPath(p,order)
 order.push(id);return order
}
function profile(id:string){
 const d=book[id],parents=d.parents
 text('bioName',d.name)
 const path=goalPath(id)
 const option=match(id)
 const children=ids.filter((key:string)=>book[key].parents.includes(id))
 const stats=[[d.power,'Power'],[d.hp,'HP'],[d.attack,'Attack']]
 markup('bio','<div class="biohero">'+head(id)+'<div>'+badge(id)+'<p>'+affinity(id)+' · '+d.role+'</p></div></div>'+
   '<div class="stats">'+stats.map(([v,k])=>'<div><strong>'+v+'</strong>'+k+'</div>').join('')+'</div>'+
   '<div class="fact"><span>Trait</span><b>'+d.trait+' · +'+d.traitBonus+' '+d.traitStat+'</b></div><div class="fact"><span>Skill</span><b>'+d.skill+'</b></div>'+
   '<h3>'+familyName(id)+' · Field note</h3><p>'+fieldNote(id)+'</p><h3>Passive · '+d.passive+'</h3><p>'+d.effect+'</p>'+
   '<h3>'+(parents.length?'Breeding clue':'Starter dragon')+'</h3><p>'+d.hint+'</p>'+
   (parents.length?'<div class="ancestors">'+parents.map(link).join('+')+'</div>':'')+
   (path.length>1?'<h3>Hatch order</h3><p class="path">'+path.map(k=>book[k].name).join(' → ')+'</p>':'')+
   '<button class="gold" data-track>'+icon('egg')+(option?(option.again?'Hatch another '+d.name:'Breed with '+d.name):'Plan '+path.length+' '+(path.length===1?'hatch':'hatches'))+'</button>'+
   (children.length?'<h3>Possible offspring</h3><div class="ancestors">'+children.map(link).join('')+'</div>':'<p class="note">This species ends its breeding line.</p>')+
   '<p class="note">Stats include the trait bonus. Sparring and 3D downloads use the adult form. Sparring previews the model using Embertail’s moves and stats. Book stats are for comparison.</p>')
 open('detail')
}
$('profile').onclick=()=>profile(current)
$('bio').onclick=e=>{
 const who=(e.target as HTMLElement).closest<HTMLElement>('button')
 if(who?.dataset.spec)select(who.dataset.spec)
 else if(who?.hasAttribute('data-track'))track()
}
function track(){
 modal('detail').close()
 const option=match(current)
 goal=option?undefined:current
 pair=option?.pair??guide(data,goal)?.parents??pair
 showNest()
}
$('target').onclick=track
function showNest(){
 switchPage('nest')
 text('discovered',known()+' / '+ids.length+' species discovered')
 const result=predict(data,pair[0],pair[1])
 const next=guide(data,goal)
 const count=goal?goalPath(goal).length:0
 markup('goal',goal?'<span>Seeking '+book[goal].name+' · '+count+' left</span><button id="clearGoal" aria-label="Stop tracking">'+icon('x')+'</button>':'')
 if(goal)$('clearGoal').onclick=()=>{goal=undefined;showNest()}
 for(const [i,name] of ['parentA','parentB'].entries()){
   const parent=byId(pair[i]),d=book[parent.species]
   markup(name,art(d.id)+'<b>'+d.name+'</b><span>№ '+parent.id+' · Change</span>')
 }
 markup('outcome',result?'<div><div class="eyebrow">'+(result.fresh?'New discovery':'Known species')+'</div><h2>'+book[result.species].name+'</h2></div><div>'+badge(result.species)+'<small>'+affinity(result.species)+'</small></div>':'<h2>No recipe</h2>')
 text('hint',result?result.reason:'Change a parent or use the guide to find a pair from the book.')
 ;($('hatch') as HTMLButtonElement).disabled=!result
 $('guide').hidden=!next
 text('history','My dragons · '+data.roster.length)
}
$('guide').onclick=()=>{
 const next=guide(data,goal)
 if(next){pair=next.parents;showNest();announce('Parents selected for '+book[next.species].name)}
}
function choose(index:number){
 selectedParent=index
 const history=index<0
 text('chooseTitle',history?'My dragons':'Choose a parent')
 const other=pair[1-index]
 const rank=(n:number)=>{
   const r=predict(data,n,other)
   return r?(r.fresh?0:1):2
 }
 const roster=[...data.roster]
 if(history)roster.reverse()
 else roster.sort((a,b)=>rank(a.id)-rank(b.id))
 markup('roster',roster.map(d=>{
    const species=book[d.species],result=history?null:predict(data,d.id,other)
    const note=history?(d.parents.length?'Gen '+d.generation+' · Parents '+d.parents.map(n=>book[byId(n).species].name+' #'+n).join(' + '):'Founder'):
      result?'→ '+book[result.species].name+(result.fresh?' · New':''):other===d.id?'Already selected':'No recipe with this parent'
    return '<button data-dragon="'+d.id+'" '+(other===d.id?'disabled':'')+'>'+head(d.species)+'<span><b>'+species.name+' #'+d.id+'</b><small>'+note+'</small></span>'+icon('right')+'</button>'
 }).join(''))
 open('choose')
 $('roster').scrollTop=0
}
$('parentA').onclick=()=>choose(0);$('parentB').onclick=()=>choose(1);$('history').onclick=()=>choose(-1)
$('roster').onclick=e=>{
 const id=Number((e.target as HTMLElement).closest<HTMLElement>('[data-dragon]')?.dataset.dragon)
 if(!id)return
 modal('choose').close()
 if(selectedParent<0)select(byId(id).species)
 else{pair[selectedParent]=id;showNest()}
}
$('hatch').onclick=()=>{
 if(modal('result').open||state.view!=='nest')return
 const next=hatch(data,pair[0],pair[1])
 if(!next)return
 const baby=next.roster.at(-1),d=book[baby.species],fresh=!owned(d.id)
 child=baby.id;data=next
 try{localStorage.setItem(key,JSON.stringify(next))}catch{memoryOnly=true}
 if(goal===d.id)goal=undefined
 const suggested=guide(data,goal)
 if(suggested)pair=suggested.parents
 showNest()
 markup('baby','<div class="eyebrow">'+(fresh?'New species':'New hatchling')+' · Gen '+baby.generation+'</div>'+
   '<h2 id="bornName">'+d.name+'</h2><div class="hatchart">'+art(d.id)+'</div>'+badge(d.id)+
   '<p>'+affinity(d.id)+' · '+d.role+'</p><b>'+d.passive+'</b><p>'+d.effect+'</p>'+
   '<small>'+names(d.id)+'</small>'+(memoryOnly?'<p>Saved for this tab only.</p>':''))
 open('result')
}
$('keep').onclick=()=>modal('result').close()
$('inspect').onclick=()=>select(byId(child).species)
let url=''
$('export').onclick=async()=>{
 const d=book[current],dialog=modal('fileDialog'),anchor=$('save') as HTMLAnchorElement
 anchor.hidden=true;text('fileMessage','Preparing '+d.name+'…');open('fileDialog')
 try{
   const {download}=await import('./download')
   const blob=await download(d.id)
   if(!dialog.open)return
   if(url)URL.revokeObjectURL(url)
   url=URL.createObjectURL(blob)
   anchor.href=url;anchor.download=d.name+'.glb';anchor.hidden=false
   text('fileMessage',d.name+' · Adult · '+d.rarity+' · '+(blob.size/1e6).toFixed(1)+' MB. Includes Idle, Walk, Flight and Strike.')
 }catch{text('fileMessage','Could not prepare this file. Please reopen the book and try again.')}
}
addEventListener('storage',e=>{
 if(e.key!==key)return
 data=restore(e.newValue)
 if(!byId(pair[0])||!byId(pair[1]))pair=[1,3]
 if(goal&&owned(goal))goal=undefined
 state.count=String(data.roster.length)
 updateTarget()
 if(state.view==='nest')showNest()
})
const initialAge=new URLSearchParams(location.search).get('age')
select(current,initialAge==='baby'?0:initialAge==='young'?1:2)
if(memoryOnly)announce('The nest can only be saved in this tab.')
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})

