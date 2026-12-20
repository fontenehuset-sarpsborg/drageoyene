import {nestIcon} from './egg'
import {countPages,lead,visitor} from '../../docs/field-guide.mjs'
import {name,glyph as g,face} from './art'
import {book,ids} from '../../docs/lab/bloodline/book.mjs'
import {newNest} from '../../docs/pairings.mjs'
import {districts,notes,skies,residents,restored,memories} from '../../docs/starfall.mjs'
export const $=(id:string)=>document.getElementById(id)!
export const food={berry:'Berries',pear:'Pear',sun:'Sunfruit'}
export const pretty={day:'Day',dusk:'Sunset',night:'Night',rain:'Rain',auto:'Auto'}
const skyText={day:'in sunshine',night:'at night',rain:'in the rain',dusk:'at sunset'}
// The two founding Embertails share a book page, but occupy separate roster slots.
export const hatchable=ids.filter(id=>book[id].parents.length)
const founderCount=newNest().roster.length
export const hatchCount=brood=>brood?brood.roster.length-founderCount:0
export const kinds=Object.keys(districts)
export const family=id=>kinds.find(k=>districts[k].members.includes(id))!
export const total=log=>residents.filter(id=>log.book[id]===2).length
export const iconBtn=(id,art,title)=>'<button class="medal" id="'+id+'" aria-label="'+title+'">'+g(art)+'</button>'
const action=(id,art,title)=>'<button id="'+id+'">'+g(art)+'<span>'+title+'</span></button>'
function paw(id,log){
 const level=log.book[id]||0
 return '<span class="orb tier'+book[id].tier+'">'+face(id)+(level?g(level===2?'crown':'heart'):'')+'</span>'
}
export function task(id,log){
 const l=lead(log)
 if(l&&l.host===id&&visitor(l.id))return l.clue

 const [snack,act,sky]=notes[id],n=log.book[id]||0
 if(n===2)return 'Memory found · '+districts[family(id)].name
 if(n===1)return (act==='fly'?'Fly':'Play')+' '+skyText[sky]+' to make a memory.'
 return notes[id][3]
}
export function hud(id,log,sky,compact){
 const cover=log.cover?'<span class="orb tier'+book[log.cover].tier+'">'+face(log.cover)+'</span>':g('journal')

 const back=id?'back':'leave'
 $('top').innerHTML='<div class="place"><button id="'+back+'" aria-label="'+(id?'Back to island':'Back to Tidehaven')+'">'+g('back')+'</button><div><small>'+(id?book[id].rarity:'Dragon Isles')+'</small><h1>'+(id?name(id):'Starfall Cay')+'</h1></div></div>'+
 '<div id="tools">'+iconBtn('weather',sky,'Change weather')+(id?'<button class="medal" id="favorite" aria-pressed="'+(log.fave===id)+'" aria-label="Favourite dragon">'+g('heart')+'</button>':iconBtn('settings','gear','Island settings'))+'</div>'
 $('bottom').innerHTML=id?
   '<div class="inspect"><div class="intro">'+iconBtn('prev','back','Previous dragon')+'<button class="summary" id="entry"><span id="status"></span><span id="hint">'+task(id,log)+'</span></button>'+iconBtn('next','next','Next dragon')+'</div>'+
   '<div class="trio">'+action('feed','feed','Feed')+action('play','play','Play')+action('fly','fly','Fly')+'</div></div>':
   '<nav><button id="dragons">'+paw(log.fave||'ember',log)+'<span><small>'+residents.length+' residents</small>Dragons</span></button>'+iconBtn('overview','compass','Frame entire island')+
    '<button id="journal">'+cover+'<span><small>'+total(log)+' / '+residents.length+'</small>Journal</span></button></nav>'
 $('lens').innerHTML=iconBtn('plus','add','Zoom in')+iconBtn('minus','sub','Zoom out')
 $('snacks').innerHTML='<b>Choose a free treat</b><div class="trio">'+Object.keys(food).map(k=>'<button data-snack="'+k+'">'+g(k)+food[k]+'</button>').join('')+'</div>'
 document.body.dataset.focus=id||''
}
export function panel(type,id,log,sky,prefs,crests){
 const head=(title,caption)=>'<section class="panelhead"><div><small>'+caption+'</small><h2>'+title+'</h2></div>'+iconBtn('close','close','Close')+'</section>'
 const browse='<button class="hab bookLink" id="collection">'+g('journal')+'<span><b>Dragon Collection</b><small>'+countPages(log)+' / '+ids.length+' found · '+(log.seek?'Resume trail':'Follow clues')+'</small></span>'+g('next')+'</button>'
 const brood=log.nursery
 const broodLink='<button class="hab bookLink" id="nursery">'+nestIcon()+'<span><b>Starfall Nursery</b><small>'+(brood?.egg?(brood.egg.stage===3?'Ready to hatch':'Care for your egg'):hatchCount(brood)+' / '+hatchable.length+' hatched · Pair dragons')+'</small></span>'+g('next')+'</button>'
 const title=(id)=>log.book[id]===2?'Memory found':log.book[id]===1?'Friend':'Meet me'
 const card=(id)=>'<button class="card" data-visit="'+id+'">'+paw(id,log)+'<span>'+name(id)+'</span><small>'+title(id)+'</small></button>'
 const list=(a:string[])=>'<div class="grid">'+a.map(card).join('')+'</div>'
 const home=(k:string)=>{
   const a=districts[k]
   return '<button class="hab" data-home="'+k+'"><i class="building '+k+'"></i><span><b>'+a.name+'</b><small>'+a.gift+' · '+(restored(log,k)?'Lit':memories(log,k)+' / '+a.members.length)+'</small></span>'+g('next')+'</button>'
 }
 if(type==='dragons')return head('Dragons',residents.length+' residents')+browse+broodLink+'<p>Choose a dragon to follow. A heart marks a friend and a star marks a memory.</p>'+list(residents)
 if(type==='journal')return head('Island journal',total(log)+' / '+residents.length+' memories')+browse+broodLink+
   '<p>Offer a favourite treat. Then play or fly in the right weather. Tap the sky button to change it any time.</p>'+
   '<div class="reward">'+g('crown')+'<div><b>'+(total(log)===residents.length?'The beacon shines!':'Wake the beacon')+'</b><p>'+(total(log)===residents.length?'Visit the falls at night to see the light above the island.':'Make a memory with every resident of a home to light it up. Light all four homes to restore the beacon.')+'</p></div></div>'+
   '<button id="chooseLodge" class="hab" '+(total(log)?'':'disabled')+'><img src="lodge.webp" alt="" width="55" height="55"><span><b>Keeper’s lodge</b><small>'+(log.lodge?'Move your lodge':total(log)?'Choose a spot':'Unlock with your first memory')+'</small></span>'+g('next')+'</button>'+
   kinds.map(home).join('')+'<button class="gold wide" id="find">'+(total(log)===residents.length?'Visit the beacon':'Find next dragon')+'</button>'
 if(kinds.includes(type)){
   const a=districts[type]
   return head(a.name,'Habitat · '+a.members.length+(a.members.length===1?' resident':' residents'))+'<div class="reward">'+g(restored(log,type)?'crown':'heart')+'<div><b>'+a.gift+'</b><p>'+(restored(log,type)?'All memories found. This home is lit forever.':'Make a memory with each resident to light up this home.')+'</p></div></div>'+list(a.members)+'<button class="wide gold" data-look="'+type+'">See habitat</button>'
 }
 if(type==='weather')return head('Island sky','Time & weather')+'<p>'+(id?task(id,log):'Auto cycles through sunny days, showers, sunsets and starry nights.')+'</p><div class="weathergrid">'+skies.map(k=>'<button data-weather="'+k+'" aria-pressed="'+(log.sky===k)+'">'+g(k)+pretty[k]+(log.sky===k?' ✓':'')+'</button>').join('')+'</div>'
 if(type==='entry'){
   const d=book[id]
   return head(name(id),d.rarity+' · '+d.elements.join(' / '))+browse+'<div class="reward">'+paw(id,log)+'<div><b>'+title(id)+'</b><p>'+task(id,log)+'</p></div></div><p>'+notes[id][4]+'</p><p>'+(crests.includes(id)?'Your Sky League crest is displayed beside this dragon.':'Win this dragon’s trial in Sky League for a crest.')+'</p>'+home(family(id))+'<button id="changeWeather" class="gold wide">Change weather</button>'
 }
 const setting=(key,label,state)=>'<button data-pref="'+key+'" aria-pressed="'+state+'">'+label+'<b>'+(state?'On':'Off')+'</b></button>'
 return head('Island settings','Breeding & Discovery · 10.0')+'<div class="settings">'+setting('sound','Island sound',!prefs.muted)+setting('low','Reduced motion',prefs.low)+
  '<button data-pref="graphics">Graphics <b>'+({auto:'Auto',live:'Live 3D',sprites:'2.5D'})[prefs.graphics]+'</b></button>'+
  '<button data-pref="photo">Hide controls '+g('next')+'</button></div><p>Drag to explore and pinch to zoom. Tap the compass for the full island. Tap a dragon or its home to visit.</p><p>These eleven residents stay on Starfall Cay. Treats are free. Memories brighten the island and leave combat stats unchanged.</p>'
}
