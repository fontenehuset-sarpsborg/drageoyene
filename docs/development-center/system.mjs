// The Shared Design System, shown with live parts instead of descriptions.
import {state,el,fill,head,block,choices,field,dial,face,dragon,tag} from './ui.mjs'
import {glyph,names} from './icons.mjs'
import {studio} from './studio.mjs'
import {icon,defs} from '../lab/arena/icons.mjs'

const markup=(html,cls)=>{const doc=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg"></svg>'+html,'text/html');return el('span',{class:cls,'aria-hidden':'true'},[...doc.body.childNodes].slice(1))}
const editable=['enamel-high','enamel','enamel-low','brass','gold','soft']
export function applyTheme(theme){
  const root=document.documentElement
  for(const id of editable){const v=theme?.values?.[id];if(/^#[0-9a-f]{6}$/i.test(v||''))root.style.setProperty('--ds-'+id,v);else root.style.removeProperty('--ds-'+id)}
}
export function system(){
  const groups=Object.fromEntries(state.data.design.groups.map(g=>[g.id,g])),say=el('p',{class:'count said',role:'status'}),themes=el('div',{class:'actions'})
  const swatch=t=>el('div',{class:'swatch'},el('i',{style:'background:var(--ds-'+t.id+')'}),el('strong',{},t.use),el('code',{},t.value))
  let ws,edit={}
  const base=Object.fromEntries(groups.color.tokens.map(t=>[t.id,t.value]))
  const tools=el('div',{class:'colors'})
  function draw(){
    fill(tools,editable.map(id=>{const t=groups.color.tokens.find(x=>x.id===id);return el('label',{},el('input',{type:'color',value:edit[id]||base[id],oninput:e=>{edit[id]=e.target.value;applyTheme({values:edit})}}),el('span',{},t.use))}))
    if(ws)fill(themes,ws.all('theme').map(t=>el('button',{type:'button',onclick:()=>{edit={...t.values};applyTheme(t);draw();say.textContent=t.name+' vises nå.'}},t.name)))
  }
  draw();studio().then(w=>{ws=w;draw()})
  const name=el('input',{maxlength:60,'aria-label':'Navn på forslaget',placeholder:'Navn på forslaget'})
  return [head('Designsystem','Det visuelle språket i Dragon Isles, hentet fra spillets egne stilark. Endringer her påvirker ikke spillet.'),
    markup(defs,'defs'),
    block('Knapper',el('div',{class:'specimen'},el('button',{type:'button',class:'gold'},'Hovedvalg'),el('button',{type:'button'},'Vanlig valg'),el('button',{type:'button','aria-pressed':'true'},'Valgt'),el('button',{type:'button',disabled:true},'Ikke klar'),el('button',{type:'button',class:'round','aria-label':'Rund knapp'},glyph('star')))),
    block('Panel og typografi',el('article',{class:'enamel'},el('small',{},'KAPITTEL 1'),el('h3',{class:'display'},'The Silent Bell'),el('p',{},'Overskrifter bruker Georgia. Alt som skal leses raskt eller trykkes på, bruker telefonens egen skrift.'))),
    block('Farger',el('div',{class:'swatches'},groups.color.tokens.map(swatch))),
    block('Sjeldenhet',el('div',{class:'rarities'},groups.rarity.tokens.map((t,i)=>{const d=state.data.species.find(s=>s.rarity===t.use);return el('div',{class:'rare r'+i,style:'--tone:var(--ds-'+t.id+')'},d&&face(d),el('strong',{},t.use))}))),
    block('Elementer og angrep',el('div',{class:'glyphs'},['Fire','Water','Nature','Electric','Smoke','Dark','attack','mark'].map(k=>el('div',{},markup(icon(k),'gameicon'),el('span',{},{attack:'Strike',mark:'Mark'}[k]||k)))),el('p',{class:'fine'},'Ikonene tegnes av spillets egen ikonfil.')),
    block('Ikoner for portalen',el('div',{class:'glyphs'},names.slice(0,11).map(n=>el('div',{},glyph(n),el('span',{},n))))),
    block('Materialer og form',el('div',{class:'stack'},[...groups.material.tokens,...groups.shape.tokens].map(t=>el('details',{},el('summary',{},t.use),el('p',{},el('code',{},t.value)),el('p',{class:'fine'},'Fra ',el('code',{},t.from)))))),
    block('Bevegelse',el('p',{},'Tidene er de samme som i kamp. Trykk for å kjenne på dem.'),el('div',{class:'specimen'},groups.motion.tokens.map(t=>{const b=el('button',{type:'button',onclick:()=>b.animate([{transform:'none'},{transform:'translateY(-10px) scale(1.06)'},{transform:'none'}],{duration:parseInt(t.value),easing:'ease-out'})},t.use+' · '+t.value);return b}))),
    block('3D-lys',el('p',{},'Drager lyses med varm sol, blå himmel og en lys kant bakfra. Verdiene er de samme som i drageboka.'),el('dl',{},state.data.design.lights.map(l=>el('div',{},el('dt',{},l.use),el('dd',{},el('i',{class:'dot',style:'background:'+l.color}),el('code',{},l.color),' styrke '+l.power)))),el('p',{},el('a',{href:'#drager/classic'},'Se lyset på en drage'))),
    block('Prøv andre farger',el('p',{},'Fargene endrer bare denne siden, til du laster den på nytt. Lagre et forslag hvis du vil ta vare på det.'),tools,themes,
      el('form',{class:'addword',onsubmit:async e=>{e.preventDefault();if(!name.value.trim()||!ws){name.focus();return}await ws.save('theme',{lab:'ui',name:name.value.trim(),values:{...edit}});name.value='';say.textContent='Forslaget er lagret.';draw()}},name,el('button',{type:'submit'},'Lagre forslag')),
      el('div',{class:'actions'},el('button',{type:'button',onclick:()=>{edit={};applyTheme(null);draw();say.textContent='Fargene fra spillet er tilbake.'}},'Tilbake til spillets farger')),say),
    block('Regler for stil',el('p',{},el('a',{href:'#dok/design/ART-DIRECTION.md'},'Les stilarket'),' og ',el('a',{href:'#stil'},'Style DNA'),'.'))]
}
