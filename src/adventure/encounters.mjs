// The first portrait is the captain. Each region uses a distinct cast at every site,
// so even a detour shows three new faces. Only the captain gets a boss bonus.
// The AI focuses wounded targets at 1.10. A captain’s charged replies and
// bonus HP can make a lower scale tougher than a regular fight.
const fights={
  m2:[.82,0,'Jetty Scavengers',['puff','sprig','soot'],'Try a skill on Sprigstep. Knocking out the next attacker cancels its turn.'],
  m4:[.89,1,'Sluice Keeper',['cinder','brine','flint'],'Reedwing’s Water beats Copperhide. Watch for a charge every third turn.'],
  m5:[.95,0,'Vine Runners',['nettle','thimble','dew'],'Use Fire on the vines. Take out Dewdrop before the next heal.'],
  m7:[1.02,0,'Lantern Tricksters',['fox','candle','nightveil'],'Nightveil can block spells. Strike slips past the veil.'],
  m8:[1.05,1,'Thorn Warden',['briar','thicket','sunroot'],'Briarthorn reflects damage. Stop Sunroot healing the warden.'],
  m10:[1.07,0,'Ice Chimes',['bell','glass','coral'],'Glasswing hits hard. Knock it out before chasing both healers.'],
  m12:[1.09,1,'Storm Herald',['skytide','kite','tempest'],'Save Storm Cage for Skytide’s charge every third turn.'],
  m13:[1.14,0,'Stone Lookouts',['acorn','squall','duskfire'],'Duskfire is fragile. Save the sturdier Acornshield for last.'],
  m14:[1.16,0,'Moonbound Guard',['eclipse','nightbolt','lace'],'Pick off Nightbolt before it can hunt a wounded dragon.'],
  m15:[1.10,2,'Crown Warden',['amber','dawn','comet'],'Stop Cometmane first. Keep an interrupt ready for the Crown Warden.'],
  s2:[.89,0,'Spark Hunters',['sunburst','ribbon','cinderwing'],'Mark with Reedwing, then cast Forked Spark on the same foe for Shock.'],
  s5:[.99,0,'Petal Thieves',['orchid','moth','wraith'],'Save your strongest spell until Wraith has used its dodge.'],
  s7:[1.10,0,'Mist Divers',['ashdrift','opal','aurora'],'If haze weakens one dragon, attack with a different one.'],
  s9:[1.10,0,'Ruin Keepers',['glacier','rime','hook'],'Freeze makes the next hit stronger. Healing Rain clears the ice.'],
  h5:[1.09,0,'Vault Sentinel',['solstice','star','umbra'],'Deal with the mages first. Solstice survives one final blow at 1 HP.'],

  // Emberfall · Glass Harbour. This shore opens after the Crown Warden.
  e2:[1.08,0,'Ash Whiskers',['soot','candle','puff'],
    'Sootpaw hits harder against a burning target. Healing Rain clears the flames.'],
  e4:[1.09,1,'Glasswatch Captain',['glass','cinder','fox'],
    'Glasswing strikes hardest at full HP targets. Stun the captain with Storm Cage on turn three.'],
  e5:[1.18,1,'Ember Warden',['comet','cinderwing','sunroot'],
    'Sunroot heals the flight. Stop the healer, then douse Cometmane with Water.'],
  v1:[1.18,0,'Hidden Beacon',['star','lace','eclipse'],
    'Moonlace can heal Starflare. Strike slips through Veil.'],

  // The Drowned Fleet
  e7:[1.09,0,'Cave Divers',['opal','sprig','ashdrift'],
    'Sprigstep grants focus on a knockout. Bring down the sprinter before it can finish a wounded ally.'],
  e9:[1.18,0,'Phantom Crew',['wraith','duskfire','brine'],
    'Stop Brinespark from healing. Healing Rain clears Wraith’s Freeze before the next hit.'],
  e10:[1.19,1,'Beacon Keeper',['skytide','nightbolt','bell'],
    'Nightbolt hunts weak allies. Focus on it early and save an interrupt for Skytide’s charge.'],
  d4:[1.14,0,'Reef Ward',['jade','nettle','orchid'],
    'Take Jadestream below half HP to weaken its attacks. Stop Orchidveil from healing it.'],
  d6:[1.16,0,'Glass Choir',['coral','briar','moth'],
    'Coralbell heals a wounded ally on a hit. Stop it early and beware of Briarthorn’s reflected damage.'],

  // Sky Kilns
  e11:[1.13,0,'Wind Riders',['kite','squall','dew'],
    'Galespark can strip your shields. Use Strike against Squallfin’s resistance to spells.'],
  e13:[1.16,0,'Kiln Watch',['flint','thicket','sunburst'],
    'Use Water against Flintjaw and Sunburst. Healing Rain can clear the burns from Spark Stone.'],
  e14:[1.18,0,'Boiler Storm',['tempest','amber','nightveil'],
    'When Tempest marks one ally, attack with another. Nightveil’s Shadow Step strips shields.'],
  e15:[1.12,2,'Skylark Captain',['aurora','umbra','dawn'],
    'Bring Northsail below half HP to weaken its spells. Dawnchorus can rescue one wounded ally.'],
  d9:[1.19,0,'Wayward Wings',['hook','acorn','ribbon'],
    'Galehook hits hardest after switching in. Save the sturdy Acornshield for last.'],
  v5:[1.21,0,'Frozen Sentinel',['glacier','rime','solstice'],
    'Rimefang can break shields. Solstice survives one lethal hit per fight, so leave a quick follow-up.']
}

export function encounter(id,failures=0,mode='classic'){
  if(!Object.hasOwn(fights,id))return null
  const [scale,boss,enemyName,foes,hint]=fights[id]
  const retries=Number.isInteger(failures)?Math.max(0,Math.min(5,failures)):0
  // Story uses the forgiving AI and offers help after every missed attempt.
  // Master is an optional, fixed replay challenge.
  const base=mode==='story' ? Math.min(.85,scale-.21) : mode==='master' ? scale+.16 : scale
  const relief=mode==='master'?0:retries*.065
  const difficulty=Math.min(1.25,Math.max(.7,Math.round((base-relief)*1000)/1000))
  return {foes:[...foes],difficulty,boss,enemyName,hint}
}
