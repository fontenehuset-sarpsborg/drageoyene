import {unlocked,genes,dragon} from './game.mjs'
import {tiers} from './traits.mjs'

const natures=[
 ['Curious','follows a dancing firefly','walk'],
 ['Bold','challenges a friend to a sky race','flight'],
 ['Gentle','shares a glowing blossom','idle'],
 ['Playful','chases a bouncing sunstone','walk'],
 ['Dreamy','floats on a warm breeze','flight'],
 ['Spirited','starts a wingbeat contest','strike']
]
export function nature(id){
 if(id==='ember')return natures[1]
 if(id==='brook')return natures[3]
 if(id==='fern')return natures[2]
 let hash=7
 for(const letter of id)hash=(Math.imul(hash,31)+letter.charCodeAt(0))>>>0
 return natures[hash%natures.length]
}

export function openSanctuary(s,{btn,dragonArt,nameOf,badge,homeName,modal,save,drawDragon},start){
 const roster=unlocked(s).map(d=>d.id),favorites=new Set(s.favorites||[])
 let focus=roster.includes(start)?start:roster[0],friend=roster.find(id=>id!==focus)
 let onlyStars=false,page=0,pick=false,round=0,timer
 const size=6
 modal('<div class="haven"><div class="havenTitle"><h2>Dragon Sanctuary</h2>'+btn('Close','close','small')+'</div><div class="havenGrid"><div class="visit"></div><div class="guests"><div class="havenTitle">'+btn('All dragons','allDragons','small')+btn('★ Favorites','favorites','small')+'</div><input type="search" aria-label="Find dragons" placeholder="Find by name, type or trait"><div class="guestsList"></div></div></div></div>')
 const root=document.querySelector('.haven'),input=root.querySelector('input')
 const paint=el=>el.querySelectorAll('[data-dragon]').forEach(c=>drawDragon(c,c.dataset.dragon))
 function list(){
   const q=input.value.trim().toLowerCase()
   const ids=roster.filter(id=>{
     if(onlyStars&&!favorites.has(id))return false
     if(!q)return true
     const g=genes(s,id),d=dragon(id)
     return [id,g.name,d.name,d.element,nature(id)[0],tiers[g.tier],...g.mutations,id.includes('~')?'#'+id.split('~')[1]:''].join(' ').toLowerCase().includes(q)
   })
   const pages=Math.max(1,Math.ceil(ids.length/size))
   page=Math.min(pages-1,Math.max(0,page))
   const box=root.querySelector('.guestsList')
   for(const key of ['favorites','allDragons'])root.querySelector('[data-action="'+key+'"]').classList.toggle('primary',onlyStars===(key==='favorites'))
   box.innerHTML='<div class="guestTiles">'+ids.slice(page*size,page*size+size).map(id=>
     btn(dragonArt(id)+'<span>'+(favorites.has(id)?'★ ':'')+nameOf(id)+'</span>','visit:'+id,'guest '+(id===(pick?friend:focus)?'chosen':''),pick&&id===focus)).join('')+'</div>'+
     (ids.length?'<div class="havenTitle">'+btn('‹','earlier','small',page===0)+'<small>'+(pick?'Pick a friend':'Page')+' · '+(page+1)+' / '+pages+'</small>'+btn('›','later','small',page===pages-1)+'</div>':'<p>'+(q?'No matches':'Tap ☆ to save a favorite.')+'</p>')
   paint(box)
 }
 function scene(){
   clearTimeout(timer)
   const box=root.querySelector('.visit'),fav=favorites.has(focus)
   box.innerHTML='<div class="havenMeadow"><div class="guestsArt">'+[focus,friend].map(id=>btn(dragonArt(id),'inspect:'+id,'animal')).join('')+'</div><span class="firefly"></span><div class="duet" aria-live="polite"></div></div>'+
   '<div class="havenTitle"><strong>'+nameOf(focus)+'</strong>'+badge(focus)+btn(fav?'★':'☆','favorite:'+focus,'star small')+'</div>'+
   '<div class="nature">'+nature(focus)[0]+' · '+dragon(focus).element+' · Lv. '+(s.levels[focus]||1)+' · '+homeName(s.homes[focus]??-1)+'</div>'+
   '<div class="havenTitle">'+btn('Play together','playTogether','small primary')+btn(pick?'Done':'Friend','pickFriend','small')+btn('Genes','genes:'+focus,'small')+btn('Care','care:'+focus,'small')+'</div>'
   box.querySelector('.star').setAttribute('aria-label',fav?'Remove favorite':'Add favorite')
   box.querySelector('.star').setAttribute('aria-pressed',String(fav))
   box.querySelector('.duet').innerHTML='With '+nameOf(friend)+' · '+nature(friend)[0]
   paint(box)
   list()
 }
 function play(){
   clearTimeout(timer)
   const field=root.querySelector('.havenMeadow'),actor=round++%2,lead=[focus,friend][actor]
   const [,text,pose]=nature(lead)
   field.querySelector('.duet').innerHTML=nameOf(lead)+' '+text
   field.className='havenMeadow'
   void field.offsetWidth
   field.classList.add('playing','game'+natures.indexOf(nature(lead)),actor?'rightLead':'leftLead')
   field.querySelectorAll('canvas').forEach((c,i)=>c.dataset.pose=i===actor?pose:'walk')
   timer=setTimeout(()=>{
     field.className='havenMeadow'
     field.querySelectorAll('canvas').forEach(c=>c.dataset.pose='idle')
     field.querySelector('.duet').innerHTML='With '+nameOf(friend)+' · '+nature(friend)[0]
   },3200)
 }
 input.oninput=()=>{page=0;list()}
 root.onclick=e=>{
   const [key,id]=(e.target.closest('button')?.dataset.action||'').split(':')
   switch(key){
    case 'favorite':
     favorites.has(focus)?favorites.delete(focus):favorites.add(focus)
     s.favorites=[...favorites];save();break
    case 'allDragons':case 'favorites':onlyStars=key==='favorites';page=0;input.value='';list();return
    case 'visit':
     if(!roster.includes(id))return
     if(pick){if(id===focus)return;friend=id;pick=false}
     else{if(id===friend)friend=focus;focus=id}
     break
    case 'pickFriend':pick=!pick;break
    case 'earlier':case 'later':page+=key==='later'?1:-1;list();return
    case 'playTogether':play();return
    default:return
   }
   scene()
 }
 scene()
}
