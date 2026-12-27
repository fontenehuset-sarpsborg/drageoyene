// Turns the facts from a file into a verdict: Passed, Warning or Failed.
// "error" means the file is broken. "advice" means it exceeds what we aim for.
import {analyse,ModelError} from './gltf.mjs'
export const levels=Object.freeze({passed:'Passed',warning:'Warning',failed:'Failed'})
export const rulesVersion=1
const n=x=>Number(x).toLocaleString('nb-NO',{maximumFractionDigits:2}),MB=1048576
// Uncompressed size on the graphics chip: four bytes a pixel and a third more
// for the smaller copies. A calculation from the file, not a measurement.
export const textureBytes=t=>t.width&&t.height&&t.format!=='KTX2'?Math.round(t.width*t.height*4*4/3):0
const wanted={idle:/idle|rest|stand|hvile/i,walk:/walk|gå\b/i,flight:/fl(y|ight)|glide|hover/i,flap:/^flap$/i,bite:/^bite$/i,strike:/strike|attack|bite|angrep/i}
export function judgeFacts(facts,profile,bytes){
  const out=[],add=(id,level,kind,label,text,value=null,limit=null)=>out.push({id,level,kind,label,text,value,limit})
  for(const p of facts.problems)add(p.id,'failed','error','Feil i filen',p.text)
  if(facts.unreadable?.length)add('extension','warning','advice','Må konverteres','Modellen krever '+facts.unreadable.join(', ')+', som ikke kan vises her. Eksporter uten.')
  if(facts.convert)add('convert','warning','advice','Må konverteres',facts.format+' kan vises her, men spillet bruker GLB. Konverter i Blender før modellen går videre.')
  const at=(id,label,value,limit,unit,how)=>{if(value==null){add(id,'info','fact',label,'Ukjent for denne filtypen.');return}const over=limit!=null&&value>limit;add(id,over?'warning':'passed',over?'advice':'fact',label,n(value)+unit+(over?'. Målet er høyst '+n(limit)+unit+'. '+how:''),value,limit)}
  at('triangles','Trekanter',facts.triangles,profile.triangles,'','Lag en lettere utgave for mobil.')
  add('vertices','info','fact','Punkter',n(facts.vertices),facts.vertices)
  add('meshes','info','fact','Former',n(facts.meshes),facts.meshes)
  at('materials','Materialer',facts.materials,profile.materials,'','Slå sammen like materialer.')
  at('drawCalls','Tegnekall',facts.drawCalls,profile.drawCalls,'','Slå sammen deler som alltid vises sammen.')
  if(facts.textures){
    at('textures','Teksturer',facts.textures.length,profile.textures,'','Samle flere teksturer i ett bilde.')
    const big=Math.max(0,...facts.textures.map(t=>Math.max(t.width||0,t.height||0)))
    if(facts.textures.length)at('textureSize','Største tekstur',big,profile.textureSize,' px','Bruk mindre bilder på mobil.')
    const memory=facts.textures.reduce((s,t)=>s+textureBytes(t),0)/MB
    if(facts.textures.length)at('textureMemory','Teksturminne, beregnet',Math.round(memory*10)/10,profile.textureMemory,' MB','Dette er beregnet fra størrelsen på bildene, ikke målt på en telefon.')
    const odd=facts.textures.filter(t=>t.width&&(t.width&(t.width-1)||t.height&(t.height-1)));if(odd.length)add('pot','warning','advice','Uvanlig teksturstørrelse',odd.length+(odd.length===1?' tekstur har':' teksturer har')+' mål som ikke er 256, 512, 1024 eller lignende. Noen telefoner bruker da mer minne.')
    if(facts.unusedTextures>0)add('unused','warning','advice','Ubrukte teksturer',facts.unusedTextures+(facts.unusedTextures===1?' bilde':' bilder')+' ligger i filen uten å bli brukt.')
  }
  at('megabytes','Filstørrelse',Math.round(bytes/MB*100)/100,profile.megabytes,' MB','Komprimer teksturene eller forenkle formen.')
  if(facts.box){
    const [x,y,z]=facts.box.size,big=Math.max(x,y,z)
    add('size','info','fact','Mål, bredde × høyde × dybde',n(x)+' × '+n(y)+' × '+n(z)+' enheter'+(facts.box.exact?'':' (oppgitt av filen, ikke kontrollert)'),facts.box.size)
    if(!(big>0))add('scale','failed','error','Skala','Modellen har ingen utstrekning.')
    else if(profile.id==='dragon'&&facts.bones>0&&profile.rigLength){
      // Same snout-to-tail axis and tolerance as production/src/assets/validate.ts.
      const target=profile.rigLength,wrong=Math.abs(x-target)>.5
      add('scale',wrong?'warning':'passed',wrong?'advice':'fact','Lengde','Modellen er '+n(x)+' enheter lang. Målet for alderen er '+n(target)+'.'+(wrong?' Sjekk skalaen før eksport.':''),x,target)
    }
    else if(profile.id==='dragon'&&(big<2.5||big>15))add('scale','warning','advice','Størrelse','Modellen er '+n(big)+' enheter. Spillets drager er rundt 5 til 7, så den må gjøres omtrent '+(big<6?n(Math.round(60/big)/10)+' ganger større.':n(Math.round(big/.6)/10)+' ganger mindre.'),big)
    else if(big>100||big<.05)add('scale','warning','advice','Skala','Modellen er '+n(big)+' enheter på det største. Spillets drager er rundt 5 til 7. Skalaen er trolig feil.',big)
    else add('scale','passed','fact','Skala','Største mål er '+n(big)+' enheter. Spillets drager er rundt 5 til 7.',big)
    const m=facts.box.min,M=facts.box.max,cx=(m[0]+M[0])/2,cz=(m[2]+M[2])/2,off=Math.hypot(cx,cz)/(big||1),low=Math.abs(m[1])/(y||big||1)
    if(profile.id==='landscape'||profile.id==='part')add('pivot','info','fact','Festepunkt','Festepunktet ligger '+n(m[1])+' under og '+n(Math.hypot(cx,cz))+' til siden for midten.')
    else if(off>.15||low>.1)add('pivot','warning','advice','Festepunkt',(low>.1?'Bunnen av modellen ligger på høyden '+n(m[1])+' i stedet for 0. ':'')+(off>.15?'Midten ligger '+n(Math.hypot(cx,cz))+' fra festepunktet. ':'')+'Sett festepunktet mellom føttene.')
    else add('pivot','passed','fact','Festepunkt','Mellom føttene.')
    add('orientation','info','fact','Orientering',facts.upright===false?'Filtypen sier ikke hva som er opp. Se på modellen.':'Y er opp i '+facts.format+'. Hvilken vei modellen ser, kan bare vurderes med øynene.')
    if(y<Math.max(x,z)*.08&&profile.id!=='landscape')add('flat','warning','advice','Orientering','Modellen er svært lav i forhold til bredden. Den ligger kanskje på siden.')
  }else if(!facts.problems.length)add('size','info','fact','Mål','Kunne ikke leses.')
  if(facts.bones!=null){
    if(facts.bones)at('bones','Ledd i skjelettet',facts.bones,profile.bones,'','Færre ledd er lettere på mobil.')
    else add('bones',profile.rig?'warning':'info',profile.rig?'advice':'fact','Skjelett',profile.rig?'Modellen har ikke skjelett ennå. Den kan vurderes visuelt, men ikke beveges.':'Modellen har ikke skjelett.',0)
  }
  if(facts.animations){
    if(facts.animations.length)add('animations','passed','fact','Animasjoner',facts.animations.map(a=>a.name+' ('+n(a.seconds)+' s)').join(', '),facts.animations.length)
    else if(profile.moves)add('animations','warning','advice','Animasjoner','Filen har ingen animasjoner.',0)
    else add('animations','info','fact','Animasjoner','Ingen',0)
    if(profile.animations&&facts.bones){const gone=profile.animations.filter(w=>!facts.animations.some(a=>wanted[w].test(a.name)));if(gone.length)add('moves','warning','advice','Mangler bevegelser','Spillets drager har '+profile.animations.join(', ')+'. Fant ikke '+gone.join(', ')+' ut fra navnene.')}
  }
  if(facts.withoutNormals)add('normals','warning','advice','Flater uten retning','Lyset kan bli feil på '+facts.withoutNormals+(facts.withoutNormals===1?' del.':' deler.'))
  if(facts.degenerate>Math.max(50,facts.triangles*.01))add('flatfaces','warning','advice','Tomme trekanter',n(facts.degenerate)+' trekanter har ingen flate.')
  if(facts.withoutMaterial)add('nomaterial','warning','advice','Uten materiale',facts.withoutMaterial+(facts.withoutMaterial===1?' del':' deler')+' har ikke eget materiale.')
  const status=out.some(f=>f.level==='failed')?'failed':out.some(f=>f.level==='warning')?'warning':'passed'
  return {status,findings:out}
}
// "read" opens the formats only a 3D engine can read and returns the same facts.
export async function validate({bytes,ext,files,profile,read}){
  let facts
  try{
    if(ext==='glb'||ext==='gltf')facts=analyse(bytes,ext,files)
    else if(read)facts=await read()
    else return null
  }catch(e){facts={format:ext.toUpperCase(),problems:[{id:'open',text:e instanceof ModelError?e.message:'Modellen kan ikke leses. Filen er skadet eller av en type vi ikke støtter.'}],vertices:0,triangles:0,meshes:0,materials:0,drawCalls:0,textures:null,animations:null,bones:null,box:null}}
  const total=bytes.length+[...(files?.values()||[])].reduce((s,b)=>s+b.length,0)
  return {rules:rulesVersion,profile:profile.id,limits:Object.fromEntries(['triangles','materials','drawCalls','textures','textureSize','textureMemory','bones','megabytes'].map(k=>[k,profile[k]])),bytes:total,facts,...judgeFacts(facts,profile,total)}
}
