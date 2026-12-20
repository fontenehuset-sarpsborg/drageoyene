import {book} from '../../docs/species.mjs'
import {readNursery,nextPair,pairPreview,careClue,careSteps,growth,lessonPath} from '../../docs/nursery.mjs'
import {discovered} from '../../docs/field-guide.mjs'
import {art} from './collection'
import {glyph as g,name,face} from './art'
import {iconBtn,hatchable as babies,hatchCount} from './ui'
import {eggArt,nestIcon} from './egg'
import {roost} from './roost'
import {mountBaby} from './hatchling'
import {flightGame} from './flight'

// Keep the same row-major order and column count as studio/bake-babies.cjs.
const columns=8,rows=Math.ceil(babies.length/columns)
const ageNames=['Baby','Young','Adult']
const no=(id:string)=>String(book[id].no).padStart(2,'0')
const stars=(id:string)=>'<span class="nstars" aria-hidden="true">'+'✦'.repeat(book[id].tier+1)+'</span>'
const rank=(id:string)=>'<span class="nrank grade'+book[id].tier+'">'+stars(id)+' '+book[id].rarity+'</span>'
const label=(d:any)=>name(d.species)+(d.species==='ember'?' '+(d.id===1?'I':'II'):'')
const weather={warm:'day',mist:'rain',sing:'sound',shine:'crown'}
const actions={warm:'Warm',mist:'Mist',sing:'Sing',shine:'Shine'}
const remaining=(ms:number)=>{
 const secs=Math.ceil(ms/1000),min=Math.ceil(secs/60),hr=Math.floor(min/60)
 if(secs<=0)return 'Ready'
 if(secs<180)return Math.floor(secs/60)+'m '+String(secs%60).padStart(2,'0')+'s'
 if(hr>=24)return Math.floor(hr/24)+'d '+hr%24+'h'
 return hr?hr+'h '+min%60+'m':min+' min'
}
const mini=(id:string,age:number)=>{
 const i=babies.indexOf(id)
 if(age===2||i<0)return art(id)
 const x=(i%columns)*100/(columns-1),y=Math.floor(i/columns)*100/Math.max(1,rows-1)
 return '<span class="nurMini age'+age+'" aria-hidden="true" style="background-size:'+columns*100+'% '+rows*100+'%;background-position:'+x+'% '+y+'%"></span>'
}
const hero=(body:string,kind:string)=>'<div class="nestView '+kind+'">'+roost()+body+'</div>'
const gen=(d:any)=>d.generation?'Generation '+d.generation:'Founder'
const body=(img:string,aside:string)=>'<div class="nestRow"><div class="nestLeft">'+img+'</div><div class="nestRight">'+aside+'</div></div>'
const btn=(id:string,title:string,primary=false)=>'<button id="'+id+'" class="wide'+(primary?' gold':'')+'">'+title+'</button>'

export function createNursery(dialog:HTMLDialogElement,api:any){
 const n=()=>api.log().nursery||readNursery()
 const at=(i:number)=>n().roster[i-1]
 const bySpecies=(id:string)=>n().roster.find(d=>d.species===id)
 const known=id=>!!bySpecies(id)||discovered(api.log(),id)
 const title=(id:string)=>known(id)?name(id):'Page '+no(id)
 const current=(id:string)=>dialog.querySelector('#'+id) as HTMLElement
 const send=(action:string,data={})=>api.event('brood',{action,...data})
 let a=1,b=3,slot=0,picked=0,tab='',tick=0,showAnswer=false,alternate=false
 let cleanup=()=>{}
 function stop(){clearInterval(tick);cleanup();cleanup=()=>{}}
 function show(label:string,sub:string,content:string,section='nest',back=''){
   stop();api.prepare()
   tab=section
   dialog.className='nursery'
   dialog.setAttribute('aria-label','Starfall Nursery')
   const tabs=back?'':'<div class="nestTabs">'+
    [['nestHome','Nest','nest'],['goals','Discover','goals'],['families','Family','family']].map(([id,t,k])=>
      '<button id="'+id+'" aria-current="'+(section===k?'page':'false')+'">'+t+'</button>').join('')+'</div>'
   dialog.innerHTML='<section class="panelhead">'+(back?iconBtn(back,'back','Go back'):'')+
     '<div><small>'+sub+'</small><h2>'+label+'</h2></div>'+iconBtn('close','close','Close nursery')+'</section>'+tabs+
     '<div class="nestInner">'+content+'</div>'
   if(!dialog.open)dialog.showModal()
   else current(back||'close').focus({preventScroll:true})
   dialog.scrollTop=0
 }
 function routeTo(goal:string){
   const missing=new Set<string>()
   function follow(id:string){
     if(bySpecies(id)||missing.has(id))return
     for(const parent of book[id].parents)follow(parent)
     missing.add(id)
   }
   follow(goal)
   return [...missing]
 }
 function suggest(){
   const pair=nextPair(n())
   if(pair){[a,b]=pair.parents}
 }
 function open(){
   if(!at(a)||!at(b)){a=1;b=3}
   if(!n().goal&&!n().egg&&!pairPreview(n(),a,b)?.fresh)suggest()
   showAnswer=false;alternate=false
   home()
 }
 function parent(d:any,k:string){
   return '<button id="pair'+k+'" aria-label="Change parent '+k+', '+label(d)+'">'+art(d.species)+
     '<span>'+label(d)+'<i aria-hidden="true"></i></span></button>'
 }
 function home(){
   const state=n(),count=hatchCount(state)
   if(state.egg){egg();return}
   if(count===babies.length){familyList();return}
   const pair=pairPreview(state,a,b),step=nextPair(state),goal=state.goal
   const A=at(a),B=at(b),waiting=[A,B].filter(d=>growth(d).age<2).sort((a,b)=>growth(b).remaining-growth(a).remaining)[0]
   const planned=goal&&step&&!alternate
   const titleText=planned?'Tracking '+title(goal):count===0?'Your first pairing':'Choose two parents'
   const heading=planned?'<div class="pathNotice"><span>'+routeTo(goal).length+' to hatch · Next '+title(step.species)+'</span><button id="unpin">Clear goal</button></div>':''
   const matches=pair?.species===step?.species
   const revealClue=planned||showAnswer
   const prompt=pair?.fresh?(count?'A new egg! Can you guess what’s inside?':'Start with fire and water, or tap a parent to swap.'):
     pair?'You’ve already hatched '+name(pair.species)+'. Choose another pair.':'These two share no recipe. Tap a parent to swap.'
   let msg=planned&&!matches?'Tap a parent to test your guess.':prompt
   if(planned&&matches)msg='This pair follows your clue.'
   const tip=step&&revealClue?'<p class="recipeHint">'+book[step.species].hint+'</p>':''
   const automatic=btn('autoPair',g('compass')+(matches&&step&&!planned?(showAnswer?'Hide pairing clue':'Read pairing clue'):planned?'Show guided pair':'Suggest a pair'))
   let primary=btn('layEgg',nestIcon()+'Create egg',true)
   if(!pair||!pair.fresh||(planned&&!matches))primary=''
   if(waiting&&(!planned||matches)){
     msg=label(waiting)+' grows up in <span id="waitTime">'+remaining(growth(waiting).remaining)+'</span>. Only adults can pair.'
     primary='<button class="wide gold" data-kin="'+waiting.id+'">Visit '+label(waiting)+'</button>'
   }
   const both=hero(parent(A,'A')+'<span class="crossMark">'+g('heart')+'</span>'+parent(B,'B'),'pairView')
   const side=planned?nextPair({...state,goal:null}):null
   const extra=(planned&&side&&side.species!==step.species&&side.parents.every(k=>growth(at(k)).age===2))?
     btn('availablePair','Try another line'):(alternate&&goal?btn('returnGoal','Back to '+title(goal)):'')
   const tracker=state.featured?'<button class="nestPal" data-kin="'+bySpecies(state.featured).id+'">'+mini(state.featured,growth(bySpecies(state.featured)).age)+
     '<span><small>Island companion</small><b>'+name(state.featured)+'</b></span>'+g('next')+'</button>':''
   show('Starfall Nursery',count+' / '+babies.length+' hatched · '+state.roster.length+' dragons',
     body(both,'<h3>'+titleText+'</h3>'+heading+tip+'<p id="pairNote">'+msg+'</p>'+primary+(planned&&matches&&showAnswer?'':automatic)+extra)+tracker+
     '<details class="nestHelp"><summary>How breeding works</summary><p>Five adults start your family. Each successful pair has a single recipe. Hatch all '+babies.length+' species by raising new parents over nine generations. Changing a pair is free.</p><p>Dragons grow while you’re away. Fly with a baby or a young dragon to help it grow faster. Wild trails and your battle team keep their own progress.</p></details>')
   if(waiting&&(!planned||matches))tick=window.setInterval(()=>{
     const ms=growth(waiting).remaining
     if(!ms)home()
     else current('waitTime').textContent=remaining(ms)
   },1000)
 }
 function choose(index:number){
   slot=index
   const state=n(),other=slot===0?b:a
   const candidates=state.roster.filter(d=>d.id!==other).map(d=>{
     const {age}=growth(d)
     const p=pairPreview(state,d.id,other)
     const usable=age===2&&p?.fresh
     return {d,usable,p,age}
   }).sort((u,v)=>Number(v.usable)-Number(u.usable)||v.age-u.age)
   const found=candidates.filter(x=>x.usable).length
   show('Choose a parent','With '+label(at(other)),
     '<p>'+ (found?found+' new '+(found===1?'pairing':'pairings')+' with '+label(at(other))+'.':'Try changing the other parent for more combinations.')+'</p>'+
     '<div class="nestCards">'+candidates.map(({d,usable,p,age})=>
       '<button data-parent="'+d.id+'" class="'+(usable?'viable':'')+'">'+mini(d.species,age)+'<b>'+label(d)+'</b><small>'+
       (age!==2?ageNames[age]:!p?'No recipe':usable?'New pairing':'Hatched')+'</small></button>').join('')+'</div>','selection','nestHome')
 }
 function egg(message=''){
   const state=n(),e=state.egg,id=e.species,t=e.stage,d=book[id],ready=t===3
   const progress=careSteps(id).map((step,i)=>'<i class="'+(i<t?'done':i===t?'now':'')+'">'+(i<t?g(weather[step]):i+1)+'</i>').join('')
   let controls='<div id="tendEgg">'+Object.keys(actions).map(k=>'<button data-care="'+k+'">'+g(weather[k])+'<span>'+actions[k]+'</span></button>').join('')+'</div>'
   if(ready)controls=btn('hatch',nestIcon()+'Hatch egg',true)
   const tip='<p id="careHint" role="status">'+(message||careClue(id,t))+'</p>'
   const info='<div class="eggType">'+rank(id)+'<span>'+d.elements[0]+'</span></div>'
   show('Care for your egg',d.rarity+' · '+d.elements[0]+' · '+t+' / 3',
     body(hero(eggArt(id,t,'cayEgg'),'eggView eggPhase'+t)+info,
       '<div class="eggProgress">'+progress+'</div>'+tip+controls+
       (ready?'':'<button id="careTip">Show next move</button>'))+
       '<div class="parentsOf">'+e.parents.map(k=>'<button data-kin="'+k+'">'+face(at(k).species)+'<span>'+label(at(k))+'</span></button>').join('<i>+</i>')+'</div>'+
       '<details class="nestHelp"><summary>Change this egg</summary><p>Returning the egg clears these three care steps. Your dragons stay in the family.</p>'+btn('releaseEgg','Return egg to the lagoon')+'</details>')
 }
 function goalList(){
   const state=n()
   const list=babies.filter(id=>!bySpecies(id))
   const hint=id=>book[id].parents.every(k=>bySpecies(k))?(book[id].parents.every(k=>growth(bySpecies(k)).age===2)?'Ready to pair':'Growing'):'Find parents'
   show('Discover','Recipes · '+list.length+' left',
     '<p>'+(list.length?'Choose a goal. Follow the clues or ask the compass to find the parents.':'All '+babies.length+' recipes discovered! Meet your dragons in Family.')+'</p>'+
     '<div class="nestCards">'+list.map(id=>'<button data-goal="'+id+'" class="grade'+book[id].tier+(known(id)?'':' unknown')+'">'+
     '<small class="nnumber">'+no(id)+' '+stars(id)+'</small>'+art(id)+'<b>'+(known(id)?name(id):book[id].elements[0])+'</b><small>'+hint(id)+'</small></button>').join('')+'</div>','goals')
 }
 function goal(id:string){
   if(bySpecies(id)){profile(bySpecies(id).id);return}
   send('goal',{species:id})
   showAnswer=false;alternate=false
   if(n().egg){egg();return}
   home()
 }
 function kin(d:any,sub:string){
   return '<button class="kinCard" data-kin="'+d.id+'">'+mini(d.species,growth(d).age)+'<span><b>'+label(d)+'</b><small>'+sub+'</small></span></button>'
 }
 function familyList(){
   const state=n(),num=hatchCount(state)
   const list=[...state.roster].reverse()
   const adults=list.filter(d=>growth(d).age===2).length
   const complete=num===babies.length
   const headline=complete?'The whole family':num?'Family tree':'Five founders'
   show(headline,num+' / '+babies.length+' hatched · '+adults+' adults',
    '<div class="kinStats">'+g(complete?'crown':'heart')+'<div><b>'+(complete?'All nine generations!':'Follow a family line')+'</b><p>Tap a dragon to see its parents, offspring and lessons.</p></div></div>'+
    '<div class="kinList">'+list.map(d=>kin(d,d.generation?ageNames[growth(d).age]+' · Gen '+d.generation:'Founder')).join('')+'</div>','family')
 }
 function profile(i:number,reveal=false,message=''){
   const state=n(),d=at(i)
   if(!d){home();return}
   picked=i
   const id=d.species,status=growth(d),age=status.age
   const children=state.roster.filter(x=>x.parents.includes(i))
   const extra=discovered(api.log(),id)
   const next=babies.filter(x=>book[x].parents.includes(id)&&!bySpecies(x))
   const done=hatchCount(state)===babies.length
   const image=hero((reveal?eggArt(id,4,'opened'):'')+'<button id="littleOne" aria-label="Greet '+name(id)+'">'+mini(id,age)+'</button>'+
      (reveal?'<div class="hatchGlints" aria-hidden="true">'+Array.from({length:12},(_,j)=>'<i style="--angle:'+(j*30)+'deg">✦</i>').join('')+'</div>':''),
      'babyView'+(reveal?' hatched':''))+
     '<div class="eggType">'+rank(id)+'<span>'+book[id].elements.join(' · ')+'</span></div>'
   const lesson=status.lesson?btn('lesson',g('fly')+(age?'Sunset flight':'First flight'),true):''
   const feature=d.generation?btn('showBuddy',g('heart')+(id===state.featured?'Remove from island':'Show on island')):''
   const tools=(message?'<p class="lessonWin" role="status">'+message+'</p>':'')+
    '<h3>'+ageNames[age]+' · '+gen(d)+'</h3>'+
    (age!==2?'<div class="growthMeter"><i id="growing" style="width:'+100*status.progress+'%"></i></div>'+
      '<p>Adult in <b id="timeLeft">'+remaining(status.remaining)+'</b>. '+(status.lesson?'Fly together to grow faster.':'Growing even while you’re away.')+'</p>':
      '<p>'+(next.length?next.length+(next.length===1?' new pairing':' new pairings')+' to discover.':'All pairings found.')+'</p>')+
    lesson+btn('nextEgg',nestIcon()+(done?'All '+babies.length+' hatchlings':state.egg?'Back to egg':'Next pairing'),!lesson)+
    (d.generation&&state.featured===id?btn('seeBuddy','Visit on Starfall Cay'):'')
   const branch='<section class="pedigree">'+(d.generation?
     '<h3>Parents</h3><div class="kinList">'+d.parents.map(k=>kin(at(k),gen(at(k)))).join('')+'</div>':'')+
     (children.length?'<h3>Offspring</h3><div class="kinList">'+children.map(x=>kin(x,gen(x))).join('')+'</div>':'')+
     (next.length?'<h3>Possible offspring</h3><div class="offspring">'+next.map(x=>
       '<button data-goal="'+x+'">'+title(x)+' '+stars(x)+'</button>').join('')+'</div>':'')+
     btn('inWild',g('journal')+(extra?'View field notes':'Find in the wild'))+feature+'</section>'
   show(label(d),reveal?'Just hatched · '+hatchCount(state)+' / '+babies.length:('Nº '+no(id)+' · '+ageNames[age]),
     body(image,tools)+branch,'profile','nestHome')
   if(api.graphics()==='live')cleanup=mountBaby(id,current('littleOne'),api.low(),age)
   if(age!==2)tick=window.setInterval(()=>{
     const now=growth(at(i))
     if(now.age!==age){
       const y=dialog.scrollTop
       profile(i,false,name(id)+' grew up!')
       dialog.scrollTop=y
       api.update()
       return
     }
     current('timeLeft').textContent=remaining(now.remaining)
     current('growing').style.width=now.progress*100+'%'
   },1000)
 }
 function fly(){
   const who=at(picked),id=who.species,now=growth(who)
   if(!now.lesson){profile(picked);return}
   const age=now.age
   show(age?'Sunset flight':'First flight',name(id)+' · '+ageNames[age],'<div id="flightLesson"></div>','lesson','backBaby')
   cleanup=flightGame(current('flightLesson'),{
     species:id,age,path:lessonPath(id,age),portrait:mini(id,age),low:api.low(),
     sound:()=>api.play('gate',id),finish:path=>{
       if(!dialog.open||tab!=='lesson')return
       send('lesson',{species:id,age,path})
       const after=growth(at(picked))
       api.update();api.play('memory',id)
       profile(picked,false,at(picked).lessons!==who.lessons?
        (after.age>age?name(id)+' grew into '+(after.age===1?'a young dragon!':'an adult!'):'Flight complete · Growth boosted!'):
        'A birthday during your flight!')
     }
   })
 }
 function companion(node:HTMLElement){
   const d=bySpecies(n().featured)
   if(!d){node.hidden=true;node.innerHTML='';return}
   node.innerHTML=mini(d.species,growth(d).age)
   node.setAttribute('aria-label','Visit '+name(d.species)+' in the nursery')
 }
 function refreshBuddy(){
   if(api.log().nursery?.featured)companion(document.getElementById('companion')!)
 }
 function featured(){
   const d=bySpecies(n().featured)
   if(d)profile(d.id)
   else open()
 }
 function input(el:HTMLButtonElement){
   const {id,dataset}=el
   if(id==='nursery'){open();return true}
   if(dataset.breed){goal(dataset.breed);return true}
   if(!dialog.open||!dialog.classList.contains('nursery'))return false
   if(id==='nestHome')home()
   else if(id==='families')familyList()
   else if(id==='goals')goalList()
   else if(dataset.goal)goal(dataset.goal)
   else if(id==='unpin'){send('goal',{species:null});showAnswer=false;alternate=false;suggest();home()}
   else if(id==='pairA'||id==='pairB')choose(Number(id==='pairB'))
   else if(dataset.parent){
     if(slot)b=Number(dataset.parent)
     else a=Number(dataset.parent)
     home()
   }else if(id==='autoPair'){
     if(n().goal&&!alternate){showAnswer=true;suggest()}
     else if(pairPreview(n(),a,b)?.species===nextPair(n())?.species)showAnswer=!showAnswer
     else suggest()
     home()
   }
   else if(id==='availablePair'){
     const pair=nextPair({...n(),goal:null})
     if(pair){[a,b]=pair.parents;alternate=true;showAnswer=false}
     home()
   }else if(id==='returnGoal'){alternate=false;home()}
   else if(id==='layEgg'){
     send('pair',{a,b});api.play('friend',at(a).species);home()
   }else if(id==='careTip'){
     const e=n().egg
     if(e)current('careHint').textContent='Try '+actions[careSteps(e.species)[e.stage]]+'. '+careClue(e.species,e.stage)
   }else if(dataset.care){
     const {species,stage}=n().egg
     send('tend',{species,stage,step:dataset.care})
     if(n().egg.stage===stage){
       current('careHint').textContent='Try again. '+careClue(species,stage)
       el.classList.add('wrong')
     }else{api.play(dataset.care,species);egg()}
   }else if(id==='releaseEgg'){
     send('release',{species:n().egg.species});home()
   }else if(id==='hatch'){
     const species=n().egg.species
     send('hatch',{species})
     if(!n().egg){
       api.play('hatch',species)
       api.update()
       profile(n().roster.length,true)
     }
   }else if(id==='nextEgg'){
     showAnswer=false;alternate=false
     if(!n().goal)suggest()
     home()
   }
   else if(dataset.kin)profile(Number(dataset.kin))
   else if(id==='lesson')fly()
   else if(id==='backBaby')profile(picked)
   else if(id==='showBuddy'){
     const id=at(picked).species
     send('feature',{species:n().featured===id?null:id});api.update();profile(picked)
   }else if(id==='seeBuddy')api.returnToIsland()
   else if(id==='littleOne'){
     api.play('select',at(picked).species)
     if(!api.low()&&!el.classList.contains('babyReady'))el.animate(
       [{translate:'0 0'},{translate:'0 -10px',offset:.43},{translate:'0 0'}],{duration:420})
   }else if(id==='inWild')api.trail(at(picked).species)
   else return false
   return true
 }
 return {open,featured,stop,input,companion,refreshBuddy}
}
