// Lessons share the ordinary turn resolver. Read its exports only at runtime
// because the engine also calls evaluateLesson for forecasts and replays.
import {BALANCE as B, DAILY_TEAM, ability, academyOpen, createBattle, damage, dragon, unlocked} from './game.mjs'

export function startLesson(s,id,index){
  const {student,lessons}=B.academy
  if(!Number.isInteger(index)||!lessons[index]||!academyOpen(s))return null
  if(!unlocked(s).some(d=>d.id===id))return null

  const lesson=lessons[index],element=dragon(id).element
  const team=[id]
  if(index===0)team.push(DAILY_TEAM.find(other=>dragon(other).element!==element))

  // A neutral sparring match keeps the exact same route available to every
  // student. Only the second drill faces a real, already charging guardian.
  const opponent=B.dragons.find(d=>d.element===element&&d.id!==id.split('~')[0])
  const stage={...lesson,region:'Academy',foes:[index===1?'star':opponent.id]}
  if(index===1)Object.assign(stage,{boss:0,trait:'root'})
  const b=createBattle(stage,team)
  b.tactical=true
  b.lesson={id,index}
  for(const p of b.players)Object.assign(p,{...student,max:student.hp,focus:lesson.focus})
  if(index===1){
    const boss=b.enemies[0]
    boss.hp=Math.floor(boss.max*B.encounters.threshold)
    b.guardianTurn=B.encounters.guardians.root.window
  }
  return b
}

// Credit the student for an actual effect on a committed move. An incidental
// knockout, credit for a partner's mark or a lingering burn cannot substitute.
export function evaluateLesson(b,move){
  const {index,id}=b.lesson
  const passed=index===0
    ?move.type==='tag'&&b.events.some(e=>e.source===1&&e.combo?.from===dragon(id).element)
    :index===1
      ?move.type==='skill'&&b.events.some(e=>e.interrupted===B.encounters.guardians.root.name)
      :index===2&&move.type==='ultimate'&&b.events.some(e=>e.ability==='ultimate'&&e.hp===0)
  if(passed)b.status='won'
  else if(b.status!=='active'||b.turn>=b.stage.target||(index===2&&b.players[0].ultimateUsed))b.status='lost'
}

export function lessonHint(b){
  const {index,id}=b.lesson
  const p=b.players[0],foe=b.enemies[0]
  if(b.status==='won')return 'Lesson complete!'
  if(b.status==='lost'){
    if(index===0)return 'Build two focus before marking the rival.'
    if(index===1)return 'Use your signature while Briar Cage charges.'
    if(!p.hp)return 'Guard the power strike to stay in the fight.'
    if(!foe.hp)return 'Save the finishing hit for your ultimate.'
    return 'Weaken the rival before your ultimate.'
  }
  if(index===0){
    if(b.p!==0)return 'Switch back to your student.'
    if(foe.mark===dragon(id).element)return p.focus>=B.tag.cost?'Tag Strike with your partner to combine.':'Build one focus to use Tag Strike.'
    if(p.focus<B.abilities.techniqueCost+B.tag.cost)return 'Build two focus with Attack or Guard.'
    return 'Open Abilities and cast your technique.'
  }
  if(index===1)return p.focus<B.skillCost?'Gain one focus with Attack or Guard.':'Cast your signature to break Briar Cage.'
  const hit=Math.round(damage(p,foe,ability(id,'ultimate').scale)*(1+(foe.exposed||0)))
  if(p.focus>=B.abilities.ultimateCost&&foe.hp<=hit)return 'Open Abilities and cast your ultimate.'
  if((b.turn+1)%B.powerInterval===0||foe.hp<=hit)return 'Guard to build focus and protect your HP.'
  return 'Use Attack to weaken the rival.'
}
