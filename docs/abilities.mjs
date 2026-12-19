import {identityDuel} from './identity-view.mjs'
import {BALANCE as B,battleAbility,act,combination,dragon} from './game.mjs'

const types=['technique','skill','ultimate']
const tiers=['Technique','Signature','Ultimate']
const A=B.abilities
const sigil=element=>'<i class="sigil '+element+'" aria-hidden="true"></i>'
export const abilityArt=(element,index)=>'<i aria-hidden="true" class="abilityIcon" style="--ax:'+B.elements.indexOf(element)*100/3+'%;--ay:'+index*50+'%"></i>'
const pct=n=>Math.round(n*100)+'%'

// Every preview resolves a real, isolated turn. Damage is measured before
// guardian healing. This also covers trial limits, status ticks and rescues.
export function forecastMove(b,target,type){
  const clone=structuredClone(b)
  if(!act(clone,type==='guard'||!b.tactical?{type}:{type,target}))return null
  const counter=clone.events.find(x=>x.target==='player'&&x.type==='hit')
  const aid=clone.traitEvents?.find(e=>e.rival&&e.recipient===b.enemies[target].id)?.heal||0
  return {
    hit:b.enemies[target].hp-clone.enemies[target].hp+aid+(counter?.caster===target?counter.restored||0:0),
    ko:!clone.enemies[target].hp,rescue:counter?.passive,gain:clone.players[b.p].focus-b.players[b.p].focus,
    counter:counter?.amount??0,breaks:clone.guardianBreaks!==b.guardianBreaks,
    combo:clone.events.find(e=>e.combo)?.combo,lost:clone.status==='lost',down:!clone.players[b.p].hp
  }
}

export function abilityButton(p,meter,disabled,btn){
  const full=!p.ultimateUsed&&p.focus>=A.ultimateCost
  const index=full?2:p.focus>=B.skillCost?1:0
  return btn(abilityArt(dragon(p.id).element,index)+'<span><b>Abilities</b>'+meter+'</span>',
    'abilities','abilityButton'+(full?' ultimateReady':''),disabled)
}

export function shortEffect(spec){
  return [spec.bonus&&'+'+spec.bonus+' DMG',spec.freeze&&'Freeze',spec.burn&&'Burn '+spec.burn+' × '+spec.ticks,
    spec.heal&&'Heal '+spec.heal,spec.expose&&'Next hit +'+pct(spec.expose),
    spec.weaken&&'−'+pct(spec.weaken)+' counter × '+spec.counters,
    spec.refund&&'+'+spec.refund+' focus'].filter(Boolean).join(' · ')
}

function cue(b,foe,element){
  const active=combination(foe.mark,element)
  if(active)return '<b>'+sigil(foe.mark)+' + '+sigil(element)+' '+active.name+'</b> · '+shortEffect(active)+' on hit'
  const companions=b.players.filter((u,i)=>i!==b.p&&u.hp).map(u=>dragon(u.id).element)
  const pairs=[...new Set(companions)].filter(other=>other!==element).map(other=>{
    const c=combination(element,other)
    return '<span>'+sigil(other)+' '+c.name+' · '+shortEffect(c)+'</span>'
  })
  if(!pairs.length)return 'Techniques mark foes. Hit the same foe with another element to combine.'
  return '<b>'+(foe.mark?element+' mark · Hit with another element':(A.techniqueCost+B.tag.cost)+' focus · Technique, then Tag Strike')+'</b><div>'+pairs.join('')+'</div>'
}

function outcome(f){
  if(f.lost)return 'Defeat'
  if(f.down)return 'Faints'
  if(f.rescue)return 'Survive · 1 HP'
  if(f.breaks)return 'Break!'
  if(f.ko&&!f.counter)return 'KO'
  return (f.ko?'KO · ':'')+'Take '+f.counter
}

export function abilityPanel(b,target,{nameOf,btn}){
  const p=b.players[b.p],foe=b.enemies[target],element=dragon(p.id).element
  const cards=types.map((type,i)=>{
    const spec=battleAbility(p,type),spent=i===2&&p.ultimateUsed
    const preview=forecastMove(b,target,type)
    const label=spent?'Used this battle':!preview?'Need '+(spec.cost-p.focus)+' focus':
      '<b>'+preview.hit+' DMG</b> · '+outcome(preview)
    const detail=(i===0?element+' mark · ':'')+shortEffect(spec)
    const tile=abilityArt(element,i)+'<span class="spellText"><span class="spellType">'+tiers[i]+
      '<span aria-label="'+spec.cost+' focus">'+'◆'.repeat(spec.cost)+'</span></span>'+
      '<strong>'+spec.name+'</strong><span class="spellDesc">'+detail+'</span></span>'+
      '<span class="spellCast">'+label+'</span>'
    return btn(tile,'move:'+type,'spellCard '+type+(preview?.down?' risky':''),!preview)
  }).join('')
  return '<div class="abilityPanel"><div class="spellHead"><div><h2>'+nameOf(p.id)+'</h2>'+
    '<small>Target · '+dragon(foe.id).name+' · '+foe.hp+' HP</small></div>'+
    '<b>'+p.focus+' focus</b>'+btn('Close','close','small')+'</div>'+
    '<div class="spellCards">'+cards+'</div>'+
    '<div class="comboCue">'+cue(b,foe,element)+'</div>'+
    '<small class="spellNote">Ultimate once per dragon · Damage before timing bonus</small>'+identityDuel(p,foe)+'</div>'
}

// Use the same species profiles in the book and in battle, including Wild IDs.
export function abilityGuide(id,training){
  const element=dragon(id).element
  return '<details class="skillHelp abilityGuide"><summary>Abilities &amp; combinations</summary>'+
    types.map((type,i)=>{
      const spec=battleAbility({id,training},type)
      return '<div>'+abilityArt(element,i)+'<p><b>'+spec.name+' · '+spec.cost+' focus</b><br>'+
        tiers[i]+' · '+pct(spec.scale)+' ATK. '+(i===0?'Mark this foe with '+element+'. ':i===2?'Once per battle. ':'')+spec.description+'</p></div>'
    }).join('')+
    '<p>Use a technique, then hit the marked foe with a different element. A Tag Strike can trigger the combination on either hit.</p>'+
    B.elements.filter(x=>x!==element).map(x=>{
      const pair=combination(element,x)
      return '<p>'+sigil(element)+' + '+sigil(x)+' <b>'+pair.name+'</b> · '+pair.description+'</p>'
    }).join('')+'</details>'
}
