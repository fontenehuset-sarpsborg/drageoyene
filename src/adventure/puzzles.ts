import {allQuests as quests,puzzleState} from './story.mjs'

type Options={id:string,low:boolean,muted:boolean,finish:(answers:any)=>void,leave:()=>void}
const voices=['Sun','Leaf','Rain','Moon','Star']
const colors=['#ffab29','#72d951','#2adbfd','#c5a1ff','#ff6685']
const scores=[392,494,587,740,880]
const copy={
 mirrors:['Sun mirrors','Tap mirrors to turn the beam. Light every gem and reach the star.','The star shines!'],
 echo:['Echo bells','Repeat the tune from left to right. A bell can ring twice.','The melody rings true!'],
 order:['Rune stones','Tap the stones in the order these clues describe.','The last rune glows!'],
 water:['River channels','Tap to turn the channels. Lead water through every tile to the flower.','The stream reaches the flower!'],
 lights:['River lanterns','Light every lantern. A tap flips it and its neighbours up, down, left and right.','Every lantern is shining!']
}
const shapes=[
 '<circle r="10"/><path d="M0 -13V-20M0 13V20M-13 0H-20M13 0H20M10 -10L14 -14M-10 10L-14 14M10 10L14 14M-10 -10L-14 -14" stroke="currentColor" stroke-width="4"/>',
 '<path d="M-12 14Q-28 -9 17 -18Q23 16 -8 16L7 -7Z"/>',
 '<path d="M0 -20C-8 -8 -16 -4 -16 5C-16 23 16 23 16 5Q16 -3 0 -20Z"/><path fill="#fff" d="M-6 -3Q-10 7 -1 11Q-14 11 -6 -3Z"/>',
 '<path d="M6 -18C-23 -22 -27 17 -4 19Q12 21 19 6C2 16 -16 -7 6 -18ZM10 -14L12 -8L18 -6L12 -4L10 2L8 -4L2 -6L8 -8Z"/>',
 '<path d="M0 -20L6 -7L20 -5L10 5L12 19L0 12L-12 19L-10 5L-20 -5L-6 -7Z"/>'
]
function rune(i:number,x=24,y=24,scale=1){
 return `<g transform="translate(${x} ${y}) scale(${scale})" color="${colors[i]}" fill="currentColor" stroke-linecap="round">${shapes[i]}</g>`
}
const icon=(d:string)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="#fff2bd" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const closeIcon=icon('M20 12H4M12 4L4 12L12 20')
const clueIcon=icon('M9 18H15M10 22H14M9 14C9 12 5 12 5 8A7 6 0 0 1 19 8C19 12 15 12 15 14')
const replay=icon('M3 12C5 18 9 18 9 14V6L19 4V12C19 16 15 16 13 13L19 12M9 14L3 12')
const resetIcon=icon('M4 3V10H11M4 10A8.5 8.5 0 1 1 6 18')
let sequence=0
function palette(key:string){
 const grad=(id:string,...inks:string[])=>`<linearGradient id="${key+id}" x2="0" y2="1">${inks.map((c,i)=>`<stop stop-color="${c}" offset="${i/(inks.length-1)}"/>`).join('')}</linearGradient>`
 return `<svg class="pqDefs" viewBox="0 0 1 1" width="0" height="0" aria-hidden="true"><defs>
  ${grad('gold','#ffffa4','#ffa437','#e6691a','#ffc052')}
  ${grad('silver','#d4f9ff','#7eacca','#38578c','#81b0bc')}
  ${grad('lamp','#fffce1','#ffef72','#ffa20c')}
  ${grad('gem','#baffff','#49faff','#0093ec')}
 </defs></svg>`
}
function stone(i:number,bell:boolean,k:string){
 const brass=`url(#${k}gold)`
 const base=bell?
 `<circle cx="40" cy="14" r="9" fill="none" stroke="${brass}" stroke-width="6"/>
  <circle cx="40" cy="70" r="8" fill="${brass}"/>
  <path fill="${brass}" d="M7 66C22 50 7 15 40 15C73 15 58 50 73 66Z"/>
  <path fill="#ffc55d" d="M15 58Q40 52 65 58Q73 57 75 68Q40 77 5 68Q5 58 15 58Z"/>
  <path fill="none" stroke="#fff3a2" stroke-width="3.4" d="M13 62Q40 57 67 62"/>`:
 `<path fill="url(#${k}silver)" d="M6 61L10 22L24 9L52 5L68 18L74 61L63 73L20 75Z"/>
  <path fill="#39477a" stroke="none" d="M8 56L29 65L71 53L70 63L60 71L18 72Z"/>
  <path d="M18 19L28 12L47 10" stroke="#fff8cb" stroke-width="3"/>`
 return `<svg viewBox="0 0 80 80" aria-hidden="true"><g stroke="#112540" stroke-linejoin="round" stroke-width="3.4">${base}
  <circle cx="40" cy="39" r="21" fill="#142a4c" stroke="${brass}" stroke-width="2.9"/></g>${rune(i,40,39,.82)}</svg><span>${voices[i]}</span>`
}
function lamp(on:boolean,k:string){
 const metal=`url(#${k}${on?'gold':'silver'})`
 return `<svg viewBox="0 0 72 72" aria-hidden="true"><g stroke="#12203c" stroke-width="3" stroke-linejoin="round">
   <circle cx="36" cy="13" r="8" fill="none" stroke="${metal}" stroke-width="4"/>
   <path fill="${on?'url(#'+k+'lamp)':'#153455'}" d="M15 26L22 55L36 61L50 55L57 26Z"/>
   <path fill="${metal}" d="M11 26L23 17L36 14L49 17L61 26Q36 31 11 26ZM22 54Q36 58 50 54L53 61Q36 68 19 61Z"/>
   <path stroke="${metal}" fill="none" stroke-width="3.3" d="M19 28L24 53M53 28L48 53"/>
   <path fill="${on?'#fff':'#7599ab'}" stroke="none" d="${on?'M36 27L40 38L48 41L40 44L36 55L32 44L24 41L32 38Z':'M44 34Q32 37 40 46Q42 48 46 46Q34 56 28 44Q24 32 37 32Z'}"/>
  </g></svg>`
}
function pipe(mask:number,wet:boolean){
 const straight=mask===5||mask===10
 const angle=({3:0,6:90,12:180,9:270,5:0,10:90})[mask]
 const line=straight?'M35 -2V72':'M35 -2V17Q35 35 53 35H72'
 return `<svg viewBox="0 0 70 70" preserveAspectRatio="none" aria-hidden="true">
   <g fill="none" transform="rotate(${angle} 35 35)">
    <path d="${line}" stroke="#c99855" stroke-width="32"/>
    <path d="${line}" stroke="#0b1c35" stroke-width="27"/>
    <path d="${line}" stroke="${wet?'#15b9ff':'#3f5973'}" stroke-width="21"/>
    <path d="${line}" stroke="${wet?'#74fff4':'#70959d'}" stroke-width="${wet?12:4}"/>
    ${wet?'<path d="'+line+'" stroke="#dbffff" stroke-width="3" stroke-dasharray="10 13" stroke-linecap="round"/>':''}
   </g>
   <path d="M8 12V8H12M58 62H62V58" fill="none" stroke="#adcbc4" stroke-width="2" opacity=".64"/>
  </svg>`
}
function port(inlet:boolean,col:number,count:number){
 return `<div class="pqPort ${inlet?'pqSpring':'pqFlower'}" style="left:${(col+.5)*100/count}%">
   <svg viewBox="0 0 48 48" aria-label="${inlet?'Spring':'Flower'}" role="img">${inlet?rune(2):'<path fill="#ff9491" d="M17 14C12 -2 36 -2 31 14C49 8 51 32 35 29C49 45 26 53 24 35C21 53 0 44 13 29C-4 32 -1 8 17 14Z"/><circle cx="24" cy="23" r="9" fill="#ffe473"/>'}</svg>
 </div>`
}

// A ray uses the same compass bits as the channel tiles. Each segment
// touches its neighbours at the exact midpoint of the shared edge.
function sunTile(mask:number,face:number,gem:boolean,k:string){
 const edges=['36 -2','74 36','36 74','-2 36']
 const ray=edges.map((point,d)=>mask&(1<<d)?'M36 36L'+point:'').join('')
 const beam=mask?`<g stroke-linecap="round" fill="none">
    <path d="${ray}" stroke="#f8ad34" stroke-width="16" opacity=".45"/>
    <path d="${ray}" stroke="#ffb32c" stroke-width="9"/>
    <path d="${ray}" stroke="#fff9a7" stroke-width="5"/>
    <path d="${ray}" stroke="white" stroke-width="2"/>
  </g>`:''
 const metal='url(#'+k+'gold)',silver='url(#'+k+'silver)'
 const glass=face?`<g transform="rotate(${face===1?-45:45} 36 36)">
   <rect x="7" y="27" width="58" height="18" rx="6" fill="${metal}" stroke="#09213b" stroke-width="2"/>
   <rect x="10" y="30" width="52" height="12" rx="4" fill="url(#${k}gem)" stroke="#023461" stroke-width="2"/>
   <path stroke="white" stroke-width="2" d="M14 33H58"/>
   <path fill="#ebffff" opacity=".78" d="M21 31h7l-7 10h-7zm32 0h5l-7 10h-5z"/>
   <circle cx="36" cy="36" r="4" fill="#fff4b0" stroke="#985217"/>
  </g>`:gem?`<path d="M36 11 57 36 36 61 15 36Z" fill="${mask?metal:silver}" stroke="#09213b" stroke-width="3"/>
   <path fill="${mask?'#ffed75':'#78cce2'}" d="M36 17 51 36 36 55 21 36Z"/>
   <path fill="${mask?'#f59024':'#19689e'}" d="M21 36H51L36 55Z"/>
   <path fill="${mask?'#fff':'#d5fbff'}" d="M36 17 43 36 36 55 29 36Z"/>
   ${mask?'<path d="M51 6 54 15 63 18 54 21 51 30 48 21 39 18 48 15Z" fill="#fffbd7"/>':''}`:
   mask?'':'<circle cx="36" cy="36" r="3" fill="#507690"/>'
 return `<svg viewBox="0 0 72 72" preserveAspectRatio="none" aria-hidden="true">${beam}${glass}</svg>`
}
function sunPort(inlet:boolean,row:number){
 return `<div class="pqSunPort ${inlet?'pqSun':'pqStar'}" style="--row:${row}">
   <svg viewBox="0 0 48 48" aria-label="${inlet?'Sunlight from left':'Star on right'}, row ${row+1}" role="img">${rune(inlet?0:4)}</svg>
 </div>`
}

// Only start audio after a gesture. The written names, symbols and repeatable
// visual sequence remain available when muted or when Web Audio is absent.
function melody(muted:boolean){
 let audio:AudioContext|undefined
 function note(i:number){
   if(muted||document.hidden)return
   try{
     audio??=new AudioContext()
     if(audio.state==='suspended')void audio.resume().catch(()=>{})
     const t=audio.currentTime
     for(const overtone of [1,2.01]){
       const osc=audio.createOscillator(),env=audio.createGain()
       osc.frequency.value=(scores[i]||294)*overtone
       env.gain.value=0
       env.gain.linearRampToValueAtTime(.076/overtone,t+.009)
       env.gain.exponentialRampToValueAtTime(.0001,t+.47/overtone)
       osc.connect(env).connect(audio.destination)
       osc.start();osc.stop(t+.49/overtone)
     }
   }catch{}
 }
 return {note,dispose(){if(audio&&audio.state!=='closed')void audio.close().catch(()=>{})}}
}

export function mountPuzzle(root:HTMLElement,opts:Options):()=>void{
 const {id,low,muted}=opts,q=quests[id]
 if(!q?.puzzle)throw new Error('Unknown puzzle')
 const p=q.puzzle,type=p.type,echo=type==='echo',order=type==='order',water=type==='water',mirrors=type==='mirrors'
 const [label,directions,success]=copy[type]
 const k='puzzle'+(++sequence)+'-',audio=melody(muted)
 const total=mirrors?p.gems.length+1:p.path?.length??p.notes?.length??9
 const count=echo?4:order?total:p.width||3
 const pieces=mirrors?12:(echo||order)?count:total
 const initial=puzzleState(id)
 const scene=document.createElement('section')
 scene.className='advPuzzle pq-'+type
 scene.dataset.puzzleId=id
 scene.dataset.low=String(low)
 scene.style.setProperty('--cols',String(count))
 const slots=echo||order?`<div class="pqSequence" role="group" aria-label="Your sequence">${p.notes.map(()=>'<span role="img"></span>').join('')}</div>`:''
 const ports=mirrors?sunPort(true,p.start/count)+sunPort(false,Math.floor(p.end/count)):water?port(true,initial.start%count,count)+port(false,initial.end%count,count):''
 const board=Array.from({length:pieces},(_,i)=>{
   if(mirrors&&!p.angles[i])return '<span class="pqCrystal" data-cell="'+i+'"></span>'
   return `<button data-piece="${i}">${echo||order?stone(i,echo,k):''}</button>`
 }).join('')
 scene.innerHTML=`${palette(k)}
  <div class="pqHeader">
   <button data-puzzle="back" aria-label="Back to quest">${closeIcon}</button>
   <div><small>${label}</small><h2>${q.title}</h2></div>
   <button data-puzzle="clue" aria-pressed="false" aria-label="Show next clue">${clueIcon}<span>Clue</span></button>
  </div>
  <div class="pqMain">
   <div class="pqCard">
    <h3>${q.objective}</h3>
    ${order?'<ol>'+p.clues.map((v:string)=>'<li>'+v+'</li>').join('')+'</ol>':'<p>'+directions+'</p>'}
    ${slots}
    <div class="pqGuide"><span class="pqStatus" role="status" aria-live="polite"></span><b class="pqTotal"></b></div>
   </div>
   <div class="pqStage">
    <div class="pqBoard" role="group" aria-label="${label}">${ports}${board}</div>
   </div>
  </div>
  <div class="pqFoot">
   <button data-puzzle="reset" aria-label="Reset puzzle">${resetIcon}Reset</button>
   ${echo?'<button data-puzzle="replay" class="pqGold">'+replay+'Replay</button>':''}
   <button data-puzzle="finish" class="pqGold" hidden>Continue</button>
  </div>`
 root.replaceChildren(scene)
 const button=(action:string)=>scene.querySelector<HTMLButtonElement>('[data-puzzle="'+action+'"]')!
 const tiles=Array.from(scene.querySelectorAll<HTMLButtonElement>('[data-piece]'))
 const crystals=Array.from(scene.querySelectorAll<HTMLElement>('[data-cell]'))
 const notes=Array.from(scene.querySelectorAll<HTMLElement>('.pqSequence span'))
 const desc=scene.querySelector<HTMLElement>('.pqStatus')!
 const meter=scene.querySelector<HTMLElement>('.pqTotal')!
 const names=['north','east','south','west']
 let answers:number[]=[],status=initial,clue=false,closed=false,exited=false,watch=-1
 let timer:number|undefined
 function cancel(){
   window.clearTimeout(timer)
   watch=-1
 }
 function show(feedback=''){
   const {done,next}=status
   scene.dataset.solved=String(done)
   button('finish').hidden=!done
   button('reset').hidden=done
   button('clue').disabled=done
   button('clue').setAttribute('aria-pressed',String(clue&&!done))
   if(echo)button('replay').hidden=done
   const number=mirrors?status.count+Number(status.exit):water?status.wet.size:status.lit?status.lit.filter(Boolean).length:answers.length
   meter.textContent=number+' / '+total
   const prompt=mirrors?(status.count===p.gems.length?'Aim for the star':status.exit?'Light the missing gems':'Follow the sunbeam'):echo?'Your turn · Tap a bell':order?'Tap the next stone':water?'Turn a tile clockwise':
     answers.length?'Light every lamp':'Tap a lantern to begin'
   const location='Row '+(1+Math.floor(next/count))+', column '+(1+next%count)
   const help=echo||order?'Next · '+voices[next]:location
   desc.textContent=done?success:feedback||(clue?help:prompt)
   if(mirrors){
     scene.dataset.star=String(status.exit)
     for(const b of crystals){
       const i=Number(b.dataset.cell),gem=p.gems.includes(i)
       b.innerHTML=sunTile(status.rays[i],0,gem,k)
       if(gem){
         b.setAttribute('role','img')
         b.setAttribute('aria-label','Gem at row '+(1+Math.floor(i/count))+', column '+(1+i%count)+(status.rays[i]?', lit':', unlit'))
       }
     }
   }
   for(const b of tiles){
     const i=Number(b.dataset.piece)
     const marked=!done&&(watch>=0?i===p.notes[watch]:clue&&i===next)
     b.classList.toggle('pqMark',marked)
     b.disabled=done||(order&&answers.includes(i))
     if(mirrors){
       b.innerHTML=sunTile(status.rays[i],status.faces[i],false,k)
       b.setAttribute('aria-label','Mirror at row '+(1+Math.floor(i/count))+', column '+(1+i%count)+
        (status.faces[i]===1?', rising right':', falling right')+(status.rays[i]?', lit':', dark')+'. Flip mirror')
     }else if(water){
       const mask=status.tiles[i],wet=status.wet.has(i)
       b.innerHTML=pipe(mask,wet)
       b.setAttribute('aria-label','Row '+(Math.floor(i/count)+1)+', column '+(i%count+1)+
        (i===status.start?', spring':i===status.end?', flower':'')+(wet?', flowing':', dry')+
        ', '+names.filter((_,j)=>mask&(1<<j)).join(' to ')+'. Turn clockwise')
     }else if(status.lit){
       b.innerHTML=lamp(status.lit[i],k)
       b.setAttribute('aria-pressed',String(status.lit[i]))
       b.setAttribute('aria-label','Lamp '+(i+1)+(status.lit[i]?' · On':' · Off'))
       b.classList.toggle('pqLit',status.lit[i])
     }else b.setAttribute('aria-label',voices[i]+(echo?' bell':' stone'))
   }
   for(const [i,slot] of notes.entries()){
     const given=i<answers.length
     const preview=echo&&((low)||(watch>=0&&i<=watch))
     const value=given?answers[i]:preview?p.notes[i]:-1
     slot.className=given?'placed':preview?'heard':''
     slot.innerHTML=value===-1?String(i+1):`<svg aria-hidden="true" viewBox="0 0 48 48">${rune(value)}</svg>`
     slot.setAttribute('aria-label',(i+1)+' · '+(value<0?'empty':voices[value]))
   }
 }
 function listen(first=false){
   cancel()
   const play=!first||navigator.userActivation?.isActive
   if(low&&first&&(!play||muted)){show('Follow the symbols');return}
   function chime(i:number){
     if(closed||exited)return
     if(i===total){cancel();show();return}
     watch=i
     show((i+1)+' · '+voices[p.notes[i]])
     if(play)audio.note(p.notes[i])
     timer=window.setTimeout(()=>chime(i+1),720)
   }
   chime(0)
 }
 function act(i:number){
   if(status.done)return
   cancel()
   const candidate=[...answers,i]
   const updated=puzzleState(id,candidate)
   if(!updated||updated.match===false){
     show('Try again · '+(clue?voices[status.next]:'Same step'))
     audio.note(-1)
     return
   }
   // Turns commute. Fold whole turns and paired switches away so even a
   // long session submits a small replay that the host can check itself.
   if(water||mirrors||status.lit){
     const period=water&&![5,10].includes(status.tiles[i])?4:2
     answers=candidate.filter(n=>n===i).length===period?answers.filter(n=>n!==i):candidate
   }else answers=candidate
   status=updated
   audio.note((water||mirrors||status.lit)?i%5:i)
   show()
   if(status.done)button('finish').focus({preventScroll:true})
 }
 function end(passed=false){
   if(exited||closed)return
   exited=true;cancel()
   if(passed)opts.finish([...answers])
   else opts.leave()
 }
 function click(e:MouseEvent){
   const b=(e.target as HTMLElement).closest<HTMLButtonElement>('button')
   if(closed||exited||!b||b.disabled)return
   const a=b.dataset.puzzle
   if(a==='back')return end()
   if(a==='finish'&&status.done)return end(true)
   if(status.done)return
   if(a==='clue'){cancel();clue=!clue;show();return}
   if(a==='reset'){cancel();answers=[];status=initial;if(echo)listen();else show();return}
   if(a==='replay'){listen();return}
   if(b.dataset.piece!==undefined)act(Number(b.dataset.piece))
 }
 function escape(e:KeyboardEvent){
   if(e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();end()}
 }
 scene.addEventListener('click',click)
 scene.addEventListener('keydown',escape)
 button('back').focus({preventScroll:true})
 if(echo)listen(true)
 else show()
 return ()=>{
   if(closed)return
   closed=true;cancel()
   scene.removeEventListener('click',click)
   scene.removeEventListener('keydown',escape)
   scene.remove();audio.dispose()
 }
}

