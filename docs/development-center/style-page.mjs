// Style DNA: what a dragon looks like here, with pictures first.
import {state,el,fill,head,block,choices,field,tag,rich,source} from './ui.mjs'
import {dragons,rules,avoid,legs,promptFor,recipe} from './style-guide.mjs'

const crop=([x,y],name)=>el('div',{class:'crop',role:'img','aria-label':name+', fra konseptarket',style:'background-position:'+x*100+'% '+y*100+'%'})
function copy(text){
  const say=el('span',{class:'count',role:'status'})
  return el('div',{class:'actions'},el('button',{type:'button',class:'gold',onclick:async()=>{try{await navigator.clipboard.writeText(text());say.textContent='Kopiert.'}catch{say.textContent='Merk teksten og kopier den selv.'}}},'Kopier'),say)
}
function maker(){
  let kind='four';const what=el('input',{maxlength:300,placeholder:'For eksempel: A gentle giant dragon with a mossy stone back'}),out=el('textarea',{rows:9,readonly:true,'aria-label':'Ferdig prompt'}),no=el('textarea',{rows:4,readonly:true,'aria-label':'Tekst å unngå'})
  const draw=()=>{out.value=promptFor({what:what.value,legs:kind})};what.addEventListener('input',draw);no.value=avoid;draw()
  return el('div',{class:'stackform'},field('Hva skal lages? Skriv på engelsk',what),choices('Kropp',legs.map(l=>[l[0],l[1]]),kind,k=>{kind=k;draw()},'wrap'),el('label',{},'Prompt'),out,copy(()=>out.value),el('label',{},'Tekst å unngå'),no,copy(()=>no.value))
}
export function stylePage(){
  const data=state.data
  return [head('Style DNA','Konseptarket er fasit. Nye drager skal se ut som de hører hjemme her.'),
    el('figure',{},el('img',{src:'../lab/ember/concept.webp',width:1254,height:1254,alt:'Konseptark med fire drager: rød med flammehale, blå med finnehale, grønn med bladrygg og lilla med store vinger'})),
    block('Fire eksempler',el('div',{class:'cards'},dragons.map(d=>el('article',{class:'styledragon'},crop(d.at,d.name),el('h3',{},d.name),el('p',{},d.shows),el('div',{class:'paint'},[['Kropp',d.body],['Rygg',d.shade],['Aksent',d.accent],['Buk','#ecdcb4'],['Øyne',d.eye]].map(([n,c])=>el('span',{},el('i',{style:'background:'+c}),n))))))),
    block('Slik, og ikke slik',el('div',{class:'stack dos'},rules.map(([n,yes,no])=>el('article',{},el('h3',{},n),el('p',{},tag('actual','Slik'),' '+yes),el('p',{},tag('blocked','Ikke'),' '+no))))),
    block('Oppskrift for Tripo',el('ol',{},recipe.map(r=>el('li',{},r))),maker()),
    block('Regler fra spillet',el('p',{},'På originalspråket, fra ',source('design/ART-DIRECTION.md','stilarket'),'.'),el('div',{class:'stack'},data.families.map(f=>el('details',{},el('summary',{},f.name),el('p',{lang:'en'},f.rule),el('p',{},el('a',{href:'#drager/'+f.id},'Se '+f.name+' i 3D')))),
      data.rules.map(r=>el('details',{},el('summary',{},{Growth:'Oppvekst',Presentation:'Presentasjon',Implementation:'Gjennomføring'}[r.name]||r.name),el('p',{lang:'en'},...rich(r.text))))))]
}
