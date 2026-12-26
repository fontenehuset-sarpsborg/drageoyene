// Local working copy shared by the two analysis views. No workspace sync,
// approvals, private model bytes, player data, or write access to game rules.
import {el,fill} from '../ui.mjs'
import {browserDriver} from '../workspace.mjs'
import {ids,name,baseline,analyse,index,impact,change,differences,load,save,encode,decode} from './element-balance.mjs'
import {identities} from './element-identities.mjs'

const box=(cls,...children)=>el('div',{class:'ef-'+cls},...children)
const p=(...children)=>el('p',{},...children)
const bold=s=>el('strong',{},s)
const link=(url,label)=>el('a',{href:'#'+url},label)
const action=(label,click,props={})=>el('button',{type:'button',onclick:click,...props},label)
const fold=(title,...content)=>el('details',{},el('summary',{},title),...content)
const fmt=n=>n.toLocaleString('nb-NO',{maximumFractionDigits:1})
const pct=n=>fmt(n)+' %'
const signed=n=>(n>0?'+':'')+pct(n)
const advantage=s=>(s.dual/s.single-1)*100
const tone=value=>value<100?'minus':value>100?'plus':'even'
const mark=n=>n<100?'−':n>100?'+':'·'
const valid=(key,fallback)=>ids.includes(key)?key:fallback
const baseStats=analyse(baseline)
const opt=(id,text)=>el('option',{value:id},text)
const picker=(label,id,value,onchange,options=ids.map(t=>[t,name(t)]))=>{
  const input=el('select',{id,onchange},options.map(row=>opt(...row)))
  input.value=value
  return {input,field:el('label',{},label,input)}
}
const jump=target=>{target.scrollIntoView({block:'start'});target.focus({preventScroll:true})}
const counts=p=>p.weak.length+' svakheter og motstand mot '+p.resist.length+' typer'
const profileLink=(a,d,b='')=>'elementer/profiler?a='+a+'&d='+d+(b?'&b='+b:'')
const editLink=(a,d)=>'elementer?a='+a+'&d='+d

// A failed write leaves an exportable copy. A stale tab must not silently
// replace a more recent draft. Serialise quick taps before navigating.
let db,ready,matrix=baseline,issue='',pending=0,serial=Promise.resolve(),notify=()=>{}
const history=[]
async function start(){
  try{
    db=await browserDriver('dragon-isles-elements-v1')
    matrix=await load(db)
  }catch{issue='Kunne ikke åpne lokalt utkast. Du kan teste og kopiere her. Ingen tidligere data overskrives.'}
}
function apply(next,back=false){
  if(next===matrix)return
  if(!back){history.push(matrix);if(history.length>100)history.shift()}
  const previous=matrix
  matrix=next
  if(!issue){
    pending++
    serial=serial.then(async()=>{
      if(!issue)await save(db,previous,next)
    }).catch(()=>{
      issue='Ikke lagret. Kopier utkastet før du laster på nytt. En annen fane kan ha endret det.'
    }).finally(()=>{pending--;notify()})
  }
}
function stored(node){
  node.classList.toggle('ef-warning',!!issue)
  node.textContent=issue||(pending?'Lagrer på enheten …':matrix===baseline?'Startforslag · bare på denne enheten':'Lagret på denne enheten')
}

function exchange(update){
  const list=box('changes')
  const field=el('textarea',{rows:3,readonly:true,'aria-label':'Sammendrag med utkastkode',id:'ef-copy-text'})
  const note=el('p',{role:'status'})
  const copy=action('Kopier utkast',async()=>{
    try{await navigator.clipboard.writeText(field.value);note.textContent='Kopiert. Lim inn i samtalen eller på en annen enhet.'}
    catch{field.focus();field.select();field.setSelectionRange(0,field.value.length);note.textContent='Marker teksten og velg Kopier.'}
  },{class:'gold'})
  const paste=el('textarea',{rows:3,'aria-label':'Lim inn utkast',maxlength:30000,placeholder:'Lim inn hele utkastet eller bare koden'})
  const feedback=el('p',{role:'status'})
  const read=action('Bruk utkast',()=>{
    try{
      const text=paste.value.trim()
      const code=text.startsWith('Dragon Element Foundation 1.0\n')?text.split('\n').at(-1):text
      const next=decode(code)
      update(next)
      paste.value=''
      feedback.textContent='Utkastet er åpnet.'
    }catch{feedback.textContent='Ukjent eller ufullstendig kode. Ingen endringer.'}
  },{id:'ef-import'})
  const reset=action('Gjenopprett startforslaget',()=>update(baseline),{id:'ef-reset'})
  const title=el('summary',{})
  const panel=el('details',{class:'ef-sharing'},title,list,
    p('Kopier endringene med koden for å dele dem eller bytte enhet.'),field,copy,note,
    fold('Hent en kopi',p('Koden erstatter hele utkastet. Du kan angre.'),paste,read,feedback),
    fold('Tilbakestill',p('Fjerner alle prøveendringer. Du kan angre.'),reset))
  function draw(){
    const diff=differences(matrix)
    title.textContent='Utkast og deling · '+diff.length+(diff.length===1?' endring':' endringer')
    reset.disabled=!diff.length
    const lines=diff.map(({a,d,from,to})=>name(a)+' → '+name(d)+'   '+pct(from)+' → '+pct(to))
    fill(list,lines.map(text=>p(text)))
    field.value=['Dragon Element Foundation 1.0','Prøve med 18 typer',...lines,encode(matrix)].join('\n')
    note.textContent=feedback.textContent=''
  }
  return {panel,draw}
}

function chart(q){
  let a=valid(q.get('a'),'fire'),d=valid(q.get('d'),'nature'),stats=analyse(matrix)
  const attack=picker('Angrep','ef-attack',a,e=>select(e.target.value,d))
  const defense=picker('Forsvar','ef-defense',d,e=>select(a,e.target.value))
  const reverse=action('⇄',()=>select(d,a),{id:'ef-swap','aria-label':'Bytt angrep og forsvar'})
  const status=el('p',{class:'ef-status',role:'status'})
  const undo=action('Angre',()=>update(history.pop(),true),{id:'ef-undo'})
  const sharing=exchange(update)
  const scale=[[-1,'Svak',75],[0,'Nøytral',100],[1,'Sterk',125]].map(([v,t,n])=>
    action([el('span',{},t),bold(pct(n))],()=>update(change(matrix,a,d,v)),
      {'data-level':v,'data-tone':tone(n),'aria-label':t+' '+pct(n)}))
  const note=el('p',{class:'ef-note','aria-live':'polite'})
  const example=el('a',{class:'ef-jump'})
  const results=box('results')
  const rowTitle=el('h2',{})
  const cards=ids.map(id=>action('',()=>{select(a,id);jump(editor)},{'data-id':id}))
  const choose=box('row-grid',cards)
  const summary=box('summary')
  const editor=el('div',{class:'ef-editor',tabindex:-1},
    box('pair',attack.field,reverse,defense.field),
    el('div',{class:'ef-scale',role:'group','aria-label':'Skade for valgt angrep'},scale),
    note,box('bar',example,undo))
  const cells=[]
  const grid=el('div',{class:'ef-scroll',tabindex:0,role:'region','aria-label':'18 angrep i rader mot 18 forsvar i kolonner'})
  const all=fold('Hele matrisen · 18 × 18',
    p('Finn angrepet til venstre, forsvaret øverst. Sveip i tabellen. Velg en rute for å endre den.'),grid)
  all.id='ef-full'
  all.addEventListener('toggle',()=>{
    if(!all.open||cells.length)return
    const header=el('tr',{},el('th',{},'Angrep ↓'),ids.map(t=>el('th',{scope:'col'},name(t))))
    const rows=ids.map(x=>el('tr',{},el('th',{scope:'row'},name(x)),ids.map(y=>{
      const b=action('',()=>{select(x,y);jump(editor)})
      cells.push([x,y,b])
      return el('td',{},b)
    })))
    fill(grid,el('table',{},el('thead',{},header),el('tbody',{},rows)))
    paint()
  })
  function select(x,y){
    a=x;d=y;attack.input.value=a;defense.input.value=d
    paint()
  }
  function update(next,back=false){
    if(!next||next===matrix)return
    apply(next,back)
    stats=analyse(matrix)
    sharing.draw()
    paint()
    stored(status)
  }
  function paint(){
    const n=impact(matrix,a,d),orig=impact(baseline,a,d),opposite=impact(matrix,d,a)
    const pId=ids.indexOf(a),target=stats.profiles[ids.indexOf(d)]
    const values=ids.map(id=>impact(matrix,a,id))
    undo.disabled=!history.length
    scale.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===[75,100,125][i])))
    note.textContent=name(a)+' → '+name(d)+' gir '+pct(n)+(orig!==n?' (start '+pct(orig)+')':'')+
      (a!==d?'. Motsatt vei gir '+pct(opposite)+'.':'.')
    example.href='#'+profileLink(a,d)
    example.textContent='Prøv mot to typer ›'
    rowTitle.textContent=name(a)+' i angrep'
    fill(summary,bold(values.filter(x=>x>100).length+' sterke'),bold(values.filter(x=>x<100).length+' svake'),el('span',{},pct(stats.profiles[pId].attack)+' i snitt'))
    const decorate=(b,x,y,full)=>{
      const v=impact(matrix,x,y),selected=x===a&&y===d,k=index(x,y)
      b.dataset.tone=tone(v)
      b.classList.toggle('ef-modified',matrix[k]!==baseline[k])
      b.setAttribute('aria-pressed',String(selected))
      b.setAttribute('aria-label',name(x)+' mot '+name(y)+', '+pct(v))
      if(full)b.textContent=mark(v)
      else fill(b,el('span',{},name(y)),bold(v+'%'))
    }
    cards.forEach((b,i)=>decorate(b,a,ids[i],false))
    for(const [x,y,b] of cells)decorate(b,x,y,true)
    const affected=stats.profiles.filter(p=>p.weak.length<3||p.weak.length>6)
    fill(results,el('h2',{},'Utslag på balansen'),
      p(bold(name(d)+' i forsvar'), ' har '+counts(target)+'.'),
      p(bold(affected.length+' av 171'), ' har færre enn tre eller flere enn seks svakheter.'),
      p('Fordel ved fritt valg av to angrep er ',bold(signed(advantage(stats))),'.'),
      link('elementer/profiler','Sammenlign alle profiler ›'))
  }
  notify=()=>stored(status)
  sharing.draw();paint();notify()
  return box('chart',status,editor,sharing.panel,all,box('row',rowTitle,summary,choose),results,
    fold('Slik virker matrisen',
      p('Hver rute gjelder én vei. Du kan for eksempel gjøre Vann sterkt mot Ild uten å endre Ild mot Vann. En gullstrek markerer en endret rute.'),
      p('Startforslaget har tre sterke (+), tre svake (−) og tolv nøytrale (·) per rad. To fordeler gir 140 %, to ulemper gir 60 %. Én av hver gir 100 %.'),
      p('Alle endringer beregnes på nytt for 171 forsvar. Ingenting overføres til spillet.')))
}

function profiles(q){
  const stats=analyse(matrix),list=stats.profiles
  const a=valid(q.get('a'),'water'),d=valid(q.get('d'),'fire'),b=q.get('b')===''?'':valid(q.get('b'),d==='steam'?'fire':'steam')
  const attack=picker('Angrep','ef-move',a,show)
  const first=picker('Første type','ef-first',d,show)
  const second=picker('Andre type','ef-second',b===d?'':b,show,[['','Ingen'],...ids.map(id=>[id,name(id)])])
  const details=box('detail')
  const inspector=el('div',{class:'ef-inspector',tabindex:-1},
    box('two',first.field,second.field),attack.field,details)
  const gap=advantage(stats)
  const limit=x=>x.weak.length<3||x.weak.length>6
  const flagged=list.filter(limit)
  const option=picker('Vis','ef-type','',filter,[['','Alle typer'],['mono','Én type'],['pair','To typer'],['out','Utenfor 3–6'],...ids.map(t=>[t,name(t)])])
  const sort=picker('Sorter etter','ef-sort','attack',filter,[['attack','Høyest angrep'],['low','Lavest angrep'],['taken','Tåler mest'],['fragile','Tåler minst'],['few','Færrest svakheter'],['many','Flest svakheter'],['duel','Best i bytte'],['worst','Svakest i bytte']])
  const table=box('ranking'),counter=el('p',{role:'status'})
  const next=action('Vis flere',()=>{length+=12;render()},{id:'ef-more'})
  let length=12,rows=[]
  function choose(p){
    first.input.value=p.types[0]
    second.input.value=p.types[1]||''
    show()
    jump(inspector)
  }
  function filter(){
    const value=option.input.value
    rows=list.filter(p=>!value||(value==='mono'?p.types.length===1:value==='pair'?p.types.length===2:value==='out'?limit(p):p.types.includes(value)))
    const by={attack:x=>-x.attack,low:x=>x.attack,taken:x=>x.taken,fragile:x=>-x.taken,few:x=>x.weak.length,many:x=>-x.weak.length,duel:x=>x.less-x.more,worst:x=>x.more-x.less}[sort.input.value]
    rows.sort((x,y)=>by(x)-by(y))
    length=12;render()
  }
  function render(){
    counter.textContent='Viser '+Math.min(length,rows.length)+' av '+rows.length+' profiler.'
    const trading=['duel','worst'].includes(sort.input.value)
    fill(table,rows.slice(0,length).map(p=>action([
      el('span',{},bold(p.label),el('small',{},trading?p.more+' bedre · '+p.less+' svakere':p.weak.length+' svake · '+p.resist.length+' motstår')),
      el('span',{},el('small',{},'Angrep'),bold(pct(p.attack))),
      el('span',{},el('small',{},'Mottatt'),bold(pct(p.taken)))
    ],()=>choose(p),{'data-risk':String(limit(p))})))
    next.hidden=length>=rows.length
  }
  function show(){
    const x=attack.input.value,y=first.input.value
    if(second.input.value===y)second.input.value=''
    for(const opt of second.input.options)opt.disabled=opt.value===y
    const z=second.input.value||undefined
    const entry=list.find(p=>p.types.includes(y)&&(z?p.types.includes(z):p.types.length===1))
    const score=impact(matrix,x,y,z),before=impact(baseline,x,y,z)
    const tags=(title,types)=>box('chips',bold(title),types.length?types.map(t=>
      action(name(t)+' '+pct(impact(matrix,t,y,z)),()=>{attack.input.value=t;show()},{'aria-pressed':String(x===t)})):'Ingen')
    const terms=[y,z].filter(Boolean).map(t=>link(editLink(x,t),name(t)+' '+pct(impact(matrix,x,t))))
    fill(details,box('outcome',el('span',{},bold(name(x)+' → '+entry.label),
      el('small',{},score===before?'Som i startforslaget':'Før '+pct(before))),el('strong',{'data-tone':tone(score),id:'ef-damage'},pct(score))),
      box('terms',terms),
      z&&p('To ulemper gir 60 %, to fordeler gir 140 %. Én av hver gir 100 %.'),
      tags('Svak mot',entry.weak),tags('Motstår',entry.resist),
      link('elementer/utseende?d='+y+(z?'&b='+z:''),'Se formskissen ›'),
      p('I like bytter gjør ',bold(entry.label),' mer skade i ',bold(entry.more),' møter, mindre i ',bold(entry.less),' og like mye i ',bold(entry.equal),'.'),
      p('Snitt for angrep ',bold(pct(entry.attack)),'. Mottatt fra enkelttyper ',bold(pct(entry.taken)),'.'))
  }
  function ranked(title,select,mode){
    const best=Math.max(...list.map(select))
    const leaders=list.filter(p=>Math.abs(select(p)-best)<1e-8)
    const first=leaders[0]
    return action([el('span',{},title),bold(first.label),el('span',{},mode(first)+(leaders.length>1?' · '+leaders.length+' deler plassen':''))],()=>choose(first))
  }
  filter();show()
  const warning=action(flagged.length+' utenfor 3–6 svakheter',()=>{option.input.value='out';filter();jump(option.input)},{class:'plain',id:'ef-outliers'})
  return box('profiles',
    box('results',el('h2',{},'171 forsvarsprofiler'),
      p('Gjennomsnittlig skade med to angrepstyper sammenlignet med én er ',bold(signed(gap)),'. Startforslaget gir '+signed(advantage(baseStats))+'.'),
      box('two',ranked('Høyest angrep',p=>p.attack,p=>pct(p.attack)),ranked('Tåler mest',p=>-p.taken,p=>pct(p.taken)+' mottatt')),
      warning,
      fold('Hva er målt?',
        p('Én grunnskade, lik vekt for 18 enkelttyper og 153 par. Hvert av 18 angrep prøves mot alle 171 forsvar.'),
        p('Angrep er snittet av beste egne type mot hvert forsvar. Snitt for enkelttyper er '+pct(stats.single)+' og for par '+pct(stats.dual)+'. Mottatt er snittet mot 18 enkeltangrep. Lavere er bedre.'),
        p('I et bytte velger begge beste egne angrep. Vi teller forskjellen i skade, uten nivå, tempo, lagspill og evner. Dette sier ingenting sikkert om seierssjanser.'),
        p('Tre til seks svakheter er spennvidden i første forslag. Avvik er en påminnelse om å se nærmere på profilen.'))),
    inspector,box('results',el('h2',{},'Alle profiler'),box('two',option.field,sort.field),counter,table,next))
}

export function elements(q,id){
  const section=['profiler','utseende'].includes(id)?id:''
  const tab=(value,label)=>el('a',{href:'#elementer'+(value?'/'+value:''),'aria-current':section===value?'page':null},label)
  const root=box('shell',
    box('bar',link('oversikt','‹ Oversikt'),el('span',{class:'ef-kicker'},'UTKAST · 1.0')),
    el('h1',{},'Elementer'),
    box('tabs',tab('','Matrise'),tab('profiler','Profiler'),tab('utseende','Utseende')),
    box('links',link('classic/elementer','Prøv Classic i 3D ›'),link('typer','Typevelger ›')))
  const content=box('content',p('Åpner lokalt utkast …'))
  const warning=el('p',{class:'ef-status ef-warning',role:'status'})
  if(section)root.append(warning)
  root.append(content)
  notify=()=>{
    warning.hidden=!issue&&!pending
    stored(warning)
  }
  notify()
  if(section==='utseende')fill(content,identities(q.get('d'),q.get('b')))
  else{
    ready??=start()
    ready.then(()=>{
      if(!root.isConnected)return
      notify()
      fill(content,section==='profiler'?profiles(q):chart(q))
    }).catch(()=>{fill(content,p('Kunne ikke åpne visningen. Last siden på nytt.'))})
  }
  return [root]
}
