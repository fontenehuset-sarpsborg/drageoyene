import {el,fill,number} from '../ui.mjs'
import {glyph} from '../icons.mjs'
import {browserDriver} from '../workspace.mjs'
import {candidates,groups,chosen,matches,counts,parseNames,matchup,loadDraft,changeDraft} from './type-catalog.mjs'

// A private design draft. This database has no sync, approvals or game records.
let storage
const driver=()=>storage??=browserDriver('dragon-isles-type-shortlist').catch(e=>{storage=null;throw e})
const button=(id,text,click,cls='')=>el('button',{id,type:'button',class:cls,onclick:click},text)
const option=(value,name)=>el('option',{value},name)
const parts=[...new Set(candidates.map(t=>t.part))]
const recommendedCount=candidates.filter(t=>t.recommended).length
const saved='Lagret på denne enheten.'
const unsaved='Utkastet kan ikke lagres her. Kopier valgene før du går ut.'

function comparison(){
  const choose=(id,label)=>el('select',{id,'aria-label':label,onchange:draw})
  const attack=choose('type-attack','Angrepstype')
  const first=choose('type-first','Dragens første type')
  const second=choose('type-second','Dragens andre type')
  const result=el('div',{class:'type-result','aria-live':'polite'})
  const concept=el('p',{class:'type-concept'})
  const box=el('div',{class:'type-duel'},
    el('h3',{},'Prøv en kombinasjon'),
    el('label',{},'Angrepstype',attack),
    el('div',{class:'type-defender'},el('label',{},'Første type',first),el('label',{},'Andre type',second)),
    concept,result,el('p',{},'Hver pil er en vurdering vi må gjøre. Vi bestemmer styrker, svakheter og hvordan to typer virker sammen etter gjennomgangen.'))
  function draw(){
    if(second.value===first.value)second.value=''
    for(const opt of second.options)opt.disabled=opt.value===first.value
    const a=candidates.find(t=>t.id===first.value),b=candidates.find(t=>t.id===second.value)
    const describe=t=>t.name+' · '+t.part.toLowerCase()+' · '+t.idea.toLowerCase()
    fill(concept,el('span',{},describe(a)),b&&el('span',{},describe(b)),
      a.part===b?.part&&el('strong',{},'Begge bruker samme del. Kan én av dem vises et annet sted?'))
    const pairs=matchup(attack.value,first.value,second.value)
    fill(result,pairs.map(([a,b])=>el('div',{},el('strong',{},a+' → '+b),el('small',{},'Åpent'))))
  }
  function update(list){
    box.hidden=!list.length
    if(box.hidden)return
    const has=id=>list.some(t=>t.id===id)
    const a=has(attack.value)?attack.value:(list[2]||list[1]||list[0]).id
    const b=has(first.value)?first.value:list[0].id
    const c=has(second.value)?second.value:second.options.length>2?'':list.find(t=>t.id!==b)?.id||''
    for(const control of [attack,first,second]){
      fill(control,control===second&&option('','Ingen'),list.map(t=>option(t.id,t.name)))
    }
    attack.value=a
    first.value=b
    second.value=c
    draw()
  }
  return {box,update}
}

function review(add){
  const compare=comparison()
  const listText=el('textarea',{id:'type-list',readonly:true,rows:2,'aria-label':'Valgte typer, klare til å kopiere'})
  const note=el('p',{id:'type-message',role:'status'})
  const copy=button('type-copy','Kopier listen',async()=>{
    const text=listText.value
    try{
      await navigator.clipboard.writeText(text)
      note.textContent='Kopiert. Lim inn listen i samtalen for å gå gjennom balansen.'
    }catch{
      listText.focus()
      listText.select()
      listText.setSelectionRange(0,listText.value.length)
      note.textContent='Marker listen og velg Kopier på enheten din.'
    }
  },'gold')
  const paste=el('textarea',{id:'type-paste',rows:2,placeholder:'Ild, Vann, Natur',maxlength:2000,'aria-label':'Typer som skal legges til'})
  const error=el('p',{role:'status'})
  const load=button('type-add','Legg til i utkastet',()=>{
    try{
      const ids=parseNames(paste.value)
      add(ids,true)
      paste.value=''
      error.textContent='Listen er lagt til. Tidligere valg er beholdt.'
    }catch(e){error.textContent=e.message}
  })
  const detail=el('details',{},el('summary',{},'Lim inn en liste'),
    el('p',{},'Bruk norske eller engelske navn med komma eller linjeskift mellom.'),paste,load,error)
  const summary=el('div',{class:'type-metrics'})
  const modules=el('div',{class:'type-modules'})
  const choices=el('div',{class:'type-chosen'},
    el('h3',{},'Del utkastet'),listText,copy,note)
  const empty=el('p',{},'Kryss av typer i listen, eller lim inn valg fra en annen enhet.')
  const panel=el('div',{id:'type-review-panel',class:'type-panel',hidden:true},
    el('h2',{},'Ditt utkast'),empty,summary,choices,detail,modules,compare.box)
  function update(list){
    const {single,pairs,relations,targets}=counts(list.length)
    const stat=(n,title)=>el('div',{},el('strong',{},number(n)),el('span',{},title))
    empty.hidden=!!single
    summary.hidden=choices.hidden=modules.hidden=!single
    note.textContent=''
    listText.value=list.map(t=>t.name).join(', ')
    listText.rows=Math.min(7,2+Math.floor(listText.value.length/45))
    fill(summary,stat(single,'Én type'),stat(pairs,'Typepar'),stat(relations,'Vurderinger'),
      el('p',{},'To typer teller likt i begge rekkefølger. Matrisen har ',number(single),' angrepstyper mot ',number(single),
        ' enkelttyper, inkludert egen type. Med alle par blir det ',number(targets),' mulige møter.'))
    fill(modules,el('h3',{},'Ideer til kroppsdeler'),
      el('p',{},'Én idé per type. Se etter former som kan deles, eller typer som kan slås sammen.'),
      parts.map(part=>{
        const names=list.filter(t=>t.part===part).map(t=>t.name)
        return names.length>0&&el('div',{},el('strong',{},part+' · '+names.length),el('span',{},names.join(', ')))
      }))
    compare.update(list)
  }
  return {panel,load,update}
}

export function typeChooser(q=new URLSearchParams()){
  let db,selected=new Set(),only=false,revision=0
  const count=el('strong',{'data-type-count':true},'0')
  const status=el('p',{id:'type-save',role:'status'},'Åpner lokalt utkast …')
  const reviewBox=review(change)
  const toolbar=el('div',{class:'type-tools'})
  const mine=button('type-selected','Bare valgte',()=>{
    only=!only
    reset()
    search.scrollIntoView({block:'start'})
  })
  const toggle=button('type-review','Vurder',()=>{
    const open=reviewBox.panel.hidden
    reviewBox.panel.hidden=!open
    toggle.textContent=open?'Lukk':'Vurder'
    toggle.setAttribute('aria-expanded',String(open))
    ;(open?reviewBox.panel:search).scrollIntoView({block:'start'})
  },'gold')
  toggle.setAttribute('aria-controls','type-review-panel')
  toggle.setAttribute('aria-expanded','false')
  toolbar.append(el('span',{'aria-live':'polite'},count,' av '+candidates.length),mine,toggle)
  const search=el('input',{id:'type-search',type:'search','aria-label':'Søk i typene',placeholder:'Søk etter type eller del',oninput:filter})
  const group=el('select',{id:'type-group','aria-label':'Gruppe',onchange:filter},option('','Alle grupper'),
    option('recommended','★ Anbefalte'),
    groups.map(([id,label])=>option(id,label)))
  if(q.get('vis')==='anbefalte')group.value='recommended'
  const clear=button('type-reset','Fjern filter',()=>{only=false;reset()})
  const hits=el('p',{class:'type-hits','aria-live':'polite'})
  const suggest=button('type-suggest','★ Se '+recommendedCount+' anbefalte',()=>{
    only=false
    search.value=''
    group.value='recommended'
    filter()
    group.focus({preventScroll:true})
    group.scrollIntoView({block:'start'})
  })
  const rationale=el('details',{class:'type-why'},el('summary',{},'Hvorfor disse '+recommendedCount+'?'),
    el('p',{},'De ti fra prototypen får følge av Metall, Gift, Insekt, Psyke og Lyd. Det gir tre ideer til hver av de fem kroppsdelene. I 90 av 105 typepar kan begge vises på hver sin del.'),
    el('p',{},'Prøv for eksempel Ild og Metall med flamme på halen og metallvinger. Ild og Vann trenger en annen løsning, som flamme på halen og gjeller på halsen.'),
    el('p',{},'Dette er et forslag til første gjennomgang. Bare avkrysningene dine teller.'))
  const cards=new Map()
  const sections=groups.map(([id,name,icon])=>{
    const rows=candidates.filter(t=>t.group===id).map(t=>{
      const input=el('input',{type:'checkbox',name:'types',value:t.id,disabled:true,
        onchange:e=>change([t.id],e.target.checked)})
      const card=el('label',{class:'type-card'},input,
        el('span',{},el('span',{class:'type-name'},el('strong',{},t.name),el('small',{},t.english),
          t.recommended&&el('span',{class:'type-recommended'},el('span',{'aria-hidden':'true'},'★ '),'Anbefalt')),
          el('span',{class:'type-idea'},el('b',{},t.part),' · '+t.idea)))
      cards.set(t.id,{input,card})
      return card
    })
    return {id,node:el('section',{class:'type-group'},el('h2',{},glyph(icon),name),el('div',{class:'type-grid'},rows))}
  })
  function reset(){
    search.value=''
    group.value=''
    filter()
  }
  function filter(){
    mine.setAttribute('aria-pressed',String(only))
    mine.textContent=only?'Vis alle':'Bare valgte'
    const suggested=group.value==='recommended'
    suggest.hidden=suggested||only||!!group.value||!!search.value
    rationale.hidden=!suggested
    const visible=new Set()
    let total=0
    for(const t of candidates){
      const {card}=cards.get(t.id)
      const inGroup=suggested?t.recommended:!group.value||group.value===t.group
      card.hidden=(only&&!selected.has(t.id))||!inGroup||!matches(t,search.value)
      if(!card.hidden){visible.add(t.group);total++}
    }
    for(const section of sections)section.node.hidden=!visible.has(section.id)
    hits.textContent=total?'Viser '+total+' av '+candidates.length+' forslag.':
      only&&!selected.size?'Du har ingen valgte typer ennå. Trykk «Vis alle» for å velge.':'Ingen treff. Prøv å fjerne filteret.'
    clear.disabled=!only&&!search.value&&!group.value
  }
  function draw(){
    const list=chosen(selected)
    count.textContent=String(list.length)
    for(const [id,{input}] of cards)input.checked=selected.has(id)
    reviewBox.update(list)
    filter()
  }
  function unavailable(){
    db=null
    status.textContent=unsaved
    status.classList.add('type-warning')
  }
  function change(ids,checked){
    for(const id of ids){
      if(checked)selected.add(id)
      else selected.delete(id)
    }
    draw()
    if(!db)return
    const ticket=++revision
    status.textContent='Lagrer …'
    changeDraft(db,ids,checked).then(next=>{
      if(ticket!==revision||!db)return
      selected=next
      draw()
      status.textContent=saved
    }).catch(unavailable)
  }
  async function start(){
    try{
      db=await driver()
      selected=await loadDraft(db)
      status.textContent=selected.size?saved:'Valgene lagres automatisk på denne enheten.'
    }catch{unavailable()}
    draw()
    for(const {input} of cards.values())input.disabled=false
    reviewBox.load.disabled=false
  }
  reviewBox.load.disabled=true
  draw()
  start()
  return el('div',{class:'type-picker'},
    el('div',{class:'type-top'},el('a',{class:'back',href:'#oversikt'},'‹ Oversikt'),el('span',{},'DESIGNUTKAST')),
    el('h1',{},'Velg dragetyper'),
    el('p',{},'Kryss av alle typene du vil vurdere. Hver drage kan ha én eller to. Valgene endrer ingenting i spillet.'),
    toolbar,status,reviewBox.panel,el('a',{class:'ef-entry',href:'#elementer'},'Prøv balansen for de 18 typene ›'),
    el('div',{class:'type-filters'},search,group,clear),
    el('div',{class:'type-overview'},hits,suggest,rationale),sections.map(s=>s.node))
}
