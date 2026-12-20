// Run node studio/standalone-adventure.cjs.
// This produces a local file with an independent party and save. The host,
// accounts and service worker are omitted, while gameplay uses the same code.
const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {build}=require('esbuild')
const {adventureActors}=require('./build-adventure.cjs')
const root=path.resolve(__dirname,'..')
const dir=path.join(root,'docs/adventure')
const output=path.join(root,'proof/Dragon-Isles-11.1.html')
const read=file=>fs.readFileSync(path.resolve(dir,file),'utf8')
const demoRoster=['ember','brook','fern','voltclaw','ashdrift','sprig','brine']
const demoKey='windfarers-standalone-adventure-v11-1'

// Generate the trial's starting team at build time. The solver and the
// transcripts never ship in the HTML. The upgrade test runs this same route
// with the unmodified 11.0 checkout and the returning keeper's own dragons.
async function completeWilds(source,roster,mode='story'){
  const load=file=>import(pathToFileURL(path.join(source,file)).href)
  const {main,readAdventure,apply,buildFight,done}=await load('src/adventure/progress.mjs')
  const {solution}=await load('src/adventure/story.mjs')
  const {preview}=await load('src/adventure/combat.mjs')
  const {choose}=await load('qa/adventure-bot.mjs')
  let state=readAdventure({mode},roster)
  for(const id of main){
    for(let trial=0;trial<6&&!done(state,id);trial++){
      const cmd={action:'attempt',id}
      let battle=buildFight(state,id)
      if(!battle)cmd.answers=solution(id)
      else{
        cmd.moves=[]
        while(battle.winner===null){
          const move=choose(battle)
          battle=preview(battle,move).state
          cmd.moves.push(move)
        }
      }
      state=apply(state,cmd,roster)
    }
    if(!done(state,id))throw Error('Unable to clear the trial route at '+id)
  }
  if(!done(state,'m15')||Object.keys(state.records).length!==15)throw Error('Incomplete trial journey')
  return state
}

function replaceOnce(source,from,to){
  if(source.split(from).length!==2)throw Error('Update the standalone Adventure hook: '+from)
  return source.replace(from,()=>to)
}

// Local files sometimes lose localStorage across reloads. Recover the last
// progress from the same tab in that case. Neither copy uses a campaign key.
function createTrialSave(notice,key){
  let warned=false
  function warning(){
    if(warned)return
    warned=true
    document.getElementById('trialSaving').textContent='This browser blocks saving. You can still play until you leave. Your island progress stays separate.'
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

const adapter=initial=>({
  name:'portable-adventure',
  setup(builder){
    builder.onLoad({filter:/[\\/]src[\\/]adventure[\\/](app|battle-stage)\.ts$/},({path:file})=>{
      let source=fs.readFileSync(file,'utf8')
      const edit=(hook,replacement)=>{source=replaceOnce(source,hook,replacement)}
      if(path.basename(file)==='app.ts'){
        const marker="if(top===self)location.replace('../#adventure')"
        if(!source.includes(marker))throw Error('Update Adventure startup for standalone use')
        source=source.slice(0,source.indexOf(marker))+`
const portable=createTrialSave(notice,${JSON.stringify(demoKey)})
const returning=portable.load()
init({progress:returning||${JSON.stringify(initial)},roster:${JSON.stringify(demoRoster)},token:'demo',muted:true})
portable.save(state)
const about=document.querySelector<HTMLDialogElement>('#trialAbout')!
about.addEventListener('keydown',e=>e.stopPropagation())
about.querySelector('button')!.onclick=()=>about.close()
if(!returning)about.showModal()
`
        edit("const send=(cmd:any)=>parent.postMessage({type:'wilds-step',token,cmd},location.origin)",
             'const send=(cmd:any)=>portable.save(state)')
        edit("parent.postMessage({type:'wilds-leave',token},location.origin)","about.showModal()")
        edit("round('leave','back','Back to Tidehaven')", "'<button id=\"leave\" class=\"awRound\" aria-label=\"About this demo\">i</button>'")
        edit("parent.postMessage({type:'wilds-nursery',token},location.origin)","map()")
        edit("Hatch more species in the nursery.","Tap a slot, then choose a dragon to swap in.")
        edit("roster.length+' of 50 species'","roster.length+' visiting dragons'")
        edit("return '../lab/bloodline/'+id+'.webp'","return offlineImage('../lab/bloodline/'+id+'.webp')")
      }else{
        edit("image.src='../lab/bloodline/'+id+'.webp'","image.src=offlineImage('../lab/bloodline/'+id+'.webp')")
      }
      return {contents:source,loader:'ts'}
    })
  }
})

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
  const {apply,emberAll,all}=await import('../src/adventure/progress.mjs')
  const seed=await completeWilds(root,demoRoster)
  const initial=apply(seed,{action:'travel',chapter:1},demoRoster)
  if(initial.chapter!==1||all.length!==30||emberAll.length!==30)throw Error('Check the trial itinerary')
  const files=new Set(['wilds.webp','arena.webp','harbour.webp','fleet.webp','kilns.webp','forge.webp','cavern.webp','sky.webp',
    '../mira.webp',...ids.map(id=>'../lab/bloodline/'+id+'.webp')])
  const variables=new Map()
  // Match the regular build's style order even before a PWA rebuild.
  const styles=['map','regions','puzzles','battle'].map(name=>read('../../src/adventure/'+name+'.css')).join('\n')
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
    bundle:true,format:'iife',write:false,minify:true,target:'es2020',plugins:[adapter(initial),adventureActors]})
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
  html=html.replace(/<title>[^<]*<\/title>/,'<title>Dragon Isles 11.1 · Emberfall · Offline demo</title>')
    .replace(/<link rel="preload"[^>]+>/g,'')
    .replace(/<img\b([^>]*?) src="([^"]+\.webp)"/g,(match,attrs,file)=>{
      files.add(file)
      return '<img'+attrs+' data-offline-src="'+file+'"'
    })
  edit('<head>',`<head>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src blob: data:; base-uri 'none'; form-action 'none'">`)
  edit('href="../icon-192.png"','href="data:image/png;base64,'+bytes('../icon-192.png')+'"')
  // The map's return control reopens the demo explanation. The trial
  // has no nursery, and its seven visitors fit in two rows.
  const portableCSS=`
#nursery{display:none!important}
.aw #leave{font:italic 900 24px Georgia,serif}
#trialAbout{width:min(370px,91vw);max-width:none;max-height:90dvh;margin:auto;padding:0;border:2px solid #ffdb84;border-radius:24px;color:#fff7d4;background:linear-gradient(165deg,#144967,#181d41);box-shadow:0 6px 0 #0c173a,0 15px 55px #06153299}
#trialAbout::backdrop{background:#041d39b5}
#trialAbout img{display:block;width:100%;height:clamp(88px,19vh,156px);object-fit:cover;object-position:50% 20%}
#trialAbout section{padding:18px 20px 20px;text-align:center}
#trialAbout small{color:#ffda79;text-transform:uppercase;letter-spacing:1.4px;font:900 11px system-ui,sans-serif}
#trialAbout h1{margin:4px 0 10px;font:900 29px/1.1 Georgia,serif;text-shadow:0 2px #081b31}
#trialAbout p{color:#f4fbff;font:600 14px/1.45 system-ui,sans-serif}
#trialAbout p+p{margin:9px 0 16px;color:#b9ebff;font-size:13px}
#trialAbout button{border-radius:16px;width:100%;padding:8px;background:linear-gradient(#ffeb86,#ffbc41 48%,#ff9931);border:2px solid #ffef99;box-shadow:0 3px 0 #9e471b;color:#592603;text-shadow:0 1px #ffe69a;font:900 15px system-ui,sans-serif}
@media(orientation:landscape) and (max-height:480px){
 #trialAbout[open]{display:grid;grid-template-columns:33% 1fr;width:min(570px,92vw)}
 #trialAbout img{height:100%;min-height:0;object-position:62% 50%}
 #trialAbout section{padding:12px 17px 15px}
 #trialAbout h1{font-size:24px}
 #trialAbout p{font-size:13px}
}

.awTeam .awRoster{grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;max-height:none}
.awTeam footer #backMap{flex:1}
@media(max-width:359px){.awTeam .awRoster b{font-size:10px}}
`
  edit('<link rel="stylesheet" href="adventure.css">','<style>'+css+'\n'+portableCSS+'</style>')
  edit('<body>',`<body><dialog id="trialAbout" aria-labelledby="trialTitle">
<img alt="" data-offline-src="harbour.webp">
<section><small>Dragon Isles 11.1 · Offline demo</small><h1 id="trialTitle">Emberfall</h1>
<p>Start with seven dragons and all 15 Emerald Wilds story chapters complete. Revisit them from the world map.</p>
<p id="trialSaving">This demo saves in your browser when storage is available. Your island progress stays separate.</p>
<button type="button" autofocus>Explore the map</button></section></dialog>`)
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
module.exports={completeWilds,demoRoster,demoKey,output}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1})
