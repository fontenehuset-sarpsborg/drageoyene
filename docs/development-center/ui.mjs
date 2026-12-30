// Small DOM helpers. Text from notes and files always goes through text nodes.
export const state={data:null}
export function el(tag,props={},...children){
  const node=document.createElement(tag)
  for(const [k,v] of Object.entries(props)){
    if(k.startsWith('aria-')&&typeof v==='boolean'){node.setAttribute(k,String(v));continue}
    if(v==null||v===false)continue
    if(k.startsWith('on'))node.addEventListener(k.slice(2),v)
    else node.setAttribute(k,v===true?'':v)
  }
  node.append(...children.flat(3).filter(c=>c!=null&&c!==false))
  return node
}
// Unlike replaceChildren, a condition that is false leaves nothing behind.
export const fill=(node,...children)=>node.replaceChildren(...children.flat(3).filter(c=>c!=null&&c!==false))
export const kinds={'verified-local':'actual',documented:'actual',actual:'actual',review:'review',ownerwait:'ownerwait',planned:'planned',blocked:'blocked',unknown:'unverified',unverified:'unverified',simulated:'simulated'}
export const tag=(kind,text)=>el('span',{class:'tag '+kinds[kind]},text)
export const head=(title,...intro)=>el('div',{class:'head'},el('h1',{},title),intro.length?el('p',{},...intro):null)
export const block=(title,...body)=>el('section',{},el('h2',{},title),...body)
export const facts=pairs=>el('dl',{},pairs.filter(Boolean).map(([k,v])=>el('div',{},el('dt',{},k),el('dd',{},v))))
const day=new Intl.DateTimeFormat('nb-NO',{day:'numeric',month:'long',year:'numeric'})
const time=new Intl.DateTimeFormat('nb-NO',{hour:'2-digit',minute:'2-digit'})
function displayDate(iso,clock){
  if(iso==null||iso==='')return ''
  const d=new Date(typeof iso==='string'&&iso.length===10?iso+'T12:00:00':iso)
  return Number.isFinite(+d)?day.format(d)+(clock?' kl. '+time.format(d):''):''
}
export const date=iso=>displayDate(iso,false)
export const timestamp=iso=>displayDate(iso,true)
export const number=n=>n.toLocaleString('nb-NO')
export const dragon=id=>state.data.species.find(d=>d.id===id)
export const face=(d,extra='')=>el('span',{class:'face '+extra,'aria-hidden':'true',style:'--i:'+d.index+';--n:'+(state.data.species.length-1)})
// Notes open in the portal. Code paths have nothing to show, so they stay text.
export function source(path,label=path){
  path=path.split('#')[0].replace(/^(\.\.?\/)+/,'')
  const known=[path,'design/'+path].find(p=>state.data.notes?.includes(p))
  return known?el('a',{href:'#dok/'+known},label):label===path?el('code',{},label):el('span',{},label)
}
export function rich(text){
  return text.split(/(\[[^\]]+\]\([^)]+\)|`[^`]+`|\*\*[^*]+\*\*)/).map(part=>{
    const link=part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if(link)return /^https?:/.test(link[2])?link[1]:source(link[2],link[1])
    if(part[0]==='`')return el('code',{},part.slice(1,-1))
    return part.startsWith('**')?el('strong',{},part.slice(2,-2)):part
  })
}
export function markdown(text){
  const out=[],lines=text.split('\n')
  const cells=l=>l.replace(/^\|\s*|\s*\|\s*$/g,'').split(/\s*\|\s*/)
  for(let i=0;i<lines.length;){
    const l=lines[i]
    if(!l.trim()){i++;continue}
    const h=l.match(/^(#+) (.+)/)
    if(h){out.push(el('h'+Math.min(4,h[1].length),{},...rich(h[2])));i++;continue}
    if(l.startsWith('|')){
      const table=[];while(lines[i]?.startsWith('|'))table.push(cells(lines[i++]))
      const [top,,...body]=table
      out.push(el('div',{class:'sheet'},body.map(r=>el('dl',{},r.map((c,k)=>el('div',{},el('dt',{},...rich(top[k]||'')),el('dd',{},...rich(c))))))));continue
    }
    const list=/^\s*(-|\d+\.) /
    if(list.test(l)){
      const ordered=/^\s*\d/.test(l),items=[];while(list.test(lines[i]||''))items.push(el('li',{},...rich(lines[i++].replace(list,''))))
      out.push(el(ordered?'ol':'ul',{},items));continue
    }
    const para=[];while(lines[i]?.trim()&&!/^(#|\|)/.test(lines[i])&&!list.test(lines[i]))para.push(lines[i++])
    if(!para.length)para.push(lines[i++])
    out.push(el('p',{},...rich(para.join(' '))))
  }
  return out
}
// One choice out of a few. Radio inputs give arrow keys and names for free.
let serial=0
export function choices(label,options,value,pick,extra=''){
  const name='c'+(++serial)
  return el('fieldset',{class:'choices '+extra},el('legend',{},label),el('div',{},options.map(([v,text])=>{
    const input=el('input',{type:'radio',name,value:v,checked:String(v)===String(value),onchange:()=>pick(v)})
    return el('label',{},input,el('span',{},text))
  })))
}
// A swipeable row. The chosen item is always brought into view.
const opened=new Set()
export function strip(label,items,value,pick){
  const row=el('div',{class:'strip',role:'group','aria-label':label},items.map(i=>el('button',{type:'button','data-id':i.id,onclick:()=>choose(i.id,true)},i.art,el('span',{},i.text))))
  const at=()=>items.findIndex(i=>i.id===value)
  const place=el('span',{class:'place','aria-live':'polite'})
  const go=n=>choose(items[(at()+n+items.length)%items.length].id,true)
  function choose(id,tell){
    value=id
    for(const b of row.children){
      const on=b.dataset.id===id
      b.setAttribute('aria-pressed',on)
      if(on)requestAnimationFrame(()=>row.scrollTo({left:b.offsetLeft-(row.clientWidth-b.clientWidth)/2}))
    }
    place.textContent=(at()+1)+' av '+items.length
    if(tell)pick(id)
  }
  choose(value,false)
  const all=el('button',{type:'button',class:'all','aria-pressed':false,onclick:()=>{opened.has(label)?opened.delete(label):opened.add(label);spread()}},'Vis alle')
  const spread=()=>{const on=opened.has(label);node.classList.toggle('open',on);all.setAttribute('aria-pressed',String(on));all.textContent=on?'Vis på rad':'Vis alle'}
  const node=items.length>1?el('div',{class:'rail'},el('div',{class:'railtop'},items.length>4?all:el('span',{},label),el('button',{type:'button','aria-label':'Forrige',onclick:()=>go(-1)},'‹'),place,el('button',{type:'button','aria-label':'Neste',onclick:()=>go(1)},'›')),row):el('div')
  spread()
  return node
}
export function player(target,total){
  const play=el('button',{type:'button',onclick:()=>{target.play(!target.playing);sync()}})
  const range=el('input',{type:'range',min:0,max:1000,value:0,'aria-label':'Tidslinje',oninput:()=>target.seek(range.value/1000)})
  const clock=el('span',{class:'clock'})
  function sync(p){
    play.textContent=target.playing?'Pause':'Spill av'
    if(p!=null){range.value=p*1000;clock.textContent=(p*total()).toFixed(2).replace('.',',')+' s'}
  }
  target.follow((p)=>sync(p));sync(0)
  return el('div',{class:'player'},play,range,clock)
}
// Several choices at once. "add" lets the owner type a new option.
export function multi(label,options,values,change,add){
  const chosen=new Set(values),box=el('div',{})
  const chip=(v,text)=>el('label',{},el('input',{type:'checkbox',value:v,checked:chosen.has(v),onchange:e=>{e.target.checked?chosen.add(v):chosen.delete(v);change([...chosen])}}),el('span',{},text))
  const draw=()=>{const known=new Set(options.map(o=>o[0]));fill(box,[...options,...[...chosen].filter(v=>!known.has(v)).map(v=>[v,v])].map(o=>chip(...o)))}
  draw()
  const field=add&&el('input',{'aria-label':add,placeholder:add,maxlength:60,onkeydown:e=>{if(e.key==='Enter'){e.preventDefault();put()}}})
  const put=()=>{const v=field.value.trim();if(v){chosen.add(v);field.value='';draw();change([...chosen])}}
  // A word typed but not added still counts when the form is saved.
  field?.addEventListener('focus',()=>{const form=field.closest('form');if(form)form.addEventListener('submit',put,true);else field.addEventListener('change',put)},{once:true})
  return el('fieldset',{class:'choices wrap many'},el('legend',{},label),box,add&&el('div',{class:'addword'},field,el('button',{type:'button',onclick:put},'Legg til')))
}
export function field(label,node){const id='f'+Math.random().toString(36).slice(2,9);node.id=id;return el('div',{class:'field'},el('label',{for:id},label),node)}
// A short word that something went well.
export function said(text){document.querySelector('.toast')?.remove();const t=el('div',{class:'toast',role:'status'},text);document.body.append(t);setTimeout(()=>t.remove(),3200)}
// A bottom sheet on phones and a centred panel on wide screens.
// "back": the phone's Back gesture closes it instead of leaving the page.
export function sheet(title,build,{back=false,guard=false}={}){
  let touched=guard
  const body=el('div',{class:'sheetbody'}),d=el('dialog',{class:'sheetbox','aria-label':title},el('div',{class:'sheethead'},el('h2',{},title),el('button',{type:'button',class:'round','aria-label':'Lukk',onclick:()=>d.close()},'×')),body)
  const pop=()=>d.close(),gone=()=>d.close()
  if(back){history.pushState({sheet:true},'');addEventListener('popstate',pop)}
  addEventListener('hashchange',gone)
  d.addEventListener('close',()=>{removeEventListener('popstate',pop);removeEventListener('hashchange',gone);if(back&&history.state?.sheet)history.back();d.remove()});d.addEventListener('input',()=>{touched=true});d.addEventListener('click',e=>{if(e.target===d&&!touched)d.close()})
  fill(body,build(()=>d.close()));document.body.append(d);d.showModal()
  return d
}
// A numeric setting with a mark at the shipped value and a way back to it.
export function dial(label,value,[lo,hi,step],base,change,hint,unit=''){
  const show=n=>number(n)+unit
  const out=el('output',{},show(value)),reset=el('button',{type:'button',class:'plain',onclick:()=>{range.value=base;set(base)}},'Tilbake til '+show(base))
  const range=el('input',{type:'range',min:lo,max:hi,step,value,'aria-label':label,oninput:()=>set(Number(range.value))})
  const set=n=>{out.textContent=show(n);node.classList.toggle('changed',n!==base);reset.hidden=n===base;change(n)}
  const node=el('div',{class:'dial'+(value!==base?' changed':'')},el('div',{class:'dialtop'},el('span',{},label),out),range,el('div',{class:'dialfoot'},hint&&el('small',{},hint),reset))
  reset.hidden=value===base
  return node
}
