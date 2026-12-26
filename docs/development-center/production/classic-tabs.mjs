import {el} from '../ui.mjs'
import {model} from '../build/classic-model.mjs'
import {key} from './registry.mjs'

export const isClassic=m=>m&&key(m)===model.key&&m.file.sha256===model.sha
export const tabs=[
  ['deler','Deler','parts','2.12','Bytt horn, nakkekam, rygg og halespiss. Lagre kombinasjonen under Oppskrift.'],
  ['vekst','Vekst','growth','2.14','Sammenlign Baby, Young og Adult på samme Classic. Alle tre følger samme kamera og bevegelse.'],
  ['kamp','Kamp','battle','2.10–2.11','Prøv Dash, vingeslag, treff og nederlag på grunnmodellen. Velg Effekter for å se den levende flammen.'],
  ['animasjon','Animasjon','motion','2.9','Prøv uttrykk, holdning og bevegelser som nikk og rop på grunnmodellen.'],
  ['elementer','Elementer','parts','1.0','Prøv Ild, Damp og Ild + Damp. Denne prøven har en egen oppskrift.'],
  ['effekter','Effekter','parts','2.13','Juster flammen og prøv Nederlag eller Reis opp. Velg 3 mot 3 for å se hele laget.']
]
export function classicTabs(mode){
  const tab=(href,label,current)=>el('a',{href,'aria-current':current?'page':null},label)
  return el('div',{class:'classic-tabs',role:'group','aria-label':'Velg visning'},
    tab('#playground/'+model.key,'Modell',mode==='modell'),
    tabs.map(([id,label])=>tab('#classic/'+id,label,mode===id)))
}
