import {
  BALANCE as B, academyAbility, academyOpen, academyPlan, academySlots, academyStats,
  dragon,guardHealing,mastery,personalStats,setAcademy,unlocked
} from './game.mjs'
import {shortEffect,abilityArt} from './abilities.mjs'
import {lessonHint} from './lessons.mjs'

const school=B.academy
const slotNames=['Technique','Signature','Ultimate']
const statNames=['ATK','HP','Guard']
const emblem='<img src="./academy.webp" alt="" width="48" height="48">'
const points=n=>n+' point'+(n===1?'':'s')
const rankSum=build=>academyStats.reduce((sum,key)=>sum+build[key],0)

function lessons(id,plan,btn){
  return '<div class="drills">'+school.lessons.map(({name,objective,target},i)=>{
    const prize=academyAbility(id,academySlots[i],true).name
    const best=plan.best[i]
    const message=best?'Best · '+best+' turns':plan.unlocked[i]?'+1 training point':'Unlock '+prize
    return btn(abilityArt(dragon(id).element,i)+
      '<span><b>'+name+'</b><small>'+objective+'</small><em>'+message+'</em></span>'+
      '<span class="drillStart">'+(best?'Replay':'Start')+'<small>'+target+' turns</small></span>',
      'lesson:'+i,'drill'+(best?' cleared':''))
  }).join('')+'</div>'
}
function loadout(id,plan,build){
  return '<div class="loadout">'+academySlots.map((key,i)=>{
    const choice=alt=>{
      const spec=academyAbility(id,key,alt),selected=build[key]===alt,locked=alt&&!plan.unlocked[i]
      return '<button data-action="'+(alt?'equipAlt:':'equipBase:')+key+'" aria-pressed="'+selected+
        '" aria-label="'+slotNames[i]+' · '+spec.name+' · '+spec.description+'" '+(locked?'disabled':'')+'>'+
        '<b>'+(selected?'✓ ':'')+spec.name+'</b><small>'+(locked?'Win '+school.lessons[i].name:
          Math.round(spec.scale*100)+'% · '+shortEffect(spec))+'</small></button>'
    }
    return '<div class="attackChoice"><span>'+abilityArt(dragon(id).element,i)+'<small>'+slotNames[i]+'</small></span>'+choice(false)+choice(true)+'</div>'
  }).join('')+'</div>'
}

export function openAcademy(s,student,tab,{btn,modal,paint,dragonArt,nameOf,sound,start,commit}){
  if(!academyOpen(s))return
  const roster=unlocked(s)
  let id=roster.find(d=>d.id===student)?.id||roster[0].id
  let plan=academyPlan(s,id),draft={...plan.build}
  modal('<div class="academyPanel"></div>')
  const root=document.querySelector('.academyPanel')
  root.closest('.modal').setAttribute('aria-label','Dragon Academy')
  function draw(focus,notice){
    const edit=tab==='build',free=plan.earned-rankSum(draft)
    const dirty=Object.keys(draft).some(key=>draft[key]!==plan.build[key])
    const stats=personalStats(s,id,mastery(s,id),draft)
    const heal=guardHealing({mastery:mastery(s,id),training:draft})
    const options=roster.map(d=>'<option value="'+d.id+'" '+(d.id===id?'selected':'')+'>'+nameOf(d.id)+' · Lv. '+(s.levels[d.id]||1)+'</option>').join('')
    const portrait='<div class="student">'+dragonArt(id)+'<div>'+
      '<select aria-label="Choose a dragon" '+(dirty?'disabled':'')+'>'+options+'</select>'+
      '<small>'+stats.hp+' HP · '+stats.atk+' ATK · Guard +'+heal+'</small>'+
      '<b aria-live="polite">'+(notice||(!edit?plan.earned+' / '+school.lessons.length+' lessons · ':'')+points(free)+' left')+'</b></div></div>'
    const training='<div class="trainStats">'+academyStats.map((key,i)=>
      btn('<b>+'+school[key]+' '+statNames[i]+'</b><small>Rank '+draft[key]+'</small>','trainStat:'+key,'small',!free)
    ).join('')+'</div>'
    root.classList.toggle('editingBuild',edit)
    root.innerHTML='<div class="schoolHead">'+emblem+'<h2>Dragon Academy</h2>'+btn('Close','close','small')+'</div>'+
      '<div class="schoolTabs">'+btn('Lessons','academyTab:lessons',!edit?'primary':'',dirty)+btn('Loadout','academyTab:build',edit?'primary':'')+'</div>'+
      portrait+(edit?training:'<div class="schoolRule"><b>Training rules</b><small>Equal stats and original moves. New moves unlock for all dragons. Points stay with each student.</small></div>')+
      (edit?loadout(id,plan,draft):lessons(id,plan,btn))+
      (edit?'<div class="schoolFoot">'+btn(dirty?'Undo':'Reset','resetAcademy','small',!dirty&&!rankSum(draft)&&!academySlots.some(k=>draft[k]))+
        btn('Save','saveAcademy','primary',!dirty)+'</div>':'')
    paint()
    const control=focus==='select'?root.querySelector('select'):root.querySelector('[data-action="'+(focus||'close')+'"]')
    if(control&&!control.disabled)control.focus({preventScroll:true})
  }
  root.addEventListener('change',e=>{
    if(!e.target.matches('select')||!roster.some(d=>d.id===e.target.value))return
    id=e.target.value
    plan=academyPlan(s,id)
    draft={...plan.build}
    draw('select')
  })
  root.addEventListener('click',e=>{
    const target=e.target.closest('[data-action]')
    if(!target||target.disabled||target.dataset.action==='close')return
    e.stopPropagation()
    const [action,v]=target.dataset.action.split(':')
    sound()
    if(action==='lesson'){start(s,id,+v);return}
    if(action==='academyTab')tab=v
    if(action==='trainStat'&&academyStats.includes(v)&&rankSum(draft)<plan.earned)draft[v]++
    if(action==='equipAlt'&&plan.unlocked[academySlots.indexOf(v)])draft[v]=true
    if(action==='equipBase'&&academySlots.includes(v))draft[v]=false
    if(action==='resetAcademy'){
      const dirty=Object.keys(draft).some(key=>draft[key]!==plan.build[key])
      for(const key of Object.keys(draft))draft[key]=dirty?plan.build[key]:academyStats.includes(key)?0:false
    }
    if(action==='saveAcademy'){
      if(!commit(s,()=>setAcademy(s,id,draft)))return
      plan=academyPlan(s,id)
      draw('academyTab:build','Training saved · '+points(plan.free)+' left')
      return
    }
    draw(target.dataset.action)
  })
  draw()
}

export function lessonResult(b,award,btn,nameOf){
  const {id,index}=b.lesson
  const won=b.status==='won',spec=academyAbility(id,academySlots[index],true)
  const detail=won?(award.first?nameOf(id)+' earned a training point.':'Best · '+award.best+' turns')+
    (award.unlock?' '+slotNames[index]+' alternatives unlocked for all dragons.':''):lessonHint(b)
  return '<div class="lessonResult">'+(won?abilityArt(dragon(id).element,index):emblem)+
    '<small>'+b.stage.name+' · '+b.turn+' turns</small><h2>'+(won?'Lesson complete':'Try again')+'</h2><p>'+detail+'</p>'+
    (won?'<p><b>'+spec.name+'</b> · '+shortEffect(spec)+'</p>':'')+
    '<div class="row">'+btn(won?'Replay':'Retry','retry',won?'small':'primary')+
    btn('Academy','returnAcademy','small')+(won?btn('Loadout','returnAcademy:build','primary'):'')+'</div></div>'
}
