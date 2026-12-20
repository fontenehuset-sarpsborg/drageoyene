// Run node studio/standalone-adventure.cjs.
// This produces a local file with an independent party and save. The host,
// accounts and service worker are omitted, while gameplay uses the same code.
const fs=require('node:fs')
const path=require('node:path')
const {build}=require('esbuild')
const {adventureActors}=require('./build-adventure.cjs')
const root=path.resolve(__dirname,'..')
const dir=path.join(root,'docs/adventure')
const output=path.join(root,'proof/Dragon-Isles-11.0.html')
const read=file=>fs.readFileSync(path.resolve(dir,file),'utf8')

function replaceOnce(source,from,to){
  if(source.split(from).length!==2)throw Error('Update the standalone Adventure hook: '+from)
  return source.replace(from,()=>to)
}

// Local files sometimes lose localStorage across reloads. Recover the last
// progress from the same tab in that case. Neither copy uses a campaign key.
function createTrialSave(notice){
  const key='windfarers-standalone-adventure-v11'
  let warned=false
  function warning(){
    if(warned)return
    warned=true
    notice('Storage unavailable · Progress lasts for this visit only.')
  }
  function load(){
    for(const store of ['localStorage','sessionStorage'])try{
      const data=JSON.parse(window[store].getItem(key)||'null')
      if(data&&typeof data==='object'&&!Array.isArray(data))return data
    }catch{}
    return null
  }
  function save(progress){
    const json=JSON.stringify(progress)
    try{localStorage.setItem(key,json)}catch{warning()}
    try{sessionStorage.setItem(key,json)}catch{}
  }
  return {load,save}
}

const adapter={
  name:'portable-adventure',
  setup(builder){
    builder.onLoad({filter:/[\\/]src[\\/]adventure[\\/](app|battle-stage)\.ts$/},({path:file})=>{
      let source=fs.readFileSync(file,'utf8')
      const edit=(hook,replacement)=>{source=replaceOnce(source,hook,replacement)}
      if(path.basename(file)==='app.ts'){
        const marker="if(top===self)location.replace('../#adventure')"
        if(!source.includes(marker))throw Error('Update Adventure startup for standalone use')
        source=source.slice(0,source.indexOf(marker))+`
const portable=createTrialSave(notice)
init({progress:portable.load(),roster:['ember','brook','fern','voltclaw'],token:'demo',muted:true})
portable.save(state)
`
        edit("const send=(cmd:any)=>parent.postMessage({type:'wilds-step',token,cmd},location.origin)",
             'const send=(cmd:any)=>portable.save(state)')
        edit("parent.postMessage({type:'wilds-leave',token},location.origin)","map()")
        edit("parent.postMessage({type:'wilds-nursery',token},location.origin)","map()")
        edit("Hatch more species in the nursery.","Tap a slot, then choose a dragon to swap in.")
        edit("roster.length+' of 50 species'","roster.length+' founding dragons'")
        edit("return '../lab/bloodline/'+id+'.webp'","return offlineImage('../lab/bloodline/'+id+'.webp')")
      }else{
        edit("image.src='../lab/bloodline/'+id+'.webp'","image.src=offlineImage('../lab/bloodline/'+id+'.webp')")
      }
      return {contents:source,loader:'ts'}
    })
  }
}

function installPictures(){
  const data=document.getElementById('pictures')
  const images=JSON.parse(data.textContent)
  data.remove()
  const urls=new Map()
  return file=>{
    if(!urls.has(file)){
      if(!images[file])throw Error('Missing portable picture '+file)
      const raw=atob(images[file]),bytes=new Uint8Array(raw.length)
      for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
      urls.set(file,URL.createObjectURL(new Blob([bytes],{type:'image/webp'})))
      delete images[file]
    }
    return urls.get(file)
  }
}

async function main(){
  const {ids}=await import('../docs/species.mjs')
  const files=new Set(['wilds.webp','arena.webp','../mira.webp',...ids.map(id=>'../lab/bloodline/'+id+'.webp')])
  const variables=new Map()
  // Match the regular build's style order even before a PWA rebuild.
  const styles=['map','puzzles','battle'].map(name=>read('../../src/adventure/'+name+'.css')).join('\n')
  const css=styles.replace(/url\(([^)]+)\)/gi,(url,raw)=>{
    const file=raw.trim().replace(/['"]/g,'').split('?')[0]
    if(file.startsWith('#')||file.startsWith('data:'))return url
    if(!file.endsWith('.webp'))throw Error('Unsupported Adventure artwork '+file)
    files.add(file)
    if(!variables.has(file))variables.set(file,'--offline-'+variables.size)
    return 'var('+variables.get(file)+')'
  })
  const bytes=file=>fs.readFileSync(path.resolve(dir,file)).toString('base64')
  const bundle=await build({absWorkingDir:root,entryPoints:['src/adventure/app.ts'],
    bundle:true,format:'iife',write:false,minify:true,target:'es2020',plugins:[adapter,adventureActors]})
  const code=bundle.outputFiles[0].text
  if(/parent\.postMessage|navigator\.serviceWorker|wilds-ready/.test(code))throw Error('Residual Adventure host integration')
  const script=`(()=>{
    const offlineImage=(${installPictures.toString()})(),createTrialSave=${createTrialSave.toString()}
    for(const [file,key] of ${JSON.stringify([...variables])}){
      document.documentElement.style.setProperty(key,'url("'+offlineImage(file)+'")')
    }
    for(const img of document.querySelectorAll('[data-offline-src]'))img.src=offlineImage(img.dataset.offlineSrc);
    ${code}
  })()`
  let html=read('index.html')
  const edit=(hook,replacement)=>{html=replaceOnce(html,hook,replacement)}
  html=html.replace(/<title>[^<]*<\/title>/,'<title>Dragon Isles 11.0 · Emerald Wilds</title>')
    .replace(/<link rel="preload"[^>]+>/g,'')
    .replace(/<img\b([^>]*?) src="([^"]+\.webp)"/g,(match,attrs,file)=>{
      files.add(file)
      return '<img'+attrs+' data-offline-src="'+file+'"'
    })
  edit('<head>',`<head>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; base-uri 'none'; form-action 'none'">`)
  edit('href="../icon-192.png"','href="data:image/png;base64,'+bytes('../icon-192.png')+'"')
  // The complete four-dragon trial roster fits in one row. Both omitted
  // controls lead back to other parts of the installed game.
  const portableCSS=`
#nursery,#leave{display:none!important}
.awTeam .awRoster{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;max-height:none}
.awTeam footer #backMap{flex:1}
@media(max-width:359px){.awTeam .awRoster b{font-size:10px}}
`
  edit('<link rel="stylesheet" href="adventure.css">','<style>'+css+'\n'+portableCSS+'</style>')
  const images=Object.fromEntries([...files].map(file=>[file,bytes(file)]))
  // The regular module is deferred. The inline classic script must run
  // below the game root, after the HTML has been parsed.
  edit('<script type="module" src="app.mjs"></script>','')
  edit('</body>',
    '<script id="pictures" type="application/json">'+JSON.stringify(images)+'</script>\n<script>'+
      script.replace(/<\/script/gi,'<\\/script')+'</script></body>')
  fs.mkdirSync(path.dirname(output),{recursive:true})
  fs.writeFileSync(output,html)
  console.log(output,ids.length+' species, '+files.size+' WebP images, '+Buffer.byteLength(html)+' bytes')
}
main().catch(e=>{console.error(e);process.exitCode=1})
