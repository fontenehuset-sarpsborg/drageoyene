// Share the workspace through one private GitHub repository. Every sync is a
// single commit: files first, then records, then an overview for the AIs. If
// another device was faster, GitHub refuses the commit and we read again.
import {clean,recordPath,filePath} from './workspace.mjs'
import {library} from './brief.mjs'

const words={401:'Nøkkelen virker ikke lenger. Lag en ny og koble til på nytt.',403:'Nøkkelen har ikke lov til dette. Den må kunne lese og skrive innhold.',404:'Fant ikke mappen. Sjekk navnet og at nøkkelen gjelder akkurat denne mappen.'}
const base64=async blob=>{const b=new Uint8Array(await blob.arrayBuffer());let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(s)}
// The name Git gives a text file. Knowing it ourselves means a commit from
// another device can never be mistaken for our own.
export async function gitSha(text){
  const body=new TextEncoder().encode(text),top=new TextEncoder().encode('blob '+body.length+'\0'),all=new Uint8Array(top.length+body.length)
  all.set(top);all.set(body,top.length)
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1',all))].map(b=>b.toString(16).padStart(2,'0')).join('')
}
const uploaded=new Map()
export function github(repo,key,request=(...a)=>fetch(...a)){
  if(!/^\w[\w.-]*\/\w[\w.-]*$/.test(repo))throw Error('Skriv navnet som eier/mappe.')
  const root='https://api.github.com/repos/'+repo
  async function call(path,method='GET',body,raw){
    let r
    try{r=await request(root+path,{method,cache:'no-store',headers:{Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json',Authorization:'Bearer '+key,'X-GitHub-Api-Version':'2022-11-28'},...(body?{body:JSON.stringify(body)}:{})})}
    catch{throw Error('Fikk ikke kontakt med GitHub. Sjekk nettet.')}
    if(!r.ok)throw Object.assign(Error(words[r.status]||'GitHub svarte med feil '+r.status+'.'),{status:r.status})
    return raw?r.blob():r.json()
  }
  // References may be unreleased or somebody else's work. Never go public.
  async function inspect(){
    const r=await call('')
    if(r.private!==true)throw Error('Denne mappen er offentlig. Velg en privat mappe, så innholdet ikke blir synlig for alle.')
    if(!r.permissions?.push)throw Error(words[403])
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

export async function sync(ws,hub,{labs=[],progress=()=>{}}={}){
  const repo=await hub.inspect(),branch=repo.default_branch||'main',name=repo.full_name
  await ws.refresh()
  for(let attempt=0;;attempt++){
    progress('Leser det som er delt …')
    let head=await hub.head(branch)
    if(!head){
      // Git's data API needs one commit to build on.
      await hub.call('/contents/README.md','PUT',{message:'Start the shared Dragon Isles workspace',content:btoa('# Dragon Isles workspace\n')})
      head=await hub.head(branch)
      if(!head)throw Error('Mappen kunne ikke startes. Prøv igjen.')
    }
    let received=0
    const wanted=[...head.files].filter(([p])=>/^workspace\/[a-z]+\/[a-z0-9-]+\.json$/.test(p)).filter(([p,sha])=>{
      const row=ws.row(p.split('/')[2].slice(0,-5));return !row||row.sha!==sha||row.repo!==name
    })
    for(let i=0;i<wanted.length;i+=8)await Promise.all(wanted.slice(i,i+8).map(async([path,sha])=>{
      let theirs=null
      try{theirs=clean(JSON.parse(await (await hub.blob(sha)).text()))}catch(e){if(e.status)throw e}
      if(!theirs||recordPath(theirs)!==path)return
      await ws.receive(theirs,sha,name);received++
    }))
    // Whatever this repository lacks goes up, also after a change of repository.
    const waiting=ws.rows().filter(r=>r.dirty||(!r.record.deleted&&!head.files.has(recordPath(r.record))))
    const dirty=waiting.filter(r=>!r.record.deleted||head.files.has(recordPath(r.record)))
    for(const r of waiting)if(!dirty.includes(r))await ws.sent(r.record,undefined,name)
    const files=new Map();let missing=0
    for(const r of ws.all('ref')){const p=filePath(r.file);if(!head.files.has(p)&&!files.has(p)){const blob=await ws.file(r.file.hash);if(blob)files.set(p,blob);else missing++}}
    if(!dirty.length&&!files.size){ws.changed();return {received,sent:0,files:0,missing}}
    const tree=[];let n=0
    for(const [path,blob] of files){
      progress('Laster opp fil '+(++n)+' av '+files.size+' …')
      // After an interruption the finished uploads need not be sent again.
      const known=name+'/'+path
      if(!uploaded.has(known))uploaded.set(known,(await hub.call('/git/blobs','POST',{encoding:'base64',content:await base64(blob)})).sha)
      tree.push({path,mode:'100644',type:'blob',sha:uploaded.get(known)})
    }
    progress('Lagrer '+dirty.length+(dirty.length===1?' endring …':' endringer …'))
    const own=[]
    for(const r of dirty){const content=JSON.stringify(r.record,null,1)+'\n';own.push([r.record,await gitSha(content)]);tree.push({path:recordPath(r.record),mode:'100644',type:'blob',content})}
    // A README somebody else wrote is left alone.
    const readme=head.files.get('README.md'),ours=!readme||(await (await hub.blob(readme)).text()).startsWith('# Dragon Isles workspace')
    for(const [path,content] of Object.entries(library(ws,{labs:typeof labs==='function'?await labs():labs,repo:name})))if(path!=='README.md'||ours)tree.push({path,mode:'100644',type:'blob',content})
    let next
    try{next=await hub.call('/git/trees','POST',{base_tree:head.tree,tree})}catch(e){uploaded.clear();throw e}
    const commit=await hub.call('/git/commits','POST',{message:'Update the studio workspace ('+dirty.length+' records, '+files.size+' files)',tree:next.sha,parents:[head.commit]})
    try{await hub.call('/git/refs/heads/'+encodeURIComponent(branch),'PATCH',{sha:commit.sha,force:false})}
    catch(e){if((e.status===422||e.status===409)&&attempt<3)continue;throw e}
    for(const [record,sha] of own)await ws.sent(record,sha,name)
    ws.changed()
    return {received,sent:dirty.length,files:files.size,missing}
  }
}
