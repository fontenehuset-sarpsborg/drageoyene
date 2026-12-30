// What the portal's browser tests share: a file server and a private GitHub
// repository that lives in memory.
const {createServer}=require('node:http')
const {readFile}=require('node:fs/promises')
const path=require('node:path')
const {createHash}=require('node:crypto')
const root=path.resolve(__dirname,'..')
const types={'.html':'text/html','.mjs':'text/javascript','.js':'text/javascript','.webmanifest':'application/manifest+json','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png'}
const server=createServer(async(q,r)=>{
  const file=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'))
  try{if(!file.startsWith(root+path.sep))throw 0;const body=await readFile(file);r.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream'});r.end(body)}catch{r.writeHead(404);r.end()}
})
function hub(){
  const g={blobs:new Map(),trees:new Map(),commits:new Map(),head:null,n:0},id=()=>(++g.n).toString(16).padStart(40,'0'),keep=b=>{const s=createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');g.blobs.set(s,b);return s}
  const seed=f=>{const t=id();g.trees.set(t,f);const c=id();g.commits.set(c,{tree:t,parent:g.head});g.head=c}
  g.files=()=>g.head?g.trees.get(g.commits.get(g.head).tree):new Map()
  g.seedFile=(path,bytes)=>{const f=new Map(g.files());const sha=keep(bytes);f.set(path,sha);seed(f);return sha}
  g.serve=async route=>{
    const q=route.request(),p=q.url().replace('https://api.github.com/repos/test/refs',''),m=q.method(),body=q.postData()?JSON.parse(q.postData()):null
    const send=(status,json)=>route.fulfill({status,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(json)})
    if(m==='OPTIONS')return route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}})
    if(p==='')return send(200,{private:true,permissions:{push:true},default_branch:'main',full_name:'test/refs'})
    if(p==='/git/ref/heads/main')return g.head?send(200,{object:{sha:g.head}}):send(409,{})
    if(p.startsWith('/git/commits/'))return send(200,{tree:{sha:g.commits.get(p.slice(13)).tree}})
    if(p.startsWith('/git/trees/')&&m==='GET')return send(200,{tree:[...g.trees.get(p.slice(11).split('?')[0])].map(([path,sha])=>({path,sha,type:'blob'}))})
    if(p.startsWith('/git/blobs/')&&m==='GET')return route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:g.blobs.get(p.slice(11))})
    if(p==='/contents/agents'&&m==='GET')return send(200,[...g.files()]
      .filter(([path])=>/^agents\/[^/]+$/.test(path)).map(([path,sha])=>({name:path.slice(7),type:'file',sha})))
    if(p.startsWith('/contents/')&&m==='GET'){const bytes=g.blobs.get(g.files().get(p.slice(10)));return bytes?route.fulfill({status:200,headers:{'access-control-allow-origin':'*'},body:bytes}):send(404,{})}
    if(p.startsWith('/contents/')){seed(new Map([['README.md',keep(Buffer.from(body.content,'base64'))]]));return send(201,{})}
    if(p==='/git/blobs')return send(201,{sha:keep(Buffer.from(body.content,'base64'))})
    if(p==='/git/trees'){const f=new Map(g.trees.get(body.base_tree));for(const t of body.tree)t.sha===null?f.delete(t.path):f.set(t.path,t.sha||keep(Buffer.from(t.content)));const t=id();g.trees.set(t,f);return send(201,{sha:t})}
    if(p==='/git/commits'){const c=id();g.commits.set(c,{tree:body.tree,parent:body.parents[0]});return send(201,{sha:c})}
    if(p.startsWith('/git/refs/')){g.head=body.sha;return send(200,{})}
    return send(404,{})
  }
  return g
}
// The front page asks how many changes wait. Tests answer: none.
const quiet=context=>context.route('https://api.github.com/repos/fontenehuset-sarpsborg/drageoyene/**',r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'[]'}))
module.exports={root,server,hub,quiet}
