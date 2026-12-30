// Share a workspace through a private GitHub repository. File and record
// batches each advance the ref atomically with their matching AI queue.
// A concurrent writer forces us to re-read the head and rebuild the batch.
import {clean,recordPath,filePath,filesOf,local,foreign} from './workspace.mjs'
import {library,queuePath,thoughtQueue} from './brief.mjs'

const words={401:'Nøkkelen virker ikke lenger. Lag en ny og koble til på nytt.',403:'Nøkkelen har ikke lov til dette. Den må kunne lese og skrive innhold.',404:'Fant ikke mappen. Sjekk navnet og at nøkkelen gjelder akkurat denne mappen.'}
// The browser's own reader does this off the page's thread; Node has none.
const base64=async blob=>{if(typeof FileReader==='function')return new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.slice(f.result.indexOf(',')+1));f.onerror=()=>no(f.error);f.readAsDataURL(blob)});const b=new Uint8Array(await blob.arrayBuffer());let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)}
// The name Git gives a text file. Knowing it ourselves means a commit from
// another device can never be mistaken for our own.
export async function gitSha(text){
  const body=new TextEncoder().encode(text),top=new TextEncoder().encode('blob '+body.length+'\0'),all=new Uint8Array(top.length+body.length)
  all.set(top);all.set(body,top.length)
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1',all))].map(b=>b.toString(16).padStart(2,'0')).join('')
}
const uploaded=new Map(),batch=20
const pause=(ms,signal)=>new Promise(ok=>setTimeout(ok,ms))
// GitHub slows down eager clients with 403 or 429. That is a wait, not a refusal.
async function delay(r){
  const wait=Number(r.headers.get('retry-after')),left=r.headers.get('x-ratelimit-remaining'),reset=Number(r.headers.get('x-ratelimit-reset'))
  if(r.status!==403&&r.status!==429)return null
  if(wait)return wait
  if(left==='0'&&reset)return Math.max(1,Math.ceil(reset-Date.now()/1000))
  return r.status===429||/rate limit/i.test(await r.clone().text().catch(()=>''))?60:null
}
export function github(repo,key,request=(...a)=>fetch(...a),{sleep=pause,patience=90}={}){
  if(!/^\w[\w.-]*\/\w[\w.-]*$/.test(repo))throw Error('Skriv navnet som eier/mappe.')
  const root='https://api.github.com/repos/'+repo
  async function call(path,method='GET',body,raw){
    let refused
    for(let turn=0;;turn++){
      const app=typeof key==='function'
      const access=app?await key(repo,refused):key
      let r
      try{r=await request(root+path,{method,cache:'no-store',...(app?{redirect:'error'}:{}),headers:{Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json',Authorization:'Bearer '+access,'X-GitHub-Api-Version':'2022-11-28'},...(body?{body:JSON.stringify(body)}:{})})}
      catch{throw Error('Fikk ikke kontakt med GitHub. Sjekk nettet. Det som er sendt, er trygt.')}
      if(r.ok)return raw?r.blob():r.json()
      if(app&&method==='GET'&&r.status===401&&!refused){refused=access;continue}
      const wait=await delay(r)
      if(wait!=null&&wait<=patience&&turn<3){await sleep(wait*1000);continue}
      if(wait!=null)throw Object.assign(Error('GitHub ber oss vente. Prøv igjen om '+Math.ceil(wait/60)+(wait>60?' minutter.':' minutt.')+' Det som er sendt, er trygt.'),{status:r.status,wait})
      if(app&&words[r.status])throw Object.assign(Error('Sjekk GitHub-tilgangen i Lagring.'),{status:r.status})
      throw Object.assign(Error(words[r.status]||'GitHub svarte med feil '+r.status+'. Prøv igjen om litt.'),{status:r.status})
    }
  }
  // References may be unreleased or somebody else's work. Never go public.
  async function inspect(){
    const r=await call('')
    if(r.private!==true)throw Error('Denne mappen er offentlig. Velg en privat mappe, så innholdet ikke blir synlig for alle.')
    if(!r.permissions?.push)throw Object.assign(Error(words[403]),{status:403})
    return r
  }
  const blob=sha=>call('/git/blobs/'+sha,'GET',null,true)
  async function head(branch){
    try{
      const ref=await call('/git/ref/heads/'+encodeURIComponent(branch)),commit=await call('/git/commits/'+ref.object.sha)
      const tree=await call('/git/trees/'+commit.tree.sha+'?recursive=1')
      if(tree.truncated)throw Error('Mappen er blitt for stor til å leses på én gang.')
      return {commit:ref.object.sha,tree:commit.tree.sha,files:new Map(tree.tree.filter(t=>t.type==='blob').map(t=>[t.path,t.sha]))}
    }catch(e){if(e.status===404||e.status===409)return null;throw e}
  }
  return {inspect,blob,head,call}
}

const each=async(list,width,work)=>{const queue=[...list];await Promise.all(Array.from({length:width},async()=>{while(queue.length)await work(queue.shift())}))}
// Mirror only the versions present on this Git head. A newer edit on this
// device is eligible only if the same Git tree also contains that revision.
function sharedThoughts(rows,head,name){
  const shared=new Map()
  for(const row of rows){
    if(row.record.type!=='thought'||!row.sha||row.repo!==name||head.files.get(recordPath(row.record))!==row.sha)continue
    const r=row.dirty?row.base:row.record
    if(r&&!r.deleted&&!foreign(r))shared.set(r.id,{id:r.id,updated:row.gitUpdated||r.updated,state:r.state,sha:row.sha})
  }
  return shared
}
async function appendQueue(tree,head,shared,own,rows,name){
  for(const [r,sha] of own){
    if(r.type!=='thought')continue
    if(r.deleted||foreign(r))shared.delete(r.id)
    else shared.set(r.id,{id:r.id,updated:r.updated,state:r.state,sha})
  }
  if(!shared.size&&!head.files.has(queuePath))return
  const replied=new Set()
  for(const row of rows){
    if(row.record.type!=='reply'||!row.sha||row.repo!==name||head.files.get(recordPath(row.record))!==row.sha)continue
    const a=row.dirty?row.base:row.record
    if(a&&!a.deleted&&!foreign(a)&&['question','review'].includes(a.state))replied.add(a.thought+'@'+a.sourceUpdated)
  }
  const content=thoughtQueue([...shared.values()].filter(r=>!replied.has(r.id+'@'+r.updated)).map(row=>({...row,type:'thought'})))
  if(head.files.get(queuePath)!==await gitSha(content))tree.push({path:queuePath,mode:'100644',type:'blob',content})
}

export async function sync(ws,hub,{labs=[],extra=()=>({}),progress=()=>{},onHead=()=>{},measurements}={}){
  const repo=await hub.inspect(),branch=repo.default_branch||'main',name=repo.full_name
  await ws.refresh()
  let received=0,sent=0,shared=0,total=0,lastWrite=null
  const refused=new Set()
  for(let attempt=0;;){
    progress(total?'Laster opp fil '+shared+' av '+total+' …':'Leser det som er delt …')
    let head=await hub.head(branch)
    if(!head){
      // Git's data API needs one commit to build on.
      await hub.call('/contents/README.md','PUT',{message:'Start the shared Dragon Isles workspace',content:btoa('# Dragon Isles workspace\n')})
      head=await hub.head(branch)
      if(!head)throw Error('Mappen kunne ikke startes. Prøv igjen.')
    }
    const wanted=[...head.files].filter(([p])=>/^workspace\/[a-z]+\/[a-z0-9-]+\.json$/.test(p)).filter(([p,sha])=>{
      const row=ws.row(p.split('/')[2].slice(0,-5));return !row||row.sha!==sha||row.repo!==name||(row.record.type==='thought'&&(!row.gitUpdated||row.dirty&&!row.base))
    })
    // A file that cannot be read is replaced by our copy, or reported.
    // A comment that cannot be read is held back instead: never replaced, and
    // never a reason to stop sharing everything else.
    const broken=new Set(),held=new Set()
    await each(wanted,8,async([path,sha])=>{
      let theirs=null,source
      const raw=await (await hub.blob(sha)).text()
      try{source=JSON.parse(raw);theirs=clean(source)}catch{}
      if((path.startsWith('workspace/thought/')||path.startsWith('workspace/dragon/'))&&(!theirs||recordPath(theirs)!==path)){held.add(path);return}
      if(!theirs||recordPath(theirs)!==path){broken.add(path);return}
      const row=await ws.receive(theirs,sha,name,source.updated)
      if(row&&row.record.type!==theirs.type){broken.add(path);return}
      received++
    })
    // Whatever this repository lacks goes up, also after a change of repository.
    const rows=ws.rows(),sharedNotes=sharedThoughts(rows,head,name)
    const waiting=rows.filter(r=>!r.localAnchor&&!local(r.record.type)&&!held.has(recordPath(r.record))).filter(r=>r.dirty||broken.has(recordPath(r.record))||(!r.record.deleted&&!head.files.has(recordPath(r.record))))
    const dirty=waiting.filter(r=>!r.record.deleted||head.files.has(recordPath(r.record)))
    for(const r of waiting)if(!dirty.includes(r))await ws.sent(r.record,undefined,name)
    const unreadable=held.size+[...broken].filter(p=>!dirty.some(r=>recordPath(r.record)===p)).length
    const files=new Map();let missing=0
    for(const row of ws.rows())if(!row.record.deleted)for(const f of filesOf(row.record)){const p=filePath(f);if(!head.files.has(p)&&!files.has(p)&&!refused.has(p)){if(await ws.hasFile(f.hash))files.set(p,f.hash);else missing++}}
    if(files.size&&!total)total=files.size
    const save=async(tree,message)=>{
      let next
      try{next=await hub.call('/git/trees','POST',{base_tree:head.tree,tree})}catch(e){if(e.status===422)uploaded.clear();throw e}
      const commit=await hub.call('/git/commits','POST',{message,tree:next.sha,parents:[head.commit]})
      try{await hub.call('/git/refs/heads/'+encodeURIComponent(branch),'PATCH',{sha:commit.sha,force:false});lastWrite=commit.sha;return true}
      catch(e){if((e.status===422||e.status===409)&&attempt++<3)return false;throw e}
    }
    if(files.size){
      // Files go first, a few at a time, each batch as its own commit. If the
      // phone sleeps halfway, the next sync continues where this one stopped.
      const now=[...files].slice(0,batch),tree=[],size=new Map();for(const r of ws.rows())for(const f of filesOf(r.record))size.set(f.hash,Number(f.bytes)||0)
      const big=h=>size.get(h)>10*1048576
      // Large models go alone, so a phone never holds three of them as text.
      await each(now,now.some(([,h])=>big(h))?1:3,async([path,hash])=>{
        const known=name+'/'+path
        if(!uploaded.has(known))try{uploaded.set(known,(await hub.call('/git/blobs','POST',{encoding:'base64',content:await base64(await ws.file(hash))})).sha)}
        catch(e){
          // One file GitHub will not take must not hold back everything else.
          if(e.status===413||e.status===422||(!e.status&&big(hash))){refused.add(path);return}
          throw e
        }
        tree.push({path,mode:'100644',type:'blob',sha:uploaded.get(known)});progress('Laster opp fil '+Math.min(total,shared+tree.length)+' av '+total+' …')
      })
      if(!tree.length)continue
      const uploadedCount=tree.length
      await appendQueue(tree,head,sharedNotes,[],rows,name)
      if(await save(tree,'Add '+uploadedCount+(uploadedCount===1?' file':' files')))shared+=uploadedCount
      continue
    }
    const tree=[],own=[],about=typeof labs==='function'?await labs():labs
    // Previews make records heavy, so a large first upload goes in portions too.
    let weight=0
    for(const r of dirty){if(weight>4e6)break;const content=JSON.stringify(r.record,null,1)+'\n';weight+=content.length;own.push([r.record,await gitSha(content)]);tree.push({path:recordPath(r.record),mode:'100644',type:'blob',content})}
    await appendQueue(tree,head,sharedNotes,own,rows,name)
    if(own.length<dirty.length){
      progress('Lagrer '+own.length+' av '+dirty.length+' endringer …')
      if(await save(tree,'Update the studio workspace ('+own.length+' records)')){for(const [record,sha] of own)await ws.sent(record,sha,name);sent+=own.length}
      continue
    }
    // A README somebody else wrote is left alone.
    const readme=head.files.get('README.md'),pages=library(ws,{labs:about,repo:name,thoughts:[],extra:await Promise.resolve().then(extra).catch(e=>{console.warn(e);return {}})})
    delete pages[queuePath] // Only appendQueue may publish this file.
    if(readme&&readme!==await gitSha(pages['README.md'])&&!(await (await hub.blob(readme)).text()).startsWith('# Dragon Isles workspace'))delete pages['README.md']
    // Overviews are written when their text changed, whatever the reason.
    for(const [path,content] of Object.entries(pages))if(head.files.get(path)!==await gitSha(content))tree.push({path,mode:'100644',type:'blob',content})
    for(const path of head.files.keys())if(/^(labs\/[a-z]+\.(md|json)|assets\/asset-[a-z0-9-]+\.json)$/.test(path)&&!(path in pages))tree.push({path,mode:'100644',type:'blob',sha:null})
    // Rebuild on every non-fast-forward. Concurrent phone reports and
    // unrelated changes in the private folder must both survive the retry.
    const mobile=await measurements?.(head,hub,tree,name)
    const comments=[...held].filter(p=>p.startsWith('workspace/thought/')).length
    const result={received,sent:sent+dirty.length,files:shared,missing,unreadable:unreadable+(mobile?.issues||0),refused:refused.size,...(comments?{held:comments}:{})}
    const confirmed=sha=>onHead({name,branch,sha,files:new Map([...head.files].filter(([path])=>path.startsWith('files/')||path.startsWith('rigged/'))),thoughts:[...sharedNotes.values()],...(mobile?{tests:mobile.tests}:{})})
    if(!tree.length){confirmed(head.commit);ws.changed();return result}
    progress('Lagrer '+(dirty.length||'')+(dirty.length===1?' endring …':dirty.length?' endringer …':'oversikten …'))
    if(!await save(tree,'Update the studio workspace ('+dirty.length+' records)'))continue
    for(const [record,sha] of own)await ws.sent(record,sha,name)
    confirmed(lastWrite);ws.changed()
    return result
  }
}
