// What we learned, so the next model starts better than the last. How a model was
// made comes from its delivery, and what the owner thought comes from the review.
import {el,fill,tag,head,block,date,field,said} from './ui.mjs'
import {studio} from './studio.mjs'
import {judge,journeyOf} from './labs/versions.mjs'
import {assetLab} from './pipeline/model.mjs'

export function made(ws){
  return ws.all('delivery',d=>d.how||d.prompt).map(d=>{const v=d.version&&ws.get(d.version),j=v&&journeyOf(ws,v.id,assetLab),said_=[j?.by?.record?.comment,...(v?ws.all('feedback',f=>f.version===v.id).map(f=>f.text):[])].filter(Boolean);return {d,v,status:j?.status||'none',said:said_}}).sort((a,b)=>b.d.added.localeCompare(a.d.added))
}
const verdict={approved:['actual','Godkjent'],ready:['actual','Godkjent'],integrated:['actual','Godkjent'],rejected:['blocked','Endringer ønsket'],none:['review','Ikke vurdert']}
export function lessonsPage(){
  const box=el('div',{class:'labbody'},el('p',{},'Åpner …'))
  studio().then(async ws=>{
    await judge(ws,assetLab);const list=el('div',{class:'cards'}),q=el('input',{type:'search',placeholder:'For eksempel øyne, Tripo eller egg'}),title=el('input',{maxlength:120}),text=el('textarea',{rows:3,maxlength:3000})
    const fits=t=>q.value.trim().toLowerCase().split(/\s+/).every(w=>t.toLowerCase().includes(w))
    function draw(){
      const own=ws.all('lesson').filter(l=>fits([l.title,l.text,l.by].join(' '))),models=made(ws).filter(m=>fits([m.d.title,m.d.how,m.d.prompt,...m.said].join(' ')))
      fill(list,own.map(l=>el('article',{},el('h3',{},l.title),el('p',{},l.text),el('p',{class:'fine'},[l.by,date(l.added)].filter(Boolean).join(' · ')))),
        models.map(({d,v,status,said:s})=>el('article',{},el('h3',{},d.asset?el('a',{href:'#modell/'+d.asset},d.title):d.title),el('p',{},tag(...verdict[status])),d.how&&el('p',{},d.how),s.map(t=>el('p',{},'Du skrev: «'+t+'»')),d.prompt&&el('details',{},el('summary',{},'Prompten som ble brukt'),el('p',{lang:'en'},d.prompt)),el('p',{class:'fine'},date(d.added)))),
        !own.length&&!models.length&&el('p',{class:'notice'},q.value?'Ingen erfaringer passer.':'Ingen erfaringer ennå.'))
    }
    q.addEventListener('input',draw);draw();const off=ws.watch(()=>judge(ws,assetLab).then(()=>{if(list.isConnected)draw()}));addEventListener('hashchange',off,{once:true})
    fill(box,field('Søk',q),list,block('Legg til en erfaring',el('form',{class:'stackform',onsubmit:async e=>{e.preventDefault();if(!title.value.trim()||!text.value.trim())return;await ws.save('lesson',{title:title.value.trim(),text:text.value.trim(),by:'Eieren'});title.value=text.value='';said('Erfaringen er lagret.')}},field('Kort tittel',title),field('Hva lærte vi?',text),el('button',{type:'submit'},'Lagre'))))
  }).catch(e=>{console.warn(e);fill(box,el('p',{class:'notice'},'Siden kunne ikke åpnes. Last den på nytt.'))})
  return [head('Erfaringer','Det vi har lært, så neste modell blir bedre. Claude og ChatGPT leser det samme.'),box]
}
