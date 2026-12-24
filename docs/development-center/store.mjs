// File kinds, and read access to the first reference shelf so its files can
// move into the workspace.
export const modelTypes=['glb','gltf','stl','obj','ply','fbx'],otherModels=['blend','usdz','3mf','step','stp','max','c4d','ztl','zip']
// An SVG can hold script. As a data address it stays a picture, even when
// somebody opens it in a tab of its own.
export const address=(blob,ext)=>ext!=='svg'?Promise.resolve(URL.createObjectURL(blob)):new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=()=>no(f.error);f.readAsDataURL(new Blob([blob],{type:'image/svg+xml'}))})
export const imageTypes=['png','jpg','jpeg','webp','gif','heic','svg']
export const extension=name=>name.includes('.')?name.split('.').pop().toLowerCase():''
export function classify(name){
  const e=extension(name)
  return modelTypes.includes(e)?'model':otherModels.includes(e)?'source':imageTypes.includes(e)?'image':null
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
