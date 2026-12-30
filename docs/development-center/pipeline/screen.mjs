// The 3D screen with its controls. Used by the model page, the comparison and
// the architectures, so all three look and work alike.
import {el,fill,choices,multi,player} from '../ui.mjs'
import {inspector,openVersion} from './intake.mjs'
import {loadEngine} from '../assets.mjs'
import {versionsFor,formatOf} from './model.mjs'
import {state} from '../ui.mjs'

export const ages=[['0','Baby'],['1','Ung'],['2','Voksen']]
const angles=[['threequarter','Skrått'],['front','Forfra'],['right','Side'],['back','Bakfra'],['top','Ovenfra']]
// What a model is called in an address: v.<version>, d.<species>.<stage>, b.<building>.
export function parse(ws,key){
  const [kind,id,stage]=String(key||'').split('.')
  if(kind==='v'){const v=ws.get(id),a=v&&ws.get(v.asset);return v?.lab==='assets'&&a?{key,kind,version:v,asset:a,name:a.title+' · '+v.letter}:null}
  if(kind==='d'){const d=state.data.species.find(x=>x.id===id),n=['0','1','2'].includes(stage)?stage:'2';if(!d||!d.ages.includes(['baby','young','adult'][n]))return null;return {key,kind,species:d,stage:Number(n),name:d.name+(n==='2'?'':', '+ages[n][1].toLowerCase())}}
  if(kind==='b'){const b=state.data.buildings.find(x=>x.id===id);return b?{key,kind,building:b,name:b.name}:null}
  return null
}
export async function load(ws,x){
  if(x.kind==='v')return openVersion(ws,x.version)
  if(x.kind==='d')return {type:'dragon',id:x.species.id,stage:x.stage}
  return {type:'building',id:x.building.id,level:x.building.levels}
}
export function options(ws){
  const mine=ws.all('asset',a=>!a.archived).flatMap(a=>versionsFor(ws,a.id).filter(v=>formatOf(v)!=='source').map(v=>['v.'+v.id,a.title+' · '+v.letter]))
  const by=body=>state.data.species.filter(d=>d.body===body).map(d=>['d.'+d.id+'.2',d.name])
  return [['Mine modeller',mine],['Wyvern og Serpent',[...by('wyvern'),...by('serpent')]],['Classic',by('classic')],['Bygninger',state.data.buildings.filter(b=>b.id!=='egg').map(b=>['b.'+b.id,b.name])]].filter(g=>g[1].length)
}
// "ready" is told when the models are in place, with the numbers of any that failed.
export function screen3d(ws,{ready=()=>{}}={}){
  const note=el('p',{class:'viewnote'},'Henter 3D-visningen …'),host=el('div',{class:'screen'},note),tools=el('div',{class:'controls'})
  let turn=0,box=null
  const quit=()=>{turn++;box?.close()}
  addEventListener('hashchange',quit,{once:true})
  async function show(keys){
    const mine=++turn;fill(host,note);note.textContent='Henter modellen …';fill(tools)
    try{
      box=await inspector()
      const found=keys.map(k=>typeof k==='string'?parse(ws,k):k),errors=[]
      const sources=await Promise.all(found.map(async(x,i)=>{if(!x||mine!==turn)return null;try{return {source:await load(ws,x),name:x.name}}catch(e){console.warn(e);errors[i]=/^Fil/.test(e.message)?e.message:'Modellen kan ikke vises. Se den tekniske kontrollen.';return null}}))
      if(mine!==turn||!host.isConnected){const f=await (await loadEngine()).openFiles();for(const x of sources)if(x?.source.root)f.dispose(x.source.root);return}
      host.replaceChildren(box.el);const wrong=box.show(sources)
      for(const i of wrong)errors[i]=errors[i]||'Modellen kan ikke vises.'
      const failed=found.map((x,i)=>errors[i]&&x?(found.length>1?x.name+': ':'')+errors[i]:null).filter(Boolean)
      if(failed.length&&failed.length===found.filter(Boolean).length){note.textContent=failed.join(' ');fill(host,note)}
      else controls(box,found.filter(Boolean).length>1,failed)
      if(sources.some(x=>x?.source.smaller))tools.append(el('p',{class:'fine'},'Teksturene vises i 2048 px her for å spare minne. Originalfilen er uendret.'))
      ready(box,errors,found)
    }catch(e){console.warn(e);if(mine===turn){note.textContent='3D-visningen kunne ikke hentes. Sjekk nettet og prøv igjen.';fill(host,note)}}
  }
  function controls(v,two,failed){
    const s=v.current,clips=v.clips(),tick=[['wireframe','Trådmodell'],['plain','Uten teksturer'],['box','Ytre mål'],v.hasBones()&&['bones','Skjelett'],['ground','Gulv']].filter(Boolean)
    const angle=el('div',{class:'angles',role:'group','aria-label':'Vinkel'},angles.map(([id,name])=>el('button',{type:'button',onclick:()=>v.view(id)},name)))
    const time=el('div',{}),lack=el('p',{class:'count',role:'status'}),clock=n=>fill(time,n&&player({play:x=>v.play(x),seek:x=>v.seek(x),follow:f=>v.follow(f),get playing(){return v.playing}},()=>v.seconds()))
    fill(tools,failed.length>0&&el('p',{class:'notice'},failed.join(' ')),angle,
      clips.length>0&&el('div',{class:'stackform'},choices('Animasjon',[['','Ingen'],...clips.slice(0,30).map(n=>[n,({idle:'Hvile',walk:'Gå',flight:'Fly',strike:'Angrep'})[n.toLowerCase()]||n])],'',n=>{v.clip(n||null);if(n)v.play(true);clock(n);const gone=n?v.lacks(n):[];lack.textContent=gone.length?gone.join(' og ')+' har ikke denne bevegelsen.':''},'wrap'),lack,time),
      two&&choices('Størrelse',[['same','Like store'],['true','Virkelig størrelse']],s.same?'same':'true',x=>v.settings({same:x==='same'})),
      two&&sizes(v),
      el('details',{},el('summary',{},'Visning, kamera og lys'),el('div',{class:'stackform'},multi('Vis',tick,tick.filter(([k])=>k==='plain'?!s.textures:s[k]).map(t=>t[0]),l=>v.settings({wireframe:l.includes('wireframe'),textures:!l.includes('plain'),box:l.includes('box'),bones:l.includes('bones'),ground:l.includes('ground')})),
        clips.length>0&&choices('Fart',[[.25,'¼'],[.5,'½'],[1,'Normal'],[2,'Dobbel']],1,x=>v.speed(Number(x))),
        choices('Kamera',[['perspective','Perspektiv'],['ortho','Uten perspektiv']],s.projection,x=>v.settings({projection:x})),
        choices('Bakgrunn',[['sky','Himmel'],['dark','Mørk'],['grey','Grå'],['light','Lys']],s.background,x=>v.settings({background:x})),
        choices('Lys',[['studio','Studio'],['game','Som i spillet'],['side','Fra siden'],['flat','Jevnt']],s.light,x=>v.settings({light:x})),
        el('div',{class:'actions'},el('button',{type:'button',onclick:()=>v.zoom(1.25)},'Zoom inn'),el('button',{type:'button',onclick:()=>v.zoom(.8)},'Zoom ut'),el('button',{type:'button',onclick:()=>v.view('under')},'Nedenfra'),el('button',{type:'button',onclick:()=>v.view('left')},'Andre siden')))))
  }
  return {host,tools,show,get view(){return box},quit}
}
const n=(x,u='')=>x==null?'Ukjent':typeof x==='number'?x.toLocaleString('nb-NO',{maximumFractionDigits:2})+u:x
// The same rows for two models. A number we do not have is called unknown.
function sizes(v){
  const [a,b]=[0,1].map(i=>Math.max(...v.size(i)||[0])),k=a&&b?Math.max(a/b,b/a):1
  return k>1.5?el('p',{class:'fine'},'Når de vises like store, ser du ikke at den ene i virkeligheten er omtrent '+k.toLocaleString('nb-NO',{maximumFractionDigits:k<10?1:0})+' ganger større.'):null
}
export function rows(a,b){
  const tex=f=>f?.textures?.length??null,big=f=>f?.textures?.length?Math.max(...f.textures.map(t=>Math.max(t.width||0,t.height||0)))||null:f?.textures?0:null
  const list=[['Trekanter',f=>f?.triangles],['Punkter',f=>f?.vertices],['Tegnekall',f=>f?.drawCalls],['Materialer',f=>f?.materials],['Teksturer',tex],['Største tekstur',big,' px'],['Ledd',f=>f?.bones],['Animasjoner',f=>f?.animations?.length],
    ['Filstørrelse',f=>f?.bytes!=null?f.bytes/1048576:null,' MB'],['Bredde',f=>f?.box?.size[0]],['Høyde',f=>f?.box?.size[1]],['Dybde',f=>f?.box?.size[2]]]
  return list.map(([name,get,unit])=>{const x=get(a)??null,y=get(b)??null;return {name,a:n(x,unit),b:n(y,unit),diff:x>0&&y!=null&&Math.round((y/x-1)*100)?(y>x?'+':'−')+Math.abs(Math.round((y/x-1)*100))+' %':''}})
}
