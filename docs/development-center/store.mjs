// Two shelves for the owner's references. Drafts stay on this device. Shared
// files go to a private GitHub repository that Claude and ChatGPT can read.
export const modelTypes=['glb','gltf','stl','obj','ply','fbx'],otherModels=['blend','usdz','3mf','step','stp','max','c4d','ztl','zip']
export const imageTypes=['png','jpg','jpeg','webp','gif','heic','svg']
export const limit=40*1024*1024
export const extension=name=>name.includes('.')?name.split('.').pop().toLowerCase():''
export function classify(name){
  const e=extension(name)
  return modelTypes.includes(e)?'model':otherModels.includes(e)?'source':imageTypes.includes(e)?'image':null
}
export const safeName=name=>{
  const e=extension(name),base=(e?name.slice(0,-e.length-1):name).normalize('NFKD').replace(/[øØ]/g,'o').replace(/[æÆ]/g,'ae').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'fil'
  return e?base+'.'+e:base
}
export function check(file){
  if(!classify(file.name))return 'Filtypen støttes ikke. Bruk bilder, GLB, STL, OBJ, PLY, FBX eller Blender-filer.'
  if(!file.size)return 'Filen er tom.'
  return file.size>limit?'Filen er større enn 40 MB. Eksporter en lettere utgave.':null
}

let database
function local(){
  return database??=new Promise((ok,no)=>{
    const r=indexedDB.open('dragon-isles-references',1)
    r.onupgradeneeded=()=>r.result.createObjectStore('files',{keyPath:'id'})
    r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)
  })
}
async function run(mode,act){
  const db=await local()
  return new Promise((ok,no)=>{const t=db.transaction('files',mode),r=act(t.objectStore('files'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})
}
export const drafts={all:()=>run('readonly',s=>s.getAll()),save:item=>run('readwrite',s=>s.put(item)),remove:id=>run('readwrite',s=>s.delete(id))}

const words={401:'Nøkkelen virker ikke lenger. Lag en ny og koble til på nytt.',403:'Nøkkelen har ikke lov til dette. Den må ha tilgang til å lese og skrive innhold.',404:'Fant ikke mappen. Sjekk navnet og at nøkkelen gjelder akkurat denne mappen.'}
export function shared(repo,key,request=(...a)=>fetch(...a)){
  if(!/^\w[\w.-]*\/\w[\w.-]*$/.test(repo))throw Error('Skriv navnet som eier/mappe.')
  const base='https://api.github.com/repos/'+repo
  async function call(path,options={},raw=false){
    let r
    try{r=await request(base+path,{...options,cache:'no-store',headers:{Accept:raw?'application/vnd.github.raw+json':'application/vnd.github+json',Authorization:'Bearer '+key,'X-GitHub-Api-Version':'2022-11-28'}})}
    catch{throw Error('Fikk ikke kontakt med GitHub. Sjekk nettet.')}
    if(!r.ok)throw Object.assign(Error(words[r.status]||'GitHub svarte med feil '+r.status+'.'),{status:r.status})
    return raw?r.blob():r.json()
  }
  const url=path=>'/contents/'+path.split('/').map(encodeURIComponent).join('/')
  // Uploaded references may be unreleased or somebody else's work.
  async function inspect(){
    const r=await call('')
    if(r.private!==true)throw Error('Denne mappen er offentlig. Velg en privat mappe, så referansene ikke blir synlige for alle.')
    if(!r.permissions?.push)throw Error(words[403])
    return r
  }
  async function put(path,blob,message){
    const text=await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]);f.onerror=()=>no(f.error);f.readAsDataURL(blob)})
    return call(url(path),{method:'PUT',body:JSON.stringify({message,content:text})})
  }
  return {inspect,
    async list(){
      const r=await inspect()
      let tree
      try{tree=await call('/git/trees/'+encodeURIComponent(r.default_branch)+'?recursive=1')}catch(e){if(e.status===409||e.status===404)return [];throw e}
      const infos=tree.tree.filter(t=>/^references\/[\w-]+\/info\.json$/.test(t.path)).slice(-200)
      const list=await Promise.all(infos.map(async t=>{try{const i=JSON.parse(await (await call(url(t.path),{},true)).text());return {...i,thumb:/^data:image\/(webp|png|jpeg);base64,[\w+/=]{0,60000}$/.test(i.thumb)?i.thumb:null,folder:t.path.slice(0,-10),shared:true}}catch{return null}}))
      return list.filter(i=>i&&typeof i.file==='string'&&!i.file.includes('/')&&classify(i.file)).sort((a,b)=>String(b.added).localeCompare(String(a.added)))
    },
    file:item=>call(url(item.folder+'/'+item.file),{},true),
    async upload(item){
      await inspect()
      const folder='references/'+item.added.slice(0,10)+'-'+safeName(item.name).replace(/\W+/g,'-').slice(0,40)+'-'+item.id.slice(0,6)
      const file=safeName(item.file)
      // The description comes last: a folder without it is an unfinished upload.
      try{await put(folder+'/'+file,item.blob,'Add reference: '+item.name)}catch(e){if(e.status!==422)throw e}
      const info={name:item.name,kind:item.kind,about:item.about,note:item.note,file,bytes:item.blob.size,added:item.added,...(item.thumb?{thumb:item.thumb}:{})}
      await put(folder+'/info.json',new Blob([JSON.stringify(info,null,2)+'\n']),'Describe reference: '+item.name)
      return {...info,folder,shared:true}
    }}
}
