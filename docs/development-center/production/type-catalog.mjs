// Design vocabulary only. The English names are proposals, not combat IDs or
// the three appearance themes of the Classic viewer. Keep IDs stable in drafts.
export const groups=[
  ['legacy','Fra prototypen','abilities'],
  ['weather','Luft og hav','island'],
  ['mineral','Stein og stoff','assets'],
  ['wild','Villmark','farming'],
  ['will','Kropp og sinn','combat'],
  ['astral','Himmel og mystikk','star']
]

const rows={
 legacy:[
  ['fire','Ild','Hale','Flamme som bøyer seg i fart'],
  ['water','Vann','Hale','Delt finne med myke bølger'],
  ['nature','Natur','Nakke','Blader som folder seg ut'],
  ['electric','Lyn','Horn','Gnistgap mellom to spisser'],
  ['smoke','Røyk','Rygg','Åpne skjell med røykslør'],
  ['dark','Mørke','Vinger','Fliker med skygge langs kanten'],
  ['storm','Storm','Nakke','En virvel av tunge skyflak'],
  ['earth','Jord','Rygg','Brede plater av sprukken leire'],
  ['light','Lys','Horn','Innvendig glød i klare buer'],
  ['ice','Is','Rygg','Skarpe rygger med rim i kantene'],
 ],
 weather:[
  ['wind','Vind','Vinger','Smale fjær med lange spisser'],
  ['mist','Tåke','Nakke','Gjennomsiktige slør i flere lag'],
  ['rain','Regn','Vinger','Renner som samler store dråper'],
  ['snow','Snø','Nakke','Myk krage av sekskantede flak'],
  ['steam','Damp','Rygg','Skrå dyser som slipper ut trykk'],
  ['wave','Bølge','Hale','Skumkam som ruller fremover'],
 ],
 mineral:[
  ['rock','Stein','Horn','Tykke søyler av knekt basalt'],
  ['metal','Metall','Vinger','Leddelte fjær av børstet stål'],
  ['sand','Sand','Rygg','Slake dyner med rennende korn'],
  ['crystal','Krystall','Horn','Et knippe prismer i ulik høyde'],
  ['lava','Lava','Hale','Basaltkule med flytende kjerne'],
  ['ash','Aske','Vinger','Svidde fliker med glør i sømmene'],
  ['glass','Glass','Vinger','Store, klare flater med bruddlinjer'],
  ['salt','Salt','Nakke','Hvite terninger i en tagget krans'],
 ],
 wild:[
  ['poison','Gift','Hale','Brodd med synlig giftblære'],
  ['wood','Tre','Horn','Knudrete greiner med årringer'],
  ['thorn','Torn','Rygg','Bakovervendte torner i to rekker'],
  ['bloom','Blomst','Nakke','Kronblader rundt en pollenkrans'],
  ['fungus','Sopp','Rygg','Små hatter som slipper sporer'],
  ['insect','Insekt','Vinger','Tynne årer under harde dekkvinger'],
  ['beast','Villdyr','Nakke','Raggete manke med stive hårdusker'],
  ['fossil','Fossil','Hale','Ledd av forsteinet bein'],
 ],
 will:[
  ['normal','Normal','Rygg','Glatt kam av avrundede skjell'],
  ['war','Kamp','Horn','Fremoverbøyde støttenner'],
  ['psychic','Psyke','Horn','Svevende ringer rundt én spiss'],
  ['dream','Drøm','Hale','En dusk av langsomt stigende bobler'],
  ['sound','Lyd','Nakke','Riflede vifter som vibrerer'],
  ['fear','Frykt','Vinger','Øyemønster som åpnes i flukt'],
  ['spirit','Ånd','Hale','To svevende lykter i en spiral'],
  ['magic','Magi','Rygg','Små, roterende runesteiner'],
 ],
 astral:[
  ['sun','Sol','Nakke','Stråler som brer seg ut i en skive'],
  ['moon','Måne','Horn','Innadvendte halvmåner'],
  ['star','Stjerne','Vinger','Punkter bundet sammen av lyslinjer'],
  ['gravity','Tyngdekraft','Hale','Steinbiter i bane rundt en kule'],
  ['time','Tid','Nakke','Én lang og én kort bevegelig viser'],
  ['void','Tomrom','Vinger','Mørke hull med bølgende ytterkant'],
  ['chaos','Kaos','Horn','Asymmetriske spiraler som skifter retning'],
  ['divine','Guddom','Rygg','Brutte glorier over ryggkammen']
 ]
}
// A design suggestion only. Never use this set to seed or migrate a draft.
const suggested=new Set([
  'fire','water','poison',
  'nature','storm','sound',
  'electric','light','psychic',
  'smoke','earth','ice',
  'dark','metal','insect'
])
export const candidates=groups.flatMap(([group])=>rows[group].map(([id,name,part,idea])=>({
  id,name,part,idea,group,english:id[0].toUpperCase()+id.slice(1),recommended:suggested.has(id)
})))

const byId=new Map(candidates.map(t=>[t.id,t]))
const fold=s=>s.trim().toLowerCase().replaceAll('ø','o').replaceAll('æ','ae')
  .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
const lookup=new Map(candidates.flatMap(t=>[[t.id,t.id],[fold(t.name),t.id]]))
export function matches(t,query){
  return fold([t.name,t.english,t.part,t.idea].join(' ')).includes(fold(query))
}
export function parseNames(text){
  if(typeof text!=='string'||text.length>2000)throw Error('Lim inn en kort liste med typenavn.')
  const labels=text.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean)
  if(!labels.length)throw Error('Lim inn ett eller flere typenavn.')
  const result=new Set()
  for(const name of labels){
    const id=lookup.get(fold(name))
    if(!id)throw Error('Ukjent type «'+name.slice(0,30)+'». Ingen nye valg ble lagt til.')
    result.add(id)
  }
  return [...result]
}

export const chosen=ids=>candidates.filter(t=>ids.has(t.id))
export function counts(n){
  const pairs=n*(n-1)/2||0
  return {single:n,pairs,relations:n*n,targets:n*(n+pairs)}
}

// A pair is unordered. Attack -> defender is directional, including same type.
export function matchup(attack,first,second){
  if(!byId.has(attack)||!byId.has(first)||(second&&(!byId.has(second)||first===second)))return []
  return [first,second].filter(Boolean).map(id=>[byId.get(attack).name,byId.get(id).name])
}

// One row in a dedicated Studio database. Merging a checkbox change inside
// the transaction preserves choices made in another tab. Unknown data is never
// silently discarded or migrated to this version.
const key='draft'
export function unpackDraft(row){
  if(row===undefined)return new Set()
  if(row?.id!==key||row.version!==1||Object.keys(row).length!==3||!Array.isArray(row.types)||
      row.types.some(id=>!byId.has(id))||new Set(row.types).size!==row.types.length)
    throw Error('Ukjent typeutkast.')
  return new Set(row.types)
}
export async function loadDraft(db){
  return unpackDraft(await db.get('records',key))
}
export async function changeDraft(db,ids,checked){
  const result=await db.update('records',key,row=>{
    const selected=unpackDraft(row)
    for(const id of ids){
      if(!byId.has(id))throw Error('Ukjent type.')
      if(checked)selected.add(id)
      else selected.delete(id)
    }
    return {id:key,version:1,types:chosen(selected).map(t=>t.id)}
  })
  return unpackDraft(result)
}
