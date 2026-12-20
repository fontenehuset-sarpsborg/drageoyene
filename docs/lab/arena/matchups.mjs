// Keep affinities independent from the five elemental mark combos. Each hit
// compares the element of the move with all of the recipient's elements.
import {book} from '../bloodline/book.mjs'

export const strong=1.45, resisted=.76
export const beats=Object.freeze({
 Fire:['Nature'],Nature:['Electric'],Electric:['Water','Dark'],
 Water:['Fire'],Dark:['Smoke'],Smoke:['Nature']
})
export function affinity(move,unit){
 if(move.physical)return 1
 const types=book[unit.id].elements,e=move.element
 const up=types.some(t=>beats[e]?.includes(t))
 const down=types.some(t=>t===e||beats[t]?.includes(e))
 return up===down?1:up?strong:resisted
}

// Primary targets, extra damage and status-only effects can have different
// filters. A match in 'except' always vetoes a match in 'only'.
export function accepts(unit,filter){
 if(!unit?.hp)return false
 if(!filter)return true
 const types=book[unit.id].elements
 return (!filter.only||types.some(t=>filter.only.includes(t)))&&
   !types.some(t=>filter.except?.includes(t))
}

export function recipients(team,except,rule){
 if(!rule)return []
 const choices=team.map((_,i)=>i).filter(i=>i!==except&&accepts(team[i],rule.filter))
 if(rule.mode==='weakest')return choices.sort((a,b)=>team[a].hp-team[b].hp).slice(0,1)
 return choices
}
