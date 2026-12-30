import {el,fill,sheet} from '../ui.mjs'
import {studio,syncBar} from '../studio.mjs'
import {ages,title,families} from './milestones.mjs'
import {crop} from './plan-gallery.mjs'
import {checkedView} from './turnaround.mjs'
import {votes,reasons,sets,deck,preferences,recordVote,summary,why,scopeLabel} from './swipe-data.mjs'

const button=(label,onclick,props={})=>el('button',{type:'button',onclick,...props},label)
const row=(name,...children)=>el('div',{class:'sw-'+name},...children)
const picker=(label,options,value,onpick)=>el('select',{'aria-label':label,onchange:e=>onpick(e.target.value)},
  options.map(([key,name])=>el('option',{value:key,selected:key===value},name)))
const rated=r=>r&&['like','change'].includes(r.vote)
const icons={change:'×',later:'◷',like:'♥'}
const scope=item=>scopeLabel(item.r,item.age)

// A vertical pan belongs to the page. A short or cancelled drag always returns the card.
function dragCard(card,badge,choose){
  let drag,suppress=false
  card.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    suppress=false
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,limit:Math.min(110,card.clientWidth*.21)}
  }
  card.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return
    const x=e.clientX-drag.x,y=e.clientY-drag.y
    if(!drag.started){
      if(Math.max(Math.abs(x),Math.abs(y))<9)return
      suppress=true
      if(Math.abs(x)<1.2*Math.abs(y)){drag=null;return}
      drag.started=true
      card.setPointerCapture(e.pointerId)
    }
    card.style.transform='translateX('+x+'px) rotate('+Math.max(-9,Math.min(9,x/16))+'deg)'
    const side=x<0?'change':'like'
    badge.dataset.side=side
    badge.textContent=votes[side]
    badge.style.opacity=String(Math.min(1,Math.abs(x)/drag.limit))
  }
  function end(e){
    if(!drag||drag.id!==e.pointerId||e.type==='lostpointercapture'&&e.target!==card)return
    const d=drag;drag=null
    card.style.transform=''
    badge.style.opacity='0'
    const dx=e.clientX-d.x
    if(d.started&&e.type==='pointerup'&&Math.abs(dx)>=d.limit)choose(dx<0?'change':'like')
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])card.addEventListener(type,end)
  card.addEventListener('click',e=>{
    if(suppress&&e.detail){e.stopImmediatePropagation();suppress=false}
  },true)
}

function artwork(ws,item,preview,choose,select,status){
  const {thumb,panels,heading}=item
  const stages=Object.keys(ages).filter(k=>panels[k])
  const shown=stages.length===1?stages[0]:item.age||preview
  const image=a=>crop(thumb,panels[a],heading+' · '+ages[a])
  const zoom=()=>{
    const img=el('img',{class:'sw-sheet',src:thumb,alt:heading})
    const message=el('small',{role:'status'})
    const open=button('Hent originalbilde',async()=>{
      open.disabled=true
      try{
        const blob=await checkedView(ws,item.r.file)
        if(!dialog.open)return
        const current=ws.get(item.r.id)
        if(current?.updated!==item.r.updated||current.file?.hash!==item.hash)throw Error()
        const url=URL.createObjectURL(blob)
        dialog.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
        img.src=url
        await img.decode()
        open.remove()
      }catch{
        img.src=thumb;open.disabled=false
        message.textContent='Kunne ikke åpne originalen. Sjekk synkronisering og prøv igjen.'
      }
    })
    const dialog=sheet(heading,()=>[img,item.group==='studio'&&open,message],{back:true})
  }
  const badge=el('span',{class:'sw-stamp','aria-hidden':'true'})
  const picture=button([...(shown==='all'?stages.map(image):[image(shown)]),badge],zoom,
    {class:'sw-art','aria-label':'Forstørr hele forslaget'})
  dragCard(picture,badge,choose)
  const tabs=stages.length===1?el('small',{},'Kun Adult'):(item.age?stages:[...stages,'all']).map(a=>{
    const vote=item.age&&status(a)
    const name=ages[a]||'Alle tre'
    return button([name,icons[vote]&&el('b',{'aria-hidden':true},icons[vote])],()=>select(a),
      {'aria-pressed':shown===a,'data-answer':icons[vote]?vote:null,'aria-label':votes[vote]?name+' · '+votes[vote]:name})
  })
  return row('card',row('title',el('h2',{},heading),el('small',{},sets[item.group])),picture,row('ages',tabs))
}

export function swipePage(family){
  const modes=row('modes')
  const top=row('top',el('a',{href:family?'#pipeline/'+family.id+'?plan=all':'#pipeline','aria-label':'Tilbake'},'‹',el('span',{},' Tilbake')),el('h1',{},'Sveip'),modes)
  const body=el('div',{},'Henter forslag …')
  const message=el('p',{class:'sw-status',role:'status'})
  const page=el('div',{class:'ap sw-page'},top,message,body)
  studio().then(ws=>{
    if(!page.isConnected)return
    page.append(syncBar(ws))
    let perAge=new URLSearchParams(location.hash.split('?')[1]).get('sveip')!=='kort'
    let items=[],answers,group='all',arch=family?.id||'all',preview='all',list=false,filter='all'
    let edit=null,postponed=null,pending=false,shortcut,shown,changed=false
    const history=[],drafts=new Map()
    const selector=(g,a)=>items.filter(i=>(g==='all'||g===i.group)&&(a==='all'||a===i.r.arch))
    const selected=()=>selector(group,arch)
    const get=i=>answers.get(i.key)
    const visible=i=>get(i)&&get(i).vote!=='open'
    const undoable=()=>history.findLastIndex(h=>selected().some(i=>i.key===h.item.key))
    function reload(){
      items=deck(ws,perAge)
      answers=preferences(ws,items)
      changed=false;message.textContent=''
    }
    function warn(text){message.textContent=text}
    function switchMode(individual){
      if(pending||individual===perAge)return
      perAge=individual
      const url=new URL(location.href)
      url.hash=url.hash.split('?')[0]+'?sveip'+(perAge?'':'=kort')
      window.history.replaceState(window.history.state,'',url)
      const previous=list?null:shown
      edit=null;postponed=null;filter='all';preview='all'
      reload()
      // Stay on the same proposal when switching modes, unless already answered.
      const related=previous&&selected().find(i=>i.r.id===previous.r.id&&!visible(i))
      paint(related)
    }
    function reset(){
      edit=null;list=false;filter='all';postponed=null
      reload();paint()
    }
    function showList(){
      edit=null;list=true;postponed=null
      reload();paint()
    }
    function controls(){
      const groups=[['all','Alle'],...Object.entries(sets)].map(([k,v])=>[k,v+' · '+selector(k,'all').length])
      const available=families.filter(p=>selector(group,p.id).length)
      return row('tools',picker('Forslagsgruppe',groups,group,v=>{
        group=v;if(!selected().length)arch='all';reset()
      }),picker('Arkitektur',[['all','Alle familier'],...available.map(p=>[p.id,title(p)])],arch,v=>{arch=v;reset()}),
      edit?button('Avbryt',showList):list||postponed?button('Til køen',reset):button('Mine valg',showList))
    }
    function answerList(cards){
      const done=cards.filter(visible).sort((a,b)=>get(b).updated.localeCompare(get(a).updated))
      const entries=k=>done.filter(i=>k==='all'||get(i).vote===k)
      const filtered=entries(filter)
      return [row('filter',[['all','Alle'],...Object.entries(votes)].map(([k,label])=>
        button(label+' '+entries(k).length,()=>{filter=k;paint()},{'aria-pressed':k===filter}))),
        !filtered.length&&el('p',{},'Ingen valg her ennå.'),
        filtered.map(i=>button([crop(i.thumb,i.panels[i.age||'adult'],i.heading),el('span',{},el('strong',{},i.heading+' · '+scope(i)),
          el('small',{},sets[i.group]+' · '+summary(get(i))))],()=>{
            edit=i;list=false;paint();top.scrollIntoView({block:'start'})
          },{class:'sw-result'}))]
    }
    async function save(item,before,vote,picks,note,undo){
      if(pending||!page.isConnected)return
      pending=true
      const controls=page.querySelectorAll('button:not(:disabled),select:not(:disabled),input:not(:disabled)')
      controls.forEach(n=>n.disabled=true)
      let saved
      try{
        saved=await recordVote(ws,item,before,vote,picks,note)
      }catch(e){
        controls.forEach(n=>n.disabled=false)
        warn(e.plain?e.message:'Kunne ikke lagre. Prøv igjen.')
        message.append(button('Hent siste',reset))
        return
      }finally{pending=false}
      if(!page.isConnected)return
      if(undo!==undefined){
        const [reverted]=history.splice(undo,1)
        // Restoring the old answer creates a new revision. Rebase only our own
        // preceding edit, never an unrelated change received through sync.
        const prior=history.findLast(h=>h.item.key===item.key)
        if(prior&&prior.after.updated===reverted.before?.updated)prior.after=saved
        postponed=null;edit=null;list=false
        if(vote==='open')drafts.set(item.key,before.note||'')
        else drafts.delete(item.key)
      }else{
        history.push({item,before,after:saved})
        drafts.delete(item.key)
        if(edit){edit=null;list=true}
        if(postponed){postponed=postponed.filter(i=>i.key!==item.key);if(!postponed.length)postponed=null}
      }
      reload()
      // Finishing a different age first should not skip its unanswered siblings.
      const next=perAge&&!list&&!postponed&&selected().find(i=>i.r.id===item.r.id&&!visible(i))
      paint(undo!==undefined?item:next)
    }
    function undo(){
      const n=undoable(),h=history[n]
      if(!h)return
      save(h.item,h.after,h.before?.vote||'open',why(h.before),h.before?.note||'',n)
    }
    function drawCard(i){
      const before=get(i),actions=row('actions')
      const siblings=items.filter(x=>x.r.id===i.r.id)
      const sibling=a=>siblings.find(s=>s.age===a)
      const select=a=>{
        if(i.age)paint(sibling(a))
        else{preview=a;paint(i)}
      }
      const memo=el('input',{type:'text',maxlength:600,placeholder:'Kommentar · '+scope(i),'aria-label':'Kommentar · '+scope(i),
        value:drafts.get(i.key)??before?.note??'',oninput:()=>drafts.set(i.key,memo.value)})
      function choose(v){
        if(pending||!actions.isConnected||document.querySelector('dialog[open]'))return
        if(v!=='change'){save(i,before,v,[],memo.value);return}
        const boxes=Object.entries(reasons).map(([value,label])=>{
          const input=el('input',{type:'checkbox',value,checked:why(before).includes(value)})
          return {input,label:el('label',{},input,label)}
        })
        const dialog=sheet('Hvorfor tegne om?',()=>[
          el('p',{},i.heading+' · '+scope(i)+' · Velg gjerne flere.'),
          row('reasons',boxes.map(x=>x.label)),
          row('confirm',button('Avbryt',()=>dialog.close()),button('Lagre og fortsett',()=>{
            const selected=boxes.filter(x=>x.input.checked).map(x=>x.input.value)
            dialog.close();save(i,before,v,selected,memo.value)
          },{class:'gold'}))
        ])
      }
      shortcut=choose
      for(const [v,label] of Object.entries(votes))actions.append(button([el('b',{'aria-hidden':true},icons[v]),label],()=>choose(v),{'data-vote':v}))
      return [artwork(ws,i,preview,choose,select,a=>get(sibling(a))?.vote),actions,
        row('note',memo,!edit&&button('↶ Angre',undo,{disabled:undoable()<0,'aria-label':'Angre siste valg'})),
        el('p',{class:'sw-hint','aria-live':'polite'},el('strong',{},'Vurderer '+scope(i)+'. '),
          visible(i)?'Nåværende valg · '+summary(before):'Venstre for å tegne om, høyre for å like.')]
    }
    function paint(priority){
      shortcut=null
      fill(modes,button('Per alder',()=>switchMode(true),{'aria-pressed':perAge}),
        button('Hele kortet',()=>switchMode(false),{'aria-pressed':!perAge}))
      const cards=selected(),count=cards.filter(i=>rated(get(i))).length
      const later=cards.filter(i=>get(i)?.vote==='later')
      const next=priority||edit||postponed?.[0]||cards.find(i=>!visible(i))
      shown=next
      const progress=row('progress',el('span',{'aria-live':'polite'},count+' av '+cards.length+' vurdert'+(later.length?' · '+later.length+' utsatt':'')),
        el('progress',{value:count,max:cards.length||1,'aria-label':'Vurdert'}))
      const end=()=>row('end',el('h2',{},cards.length?'Runden er ferdig':'Ingen bilder i denne køen'),
        !!later.length&&button('Vurder utsatte kort',()=>{postponed=later;paint()}),
        undoable()>=0&&button('↶ Angre',undo),!cards.length&&el('a',{href:'#lagring'},'Sjekk privat synkronisering'))
      fill(body,controls(),progress,list?answerList(cards):next?drawCard(next):end(),
        el('small',{class:'sw-info'},ws.driver==='browser'?'Sveip er tilbakemeldinger. Produksjon godkjennes separat.':'Midlertidig minne. Ta en kopi før du lukker siden.'))
    }
    function key(e){
      if(!shortcut||pending||!page.isConnected||e.repeat||e.altKey||e.ctrlKey||e.metaKey||
        e.target.closest('select,input,textarea')||document.querySelector('dialog[open]'))return
      const vote={ArrowLeft:'change',ArrowRight:'like',ArrowDown:'later'}[e.key]
      if(vote){e.preventDefault();shortcut(vote)}
    }
    reload();paint()
    document.addEventListener('keydown',key)
    let timer
    const unwatch=ws.watch(()=>{
      if(pending||!page.isConnected)return
      clearTimeout(timer)
      timer=setTimeout(()=>{
        if(pending||!page.isConnected)return
        if(!shown&&!list){reset();return}
        const current=deck(ws,perAge),saved=preferences(ws,current)
        if(changed||items.length===current.length&&current.every((item,n)=>item.key===items[n].key&&saved.get(item.key)?.updated===get(item)?.updated))return
        changed=true;warn('Nye kort eller svar er tilgjengelige. ')
        message.append(button('Hent siste',reset))
      },300)
    })
    addEventListener('hashchange',()=>{unwatch();clearTimeout(timer);document.removeEventListener('keydown',key)},{once:true})
  }).catch(()=>{fill(body,'Kunne ikke hente kortene. Last siden på nytt.')})
  return [page]
}
