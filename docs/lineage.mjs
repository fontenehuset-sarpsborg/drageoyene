import {genes,unlocked} from './game.mjs'
import {tiers} from './traits.mjs'

const pageSize=2

// Resolve by individual, never by species. Wild eggs already have genes while
// they are in the den, so only use the playable roster to find relatives.
export function lineage(s,id,page=0){
 const owned=new Set(unlocked(s).map(d=>d.id))
 if(!owned.has(id))return null
 const parents=[...new Set(genes(s,id).parents)].filter(p=>p!==id&&owned.has(p)).slice(0,2)
 const children=[]
 for(const key of owned){
   if(key!==id&&genes(s,key).parents.includes(id))children.push(key)
 }
 // Match the Genetics profile's reverse roster order, newest Wild hatch first.
 children.reverse()
 const count=children.length,pages=Math.max(1,Math.ceil(count/pageSize))
 // Moving from child to parent keeps that child visible for the return trip.
 if(typeof page==='string')page=/^\d+$/.test(page)?Number(page):Math.floor(children.indexOf(page)/pageSize)
 const index=Number.isInteger(page)?Math.max(0,Math.min(page,pages-1)):0
 return {id,parents,count,page:index,pages,children:children.slice(index*pageSize,(index+1)*pageSize)}
}

// Each connector faces a branch of one or two relatives. The paths rotate
// with the layout and keep a two-pixel stroke regardless of the branch size.
function link(side,count){
 const path=count===2?'M0 25 H28 Q50 25 50 34 V66 Q50 75 28 75 H0 M50 50 H100':'M0 50 H100'
 return '<svg class="kinLink '+side+'" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+
   (count?'<path d="'+path+'" vector-effect="non-scaling-stroke"/>':'')+'</svg>'
}

export function lineageView(s,id,page,{btn,dragonArt,nameOf,emblem}){
 const tree=lineage(s,id,page)
 if(!tree)return '<div class="lineage">Select a dragon you own to see its family.</div>'
 const card=key=>{
   const root=key===id,g=genes(s,key)
   const mode={wild:'Wild',founder:'Founder',selective:'Selective'}[g.mode]
   return btn('<span class="kinArt" aria-hidden="true">'+dragonArt(key)+'</span>'+
     '<span class="kinName"><strong>'+nameOf(key)+'</strong><span class="kinID">'+key+'</span>'+
     '<span class="kinTraits">'+mode+' · '+tiers[g.tier]+'</span></span>'+
     (root?'<span class="kinOpen">Genetics ›</span>':''),
     (root?'genes:':'lineage:')+key,'kinCard g'+g.tier+(root?' kinRoot':''))
 }
 const group=(ids,side,icon,text)=>'<div class="kinGroup '+side+'" role="group" aria-label="'+(side==='kinPast'?'Parents':'Offspring')+'">'+
   (ids.length?ids.map(card).join(''):'<div class="kinEmpty">'+emblem(icon)+text+'</div>')+'</div>'
 const arrow=delta=>btn('<span aria-hidden="true">'+(delta<0?'‹':'›')+'</span>'+
   '<span class="kinReader">'+(delta<0?'Previous':'Next')+' offspring</span>',
   'lineagePage:'+(tree.page+delta),'small kinStep',tree.page+delta<0||tree.page+delta>=tree.pages)
 const pager=tree.pages>1?arrow(-1)+'<span class="kinCount" aria-live="polite">'+(tree.page+1)+' / '+tree.pages+'</span>'+arrow(1):''
 return '<div class="lineage"><div class="kinTree">'+
   '<div class="kinLabel kinPast">Parents</div>'+
   group(tree.parents,'kinPast',2,genes(s,id).mode==='founder'?'Founder · No parents':'No known parents')+
   link('kinPast',tree.parents.length)+card(id)+link('kinNext',tree.children.length)+
   '<div class="kinLabel kinNext"><span>Offspring · '+tree.count+'</span>'+pager+'</div>'+
   group(tree.children,'kinNext',7,'No offspring yet')+
   (tree.count||tree.parents.length?'<span class="kinHint">Tap a relative to explore</span>':'')+
   '</div></div>'
}
