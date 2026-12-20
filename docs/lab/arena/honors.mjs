// Score only the player's resolved actions, including delayed damage on
// enemy turns. A mirror match may contain the same ID on both sides.
export const assistPoints=12
export function honors(team,history){
 const rows=team.map(id=>({id,dealt:0,healed:0,saved:0,assists:0,criticals:0,points:0}))
 const member=id=>rows.find(r=>r.id===id)
 for(const turn of history)for(const beat of turn.beats){
   const actor=beat.side===0?rows[beat.actor]:null
   if(actor){
     if(beat.critical){
       actor.criticals++
       const setter=member(beat.setupBy)
       if(setter&&setter!==actor)setter.assists++
     }
     if(beat.interrupted)actor.assists++
   }
   for(const e of beat.events){
     if(e.side===1&&e.delta<0){
       const owner=e.upkeep||e.label==='Reflect'?member(e.source):actor
       if(owner)owner.dealt-=e.delta
     }
     if(e.side===0){
       if(e.delta>0&&actor)actor.healed+=e.delta
       if(e.saved){
         const caster=member(e.source)
         if(caster)caster.saved+=e.saved
       }
     }
   }
 }
 for(const r of rows)r.points=r.dealt+r.healed+r.saved+assistPoints*r.assists
 // Stable ties retain squad order, even if a contributor has since fallen.
 return rows.sort((a,b)=>b.points-a.points)
}
