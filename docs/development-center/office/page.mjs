// The office. Shows what the agents have reported to the private folder. It only
// reads: nothing here starts, stops or changes an agent.
import {el,fill,head,block,tag,sheet,state,face} from '../ui.mjs'
import {connection,lockedConnection,openConnection} from '../studio.mjs'
import {github} from '../sync.mjs'
import {stations,station,view,dragonFor,example,stateName,since,makers,order} from './status.mjs'

const kind={working:'actual',waiting:'planned',silent:'unverified',done:'review',failed:'blocked'}
// Files are named by the day they were started. Older ones are never opened.
export const recent=(name,now=Date.now())=>{const m=/^(\d{4})(\d\d)(\d\d)-[a-z0-9-]+\.json$/.exec(name);return !!m&&now-Date.UTC(+m[1],m[2]-1,+m[3])<3*864e5}
const read=new Map()
export async function fetchAgents(hub){
  let list
  try{list=await hub.call('/contents/agents')}catch(e){if(e.status===404)return [];throw e}
  // A name says when a task started, never when it was last heard from. So every
  // recent file is read, and the content decides who comes first. An unchanged
  // file is never fetched twice, and eight at a time keeps the first look short.
  const files=(Array.isArray(list)?list:[]).filter(f=>f.type==='file'&&recent(f.name)).sort((a,b)=>b.name.slice(0,8).localeCompare(a.name.slice(0,8))).slice(0,600)
  const queue=files.filter(f=>!read.has(f.sha))
  await Promise.all(Array.from({length:8},async()=>{
    for(let f;f=queue.shift();){
      // A line that drops is not a damaged file. Say so, and try again next time.
      const text=await (await hub.blob(f.sha)).text()
      try{read.set(f.sha,JSON.parse(text))}catch{read.set(f.sha,null)}
    }
  }))
  const now=new Set(files.map(f=>f.sha))
  for(const sha of read.keys())if(!now.has(sha))read.delete(sha)
  return files.map(f=>read.get(f.sha))
}

const clockText=iso=>new Date(iso).toLocaleTimeString('nb-NO',{hour:'2-digit',minute:'2-digit'})
const who=a=>el('span',{class:'maker '+a.who},makers[a.who])
function open(a,closer){
  const d=state.data.species.find(s=>s.id===a.dragon)
  sheet(a.name,()=>el('div',{class:'agentcard'},
    el('div',{class:'agenttop'},d&&face(d),el('div',{},who(a),el('p',{},tag(kind[a.shown],stateName[a.shown])),el('p',{class:'fine'},station(a.station).name+' · '+station(a.station).work.toLowerCase()))),
    el('p',{class:'bubble'},a.shown==='working'?a.step||'Jobber med oppdraget.':a.shown==='waiting'?a.step||'Venter på noe.':a.shown==='silent'?'Har ikke sagt fra på '+since(a.updated)+'. Kan være ferdig, stoppet eller opptatt.':a.step||(a.shown==='done'?'Ferdig med oppdraget.':'Oppdraget stoppet.')),
    closer&&el('button',{type:'button',class:'gold',onclick:closer},'Se nærmere'),
    el('dl',{},[['Oppdrag',a.task],['Bedt om av',a.by||'Ikke oppgitt'],['Modell',a.model||'Ikke oppgitt'],['Startet',clockText(a.started)+', '+since(a.started)+' siden'],['Sist meldt',since(a.updated)+' siden']].map(([k,v])=>el('div',{},el('dt',{},k),el('dd',{},v)))),
    a.log.length>0&&el('ol',{class:'agentlog'},[...a.log].reverse().map(l=>el('li',{},el('time',{},clockText(l.at)),' '+l.text)))))
}

export function officePage(q=new URLSearchParams()){
  let requested=q.get('oppdrag')
  const canvas=el('canvas',{role:'img','aria-label':'Kontoret med arbeidsplasser og drager'}),layer=el('div',{class:'officelayer'}),note=el('p',{class:'viewnote'},'Henter kontoret …')
  const tool=(label,sign,run)=>el('button',{type:'button',class:'round','aria-label':label,title:label,onclick:run},sign)
  const big=tool('Stor visning','⤢',()=>expand(!stage.classList.contains('big')))
  const tools=el('div',{class:'officetools'},tool('Zoom inn','+',()=>{office?.scale(1.5);touch()}),tool('Zoom ut','−',()=>{office?.scale(1/1.5);touch()}),tool('Se hele rommet','↺',()=>{office?.reset();touch()}),big)
  const stage=el('div',{class:'office'},canvas,layer,note,tools),list=el('div'),past=el('div'),bar=el('div',{class:'syncbar'}),demoNote=el('p',{class:'notice',hidden:true},'Eksempel: oppdiktede agenter, så du ser hvordan det virker.')
  let office,taken=new Set(),records=[],demo=false,problem='',checked=0,busy=false,pins=new Map(),signs=new Map()
  // Zoomed out, a finger still scrolls the page. Zoomed in, it moves the room.
  const touch=()=>stage.classList.toggle('held',(office?.zoom()??1)>1.01)
  function expand(on){
    stage.classList.toggle('big',on);document.body.classList.toggle('viewing',on)
    big.textContent=on?'×':'⤢';big.setAttribute('aria-label',on?'Lukk stor visning':'Stor visning')
    // A tall screen starts closer, so the room is not a stamp in the middle.
    office?.reset()
    if(on)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(stage.clientHeight>stage.clientWidth*1.3)office?.scale(1.7);touch()}))
    touch()
  }
  const escape=e=>{if(e.key==='Escape'&&stage.classList.contains('big')&&!document.querySelector('dialog[open]'))expand(false)}
  addEventListener('keydown',escape)
  const fingers=new Map();let gap=0,moved=0
  const at=e=>{const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
  stage.addEventListener('pointerdown',e=>{if(e.target.closest('.officetools'))return;fingers.set(e.pointerId,at(e));gap=0;if(fingers.size===1)moved=0})
  stage.addEventListener('pointermove',e=>{
    const old=fingers.get(e.pointerId)
    if(!old||!office)return
    const now=at(e);fingers.set(e.pointerId,now)
    moved+=Math.abs(now[0]-old[0])+Math.abs(now[1]-old[1])
    // Held only once it is a drag, so a tap on a name still opens it.
    if(moved>8&&!canvas.hasPointerCapture?.(e.pointerId))try{stage.setPointerCapture(e.pointerId)}catch{}
    if(fingers.size===1)office.pan(now[0]-old[0],now[1]-old[1])
    else if(fingers.size===2){
      const [a,b]=[...fingers.values()],next=Math.hypot(a[0]-b[0],a[1]-b[1])
      if(gap&&next)office.scale(next/gap,(a[0]+b[0])/2,(a[1]+b[1])/2)
      gap=next;touch()
    }
  })
  for(const n of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(n,e=>{fingers.delete(e.pointerId);gap=0})
  // A drag that ends on a name is not a tap on it.
  stage.addEventListener('click',e=>{if(moved>8&&e.target.closest('.pin')){e.stopPropagation();e.preventDefault()}moved=0},true)
  stage.addEventListener('wheel',e=>{if(!office)return;e.preventDefault();office.scale(Math.exp(-e.deltaY*.0016),...at(e));touch()},{passive:false})
  const closer=id=>{office?.look(id);touch();document.querySelector('dialog[open]')?.close();stage.scrollIntoView({block:'center'})}
  const demoButton=el('button',{type:'button',onclick:()=>{demo=!demo;draw()}})
  for(const s of stations){const n=el('span',{class:'sign'},s.name);signs.set(s.id,n);layer.append(n)}
  function place(node,p){node.style.transform='translate('+Math.round(p.x)+'px,'+Math.round(p.y)+'px)'}
  function draw(){
    const now=Date.now(),{room,history}=view(demo?example(now):records,now),used=[]
    for(const a of room){a.dragon=dragonFor(a,used);used.push(a.dragon)}
    const shown=room.slice(0,24)
    taken=new Set(shown.map(a=>a.at))
    demoNote.hidden=!demo;demoButton.textContent=demo?'Skjul eksempelet':'Vis et eksempel'
    for(const [id,p] of pins)if(!shown.some(a=>a.id===id)){p.node.remove();pins.delete(id)}
    for(const a of shown){
      let p=pins.get(a.id)
      if(!p){const node=el('button',{type:'button',onclick:()=>{const x=pins.get(a.id).agent;open(x,()=>closer(x.id))}});pins.set(a.id,p={node});layer.append(node)}
      p.agent=a;p.node.className='pin '+a.who+' '+a.shown;p.node.setAttribute('aria-label',a.name+', '+makers[a.who]+', '+stateName[a.shown]+': '+a.task)
      p.node.dataset.short=a.name.slice(0,2);fill(p.node,el('span',{},(a.shown==='waiting'||a.shown==='silent'?'… ':a.shown==='done'?'✓ ':a.shown==='failed'?'! ':'')+a.name))
    }
    office?.set(shown.map(a=>({id:a.id,dragon:a.dragon,who:a.who,at:a.at,busy:a.shown==='working'})))
    fill(list,block(room.length?'I kontoret nå ('+room.length+')':'I kontoret nå',room.length?el('ul',{class:'agentlist'},[...room].sort((a,b)=>order[a.shown]-order[b.shown]).map(a=>el('li',{},el('button',{type:'button',onclick:()=>open(a,shown.includes(a)&&(()=>closer(a.id)))},el('strong',{},a.name),who(a),el('span',{},a.task),tag(kind[a.shown],stateName[a.shown])))))
      :el('p',{},connection()?'Ingen agenter jobber akkurat nå.':'Ingen å vise før den delte mappen er koblet til.')))
    fill(past,history.length>0&&el('details',{open:past.querySelector('details')?.open},el('summary',{},'Siste døgn ('+history.length+')'),el('ul',{class:'agentlist'},history.map(a=>el('li',{},el('button',{type:'button',onclick:()=>open({...a,dragon:dragonFor(a)})},el('strong',{},a.name),who(a),el('span',{},a.task),tag(kind[a.shown],stateName[a.shown])))))))
    const c=connection(),shut=lockedConnection()
    fill(bar,c?[el('span',{role:'status'},busy?'Ser etter nytt …':problem||(checked?'Sist sjekket kl. '+clockText(checked):'Koblet til')),el('button',{type:'button',onclick:()=>look()},'Sjekk nå')]
      :shut?[el('span',{},problem||'Den delte mappen er låst'),el('button',{type:'button',class:'gold',onclick:async()=>{try{await openConnection();problem='';look()}catch(e){problem=e.message;draw()}}},'Lås opp')]
      :[el('span',{},'Ikke koblet til'),el('a',{class:'button',href:'#lagring'},'Koble til')])
  }
  async function look(){
    const c=connection()
    if(!c||busy||document.hidden)return draw()
    busy=true;draw()
    try{records=await fetchAgents(github(c.repo,c.key));problem='';checked=new Date().toISOString()}
    catch(e){console.warn(e);problem=e.message}
    busy=false;draw()
    if(requested&&!gone&&!demo&&connection()===c&&!problem){
      const {room,history}=view(records)
      const a=[...room,...history].find(x=>x.id===requested)
      requested=null
      if(a)open({...a,dragon:dragonFor(a)})
      else list.prepend(el('p',{role:'status'},'Oppdraget er ikke lenger i oversikten.'))
    }
  }
  const timer=setInterval(()=>{if(stage.isConnected&&!demo)look()},30000)
  let gone=false
  addEventListener('hashchange',()=>{gone=true;expand(false);removeEventListener('keydown',escape);clearInterval(timer);office?.dispose()},{once:true})
  import('../build/office.mjs').then(m=>{
    if(gone)return
    office=m.createOffice(canvas,(spots,places,zoom)=>{
      // Far out with a full room, two letters are enough.
      layer.classList.toggle('compact',zoom<1.7&&pins.size>5&&stage.clientWidth<700)
      const inside=s=>s.x>-10&&s.x<stage.clientWidth+10&&s.y>0&&s.y<stage.clientHeight+10
      // Two names on top of each other are pushed apart.
      const used=[]
      for(const s of [...spots].sort((a,b)=>b.y-a.y)){
        const p=pins.get(s.id);if(!p)continue
        p.node.hidden=!inside(s);if(p.node.hidden)continue
        const half=p.node.firstChild.offsetWidth/2+1,x=Math.max(half,Math.min(stage.clientWidth-half,s.x))
        let y=s.y
        for(const u of used)if(Math.abs(u.x-x)<u.half+half&&Math.abs(u.y-y)<22)y=u.y-22
        used.push({x,y,half});place(p.node,{x,y})
      }
      for(const s of places){const n=signs.get(s.id);n.hidden=!inside(s)||(taken.has(s.id)&&zoom<1.7);place(n,s)}
    })
    note.remove();draw()
  }).catch(e=>{console.warn(e);note.textContent='3D-kontoret kunne ikke vises. Listen under virker likevel.'})
  draw();queueMicrotask(look)
  return [
    head('Kontoret','Trykk på en drage. Klyp eller scroll for å zoome. Gul er Claude, grønn er ChatGPT.'),
    stage,demoNote,el('div',{class:'actions'},demoButton),bar,list,past,
    el('p',{class:'fine'},'Bare agenter som selv melder fra, vises her. Vanlige chatter i ChatGPT kan ikke gjøre det.')
  ]
}
