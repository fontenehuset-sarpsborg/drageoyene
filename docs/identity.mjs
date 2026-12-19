// Species identity is fixed at birth. Wild genetics, training and individual
// equipment are added separately. All content here is shared by both sides.
const species=(role,hp,atk,hpStep,atkStep,name,trigger,amount)=>({
  role,hp,atk,hpStep,atkStep,passive:{name,trigger,amount}
})
export const IDENTITY={
  // A region sets the power budget, while a species sets the shape of its bars.
  enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},
  roles:{
    Bruiser:'Trade blows and stay in the fight.',
    Tank:'Switch in to absorb dangerous hits.',
    Assassin:'Pick a target and finish it before it strikes back.',
    Healer:'Restore injured teammates while fighting.',
    Mage:'Build focus for heavy elemental hits.',
    Controller:'Disrupt enemy attacks and limit their damage.'
  },
  species:{
    ember:species('Bruiser',116,24,15,3,'Last Ember','grit',22),
    brook:species('Healer',104,23,13,2,'Spring Tide','aid',14),
    fern:species('Tank',168,17,21,2,'Stone Shell','armor',18),
    kite:species('Assassin',72,43,7,4,'Live Wire','ambush',12),
    cinder:species('Tank',161,20,19,2,'Copper Guard','opening',40),
    opal:species('Mage',96,31,10,4,'Moon Lens','magic',20),
    thicket:species('Bruiser',146,26,16,3,'Antler Rush','heavy',18),
    aurora:species('Mage',103,32,11,4,'Polar Lights','highMagic',26),
    star:species('Mage',113,34,10,5,'Solar Crown','sun',18),
    sunroot:species('Healer',132,22,14,3,'Bloom Chorus','chorus',8),
    skytide:species('Controller',128,24,14,3,'Cloud Veil','dampen',35),
    jade:species('Bruiser',149,28,17,3,'River Rush','flow',16),
    puff:species('Controller',127,19,15,2,'Bubble Screen','mist',28),
    sprig:species('Assassin',83,34,9,4,'Briar Ambush','prey',25),
    flint:species('Bruiser',142,27,17,3,'Fault Line','breaker',18),
    ribbon:species('Assassin',79,38,8,4,'Slipstream','clean',15),
    coral:species('Healer',116,25,13,3,'Rescue Chime','rescue',20),
    acorn:species('Tank',177,19,22,2,'Curl Up','curl',32),
    candle:species('Mage',91,30,9,5,'Long Wick','evenMagic',30),
    squall:species('Controller',135,25,16,3,'Wind Shear','shear',35),
    glacier:species('Tank',186,20,21,2,'Ice Bastion','ice',27),
    orchid:species('Healer',119,26,14,3,'Dew Mist','dew',7),
    comet:species('Assassin',88,40,8,5,'Meteor Chase','finish',30),
    eclipse:species('Controller',137,28,15,3,'Moonshadow','eclipse',45)
  }
}
export const identity=id=>IDENTITY.species[id.split('~')[0]]
export function speciesStats(id,level=1){
  const d=identity(id),n=level-1
  return {hp:d.hp+n*d.hpStep,atk:d.atk+n*d.atkStep}
}
export function rivalStats(id,stage){
  const d=identity(id),cfg=IDENTITY.enemy
  const scale=(base,stat,ref,weight)=>Math.max(1,Math.round(base*(1+weight*(stat/ref-1))))
  return {hp:scale(stage.hp,d.hp,cfg.healthBase,cfg.healthWeight),atk:scale(stage.atk,d.atk,cfg.powerBase,cfg.powerWeight)}
}

// Descriptions are built from the same values as the resolver. A spell means
// technique, signature or ultimate for the player and a power cast for a rival.
const rules={
  grit:n=>'Deal '+n+'% more damage at half health or less.',
  aid:n=>'Spells restore '+n+' HP to the most injured teammate.',
  armor:n=>'Take '+n+'% less damage from direct hits.',
  ambush:n=>'Deal '+n+'% more damage to a full-health foe.',
  opening:n=>'Take '+n+'% less damage while at full health.',
  magic:n=>'Spells deal '+n+'% more damage.',
  heavy:n=>'Deal '+n+'% more damage to a foe with higher current HP.',
  highMagic:n=>'Spells deal '+n+'% more damage above half health.',
  sun:n=>'Deal '+n+'% more damage on strong elemental hits.',
  chorus:n=>'Spells restore '+n+' HP to each living teammate.',
  dampen:n=>'Cut strong elemental hits against you by '+n+'%.',
  flow:n=>'Deal '+n+'% more damage while above half health.',
  mist:n=>'Cut incoming hits by '+n+'% while above half health.',
  prey:n=>'Deal '+n+'% more damage to injured foes above half health.',
  breaker:n=>'Deal '+n+'% more damage to foes with higher max HP.',
  clean:n=>'Deal '+n+'% more damage while at full health.',
  rescue:n=>'On hit, restore '+n+' HP to the most injured teammate at half health or less.',
  curl:n=>'Take '+n+'% less damage at half health or less.',
  evenMagic:n=>'Spells deal '+n+'% more damage in neutral matchups.',
  shear:n=>'Cut incoming spells by '+n+'%.',
  ice:n=>'Take '+n+'% less damage from foes with lower max HP.',
  dew:n=>'Every hit restores '+n+' HP to the most injured teammate.',
  finish:n=>'Deal '+n+'% more damage to foes at half health or less.',
  eclipse:n=>'Cut incoming hits by '+n+'% on power turns.'
}
export function passiveText(id){
  const {trigger,amount}=identity(id).passive
  return rules[trigger](amount)
}

function applies(trigger,self,other,match,cast,power){
  switch(trigger){
    case 'grit':case 'curl':return self.hp*2<=self.max
    case 'armor':return true
    case 'ambush':return other.hp===other.max
    case 'clean':case 'opening':return self.hp===self.max
    case 'magic':case 'shear':return cast
    case 'heavy':return other.hp>self.hp
    case 'highMagic':return cast&&self.hp*2>self.max
    case 'sun':case 'dampen':return match>1
    case 'flow':case 'mist':return self.hp*2>self.max
    case 'prey':return other.hp<other.max&&other.hp*2>other.max
    case 'finish':return other.hp*2<=other.max
    case 'breaker':return other.max>self.max
    case 'evenMagic':return cast&&match===1
    case 'ice':return other.max<self.max
    case 'eclipse':return power
    default:return false
  }
}
const defense=new Set(['armor','opening','dampen','mist','curl','shear','ice','eclipse'])
export function traitFactor(a,b,match,{cast=false,power=false,procs,counter=false}={}){
  let factor=1
  for(const self of [a,b]){
    if(!self.identity)continue
    const def=self===b,{trigger,name,amount}=identity(self.id).passive
    if(defense.has(trigger)!==def||!applies(trigger,self,def?a:b,match,cast,power))continue
    factor*=1+(def?-amount:amount)/100
    if(procs)procs.push({id:self.id,name,def,rival:counter!==def})
  }
  return factor
}
export function aidTeam(actor,team,cast,procs,rival=false){
  if(!actor.identity)return
  const {trigger,name,amount}=identity(actor.id).passive
  if(!['dew','rescue'].includes(trigger)&&!(cast&&['aid','chorus'].includes(trigger)))return
  const hurt=team.filter(u=>u!==actor&&u.hp>0&&u.hp<u.max&&(trigger!=='rescue'||u.hp*2<=u.max))
  if(trigger!=='chorus')hurt.sort((a,b)=>(b.max-b.hp)-(a.max-a.hp))
  for(const unit of hurt){
    const heal=Math.min(unit.max-unit.hp,amount)
    unit.hp+=heal
    procs.push({id:actor.id,name,heal,rival,recipient:unit.id})
    if(trigger!=='chorus')break
  }
}
