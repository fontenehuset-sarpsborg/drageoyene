// Seven clearly different steps. Tests and reviews show up as evidence with a
// name on them. Only a signature from the owner's device moves the last three.
import {el,fill,tag,block,date,field,sheet,said} from '../ui.mjs'
import {versionsOf,judge,journeyOf} from './versions.mjs'
import {stageName} from '../brief.mjs'
import {statement,statementId,contentHash,check,actions,steps} from '../approval.mjs'
import {canSign,sign} from '../passkey.mjs'
import {owner,signingKeys} from '../owner-data.mjs'

const title=v=>(v.letter?v.letter+' · ':'')+v.name
const problems={unsigned:['Ikke signert','Noen har merket versjonen som godkjent uten din signatur. Den gjelder ikke. Godkjenn på nytt hvis det var deg.'],
  waiting:['Venter på nøkkelen','Versjonen er signert. Godkjenningen gjelder når Claude har registrert nøkkelen i prosjektet.'],
  changed:['Endret etterpå','Versjonen er endret etter at du godkjente den. Se på den igjen, og godkjenn på nytt.'],
  engine:['Kampreglene er endret','Reglene som laboratoriet spiller, er endret siden versjonen ble lagret. Det du godkjente, er ikke lenger det du ser. Lag en ny variant og godkjenn den.'],
  invalid:['Ugyldig signatur','En signatur stemmer ikke. Den gjelder ikke. Be Claude undersøke hvor den kom fra.'],
  revoked:['Nøkkelen er sperret','Signaturen er gjort med en nøkkel som er sperret.']}

// Ask for the signature first. Nothing is stored unless it holds.
export async function signedRecord(ws,{action,lab,version,versionName,content,comment,from,previous=null,clears=[]},signer=sign){
  const keys=signingKeys(ws);if(!keys.length)throw Error('Lag eiernøkkelen din først, under Mer.')
  const s=statement({action,lab,version,content,comment,previous,clears})
  const record={lab,version,versionName,from,to:actions[action],verdict:'signed',comment,statement:s,proof:await signer(s,owner(),keys)}
  if(!['owner','waiting'].includes(await check(record,owner())))throw Error('Signaturen kunne ikke kontrolleres. Ingenting er lagret.')
  return ws.save('approval',record)
}
// "own" may name the steps for one laboratory. It changes words, never rules:
// {only, no, rejected, reopen, skip:[step ids], words:{step:[name,about]}, next}
export function approvalPanel(ws,lab,own={}){
  const stepName=id=>id==='rejected'&&own.rejected||own.words?.[id]?.[0]||stageName(id),said_=s=>own.words?.[s.id]?{...s,name:own.words[s.id][0],about:own.words[s.id][1]}:s
  const box=el('div',{class:'cards'}),log=el('div'),say=el('p',{class:'count said',role:'status'})
  const again=async()=>{await judge(ws,lab);draw()}
  async function step(v,to){await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:v.stage,to,verdict:'moved',comment:''});await ws.save('version',{...(ws.get(v.id)||v),stage:to});await again()}
  // Saying stop needs no key.
  function stop(v,verdict,name,explain,must){
    sheet(name,close=>{
      const note=el('textarea',{rows:3,maxlength:1000}),err=el('p',{class:'count said',role:'status'})
      return el('form',{class:'stackform',onsubmit:async e=>{e.preventDefault();if(must&&!note.value.trim()){err.textContent=must;return}
        await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:v.stage,to:verdict==='rejected'?'rejected':'iteration',verdict,comment:note.value.trim()});await ws.save('version',{...(ws.get(v.id)||v),stage:'iteration'});close();await again()}},
        el('p',{},explain),field(must?'Kommentar (må fylles ut)':'Kommentar (valgfri)',note),err,el('button',{type:'submit',class:'gold'},name))
    },{back:true})
  }
  function yes(v,action,name,explain){
    sheet(name,close=>{
      if(!canSign())return el('p',{class:'notice'},'Nettleseren kan ikke signere. Åpne portalen i Safari eller Chrome på telefonen.')
      if(!signingKeys(ws).length)return el('div',{class:'stackform'},el('p',{},'En godkjenning signeres med ansikt, fingeravtrykk eller skjermlås, så bare du kan gi den. Lag nøkkelen din først. Det tar et halvt minutt.'),el('a',{class:'button gold',href:'#eier',onclick:close},'Lag eiernøkkel'))
      const j=journeyOf(ws,v.id,lab),missing=j.steps.filter(s=>['auto','technical','manual'].includes(s.id)&&s.state!=='done'),a=versionsOf(ws,lab)[0]
      const diff=lab.rules&&v.mechanic&&a!==v&&a?.mechanic?[...lab.rules.changes(a.mechanic,v.mechanic),...lab.rules.designChanges(a.design,v.design)]:[]
      const note=el('textarea',{rows:3,maxlength:1000}),err=el('p',{class:'count said',role:'status'}),go=el('button',{type:'submit',class:'gold'},'Signer og '+(action==='approve'?'godkjenn':action==='ready'?'gi lov':'bekreft'))
      return el('form',{class:'stackform',onsubmit:async e=>{
        e.preventDefault();go.disabled=true
        try{await signedRecord(ws,{action,lab:lab.id,version:v.id,versionName:title(v),content:await contentHash(v),comment:note.value.trim(),from:v.stage,previous:j.by?await statementId(j.by.record.statement):null,clears:j.by?j.by.record.statement.clears:j.stops||[]});close();await again()}
        catch(x){err.textContent=x.message;go.disabled=false}
      }},el('p',{},explain),diff.length>0&&el('details',{},el('summary',{},diff.length+(diff.length===1?' forskjell':' forskjeller')+' fra '+a.letter),el('ul',{class:'plainlist'},diff.map(([what,x,y])=>el('li',{},what+': '+x+' → '+y)))),
        action==='approve'&&missing.length>0&&el('p',{class:'notice'},'Ikke gjort ennå: '+missing.map(s=>s.name.toLowerCase()).join(', ')+'. Du bestemmer selv om du vil godkjenne likevel.'),field(action==='integrated'?'Nummeret på endringen i GitHub':'Kommentar (valgfri)',note),err,go)
    })
  }
  async function test(v,b){
    b.disabled=true;b.textContent='Tester …'
    try{const r=await own.selfTest(v);await ws.save('evidence',{lab:lab.id,version:v.id,kind:'auto',result:r.ok?'pass':'fail',by:'Portalen',text:r.text,engine:lab.rules?.engineId,content:await contentHash(v)});said(r.ok?'Testen besto.':'Testen fant en feil.')}catch(e){if(e.save)throw e;say.textContent='Testen stoppet: '+e.message}
    await again()
  }
  function draw(){
    fill(box,versionsOf(ws,lab).filter(own.only||(()=>true)).map(v=>{
      const j=journeyOf(ws,v.id,lab),buttons=[],now=j.steps.findLastIndex(s=>s.state==='done'),put=(name,act,cls)=>buttons.push(el('button',{type:'button',class:cls,onclick:act},name))
      if(!j.shipped){
        if(own.selfTest&&(v.mechanic||v.files)){const b=el('button',{type:'button',onclick:()=>test(v,b)},'Kjør automatisk test');buttons.push(b)}
        if(j.status==='rejected')put(own.reopen||'Ta opp igjen',async()=>{await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:'rejected',to:'iteration',verdict:'reopened',clears:j.stops,comment:''});await again()})
        else{
          if(j.status==='none'&&j.steps[4].state!=='done')put(v.mechanic||v.stage!=='idea'?'Klar for manuell testing':'Har en prototype',()=>step(v,v.mechanic||v.stage!=='idea'?'testing':'prototype'))
          if(j.status==='none'&&j.steps[4].state==='done')put('Ikke klar likevel',()=>step(v,'iteration'))
          if(j.status==='none'&&j.problem!=='waiting')put('Godkjenn',()=>yes(v,'approve','Godkjenn '+title(v),'Du godkjenner akkurat denne versjonen. Endres den, må du godkjenne på nytt. Den blir ikke lagt inn i hovedspillet av seg selv.'))
          if(j.status==='approved'&&!j.problem)put('Gi lov til å bygge inn',()=>yes(v,'ready','Gi lov til å bygge inn','Du gir lov til at denne versjonen kan bygges inn i hovedspillet. Når endringen er ferdig bygget, signerer du for akkurat den før den når spillerne.'),'gold')
          if(j.status==='ready'){put('Bekreft at den er i spillet',()=>yes(v,'integrated','Bekreft at den er i spillet','Bekreft bare når du har sett versjonen i hovedspillet.'));buttons.push(el('a',{class:'button',href:'#eier'},'Slipp endringen inn'))}
          if(j.status!=='none'||j.problem==='waiting')put('Trekk tilbake',()=>stop(v,'withdrawn','Trekk tilbake','Godkjenningen gjelder ikke lenger.'))
          else put(own.no||'Avvis',()=>stop(v,'rejected',(own.no||'Avvis')+': '+title(v),'Versjonen blir liggende, så du kan ta den opp igjen senere.','Skriv kort hvorfor, så vi lærer av det.'))
        }
      }
      const p=j.problem&&problems[j.problem],shown=j.steps.filter(s=>!own.skip?.includes(s.id)).map(said_)
      return el('article',{},el('h3',{},title(v)),j.status==='rejected'&&el('p',{},tag('blocked',own.rejected||'Avvist'),j.by?.record?.comment&&' «'+j.by.record.comment+'»'),j.status==='rejected'&&own.next?.(v,j.by?.record?.comment||''),
        el('ol',{class:'journey','aria-label':'Hvor langt versjonen har kommet'},shown.map(s=>el('li',{class:s.state,'aria-current':s.id===j.steps[now]?.id?'step':null},el('span',{},s.name),el('small',{},s.state==='fail'?'Feilet':s.state==='done'?s.who||(!j.shipped&&['approved','ready','integrated'].includes(s.id)?'Signert av deg':'Gjort'):'Ikke gjort',s.at?' · '+date(s.at):''),s.text&&el('em',{},s.text),s.id===(j.steps[now+1]||{}).id&&!j.shipped?el('em',{},'Betyr: '+s.about):null))),
        p&&el('p',{class:'notice'},tag('blocked',p[0]),' ',p[1],j.problem==='waiting'&&[' ',el('a',{href:'#eier'},'Kopier nøkkelen til Claude')]),el('div',{class:'actions'},buttons))
    }))
    const all=ws.all('approval',a=>a.lab===lab.id&&(!own.only||own.only({id:a.version}))),ownKeys=new Set(owner().keys.map(k=>k.id))
    fill(log,all.length?el('ul',{class:'tasks'},all.map(a=>el('li',{},el('strong',{},a.versionName),el('span',{},stepName(a.from)+' → '+stepName(a.to)),el('span',{},date(a.added)+(a.statement?ownKeys.has(a.proof?.key)?' · signert':' · signert, venter på nøkkelen':'')),a.comment&&el('p',{},a.comment)))):el('p',{},'Ingen vurderinger ennå.'))
  }
  draw()
  // Another tab or a sync may have changed the picture.
  const off=ws.watch(()=>{if(box.isConnected&&!box.contains(document.activeElement))again()});addEventListener('hashchange',off,{once:true})
  return [el('details',{},el('summary',{},'Hva betyr stegene?'),el('dl',{},steps.filter(s=>!own.skip?.includes(s[0])).map(([id,name,about])=>[id,...(own.words?.[id]||[name,about])]).map(([,name,about])=>el('div',{},el('dt',{},name),el('dd',{},about))))),el('p',{},'Automatiske tester og tekniske vurderinger hjelper deg å velge. Bare du kan godkjenne, med ansikt, fingeravtrykk eller skjermlås.'),say,box,block('Historikk',log)]
}
