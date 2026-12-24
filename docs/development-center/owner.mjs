// The owner's key: make it, hand over the public half, and sign the rare fix
// the frozen game may need.
import {el,fill,tag,head,block,date,field} from './ui.mjs'
import {studio} from './studio.mjs'
import {canSign,createKey} from './passkey.mjs'
import {owner} from './owner-data.mjs'
import {fingerprint,sha256,hex} from './approval.mjs'
import {signedRecord} from './labs/approval-panel.mjs'
const copy=async(text,say,done)=>{try{await navigator.clipboard.writeText(text);say.textContent=done}catch{say.textContent='Nettleseren lot oss ikke kopiere.'}}
export function ownerPage(){
  const box=el('div',{class:'stackform'},el('p',{},'Åpner …')),say=el('p',{class:'count said',role:'status'})
  studio().then(async ws=>{
    async function draw(){
      const o=owner(),mine=ws.all('ownerkey').filter(r=>r.key?.publicKey),rows=[]
      for(const k of o.keys)rows.push(el('li',{},el('strong',{},k.label||'Nøkkel'),el('span',{},k.revoked?tag('blocked','Sperret'):tag('actual','Registrert')),el('span',{},await fingerprint(k.publicKey))))
      for(const r of mine)if(!o.keys.some(k=>k.id===r.key.id))rows.push(el('li',{},el('strong',{},r.key.label||'Nøkkel'),el('span',{},tag('review','Venter på registrering')),el('span',{},await fingerprint(r.key.publicKey)),
        el('div',{class:'actions'},el('button',{type:'button',class:'gold',onclick:()=>copy('Registrer den offentlige eiernøkkelen min i studio/development-center/owner-keys.json:\n'+JSON.stringify(r.key),say,'Kopiert. Lim det inn i samtalen med Claude. Teksten er ikke hemmelig.')},'Kopier til Claude'),el('button',{type:'button',onclick:async()=>{await ws.remove(r.id);draw()}},'Fjern'))))
      const label=el('input',{maxlength:40,value:/iPhone|iPad/.test(navigator.userAgent)?'iPhone':/Android/.test(navigator.userAgent)?'Android':'Datamaskin'}),make=el('button',{type:'button',class:rows.length?null:'gold',onclick:async()=>{
        make.disabled=true;try{const key=await createKey({...o,keys:[...o.keys,...mine.map(r=>r.key)]},label.value.trim());await ws.save('ownerkey',{id:'key-'+hex(await sha256(key.id)).slice(0,16),name:key.label,key});say.textContent='Nøkkelen er laget. Kopier den til Claude, så blir den registrert.';await draw()}catch(e){if(e.save)throw e;say.textContent=e.message;make.disabled=false}}},rows.length?'Lag en nøkkel til':'Lag eiernøkkel')
      const why=el('textarea',{rows:3,maxlength:1000}),go=el('button',{type:'submit'},'Signer tillatelsen')
      fill(box,rows.length?el('ul',{class:'tasks'},rows):el('p',{class:'notice'},'Du har ingen eiernøkkel ennå. Uten den kan ingen versjon bli godkjent.'),
        canSign()?[field('Navn på enheten',label),make]:el('p',{class:'notice'},'Nettleseren støtter ikke signering. Åpne siden i Safari eller Chrome.'),say,
        el('details',{},el('summary',{},'Slik virker det'),el('ol',{},el('li',{},'Telefonen lager en nøkkel. Den hemmelige delen forlater aldri telefonen eller passordtjenesten din.'),el('li',{},'Claude legger den offentlige delen inn i prosjektet. Før du fletter inn, sjekker du at koden der er den samme som du ser her.'),el('li',{},'Hver godkjenning åpnes med ansikt, fingeravtrykk eller skjermlås. Alle kan kontrollere den, men ingen andre kan lage den.'))),
        el('details',{},el('summary',{},'Tillat en kritisk rettelse i hovedspillet'),el('p',{},'Hovedspillet er fryst. Skal en alvorlig feil rettes, signerer du for akkurat den rettelsen.'),el('form',{class:'stackform',onsubmit:async e=>{
          e.preventDefault();if(!why.value.trim()){say.textContent='Beskriv hva som skal rettes.';return}go.disabled=true
          try{const text=why.value.trim(),r=await signedRecord(ws,{action:'gamefix',lab:'game',version:'fix-'+Date.now().toString(36),versionName:'Kritisk rettelse',content:hex(await sha256(text)),comment:text,from:'idea'});await copy(JSON.stringify(r,null,1),say,'Signert og kopiert. Gi teksten til AI-en som skal rette feilen.');why.value=''}catch(x){if(x.save)throw x;say.textContent=x.message}
          go.disabled=false
        }},field('Hva skal rettes?',why),go)))
    }
    await draw()
  })
  return [head('Eiernøkkel','Nøkkelen som gjør at bare du kan godkjenne.'),box]
}
