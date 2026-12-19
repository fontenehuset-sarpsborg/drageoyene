// Input and animation live together. Score the marker the player actually saw,
// so a dropped frame cannot turn a visible bullseye into a miss.
import {BALANCE as B,timingGrade} from './game.mjs'

export const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
let current=null

export function clearCast(){
 if(!current)return
 const {frame,deadline,button,controls,log,prior,formation}=current
 current=null
 cancelAnimationFrame(frame)
 clearTimeout(deadline)
 button.remove()
 controls.inert=false
 formation.inert=false
 log.innerHTML=prior
}

export function chargeSkill(battle,index,skill,kind,commit){
 if(current)return
 const cfg=B.precision
 const center=cfg.centers[(battle.turn+index+battle.p)%cfg.centers.length]
 const controls=document.querySelector('.combat .actions')
 const formation=document.querySelector('.combat .formation')
 const log=document.querySelector('.combat .battle-log')
 const prior=log.innerHTML
 const button=document.createElement('button')
 button.type='button'
 button.className='precision'
 button.dataset.action='release'
 button.setAttribute('aria-label','Release '+skill+' when the marker reaches gold')
 button.innerHTML='<span class="aimTrack"><i class="aimGood"></i><i class="aimGold"></i><i class="needle"></i></span><strong>Strike!</strong>'
 const rail=button.querySelector('.aimTrack')
 const needle=button.querySelector('.needle')
 rail.style.setProperty('--center',center*100+'%')
 rail.style.setProperty('--zone',cfg.goodRadius*200+'%')
 rail.style.setProperty('--sweet',cfg.perfectRadius*200+'%')
 log.innerHTML='<b>'+skill+' · '+kind+'</b> · Tap on gold for +'+Math.round(100*(cfg.perfect-1))+'%'
 // Keep the combatants and Pause visible while locking the uncommitted move.
 controls.inert=true
 formation.inert=true
 button.style.height=controls.offsetHeight+'px'
 controls.after(button)
 button.focus({preventScroll:true})
 const session={button,controls,formation,log,prior,position:0}
 current=session
 const release=(auto=false)=>{
   if(current!==session)return
   const grade=auto?null:timingGrade(session.position,center)
   clearCast()
   commit(grade)
 }
 button.addEventListener('click',()=>release())
 let start
 function tick(now){
   if(current!==session)return
   start??=now
   session.position=(now-start)/cfg.sweepMs
   if(session.position>=1){release(true);return}
   needle.style.left=session.position*100+'%'
   session.frame=requestAnimationFrame(tick)
 }
 session.frame=requestAnimationFrame(tick)
 session.deadline=setTimeout(()=>release(true),cfg.sweepMs+100)
}
