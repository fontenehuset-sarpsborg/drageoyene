'use strict'
const $=sel=>document.querySelector(sel)
const board=$('#board'),panel=$('#overlay'),key='windfarers-frostspire-v1'
const directions=['left','up','down','right']
const angles=[180,-90,90,0]
const names=['First chime','Blue lantern','Echo pass','Twin peaks','The hollow','Aurora lake','The seventh bell']
const tales=[
 'Mira hears a note from the far shore. A blue crystal wakes beneath the ice.',
 'A lantern shines on the path. Northsail hears tiny wings inside the tower.',
 'The third bell answers. Two sparks leap out of the snow and skim across the lake.',
 'The wind carries a familiar sound. Six hatchlings are whistling in unison.',
 'The bells are guiding the brood home. Three lights remain on the water.',
 'Six little shadows dive through the northern lights. Only the heart of the lake is silent.',
 'The seventh note rings across Frostspire. Six hatchlings land beside Northsail and tuck their wings under the warm brass bell.'
]
const opt={level:0,best:Array(7).fill(0),moves:[],sound:false,results:{},day:null}
// Choose with the player's local calendar. Daylight saving time only changes
// the length of a day, never the layout or score assigned to it.
function today(){
 const t=new Date()
 return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/86400000
}
const dailyLake=d=>lakes[(d%lakes.length+lakes.length)%lakes.length]
const localLabel=d=>new Date(d*86400000).toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'short'})
let available=true,track=[],stage,dragon,lock=false,ctx,swipe=null
const still=matchMedia('(prefers-reduced-motion:reduce)').matches
function svg(id,cls=id){return '<svg class="'+cls+'" aria-hidden="true" viewBox="0 0 80 80"><use href="#'+id+'"/></svg>'}
try{
 const old=JSON.parse(localStorage.getItem(key))
 if(old){
  opt.sound=old.sound===true
  let highest=0
  for(let i=0;i<7;i++){
   const v=old.best?.[i]
   if(!Number.isInteger(v)||v<Frost.levels[i].par)break
   opt.best[i]=v;highest=Math.min(i+1,6)
  }
  if(opt.best[6]){
   highest=7
   for(const [d,n] of Object.entries(old.results||{})){
    const index=Number(d)
    if(Number.isSafeInteger(index)&&String(index)===d&&Number.isSafeInteger(n)&&n>=dailyLake(index).par)opt.results[d]=n
   }
  }
  if(Number.isInteger(old.level)&&old.level>=0&&old.level<=highest){
   opt.level=old.level
   if(Array.isArray(old.moves)&&(old.level!==7||old.day===today()))opt.moves=old.moves
  }
 }
}catch(e){available=false}
function save(){try{localStorage.setItem(key,JSON.stringify(opt))}catch(e){available=false}}
function chime(pitch=659,duration=.32,delay=0,vol=.1){
 if(!opt.sound)return
 try{
  if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)()
  if(ctx.state==='suspended')ctx.resume()
  for(const [mult,level] of [[1,1],[2.01,.17],[3.98,.06]]){
   const at=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
   o.frequency.value=pitch*mult
   g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol*level,at+.014)
   g.gain.exponentialRampToValueAtTime(.0001,at+duration)
   o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+duration+.01)
  }
 }catch(e){opt.sound=false;audioIcon()}
}
function audioIcon(){
 const sound=$('#sound')
 sound.setAttribute('aria-label',opt.sound?'Mute sound':'Enable sound')
 sound.setAttribute('aria-pressed',String(opt.sound))
 sound.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 9H7L13 4V20L7 15H3Z"/><path d="'+(opt.sound?'M16 8Q20 12 16 16M19 5Q25 12 19 19':'M17 10L22 15M17 15L22 10')+'"/></svg>'
}
$('#sound').onclick=()=>{opt.sound=!opt.sound;audioIcon();chime();save()}
$('#arrows').innerHTML=directions.map((dir,i)=>'<button aria-label="Glide '+dir+'" data-dir="'+dir+'"><svg viewBox="0 0 24 24" style="transform:rotate('+angles[i]+'deg)" aria-hidden="true"><use href="#arrow"/></svg></button>').join('')
function current(){return track[track.length-1]}
function home(){
 const s=current(),n=stage.shards.length
 if(s.at===stage.bell&&!Frost.won(stage,s))return 'Collect the remaining crystals, then stop on the bell again.'
 if(!n)return opt.moves.length?'Glide until you stop on the golden bell.':'Swipe or tap an arrow. Rocks and edges stop your glide. Land on the bell.'
 if(s.mask===(1<<n)-1)return 'All crystals lit. Stop on the golden bell.'
 return 'Glide through '+(n===1?'the crystal':'each crystal')+', then stop on the bell.'
}
function load(index,restore=false,day=today()){
 if(index===7&&!opt.best[6])return
 panel.close()
 opt.level=index;opt.day=index===7?day:null
 stage=index===7?dailyLake(opt.day):Frost.levels[index]
 const old=restore?opt.moves:[]
 track=[Frost.begin(stage)];opt.moves=[]
 for(const dir of old){
  if(!directions.includes(dir))break
  const next=Frost.move(stage,current(),dir)
  if(next===current()||Frost.won(stage,next))break
  track.push(next);opt.moves.push(dir)
 }
 lock=false;save()
 board.replaceChildren()
 board.dataset.level=String(index+1)
 for(let i=0;i<25;i++){
  const cell=document.createElement('div')
  cell.className='cell';cell.dataset.idx=i
  if(stage.rocks.includes(i))cell.innerHTML=svg('rock')
  if(stage.bell===i)cell.innerHTML=svg('gong')
  board.append(cell)
 }
 dragon=$('#portrait').content.firstElementChild.cloneNode()
 board.append(dragon)
 paint()
}
function paint(){
 const s=current(),n=stage.shards.length
 board.dataset.at=s.at;board.dataset.mask=s.mask
 board.setAttribute('aria-label','Northsail at row '+(Math.floor(s.at/5)+1)+', column '+(s.at%5+1)+'. Bell at row '+(Math.floor(stage.bell/5)+1)+', column '+(stage.bell%5+1)+'.')
 dragon.style.top=Math.floor(s.at/5)*20+'%';dragon.style.left=s.at%5*20+'%'
 const left=[...opt.moves].reverse().find(x=>x==='left'||x==='right')
 dragon.style.transform=left==='left'?'scaleX(-1)':''
 const cells=board.querySelectorAll('.cell')
 cells.forEach((el,i)=>{
   el.classList.toggle('home',i===s.at)
   el.classList.remove('target','trail')
 })
 for(const dir of directions){
  let end=Frost.move(stage,s,dir)
  const btn=$('[data-dir='+dir+']')
  btn.classList.remove('hinted')
  btn.disabled=end===s
  if(end===s)continue
  const d={left:-1,right:1,up:-5,down:5}[dir]
  for(let p=s.at+d;p!==end.at+d;p+=d){
    if(p!==stage.bell&&!stage.shards.includes(p))cells[p].classList.add('trail')
  }
 }
 stage.shards.forEach((pos,i)=>cells[pos].innerHTML=(s.mask&(1<<i))?'':svg('shard'))
 const count=stage.shards.filter((_,i)=>s.mask&(1<<i)).length
 $('#stage').textContent=opt.level===7?localLabel(opt.day):'Bell '+(opt.level+1)+' / 7'
 $('#gems').innerHTML=n?svg('shard')+count+'/'+n:''
 $('#par').textContent='Moves '+opt.moves.length+' · Par '+stage.par
 $('#undo').disabled=$('#reset').disabled=!opt.moves.length
 $('#status').textContent=opt.level===7&&!opt.moves.length?'Daily glide · Collect the crystals and stop on the bell.':home()
}
function modal(header,body,actions){
 panel.innerHTML=header+body+actions+(!available?'<p id="note">Saving is blocked. Keep this page open to play.</p>':'')
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
function complete(){
 const i=opt.level,par=stage.par,total=opt.moves.length
 const daily=i===7,results=daily?opt.results:opt.best,k=daily?opt.day:i
 results[k]=Math.min(results[k]||Infinity,total);opt.moves=[];save()
 const freq=[392,440,493.88,523.25,587.33,659.25,784,880][i]
 chime(freq,1.5);chime(freq*1.5,1.1,.14,.07);chime(freq*2,.85,.28,.05)
 const dayCount=Object.keys(opt.results).length
 const title=daily?'Daily glide':names[i]
 const caption=daily?localLabel(opt.day):'Bell '+(i+1)+' / 7'
 const story=daily?'You’ve cleared '+dayCount+' daily '+(dayCount===1?'lake':'lakes')+'. A new path opens at local midnight.':tales[i]
 modal(svg('gong')+'<small>'+caption+' · '+(par===total?'Perfect glide':'Bell restored')+'</small><h2 id="title">'+title+'</h2>',
  '<p>'+story+'</p><p>Moves '+total+' · Best '+results[k]+' · Par '+par+'</p>',
  '<button id="next">'+(i>=6?'See your voyage':'Next bell')+'</button><button id="again">Play again</button>')
 $('#next').onclick=()=>i>=6?book(true):load(i+1)
 $('#again').onclick=()=>load(i,false,opt.day)
}
function book(finished=false){
 if(lock&&!finished)return
 const perfect=opt.best.filter((n,i)=>n===Frost.levels[i].par).length
 const rows=names.map((title,i)=>{
  const open=!i||opt.best[i-1],best=opt.best[i]
  return '<button class="row'+(i===opt.level?' gold':'')+'" data-stage="'+i+'" '+(open?'':'disabled')+'><span>'+(i+1)+'. '+title+'</span><span>'+(best?(best===Frost.levels[i].par?'★ ':'')+best+' moves':open?'Play':'Locked')+'</span></button>'
 }).join('')
 const d=today(),best=opt.results[d]
 const daily=opt.best[6]?'<button id="daily" class="row"><span>Daily glide · '+localLabel(d)+'</span><span>'+(best?(best===dailyLake(d).par?'★ ':'')+best+' moves':'Play')+'</span></button>':''
 modal('<small>Dragon Isles · Frostspire</small><h2 id="title">'+(finished?'All seven bells':'The Seven Bells')+'</h2>',
  '<p>'+perfect+' / 7 perfect glides'+(finished?' · '+opt.best.reduce((a,b)=>a+b,0)+' best moves':'')+'</p>'+daily+rows,
  '<button id="close">'+(finished?'Glide again':'Back to the ice')+'</button>')
 panel.querySelectorAll('[data-stage]').forEach(el=>el.onclick=()=>load(+el.dataset.stage,+el.dataset.stage===opt.level&&!finished))
 if(daily)$('#daily').onclick=()=>load(7,opt.level===7&&opt.day===today()&&!finished)
 $('#close').onclick=()=>finished?load(0):panel.close()
}
$('#book').onclick=()=>book()
panel.addEventListener('cancel',e=>{if(lock){e.preventDefault();load(opt.level)}})
function glide(dir){
 if(lock||panel.open)return
 const s=current(),next=Frost.move(stage,s,dir)
 if(s===next){$('#status').textContent='Ice blocked that way. Try a lit arrow.';return}
 track.push(next);opt.moves.push(dir)
 if(next.mask!==s.mask){chime(784);chime(1174.66,.4,.10,.055)}
 else chime(293.66+18*(next.at%5),.24,0,.04)
 lock=true;paint()
 const won=Frost.won(stage,next)
 if(!won)save()
 setTimeout(()=>{if(won)complete();else lock=false},still?0:won?390:240)
}
document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>glide(b.dataset.dir))
$('#reset').onclick=()=>{if(!lock)load(opt.level,false,opt.day)}
$('#undo').onclick=()=>{if(!lock&&opt.moves.length){opt.moves.pop();track.pop();save();paint();chime(277)}}
$('#hint').onclick=()=>{
 if(lock)return
 paint()
 const [dir]=Frost.solve(stage,current())
 $('[data-dir='+dir+']').classList.add('hinted')
 board.children[Frost.move(stage,current(),dir).at].classList.add('target')
 $('#status').textContent='Glide '+dir+' to the marked tile.'
}
// Keep Chromium from consuming the first tap after a swipe as a scroll stop.
board.addEventListener("touchmove",e=>{if(e.cancelable)e.preventDefault()},{passive:false})
board.onpointerdown=e=>{if(e.isPrimary&&e.button===0){e.preventDefault();board.setPointerCapture(e.pointerId);swipe=[e.clientX,e.clientY,e.pointerId]}}
board.onpointercancel=()=>{swipe=null}
board.onpointerup=e=>{
 if(!swipe||swipe[2]!==e.pointerId)return
 const dx=e.clientX-swipe[0],dy=e.clientY-swipe[1];swipe=null
 if(Math.max(Math.abs(dx),Math.abs(dy))>13){
  glide(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up')
 }else{
  const tile=document.elementFromPoint(e.clientX,e.clientY)?.closest('.cell')
  if(!tile)return
  const i=+tile.dataset.idx,at=current().at,x=at%5-i%5,y=Math.floor(at/5)-Math.floor(i/5)
  if(!x&&y)glide(y>0?'up':'down')
  else if(!y&&x)glide(x>0?'left':'right')
  else $('#status').textContent='Swipe in a straight line or use the arrows below.'
 }
}
document.addEventListener('keydown',e=>{
 if(panel.open||e.ctrlKey||e.metaKey||e.altKey)return
 const dir=e.key.startsWith('Arrow')?e.key.slice(5).toLowerCase():''
 if(directions.includes(dir)){e.preventDefault();glide(dir)}
 else if(e.key==='z')$('#undo').click()
 else if(e.key==='h')$('#hint').click()
})
if(!still)for(let j=0;j<32;j++){
 const i=document.createElement('i'),size=1+Math.random()*3
 i.style.cssText='left:'+Math.random()*107+'%;width:'+size+'px;height:'+size+'px;animation-duration:'+(6+Math.random()*11)+'s;animation-delay:-'+Math.random()*15+'s'
 $('#snow').append(i)
}
audioIcon();load(opt.level,true)
if(!available)$('#status').textContent='Saving is blocked. Keep this page open. Swipe to reach the bell.'
