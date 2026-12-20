// Combat Lab borrows the campaign resolver. A preview is also a complete,
// isolated next turn, so a confirmed move never needs to be rolled again.
import {BALANCE, act, createBattle, guardHealing} from '../../game.mjs'

export const stages = [
  {name:'Sunrise Run', hint:'Build focus with two attacks, then try an ultimate.',
   region:'Tidehaven', foes:['fern','kite','brook'], hp:123, atk:26, target:9},
  {name:'Coral Strait', hint:'Guard when Reedwing charges Riptide.',
   region:'Mosscrest', foes:['brook','ember','fern'], hp:151, atk:33, target:12, boss:0, trait:'ward'},
  {name:'Thunder Peak', hint:'Switch or tag to stop Nightfall. Guard if you are alone.',
   region:'Northsail', foes:['kite','fern','ember'], hp:205, atk:45, target:15, boss:0, trait:'fury'}
]

const roster = ['ember','brook','fern','kite']
export function start(stageIndex=0, team=['ember','brook','kite']){
  if(!Number.isInteger(stageIndex)||!stages[stageIndex])throw new RangeError('Unknown arena')
  if(!Array.isArray(team)||team.length!==3||new Set(team).size!==3||![...team].every(id=>roster.includes(id)))
    throw new RangeError('Choose three different dragons')
  const levels=Object.fromEntries(team.map(id=>[id,BALANCE.growth[2]]))
  const battle=createBattle(structuredClone(stages[stageIndex]),team,levels)
  battle.tactical=true
  for(const unit of battle.players)unit.focus=1
  return battle
}

const totalHP=units=>units.reduce((sum,u)=>sum+u.hp,0)

export function preview(b,move){
  if(b?.status!=='active'||!move||typeof move.type!=='string')return null
  const {type,index,target,precision}=move
  if(index!==undefined&&!Number.isInteger(index))return null
  const after=structuredClone(b)
  const action={type}
  if(index!==undefined)action.index=index
  if(target!==undefined)action.target=target
  if(precision!==undefined)action.precision=precision
  if(!act(after,action))return null

  // The last target HP event includes both tag hits and any burn tick. A KO
  // can already have moved after.e to an entirely different opponent.
  const foe=b.enemies[target??b.e]
  let damage=0,combo=null
  const incoming=b.players[type==='tag'||type==='switch'?index:b.p]
  let heal=type==='guard'?Math.min(guardHealing(incoming),incoming.max-incoming.hp):0
  for(const event of after.events){
    if(event.target==='enemy')damage=foe.hp-event.hp
    if(event.combo)combo=event.combo.name
    // Heal events report HP before the counter. A guard can also break a
    // charge, in which case the second notification repeats the same HP.
    if(event.target==='player'&&event.type==='heal'&&Number.isFinite(event.hp))
      heal=Math.max(heal,event.hp-incoming.hp)
  }
  const procs=after.traitEvents||[]
  for(const proc of procs)if(!proc.rival&&proc.heal)heal+=proc.heal
  const traits=[...new Set(procs.map(p=>p.name))]
  // Use the actual HP loss even when the displayed counter would overkill.
  const counter=totalHP(b.players)+heal-totalHP(after.players)
  return {after,damage,counter,heal,combo,traits}
}
