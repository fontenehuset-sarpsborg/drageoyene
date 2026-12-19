// Windfarers • live milestones shared by care and the profile.
import {BALANCE as B,ageAt,mastery,masterGoal} from './game.mjs'
import {serving} from './care.mjs'

export const ages=['Hatchling','Young','Adult']
export const pointAt=level=>B.mastery.pointLevels.includes(level)
export const growthBonus=level=>pointAt(level)?' · +1 skill point':''

export function growthTrack(save,id){
 const {level,done,max}=serving(save,id)
 const stage=ageAt(level),nextAge=B.growth[stage+1]
 const skill=B.mastery.pointLevels.find(n=>n>level)
 const progress=max?100:100*(level-1+done/B.care.meals)/(B.maxLevel-1)
 const next=[nextAge?ages[stage+1]+' at '+nextAge:'',skill?'Skill point at '+skill:''].filter(Boolean).join(' · ')
 const nodes=[...B.growth,B.maxLevel].map((n,i)=>
   '<span class="growthStop '+(level>=n?'reached':'')+'" style="left:'+100*(n-1)/(B.maxLevel-1)+'%"><i></i><b>'+n+'</b></span>'
 ).join('')
 const free=mastery(save,id).free
 return '<section class="growthTrack" aria-label="Dragon growth"><div class="growthTitle"><b>Level '+level+' / '+B.maxLevel+'</b>'+
  '<span>'+(free?free+' skill '+(free===1?'point':'points')+' to spend':ages[stage])+'</span></div>'+
  '<div class="growthRail" aria-hidden="true"><div style="width:'+progress+'%"></div>'+nodes+'</div>'+
  '<div class="growthNext">'+(max?'Max level reached':next)+'</div></section>'
}

export function masterObjective(b){
 return '<p class="masterGoal">'+(masterGoal(b)?'★ ':'☆ ')+B.progression.goals[b.stage.goal]+'</p>'
}
