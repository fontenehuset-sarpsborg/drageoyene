import {BALANCE as B,mastery,personalStats,paths,setMastery,ageAt,unlocked} from './game.mjs'

const M=B.mastery, pct=n=>Math.round(n*100)+'%'
const branches={
  fang:{name:'Fang',skills:[
    ['+'+M.fang.atk+' ATK','Increase attack power.'],
    ['Hunt','Deal +'+pct(M.fang.hunt-1)+' damage with Attack against foes at or below '+pct(M.fang.threshold)+' HP.'],
    [M.fang.title,'Gain '+M.fang.koFocus+' focus on a direct KO with Attack, a technique, a signature or an ultimate.']
  ]},
  scale:{name:'Scale',skills:[
    ['+'+M.scale.hp+' HP','Increase maximum health.'],
    ['Mend','Guard heals '+M.scale.bonusHeal+' extra HP, up to maximum health.'],
    [M.scale.title,'Survive the first lethal counter with '+M.scale.surviveHp+' HP once per battle.']
  ]},
  wing:{name:'Wing',skills:[
    ['+'+M.wing.startFocus+' focus','Start each battle with extra focus.'],
    ['Slipstream','Take '+pct(1-M.wing.entryScale)+' less damage when entering by Switch or Tag Strike.'],
    [M.wing.title,'Give your partner '+M.wing.share+' focus on your first outgoing Tag Strike each battle.']
  ]}
}

export function skillButton(s,id,btn){
  const plan=mastery(s,id),mark=plan.free?' · '+plan.free:plan.specialization?' ✦':''
  return btn('Skills'+mark,'skills:'+id,'small skillEntry'+(plan.free?' hasPoints':''))
}

export function skillGuide(p){
  if(!p.mastery)return ''
  return paths.filter(k=>p.mastery[k]).map(k=>{
    const rank=p.mastery[k],b=branches[k]
    const spent=k==='scale'&&p.savedByScale||k==='wing'&&p.sharedFocus
    return '<br><b>'+(rank===M.ranks?M[k].title:b.name+' '+rank)+'</b> · '+
      b.skills.slice(0,rank).map(([label,text],i)=>i?text:label+'.').join(' ')+(spent?' Used.':'')
  }).join('')
}

// Keep the allocation private to this dialog. Dismissal or account changes
// cannot leak edits into another individual or a pending cloud write.
export function openSkills(s,id,{modal,btn,paint,dragonArt,nameOf,saveBuild,sound}){
  if(!unlocked(s).some(d=>d.id===id))return
  const original=mastery(s,id),level=s.levels[id]||1
  const draft=Object.fromEntries(paths.map(k=>[k,original[k]]))
  let selected=original.specialization,step=M.ranks
  modal('<div class="masteryPanel"></div>')
  const root=document.querySelector('.masteryPanel')
  root.closest('.modal').setAttribute('aria-label','Dragon skills')
  root.addEventListener('click',ev=>{
    const target=ev.target.closest('[data-action]')
    if(!target)return
    const [action,key,rank]=target.dataset.action.split(':')
    if(!['talent','resetTalents','saveTalents'].includes(action))return
    ev.stopPropagation()
    if(action==='saveTalents'){
      saveBuild(()=>setMastery(s,id,draft),s)
      return
    }
    sound()
    if(action==='resetTalents'){
      for(const k of paths)draft[k]=0
      selected=null
    }else{
      selected=key
      step=Number(rank)
      if(step<=draft[key])draft[key]=step-1
      else if(step===draft[key]+1&&mastery(s,id,draft).free)draft[key]++
    }
    draw(target.dataset.action)
  })
  function draw(focus){
    const plan=mastery(s,id,draft),special=plan.specialization
    const stats=personalStats(s,id,plan)
    const dirty=paths.some(k=>draft[k]!==original[k])
    const points=plan.free+' point'+(plan.free===1?'':'s')+' left'
    const tip=selected?branches[selected].skills[step-1]:null
    const status=!selected?'':step<=plan[selected]?'Learned':step>plan[selected]+1?'Needs rank '+(step-1):!plan.free?'No points':'Available'
    const tree=paths.map((key,x)=>{
      const branch=branches[key]
      return '<div class="skillPath '+key+'"><strong>'+branch.name+'</strong>'+
        branch.skills.map(([label,desc],y)=>{
          const rank=y+1,learned=rank<=draft[key],available=!learned&&rank===draft[key]+1&&plan.free
          const state=learned?'learned':available?'available':'locked'
          const verb=learned?'Refund this and later ranks':available?'Learn':'Preview'
          return '<button data-action="talent:'+key+':'+rank+'" class="talent '+state+
            (key===selected&&rank===step?' inspecting':'')+'" aria-pressed="'+learned+
            '" aria-label="'+branch.name+' '+rank+' · '+label+'. '+desc+' '+verb+'">'+
            '<i style="--tx:'+x*50+'%;--ty:'+y*50+'%"></i><b>'+label+'</b>'+
            '<span aria-hidden="true">'+(learned?'✓':available?'+':rank)+'</span></button>'
        }).join('')+'</div>'
    }).join('')
    root.innerHTML='<div class="skillHead"><h2>Dragon skills</h2>'+btn('Close','close','small')+'</div>'+
      '<div class="skillPet '+(special||'')+'">'+dragonArt(id,ageAt(level),s.looks?.[id]||0,special)+
      '<div><strong>'+nameOf(id)+'</strong><small>Lv. '+level+(special?' · '+M[special].title:'')+'</small>'+
      '<small>'+stats.hp+' HP · '+stats.atk+' ATK'+(plan.wing?' · '+M.wing.startFocus+'&nbsp;focus':'')+'</small>'+
      '<b aria-live="polite">'+points+'</b></div></div>'+
      '<div class="skillTree">'+tree+'</div>'+
      '<div class="skillTip" aria-live="polite">'+(tip?'<b>'+tip[0]+' · '+status+'</b>'+tip[1]:
        '<b>'+(level<B.maxLevel?'Next point · Lv. '+M.pointLevels.find(n=>n>level):'All points earned')+'</b>Complete a path to specialize. Tap a learned skill to refund it and later ranks.')+'</div>'+
      '<div class="skillFoot"><small>Campaign &amp; trials · Free resets</small><div>'+
      (plan.earned?btn('Reset','resetTalents','small',!plan.spent):btn('Feed','care:'+id,'small'))+
      btn('Save skills','saveTalents','primary',!dirty)+'</div></div>'
    paint()
    const next=root.querySelector('[data-action="'+(focus||'close')+'"]')
    next?.focus({preventScroll:true})
  }
  draw()
}
