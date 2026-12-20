// A signature belongs to one named species. The badge fits the five small
// controls. Name and description are repeated in the roster and guide.
const kits={
 ember:{
   name:'Inferno',badge:'Inferno',element:'Fire',power:.94,ignite:7,kindle:18,
   hint:'Burning? +18 base',
   desc:'Add 18 base damage if already burning. Burn for 7 HP twice.'
 },
 brook:{
   name:'Healing Rain',badge:'Rain',element:'Water',ally:true,heal:26,splashHeal:6,veil:45,
   hint:'Heal team · 45% Veil',
   desc:'Heal one ally for 26 and the others for 6. Give the target 45% Veil. Cleanse all burns, poison, Haze and Freeze. Your healing passive also triggers.'
 },
 fern:{
   name:'Thorn Armor',badge:'Thorns',element:'Nature',ally:true,ward:65,thorns:22,
   hint:'Block 65% · Return 22',
   desc:'Guard one ally against 65% of the next direct hit. Return 22 HP of damage to the attacker when hit.'
 },
 voltclaw:{
   name:'Storm Cage',badge:'Stun',element:'Electric',power:.65,interrupt:true,
   hint:'Stop the next attack',
   desc:'Stun the announced attacker to cancel its move. Against another rival, drain one focus instead.'
 },
 ashdrift:{
   name:'Venom Cloud',badge:'Venom',element:'Smoke',power:.74,poison:9,
   hint:'Poison · 9 HP × 3',
   desc:'Poison a rival for 9 HP after each of its team’s next three actions. Poison stacks with Burn.'
 },
 cinderwing:{
   name:'Ember Slash',badge:'Slash',element:'Fire',power:.84,spread:{mode:'all',scale:.31},
   hint:'Cleave · Burn all hits',
   desc:'Cleave the whole enemy team. Each side hit uses 31% of attack. Each hit leaves a burn.'
 },
 duskfire:{
   name:'Detonate',badge:'Burst',element:'Fire',power:1.03,detonate:18,
   hint:'Spend Burn or Poison',
   desc:'Consume all remaining Burn and Poison on one target. Add 18 plus their remaining damage to the base hit.'
 },
 nightveil:{
   name:'Shadow Step',badge:'Step',element:'Dark',power:1.18,pierce:true,
   hint:'Pierce all shields',
   desc:'Slip past Ward, Veil and Thorns. Strip all three before striking. Dodge can still evade it.'
 },
 wraith:{
   name:'Frostbite',badge:'Frost',element:'Smoke',power:.91,freeze:true,
   hint:'Next hit +40%',
   desc:'Freeze a rival. The next direct hit breaks the ice and deals 40% more damage, even from another dragon.'
 },
 nightbolt:{
   name:'Storm Reap',badge:'Reap',element:'Electric',power:1.09,harvest:true,
   hint:'KO · +1 team focus',
   desc:'A knockout gives each survivor on your team one focus. Your finisher passive applies below half HP.'
 },
 umbra:{
   name:'Soul Tide',badge:'Drain',element:'Dark',power:.81,spread:{mode:'all',scale:.25},leech:7,
   hint:'Drain up to 7 per hit',
   desc:'Strike all rivals and drain up to 7 HP per foe hit. Each side hit uses 25% of attack.'
 }
}
export const signatures=Object.freeze(Object.fromEntries(Object.entries(kits).map(([id,entry])=>{
 if(entry.spread)Object.freeze(entry.spread)
 return [id,Object.freeze({...entry,cost:1,cooldown:2})]
})))
