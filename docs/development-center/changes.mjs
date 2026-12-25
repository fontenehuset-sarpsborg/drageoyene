// Every change that waits for the owner, with two buttons: yes and no. One look
// at the phone signs the change and opens the GitHub access for that moment.
// The rules are not here. GitHub's own control on main decides what may enter.
import {el,fill,tag,head,date,field,markdown,said,sheet} from './ui.mjs'
import {studio} from './studio.mjs'
import {github} from './sync.mjs'
import {readChange} from './release.mjs'
import {shortCode} from './approval.mjs'
import {canSign,lock,unlock,signAndUnlock} from './passkey.mjs'
import {owner,signingKeys} from './owner-data.mjs'
import {signedRecord} from './labs/approval-panel.mjs'

export const project='fontenehuset-sarpsborg/drageoyene'
const root='https://api.github.com/repos/'+project,box='dragon-isles-approve',purpose='dragon-isles-studio approve changes v1'
const site='https://github.com/'+project+'/pull/'
export const tokenLink='https://github.com/settings/personal-access-tokens/new?'+new URLSearchParams({name:'Dragon Isles godkjenning',description:'Godta og avslå endringer i Development Center',target_name:project.split('/')[0],expires_in:'90',contents:'write',pull_requests:'write'})
const saved=()=>{try{const b=JSON.parse(localStorage.getItem(box));return b?.v===1&&b.id&&b.iv&&b.data?b:null}catch{return null}}
const wait=ms=>new Promise(ok=>setTimeout(ok,ms))

// ---- Reading. Anyone may read; the project is public. ----------------------
const kept=new Map()
// Commits and trees never change, so one answer is enough.
async function ask(url,options){
  const fixed=/\/git\/(commits|trees)\//.test(url)
  if(fixed&&kept.has(url))return new Response(kept.get(url),{status:200})
  const r=await fetch(url,options);if(!fixed||!r.ok)return r
  const text=await r.text();kept.set(url,text);return new Response(text,{status:200})
}
async function get(path){
  const r=await ask(root+path,{cache:'no-store',headers:{Accept:'application/vnd.github+json'}}).catch(()=>{throw Error('Fikk ikke kontakt med GitHub. Sjekk nettet.')})
  if(!r.ok)throw Error([403,429].includes(r.status)?'GitHub ber oss vente. Prøv igjen om en stund.':'GitHub svarte med feil '+r.status+'.')
  return r.json()
}
export function tests(runs){
  const last=new Map();for(const r of [...runs].sort((a,b)=>a.id-b.id))if(r.name!=='owner-approval')last.set(r.name,r)
  const all=[...last.values()];if(!all.length)return ['unverified','Ingen tester er kjørt']
  if(all.some(r=>r.status==='completed'&&!['success','skipped','neutral'].includes(r.conclusion)))return ['blocked','En test feilet']
  return all.some(r=>r.status!=='completed')?['review','Testene kjører']:['actual','Testene besto']
}
// The first plain paragraph, so the list says what each change is about.
export const summary=text=>String(text||'').replace(/<!--[\s\S]*?-->/g,'').split(/\n\s*\n/).map(p=>p.trim()).find(p=>p&&!/^(#|\||[-*] |\d+\. |```|🤖)/.test(p))?.replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/[*`]/g,'').slice(0,400)||''
export const waiting=()=>get('/pulls?state=open&base=main&per_page=30').then(l=>l.filter(p=>!p.draft))
async function inspect(pr){
  for(let turn=0;;turn++)try{const [c,runs]=await Promise.all([readChange(pr.number,ask),get('/commits/'+pr.head.sha+'/check-runs?per_page=100')]);return {...c,runs:runs.check_runs}}
  catch(e){if(turn<3&&/regner fortsatt/.test(e.message)){await wait(2500);continue}throw e}
}

// ---- Deciding ---------------------------------------------------------------
// Carries out a yes. "hub" speaks for the owner on GitHub. Every step names the
// exact commit it expects, so nothing can be slipped in while we work.
export async function carry(hub,seen,record,{read=n=>readChange(n,ask),step=()=>{},pause=wait,patience=80}={}){
  const n=seen.number,stop=t=>{throw Error(t)},moved='Endringen er blitt endret mens du så på den. Last siden på nytt og se på den igjen.'
  let pr=await hub.call('/pulls/'+n);if(pr.merged)return 'merged'
  if(pr.state!=='open')stop('Endringen er lukket.')
  if(pr.head.sha!==seen.head)stop(moved)
  if(pr.head.repo?.full_name!==project)stop('Endringen kommer fra et annet prosjekt og må behandles på GitHub.')
  let at=seen.head
  if(pr.mergeable_state==='behind'){
    step('Oppdaterer endringen …');const main=(await hub.call('/git/ref/heads/main')).object.sha
    await hub.call('/pulls/'+n+'/update-branch','PUT',{expected_head_sha:at})
    for(let i=0;pr.head.sha===at;i++){if(i>patience)stop('GitHub brukte for lang tid. Trykk Godta igjen om litt.');await pause(1500);pr=await hub.call('/pulls/'+n)}
    const parents=(await hub.call('/git/commits/'+pr.head.sha)).parents.map(p=>p.sha)
    if(parents.length!==2||parents[0]!==at||parents[1]!==main)stop(moved)
    at=pr.head.sha
  }
  if(record){
    step('Legger inn signaturen …');const path='/contents/approvals/pr-'+n+'.json',ref=pr.head.ref
    const old=await hub.call(path+'?ref='+encodeURIComponent(ref)).catch(e=>{if(e.status===404)return null;throw e})
    const text=new TextEncoder().encode(JSON.stringify(record,null,1)+'\n')
    const r=await hub.call(path,'PUT',{message:"Add the owner's signature for change "+n,branch:ref,content:btoa(String.fromCharCode(...text)),...(old?{sha:old.sha}:{})})
    if(r.commit.parents?.length!==1||r.commit.parents[0].sha!==at)stop(moved)
    at=r.commit.sha
  }
  // What main becomes must still be what the owner saw.
  step('Kontrollerer innholdet …')
  for(let i=0;;i++){
    let c=null;try{c=await read(n)}catch(e){if(!/regner fortsatt/.test(e.message))throw e}
    if(c&&c.head===at){if(c.code!==seen.code)stop(moved);break}
    if(c&&c.head!==at&&i>5)stop(moved)
    if(i>patience)stop('GitHub brukte for lang tid. Trykk Godta igjen om litt.')
    await pause(2000)
  }
  step('Venter på låsen på GitHub …')
  for(let i=0;;i++){
    const runs=(await hub.call('/commits/'+at+'/check-runs?check_name=owner-approval&per_page=20')).check_runs.sort((a,b)=>b.id-a.id),r=runs[0]
    if(r?.status==='completed'){if(r.conclusion==='success')break;stop('Låsen på GitHub sa nei. Ingenting er flettet. Vis dette til Claude.')}
    if(i>patience)stop('Låsen har ikke svart ennå. Trykk Godta igjen om litt.')
    await pause(3000)
  }
  step('Fletter inn …')
  try{await hub.call('/pulls/'+n+'/merge','PUT',{sha:at,merge_method:'merge'})}
  catch(e){if([403,404].includes(e.status))throw Object.assign(Error('Alt er klart, men denne endringen må flettes med ett trykk på GitHub.'),{open:true});if([405,409].includes(e.status))stop('GitHub kunne ikke flette akkurat nå. Trykk Godta igjen om litt.');throw e}
  return 'merged'
}
export async function decline(hub,seen,why){
  const pr=await hub.call('/pulls/'+seen.number);if(pr.merged)throw Error('Endringen er allerede flettet inn.')
  await hub.call('/issues/'+seen.number+'/comments','POST',{body:'Avslått i Development Center.'+(why?'\n\n'+why.split('\n').map(l=>'> '+l).join('\n'):'')})
  await hub.call('/pulls/'+seen.number,'PATCH',{state:'closed'})
}

// ---- The page ---------------------------------------------------------------
function setup(ws,done){
  const key=el('input',{type:'password',autocomplete:'off',id:'tilgang'}),say=el('p',{class:'count said',role:'status'}),go=el('button',{type:'submit',class:'gold'},'Lagre med Face ID')
  return el('form',{class:'stackform notice',onsubmit:async e=>{
    e.preventDefault();const text=key.value.trim();if(!text){say.textContent='Lim inn nøkkelen først.';return}
    const mine=signingKeys(ws);if(!mine.length){say.textContent='Lag eiernøkkelen din først, under Mer.';return}
    go.disabled=true;say.textContent='Bekreft med Face ID …'
    // Face ID first: a phone only allows it straight after the tap.
    try{const b=await lock(text,owner(),mine.map(k=>k.id),project,purpose);say.textContent='Prøver nøkkelen …'
      // A loose scrap nobody will see: it proves the key may write to this project.
      await github(project,text).call('/git/blobs','POST',{encoding:'utf-8',content:'ok'}).catch(e=>{throw [403,404].includes(e.status)?Error('Nøkkelen virker, men får ikke skrive i drageoyene. Lag en ny, og velg drageoyene under Repository access.'):e});localStorage.setItem(box,JSON.stringify(b));key.value='';said('Klart. Nå holder det med ett trykk.');done()}
    catch(x){say.textContent=x.unsupported?'Telefonen kan ikke låse nøkkelen med Face ID. Oppdater telefonen, eller bruk GitHub.':x.message;go.disabled=false}
  }},el('h2',{},'Gjør dette én gang'),el('p',{},'Portalen trenger lov til å svare GitHub for deg.'),
    el('ol',{},el('li',{},el('a',{href:tokenLink,target:'_blank',rel:'noopener noreferrer'},'Lag nøkkelen på GitHub'),'. Det meste er fylt ut.'),el('li',{},'Under Repository access velger du «Only select repositories» og drageoyene.'),el('li',{},'Trykk Generate token, og kopier den.'),el('li',{},'Lim den inn her.')),
    field('GitHub-nøkkel',key),el('p',{class:'fine'},'Den er hemmelig. Lim den bare inn her, aldri i en chat. Den låses med Face ID på denne telefonen og sendes bare til GitHub. Den varer i 90 dager.'),say,go)
}
export function changesPage(){
  const page=el('div',{class:'labbody'},el('p',{},'Henter endringene …'))
  studio().then(ws=>{
    let busy=false
    const alone=async work=>{if(busy){said('Vent til den forrige er ferdig.');return}busy=true;const hold=e=>e.preventDefault();addEventListener('beforeunload',hold);try{await work()}finally{busy=false;removeEventListener('beforeunload',hold)}}
    function card(pr){
      const facts=el('div',{},el('p',{class:'count'},'Leser hva den endrer …')),say=el('p',{class:'said',role:'status'}),yes=el('button',{type:'button',class:'gold',disabled:true},'Godta'),no=el('button',{type:'button',disabled:!saved()},'Avslå'),more=el('details',{},el('summary',{},'Les mer'))
      const node=el('article',{class:'change'},el('h2',{},pr.title),el('p',{},summary(pr.body)||'Ingen beskrivelse.'),facts,el('div',{class:'actions decide'},yes,no),say,more)
      let c=null
      const lockUp=on=>{yes.disabled=on||!c||!saved();no.disabled=on||!saved()}
      async function look(){
        fill(facts,el('p',{class:'count'},'Leser hva den endrer …'))
        try{
          c=await inspect(pr);const [k,t]=tests(c.runs),control=c.list.length-c.game
          fill(facts,el('p',{class:'verdicts'},tag(k,t),' ',c.game?tag('blocked','Endrer spillet: '+c.game+(c.game===1?' fil':' filer')):tag('actual','Endrer ikke spillet'),control>0&&[' ',tag('review','Endrer låsen eller nøkkelen')]))
          yes.textContent=k==='blocked'?'Godta likevel':'Godta';yes.classList.toggle('gold',k!=='blocked')
          fill(more,el('summary',{},'Les mer'),el('p',{class:'fine'},'Skrevet av den som laget endringen, '+(c.by||'ukjent')+', '+date(pr.created_at)+'.'),el('div',{class:'said-by'},markdown(String(pr.body||'').slice(0,20000))),
            c.list.length>0&&el('details',{},el('summary',{},c.list.length+(c.list.length===1?' låst fil':' låste filer')),el('ul',{class:'files'},c.list.slice(0,200).map(f=>el('li',{},el('code',{},f.path),!f.from?' ny':!f.to?' fjernet':''))),el('p',{class:'fine'},'Kode: '+shortCode(c.code))),el('p',{},el('a',{href:site+pr.number,target:'_blank',rel:'noopener noreferrer'},'Se endring '+pr.number+' på GitHub')))
        }catch(e){c=null;fill(facts,el('p',{class:'notice'},e.message),el('button',{type:'button',onclick:look},'Prøv igjen'))}
        lockUp(false)
      }
      yes.onclick=()=>alone(async()=>{
        lockUp(true);say.textContent='Bekreft med Face ID …'
        try{
          let key,record=null;const b=saved(),o=owner()
          if(c.list.length){const mine=signingKeys(ws).filter(k=>k.id===b.id);record=await signedRecord(ws,{action:'release',lab:'game',version:'pr-'+pr.number,versionName:'Endring '+pr.number,content:c.code,comment:'',from:'ready'},async(s,own)=>{const r=await signAndUnlock(s,own,mine,b,project,purpose);key=r.text;return r.proof})}
          else key=await unlock(b,o,project,purpose)
          await carry(github(project,key),c,record,{step:t=>{say.textContent=t}})
          fill(node,el('h2',{},pr.title),el('p',{},tag('actual','Godtatt og flettet inn'),' Portalen oppdateres om et par minutter.'));said('Godtatt.')
        }catch(e){if(e.save)throw e;console.warn(e);fill(say,e.status===401?'GitHub-nøkkelen virker ikke lenger. Lag en ny nederst på siden.':e.message,e.open&&[' ',el('a',{href:site+pr.number,target:'_blank',rel:'noopener noreferrer'},'Åpne GitHub')]);lockUp(false);if(/Last siden|nettet/.test(e.message)===false&&!e.open&&c)look()}
      })
      no.onclick=()=>sheet('Avslå endringen',close=>{
        const why=el('textarea',{rows:3,maxlength:1000}),err=el('p',{class:'said',role:'status'}),go=el('button',{type:'submit',class:'gold'},'Avslå med Face ID')
        return el('form',{class:'stackform',onsubmit:e=>{e.preventDefault();alone(async()=>{
          go.disabled=true
          try{const key=await unlock(saved(),owner(),project,purpose);err.textContent='Avslår …';await decline(github(project,key),{number:pr.number},why.value.trim());close();fill(node,el('h2',{},pr.title),el('p',{},tag('blocked','Avslått'),' Den er lukket, og ingenting er slettet.'));said('Avslått.')}
          catch(x){err.textContent=x.message;go.disabled=false}
        })}},el('p',{},'«'+pr.title+'» lukkes uten å bli flettet. Arbeidet blir liggende på GitHub.'),field('Hvorfor? (valgfri, blir synlig for alle)',why),err,go)
      },{back:true})
      look();return node
    }
    async function draw(){
      fill(page,el('p',{},'Henter endringene …'))
      const ready=canSign(),b=saved()
      let list;try{list=await waiting()}catch(e){fill(page,el('p',{class:'notice'},e.message),el('button',{type:'button',onclick:draw},'Prøv igjen'));return}
      fill(page,!ready&&el('p',{class:'notice'},'Nettleseren støtter ikke Face ID. Åpne siden i Safari eller Chrome.'),ready&&!b&&setup(ws,draw),
        list.length?el('div',{class:'cards changes'},list.map(card)):el('p',{class:'notice'},'Ingen endringer venter på deg.'),
        el('button',{type:'button',onclick:draw},'Oppdater listen'),
        el('details',{},el('summary',{},'Hva skjer når jeg trykker?'),el('p',{},'Godta: Face ID signerer akkurat det innholdet du ser. Portalen legger signaturen inn, venter på låsen på GitHub og fletter. Blir noe endret underveis, stopper den.'),el('p',{},'Avslå: Endringen lukkes, og den som laget den kan lese hvorfor.'),
          b&&el('button',{type:'button',onclick:()=>{localStorage.removeItem(box);said('GitHub-nøkkelen er fjernet fra telefonen.');draw()}},'Fjern GitHub-nøkkelen fra denne telefonen')))
    }
    draw()
  }).catch(e=>{console.warn(e);fill(page,el('p',{class:'notice'},'Siden kunne ikke åpnes. Last den på nytt.'))})
  return [head('Endringer','Alt som venter på et ja eller nei fra deg.'),page]
}
// For the front page: how many, asked at most every fifth minute.
let seen=null
export function changesCard(ico){
  const text=el('small',{},'Godta eller avslå med Face ID')
  if(!seen||Date.now()-seen.at>300000)seen={at:Date.now(),list:waiting().then(l=>l.length)}
  seen.list.then(n=>{text.textContent=n?n+(n===1?' endring venter på deg':' endringer venter på deg'):'Ingen endringer venter'}).catch(()=>{seen=null})
  return el('a',{class:'quick plate',href:'#endringer'},ico,el('span',{},el('strong',{},'Endringer'),text))
}
