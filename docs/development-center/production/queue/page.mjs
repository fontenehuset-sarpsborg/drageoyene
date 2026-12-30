import {el,head,fill} from '../../ui.mjs'
import {github} from '../../sync.mjs'

const source='workshop/queue.json'
const possible={
  review:['approve','revise','reject','park'],
  queued:['up','down','park'],
  parked:['resume']
}
const pending='Svar sendt. Venter på neste synk fra Codex.'
const stale=()=>Error('Køen er endret. Trykk Oppdater før du svarer.')

// One deterministic UUIDv8 per target and revision. A second device can
// detect a reply from the tree alone, without fetching any private comments.
async function answerPath(revision,kind,id=''){
  const bytes=new TextEncoder().encode(JSON.stringify([revision,kind,id]))
  const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)).slice(0,16)
  hash[6]=0x80 | (hash[6]&15)
  hash[8]=0x80 | (hash[8]&63)
  const hex=Array.from(hash,x=>x.toString(16).padStart(2,'0')).join('')
  return 'workshop/actions/'+[hex.slice(0,8),hex.slice(8,12),hex.slice(12,16),hex.slice(16,20),hex.slice(20)].join('-')+'.json'
}

export function queueClient(hub,active=()=>true){
  let current,sending=false
  function connected(){
    if(!active())throw Error('Tilkoblingen har endret seg. Åpne køen på nytt.')
  }
  async function read(){
    connected()
    if((await hub.inspect()).private!==true)throw Error('Køen krever en privat mappe.')
    const tree=await hub.head('main')
    const sha=tree?.files.get(source)
    if(!sha)throw Error('Ingen produksjonskø er delt i denne mappen ennå.')
    const data=current?.sha===sha?current.data:JSON.parse(await (await hub.blob(sha)).text())
    if(!/^[0-9a-f]{64}$/.test(data.revision)||!Array.isArray(data.jobs)||
      new Set(data.jobs.map(j=>j.id)).size!==data.jobs.length||
      data.jobs.some(j=>!j.id||!j.design||!j.age||!Number.isSafeInteger(j.version)||j.version<0||
        Object.values(j.images||{}).some(src=>!/^data:image\/(jpeg|png|webp);base64,/i.test(src))))
      throw Error('Køfilen er ufullstendig. Be Codex sjekke den.')
    const path=(...parts)=>answerPath(data.revision,...parts)
    const jobs=await Promise.all(data.jobs.map(async j=>{
      const sent=tree.files.has(await path('job',j.id))||tree.files.has(await path('set',j.design))
      return sent?{...j,pending:true,reason:pending}:j
    }))
    const pendingPause=tree.files.has(await path('pause'))
    connected()
    return {data,sha,tree,path,state:{...data,jobs,pendingPause,readonly:data.readonly!==false}}
  }
  async function load(){
    current=await read()
    return current.state
  }
  async function act({action,id,version,comment,items}){
    if(sending)throw Error('Lagrer allerede et svar.')
    const shown=current
    if(!shown||shown.state.readonly)throw Error('Køen er bare tilgjengelig for visning.')
    sending=true
    try{
      const {state,sha,tree,path}=await read()
      if(sha!==shown.sha||shown!==current||state.readonly)throw stale()
      const message={revision:state.revision,action}
      let target
      function match(id,version){
        const job=state.jobs.find(j=>j.id===id&&j.version===version)
        if(!job)throw stale()
        if(job.pending)throw Error(pending)
        return job
      }
      if(action==='pauseAll'||action==='resumeAll'){
        if(state.pendingPause||state.paused!==(action==='resumeAll'))throw stale()
        target=await path('pause')
      }else if(action==='approveSet'){
        if(!Array.isArray(items)||items.length!==3)throw stale()
        const jobs=items.map(i=>match(i.id,i.version))
        if(!['baby','young','adult'].every(age=>jobs.some(j=>j.age===age))||
          !jobs.every(j=>j.design===jobs[0].design&&j.status==='review'))throw stale()
        message.items=jobs.map(({id,version})=>({id,version}))
        target=await path('set',jobs[0].design)
      }else{
        const job=match(id,version)
        if(!possible[job.status]?.includes(action))throw stale()
        if(action==='up'||action==='down'){
          const order=state.jobs.filter(j=>j.status==='queued').sort((a,b)=>b.priority-a.priority)
          if(!order[order.indexOf(job)+(action==='up'?-1:1)])throw Error('Prøven er allerede først eller sist i køen.')
        }
        if(action==='resume'&&!job.beforePark)throw Error('Etter tre forsøk kreves en ny vurdering.')
        if(comment!=null&&(typeof comment!=='string'||[...comment].length>2000))throw Error('Bruk høyst 2 000 tegn.')
        if(action==='revise'&&!comment?.trim())throw Error('Beskriv endringen først.')
        Object.assign(message,{id,version,comment:comment||''})
        target=await path('job',id)
      }
      // Publish against the exact head we inspected. Another answer or
      // queue update wins the race instead of being silently overwritten.
      connected()
      const entry={path:target,type:'blob',mode:'100644',content:JSON.stringify(message)+'\n'}
      const next=await hub.call('/git/trees','POST',{base_tree:tree.tree,tree:[entry]})
      const commit=await hub.call('/git/commits','POST',{parents:[tree.commit],tree:next.sha,message:'Svar på formprøve i produksjonskøen'})
      connected()
      await hub.call('/git/refs/heads/main','PATCH',{sha:commit.sha,force:false})
    }catch(e){
      if(e.status===409||e.status===422)throw stale()
      throw e
    }finally{sending=false}
  }
  return {pollMs:0,load,act}
}

export function queuePage(connection,lockedConnection,openConnection){
  const box=el('div')
  let cleanup,closed=false
  async function open(){
    fill(box,head('Produksjonskø'),el('p',{role:'status'},'Henter formprøver …'))
    try{
      const c=connection()
      if(!c){
        fill(box,head('Produksjonskø','Åpne den private mappen for å se og vurdere formprøvene.'),
          el('div',{class:'actions'},lockedConnection()&&el('button',{onclick:async()=>{
            try{await openConnection();if(!closed)open()}
            catch{fill(box,head('Produksjonskø'),el('p',{},'Mappen ble ikke åpnet.'),el('button',{onclick:open},'Prøv igjen'))}
          }},'Lås opp'),el('a',{href:'#lagring?koble'},'Innstillinger og synk')))
        return
      }
      const api=queueClient(github(c.repo,c.key),()=>!closed&&connection()===c)
      const [{mount},first]=await Promise.all([import('./review.mjs'),api.load()])
      if(closed)return
      if(!document.querySelector('#queue-style'))document.head.append(el('link',{
        id:'queue-style',rel:'stylesheet',href:new URL('review.css',import.meta.url).href
      }))
      const board=el('div')
      const info=el('p',{class:'notice',role:'status'})
      fill(box,info,board)
      let initial=first
      cleanup=mount(board,{...api,load:async()=>{
        const state=initial||await api.load()
        initial=null
        const count=state.jobs.filter(j=>j.pending).length
        info.textContent=(count===1?'Sendt for én prøve. ':count?'Sendt for '+count+' prøver. ':'')+(state.pendingPause?'Køvalg sendt. ':'')+
          'Codex behandler svarene ved neste synk. PC-en styres ikke direkte.'
        return state
      }})
    }catch(e){
      if(!closed)fill(box,head('Produksjonskø'),el('p',{role:'alert'},e instanceof SyntaxError?'Køfilen kan ikke leses.':e.message),
        el('div',{class:'actions'},el('button',{onclick:open},'Prøv igjen'),el('a',{href:'#lagring?koble'},'Sjekk tilkoblingen')))
    }
  }
  open()
  addEventListener('hashchange',()=>{closed=true;cleanup?.()},{once:true})
  return [box]
}
