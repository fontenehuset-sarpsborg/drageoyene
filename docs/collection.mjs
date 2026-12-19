import {identityPanel,roleBadge} from './identity-view.mjs'
import {BALANCE as B,dragon,genes,nestJobs} from './game.mjs'
import {tiers,traits} from './traits.mjs'
import {catalog,claimFamily} from './codex.mjs'
import {lineageView} from './lineage.mjs'

const percentage=(n,total)=>total?Math.round(100*n/total):0
const number=n=>'№ '+String(n).padStart(2,'0')
const labels={species:'Species',progress:'Progress',families:'Families',variants:'Variants',tree:'Tree'}
const mark=(n,total)=>'<span class="logBar" aria-hidden="true"><i style="width:'+percentage(n,total)+'%"></i></span>'

// This scene also appears on the victory slip. All buttons remain available
// while the egg opens and the rig starts playing its idle animation.
export function discovery(s,d,dragonArt,shell=''){
 const tier=genes(s,d.id).tier,book=catalog(s)
 return '<div class="discovery codexVista g'+tier+(shell?' born':'')+'">'+
   '<div class="firstStar">✦ New species · '+book.found+' / '+book.entries.length+' ✦</div>'+
   (shell?'<div class="release">'+shell+'</div>':'')+dragonArt(d.id)+
   '<div class="firstName"><b>'+d.name+'</b><small>'+d.element+' · '+tiers[tier]+'</small></div></div>'
}

export function openCollection(s,ui,initial={}){
 const {btn,emblem,sigil,dragonArt,nameOf,modal,paint,commit,sound}=ui
 let data=catalog(s),tab=initial.root?'tree':initial.family?'families':'species',root=initial.root||s.team[0],kinPage=0
 let page=0,filter='',focus=initial.entry,mode='mutations',trait=null,returnY=0
 const size=B.collection.pageSize
 const hero=e=>e.owned?dragonArt(e.ids[0]):dragonArt(e.id,2,0).replace(/aria-label="[^"]*"/,'aria-hidden="true"')
 const title=e=>e.owned?e.name:'Unknown'
 const entryButton=(e,mini=false)=>btn(
   '<span class="tilePicture" aria-hidden="true">'+hero(e)+'</span>'+
   (mini?'<span class="kinReader">'+title(e)+' · '+number(e.no)+'</span>':
    '<span class="folio">'+number(e.no)+'</span>'+sigil(e.element)+'<strong>'+title(e)+'</strong>'+
    '<small>'+e.element+' · '+tiers[e.tier]+'</small>'),
   'codexEntry:'+e.id,(mini?'familyPortrait':'codexTile')+' g'+e.tier+(e.owned?'':' unknown'))
 function pager(list,render,heading=''){
   const pages=Math.max(1,Math.ceil(list.length/size))
   page=Math.max(0,Math.min(page,pages-1))
   const arrow=(n,label)=>btn(label,'codexPage:'+n,'small codexArrow',n<0||n>=pages)
   const controls=pages>1?arrow(page-1,'‹ Prev')+'<span aria-live="polite">'+(page+1)+' / '+pages+'</span>'+arrow(page+1,'Next ›'):''
   return (heading||controls?'<div class="codexPager">'+heading+controls+'</div>':'')+
     '<div class="codexGrid">'+list.slice(page*size,(page+1)*size).map(x=>render(x)).join('')+'</div>'
 }
 function detail(e){
   const pending=nestJobs(s).find(job=>job.egg===e.id)
   const available=Object.keys(s.clears).length>=e.unlock
   const goal=available?'':'Clear '+B.stages[e.unlock-1].name+'. '
   const parents=e.recipe?.map(id=>dragon(id).name).join(' + ')
   const clue=pending?'In the Nest · '+pending.name:goal+(parents?'Pair '+parents+' in Selective Breeding.':'')
   const family=data.families.filter(f=>f.members.includes(e.id)).map(f=>f.name).join(' · ')
   const action=available&&parents?btn('Open Nest','recipe:'+e.id,'primary'):btn('World Map','view:map','primary')
   return '<div class="codexDetail g'+e.tier+'"><div class="codexVista '+(e.owned?'':'unknown')+'">'+hero(e)+'</div>'+
     '<div class="fieldNotes"><small>'+number(e.no)+' · '+e.element+' · '+tiers[e.tier]+'</small><h3>'+title(e)+'</h3>'+
     (e.owned?'<p>'+e.ids.length+' in your care · '+traits[e.id][1]+'<br>'+family+'</p>':'<p>'+clue+'</p>')+
     (e.owned?identityPanel(e.id):roleBadge(e.id))+'<div>'+btn('‹ Back','codexBack','small')+(e.owned?btn('Family Tree','lineage:'+e.ids[0],'small')+
       btn('Profile','inspect:'+e.ids[0],'primary small'):action)+'</div></div></div>'
 }
 function species(){
   const entries=data.entries.filter(e=>!filter||e.element===filter||tiers[e.tier]===filter)
   return pager(entries,entryButton,filter?btn('‹ '+filter,'codexTab:progress','small'):'')
 }
 function progress(){
   const group=(label,items)=>'<div><h3>'+label+'</h3>'+items.map(({name,found,total},i)=>
     btn((label==='Element'?sigil(name):'<i class="tierStone g'+i+'"></i>')+
       '<span><b>'+name+'</b>'+mark(found,total)+'</span><small>'+found+' / '+total+'</small><strong>'+
       percentage(found,total)+'%</strong> ›','codexFilter:'+name,'codexStat')).join('')+'</div>'
   return '<div class="codexStats">'+group('Element',data.elements)+group('Species rarity',data.rarities)+'</div>'
 }
 function families(){
   return '<div class="familyGrid">'+data.families.map(f=>
     '<article data-set="'+f.id+'" class="codexFamily'+(f.ready?' ready':'')+'"><h3>'+f.name+'<small>'+f.found+' / '+f.members.length+'</small></h3>'+
     '<div>'+f.members.map(id=>entryButton(data.index.get(id),true)).join('')+'</div>'+
     '<footer><span>'+emblem(9)+f.coins+'</span><span>'+emblem(10)+f.food+'</span>'+
     btn(f.claimed?'Claimed ✓':f.ready?'Claim':'Locked','codexClaim:'+f.id,'small '+(f.ready?'primary':''),!f.ready)+'</footer></article>'
   ).join('')+'</div>'
 }
 function variants(){
   const colors=mode==='colors',m=data.mutations
   const specimen=({id,hue,albino,prismatic,count})=>{
     const g=genes(s,id)
     const code=[prismatic?'Prism':'',albino?'Albino':'',hue?(hue>0?'+':'')+hue+'°':''].filter(Boolean).join(' ')
     return btn('<span class="tilePicture" aria-hidden="true">'+dragonArt(id,undefined,0)+'</span><strong>'+nameOf(id)+
       '</strong><small>'+(colors?code+' · ×'+count:tiers[g.tier])+'</small>','lineage:'+id,'codexTile g'+g.tier)
   }
   if(trait!==null)return pager(m[trait].ids.map(id=>({id})),specimen,btn('‹ '+m[trait].name,'codexVariants:mutations','small'))
   const head='<div class="codexModes">'+btn('Mutations · '+m.filter(x=>x.ids.length).length+'/'+m.length,'codexVariants:mutations','small '+(colors?'':'primary'))+
     btn('Colors · '+data.colors.length,'codexVariants:colors','small '+(colors?'primary':''))+'</div>'
   if(colors)return head+(data.colors.length?pager(data.colors,specimen):
     '<div class="codexEmpty">'+emblem(7)+'<p>Hatch a Wild dragon with a new hue, Albino or Prismatic to record its color here.</p>'+btn('Wild Breeding','wild','small')+'</div>')
   return head+'<div class="mutationList">'+m.map(({name,ids},i)=>btn(
     (ids.length?dragonArt(ids[0],undefined,0):emblem(7))+'<b>'+name+'</b><small>'+(ids.length?ids.length+' found ›':'Unseen')+'</small>',
     'codexTrait:'+i,'codexMutation',!ids.length)).join('')+btn('Wild Breeding','wild','small')+'</div>'
 }
 function show(scroll=0,target=''){
   const ready=data.families.filter(f=>f.ready).length
   const nav=Object.entries(labels).map(([id,label])=>btn(label+(id==='families'&&ready?'<i class="readyCount">'+ready+'</i>':''),'codexTab:'+id,'small '+(id===tab?'primary':''))).join('')
   const content=focus?detail(data.index.get(focus)):tab==='species'?species():tab==='progress'?progress():
     tab==='families'?families():tab==='variants'?variants():lineageView(s,root,kinPage,ui)
   modal('<section class="codexPanel"><header>'+emblem(12)+'<h2>Collection</h2><div class="codexTally">'+
     data.found+' / '+data.entries.length+' · '+percentage(data.found,data.entries.length)+'%'+mark(data.found,data.entries.length)+'</div>'+
     btn('Close','close','small')+'</header><div class="codexTabs">'+nav+'</div><div class="codexContent">'+content+'</div></section>')
   const panel=document.querySelector('.codexPanel')
   panel.closest('.modal').setAttribute('aria-label','Dragon Collection')
   panel.querySelector('.codexTabs .primary').setAttribute('aria-current','page')
   const body=panel.querySelector('.codexContent')
   body.scrollTop=scroll
   const button=Array.from(panel.querySelectorAll('button')).find(b=>!b.disabled&&b.dataset.action===target)
   ;(button||panel.querySelector('.codexTabs .primary')).focus({preventScroll:true})
   panel.addEventListener('click',e=>{
     const b=e.target.closest('button[data-action]')
     if(!b||b.disabled)return
     const [a,v]=b.dataset.action.split(':')
     if(!['codexTab','codexEntry','codexBack','codexFilter','codexPage','codexClaim','codexVariants','codexTrait','lineage','lineagePage'].includes(a))return
     e.stopPropagation()
     sound()
     let y=0,next=b.dataset.action
     if(a==='codexTab'){tab=v;focus=null;filter='';page=0;trait=null}
     if(a==='codexPage'){page=Number(v);next=''}
     if(a==='codexFilter'){tab='species';page=0;filter=v;focus=null}
     if(a==='codexEntry'){returnY=body.scrollTop;focus=v;next='codexBack'}
     if(a==='codexBack'){next='codexEntry:'+focus;focus=null;y=returnY}
     if(a==='codexClaim'){
       const f=data.families.find(f=>f.id===v)
       if(!commit(()=>claimFamily(s,v),f))return
       data=catalog(s)
       y=body.scrollTop
     }
     if(a==='codexVariants'){mode=v;page=0;trait=null}
     if(a==='codexTrait'){trait=Number(v);page=0}
     if(a==='lineage'){kinPage=tab==='tree'?root:0;root=v;focus=null;tab='tree';next='genes:'+root}
     if(a==='lineagePage'){kinPage=Number(v);y=body.scrollTop;next='genes:'+root}
     show(y,next)
   })
   paint()
 }
 show()
 if(initial.family){
   const card=document.querySelector('.codexPanel [data-set="'+initial.family+'"]')
   card?.scrollIntoView({block:'nearest'})
   card?.querySelector('footer button')?.focus({preventScroll:true})
 }
}
