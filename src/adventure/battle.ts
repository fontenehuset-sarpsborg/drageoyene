import {book} from '../../docs/species.mjs'
import {layout} from '../../docs/lab/arena/layout.mjs'
import {defs,icon} from '../../docs/lab/arena/icons.mjs'
import {project} from '../../docs/lab/arena/aim.mjs'
import {advanceCast} from '../lab/arena/feel.mjs'
import {sound} from '../lab/arena/sound'
import {battleStage,voice} from './battle-stage'
import {allMoves,profile,preview,legal,targetSide,intent,statuses,combos} from './combat.mjs'

type Options={
  state:any,low:boolean,muted:boolean,title:string,boss:number,
  finish:(moves:any[])=>void,leave:()=>void,enemyName:string
}
type Choice={actor:number,move:string,target:number}
const {min,max}=Math
const range=[0,1,2]
const icons={Light:'sig-duskfire',Earth:'sig-fern',Ice:'sig-wraith',Storm:'sig-voltclaw'}
const title={attack:'Strike',mark:'Mark',skill:'Skill',signature:'Special',ultimate:'Ultimate'}
const palette={actor:'#ffda58',primary:'#ff714f',secondary:'#5bebff',support:'#74ffad'}
const sign={primary:'⊕',secondary:'↳',support:'✚'}
const escape=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const element=(name:string)=>icon(icons[name]||name)
const cross='<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/></svg>'
const counterArrow='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 5-6 6 6 6M4 11h11q6 0 6 6v2" stroke="currentColor" stroke-width="3.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
const crown='<svg aria-hidden="true" viewBox="0 0 32 24"><path d="m2 4 8 6 6-9 6 9 8-6-4 18H6Z" fill="#ffd970" stroke="#80331c" stroke-width="2"/><path d="M8 18h16" stroke="#ab4a0b" stroke-width="2"/></svg>'
const chimes=sound()
function spellIcon(id:string,key:string){
  const spec=profile(id).moves[key]
  if(key==='signature'){
    if(spec.ally)return icon(spec.ward?'sig-fern':'sig-brook')
    if(spec.interrupt)return icon('sig-voltclaw')
    if(spec.freeze)return icon('sig-wraith')
    if(spec.ignite)return icon('sig-ember')
    return icon('sig-'+id)||icon('sig-'+voice(id,spec.element))
  }
  return icon(key==='ultimate'?id:key)||element(spec.element)
}

export function mountBattle(root:HTMLElement,opts:Options):()=>void{
  let state=opts.state,choice:Choice={actor:0,move:'attack',target:0},foe=0
  const low=opts.low,history:Choice[]=[]
  let muted=opts.muted,speed=1,paused=false,disposed=false,done=false
  let plan:any,cast:any=null,beatIndex=0,t=0,last=0,raf=0,flash=0
  let slots:any[][]=[[],[]],colors:string[][]=[[],[]]
  const host=document.createElement('section')
  host.className='abBattle'
  host.setAttribute('aria-label','Dragon battle')
  host.dataset.boss=String(opts.boss)
  host.dataset.motion=low?'low':'full'
  host.innerHTML=defs+`
  <div class="abBoard">
    <div class="abArea"><canvas class="abFloor" aria-hidden="true"></canvas><canvas class="abFx" aria-hidden="true"></canvas>
      <svg class="abAim" aria-hidden="true"><path stroke="#082440" stroke-width="7"/><path stroke="#fff7b5" stroke-width="3"/><circle r="0" stroke="#ffe373" stroke-width="3"/></svg>
      <div class="abTargets">${[0,1].map(s=>range.map(i=>`<button type="button" class="abUnit" data-unit="${s}-${i}"></button>`).join('')).join('')}</div>
    </div>
    <div class="abBelt">${allMoves.map(key=>`<button type="button" data-move="${key}" class="abOrb"></button>`).join('')}</div>
    <div class="abToast" role="status" hidden></div>
    <header class="abTop">
      <button type="button" class="abRound" data-ab="pause" aria-label="Pause battle"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4h5v16H5zM14 4h5v16h-5z"/></svg></button>
      <div><div class="abTitle"></div><div class="abReply"></div></div>
      <button type="button" class="abRound" data-ab="speed" aria-label="Double battle speed" aria-pressed="false">1×</button>
    </header>
    <footer class="abDock">
      <button type="button" class="abRound" data-ab="info" aria-label="Powers and battle guide">i</button>
      <div class="abDetails" aria-live="polite"><div class="abAction"></div><div class="abHint"></div></div>
      <button type="button" class="abGold" data-ab="cast"></button>
    </footer>
  </div>
  <div class="abCurtain" hidden>
    <div class="abMenu" role="dialog" aria-modal="true" aria-label="Battle paused">
      <div class="abScroll" tabindex="0"></div>
      <div class="abTools"><button type="button" data-ab="leave">Retreat</button><button type="button" data-ab="sound"></button><button type="button" class="abGold" data-ab="resume">Resume</button></div>
    </div>
  </div>`
  root.append(host)
  const get=(sel:string)=>host.querySelector<HTMLElement>(sel)!
  const control=(key:string)=>get('[data-ab="'+key+'"]') as HTMLButtonElement
  const board=get('.abBoard'),area=get('.abArea'),belt=get('.abBelt')
  const toast=get('.abToast'),head=get('.abTitle'),reply=get('.abReply')
  const action=get('.abAction'),hint=get('.abHint'),commit=control('cast')
  const curtain=get('.abCurtain'),guide=get('.abScroll')
  const units=[0,1].map(s=>range.map(i=>get('[data-unit="'+s+'-'+i+'"]') as HTMLButtonElement))
  const spells=allMoves.map(k=>get('[data-move="'+k+'"]') as HTMLButtonElement)
  const view=battleStage(host,state.teams.flat().map(u=>u.id),low,request)
  const named=(s:number,i:number)=>book[state.teams[s][i].id].name
  const current=()=>state.teams[0][choice.actor]
  const targetTeam=()=>targetSide(state,choice.actor,choice.move)
  const available=(key:string)=>range.filter(target=>legal(state,{actor:choice.actor,move:key,target}))
  const turn=()=>'<small>Turn '+(state.turn+1)+'</small> '
  function request(){
    if(!raf&&!disposed&&!done&&!paused&&!document.hidden)raf=requestAnimationFrame(tick)
  }
  function notify(message:string){
    toast.hidden=false;toast.textContent=message
    clearTimeout(flash);flash=window.setTimeout(()=>toast.hidden=true,2300)
  }
  function fit(){
    // Keep the complete power name at every width. The target is also on
    // the colour-coded HP plate, so it can drop out on a narrow phone.
    for(const el of [action,hint,reply,head]){
      el.style.fontSize=''
      const full=el.dataset.full
      if(full)el.textContent=full
      const minSize=el===action||el===head?14:10
      if(el.clientWidth&&el.scrollWidth>el.clientWidth){
        const px=parseFloat(getComputedStyle(el).fontSize)*el.clientWidth/el.scrollWidth
        el.style.fontSize=max(minSize,px-.3)+'px'
        if(el.scrollWidth>el.clientWidth&&el.dataset.short)el.textContent=el.dataset.short
      }
    }
  }
  function resize(){
    const w=area.clientWidth,h=area.clientHeight
    if(!w||!h)return
    const a=layout(w,0,h)
    host.dataset.vertical=String(a.tall)
    host.dataset.tight=String(!a.tall&&h<252)
    host.style.setProperty('--ab-size',a.size+'px')
    spells.forEach((el,i)=>{
      const b=a.belt[i]
      el.style.left=b.x+'px';el.style.top=b.y+'px'
    })
    for(const s of [0,1]){
      const leader=s?max(0,state.teams[s].findIndex(u=>u.hp)):choice.actor
      const order=[leader,...range.filter(i=>i!==leader)]
      for(const [j,i] of order.entries()){
        const seat=a.seats[s][j],u=units[s][i]
        if(!a.tall&&j===2)seat.y=min(seat.y,h-39)
        if(a.tall&&s&&j===0)seat.y+=max(0,seat.w*.81-seat.y+2)
        slots[s][i]=seat
        const {x,y,w:size}=seat
        const cap=max(71,min(size*.86,134))
        u.style.left=max(cap/2+1,min(w-cap/2-1,x))+'px'
        u.style.top=y+'px'
        u.style.width=max(cap,size*.94)+'px'
        u.style.height=max(44,size*.82+31)+'px'
        u.style.setProperty('--ab-plate',cap+'px')
        u.style.setProperty('--ab-text',max(10,min(14,size*.095))+'px')
        const crowded=!a.tall&&j===2&&h<380
        u.style.setProperty('--ab-badge-x',(crowded?(s?-1:1)*size*.69:0)+'px')
        u.style.setProperty('--ab-badge-y',(crowded?size*.38:!a.tall&&j===0||a.tall&&s&&j===0?-9:0)+'px')
      }
    }
    fit()
    view.resize(w,h,a.tall)
    request()
  }
  function cards(now:any,beat:any,forecast:boolean){
    const projected=project(state,beat)
    const next=forecast?intent(state):null
    for(const s of [0,1])for(const i of range){
      const btn=units[s][i],u=now.teams[s][i],row=projected[s][i]
      const acting=s===beat.side&&i===beat.actor
      const response=s===1&&i===next?.actor
      const tone=acting?'actor':row.role
      colors[s][i]=palette[tone]||''
      Object.assign(btn.dataset,{hp:u.hp,focus:u.focus,kind:tone,id:u.id,boss:u.boss})
      btn.disabled=!u.hp||!forecast
      btn.hidden=!u.hp
      if(!u.hp)continue
      btn.style.setProperty('--ab-line',palette[tone]||'#a6ebff')
      const hp=forecast?max(0,min(u.max,row.hp)):u.hp
      const active=statuses(u).filter(t=>t.name!=='Captain').map(t=>t.name)
      const diff=hp-u.hp
      const change=diff?((diff>0?'+':'−')+Math.abs(diff)):''
      const marker=row.role==='primary'?cross:sign[row.role]||''
      const label=book[u.id].name
      const extra=active.length?active[0]+(active.length>1?' +'+(active.length-1):''):''
      const affinity=forecast&&row.factor&&row.factor!==1?(row.factor>1?'▲':'▼')+'×'+row.factor:''
      const status=forecast?(extra||affinity):''
      btn.setAttribute('aria-pressed',String(acting||row.main))
      btn.setAttribute('aria-label',[s?'Rival':'Ally',label,u.hp+' of '+u.max+' HP',u.focus+' focus',
        u.boss?'Captain':'',response?'Next to act':'',...active,change&&change+' HP',affinity].filter(Boolean).join(', '))
      btn.innerHTML=`
        ${status?'<span class="abStatus">'+status+'</span>':''}
        <span class="abPlate">
          <span class="abName">${response?'<b>'+counterArrow+'</b>':''}${u.boss?crown:''}<span>${label}</span></span>
          <span class="abBar">
            <i style="width:${100*max(u.hp,hp)/u.max}%;--ab-stripe:${diff>0?'#5dfbb4':'#ff8655'}"></i>
            <i style="width:${100*min(u.hp,hp)/u.max}%"></i>
            ${element(book[u.id].elements[0])}<strong>${u.hp}</strong>
            ${marker?'<b>'+marker+'</b>':''}
          </span>
          <span class="abFocus">${range.map(n=>'<i class="'+(n<u.focus?'abLit':'')+'"></i>').join('')}</span>
        </span>`
    }
  }

  function powerBar(){
    const u=current()
    for(const [i,el] of spells.entries()){
      const key=allMoves[i],info=profile(u.id).moves[key]
      const wait=info.cooldown&&u.cooldown
      const locked=!available(key).length
      el.dataset.locked=String(locked)
      el.dataset.support=String(!!info.ally)
      el.setAttribute('aria-pressed',String(choice.move===key))
      el.setAttribute('aria-label',info.name+', '+(wait?'ready in '+wait+' turns':info.cost+' focus')+(locked?', unavailable':'')+'. '+info.desc)
      el.innerHTML=spellIcon(u.id,key)+'<span>'+title[key]+'</span>'+
        (info.cost?'<b>'+(wait?'◷ '+wait:info.cost)+'</b>':'')
    }
  }

  function predict(){
    const key=choice.move
    if(!legal(state,choice)){
      const targets=available(key)
      if(targets.length)choice.target=targets[0]
      else choice={actor:choice.actor,move:'attack',target:available('attack')[0]}
    }
    plan=preview(state,choice)
    const [hit,counter]=plan.beats
    const next=intent(state),spec=profile(current().id).moves[choice.move]
    const charged=!!next?.charged&&!!counter
    const rival=targetTeam()===1
    if(rival)foe=choice.target
    Object.assign(host.dataset,{phase:'ready',turn:state.turn,actor:choice.actor,move:choice.move,
      target:choice.target,side:targetTeam(),charged})
    head.innerHTML=turn()+(opts.boss?crown:'')+escape(opts.title)
    const net=(beat:any,s:number)=>beat.events.filter(e=>e.side===s&&!e.upkeep).reduce((n,e)=>n+e.delta,0)
    const effect=(beat:any)=>{
      const v=net(beat,beat.targetSide)
      const spread=beat.events.some(e=>!e.upkeep&&e.side===beat.targetSide&&e.index!==beat.target&&e.delta)
      return v?(v>0?' +':' −')+Math.abs(v)+(spread?' total':''):''
    }
    const spread=counter?.events.some(e=>e.side===counter.targetSide&&e.index!==counter.target&&e.delta&&!e.upkeep)
    const expected=counter?(spread?effect(counter):' → '+named(next.targetSide,next.target)+effect(counter)):''
    reply.dataset.short=counter?(charged?'Charged · ':next.name+' ')+expected:''
    reply.innerHTML=counter?(charged?'Charged · ':counterArrow+' ')+next.name+expected:
      plan.after.winner===0?'Winning blow':plan.after.winner===2?'Draw':plan.after.winner===1?'Last stand':'Counter stopped'
    const result=(hit.critical?'CRIT · ':'')+(hit.combo||spec.name)+effect(hit)
    action.dataset.short=result
    action.dataset.full=result+' → '+named(hit.targetSide,hit.target)
    hint.dataset.full=!rival?'Tap an ally to help':choice.move==='attack'?
      (state.turn===0?'Pick a dragon, move and rival':'Gain 1 focus · Tap a rival to aim'):
      choice.move==='mark'?'Gain 2 focus · Prime a combo':spec.hint||spec.desc
    hint.dataset.short=choice.move==='attack'?'Tap a rival to aim':choice.move==='mark'?'Gain 2 focus · Mark':spec.element+' · '+spec.cost+' focus'
    commit.textContent=choice.move==='attack'?'Strike':'Cast'
    commit.setAttribute('aria-label',spec.name+' on '+named(hit.targetSide,hit.target))
    belt.hidden=false
    powerBar();cards(state,hit,true);resize()
  }

  function choose(key:string){
    const legalTargets=available(key),u=current()
    const spec=profile(u.id).moves[key]
    if(!legalTargets.length){
      notify(spec.name+' · '+(spec.cooldown&&u.cooldown?'Ready in '+u.cooldown+' turns':
        u.focus<spec.cost?'Needs '+spec.cost+' focus. Try Mark.':'No valid targets.'))
      return
    }
    choice.move=key
    if(targetTeam()===0){
      const team=state.teams[0]
      const next=intent(state)
      choice.target=spec.ward&&next?.targetSide===0?next.target:legalTargets.sort((a,b)=>
        team[b].max-team[b].hp-(team[a].max-team[a].hp))[0]
    }else choice.target=foe
    predict()
  }
  function pick(s:number,i:number){
    if(s===targetTeam()){
      if(!legal(state,{...choice,target:i})){notify('This dragon is immune. Choose another.');return}
      choice.target=i
    }else if(!s)choice={actor:i,move:'attack',target:foe}
    else choice={actor:choice.actor,move:'attack',target:i}
    predict()
  }

  function play(cue:Parameters<typeof chimes.play>[0]){
    if(muted||paused)return
    const b=cast.beat,id=state.teams[b.side][b.actor].id
    chimes.play(cue,voice(id,b.element),b.move,speed,low)
  }
  function begin(){
    const beat=plan.beats[beatIndex]
    const spec=profile(state.teams[beat.side][beat.actor].id).moves[beat.move]
    cast={beat,p:0,hit:false,ko:beat.events.some(e=>e.delta<0&&!beat.after.teams[e.side][e.index].hp)}
    host.dataset.phase='casting'
    host.dataset.charged=String(!!beat.charged)
    head.textContent=beat.combo||spec.name
    reply.dataset.short=''
    reply.textContent=(beat.side?'Counter · ':'')+named(beat.side,beat.actor)+' → '+named(beat.targetSide,beat.target)
    action.dataset.full=action.dataset.short=''
    hint.dataset.full=hint.dataset.short=''
    action.textContent=beat.charged?'Charged attack':beat.side?'Rival’s turn':named(0,beat.actor)
    hint.textContent=spec.hint||spec.desc
    belt.hidden=true
    commit.textContent='Skip';commit.setAttribute('aria-label','Skip exchange')
    cards(state,beat,false)
    fit()
    play('cast')
    last=0;request()
  }
  function advance(dt:number){
    if(advanceCast(cast,dt,speed,low)){
      const beat=cast.beat
      cards(beat.after,beat,false)
      const hit=beat.events.filter(e=>e.side===beat.targetSide&&e.index===beat.target)
      play(cast.ko?'ko':beat.critical?'critical':hit.some(e=>e.label==='Dodge')?'dodge':
        hit.some(e=>e.delta>0)?'heal':hit.some(e=>e.label==='Ward')?'guard':'hit')
    }
    if(cast.p<1)return
    state=cast.beat.after
    if(++beatIndex<plan.beats.length)begin()
    else complete()
  }
  function complete(){
    state=plan.after;cast=null
    if(state.winner!==null){
      host.dataset.phase='done'
      done=true
      opts.finish(history)
      return
    }
    const actor=current().hp?choice.actor:state.teams[0].findIndex(u=>u.hp)
    choice={actor,move:'attack',target:foe}
    predict()
  }
  function tick(ms:number){
    raf=0
    if(paused||disposed||done||document.hidden)return
    const dt=last?(ms-last)/1000:0
    if(last&&dt<(cast ? .014 : .03)){request();return}
    last=ms
    const elapsed=min(.1,dt)
    if(!low)t+=elapsed
    if(cast)advance(elapsed)
    if(done||disposed)return
    view.draw(state,slots,colors,t,cast,dt)
    if(cast||!low&&host.dataset.render==='live')request()
  }

  function soundLabel(){
    control('sound').textContent=muted?'Sound off':'Sound on'
    control('sound').setAttribute('aria-pressed',String(!muted))
  }
  let back:HTMLElement|null=null
  function pause(info=false){
    drop()
    paused=true;host.dataset.phase='paused'
    chimes.enable(false)
    back=document.activeElement as HTMLElement
    board.inert=true;toast.hidden=true
    const u=current(),next=intent(state)
    const powers=profile(u.id).moves
    const header='<h2>'+escape(info?book[u.id].name+' · Powers':'Battle paused')+'</h2>'+
      '<p>'+escape(opts.title)+' · '+escape(opts.enemyName)+' · Turn '+(state.turn+1)+'</p>'
    const intro='<h3>How to battle</h3><p>Tap your dragon, choose a move, then tap a rival. The striped bar previews the change in HP. Confirm with the gold button. A green spell helps a teammate instead. You can also drag a move onto a dragon and release to cast.</p>'+
      '<p>Strike gives one focus diamond. Mark gives two and sets up a stronger spell. Skills and specials cost one. Save three for your ultimate. Tap the arrowed rival to stop its counter with a stun or knockout.</p>'
    const forecast=next?'<h3>Next reply</h3><p><b>'+named(1,next.actor)+' · '+(next.charged?'Charged ':'')+next.name+
      '</b> → '+named(next.targetSide,next.target)+'. '+next.desc+'</p>':''
    const moves='<h3>'+book[u.id].name+' · '+u.focus+'/3 focus</h3>'+allMoves.map(k=>{
      const a=powers[k]
      return '<p>'+spellIcon(u.id,k)+'<b>'+a.name+'</b> · '+(a.physical?'Physical':a.element)+(a.cost?' · '+a.cost+' focus':'')+
        (a.cooldown?' · '+a.cooldown+' turn recharge':'')+'<br>'+a.desc+'</p>'
    }).join('')
    guide.innerHTML=header+(info?moves+forecast+intro:forecast+intro+moves)+
      state.teams.map((team,s)=>'<h3>'+(s?escape(opts.enemyName):'Your flight')+'</h3>'+team.map(v=>{
        const d=book[v.id],spec=profile(v.id)
        return '<p><b>'+d.name+'</b> · '+d.elements.join(' / ')+' · '+d.role+'<br>'+v.hp+'/'+v.max+' HP · '+v.attack+' ATK · '+v.focus+' focus<br>'+
          (spec.passive?'<b>'+spec.passive+'</b> · '+spec.effect:'')+
          statuses(v).map(t=>'<br><b>'+t.name+'</b> · '+t.desc).join('')+'</p>'
      }).join('')).join('')+'<h3>Mark combos</h3>'+combos.map(c=>'<p><b>'+c.name+'</b> · '+c.elements.join(' + ')+'<br>'+c.desc+'</p>').join('')+
      '<p>Retreat ends this attempt. Return to the map to try again.</p>'
    curtain.hidden=false;guide.scrollTop=0
    soundLabel();control('resume').focus({preventScroll:true})
  }
  function resume(){
    paused=false;board.inert=false;curtain.hidden=true
    host.dataset.phase=cast?'casting':'ready'
    if(!muted)chimes.enable(true)
    last=0;request()
    if(back&&board.contains(back))back.focus({preventScroll:true})
  }
  // A drag uses the same legal target and resolver preview as tap + confirm.
  // The pointer must cross the dead zone and finish over a living recipient.
  const aim=host.querySelector<SVGSVGElement>('.abAim')!
  let drag:{pointer:number,x:number,y:number,button:HTMLButtonElement,move:string,
    original:Choice,foe:number,active:boolean,target:number}|null=null
  let suppress:HTMLButtonElement|null=null
  function down(e:PointerEvent){
    if(disposed||done||cast||paused||drag||!e.isPrimary||e.button!==0)return
    suppress=null
    const button=(e.target as Element).closest<HTMLButtonElement>('[data-move]')
    if(!button||button.dataset.locked==='true')return
    button.setPointerCapture(e.pointerId)
    drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,button,move:button.dataset.move!,
      original:{...choice},foe,active:false,target:-2}
  }
  function track(e:PointerEvent){
    if(!drag||drag.pointer!==e.pointerId||paused||cast||done)return
    if(!drag.active){
      if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<13)return
      drag.active=true
      toast.hidden=true
      choose(drag.move)
    }
    const rect=area.getBoundingClientRect()
    const x=e.clientX-rect.left,y=e.clientY-rect.top
    const fromX=drag.x-rect.left,fromY=drag.y-rect.top
    const side=targetTeam()
    const target=available(drag.move).find(i=>{
      const u=units[side][i].getBoundingClientRect()
      return e.clientX>=u.left&&e.clientX<=u.right&&e.clientY>=u.top&&e.clientY<=u.bottom
    })??-1
    if(target!==drag.target){
      drag.target=target
      if(target!==-1){
        choice.target=target
        predict();commit.textContent='Release'
      }else{
        action.textContent=side?'Aim at a rival':'Aim at an ally'
        hint.textContent='Release on the dragon to cast'
        commit.textContent='Aim'
      }
    }
    const d='M'+fromX+' '+fromY+' Q'+((x+fromX)/2+min(33,Math.abs(y-fromY)*.18))+' '+((y+fromY)/2-14)+' '+x+' '+y
    for(const path of aim.querySelectorAll('path'))path.setAttribute('d',d)
    const dot=aim.querySelector('circle')!
    dot.setAttribute('r',target===-1?'7':'14')
    dot.setAttribute('cx',String(x));dot.setAttribute('cy',String(y))
  }
  function drop(e?:PointerEvent){
    if(!drag||e&&drag.pointer!==e.pointerId)return
    const release=e?.type==='pointerup'
    if(release&&drag.active)track(e)
    const gesture=drag
    drag=null
    if(!gesture.active)return
    suppress=gesture.button
    for(const path of aim.querySelectorAll('path'))path.removeAttribute('d')
    aim.querySelector('circle')!.setAttribute('r','0')
    if(release&&gesture.target!==-1){
      if(!muted)chimes.enable(true)
      history.push({...choice});beatIndex=0;begin()
    }else{
      choice=gesture.original;foe=gesture.foe;predict()
    }
  }
  function click(e:MouseEvent){
    if(disposed||done)return
    const btn=(e.target as Element).closest('button')
    if(!btn||btn.disabled||drag)return
    if(suppress===btn&&e.detail){suppress=null;return}
    const key=btn.dataset.ab
    if(paused){
      if(key==='resume')resume()
      if(key==='leave'){done=true;opts.leave()}
      if(key==='sound'){muted=!muted;soundLabel()}
      return
    }
    toast.hidden=true
    if(key==='pause'||key==='info'){pause(key==='info');return}
    if(!muted)chimes.enable(true)
    if(key==='speed'){
      speed=speed===1?2:1
      btn.textContent=speed+'×'
      btn.setAttribute('aria-pressed',String(speed===2))
    }else if(key==='cast'){
      if(cast){chimes.enable(false);complete()}
      else{history.push({...choice});beatIndex=0;begin()}
    }else if(!cast){
      if(!muted)chimes.play('tap')
      if(btn.dataset.unit){
        const [s,i]=btn.dataset.unit.split('-').map(Number)
        pick(s,i)
      }else if(btn.dataset.move)choose(btn.dataset.move)
    }
  }
  function keyboard(e:KeyboardEvent){
    if(done||disposed||e.defaultPrevented)return
    if(e.key==='Escape'){e.preventDefault();if(paused)resume();else pause()}
    if(e.key==='Tab'&&paused){
      const focus=document.activeElement
      if(e.shiftKey&&focus===guide){e.preventDefault();control('resume').focus()}
      else if(!e.shiftKey&&focus===control('resume')){e.preventDefault();guide.focus()}
    }
  }
  function visible(){
    if(document.hidden){drop();chimes.enable(false);return}
    last=0;request()
  }
  const observer=new ResizeObserver(resize)
  observer.observe(area)
  host.addEventListener('click',click)
  host.addEventListener('pointerdown',down)
  host.addEventListener('pointermove',track)
  host.addEventListener('pointerup',drop)
  host.addEventListener('pointercancel',drop)
  host.addEventListener('lostpointercapture',drop)
  document.addEventListener('visibilitychange',visible)
  document.addEventListener('keydown',keyboard)
  predict()
  return ()=>{
    if(disposed)return
    disposed=true
    clearTimeout(flash);cancelAnimationFrame(raf);observer.disconnect()
    host.removeEventListener('click',click)
    host.removeEventListener('pointerdown',down)
    host.removeEventListener('pointermove',track)
    host.removeEventListener('pointerup',drop)
    host.removeEventListener('pointercancel',drop)
    host.removeEventListener('lostpointercapture',drop)
    document.removeEventListener('visibilitychange',visible)
    document.removeEventListener('keydown',keyboard)
    chimes.enable(false);view.dispose();host.remove()
  }
}
