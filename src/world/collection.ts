import {families,clueAt,remaining,complete} from '../../docs/star-charts.mjs'
import {chartNames,chartBadge} from './constellations'
import {book,ids,rarities} from '../../docs/lab/bloodline/book.mjs'
import {available,discovered,countPages,lead,route,visitor} from '../../docs/field-guide.mjs'
import {trails} from '../../docs/trails.mjs'
import {notes} from '../../docs/starfall.mjs'
import {fieldNote} from '../lab/bloodline/movements'
import {glyph as g,name} from './art'
import {iconBtn,food,pretty,task} from './ui'
import {showSpecimen,hideSpecimen} from './specimen'

const no=id=>String(book[id].no).padStart(2,'0')
const stars=d=>'<span class="stars" aria-hidden="true">'+'✦'.repeat(d.tier+1)+'</span>'
export const art=(id:string)=>'<img class="specimen" src="../lab/bloodline/'+id+'.webp" alt="" draggable="false">'
const title=id=>'Page '+no(id)
const head=(caption,label,back=false)=>'<section class="panelhead">'+(back?iconBtn('allPages','back','All pages'):'')+
 '<div><small>'+caption+'</small><h2>'+label+'</h2></div>'+(back?'':iconBtn('skyMaps','night','Star charts'))+iconBtn('close','close','Close collection')+'</section>'
const hint=id=>visitor(id)?book[id].hint:notes[id][3]
const portrait=(id,known)=>'<span class="cameo '+(known?'':'unknown')+'">'+art(id)+'</span>'

export function createAlbum(dialog:HTMLDialogElement,api:any){
 let filter='all',tier='',query='',scroll=0,page='',goal='',expanded=false
 const get=(id:string)=>dialog.querySelector('#'+id) as HTMLElement
 const found=id=>discovered(api.log(),id)
 const ready=id=>available(api.log(),id)
 const state=id=>found(id)?name(id):title(id)
 const target=()=>api.log().seek||ids.find(id=>!found(id)&&visitor(id)&&ready(id))||ids.find(id=>!found(id))
 function show(content:string,detail=false){
   hideSpecimen()
   api.prepare()
   dialog.className=detail?'album spread':'album'
   dialog.setAttribute('aria-label','Dragon Collection')
   dialog.innerHTML=content
   if(!dialog.open)dialog.showModal()
   else get(detail?'allPages':'close').focus({preventScroll:true})
   dialog.scrollTop=0
 }
 function entry(id){
   const d=book[id],known=found(id),done=api.log().traces[id]||0
   const status=known?d.rarity:done?done+' / '+trails[id].length+' clues':!visitor(id)?'Resident':ready(id)?'Trail open':'Unseen'
   return '<button class="leaf grade'+d.tier+(known?'':' unknown')+'" data-page="'+id+'" aria-label="'+
     title(id)+' · '+(known?name(id):'Unknown')+' · '+d.rarity+' · '+status+'">'+
     '<span class="stamp">'+no(id)+stars(d)+'</span>'+art(id)+'<b>'+(known?name(id):d.elements[0])+'</b><small>'+status+'</small></button>'
 }
 function fill(){
   const q=query.toLowerCase().trim()
   const list=ids.filter(id=>{
     const d=book[id],seen=found(id)
     return (!q||[title(id),...d.elements,d.role,seen?name(id):''].join(' ').toLowerCase().includes(q))&&
       (!tier||d.tier===Number(tier))&&
       (filter==='all'||(filter==='found'?seen:filter==='ready'?!seen&&ready(id):!seen))
   })
   get('leaves').innerHTML=list.map(entry).join('')||'<div class="noLeaves">No matching pages.<button id="clearFilter">Clear filters</button></div>'
   get('countResults').textContent=list.length+' '+(list.length===1?'page':'pages')
 }
 function grid(reset=false){
   if(reset){scroll=0;filter='all';tier=query=''}
   const log=api.log(),n=countPages(log),next=target(),cover=log.cover||ids.find(found)||'ember'
   const prompt=next?(log.seek?'Resume '+title(next):!n?'Find your first dragon':ready(next)&&visitor(next)?'Follow a new trail':'Find another dragon'):'All '+ids.length+' dragons found'
   const caption=next?(!n?'Meet Embertail on the shore.':visitor(next)?'Clues lead to a wild visitor.':'Make a memory on the island.'):'Choose your journal cover.'
   page=''
   show(head('Starfall Cay · '+n+' / '+ids.length,'Dragon Collection')+
     '<div class="collectionBody"><div class="meter"><i style="width:'+n*100/ids.length+'%"></i></div>'+
     '<button id="suggestion" data-open="'+(next||cover)+'">'+art(cover)+'<span><b>'+prompt+'</b><em>'+caption+'</em></span>'+g('next')+'</button>'+
     '<div class="sieves"><select id="shelf" aria-label="Discovery status">'+
       [['all','All pages'],['ready','Available'],['found','Discovered'],['new','Missing']].map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')+
     '</select><select id="grades" aria-label="Rarity"><option value="">All rarities</option>'+rarities.map((r,i)=>'<option value="'+i+'">'+r+'</option>').join('')+
     '</select></div><div class="findBar"><input id="lookUp" type="search" placeholder="Name, role or element" aria-label="Search by known name, role or element" autocomplete="off"><small id="countResults" aria-live="polite"></small></div>'+
     '<div id="leaves"></div></div>')
   const a=get('shelf') as HTMLSelectElement,b=get('grades') as HTMLSelectElement,c=get('lookUp') as HTMLInputElement
   a.value=filter;b.value=tier;c.value=query
   a.onchange=()=>{filter=a.value;fill()}
   b.onchange=()=>{tier=b.value;fill()}
   c.oninput=()=>{query=c.value;fill()}
   fill()
   dialog.scrollTop=scroll
 }
 let chart=0
 function maps(){
   if(get('leaves'))scroll=dialog.scrollTop
   if(!api.log().charts)api.event('stargaze')
   const sky=api.log().charts
   show(head(families.filter((_,i)=>complete(sky,i)).length+' / 13 patterns','Star charts',true)+
     '<div class="maps"><p>Find each group, then match dragons to their field notes. A chart opens every week and stays open. Light it to decorate the night sky.</p><div class="chartList">'+
     families.map((group,i)=>{
       const wait=remaining(sky,i),lit=complete(sky,i)
       const status=lit?(sky.active===i?'In the sky':'Lit'):wait?'In '+wait+(wait===1?' day':' days'):group.every(found)?'Solve chart':group.filter(found).length+' / '+group.length+' found'
       return '<button data-map="'+i+'" class="'+(lit?'lit':wait?'future':'')+'">'+chartBadge(i)+'<b>'+chartNames[i]+'</b><small>'+status+'</small></button>'
     }).join('')+'</div></div>',true)
 }
 function puzzle(i:number,feedback=''){
   chart=i
   const sky=api.log().charts,group=families[i],wait=remaining(sky,i)
   const lit=complete(sky,i),need=group.find(k=>!found(k)),target=clueAt(sky,i)
   const playing=!wait&&!lit&&!need
   const question=lit?'Every star shines. Choose this pattern to see it on a clear night.':need?'Discover the missing dragons first. Tap a silhouette for its trail.':
     wait?'Your dragons are ready. Come back when this chart opens.':'Which dragon matches this field note?'
   const msg=lit?'Chart complete':wait?'Opens in '+wait+(wait===1?' day':' days'):need?'On the trail':'Star '+((sky.lights[i]||0)+1)+' / '+group.length
   show(head('Week '+(i+1)+' · '+msg,chartNames[i],true)+
    '<section class="folio puzzle"><div class="front"><div class="previewChart">'+chartBadge(i)+'</div>'+
    '<button class="wide" id="backMaps">All star charts</button></div><div class="facts"><p>'+question+'</p>'+
    (playing?'<p class="question">'+fieldNote(target)+'</p>':'')+
    '<div id="answer" role="status">'+feedback+'</div>'+
    (lit?'<button class="gold wide" id="wearStars">'+g('night')+(sky.active===i?'Take down pattern':'Show at night')+'</button>':'')+
    '<div class="matches">'+group.map(id=>'<button '+(playing?'data-answer':'data-linked')+'="'+id+'">'+portrait(id,found(id))+'<span>'+state(id)+'</span></button>').join('')+'</div></div></section>',true)
 }
 function direction(l){
   const log=api.log()
   if(!visitor(l.id)){
     const [snack,action,sky]=notes[l.id]
     return name(l.id)+' · '+(!log.book[l.id]?'Feed '+food[snack]+' · ':'')+pretty[sky]+' · '+(action==='fly'?'Fly':'Play')
   }
   return name(l.host)+' · '+pretty[l.sky]+' · '+(l.action==='fly'?'Fly':'Play')
 }
 function instruction(id){
   const log=api.log(),l=lead({...log,seek:id})
   if(!l)return ''
   const text=l.clue||task(l.id,log)
   const n=route(log,id).length-1
   return '<section class="clue"><small>'+(n?title(l.id)+' first · '+n+(n===1?' step':' steps')+' to '+title(id):
      visitor(l.id)?'Clue '+(l.step+1)+' of '+l.steps:'Island memory')+'</small><p>'+text+'</p>'+
     '<button id="tip" aria-expanded="'+expanded+'">'+(expanded?direction(l):'Show exact steps')+'</button></section>'
 }
 function action(id,reveal){
   const log=api.log(),n=countPages(log)
   const k=found(id)?log.seek:id
   goal=k||''
   let text=''
   if(k){
     const l=lead({...log,seek:k})
     text='<button id="follow" class="gold wide">'+g('compass')+(found(id)?'Continue to ':visitor(l.id)?'Follow ':'Visit ')+name(l.host)+'</button>'
   }else if(reveal&&n<ids.length){
     text='<button id="moreTrails" class="gold wide">'+g('journal')+'Choose next trail</button>'
   }
   if(!found(id)&&id===log.seek)text+='<button id="stopTrail" class="wide">Stop tracking</button>'
   if(found(id))text+='<button id="useCover" class="wide '+(!text?'gold':'')+'">'+g('journal')+(log.cover===id?'Remove journal cover':'Use as journal cover')+'</button>'
   if(book[id].parents.length){
     const raised=log.nursery?.roster.some(d=>d.species===id)
     text+='<button class="wide" data-breed="'+id+'">'+(raised?'Visit in nursery':'Plan this hatch')+'</button>'
   }
   return text
 }
 function detail(id:string,reveal=false){
   if(!ids.includes(id))return
   if(get('leaves'))scroll=dialog.scrollTop
   const log=api.log(),d=book[id],seen=found(id),n=countPages(log)
   expanded=false;page=id
   const status=reveal?(n===ids.length?'Collection complete!':'New discovery · '+n+' / '+ids.length):'Nº '+no(id)+' · '+d.rarity
   const links=visitor(id)?'<div class="related"><small>Linked pages</small>'+d.parents.map(k=>'<button data-linked="'+k+'">'+portrait(k,found(k))+state(k)+'</button>').join('')+'</div>':''
   const exhibit='<div class="exhibit grade'+d.tier+(seen?'':' unknown')+(reveal?' reveal':'')+'">'+
     '<div class="specArt" id="specArt">'+art(id)+'</div><div class="ribbon">'+stars(d)+' '+d.rarity+'</div></div>'
   const facts='<div class="affinities">'+d.elements.join(' · ')+' <i></i> '+d.role+'</div>'
   const details=seen?'<div class="dataSheet"><p>'+fieldNote(id)+'</p><div><small>Skill</small><b>'+d.skill+'</b></div><div><small>Trait</small><b>'+d.trait+' · +'+d.traitBonus+' '+d.traitStat+'</b></div>'+
     '<h3>'+d.passive+'</h3><p>'+d.effect+'</p><p class="aside">Collection profile · Your battle team stays the same.</p></div>':''
   const next=found(id)?log.seek:id
   const heading=!seen&&visitor(id)?'Unknown dragon':name(id)
   show(head(status,heading,true)+'<div class="folio" '+(reveal?'data-revealed="'+id+'"':'')+'><div class="front">'+exhibit+facts+
     (seen?'<div id="motionRow" hidden><button id="pose">Idle</button><button id="spin">Turn</button></div>':'')+'</div>'+
     '<div class="facts">'+(next?instruction(next):'')+action(id,reveal)+
     (!seen&&visitor(id)&&!ready(id)?'<p class="linkHint">'+hint(id)+'</p>':'')+details+links+'</div></div>',true)
   if(seen)showSpecimen(id,get('specArt'),get('motionRow'),api.low(),api.graphics())
 }
 function success(id){
   detail(id,true)
 }
 function input(b:HTMLButtonElement){
   const {id,dataset:d}=b
   if(id==='collection'||id==='clearFilter'||id==='moreTrails'){grid(true);return true}
   if(!dialog.open||!dialog.classList.contains('album'))return false
   if(id==='skyMaps'||id==='backMaps')maps()
   else if(d.map!==undefined)puzzle(Number(d.map))
   else if(d.answer){
     const sky=api.log().charts
     if(clueAt(sky,chart)===d.answer){
       api.event('identify',chart,d.answer)
       api.chime()
       puzzle(chart,name(d.answer)+' · Star lit!')
     }else get('answer').textContent=name(d.answer)+' · '+fieldNote(d.answer)+' Try again.'
   }else if(id==='wearStars'){
     const on=api.log().charts.active!==chart
     api.event('display',on?chart:null)
     if(on)api.night(chartNames[chart])
     else puzzle(chart)
   }else if(d.page||d.linked||d.open)detail(d.page||d.linked||d.open!)
   else if(id==='allPages')grid()
   else if(id==='tip'){
     expanded=!expanded
     get('tip').setAttribute('aria-expanded',String(expanded))
     get('tip').textContent=expanded?direction(lead({...api.log(),seek:goal})):'Show exact steps'
   }else if(id==='follow'){
     const l=lead({...api.log(),seek:goal})
     if(l){
       api.event('seek',goal)
       api.visit(l.host)
     }else grid()
   }else if(id==='stopTrail'){
     api.event('seek',null);api.update();grid()
   }else if(id==='useCover'){
     api.event('cover',api.log().cover===page?null:page);api.update()
     get('useCover').innerHTML=g('journal')+(api.log().cover?'Remove journal cover':'Use as journal cover')
   }else return false
   return true
 }
 return {grid,detail,input,success}
}
