// Clear steps from idea to finished. Tests and reviews show up with a name on
// them. The owner moves the last three with one tap, and every tap is in the log.
import {el,fill,tag,block,date,field,sheet,said} from '../ui.mjs'
import {versionsOf,judge,journeyOf} from './versions.mjs'
import {stageName} from '../brief.mjs'
import {contentHash,steps} from '../approval.mjs'
import {modelNote,queueStatus} from '../replies.mjs'
import {drafts} from '../drafts.mjs'
import {answerShared,auto} from '../studio.mjs'

const title=v=>(v.letter?v.letter+' · ':'')+v.name
const problems={changed:['Endret etterpå','Versjonen er endret etter at du godkjente den. Se på den igjen.'],
  engine:['Kampreglene er endret','Reglene som laboratoriet spiller, er endret siden versjonen ble lagret. Lag en ny variant og godkjenn den.']}
const done={deferred:'Vurderingen er utsatt.',approved:'Godkjent.',ready:'Merket som klar for spillet.',integrated:'Merket som i spillet.'}

// "own" may name the steps for one laboratory. It changes words, never rules:
// {only, no, rejected, reopen, undoes, skip:[step ids], words:{step:[name,about]}, next}
// "undoes" is for a reopen button that says «Angre»: the version waits for the owner again.
export function approvalPanel(ws,lab,own={}){
  const model=lab.id==='assets'&&!own.views,concept=model&&!!own.concept
  const unavailable=concept?'Åpne det gjeldende samlearket på nytt.':'Åpne riktig modell i 3D før du svarer.'
  const changed=concept?'Samlearket er endret. Åpne det på nytt før du svarer.':'Modellen er endret. Åpne den på nytt før du svarer.'
  const stepName=id=>id==='rejected'&&own.rejected||own.words?.[id]?.[0]||stageName(id),said_=s=>own.words?.[s.id]?{...s,name:own.words[s.id][0],about:own.words[s.id][1]}:s
  const box=el('div',{class:'cards'}),log=el('div'),say=el('p',{class:'count said',role:'status'})
  // An answer is saved on the phone first. This line says when it has left it.
  const sharing=new Map()
  const request=a=>model&&a?.verdict==='rejected'&&ws.all('thought',r=>r.approval===a.id&&r.version===a.version)[0]
  const shared=(v,rejection)=>{
    const last=rejection||ws.all('approval',a=>a.lab===lab.id&&a.version===v.id)[0]
    if(!last)return null
    const line=el('p',{class:'fine',role:'status'}),update=()=>{
      const r=request(last)
      fill(line,answerShared(ws,last.id),r&&[el('br'),r.state==='queued'?queueStatus(ws,r):r.state==='note'?'Tatt ut av AI-køen.':'AI har svart.',
        ' ',el('a',{href:'#ideer?tanke='+r.id},'Vis notat ›')])
    }
    sharing.set(last.id,update);update();return line
  }
  const follow=()=>{for(const update of sharing.values())update()}
  const again=async()=>{await judge(ws,lab);draw()}
  async function step(v,to){await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:v.stage,to,verdict:'moved',comment:''});await ws.save('version',{...(ws.get(v.id)||v),stage:to});await again()}
  function stop(v,verdict,name,explain,must){
    const context=own.context?.(),change=model&&!concept&&verdict==='rejected',key='change/'+v.id
    sheet(name,close=>{
      const note=el('textarea',{rows:3,maxlength:1000}),err=el('p',{class:'count said',role:'status'})
      if(change){
        note.value=drafts.get(key)?.text||''
        note.oninput=()=>note.value?drafts.set(key,{text:note.value}):drafts.delete(key)
      }
      let answer
      const save=async send=>{
        const comment=note.value.trim()
        if(must&&!comment){err.textContent=must;return}
        if(own.guard&&!own.guard()){err.textContent=unavailable;return}
        if(send&&ws.driver==='memory'){err.textContent='Lagring er blokkert. Kopier teksten før du lukker.';return}
        const lock=on=>form.querySelectorAll('button,textarea').forEach(b=>b.disabled=on)
        lock(true)
        try{
          if((change||concept)&&(!ws.get(v.id)||await contentHash(v)!==await contentHash(ws.get(v.id))||!form.isConnected||own.guard&&!own.guard())){
            err.textContent=changed;return
          }
          const back=verdict==='withdrawn'?'testing':'iteration'
          answer??=await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:v.stage,to:verdict==='rejected'?'rejected':back,verdict,...(model&&verdict==='withdrawn'?{clears:journeyOf(ws,v.id,lab).stops}:{}),comment,...(context?{context}:{})})
          if(!concept)await ws.save('version',{...(ws.get(v.id)||v),stage:back})
          if(send)await ws.save('thought',{...modelNote(v,answer.comment),approval:answer.id,...(context?{pose:context}:{})})
          if(change)drafts.delete(key)
          close();await again()
        }catch(e){err.textContent=(answer?'Svaret er lagret. ':'')+e.message}
        finally{lock(false);if(answer)note.readOnly=true}
      }
      const form=el('form',{class:'stackform',onsubmit:e=>{e.preventDefault();save(false)}},
        el('p',{},explain),context&&el('p',{class:'fine'},context),field(must?'Kommentar (må fylles ut)':'Kommentar (valgfri)',note),err,
        change&&el('p',{class:'fine'},'Send til AI legger ønsket i den private køen for neste AI-økt.'),
        el('button',{type:'submit',class:'gold'},change?'Bare lagre ønsket':name),
        change&&el('button',{type:'button',onclick:()=>save(true)},'Send til AI'))
      return form
    },{back:true})
  }
  function permit(v,previous){
    sheet(concept?'Tillat fire vinkler':'Kan brukes til nye ting',close=>{
      const confirm=el('button',{type:'button',class:'gold',onclick:async()=>{
        if(await yes(v,'approved',confirm,previous))close()
      }},concept?'Ja, tegn fire vinkler':'Tillat gjenbruk')
      return [el('p',{},title(v)),el('p',{},concept?'Bare dette arket kan brukes til å tegne front, bakside og begge sider for de tre aldrene. Det gir ingen tillatelse til 3D-bestilling, kjøp eller bruk i spillet.':'Denne versjonen kan brukes som grunnlag for nye modeller, deler og teksturer. Kjøp, publisering og bruk i spillet må avtales separat.'),confirm]
    },{back:true})
  }
  async function yes(v,to,b,previous){
    if(own.guard&&!own.guard()){said(unavailable);return}
    // The confirmation covers only what was visible when the sheet opened.
    b.disabled=true;const j=previous||journeyOf(ws,v.id,lab)
    const clears=[...j.stops||[],...previous?.limited||[]]
    try{
      const content=await contentHash(v)
      if(model&&(!ws.get(v.id)||content!==await contentHash(ws.get(v.id)))||own.guard&&!own.guard()||!b.isConnected){
        b.disabled=false;said(changed);return
      }
      await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:v.stage,to,verdict:to,content,comment:'',clears,...(model&&to==='approved'?{scope:previous?'reuse':'same',source:'studio'}:{})})
    }catch(e){b.disabled=false;throw e}
    await again();said(previous?'Valget er lagret.':done[to]);return true
  }
  async function test(v,b){
    b.disabled=true;b.textContent='Tester …'
    try{const r=await own.selfTest(v);await ws.save('evidence',{lab:lab.id,version:v.id,kind:'auto',result:r.ok?'pass':'fail',by:'Portalen',text:r.text,engine:lab.rules?.engineId,content:await contentHash(v)});said(r.ok?'Testen besto.':'Testen fant en feil.')}catch(e){if(e.save)throw e;say.textContent='Testen stoppet: '+e.message}
    await again()
  }
  function draw(){
    sharing.clear()
    fill(box,versionsOf(ws,lab).filter(v=>v.kind==='concept-sheet'?concept&&own.guard?.():!concept&&(v.kind!=='turnaround'||(own.views&&own.guard?.()))).filter(own.only||(()=>true)).map(v=>{
      const j=journeyOf(ws,v.id,lab),buttons=[],now=j.steps.findLastIndex(s=>s.state==='done'),put=(name,act,cls)=>buttons.push(el('button',{type:'button',class:cls,onclick:act},name))
      if(!j.shipped){
        if(own.selfTest&&(v.mechanic||v.files)){const b=el('button',{type:'button',onclick:()=>test(v,b)},'Kjør automatisk test');buttons.push(b)}
        if(model&&j.status==='deferred')put('Vurder nå',()=>stop(v,'withdrawn','Vurder nå','Versjonen legges tilbake i ventelisten.'))
        else if(j.status==='rejected')put(own.reopen||'Ta opp igjen',async()=>{
          const to=own.undoes?'testing':'iteration',r=request(j.by?.record)
          if(own.guard&&!own.guard()){said(unavailable);return}
          if(r?.state==='queued')await ws.save('thought',{...r,state:'note'})
          await ws.save('approval',{lab:lab.id,version:v.id,versionName:title(v),from:'rejected',to,verdict:'reopened',clears:j.stops,comment:''});if(own.undoes)await ws.save('version',{...(ws.get(v.id)||v),stage:to});await again()})
        else{
          const say=(name,to,cls)=>{const b=el('button',{type:'button',class:cls,onclick:()=>yes(v,to,b)},name);buttons.push(b)}
          if(model&&j.status==='none'){
            say(concept?'Godkjenn arket':'Ja, jobb videre','approved','gold')
            put('Endre noe',()=>stop(v,'rejected','Endre noe · '+title(v),'Skriv hva som bør endres i denne versjonen.','Skriv kort hva du vil endre.'))
            say('Vent','deferred')
          }
          if(!own.reviewOnly&&j.status==='none'&&j.steps[4].state!=='done')put(v.mechanic||v.stage!=='idea'?'Klar for manuell testing':'Har en prototype',()=>step(v,v.mechanic||v.stage!=='idea'?'testing':'prototype'))
          if(!own.reviewOnly&&j.status==='none'&&j.steps[4].state==='done')put('Ikke klar likevel',()=>step(v,'iteration'))
          if(!model&&j.status==='none')say('Godkjenn','approved','gold')
          if(!model&&!own.reviewOnly&&j.status==='approved'&&!j.problem)say('Klar for spillet','ready')
          if(!model&&!own.reviewOnly&&j.status==='ready')say('Er i spillet','integrated')
          if(model&&j.scope==='same'&&j.limited.length)put(concept?'Tillat fire vinkler':'Kan brukes til nye ting',()=>permit(v,j))
          if(j.status!=='none')put('Angre',()=>stop(v,'withdrawn','Angre',j.scope==='reuse'?'Både svaret og tillatelsen til gjenbruk trekkes tilbake.':'Svaret trekkes tilbake, og versjonen venter på deg igjen.'))
          else if(!model)put(own.no||'Avvis',()=>stop(v,'rejected',(own.no||'Avvis')+': '+title(v),'Versjonen blir liggende, så du kan ta den opp igjen senere.','Skriv kort hvorfor, så vi lærer av det.'))
        }
      }
      const p=j.problem&&problems[j.problem],shown=j.steps.filter(s=>!own.skip?.includes(s.id)).map(said_)
      const more=model?buttons.splice(3):[]
      const actions=el('div',{class:model?'model-response':''},
        model&&j.status==='none'&&el('p',{class:'fine'},concept?'Godkjenn selve arket først. Du kan så tillate fire tegnevinkler. Du kan alltid åpne arket igjen fra modellkortet.':'Ja gjelder bare videre arbeid på denne modellen. Velger du Vent, finner du den igjen under Vurder → Utsatt.'),
        model&&j.scope&&el('p',{},concept?(j.scope==='reuse'?'Du har tillatt fire tegnevinkler. Ingen 3D-bestilling.':'Arket er godkjent. Fire vinkler venter på ditt valg.'):j.scope==='reuse'?'Du har tillatt gjenbruk av denne versjonen.':'Ja gjelder bare arbeid på denne modellen.'),
        model&&j.status==='deferred'&&el('p',{},tag('planned','Utsatt'),' Arbeidet venter til du svarer.'),
        el('div',{class:'actions'},buttons))
      if(own.reviewOnly&&own.automatic&&j.status==='none'&&!j.stops?.length&&!j.problem)
        return el('article',{},el('h3',{},title(v)),own.automatic(actions))
      return el('article',{},el('h3',{},title(v)),model&&actions,j.status==='rejected'&&el('p',{},tag('blocked',own.rejected||'Avvist'),j.by?.record?.comment&&' «'+j.by.record.comment+'»'),j.status==='rejected'&&shared(v,j.by?.record),j.status==='rejected'&&request(j.by?.record)?.state!=='queued'&&own.next?.(v,j.by?.record?.comment||''),
        own.reviewOnly?(['approved','ready','integrated'].includes(j.status)&&el('p',{},tag('actual','Godkjent'))):el('ol',{class:'journey','aria-label':'Hvor langt versjonen har kommet'},shown.map(s=>el('li',{class:s.state,'aria-current':s.id===j.steps[now]?.id?'step':null},el('span',{},s.name),el('small',{},s.state==='fail'?'Feilet':s.state==='done'?s.who||(!j.shipped&&['approved','ready','integrated'].includes(s.id)?'Valgt av deg':'Gjort'):'Ikke gjort',s.at?' · '+date(s.at):''),s.text&&el('em',{},s.text),s.id===(j.steps[now+1]||{}).id&&!j.shipped?el('em',{},'Betyr: '+s.about):null))),
        p&&el('p',{class:'notice'},tag('blocked',p[0]),' ',p[1]),j.status!=='rejected'&&shared(v),!model&&actions,more)
    }))
    const all=ws.all('approval',a=>a.lab===lab.id&&(!own.only||own.only({id:a.version})))
    fill(log,all.length?el('ul',{class:'tasks'},all.map(a=>el('li',{},el('strong',{},a.versionName),el('span',{},stepName(a.from)+' → '+(model&&a.to==='approved'?(a.scope==='reuse'&&a.source==='studio'?(concept?'Fire vinkler tillatt':'Gjenbruk tillatt'):(concept?'Samme ark':'Samme modell')):stepName(a.to))),el('span',{},date(a.added)),a.context&&el('p',{class:'fine'},a.context),a.comment&&el('p',{},a.comment)))):el('p',{},'Ingen vurderinger ennå.'))
  }
  draw()
  // Another tab or a sync may have changed the picture.
  const off=ws.watch(()=>{follow();if(box.isConnected&&!box.contains(document.activeElement))again()});auto.watch.add(follow);addEventListener('hashchange',()=>{off();auto.watch.delete(follow)},{once:true})
  if(own.reviewOnly)return [say,box,el('details',{},el('summary',{},'Tidligere valg'),log)]
  return [el('details',{},el('summary',{},'Hva betyr stegene?'),el('dl',{},steps.filter(s=>!own.skip?.includes(s[0])).map(([id,name,about])=>[id,...(own.words?.[id]||[name,about])]).map(([,name,about])=>el('div',{},el('dt',{},name),el('dd',{},about))))),el('p',{},'Automatiske tester og tekniske vurderinger hjelper deg å velge. Du bestemmer, med ett trykk. Alt du velger, står i ',el('a',{href:'#logg'},'loggen'),'.'),say,box,block('Historikk',log)]
}
