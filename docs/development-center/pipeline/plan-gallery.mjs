// Read private preview data only. A crop is never an approval or a replacement for the original.
import {el,fill,sheet} from '../ui.mjs'
import {thumbOk,validHash} from '../workspace.mjs'
import {ages} from './milestones.mjs'
import {matchSheet} from './concept-sheet.mjs'
import {checkedView,validTurnaround} from './turnaround.mjs'

export function conceptFile(f){
  return validHash(f?.hash)&&['png','jpg','jpeg','webp'].includes(f.ext)
}
const newer=(a,b)=>b.updated.localeCompare(a.updated)||b.id.localeCompare(a.id)
function rect(v){
  if(!Array.isArray(v)||v.length!==4||!v.every(Number.isFinite))return false
  const [x,y,w,h]=v
  return x>=0&&y>=0&&w>0&&h>0&&x+w<=1.000001&&y+h<=1.000001
}
function preview(ws,r,stages){
  if(!conceptFile(r.file)||r.deleted)return
  // A sidecar adds crops to a previously reviewed sheet without changing its version.
  const extra=ws?.get('panels-'+r.id)
  const source=extra?.type==='config'&&extra.kind==='studio-panels-v1'&&!extra.deleted&&
    extra.target===r.target&&extra.sourceHash===r.file.hash?extra:r
  const thumb=thumbOk(source.thumb)?source.thumb:r.thumb
  if(!thumbOk(thumb))return
  return panelPreview(r,thumb,source.panels,stages)
}
export function panelPreview(r,thumb,panels,stages){
  if(!panels&&r.age==='adult')return {r,thumb,panels:{adult:[0,0,1,1]},complete:stages.length===1}
  if(!panels||typeof panels!=='object'||Array.isArray(panels))return
  const required=r.age==='all'?stages:[r.age]
  if(!required.includes('adult')||!required.every(a=>rect(panels[a]))||
    Object.keys(panels).some(a=>!required.includes(a)))return
  const views=required.map(a=>panels[a].join(','))
  if(new Set(views).size!==views.length)return
  return {r,thumb,panels,complete:required.length===stages.length}
}
export function modelPreview(ws,m){
  const items=m.proposals.slice().sort(newer).map(r=>preview(ws,r,m.stages)).filter(Boolean)
  return items.find(x=>x.complete)||items[0]
}

// Preserve the sheet's aspect ratio. Only move the clipping frame, never stretch the drawing.
export function crop(src,[x,y,w,h],alt){
  const frame=el('span',{class:'pl-crop'})
  const img=el('img',{alt,decoding:'async',onload:()=>{
    const ratio=img.naturalWidth*w/(img.naturalHeight*h)
    frame.style.aspectRatio=String(ratio)
    frame.style.setProperty('--shape',String(ratio))
  },onerror:()=>fill(frame,'Uleselig bilde')})
  img.style.width=100/w+'%'
  img.style.left=-100*x/w+'%'
  img.style.top=-100*y/h+'%'
  img.src=src
  frame.append(img)
  return frame
}
export function adultPortrait(view,m){
  if(!view)return el('div',{class:'pl-no-image'},m.proposals.length?'Uten voksenbilde':'Mangler forslag')
  return el('div',{class:'pl-image','data-age':'adult'},crop(view.thumb,view.panels.adult,m.label+' · Adult'))
}

function enlarge(ws,view,age,label){
  const {r,thumb,panels}=view
  const holder=el('div',{class:'pl-enlarged'},crop(thumb,panels[age],label))
  const message=el('p',{role:'status'})
  const open=el('button',{type:'button'},'Hent originalutsnitt')
  const dialog=sheet(label,()=>[holder,open,message],{back:true})
  open.onclick=async()=>{
    open.disabled=true
    message.textContent='Kontrollerer bildet …'
    let url
    try{
      const blob=await checkedView(ws,r.file)
      if(!dialog.open)return
      url=URL.createObjectURL(blob)
      const full=crop(url,panels[age],label)
      await full.querySelector('img').decode()
      if(!dialog.open){URL.revokeObjectURL(url);return}
      const latest=ws.get(r.id)
      if(latest?.file?.hash!==r.file.hash||latest.updated!==r.updated)throw Error()
      dialog.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
      fill(holder,full)
      open.remove()
      message.textContent='Utsnitt av originalen'
    }catch{
      if(url)URL.revokeObjectURL(url)
      open.disabled=false
      message.textContent='Kunne ikke kontrollere originalen. Åpne forslaget på nytt eller kontroller synk.'
    }
  }
}
export function ageGallery({ws,p,m},view){
  const versions=ws.all('version',v=>v.arch===p.id&&v.model===m.id&&!v.deleted&&validTurnaround(v)&&
    (v.sourceHash===undefined||v.sourceHash===view?.r.file.hash)&&
    (v.sourceVersion===undefined||view&&v.sourceVersion===view.r.sheetVersion&&!!matchSheet(ws,view.r))).sort(newer)
  return el('div',{class:'pl-age-gallery'},m.stages.map(age=>{
    const label=m.label+' · '+ages[age],panel=view?.panels[age]
    const version=versions.find(v=>v.age===age)
    return el('div',{class:'pl-age-panel','data-age':age},
      panel?el('button',{type:'button','aria-label':'Forstørr · '+label,onclick:()=>enlarge(ws,view,age,label)},
        el('span',{class:'pl-age-art'},crop(view.thumb,panel,label)),el('strong',{},ages[age])):
        el('div',{class:'pl-age-missing'},el('strong',{},ages[age]),el('small',{},'Mangler bilde')),
      version&&el('a',{class:'pl-link',href:'#pipeline?views='+version.id,'aria-label':'Fire vinkler · '+label},'Fire vinkler →'))
  }))
}
