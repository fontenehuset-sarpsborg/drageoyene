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
export const kinds={'verified-local':'actual',documented:'actual',actual:'actual',review:'review',planned:'planned',blocked:'blocked',unknown:'unverified',unverified:'unverified',simulated:'simulated'}
export const tag=(kind,text)=>el('span',{class:'tag '+kinds[kind]},text)
export const head=(title,...intro)=>el('div',{class:'head'},el('h1',{},title),intro.length?el('p',{},...intro):null)
export const block=(title,...body)=>el('section',{},el('h2',{},title),...body)
export const facts=pairs=>el('dl',{},pairs.filter(Boolean).map(([k,v])=>el('div',{},el('dt',{},k),el('dd',{},v))))
export const date=iso=>new Date(iso.length===10?iso+'T12:00:00':iso).toLocaleDateString('nb-NO',{day:'numeric',month:'long',year:'numeric'})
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
  const play=el('button',{type:'button',class:'gold',onclick:()=>{target.play(!target.playing);sync()}})
  const range=el('input',{type:'range',min:0,max:1000,value:0,'aria-label':'Tidslinje',oninput:()=>target.seek(range.value/1000)})
  const clock=el('span',{class:'clock'})
  function sync(p){
    play.textContent=target.playing?'Pause':'Spill av'
    if(p!=null){range.value=p*1000;clock.textContent=(p*total()).toFixed(2).replace('.',',')+' s'}
  }
  target.follow((p)=>sync(p));sync(0)
  return el('div',{class:'player'},play,range,clock)
}
