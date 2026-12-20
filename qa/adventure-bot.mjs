// A forecast-only player for browser tests and deterministic balance sweeps.
// Never skip a turn, change a result, grant experience or peek past the reply.
import {allMoves,legal,preview} from '../src/adventure/combat.mjs'

function value(units){
  let score=0
  for(const u of units){
    if(!u.hp)continue
    const damageOverTime=(u.burn||0)*(u.ticks||0)+(u.poison||0)*(u.poisonTicks||0)
    const exposure=(u.freeze?11:0)+(u.haze?4:0)+(u.mark?8:0)
    const cover=(u.dodge?9:0)+(u.ward||0)*.13+(u.veil||0)*.07+(u.thorns||0)*.4
    // A near knockout is useful even before the opponent misses its next turn.
    const wounded=u.hp<u.max*.25?8:0
    score+=u.hp+18+u.attack*.47+u.focus*5+cover-wounded-exposure-Math.min(u.hp,damageOverTime*.66)
  }
  return score
}

export function choose(s){
  if(s.winner!==null)return null
  // An HP lead still draws at the 30-turn cap. Gradually prefer closing
  // the fight over taking yet another safe healing turn.
  const safety=Math.max(.18,.94-Math.max(0,s.turn-15)*.08)
  let pick=null,best=-Infinity
  for(let actor=0;actor<3;actor++)for(let target=0;target<3;target++)for(const move of allMoves){
    const action={actor,move,target}
    if(!legal(s,action))continue
    const next=preview(s,action).after
    const score=value(next.teams[0])*safety-value(next.teams[1])+
      (next.winner===0?10000:next.winner===1?-10000:0)
    if(score>best){best=score;pick=action}
  }
  return pick
}
