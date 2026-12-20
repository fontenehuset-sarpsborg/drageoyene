// node studio/standalone-world.cjs
// Ship the reserve, nursery and album as one local file. All substitutions happen
// in memory. Neither the game host nor its account and campaign saves are used.
const path=require('node:path')
const fs=require('node:fs')
const {build}=require('esbuild')
const root=path.resolve(__dirname,'..')
const world=path.join(root,'docs/world')
const target=path.join(root,'proof/Dragon-Isles-10.0.html')
const read=file=>fs.readFileSync(path.resolve(world,file),'utf8')

function replaceOnce(text,hook,value){
  if(text.split(hook).length!==2)throw Error('Standalone build needs an updated hook: '+hook)
  return text.replace(hook,()=>value)
}

// The regular frame validates every action with record() before notifying
// Tidehaven. In this build that exact local state is the entire demo save.
const send=`
const demoKey='windfarers-standalone-cay-v10'
const backupKey='windfarers-standalone-cay-v9'
let temporary=false
function warn(){
  const message='Storage unavailable · Progress lasts for this visit only.'
  if(!dialog.open)note(message,4400)
  else if(!dialog.querySelector('.saveWarning')){
    dialog.querySelector('.panelhead')?.insertAdjacentHTML('afterend','<p class="saveWarning" role="alert">'+message+'</p>')
  }
}
function send(type:string){
  if(type==='cay-leave'){nursery.open();return}
  if(type!=='cay-action')return
  const value=JSON.stringify({progress:log,muted:prefs.muted})
  try{localStorage.setItem(demoKey,value)}
  catch{queueMicrotask(warn)}
  // Some browsers isolate local files on reload. Keep an additional copy
  // for this tab only, using the same version-specific key.
  try{sessionStorage.setItem(demoKey,value)}catch{}
}
`
const start=`
let state,fromBackup=false
try{state=JSON.parse(localStorage.getItem(demoKey)||'null')}catch{temporary=true}
if(!state)try{
  state=JSON.parse(sessionStorage.getItem(demoKey)||'null')
  fromBackup=!!state?.progress
}catch{}
// Only copy the standalone v9 file's progress when the browser exposes it.
// Revalidate in init(), keep v9 untouched and never read any campaign key.
if(!state)try{
  state=JSON.parse(localStorage.getItem(backupKey)||'null')
  fromBackup=!!state?.progress
}catch{}
init({token:'offline',guide:9,brood:10,nursery:true,collection:false,
      progress:state?.progress,muted:state?.muted!==false,crests:[]}).then(()=>{
  if(fromBackup&&data.ready==='true')send('cay-action')
  if(temporary)warn()
})
`
const adapter={
  name:'standalone-world',
  setup(builder){
    builder.onLoad({filter:/[\\/]src[\\/]world[\\/](app|ui|actors|collection)\.ts$/},args=>{
      let source=fs.readFileSync(args.path,'utf8')
      function edit(hook,value){source=replaceOnce(source,hook,value)}
      switch(path.basename(args.path)){
        case 'app.ts':{
          const marker="if(top===self)location.replace('../#world')"
          if(!source.includes(marker)||!source.includes("parent.postMessage({type:'cay-ready'"))throw Error('Check the reserve host handshake')
          source=source.slice(0,source.indexOf(marker))+start
          edit('windfarers-starfall-settings','windfarers-standalone-settings-v10')
          edit('const send=(type:string,fields={})=>{parent.postMessage({type,token,...fields},location.origin)}',send)
          edit("lodge.src='lodge.webp'","lodge.src=offlineImage('lodge.webp')")
          break
        }
        case 'actors.ts':
          edit("image.src='flock-'+name+'.webp'","image.src=offlineImage('flock-'+name+'.webp')")
          break
        case 'ui.ts':
          edit('Back to Tidehaven','Open Nursery')
          edit("g('back')","g(id?'back':'journal')")
          edit('src="lodge.webp"',`src="'+offlineImage('lodge.webp')+'"`)
          break
        case 'collection.ts':
          edit(`src="../lab/bloodline/'+id+'.webp"`,`src="'+offlineImage('../lab/bloodline/'+id+'.webp')+'"`)
          break
      }
      return {contents:source,loader:'ts'}
    })
  }
}

// Resolve each image once. Short object URLs keep all 50 cards light when
// players flip through the album or switch filters on a phone.
function installPictures(){
  const source=document.getElementById('pictures')
  const images=JSON.parse(source.textContent)
  source.remove()
  const urls=new Map()
  function offlineImage(file){
    if(!urls.has(file)){
      if(!images[file])throw Error('Missing bundled picture '+file)
      const raw=atob(images[file])
      const bytes=new Uint8Array(raw.length)
      for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
      urls.set(file,URL.createObjectURL(new Blob([bytes],{type:'image/webp'})))
      delete images[file]
    }
    return urls.get(file)
  }
  return offlineImage
}

async function main(){
  const {ids}=await import('../docs/lab/bloodline/book.mjs')
  const {atlas}=await import('../docs/world/poses.mjs')
  const files=new Set(['cay.webp','lodge.webp',...ids.map(id=>'../lab/bloodline/'+id+'.webp'),
    ...Object.keys(atlas.frames).map(name=>'flock-'+name+'.webp')])
  const variables=new Map()
  // Same order as build-world.cjs. Read the sources directly so that the
  // portable build does not depend on a previous application rebuild.
  const styles=['world','nursery','flight'].map(name=>read('../../src/world/'+name+'.css')).join('\n')
  const css=styles.replace(/url\(([^)]+)\)/gi,(url,raw)=>{
    const file=raw.trim().replace(/['"]/g,'').split('?')[0]
    if(file.startsWith('#')||file.startsWith('data:'))return url
    if(!file.endsWith('.webp'))throw Error('Unsupported stylesheet asset '+file)
    files.add(file)
    if(!variables.has(file))variables.set(file,'--offline-'+variables.size)
    return 'var('+variables.get(file)+')'
  })
  for(const file of ['babies.webp','young.webp']){
    if(!files.has(file))throw Error('Missing nursery stylesheet asset '+file)
  }
  const bytes=file=>fs.readFileSync(path.resolve(world,file)).toString('base64')
  const images=Object.fromEntries([...files].map(file=>[file,bytes(file)]))
  const bundle=await build({absWorkingDir:root,entryPoints:['src/world/app.ts'],
    bundle:true,format:'iife',minify:true,target:'es2020',write:false,plugins:[adapter]})
  const script=`(()=>{
    const offlineImage=(${installPictures.toString()})()
    for(const [file,key] of ${JSON.stringify([...variables])}){
      document.documentElement.style.setProperty(key,'url("'+offlineImage(file)+'")')
    }
    document.getElementById('plate').src=offlineImage('cay.webp');
    ${bundle.outputFiles[0].text}
  })()`
  let html=read('index.html')
  function edit(hook,value){html=replaceOnce(html,hook,value)}
  edit('<title>Starfall Cay · Dragon Isles</title>',`<title>Dragon Isles 10.0 · Breeding &amp; Discovery</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; base-uri 'none'; form-action 'none'">`)
  edit('href="../icon-192.png"','href="data:image/png;base64,'+bytes('../icon-192.png')+'"')
  edit('<link rel="preload" href="cay.webp" as="image">','')
  edit('<link rel="stylesheet" href="world.css">','<style>'+css+'</style>')
  edit('src="cay.webp"','')
  edit('Back to Tidehaven','Open Nursery')
  edit('<script type="module" src="app.mjs"></script>',
    '<script id="pictures" type="application/json">'+JSON.stringify(images)+'</script>\n<script>'+
      script.replace(/<\/script/gi,'<\\/script')+'</script>')
  fs.mkdirSync(path.dirname(target),{recursive:true})
  fs.writeFileSync(target,html)
  console.log(target,ids.length+' species, '+files.size+' WebP images, '+Buffer.byteLength(html)+' bytes')
}
main().catch(err=>{console.error(err);process.exitCode=1})
