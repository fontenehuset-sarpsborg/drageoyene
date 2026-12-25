// The owner's key: make it, hand over the public half, and sign the rare fix
// the frozen game may need.
import {el,fill,tag,head,block,date,field} from './ui.mjs'
import {studio} from './studio.mjs'
import {canSign} from './passkey.mjs'
import {owner,newOwnerKey,device} from './owner-data.mjs'
import {fingerprint,shortCode} from './approval.mjs'
import {readChange} from './release.mjs'
import {signedRecord} from './labs/approval-panel.mjs'
const copy=async(text,say,done)=>{try{await navigator.clipboard.writeText(text);say.textContent=done}catch{say.textContent='Nettleseren lot oss ikke kopiere.'}}
// The frozen game opens for one exact change at a time.
function release(ws){
  const number=el('input',{inputmode:'numeric',maxlength:6,placeholder:'For eksempel 12'}),say=el('p',{class:'count said',role:'status'}),out=el('div',{class:'stackform'}),look=el('button',{type:'submit'},'Se hva den endrer')
  return el('form',{class:'stackform',onsubmit:async e=>{
    e.preventDefault();const n=Number(number.value.trim().replace('#',''));if(!Number.isInteger(n)||n<1){say.textContent='Skriv nummeret på endringen i GitHub.';return}
    look.disabled=true;fill(out);say.textContent='Henter endringen …'
    try{
      const c=await readChange(n);say.textContent=''
      if(!c.list.length)fill(out,el('p',{class:'notice'},'«'+c.title+'» endrer ikke hovedspillet. Den trenger ingen signatur.'))
      else{
        const why=el('textarea',{rows:2,maxlength:500}),go=el('button',{type:'button',class:'gold',onclick:async()=>{
          go.disabled=true
          try{const r=await signedRecord(ws,{action:'release',lab:'game',version:'pr-'+n,versionName:'Endring '+n,content:c.code,comment:why.value.trim(),from:'ready'})
            await copy('Legg dette i approvals/pr-'+n+'.json i endring '+n+':\n'+JSON.stringify(r,null,1),say,'Signert og kopiert. Gi teksten til AI-en som lagde endringen.')}
          catch(x){if(x.save)throw x;say.textContent=x.message}
          go.disabled=false}},'Signer for denne endringen')
        fill(out,el('p',{},el('strong',{},'«'+c.title+'»'),' av '+(c.by||'ukjent')+' endrer '+c.game+(c.game===1?' fil':' filer')+' i hovedspillet'+(c.list.length>c.game?' og '+(c.list.length-c.game)+' i godkjenningssystemet':'')+'.'),el('p',{class:'fine'},'Kode: '+shortCode(c.code)+'. GitHub viser den samme koden.'),
          el('details',{},el('summary',{},'Filene'),el('ul',{class:'files'},c.list.slice(0,200).map(f=>el('li',{},el('code',{},f.path),!f.from?' ny':!f.to?' fjernet':'')))),
          el('p',{},'Signaturen gjelder bare akkurat dette innholdet. Endres én fil etterpå, må du signere på nytt.'),field('Hvorfor slipper du den inn? (valgfri, blir synlig for alle)',why),go)
      }
    }catch(x){say.textContent=x.message}
    look.disabled=false
  }},el('p',{},'Hovedspillet er fryst. En ferdig endring slipper bare inn når du har signert for den.'),field('Nummeret på endringen i GitHub',number),look,say,out)
}
export function ownerPage(){
  const box=el('div',{class:'stackform'},el('p',{},'Åpner …')),say=el('p',{class:'count said',role:'status'})
  studio().then(async ws=>{
    async function draw(){
      const o=owner(),mine=ws.all('ownerkey').filter(r=>r.key?.publicKey),rows=[]
      for(const k of o.keys)rows.push(el('li',{},el('strong',{},k.label||'Nøkkel'),el('span',{},k.revoked?tag('blocked','Sperret'):tag('actual','Registrert')),el('span',{},await fingerprint(k.publicKey))))
      for(const r of mine)if(!o.keys.some(k=>k.id===r.key.id))rows.push(el('li',{},el('strong',{},r.key.label||'Nøkkel'),el('span',{},tag('review','Venter på registrering')),el('span',{},await fingerprint(r.key.publicKey)),
        el('div',{class:'actions'},el('button',{type:'button',class:'gold',onclick:()=>copy('Registrer den offentlige eiernøkkelen min i docs/development-center/owner-keys.json:\n'+JSON.stringify(r.key),say,'Kopiert. Lim det inn i samtalen med Claude. Teksten er ikke hemmelig.')},'Kopier til Claude'),el('button',{type:'button',onclick:async()=>{await ws.remove(r.id);draw()}},'Fjern'))))
      const label=el('input',{maxlength:40,value:device()}),make=el('button',{type:'button',class:rows.length?null:'gold',onclick:async()=>{
        make.disabled=true;try{await newOwnerKey(ws,label.value.trim()||device());say.textContent='Nøkkelen er laget. Kopier den til Claude, så blir den registrert.';await draw()}catch(e){if(e.save)throw e;say.textContent=e.message;make.disabled=false}}},rows.length?'Lag en nøkkel til':'Lag eiernøkkel')
      fill(box,rows.length?el('ul',{class:'tasks'},rows):el('p',{class:'notice'},'Du har ingen eiernøkkel ennå. Uten den kan ingen versjon bli godkjent.'),
        canSign()?[field('Navn på enheten',label),make]:el('p',{class:'notice'},'Nettleseren støtter ikke signering. Åpne siden i Safari eller Chrome.'),say,
        el('details',{},el('summary',{},'Slik virker det'),el('ol',{},el('li',{},'Telefonen lager en nøkkel. Den hemmelige delen forlater aldri telefonen eller passordtjenesten din.'),el('li',{},'Claude legger den offentlige delen inn i prosjektet. Før du godtar endringen i GitHub, sjekker du at de tolv tegnene i endringen er de samme som du ser her.'),el('li',{},'Hver godkjenning åpnes med ansikt, fingeravtrykk eller skjermlås. Alle kan kontrollere den, men ingen andre kan lage den.'))),
        el('p',{},el('a',{class:'button',href:'#endringer'},'Se endringer som venter')),el('details',{},el('summary',{},'Slipp inn en endring for hånd'),release(ws)))
    }
    await draw()
  })
  return [head('Eiernøkkel','Nøkkelen som gjør at bare du kan godkjenne.'),box]
}
