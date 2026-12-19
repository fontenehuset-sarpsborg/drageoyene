// One team tactic, one ability and one challenge each Monday. The pools
// rotate together over twelve weeks. No expedition needs to be unlocked.
export const WEEK_BALANCE={
  xp:10,
  pools:[
    [
      {id:'guard',title:'Stand firm',description:'Use Guard and win.',moves:['guard']},
      {id:'switch',title:'Fresh wings',description:'Switch dragons and win.',moves:['switch']},
      {id:'tag',title:'Wingmates',description:'Use a Tag Strike and win.',moves:['tag']}
    ],
    [
      {id:'technique',title:'First spark',description:'Cast a technique and win.',moves:['technique']},
      {id:'skill',title:'Signature style',description:'Use a signature attack and win.',moves:['skill']},
      {id:'ultimate',title:'At full power',description:'Cast an ultimate and win.',moves:['ultimate']}
    ],
    [
      {id:'relay',title:'Pass the torch',description:'Use both a technique and a Tag Strike to win.',moves:['technique','tag']},
      {id:'closing',title:'Closing flourish',description:'Make a signature or ultimate your winning move.',finish:['skill','ultimate']},
      {id:'handoff',title:'Changing tides',description:'Switch dragons and use a signature attack to win.',moves:['switch','skill']},
      {id:'safe',title:'Safe passage',description:'Use Guard and win with all three dragons alive.',moves:['guard'],survive:true}
    ]
  ]
}

const weekMs=7*24*60*60*1000
const firstMonday=Date.UTC(1970,0,5)

function rotation(s,now){
  const saved=s?.journey?.week
  const date=typeof saved?.key==='string'&&/^\d{4}-\d\d-\d\d$/.test(saved.key)?Date.parse(saved.key):NaN
  const previous=(date-firstMonday)/weekMs
  const current=Math.floor((now-firstMonday)/weekMs)
  // Moving a clock backwards must not reopen previously paid challenges.
  const valid=Number.isInteger(previous)&&new Date(date).toISOString().slice(0,10)===saved.key
  const n=valid?Math.max(current,previous):current
  const start=firstMonday+n*weekMs
  const key=new Date(start).toISOString().slice(0,10)
  const done=saved?.key===key&&Array.isArray(saved.done)?saved.done:[]
  const goals=WEEK_BALANCE.pools.map(pool=>pool[(n%pool.length+pool.length)%pool.length])
  return {key,endsAt:start+weekMs,goals,done,rollback:n>current}
}

export function weekly(s,now=Date.now()){
  const {key,endsAt,goals,done}=rotation(s,now)
  return {key,endsAt,tasks:goals.map(({id,title,description})=>{
    const complete=done.includes(id)
    return {id,title,description,progress:Number(complete),goal:1,done:complete,xp:WEEK_BALANCE.xp}
  })}
}

// The caller supplies the finished campaign battle, including replays. Only
// committed moves count. A failed cast or a forecast never enters moves.
export function recordWeek(s,battle,index,now=Date.now()){
  if(!Number.isInteger(index)||index<0||(index>0&&!s.clears?.[index-1]))return 0
  if(battle?.status!=='won'||!battle.tactical||battle.lesson||!battle.stage||
    battle.stage.trial!==undefined||['Daily Arena','Academy'].includes(battle.stage.region))return 0
  const {moves,players,enemies}=battle
  if(!Array.isArray(moves)||!moves.length||moves.length!==battle.turn||
     !Array.isArray(players)||players.length!==3||!players.some(p=>p?.hp>0)||
     !Array.isArray(enemies)||!enemies.length||!enemies.every(e=>e?.hp===0))return 0
  const {key,goals,done,rollback}=rotation(s,now)
  if(rollback)return 0
  const used=new Set(moves.map(m=>m?.type))
  const completed=goals.filter(g=>!done.includes(g.id)&&
    (!g.moves||g.moves.every(move=>used.has(move)))&&
    (!g.finish||g.finish.includes(moves.at(-1)?.type))&&
    (!g.survive||players.every(p=>p?.hp>0)))
  if(!completed.length)return 0

  const earned=completed.length*WEEK_BALANCE.xp
  const total=s.journey?.weekXP
  if(!s.journey||typeof s.journey!=='object'||Array.isArray(s.journey))s.journey={}
  const previous=goals.filter(g=>done.includes(g.id))
  s.journey.week={key,done:[...previous,...completed].map(g=>g.id)}
  const kept=Number.isSafeInteger(total)&&total>=0&&total%WEEK_BALANCE.xp===0&&Number.isSafeInteger(total+earned)?total:0
  s.journey.weekXP=kept+earned
  return earned
}
