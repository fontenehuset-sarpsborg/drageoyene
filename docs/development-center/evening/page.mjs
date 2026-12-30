import {state, el, fill, head} from '../ui.mjs'
import {glyph} from '../icons.mjs'
import {studio, connection, lockedConnection, openConnection, auto} from '../studio.mjs'
import {github} from '../sync.mjs'
import {reports, readReport, sameProject} from './reports.mjs'

const tools = {
  avl: ['Avl', 'breeding', 'Velg foreldre, klekk egg og sammenlign fire avlsregler.', 'Simulering'],
  modell: ['Før 3D', 'assets', 'Sjekk en modellidé mot tidligere erfaringer før du går videre.', 'Sjekkliste'],
  bevegelse: ['Bevegelse', 'abilities', 'Spill av omriss og finn hvor overgangen mellom to klipp hakker.', 'Privat rapport'],
  kontroll: ['Prosjektkontroll', 'progression', 'Filtrer modellkort og se hva som ble kontrollert 30. desember.', 'Privat rapport'],
}

function menu() {
  return [head('Kveldslab', 'Prøv verktøyene uten å endre spillet eller bruke Tripo-kreditter.'),
    el('div', {class:'eveningGrid'}, Object.entries(tools).map(([id, [title, icon, intro, kind]]) =>
      el('a', {href:'#kveldslab/'+id, class:'eveningCard'}, glyph(icon),
        el('div', {}, el('small',{},kind), el('strong',{},title), el('span',{},intro)),
        el('b',{'aria-hidden':true},'›')))),
    el('p',{class:'fine'}, 'De private visningene bruker rapportfiler fra 30. desember 2026. Du kan velge filene direkte fra telefonen.')]
}

// Sandboxed frames have neither the Studio origin nor its storage. Only the
// requested frame gets the checked report, through its own one-use channel.
function frame(id, box, signal, report) {
  const slot = 'slot-' + crypto.randomUUID()
  const view = el('iframe', {
    title:tools[id][0], src:'evening/'+id+'/index.html#'+slot,
    sandbox:report ? 'allow-scripts' : 'allow-scripts allow-downloads allow-forms',
    referrerpolicy:'no-referrer'
  })
  if (report) {
    const ready = event => {
      if (!box.isConnected || event.origin !== 'null' || event.source !== view.contentWindow ||
          event.data?.kind !== 'evening-ready' || event.data.tool !== id ||
          event.data.slot !== slot || event.ports.length !== 1) return
      removeEventListener('message', ready)
      event.ports[0].postMessage(report)
      event.ports[0].close()
      report = null
    }
    addEventListener('message', ready, {signal})
  }
  fill(box, view)
}

async function privateView(id, box, signal) {
  const spec = reports[id]
  const message = el('p', {role:'status'})
  const prompt = el('div', {class:'eveningPrompt'}, el('h2',{},tools[id][3]), message)
  fill(box,prompt)
  const say = text => { message.textContent = text }
  const valid = () => box.isConnected && !signal.aborted
  let loading = false
  let active
  const disconnected = () => {
    if (!active || active === connection()) return
    active = null
    fill(box,prompt)
    say('Koblingen ble lukket. Velg en fil eller koble til på nytt.')
  }
  auto.watch.add(disconnected)
  signal.addEventListener('abort', () => auto.watch.delete(disconnected), {once:true})

  const load = async file => {
    if (loading || !valid()) return
    loading = true
    const session = file ? null : connection()
    active = session
    try {
      if (!file) {
        if (!sameProject(session, state.data?.references?.repo)) {
          say('Velg '+spec.file+' på telefonen eller åpne den delte prosjektmappen i Studio.')
          return
        }
        say('Henter '+spec.file+' fra prosjektmappen …')
        const request = (url, options) => fetch(url,{...options,signal,redirect:'error'})
        const remote = github(session.repo, session.key, request, {patience:0})
        file = await remote.call('/contents/reports/evening/2026-12-30/'+spec.file,'GET',null,true)
      }
      if (!valid() || (session && session !== connection())) return
      say('Kontrollerer filen …')
      const data = await readReport(id,file)
      if (valid() && (!session || connection() === session)) frame(id,box,signal,data)
    } catch (error) {
      if (valid() && (!session || connection() === session)) say(file ? error.message :
        'Fikk ikke hentet '+spec.file+'. Velg filen på telefonen eller prøv igjen når den finnes i prosjektmappen.')
    } finally {
      loading = false
      picker.disabled = false
    }
  }
  const picker = el('input', {type:'file', 'aria-label':'Velg '+spec.file, onchange:() => {
    const file = picker.files[0]
    picker.value = ''
    if (file) load(file)
  }})
  const retry = el('button', {type:'button', onclick:async() => {
    try {
      if (lockedConnection()) await openConnection()
      await load()
    } catch { say('Klarte ikke å låse opp. Prøv igjen eller velg en fil.') }
  }},'Hent fra prosjektmappen')
  say('Åpner Studio …')
  await studio().catch(() => {})
  if (!valid()) return
  if (lockedConnection()) retry.textContent = 'Lås opp og hent'
  prompt.append(el('label',{},'Velg '+spec.file,picker),
    el('small',{},'Filen leses på denne enheten og lastes ikke opp.'),
    el('div',{class:'actions'},retry,el('a',{href:'#lagring'},'Innstillinger og synk')))
  picker.disabled = true
  await load()
}

export function evening(_, id) {
  if (!Object.hasOwn(tools,id)) return menu()
  const lifecycle = new AbortController()
  const box = el('div',{class:'eveningBody'})
  const pane = el('div',{class:'eveningPane'},
    el('div',{class:'eveningBar'},el('a',{href:'#kveldslab'},'‹ Kveldslab'),el('h1',{},tools[id][0])),box)
  addEventListener('hashchange', () => lifecycle.abort(), {once:true})
  if (Object.hasOwn(reports,id)) privateView(id, box, lifecycle.signal)
  else frame(id,box,lifecycle.signal)
  return [pane]
}
