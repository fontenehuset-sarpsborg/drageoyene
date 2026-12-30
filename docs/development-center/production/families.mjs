// The family list opens model galleries. The original sketch routes keep
// existing age links, drafts and comments attached to their original targets.
import {el} from '../ui.mjs'
import {plans} from './family-plans.mjs'
export const galleryLink=id=>plans.some(p=>p.id===id)?'#pipeline/'+id+'?plan=all':null
const ageNames={baby:'Baby',young:'Ung',adult:'Voksen'}
const name=p=>p.id[0].toUpperCase()+p.id.slice(1)
const path=(p,age)=>'#familier/'+p.id+(age?'?alder='+age:'')
const built=p=>p.lifecycle==='built'
const number=p=>String(p.order).padStart(2,'0')
const link=(href,label)=>el('a',{href,class:'back'},label)
let equalHeight=false
const art=(p,age,small=false)=>{
  const index=p.stages.indexOf(age),cuts=[0,...p.cuts,100]
  const start=index<0?0:cuts[index],width=index<0?100:cuts[index+1]-start
  // Keep the full sheet at its original scale. Isolated views leave the
  // same amount of headroom relative to the height of each figure.
  const [top,bottom]=index<0?[0,100]:p.crops[index]
  const ratio=p.ratio*width/(bottom-top)
  const alt=name(p)+' · '+(age?ageNames[age]+' · '+p.views[age]:p.stages.map(key=>ageNames[key]).join(', '))+' · '+p.tag
  const img=el('img',{src:'production/families/'+p.id+'.webp?v=2',alt,loading:small?'lazy':'eager',decoding:'async',
    style:'width:'+(10000/width)+'%;margin-left:'+(-100*start/width)+'%;transform:translateY(-'+top+'%)'})
  const frame=el('div',{class:'family-art'+(width<100?' single':''),style:'aspect-ratio:'+ratio+';--shape:'+ratio},img)
  img.onerror=()=>frame.replaceChildren(el('p',{},alt+'. Bildet kunne ikke lastes.'))
  return frame
}
function compare(p){
  const row=el('div',{class:'family-strip'})
  function draw(){
    row.classList.toggle('equal',equalHeight)
    row.replaceChildren(...(equalHeight?p.stages.map(key=>art(p,key)):[art(p,null)]))
  }
  draw()
  return [row,el('label',{class:'family-compare'},
    el('input',{type:'checkbox',checked:equalHeight,onchange:e=>{
      equalHeight=e.target.checked
      draw()
    }}),'Vis i lik høyde')]
}
function listing(){
  return [link('#factory','‹ Drager'),
    el('div',{class:'family-heading'},el('p',{class:'family-eyebrow'},'DRAGON ISLES'),
      el('h1',{},'Arkitekturer'),
      el('p',{},'Velg en arkitektur for å se modellene. På stilarket kan du sammenligne aldre og kommentere skissene.')),
    el('div',{class:'family-grid'},plans.map(p=>el('div',{},
      el('a',{href:galleryLink(p.id),class:'family-card'},
        art(p,null,true),
        el('div',{class:'family-cap'},el('span',{class:'family-index'},number(p)),
          el('span',{},el('strong',{},name(p)),el('small',{},p.tag)),el('span',{class:'family-badge'},built(p)?'Kun voksen':'3 aldre'),el('span',{'aria-hidden':true},'›'))),
      link(path(p),'Stilark · '+name(p)))))]
}
function comment(){
  const box=document.querySelector('main[data-page=familier] details.ideas')
  if (!box) return
  box.open=true
  const first=box.querySelector('.idea-scope button')
  if(first?.getAttribute('aria-pressed')==='false')first.click()
  box.querySelector('textarea')?.focus({preventScroll:true})
  box.scrollIntoView({block:'start'})
}
export function families(q,id){
  const p=plans.find(f=>f.id===id)
  const age=p?.stages.includes(q.get('alder'))?q.get('alder'):null
  // Canonicalise before the notebook attaches so a stale URL cannot make a
  // phantom age or attach a comment to an unrelated model.
  const safe=new URLSearchParams()
  if(age&&!built(p))safe.set('alder',age)
  if(q.get('tanke'))safe.set('tanke',q.get('tanke'))
  const hash=(p?path(p):'#familier')+(safe.size?'?'+safe:'')
  if(location.hash!==hash)history.replaceState(history.state,'',hash)
  if(!p)return listing()
  const prev=plans[p.order-2],next=plans[p.order]
  const selected=built(p)?'adult':age
  const nav=(other,dir)=>other?link(path(other,age&&!built(other)?age:null),dir===1?name(other)+' ›':'‹ '+name(other)):link('#familier','Alle familier')
  return [el('div',{class:'family-reader'},
    el('div',{class:'family-nav'},link('#familier','‹ Arkitekturer'),link(galleryLink(p.id),'Se modeller ›')),
    el('div',{class:'family-heading'},el('h1',{},name(p)),el('p',{},p.tag+' · Skisse 2.0')),
    !built(p)&&el('div',{class:'family-ages',role:'group','aria-label':'Vis alder'},[null,...p.stages].map(key=>
      el('a',{href:path(p,key),'aria-current':age===key?'page':null},key?ageNames[key]:'Alle'))),
    selected?art(p,selected):compare(p),
    built(p)?el('div',{class:'family-mech'},el('strong',{},'Bygges som egen familie til slutt'),
      el('p',{},'Vingene har hengsler, beina har stempler og halen er bygd av stive ledd. Vi foreslår å bytte hele moduler som hode, hovedramme, vingepar, beinsett, hale eller kraftkjerne.')):
    selected?el('p',{class:'family-focus'},el('strong',{},ageNames[selected]+' · '),p.views[selected]):
    el('div',{class:'family-steps'},p.stages.map(key=>el('a',{href:path(p,key)},el('strong',{},ageNames[key]),p.views[key],el('span',{'aria-hidden':true},'›')))),
    el('div',{class:'family-question'},el('p',{},p.ask),
      el('button',{type:'button',class:'gold',onclick:comment},'Kommenter '+name(p)+(age&&!built(p)?' · '+ageNames[age]:'')),
      el('small',{},'Skissene er forslag. En kommentar godkjenner ingenting.')),
    el('div',{class:'family-nav'},nav(prev,-1),nav(next,1)))]
}
