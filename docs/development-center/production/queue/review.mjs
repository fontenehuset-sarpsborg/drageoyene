// Shared by the workshop and the Studio. The host supplies storage and permissions.
const designs = {classic:'Klassisk', swift:'Sigd', moth:'Sommerfugl'}
const stages = {baby:'Baby', young:'Young', adult:'Adult'}
const views = {hero:'Skrått', front:'Forfra', side:'Fra siden'}
const states = {
  queued:'I kø', working:'Under arbeid', checking:'Kontrolleres', review:'Vurder',
  approved:'Godkjent', parked:'Parkert', rejected:'Forkastet', blocked:'Blokkert'
}
const scope = 'Godkjenning gjelder bare formprøven. Montering, gjenbruk og produksjon krever egne valg.'
const name = job => designs[job.design] || job.title || job.design
const age = job => stages[job.age] || job.age
const version = job => job.version == null ? 'Uten versjon' : 'v' + job.version
const stamp = at => {
  if (!at) return ''
  const date = new Date(typeof at === 'number' && at < 1e12 ? at * 1000 : at)
  return isNaN(date) ? '' : date.toLocaleString('nb-NO',{dateStyle:'short',timeStyle:'short'})
}

function el(tag, cls, ...children) {
  const node = document.createElement(tag)
  if (cls) node.className = 'dq-' + cls
  node.append(...children.filter(c => c != null))
  return node
}
const text = (value, cls = 'note') => el('p',cls,value)
function button(label, fn, cls) {
  const b = el('button', cls, label)
  b.type = 'button'
  b.addEventListener('click',fn)
  return b
}
function badge(status) {
  const tag = el('span','badge',states[status] || 'Ukjent')
  tag.dataset.state = status
  return tag
}
function preview(job, view) {
  const label = [name(job),age(job),views[view]].join(' · ')
  const box = el('span','picture')
  const src = job.images?.[view]
  if (!src) {
    box.append(el('span',null,job.status === 'working' ? 'Lager bilde' : 'Uten bilde'))
    return box
  }
  const img = el('img')
  img.alt = label
  img.referrerPolicy = 'no-referrer'
  img.addEventListener('error', () => box.replaceChildren('Bilde mangler'))
  // A report must not be able to trigger requests to third-party servers.
  try {
    const url = new URL(src, location.href)
    if ((url.origin === location.origin && /^https?:$/.test(url.protocol)) ||
        (url.protocol === 'blob:' && url.origin === location.origin) ||
        /^data:image\/(png|webp|jpeg);base64,/i.test(src)) {
      img.src = url.href
      box.append(img)
    } else box.append('Bilde sperret')
  } catch { box.append('Ugyldig bilde') }
  return box
}

export function mount(root, api) {
  const shell = document.createElement('section')
  shell.className = 'di-queue'
  const bar = el('header','bar')
  const notice = text('', 'notice')
  notice.setAttribute('role','status')
  const board = el('div','board')
  const dialog = el('dialog','dialog')
  const warning = text('', 'notice')
  warning.setAttribute('role','alert')
  shell.append(bar,notice,board,dialog)
  root.append(shell)
  let dead = false, loading = false, busy = false, state, snapshot, epoch = 0
  let filter = 'alle', view = 'hero'
  const report = err => (dialog.open ? warning : notice).textContent =
    err?.message || String(err || 'Klarte ikke hente køen.')
  async function reload(manual = false) {
    if (dead || busy || loading || dialog.open) return
    const request = ++epoch
    loading = true
    try {
      const next = await api.load()
      if (dead || dialog.open || request !== epoch) return
      const key = JSON.stringify(next)
      if (manual || snapshot !== key) {
        state = next
        render()
        snapshot = key
      }
      notice.textContent = ''
    } catch (e) {
      if (!dead && request === epoch) report(e)
    } finally { if (request === epoch) loading = false }
  }
  async function send(payload) {
    if (dead || busy || state?.readonly !== false) return
    // An older poll must never overwrite a just-recorded decision.
    ++epoch
    loading = false
    busy = true
    shell.setAttribute('aria-busy','true')
    const here = dialog.open ? warning : notice
    here.textContent = 'Lagrer …'
    try {
      await api.act(payload)
      if (dead) return
      dialog.close()
      snapshot = null
    } catch (e) {
      if (!dead) report(e)
      return
    } finally {
      busy = false
      shell.removeAttribute('aria-busy')
    }
    await reload(true)
  }
  dialog.addEventListener('cancel', e => { if (busy) e.preventDefault() })
  function open(title,...content) {
    warning.textContent = ''
    dialog.setAttribute('aria-label',title)
    const close = button('Lukk',() => { if (!busy) dialog.close() })
    dialog.replaceChildren(el('div','modal-head',el('h2',null,title),close), ...content.filter(Boolean), warning)
    dialog.showModal()
    dialog.scrollTop = 0
  }
  function decision(jobs) {
    const items = jobs.map(({id,version})=>({id,version}))
    const samples = jobs.map(job=>el('div',null,preview(job,view),text(age(job)+' · '+version(job))))
    open('Godkjenn '+name(jobs[0])+'?',el('div','tiles',...samples),text(scope),
      button('Godkjenn disse tre versjonene',()=>send({action:'approveSet',items}),'primary'))
  }
  function details(job) {
    const {id,version:rev,status,metrics,history} = job
    const options = el('div','tabs')
    const picture = el('div','focus')
    function choose(v) {
      picture.replaceChildren(preview(job,v))
      for (const b of options.children) b.setAttribute('aria-pressed',String(b.dataset.view===v))
    }
    for (const [v,label] of Object.entries(views)) {
      if (!job.images?.[v]) continue
      const b = button(label,()=>choose(v))
      b.dataset.view = v
      options.append(b)
    }
    choose(job.images?.[view] ? view : options.firstChild?.dataset.view || view)
    const facts = [version(job),'Forsøk '+(job.attempts||0),'Prioritet '+(job.priority ?? 0)]
    if (metrics?.panels) facts.push(metrics.panels+' vingefelt')
    if (metrics?.triangles) facts.push(Number(metrics.triangles).toLocaleString('nb-NO')+' trekanter')
    const content = [
      el('div','row',badge(status),text(facts.join(' · '))),picture,options,
      job.reason && text(job.reason,'reason'),job.comment && text('Siste kommentar · '+job.comment)
    ]
    if (!job.pending && state.readonly === false) {
      const actions = el('div','row')
      const act = (action,comment='')=>send({action,id,version:rev,comment})
      if (status === 'review') {
        const input = el('textarea')
        input.rows = 2
        input.placeholder = 'Hva bør endres?'
        const label = el('label',null,'Kommentar',input)
        const approve = button('Godkjenn '+age(job)+' '+version(job),()=>act('approve',input.value.trim()),'primary')
        const revise = button('Send tilbake',()=>{
          if (input.value.trim()) act('revise',input.value.trim())
          else { warning.textContent='Beskriv endringen først.'; input.focus() }
        })
        const reject = button('Forkast',()=>{
          if (window.confirm('Forkaste '+name(job)+' · '+age(job)+' '+version(job)+'?'))
            act('reject',input.value.trim())
        },'danger')
        actions.append(approve,revise,reject)
        content.push(text(scope),label)
      }
      if (status === 'queued') actions.append(
        button('Flytt opp',()=>act('up')),button('Flytt ned',()=>act('down')))
      if (status === 'queued' || status === 'review') actions.append(button('Parker',()=>act('park')))
      if (status === 'parked') actions.append(button('Tilbake i kø',()=>act('resume')))
      content.push(actions)
    }
    if (history?.length) {
      const log = el('details',null,el('summary',null,'Historikk ('+history.length+')'))
      for (const h of [...history].reverse()) {
        const line = [stamp(h.at),states[h.event]||h.event,h.note].filter(Boolean).join(' · ')
        log.append(text(line))
      }
      content.push(log)
    }
    open(name(job)+' · '+age(job),...content)
  }
  function group(jobs) {
    const header = el('div','row',el('h2',null,name(jobs[0])))
    const ready = jobs.length===3 && Object.keys(stages).every(a=>jobs.some(j=>j.age===a && j.status==='review'))
    if (ready && !jobs.some(j=>j.pending) && state.readonly===false)
      header.append(button('Godkjenn sett',()=>decision(jobs),'primary'))
    const tiles = el('div','tiles')
    for (const a of Object.keys(stages)) {
      const job = jobs.find(j=>j.age===a)
      if (!job) {
        tiles.append(el('div','empty',stages[a]+' mangler'))
        continue
      }
      const b=button('',()=>details(job),'tile')
      b.append(preview(job,view),el('span','caption',el('strong',null,age(job)),el('small',null,version(job))),badge(job.status))
      if (job.reason && (job.pending || ['checking','blocked','parked'].includes(job.status))) b.append(el('small','reason',job.reason))
      tiles.append(b)
    }
    return el('article','group',header,tiles)
  }
  function render() {
    const jobs = [...state.jobs].sort((a,b)=>b.priority-a.priority)
    const canWrite = state.readonly===false
    const pause = state.paused
    const heading = el('div',null,text('DRAGON ISLES  /  CLASSIC','eyebrow'),el('h1',null,'Produksjonskø'))
    const controls = el('div','row',button('Oppdater',()=>reload(true)))
    if (state.pendingPause) controls.append(text('Venter på synk'))
    else if (canWrite) controls.append(button(pause?'Fortsett kø':'Sett på pause',()=>send({action:pause?'resumeAll':'pauseAll'})))
    const subtitle = [pause?'På pause':null,!canWrite?'Kun visning':null,'Isolerte vingestudier'].filter(Boolean).join(' · ')
    heading.append(text(subtitle))
    bar.replaceChildren(heading,controls)
    const filters = el('div','tabs')
    const selects = {alle:'Alle',review:'Vurder',queue:'Kø',stopped:'Stoppet',approved:'Godkjent'}
    const match = (j,key)=>key==='alle'||j.status===key||
      (key==='queue'&&['queued','working','checking'].includes(j.status))||
      (key==='stopped'&&['blocked','parked','rejected'].includes(j.status))
    for (const [key,label] of Object.entries(selects)) {
      const b=button(label+' '+jobs.filter(j=>match(j,key)).length,()=>{filter=key;render()})
      b.setAttribute('aria-pressed',String(filter===key))
      filters.append(b)
    }
    const angles = el('div','tabs')
    for (const [v,label] of Object.entries(views)) {
      const b=button(label,()=>{view=v;render()})
      b.setAttribute('aria-pressed',String(v===view))
      angles.append(b)
    }
    const groups=new Map()
    const list=el('div','list')
    for (const j of jobs) {
      if (!groups.has(j.design)) groups.set(j.design,[])
      groups.get(j.design).push(j)
      if (filter==='queue' && match(j,filter)) {
        const row=button('',()=>details(j),'line')
        row.append(el('strong',null,(list.childElementCount+1)+'. '+name(j)+' · '+age(j)),badge(j.status))
        if (j.reason) row.append(el('small','reason',j.reason))
        list.append(row)
      }
    }
    if (filter!=='queue') for (const set of groups.values()) {
      if (set.some(j=>match(j,filter))) list.append(group(set))
    }
    if (!list.childElementCount) list.append(text(jobs.length?'Ingen oppgaver i dette utvalget.':'Køen er tom.'))
    board.replaceChildren(filters)
    if (filter!=='queue' && jobs.length) board.append(el('div','row',text('Velg en alder for å se detaljer. Bildene er tilpasset hver rute.'),angles))
    board.append(list)
  }
  bar.append(el('h1',null,'Produksjonskø'),button('Oppdater',()=>reload(true)))
  notice.textContent='Henter køen …'
  reload()
  const timer = api.pollMs===0 ? null : setInterval(()=>{ if (!document.hidden) reload() },api.pollMs||15000)
  return ()=>{dead=true;clearInterval(timer);dialog.close();shell.remove()}
}
