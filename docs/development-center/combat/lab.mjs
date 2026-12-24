import {el,fill,block,choices,multi,field,sheet,dial,dragon,face,number,strip} from '../ui.mjs'
import {glyph} from '../icons.mjs'
import {dragons,elements,patterns,minds,ruleFields,moveFields,moveNames,adjustable,designFields,shippedConfig,shippedDesign,readConfig,readDesign,changes,designChanges} from './config.mjs'
import {createEngine,measure,margin} from './engine.mjs'
import {openFight,preview} from './fight.view.mjs'
import {versionsOf} from '../labs/versions.mjs'
import {versionCard,saveVersion,feedbackForm,title} from '../labs/lab.mjs'

// The working copy survives a closed tab. It holds test settings only.
const place='dragon-isles-lab-combat'
let work=null
function draft(){
  if(work)return work
  let raw={}
  try{raw=JSON.parse(localStorage.getItem(place))||{}}catch{}
  return work={name:typeof raw.name==='string'?raw.name:'Egen kamp',from:raw.from||null,config:readConfig(raw.config),design:readDesign(raw.design)}
}
function keep(){try{localStorage.setItem(place,JSON.stringify(work))}catch{}}
const load=(v,part='both')=>{const d=draft();if(part!=='design'&&v.mechanic)d.config=readConfig(v.mechanic);if(part!=='mechanic'&&v.design)d.design=readDesign(v.design);d.from=v.id;d.name=title(v);keep()}
const setup=(v)=>({id:v.id,name:title(v),short:v.letter,config:readConfig(v.mechanic),design:readDesign(v.design)})
const own=()=>{const d=draft();return {id:null,name:'Egen kamp',short:'egen',config:d.config,design:d.design}}
const nameOf=id=>dragon(id)?.name||id

function after(ws,lab){
  return (r,item)=>{
    const win=r.winner===0,fact=(win?'Vant':r.winner===2?'Uavgjort':'Tapte')+' etter '+r.turns+(r.turns===1?' runde':' runder')
    const send=el('button',{type:'button',class:'gold',onclick:()=>{
      const d=sheet('Hvordan var kampen?',done=>feedbackForm(ws,lab,{version:item.id,context:item.name+'. '+fact,done:()=>{done();send.disabled=true;send.textContent='Takk, lagret'}}));d.classList.add('over')
    }},'Gi tilbakemelding')
    return el('div',{class:'actions'},el('span',{},fact),send)
  }
}
const fight=(ws,lab,list,start=0)=>openFight(list,{start,onResult:after(ws,lab)})

export function play({ws,lab,extra}){
  const versions=versionsOf(ws,lab).filter(v=>v.mechanic&&v.stage!=='rejected')
  const a=versions[0]
  if(extra==='quick'){
    history.replaceState(null,'','#lab/combat/play')
    requestAnimationFrame(()=>fight(ws,lab,versions.map(setup)))
  }
  const c=draft()
  const teams=x=>el('span',{class:'faces'},x.team.filter(Boolean).map(s=>face(dragon(s.id))),el('i',{},'mot'),x.foes.filter(Boolean).map(s=>face(dragon(s.id))))
  return [
    el('button',{type:'button',class:'quick',onclick:()=>fight(ws,lab,versions.map(setup))},glyph('combat'),el('span',{},el('strong',{},'Quick Fight'),el('small',{},title(a)))),
    block('Velg en versjon',el('div',{class:'cards'},versions.map((v,i)=>versionCard(ws,lab,v,[el('button',{type:'button',onclick:()=>fight(ws,lab,versions.map(setup),i)},'Spill '+v.letter),el('button',{type:'button',onclick:()=>{load(v);location.hash='lab/combat/configuration'}},'Tilpass')])))),
    block('Din egen kamp',el('article',{class:'plaincard'},teams(c.config),el('div',{class:'actions'},el('button',{type:'button',onclick:()=>fight(ws,lab,[own()])},'Spill egen kamp'),el('a',{class:'button',href:'#lab/combat/configuration'},'Endre oppsettet'))))
  ]
}

const undo=(say,back)=>fill(say,'Nullstilt. ',el('button',{type:'button',onclick:()=>{back();say.textContent='Endringene er tilbake.'}},'Angre'))
export function configuration({ws,lab}){
  const d=draft(),box=el('div',{class:'stackform'}),status=el('p',{class:'fine'}),presets=el('div',{class:'cards'}),say=el('p',{class:'count said',role:'status'})
  const c=()=>d.config
  function changed(patch){d.config=readConfig({...c(),...patch});d.from=null;keep();tell()}
  function tell(){const n=changes(shippedConfig(),c()).length;status.textContent=n?n+(n===1?' innstilling er annerledes':' innstillinger er annerledes')+' enn i spillet.':'Dette er oppsettet fra spillet.'}
  function pick(side,i){
    const list=c()[side],free=list.filter(Boolean).length>1&&list[i]
    sheet(side==='team'?'Velg drage':'Velg motstander',close=>[el('div',{class:'pickgrid'},dragons.map(id=>{
      const at=list.findIndex(s=>s?.id===id),info=dragon(id)
      return el('button',{type:'button','aria-pressed':at===i,onclick:()=>{const next=[...list];if(at>=0&&at!==i)next[at]=next[i];next[i]=at>=0?list[at]:{id,level:list[i]?.level||1,hp:100,attack:100};changed({[side]:next});close();draw()}},face(info),el('span',{},info.name),el('small',{},info.elements.join(', ')))
    })),free&&el('button',{type:'button',onclick:()=>{const next=[...list];next[i]=null;changed({[side]:next});close();draw()}},'La plassen stå tom')])
  }
  const team=(side,label)=>el('fieldset',{class:'team'},el('legend',{},label),el('div',{class:'slots'},c()[side].map((s,i)=>el('button',{type:'button',class:'slotbutton',onclick:()=>pick(side,i),'aria-label':(s?nameOf(s.id):'Tom plass')+', bytt'},s?face(dragon(s.id)):el('span',{class:'blank'},'+'),el('span',{},s?nameOf(s.id):'Tom')))),
    el('details',{},el('summary',{},'Nivå, liv og angrep'),c()[side].map((s,i)=>s&&el('div',{class:'stackform inset'},el('strong',{},nameOf(s.id)),
      ...[['level','Nivå',[1,20,1],1,''],['hp','Liv',[10,400,5],100,' %'],['attack','Angrep',[10,400,5],100,' %']].map(([k,t,r,base,u])=>dial(t,s[k],r,base,n=>{const next=c()[side].map((x,j)=>j===i?{...x,[k]:n}:x);changed({[side]:next})},'',u))))))
  function abilities(){
    let id=c().team.find(Boolean).id
    const inner=el('div',{class:'stackform'})
    const show=()=>{
      const E=createEngine({...c(),species:Object.fromEntries(Object.entries(c().species).filter(([k])=>k!==id))}),base=E.profile(id),mine=c().species[id]||{}
      const set=patch=>{const next={...c().species[id],...patch};for(const k in next)if(next[k]===undefined)delete next[k];changed({species:{...c().species,[id]:next}})}
      const setMove=(m,k,n,b)=>{const old=c().species[id]||{},mv={...old.moves?.[m]};if(n===b)delete mv[k];else mv[k]=n;const moves={...old.moves,[m]:mv};if(!Object.keys(mv).length)delete moves[m];set({moves:Object.keys(moves).length?moves:undefined})}
      fill(inner,el('p',{class:'fine'},'Endringene gjelder dragen på begge lag.'),strip('Drage',dragons.map(x=>({id:x,text:nameOf(x),art:face(dragon(x))})),id,x=>{id=x;show()}),
        dial('Liv',mine.hp??base.hp,[1,400,1],base.hp,n=>set({hp:n===base.hp?undefined:n})),dial('Angrep',mine.attack??base.attack,[1,100,1],base.attack,n=>set({attack:n===base.attack?undefined:n})),
        multi('Elementer, høyst to',elements.map(e=>[e,e]),mine.elements||E.book[id].elements,x=>{const e=x.slice(-2);set({elements:e.length&&e.join()!==E.book[id].elements.join()?e:undefined});if(x.length!==e.length||!e.length)show()}),
        Object.entries(moveNames).map(([m,label])=>{const b=base.moves[m],o=mine.moves?.[m]||{};return el('details',{},el('summary',{},label+' · '+b.name),el('p',{lang:'en',class:'fine'},b.desc),
          moveFields.filter(([k])=>adjustable(m,b.ally).includes(k)).map(([k,t,lo,hi,st])=>dial(t,o[k]??b[k]??0,[lo,hi,st],b[k]??0,n=>setMove(m,k,n,b[k]??0))),
          adjustable(m,b.ally).includes('element')&&choices('Element',elements.map(e=>[e,e]),o.element||b.element,e=>setMove(m,'element',e,b.element),'wrap'))}),
        el('button',{type:'button',onclick:()=>{const s={...c().species};delete s[id];changed({species:s});show()}},'Tilbakestill '+nameOf(id)))
    }
    show();return inner
  }
  async function drawPresets(){
    const list=ws.all('config',x=>x.lab===lab.id)
    fill(presets,list.length?list.map(p=>el('article',{},el('h3',{},p.name),el('div',{class:'actions'},el('button',{type:'button',onclick:()=>{d.config=readConfig(p.mechanic);d.design=readDesign(p.design);d.name=p.name;keep();draw();scrollTo({top:0})}},'Bruk'),el('button',{type:'button',onclick:async()=>{await ws.remove(p.id);drawPresets()}},'Slett')))):el('p',{},'Ingen lagrede oppsett ennå.'))
  }
  function draw(){
    tell()
    fill(box,team('team','Ditt lag'),team('foes','Motstandere'),
      el('fieldset',{class:'team'},el('legend',{},'Motstanderens oppførsel'),choices('Tenkemåte',minds,c().mind,x=>{changed({mind:x});draw()}),
        c().mind==='game'?choices('Mønster fra arenaene',patterns,c().pattern,x=>changed({pattern:Number(x)})):el('p',{class:'fine'},c().mind==='calm'?'Bruker bare Strike og bytter mål hver tur.':'Regner ut alle trekk og velger det beste akkurat nå. Den tenker ikke på svaret ditt.'),
        dial('Motstandernes liv',c().foeHp,[20,400,5],100,n=>changed({foeHp:n}),'',' %'),dial('Motstandernes angrep',c().foeAttack,[20,400,5],100,n=>changed({foeAttack:n}),'',' %')),
      el('details',{},el('summary',{},'Kampregler'),el('div',{class:'stackform'},ruleFields.map(([k,t,lo,hi,st,base,hint])=>dial(t,c().rules[k],[lo,hi,st],base,n=>changed({rules:{...c().rules,[k]:n}}),hint)))),
      (()=>{const x=el('details',{},el('summary',{},'Drager og evner'));x.addEventListener('toggle',()=>{if(x.open&&x.children.length===1)x.append(abilities())});return x})())
  }
  draw();drawPresets()
  const name=el('input',{maxlength:60,placeholder:'Navn på oppsettet'})
  return [status,box,
    el('div',{class:'dock'},el('button',{type:'button',class:'gold',onclick:()=>fight(ws,lab,[own()])},'Prøv i kamp'),el('button',{type:'button',onclick:()=>{const old={config:d.config,from:d.from};d.config=shippedConfig();d.from=null;keep();draw();undo(say,()=>{Object.assign(d,old);keep();draw()})}},'Nullstill'),
      el('button',{type:'button',onclick:()=>saveVersion(ws,lab,{mechanic:c(),design:d.design,scope:'both',stage:'prototype'},v=>{say.textContent=title(v)+' er lagret under Versions.'})},'Lagre versjon')),say,
    block('Mine oppsett',el('p',{class:'fine'},'Et oppsett er bare for deg. En versjon kan sammenlignes og godkjennes.'),el('form',{class:'addword',onsubmit:async e=>{e.preventDefault();if(!name.value.trim()){name.focus();return}await ws.save('config',{lab:lab.id,name:name.value.trim(),mechanic:c(),design:d.design});name.value='';drawPresets()}},name,el('button',{type:'submit'},'Lagre oppsett')),presets)]
}

export function design({ws,lab}){
  const d=draft(),host=el('div',{class:'screen phonescreen'}),say=el('p',{class:'count said',role:'status'}),status=el('p',{class:'fine'}),box=el('div',{class:'stackform'})
  let stop=null,timer
  const show=()=>{clearTimeout(timer);timer=setTimeout(()=>{if(!host.isConnected)return;stop?.();stop=preview(host,own())},120)}
  addEventListener('hashchange',()=>setTimeout(()=>{if(!host.isConnected){stop?.();stop=null}}),{once:true})
  const tell=()=>{const x=designChanges(shippedDesign(),d.design);status.textContent=x.length?'Endret fra spillet: '+x.map(c=>c[0].toLowerCase()).join(', ')+'.':'Slik ser kampen ut i spillet.'}
  function draw(){
    tell()
    fill(box,Object.entries(designFields).map(([k,[label,options]])=>choices(label,options,d.design[k],x=>{d.design=readDesign({...d.design,[k]:x});keep();tell();show()},options.length>3?'wrap':'')))
  }
  draw();requestAnimationFrame(show)
  const versions=versionsOf(ws,lab).filter(v=>v.design)
  return [el('div',{class:'studio labstudio'},host,el('div',{class:'panel'},el('p',{},'Utseendet endrer ikke reglene.'),status,
    choices('Start fra',versions.map(v=>[v.id,v.letter]),'',id=>{load(versions.find(v=>v.id===id),'design');draw();show()},'wrap'),box,
    el('div',{class:'dock'},el('button',{type:'button',class:'gold',onclick:()=>{stop?.();stop=null;openFight([own()],{onResult:after(ws,lab),onClose:show})}},'Prøv i kamp'),el('button',{type:'button',onclick:()=>{const old=d.design;d.design=shippedDesign();keep();draw();show();undo(say,()=>{d.design=old;keep();draw();show()})}},'Nullstill'),
      el('button',{type:'button',onclick:()=>saveVersion(ws,lab,{mechanic:d.config,design:d.design,scope:'design',stage:'prototype'},v=>{say.textContent=title(v)+' er lagret under Versions.'})},'Lagre versjon')),say,
    el('p',{class:'fine'},'Farger og knapper for hele portalen ligger i ',el('a',{href:'#system'},'designsystemet'),'.')))]
}

const percent=n=>number(Math.round(n*100))+' %'
export function versions({ws,lab}){
  const cards=el('div',{class:'cards'}),result=el('div',{class:'stackform'})
  let list=[],x,y
  const redraw=()=>{
    list=versionsOf(ws,lab);x=list.find(v=>v.id===x?.id)||list[0];y=list.find(v=>v.id===y?.id)||list[1]
    fill(cards,list.map((v,i)=>versionCard(ws,lab,v,[v.mechanic&&el('button',{type:'button',onclick:()=>fight(ws,lab,[setup(v)])},'Spill'),v.mechanic&&el('button',{type:'button',onclick:()=>{load(v);location.hash='lab/combat/configuration'}},'Tilpass'),el('a',{class:'button',href:'#lab/combat/approval'},'Vurder')])))
    drawCompare()
  }
  function drawCompare(){
    const usable=list.filter(v=>v.mechanic),options=usable.map(v=>[v.id,v.letter||v.name]),rules=changes(x.mechanic,y.mechanic),look=designChanges(x.design,y.design)
    const table=rows=>el('div',{class:'diff'},el('div',{class:'diffrow top'},el('span',{},''),el('b',{},x.letter),el('b',{},y.letter)),rows.map(([what,a,b])=>el('div',{class:'diffrow'},el('span',{},what),el('span',{},a),el('span',{},b))))
    const out=el('div'),bar=el('progress',{max:1,value:0,hidden:true,'aria-label':'Måler'})
    const go=el('button',{type:'button',onclick:async()=>{
      go.disabled=true;bar.hidden=false
      const p=x,q=y,runs=100,range=n=>percent(n/runs)+' ± '+number(Math.round(margin(n/runs,runs)*100)),stop=()=>!out.isConnected
      const a=await measure(p.mechanic,runs,n=>{bar.value=n/2},stop),b=a&&await measure(q.mechanic,runs,n=>{bar.value=.5+n/2},stop)
      go.disabled=false;bar.hidden=true
      if(!a||!b)return
      const top=r=>Object.entries(r.dealt).sort((m,n)=>n[1]-m[1]).slice(0,1).map(([id,n])=>nameOf(id)+' '+percent(n))[0]||'Ingen'
      fill(out,table([['Seire med dette laget',range(a.wins),range(b.wins)],['Seire med tilfeldige lag',range(a.anyWins),range(b.anyWins)],['Jevne kamper',percent(a.close),percent(b.close)],['Uavgjort',percent(a.draws/runs),percent(b.draws/runs)],['Runder i snitt',number(Math.round(a.turns*10)/10),number(Math.round(b.turns*10)/10)],['Korteste og lengste',a.short+' til '+a.long,b.short+' til '+b.long],['Liv igjen',percent(a.left),percent(b.left)],['Mest direkte skade',top(a),top(b)]]),el('p',{class:'fine'},'200 automatiske kamper per versjon. Kampen er jevn når lagene ender med omtrent like mye liv. En simulert spiller velger som regel det beste trekket. Tallene viser forskjeller, ikke hvor gøy kampen er.'))
    }},'Mål begge versjonene')
    fill(result,choices('Første',options,x.id,id=>{x=list.find(v=>v.id===id);drawCompare()},'wrap'),choices('Andre',options,y.id,id=>{y=list.find(v=>v.id===id);drawCompare()},'wrap'),
      el('div',{class:'actions'},el('button',{type:'button',class:'gold',disabled:x===y,onclick:()=>fight(ws,lab,[setup(x),setup(y)])},'Spill '+x.letter+' og bytt til '+y.letter)),
      el('h3',{},'Mekanikk'),rules.length?table(rules):el('p',{},'Reglene er like.'),el('h3',{},'Utseende'),look.length?table(look):el('p',{},'Utseendet er likt.'),
      el('h3',{},'Måling'),el('div',{class:'actions'},go),bar,out,
      rules.length>0&&look.length>0&&el('details',{},el('summary',{},'Kombiner de to'),el('div',{class:'actions'},el('button',{type:'button',onclick:()=>mix(x,y)},'Regler fra '+x.letter+', utseende fra '+y.letter),el('button',{type:'button',onclick:()=>mix(y,x)},'Regler fra '+y.letter+', utseende fra '+x.letter))))
  }
  const mix=(m,v)=>saveVersion(ws,lab,{name:'Regler fra '+m.letter+', utseende fra '+v.letter,mechanic:readConfig(m.mechanic),design:readDesign(v.design),scope:'both',stage:'prototype'},redraw)
  redraw()
  return [el('p',{},'En lagret versjon endres aldri. Lag en ny når du vil prøve noe annet.'),cards,block('Sammenlign to versjoner',result)]
}
// A quick machine check of one version. It says whether the fight works, not
// whether it is good.
export async function selfTest(v){
  const r=await measure(v.mechanic,60),limit=readConfig(v.mechanic).rules.maxTurns,ok=r.long<=limit&&r.wins+r.losses+r.draws===60&&r.wins+r.losses>0
  return {ok,text:'120 automatiske kamper. '+(ok?'Alle ble ferdige.':'Noen ble ikke ferdige slik de skal.')+' Vant '+percent(r.wins/60)+' med eget lag, '+percent(r.anyWins/60)+' med tilfeldige lag.'}
}
