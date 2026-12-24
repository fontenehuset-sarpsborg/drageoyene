// The lab's side of the resolver: levels, overrides, rival minds and automatic
// fights. createRules comes from the game's sources at build time.
import {createRules} from '../build/rules.mjs'
import {readConfig} from './config.mjs'

// Starfall raises health and attack by a fixed step per level. The arena has no
// levels, so the lab uses the same average share of the starting value.
export const levelGain={hp:.054,attack:.048}
const copy=s=>({...s,teams:s.teams.map(t=>t.map(u=>({...u})))})

export function score(before,beat,side){
  let value=0
  for(const s of [0,1])for(let i=0;i<3;i++){
    const a=before.teams[s][i],b=beat.after.teams[s][i]
    if(!a.hp)continue
    const sign=s===side?-1:1
    value+=sign*(a.hp-b.hp)
    if(!b.hp)value+=sign*55
    value+=sign*((b.mark&&!a.mark?7:0)+(b.freeze&&!a.freeze?9:0)+(b.haze&&!a.haze?9:0)+(b.burn*b.ticks+b.poison*b.poisonTicks-a.burn*a.ticks-a.poison*a.poisonTicks)*.8)
    value-=sign*((b.ward-a.ward)*.16+(b.veil-a.veil)*.1+(b.thorns-a.thorns)*.4+(b.focus-a.focus)*3+(b.dodge&&!a.dodge?12:0))
  }
  return value+(beat.interrupted?18:0)
}
// The game writes some numbers straight into its texts. Keep them true.
export function wording(text,rules){
  if(typeof text!=='string')return text
  const more=n=>Math.round((n-1)*100)+'%',left=Math.round(rules.haze*100)
  text=text.replace('Deal 50% more',()=>'Deal '+more(rules.steam)+' more').replace('Deal 20% more',()=>'Deal '+more(rules.mark)+' more').replace('hit 20% harder',()=>'hit '+more(rules.mark)+' harder').replace('gains 20% damage',()=>'gains '+more(rules.mark)+' damage')
    .replace('for 40% more damage',()=>'for '+more(rules.shatter)+' more damage').replace('deals 40% more damage',()=>'deals '+more(rules.shatter)+' more damage').replace('Next hit +40%',()=>'Next hit +'+more(rules.shatter)).replace('Gain 2 focus',()=>'Gain '+rules.markFocus+' focus')
  return rules.haze===.5?text:text.replace('Haze halves their next hit',()=>'Haze cuts their next hit to '+left+'%').replace('Haze halves the target’s next hit',()=>'Haze cuts the target’s next hit to '+left+'%').replace('deals half damage',()=>'deals '+left+'% damage')
}
export function createEngine(raw){
  const config=readConfig(raw),{rules}=config
  const slots=[config.team,config.foes]
  let asking=false
  const LAB={
    rules,pattern:config.pattern,
    stats({hp,attack},side,slot){
      const s=slots[side]?.[slot],n=s?s.level-1:0
      const more=side?[config.foeHp/100,config.foeAttack/100]:[1,1]
      if(!s)return {hp,attack}
      return {hp:Math.max(1,Math.round(hp*(1+n*levelGain.hp)*s.hp/100*more[0])),attack:Math.max(1,Math.round(attack*(1+n*levelGain.attack)*s.attack/100*more[1]))}
    },
    // An empty seat is a dragon that starts knocked out, which every rule,
    // target picker and layout already understands.
    opening(state){
      for(const s of [0,1])for(let i=0;i<3;i++)if(!slots[s][i])state.teams[s][i].hp=0
      return state
    },
    species(id,base){
      const own=config.species[id]
      const moves=Object.fromEntries(Object.entries(base.moves).map(([name,m])=>{
        const next={...m,...own?.moves?.[name]}
        for(const k of ['desc','hint'])if(next[k])next[k]=wording(next[k],rules)
        return [name,Object.freeze(next)]
      }))
      return {hp:own?.hp??base.hp,attack:own?.attack??base.attack,moves:Object.freeze(moves)}
    },
    book(real){
      return Object.fromEntries(Object.entries(real).map(([id,d])=>[id,config.species[id]?.elements?Object.freeze({...d,elements:Object.freeze([...config.species[id].elements])}):d]))
    },
    // undefined hands the decision back to the game's own rival.
    think(s,{cast,allowed}){
      if(config.mind==='game'){
        // The game's rival knows the shipped prices. With other prices it may
        // plan something it cannot pay for, and then it strikes instead.
        if(asking)return undefined
        asking=true
        let plan;try{plan=E.intent(s)}finally{asking=false}
        if(!plan||allowed(s,plan,1))return plan
        return {actor:plan.actor,target:s.teams[0][plan.target]?.hp?plan.target:s.teams[0].findIndex(u=>u.hp),move:'attack'}
      }
      if(!s||s.winner!==null)return null
      const [players,foes]=s.teams,up=t=>[0,1,2].filter(i=>t[i].hp)
      const mine=up(foes),theirs=up(players)
      if(!mine.length||!theirs.length)return null
      if(config.mind==='calm')return {actor:mine[s.turn%mine.length],target:theirs[s.turn%theirs.length],move:'attack'}
      let best=null,high=-Infinity
      for(const actor of mine)for(const move of ['attack','mark','skill','signature','ultimate'])for(const target of [0,1,2]){
        const a={actor,target,move}
        if(!allowed(s,a,1))continue
        const v=score(s,cast(s,1,a),1)
        if(v>high+1e-9){high=v;best=a}
      }
      return best
    }
  }
  const E=createRules(LAB)
  const filler=(list,avoid)=>{
    const used=new Set(list.filter(Boolean).map(s=>s.id))
    return list.map(s=>{
      if(s)return s.id
      const id=E.ids.find(d=>!used.has(d)&&!avoid.includes(d));used.add(id);return id
    })
  }
  // The arena treats a seated Ashdrift as a tutorial cue, so never as a filler.
  const team=filler(config.team,['ashdrift']),foes=filler(config.foes,['ashdrift'])
  return {...E,config,team,foes,begin:()=>E.start(team,0,foes),seats:slots.map(s=>s.map(Boolean))}
}

// Mulberry32. The resolver has no chance of its own, so the variation comes
// from a player who sometimes picks another sensible move.
export function dice(seed){return()=>{seed=seed+0x6d2b79f5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function autoTurn(E,state,roll,slip=.25){
  const options=[]
  for(let actor=0;actor<3;actor++)if(state.teams[0][actor].hp)for(const move of E.allMoves)for(let target=0;target<3;target++){
    const plan=E.preview(state,{actor,target,move})
    if(!plan)continue
    const hit=plan.beats[0],reply=plan.beats[1]
    options.push({plan,value:score(state,hit,0)-(reply?score(hit.after,reply,1)*.7:0)+(plan.after.winner===0?200:0)})
  }
  if(!options.length)return null
  options.sort((a,b)=>b.value-a.value)
  return options[roll()<slip?Math.floor(roll()*Math.min(6,options.length)):0].plan
}
export function autoFight(E,seed,slip){
  const roll=dice(seed),dealt={}
  let s=E.begin(),guard=0
  while(s.winner===null&&guard++<200){
    const plan=autoTurn(E,s,roll,slip)
    if(!plan){s={...copy(s),winner:1};break}
    for(const beat of plan.beats)if(beat.side===0){
      const id=s.teams[0][beat.actor].id
      for(const e of beat.events)if(e.side===1&&e.delta<0&&!e.upkeep)dealt[id]=(dealt[id]||0)-e.delta
    }
    s=plan.after
  }
  const left=s.teams[0].reduce((n,u,i)=>n+(E.seats[0][i]?u.hp:0),0),full=s.teams[0].reduce((n,u,i)=>n+(E.seats[0][i]?u.max:0),0)
  const share=side=>s.teams[side].reduce((n,u,i)=>n+(E.seats[side][i]?u.hp:0),0)/(s.teams[side].reduce((n,u,i)=>n+(E.seats[side][i]?u.max:0),0)||1)
  return {winner:s.winner,turns:s.turn,left:left/full,close:Math.abs(share(0)-share(1))<=.2,dealt}
}
// Two samples: the version's own teams, and random teams that meet twice with
// the sides swapped. The second tells whether the rules suit more than one team.
export async function measure(raw,fights=100,progress=()=>{},cancelled=()=>false){
  const own=readConfig(raw),E=createEngine(own),r={fights,wins:0,draws:0,losses:0,close:0,anyWins:0,turns:0,left:0,dealt:{},short:Infinity,long:0}
  const pause=async n=>{progress(n);await new Promise(ok=>setTimeout(ok));return cancelled()}
  for(let i=0;i<fights;i++){
    const f=autoFight(E,1000+i*7919)
    r[f.winner===0?'wins':f.winner===2?'draws':'losses']++;r.close+=f.close?1:0
    r.turns+=f.turns;r.left+=f.left;r.short=Math.min(r.short,f.turns);r.long=Math.max(r.long,f.turns)
    for(const [id,n] of Object.entries(f.dealt))r.dealt[id]=(r.dealt[id]||0)+n
    if(i%4===3&&await pause((i+1)/fights/2))return null
  }
  const seat=id=>({id,level:1,hp:100,attack:100})
  for(let i=0,teams;i<fights;i++){
    if(i%2===0){const roll=dice(50000+i),three=()=>E.ids.map(id=>[roll(),id]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>seat(x[1]));teams=[three(),three()]}else teams.reverse()
    if(autoFight(createEngine({...own,team:teams[0],foes:teams[1]}),9000+i*7919).winner===0)r.anyWins++
    if(i%4===3&&await pause(.5+(i+1)/fights/2))return null
  }
  r.turns/=fights;r.left/=fights;r.close/=fights
  const total=Object.values(r.dealt).reduce((a,b)=>a+b,0)||1
  for(const id in r.dealt)r.dealt[id]/=total
  return r
}
// How far a share can be off by chance alone (95 %).
export const margin=(share,n)=>1.96*Math.sqrt(Math.max(share*(1-share),.25/n)/n)
