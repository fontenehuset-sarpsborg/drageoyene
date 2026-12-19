import {BALANCE as B} from './game.mjs'
import {collectQuest,journey,wearHonor} from './journey.mjs'

const config=B.journey
const tabs={story:'Story',side:'Side quests',weekly:'Weekly',honors:'Honors'}
const faces={map:8,care:10,buildings:5,upgrade:6,academy:12,islands:0,stars:11,trial:4,nest:7,wild:7,sanctuary:2,decor:5,book:2}
const portrait='<img class="mira" src="./mira.webp" width="128" height="128" alt="">'
const equipped=j=>j.honors.find(h=>h.id===j.worn)
const crest=(h,emblem)=>'<span class="keeperCrest" style="--enamel:'+h.color+'">'+emblem(h.icon)+'</span>'
const bar=(n,total)=>'<span class="logBar" aria-hidden="true"><i style="width:'+Math.round(n*100/total)+'%"></i></span>'
const fraction=j=>j.level===config.ranks.length?config.levelXP:j.xp%config.levelXP
const progress=j=>bar(fraction(j),config.levelXP)
const money=n=>n?' <span><i class="coinChip" aria-label="coins"></i>+'+n+'</span>':''
const bounty=(t,emblem)=>'<span>+'+t.xp+' XP</span>'+money(t.coins)+(t.food?' <span>'+emblem(10)+t.food+' food</span>':'')
const newPage=j=>{
  const next=j.chapters.findIndex(c=>c.open&&c.tasks.some(t=>!t.claimed))
  return next<0?j.current:next
}

export function journeyButton(s,emblem){
  const j=journey(s),h=equipped(j)
  return '<button class="keeperKey" data-action="journey" aria-label="Keeper’s Journey, level '+j.level+', '+j.ready.length+' rewards ready">'+
    '<span class="keeperFace">'+portrait+(h?crest(h,emblem):'')+'</span><span>Journey<small>Lv. '+j.level+'</small>'+progress(j)+'</span>'+
    (j.ready.length?'<b>'+j.ready.length+'</b>':'')+'</button>'
}

function pager(page,count,caption,title,max=count-1){
  const arrow=(n,label,glyph)=>'<button class="pageArrow" data-action="journalPage:'+n+'" aria-label="'+label+' page" '+(n<0||n>max?'disabled':'')+'>'+glyph+'</button>'
  return '<div class="logPager">'+(count>1?arrow(page-1,'Previous','‹'):'')+'<div><small>'+caption+(count>1?' '+(page+1)+' / '+count:'')+'</small><b>'+title+'</b></div>'+
    (count>1?arrow(page+1,'Next','›'):'')+'</div>'
}
function row(t,emblem,btn,tab,worn){
  const isWeek=tab==='weekly',isHonor=tab==='honors'
  const done=isHonor?t.open:t.done
  const claimed=t.claimed||isWeek&&done
  const icon=isHonor?crest(t,emblem):t.destination==='academy'||t.id==='school'?'<img src="./academy.webp" alt="">':emblem(isWeek?8:faces[t.destination])
  const button=isHonor
    ?t.open?btn(worn===t.id?'Remove':'Wear','wear:'+t.id,worn===t.id?'':'primary'):'<span class="questLock">Locked</span>'
    :claimed?'<span class="questTick" aria-label="Completed">✓</span>'
    :t.done?btn('Collect','collect:'+t.id,'primary'):btn('Go','guide:'+t.id,'')
  const meter=t.goal>1&&!done?'<span class="questCount">'+t.progress+'/'+t.goal+'</span>':''
  const prize=isHonor?(t.open?(worn===t.id?'Equipped':'Crest unlocked'):'Island crest'):claimed?(isWeek?'+'+t.xp+' XP earned':'Collected'):bounty(t,emblem)
  return '<div class="questRow '+(claimed?'paid':done?'ready':'')+'"><div class="questIcon">'+icon+'</div>'+
    '<div class="questText"><b>'+t.title+'</b><small>'+t.description+'</small><div class="questPrize">'+meter+prize+'</div></div>'+button+'</div>'
}

function section(j,tab,page){
  if(tab==='story'){
    const c=j.chapters[page]
    return {rows:c.tasks,heading:pager(page,j.chapters.length,'Chapter',c.title,j.current),
      message:j.complete&&page===j.current?config.ending:c.intro,region:Math.floor(page/2)}
  }
  if(tab==='weekly'){
    const refresh=new Date(j.weekly.endsAt).toLocaleDateString('en-GB',{month:'short',day:'numeric',timeZone:'UTC'})
    return {rows:j.weekly.tasks,heading:pager(0,1,'New tasks on '+refresh+' UTC','Flight drills'),region:2,
      message:'Win any campaign battle with these tactics. Replays count. XP is automatic and yours to keep.'}
  }
  const honors=tab==='honors',list=honors?j.honors:j.side
  return {rows:list.slice(page*3,page*3+3),region:Math.min(2,page),
    heading:pager(page,Math.ceil(list.length/3),honors?'Crests':'Side quests',
      (honors?['First colors','Rising colors','Sky legends','Master skies']:['From the nest','Island life','Beyond the bay'])[page]),
    message:honors?'Wear a crest beside my portrait on your island. You can swap it for free. Crests never change combat stats.':
      ['Breeding takes 30 minutes, then hatching takes 30 more. Explore the islands while your egg rests.',
       'Your island is a home. Visit the Sanctuary, decorate the shore and meet new species.',
       'Collect six stars in a region to find its hidden trial. I’ve marked the chests on your map.'][page]}
}

export function openJournal(owner,{btn,modal,emblem,sound,commit,go}){
  let state=journey(owner),tab='story',page=newPage(state)
  modal('<div class="journeyPanel"></div>')
  const root=document.querySelector('.journeyPanel')
  const dialog=root.closest('[role=dialog]')
  dialog.setAttribute('aria-label','Keeper’s Journey')
  function draw(notice='',focus='close'){
    const j=state=journey(owner),h=equipped(j)
    const {rows,message,heading,region}=section(j,tab,page)
    const next=j.level===config.ranks.length?'Max level · '+j.xp+' XP':fraction(j)+' / '+config.levelXP+' XP'
    const goals=[...j.chapters.flatMap(c=>c.tasks),...j.side]
    const tally=goals.filter(t=>t.open&&t.done).length+' / '+goals.length+' quests'
    const status=j.ready.length>1?btn('Collect all · '+j.ready.length,'collect:all','small'): '<span class="keeperRank">'+(h?h.title:tally)+'</span>'
    root.innerHTML='<div class="logHead"><h2>Keeper’s Journey</h2>'+btn('Close','close','small')+'</div>'+
      '<div class="logTabs">'+Object.entries(tabs).map(([id,label])=>{
        const list=id==='story'?j.chapters.flatMap(c=>c.tasks):id==='side'?j.side:[]
        return '<button data-action="journalTab:'+id+'" aria-pressed="'+(tab===id)+'" class="'+(tab===id?'primary':'')+'">'+label+
          (list.some(x=>x.open&&x.done&&!x.claimed)?'<i aria-label="Reward ready"></i>':'')+'</button>'
      }).join('')+'</div>'+
      '<div class="miraScene biome'+region+'">'+portrait+'<div><b>Mira · Navigator</b><p>'+message+'</p></div></div>'+
      '<div class="keeperLevel"><div><b>Lv. '+j.level+' · '+j.rank+'</b>'+progress(j)+'<small>'+next+'</small></div>'+
      (notice?'<span class="logNotice" role="status">'+notice+'</span>':status)+'</div>'+
      '<div class="logPage">'+heading+'<div class="questList">'+rows.map(t=>row(t,emblem,btn,tab,j.worn)).join('')+'</div></div>'
    if(notice&&j.ready.length>1){
      const box=root.querySelector('.logNotice')
      setTimeout(()=>{if(box.isConnected)box.outerHTML=status},1500)
    }
    const action=[...root.querySelectorAll('button:not(:disabled)')].find(b=>b.dataset.action===focus)
    ;(action||root.querySelector('[aria-pressed=true]')).focus({preventScroll:true})
  }
  root.addEventListener('click',e=>{
    const button=e.target.closest('[data-action]')
    if(!button||button.disabled||button.dataset.action==='close')return
    e.stopPropagation()
    sound()
    const [a,v]=button.dataset.action.split(':')
    if(a==='journalTab'&&Object.hasOwn(tabs,v)){
      tab=v
      page=tab==='story'?newPage(state):0
      if(tab==='side')page=Math.max(0,Math.floor(state.side.findIndex(t=>t.done&&!t.claimed)/3))
      dialog.scrollTop=0
    }else if(a==='journalPage'){
      if(+v<0||+v>(tab==='story'?state.current:tab==='honors'?Math.ceil(state.honors.length/3)-1:2))return
      page=+v
    }else if(a==='guide'){
      const task=section(state,tab,page).rows.find(t=>t.id===v)
      if(task&&!task.done)go(owner,tab==='weekly'?{destination:'weekly'}:task)
      return
    }else if(a==='collect'){
      const reward=commit(owner,()=>collectQuest(owner,v))
      if(!reward)return
      sound('win')
      const after=journey(owner)
      const gained=after.level>state.level?'Level '+after.level+'! ':''
      if(tab==='story'&&after.chapters[page].tasks.every(t=>t.claimed)){
        page=v==='all'?after.current:Math.min(after.current,page+1)
        dialog.scrollTop=0
      }
      if(tab==='side'&&v!=='all'&&!after.side.slice(page*3,page*3+3).some(t=>t.done&&!t.claimed)){
        const ready=after.side.findIndex(t=>t.done&&!t.claimed)
        if(ready>=0)page=Math.floor(ready/3)
      }
      draw(gained+'+'+reward.xp+' XP'+money(reward.coins)+(reward.food?' +'+reward.food+' food':''))
      return
    }else if(a==='wear'){
      if(!commit(owner,()=>wearHonor(owner,state.worn===v?'':v)))return
    }else return
    draw('',button.dataset.action)
  })
  draw()
}
