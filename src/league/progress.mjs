import {start,preview,ids} from '../../docs/lab/arena/rules.mjs'
import {chapters,trials,earned} from './routes.mjs'

export const week=7*86400000
export const starter=['brook','voltclaw','ember']
export const gate=12
export const route=chapters.flatMap(c=>c.matches)
export const matches=[...route,...trials]
export const matchById=new Map(matches.map(m=>[m.id,m]))
const trialByHero=new Map(trials.map(m=>[m.hero,m]))
const number=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max
export const trio=team=>Array.isArray(team)&&team.length===3&&new Set(team).size===3&&[...team].every(id=>ids.includes(id))
export const mask=id=>ids.includes(id)?1<<ids.indexOf(id):0
export const countStars=bits=>Number(!!(bits&1))+Number(!!(bits&2))+Number(!!(bits&4))
export const marks=bits=>[1,2,4].map(b=>!!(bits&b))
export function totals(league,list=matches){
 let stars=0,wins=0
 for(const m of list){
   const bits=league.records[m.id]?.bits||0
   if(bits&1)wins++
   stars+=countStars(bits)
 }
 return {stars,wins}
}
export function badge(league,id){
 const trial=trialByHero.get(id)
 if(!trial||!league?.records?.[trial.id]?.bits)return null
 const count=matches.filter(m=>league.records[m.id]?.actors&mask(id)).length
 const rank=count>=36?3:count>=18?2:count>=6?1:0
 return {count,rank,name:['Bronze','Silver','Gold','Crown'][rank],next:[6,18,36,null][rank]}
}
function unlock(league,now){
 // Week 1 begins at this player's first visit. The calendar is a catch-up
 // mechanism only. Completing a chapter can immediately reveal another.
 const days=Math.max(0,now-league.since)
 league.open=Math.min(chapters.length,Math.max(league.open,1+Math.floor(days/week)))
 while(league.open<chapters.length){
   const list=chapters[league.open-1].matches
   const {wins,stars}=totals(league,list)
   if(wins<list.length||stars<gate)break
   league.open++
 }
 return league
}
export function openLeague(save,now=Date.now()){
 const raw=save.skyLeague,known=number(raw?.since,0,8640000000000000)
 const league={since:known?raw.since:now,open:known&&number(raw.open,1,chapters.length)?raw.open:1,
   records:{},team:trio(raw?.team)?[...raw.team]:[...starter],crest:null}
 // Whitelist IDs and small integers. Never store move logs or iframe input.
 for(const match of matches){
   const entry=raw?.records?.[match.id]
   if(!entry||!number(entry.best,1,30)||!number(entry.bits,1,7)||!(entry.bits&1))continue
   const actors=number(entry.actors,1,(1<<ids.length)-1)?entry.actors:0
   if(match.hero&&!(actors&mask(match.hero)))continue
   league.records[match.id]={bits:entry.bits,best:entry.best,actors}
 }
 if(badge(league,raw?.crest))league.crest=raw.crest
 save.skyLeague=unlock(league,now)
 return league
}
export function available(league,match){
 const item=matchById.get(match?.id)
 if(!item)return false
 if(item.hero)return true
 for(const chapter of chapters.slice(0,league.open)){
   const index=chapter.matches.indexOf(item)
   if(index>=0)return index===0||!!league.records[chapter.matches[index-1].id]
 }
 return false
}
export function equip(save,id){
 const league=save.skyLeague
 if(!league||(id!==null&&!badge(league,id)))return false
 league.crest=id
 return true
}
export function teamFor(league,match){
 const team=[...league.team]
 if(match.hero&&!team.includes(match.hero))team.unshift(match.hero)
 return team.slice(0,3)
}

// Re-run player decisions, including the deterministic counters. Ignore any
// claimed scores, HP, rewards or victory text sent by the renderer.
export function replay(match,team,moves){
 if(!trio(team)||match.hero&&!team.includes(match.hero)||!Array.isArray(moves)||!number(moves.length,1,30))return null
 let s=start(team,match.arena,match.foes),actors=0
 const history=[]
 for(const a of moves){
   if(!a||typeof a!=='object'||!number(a.actor,0,2)||!number(a.target,0,2)||typeof a.move!=='string')return null
   const plan=preview(s,{actor:a.actor,target:a.target,move:a.move,targetSide:a.targetSide})
   if(!plan)return null
   actors|=mask(team[a.actor])
   s=plan.after
   history.push({turn:s.turn,beats:plan.beats})
 }
 if(s.winner===null)return null
 const used=!match.hero||!!(actors&mask(match.hero))
 if(s.winner!==0||!used)return {won:false,stars:marks(0),message:s.winner===0?'Let the featured dragon act to earn its crest.':'Try again · No progress lost'}
 const goals=earned(match,history,s)
 return {won:true,actors,turns:s.turn,bits:1|(goals[0]?2:0)|(goals[1]?4:0)}
}

export function settle(save,id,team,moves,now=Date.now()){
 const match=matchById.get(id)
 if(!match)return null
 const league=openLeague({...save},now)
 if(!available(league,match))return null
 const run=replay(match,team,moves)
 if(!run?.won)return run
 const prev=league.records[id],oldOpen=league.open
 const leveled=[]
 const ranks=team.map(key=>badge(league,key)?.rank??-1)
 const entry={bits:run.bits|(prev?.bits||0),best:Math.min(run.turns,prev?.best??31),actors:run.actors|(prev?.actors||0)}
 league.records[id]=entry
 for(const [i,key] of team.entries()){
   const crest=badge(league,key)
   if(crest&&crest.rank>ranks[i])leveled.push(crest.name)
 }
 unlock(league,now)
 if(!prev&&match.hero&&!league.crest)league.crest=match.hero
 save.skyLeague=league
 const gained=countStars(entry.bits)-countStars(prev?.bits)
 const message=league.open>oldOpen?'Chapter '+league.open+' open!':
   leveled.length?leveled[0]+' crest earned!':
   gained?'+'+gained+' star'+(gained===1?'':'s')+' · Sky League':
   entry.best<prev?.best?'New best · '+entry.best+' turns':'Best · '+entry.best+' turns'
 return {won:true,stars:marks(entry.bits),message}
}
