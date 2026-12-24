// Hosts one fight at a time. The frame reads its setup from this page, runs the
// arena with it, and reports back when somebody has won.
import {el,fill} from '../ui.mjs'
let live=null
function frame(setup,listen){
  window.dragonLabFight=setup
  const f=el('iframe',{src:'combat/index.html',title:'Kamp: '+(setup.name||'egen kamp')})
  const hear=e=>{if(e.source===f.contentWindow&&e.origin===location.origin&&String(e.data?.type).startsWith('dragon-lab-'))listen(e.data)}
  addEventListener('message',hear)
  return {f,stop(){removeEventListener('message',hear);f.remove()}}
}
export function openFight(list,{start=0,onResult,onClose}={}){
  closeFight()
  let n=start,run=null,last=null
  const box=el('div',{class:'fight',role:'dialog','aria-modal':'true','aria-label':'Testkamp'}),bar=el('div',{class:'fightbar'}),screen=el('div',{class:'fightscreen'}),after=el('div',{class:'fightafter',hidden:true})
  const name=el('strong',{}),wait=el('p',{class:'viewnote'},'Gjør klar arenaen …')
  function begin(){
    run?.stop();after.hidden=true;last=null
    const item=list[n];name.textContent=item.name;wait.hidden=false
    run=frame(item,m=>{
      if(m.type==='dragon-lab-ready')wait.hidden=true
      if(m.type==='dragon-lab-result'){last=m;after.hidden=false;fill(after,onResult?.(m,item,{again:begin,close:closeFight})||[])}
    })
    screen.prepend(run.f)
    if(swap)swap.textContent='Prøv '+(list[(n+1)%list.length].short||'neste')
  }
  const swap=list.length>1&&el('button',{type:'button',onclick:()=>{n=(n+1)%list.length;begin()}})
  fill(bar,el('button',{type:'button',onclick:()=>closeFight()},'Avslutt'),name,swap,el('button',{type:'button',onclick:begin},'Restart'))
  fill(box,bar,el('div',{class:'fightbody'},screen),after);screen.append(wait)
  document.body.append(box);document.body.classList.add('fighting');begin()
  const pop=()=>closeFight(true),key=e=>{if(e.key==='Escape')closeFight()}
  history.pushState({fight:true},'');addEventListener('popstate',pop);addEventListener('keydown',key)
  live={box,end(){run?.stop();removeEventListener('popstate',pop);removeEventListener('keydown',key);onClose?.(last)}}
  bar.querySelector('button').focus()
}
export function closeFight(fromBack){
  if(!live)return
  const l=live;live=null;l.end();l.box.remove();document.body.classList.remove('fighting')
  if(!fromBack&&history.state?.fight)history.back()
}
// A scaled phone, so a design can be judged at its real proportions.
export function preview(host,setup){
  const wide=390,high=780,phone=el('div',{class:'phone',style:'width:'+wide+'px;height:'+high+'px'}),run=frame(setup,m=>{if(m.type==='dragon-lab-ready')note.remove()})
  const note=el('p',{class:'viewnote'},'Tegner forhåndsvisningen …')
  phone.append(run.f);fill(host,phone,note)
  const fit=()=>{const k=Math.min((host.clientHeight-16)/high,host.clientWidth/wide);phone.style.transform='translate(-50%,-50%) scale('+k+')'}
  const watch=new ResizeObserver(fit);watch.observe(host);fit()
  return ()=>{watch.disconnect();run.stop()}
}
