'use strict'

async function startMotion() {
  const {summary,models,steps}=await window.receive('bevegelse')
  function el(tag,...children) {
    const node=document.createElement(tag)
    node.append(...children)
    return node
  }
  function svg(tag,attrs,...children) {
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag)
    for(const [name,value] of Object.entries(attrs)) node.setAttribute(name,value)
    node.append(...children)
    return node
  }
  const $=id=>document.getElementById(id)
  const put=(id,value)=>$(id).textContent=value
  const n=(x,d=1)=>x.toLocaleString('nb-NO',{minimumFractionDigits:d,maximumFractionDigits:d})
  const pct=(x,d=1)=>n(x,d)+' %'
  const exact=x=>x!==0&&Math.abs(x)<.0001?(x<0?'−':'')+'< 0,0001 %':pct(x,4)
  const names={idle:'Hvile',walk:'Gange',bite:'Bitt',flap:'Vingeslag',curious:'Nysgjerrig',startle:'Skvett',takeoff:'Avgang',landing:'Landing',flight:'Flyging',hover:'Svev',glide:'Gliding',shift:'Tyngdeskift',lift:'Løft',neck:'Nakke',gape:'Gap',tail:'Hale',brace:'Stå støtt',turn:'Vending',lunge:'Utfall',flare:'Spre ut',rise:'Opp',swim:'Svøm',settle:'Ned',sleep:'Søvn'}
  const label=key=>Object.hasOwn(names,key)?names[key]:key
  const title=s=>s.arch==='wyvern'?s.name.replace(' · '+s.age+' · ',' · '+({baby:'Baby',young:'Ung',adult:'Voksen'})[s.age]+' · '):s.name
  function bodyPart(key) {
    if(/^wing|wrist|leading|web/i.test(key)) return 'Vinge'
    if(/^spine|^ribs|^chest/i.test(key)) return 'Kropp'
    if(/^tail|^fin/i.test(key)) return 'Hale'
    if(/^hand|^toes/i.test(key)) return 'Pote'
    if(/^head|^neck/i.test(key)) return 'Hode eller hals'
    if(/^jaw/i.test(key)) return 'Kjeve'
    return 'Målepunkt'
  }
  let m,pair,view=0
  function selectOptions(id,list,format,selected) {
    $(id).replaceChildren(...list.map(v=>new Option(format(v),v)))
    $(id).value=selected
  }
  function advice() {
    const {from,to,table,percent}=pair
    const last=table.at(-1).percent
    let text='Ved slutten av klippet er utslaget '+pct(last,2)+'. '
    const flight=['hover','glide','flight','landing']
    let heading='Sammenlign med siste bilde'
    if(from==='bite') {
      heading='Ta med kjevestillingen'
      text+='Se kjeveprøven under. Gjenta avbruddet mens munnen står åpen.'
    } else if(m.joins.length && ['takeoff','hover','glide','flight'].includes(from) && !flight.includes(to)) {
      heading='Gå via landing'
      text+='La luftklippet fullføres, land og gå via hvile før neste handling.'
    } else if(from==='landing' && !flight.includes(to)) {
      heading='La dragen lande først'
      text+='Prøv å lande helt, gå via hvile og følg potene inn i første steg.'
    } else if(m.joins.length && !['takeoff','hover','glide','flight'].includes(from) && flight.includes(to)) {
      heading='Gå via avgang'
      text+='Bruk starten av hvile, deretter avgang og den felles luftstillingen.'
    } else if(last<=percent*.15) {
      text+='Prøv et bytte ved slutten. Kontroller også hastigheten på begge sider av skjøten.'
    } else {
      heading='Behold siste stilling'
      text+='Prøv en kort utjevning fra den synlige stillingen før du starter på nytt.'
    }
    put('adviceTitle',heading)
    put('advice',text)
  }
  function draw() {
    const t=+$('phase').value
    const {from,to,index,percent,table}=pair
    const row=table[t],v=m.views[view]
    $('before').setAttribute('href','data:image/png;base64,'+m.info[from].images[view][t])
    $('after').setAttribute('href','data:image/png;base64,'+m.info[to].images[view][0])
    $('floor').setAttribute('d',view?'':'M 0 '+v.y0+' H 528')
    const point=p=>[v.x0+v.scale*p[0],v.y0-v.scale*p[v.y]]
    const [x,y]=point(row.start),[u,w]=point(row.end)
    const d='M'+x+' '+y+'L'+u+' '+w
    $('points').replaceChildren(
      svg('path',{d,stroke:'#0b1520','stroke-width':4}),
      svg('path',{d,stroke:'white','stroke-width':2,'stroke-dasharray':'6 4'}),
      svg('g',{stroke:'#0b1520','stroke-width':2.5},
        svg('circle',{cx:x,cy:y,r:6,fill:'#79dfc0'}),
        svg('rect',{x:u-5,y:w-5,width:10,height:10,fill:'#ffbc70'})))

    put('clock',pct(t*100/steps,0)+' · '+n(t*m.info[from].duration/steps,3)+' s')
    put('distance',pct(row.percent,row.percent<1?3:1))
    put('where',bodyPart(row.bone)+' · '+row.bone+' · '+n(row.percent*m.unit/100,4)+' enheter')
    put('max','Topp ved '+pct(index*100/steps,0))
    const pos=(v,i)=>[5+310*i/steps,60-54*v.percent/(percent||1)]
    const line=table.map((v,i)=>pos(v,i).join(',')).join(' ')
    const [cx,cy]=pos(row,t)
    $('trace').replaceChildren(
      svg('path',{fill:'#ffbc7019',d:'M5,60 L'+line+' L315,60Z'}),
      svg('polyline',{points:line,stroke:'#ffbc70','stroke-width':2,fill:'none'}),
      svg('path',{d:'M'+cx+',3V64',stroke:'#a4bbc9','stroke-dasharray':'3 3'}),
      svg('circle',{cx,cy,r:4,fill:'#fff9e9'}))
    put('proof','Valgt prøve · '+from+' → '+to+' · del '+row.vertex[0]+', punkt '+row.vertex[1]+' (telt fra 0). Før ('+row.start.join(', ')+'), etter ('+row.end.join(', ')+'). Kvadratisk middelverdi for avstandene til alle punktene er '+pct(row.rms,4)+'.')
    advice()
  }
  function detail() {
    const {bite}=m
    const r=bite.rows.find(a=>a.hz===+$('rate').value)
    put('jawName',title(m.source))
    put('jawIntro','Kjeven vrir seg '+n(bite.peak,2)+'° fra start. Vi avbryter her, etter '+n(bite.time,3)+' sekunder, og måler største vinkelendring i ett steg.')
    const values=[['Brått til hvile',r.direct,'#ffbc70'],['Utjevning',r.soft,'#79dfc0'],['Uavbrutt bitt',r.continuous,'#aac0cd']]
    const max=Math.max(.001,...values.map(v=>Math.max(...v[1])))
    $('jawGraph').replaceChildren(...values.map(([name,trace,color],i)=>{
      const peak=Math.max(...trace)
      return svg('g',{transform:'translate(0 '+(i*39)+')'},
        svg('text',{x:0,y:24,fill:'#fff9e9','font-size':16},name),
        svg('rect',{x:125,y:11,rx:3,width:160*peak/max,height:15,fill:color}),
        svg('text',{x:358,y:24,fill:color,'text-anchor':'end','font-size':16},n(peak,2)+'°'))
    }))
    put('jawExplain','Simulert ved '+r.hz+' steg i sekundet. Bare den lokale kjevevinkelen er med. Utjevningen er et regneeksempel. Omrisset for bitt → hvile viser nærmeste 5 %-prøve.')
  }
  function matrix() {
    const max=m.pairs[0].percent
    function heading(key,active,scope) {
      const th=el('th',label(key))
      th.scope=scope
      if(key===active) th.className='active'
      return th
    }
    function cell(from,to) {
      if(from===to) return el('td','·')
      const p=m.pairs.find(v=>v.from===from&&v.to===to)
      const s=p.percent/(max||1)
      const bg=[22+233*s,48+140*s,68+44*s].map(Math.round).join(',')
      const button=el('button',String(Math.round(p.percent)))
      button.dataset.from=from
      button.dataset.to=to
      button.title=label(from)+' → '+label(to)+' · '+pct(p.percent,3)
      button.setAttribute('aria-label',button.title)
      button.setAttribute('aria-current',pair===p)
      button.style.backgroundColor='rgb('+bg+')'
      button.style.color=s>.46?'#081622':'#fff9e9'
      return el('td',button)
    }
    $('grid').replaceChildren(
      el('thead',el('tr',el('th','Fra ↓ til →'),...m.names.map(k=>heading(k,pair.to,'col')))),
      el('tbody',...m.names.map(k=>el('tr',heading(k,pair.from,'row'),...m.names.map(v=>cell(k,v))))))
    put('scale',pct(max,1))
  }
  let skinView=0, skinMode='edge'
  function skinDraw() {
    const clip=$('skinClip').value,t=+$('skinPhase').value,v=m.views[skinView]
    const {stretch:s,newPairs,counts,first,broad,over,existing,rootPairs}=m.info[clip].surface[t]
    put('skinClock',pct(t*100/steps,0)+' · '+n(m.info[clip].duration*t/steps,3)+' s')
    put('skinAngle',skinView?'Vis fra siden':'Vis ovenfra')
    $('skinPic').setAttribute('href','data:image/png;base64,'+m.info[clip].images[skinView][t])
    const hit=skinMode==='hit'&&first
    const point=p=>[v.x0+v.scale*p[0],v.y0-v.scale*p[v.y]]
    const [x,y]=point(hit?first.point:s.points[0]),[u,w]=point(hit?first.point:s.points[1])
    const cx=(x+u)/2,cy=(y+w)/2,r=Math.max(12,Math.hypot(x-u,y-w)/2+6)
    $('highlight').replaceChildren(
      svg('circle',{cx,cy,r,fill:'#ffbc701f',stroke:'#fff9e9','stroke-width':2}),
      svg('path',{d:'M'+x+' '+y+'L'+u+' '+w,stroke:'#ffbc70','stroke-width':4,'stroke-linecap':'round'}))
    put('skinTitle',label(clip)+' · '+(hit?'ett nytt treff':'lengste relative strekk'))
    put('stretchTitle',n(s.ratio,2)+' × utgangslengden')
    put('stretch','Kanten ved '+s.bones.join(' / ')+' går fra '+n(s.original,5)+' til '+n(s.original*s.ratio,5)+' enheter. Med minst 0,5 % av grunnmålet som startlengde er største forhold '+n(broad,2)+' ×.')
    put('hitTitle',m.skin.groups.wing?newPairs+' nye trekantpar':'Ingen vingetest')
    put('hitText',m.skin.groups.wing?'Vinge mot kropp '+counts.body+', hale '+counts.tail+' og hode med nakke '+counts.head+'. '+existing+' par krysset også hverandre i grunnstillingen.':'Vi fant ingen trekanter med vingeledd i alle tre hjørner.')
    put('skinProof','Målt kant i del '+s.vertices[0][0]+' mellom punkt '+s.vertices[0][1]+' og '+s.vertices[1][1]+'. '+over+' kanter er mer enn dobbelt så lange som i grunnstillingen.'+(first?' Første nye treff gjelder trekantene '+first.pair.join(' og ')+'. '+rootPairs+' nye par gjelder en vinge med minst ett hjørne styrt av overarmen.':''))
  }
  function skinPick(mode){
    skinMode=mode
    let best=-1
    for(const clip of m.names) m.info[clip].surface.forEach((a,i)=>{
      const score=mode==='hit'?a.newPairs:a.stretch.ratio
      if(score>best){best=score;$('skinClip').value=clip;$('skinPhase').value=i}
    })
    skinDraw()
  }
  function skinOverview() {
    put('skinLabel',title(m.source))
    selectOptions('skinClip',m.names,label,m.names[0])
    const {groups:g,edges,ignored,baseline}=m.skin
    const all=m.names.flatMap(k=>m.info[k].surface)
    const found=all.filter(a=>a.newPairs>0).length
    $('skinHit').hidden=!found
    $('skinAdult').hidden=m.source.arch==='wyvern' && m.source.age==='adult'
    put('skinCaption',(g.wing?'I '+found+' av '+all.length+' stillinger er det nye treff. '+(found?'Sjekk først om vingefestet flytter seg mot brystet. ':'Utvalget dekker bare deler av huden. '):'')+'Korte kanter kan gi store forholdstall. Se også på faktisk lengde og om overflaten er synlig.')
    put('skinScope','Vi måler '+n(edges,0)+' unike kanter i alle '+all.length+' prøver. '+ignored+' kanter kortere enn 0,05 % av grunnmålet er utelatt.'+(g.wing?' Antall trekanter i krysstesten er '+g.wing+' på vingene, '+g.body+' på kroppen, '+g.head+' på hodet med nakke og '+g.tail+' på halen. I grunnstillingen fant vi '+baseline+' kryssende par.':''))
    skinPick('edge')
  }
  $('skinPeak').onclick=()=>skinPick('edge')
  $('skinHit').onclick=()=>skinPick('hit')
  $('skinClip').onchange=skinDraw
  $('skinPhase').oninput=skinDraw
  $('skinAngle').onclick=()=>{skinView=1-skinView;skinDraw()}
  $('skinAdult').onclick=()=>{
    switchModel(models.findIndex(v=>v.source.arch==='wyvern' && v.source.age==='adult'))
    skinPick('hit')
    $('skinLabel').scrollIntoView({block:'start'})
  }
  function overview() {
    skinOverview()
    const {source:s}=m
    put('tableName',title(s))
    put('file',title(s)+' · '+s.current+' · '+n(m.points,0)+' brukte punkter, '+n(m.triangles,0)+' trekanter. Grunnmål '+n(m.unit,5)+' enheter. SHA-256 '+s.sha256)
    const joins=m.joins.slice().sort((a,b)=>b.percent-a.percent)
    put('joinText',joins.length?'I de '+joins.length+' planlagte flyskjøtene er det største spranget '+pct(joins[0].percent,6)+' ('+label(joins[0].from)+' → '+label(joins[0].to)+'). Vi sammenligner felles endestillinger. Avgang bruker første bilde i hvile.':'Denne modellen mangler settet med fem flyklipp. Flyskjøter er utelatt.')
    $('clips').replaceChildren(...m.names.map(k=>{
      const v=m.info[k]
      const th=el('th',label(k))
      th.title=k
      th.scope='row'
      return el('tr',th,el('td',n(v.duration,2)+' s'),el('td',exact(v.low)),
        el('td',pct(v.where*100/steps,0)),el('td',exact(v.gap)))
    }))
    const d=m.info.bite.drift
    put('feet',d?'I bittet holdt '+d.count+' potepunkter seg ved gulvet. Største vannrette bevegelse fra start var '+pct(d.percent,4)+' ved '+pct(d.phase,0)+' av klippet ('+d.part+').':'Ingen potepunkter oppfylte kontaktkravene gjennom hele bittet. Glidning er ikke målt.')
    detail()
  }
  function choose(p) {
    pair=p
    selectOptions('from',m.names,label,p.from)
    selectOptions('to',m.names.filter(k=>k!==p.from),label,p.to)
    $('phase').value=p.index
    matrix()
    draw()
  }
  function switchModel(i,bite=false) {
    m=models[i]
    $('model').value=i
    overview()
    if(bite) go('bite','idle')
    else choose(m.pairs[0])
  }
  function go(from,to) {
    choose(m.pairs.find(p=>p.from===from&&p.to===to))
  }
  function showBite(scroll=true) {
    if(pair.from!=='bite'||pair.to!=='idle') go('bite','idle')
    $('phase').value=Math.round(steps*m.bite.time/m.info.bite.duration)
    draw()
    if(scroll) $('top').scrollIntoView({block:'start'})
  }
  $('model').onchange=()=>switchModel(+$('model').value)
  $('from').onchange=()=>go($('from').value,$('from').value===pair.to?pair.from:pair.to)
  $('to').onchange=()=>go(pair.from,$('to').value)
  $('flip').onclick=()=>go(pair.to,pair.from)
  $('reset').onclick=()=>choose(m.pairs[0])
  $('peak').onclick=()=>{$('phase').value=pair.index;draw()}
  $('finish').onclick=()=>{$('phase').value=steps;draw()}
  $('phase').oninput=draw
  $('rate').onchange=detail
  $('bite').onclick=()=>showBite()
  const serpent=models.findIndex(v=>v.source.arch==='serpent')
  $('pickSerpent').onclick=()=>{switchModel(serpent,true);showBite()}
  $('grid').onclick=e=>{
    const {from,to}=e.target.dataset
    if(!from||!to) return
    go(from,to)
    $('top').scrollIntoView({block:'start'})
  }
  for(const [i,key] of ['side','above'].entries()) $(key).onclick=()=>{
    view=i
    $('side').setAttribute('aria-pressed',i===0)
    $('above').setAttribute('aria-pressed',i===1)
    draw()
  }
  put('counts',summary.models+' modeller · '+summary.clips+' klipp · '+summary.pairs+' bytter · '+n(summary.samples,0)+' prøver')
  selectOptions('model',models.map((_,i)=>i),i=>title(models[i].source),0)
  switchModel(serpent,true)
  showBite(false)
  $('status').hidden=true
  $('viewer').hidden=false
}

startMotion().catch(()=>{
  document.getElementById('status').textContent='Kunne ikke vise målingene. Åpne Bevegelse på nytt fra Dev Studio.'
})
