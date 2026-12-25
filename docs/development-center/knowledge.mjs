// What the project has learned, straight from the files the AIs read. The page
// only shows them. They are written in production/knowledge and .agents/skills.
import {el,fill,tag,head,block,choices} from './ui.mjs'

const from='../../production/knowledge/',get=async f=>{const r=await fetch(from+f,{cache:'no-cache'});if(!r.ok)throw Error(f+' '+r.status);return r.json()}
const status={required:['actual','Må følges'],recommended:['review','Anbefalt'],experimental:['simulated','På prøve']}
const verdict={adopt:['actual','Brukes'],learn:['review','Lånte en idé'],watch:['planned','Venter'],reject:['blocked','Valgt bort']}
const kind={worked:['actual','Virket'],failed:['blocked','Virket ikke'],trap:['unverified','Felle']}
const card=(title,mark,...body)=>el('article',{},el('h3',{},title),el('p',{},tag(...mark)),body)
const view={part:'skills'}

export function knowledgePage(){
  const bar=el('div'),list=el('div',{class:'cards'}),intro=el('p',{class:'count',role:'status'},'Henter …')
  Promise.all([get('index.json'),get('lessons.json'),get('sources.json')]).then(([{skills},{lessons},{sources}])=>{
    const gains=lessons.filter(l=>l.gain)
    const parts={
      skills:['Ferdigheter',()=>[skills.length+' oppskrifter alle AI-ene bruker.',skills.map(s=>card(s.norsk.replace(/\.$/,''),status[s.status],el('p',{class:'fine'},s.name)))]],
      gains:['Nytte',()=>[gains.length+' forbedringer der forskjellen er sett eller målt.',gains.map(l=>card(l.gain,kind.worked,el('p',{},l.lesson)))]],
      lessons:['Erfaringer',()=>[lessons.length+' ting vi har lært.',lessons.map(l=>card(l.lesson,kind[l.kind],el('p',{class:'fine'},'Bevis: '+l.evidence)))]],
      sources:['Kilder',()=>[sources.length+' verktøy og samlinger er vurdert.',Object.keys(verdict).flatMap(v=>sources.filter(s=>s.verdict===v)).map(s=>card(s.name,verdict[s.verdict],el('p',{},s.reason),s.took&&el('p',{class:'fine'},'Vi tok med: '+s.took)))]]
    }
    function draw(){
      fill(bar,choices('Vis',Object.entries(parts).map(([k,[t]])=>[k,t]),view.part,k=>{view.part=k;draw()},'wrap'))
      const [text,cards]=parts[view.part][1]();intro.textContent=text;fill(list,cards)
    }
    draw()
  }).catch(e=>{console.warn(e);intro.textContent='Kunnskapen kunne ikke hentes. Sjekk nettet og last siden på nytt.'})
  return [head('Kunnskap','Det Claude og ChatGPT har lært om å lage Dragon Isles.'),bar,intro,list]
}
