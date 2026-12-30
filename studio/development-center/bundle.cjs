// Bundle the portal's 3D views. --thumbs also renders the part and building
// pictures and needs Playwright. --check fails when a bundle is stale.
const fs=require('node:fs'),path=require('node:path')
const {createHash}=require('node:crypto')
const {build}=require('esbuild')
const classic=require('./classic.cjs')
const {engine,fight}=require('./combat-engine.cjs')
process.chdir(path.resolve(__dirname,'../..'))
const out='docs/development-center/build',draco='node_modules/three/examples/jsm/libs/draco/gltf/draco_decoder.js'
async function main(){
  const check=process.argv.includes('--check')
  // Resolve Three from the root even when production has its own node_modules.
  const made=await build({alias:{three:'three'},entryPoints:{viewer:'src/devcenter/viewer.ts',office:'src/devcenter/office.ts',...classic.entries},outdir:out,bundle:true,minify:true,splitting:true,format:'esm',target:'es2020',write:false,
    outExtension:{'.js':'.mjs'},chunkNames:'[name]-[hash]',legalComments:'none'})
  // The combat lab: the game's rules as a factory, and the arena around them.
  const root=process.cwd(),screen=await fight(root)
  const combat=[['build/rules.mjs',await engine(root)],['combat/fight.mjs',screen.code],['combat/index.html',screen.html]].map(([f,text])=>['docs/development-center/'+f,text])
  const frames=classic.shells(out)
  const names=[...made.outputFiles.map(f=>path.basename(f.path)),'rules.mjs','classic-model.mjs'].sort()
  if(check){
    const have=fs.readdirSync(out).filter(f=>f.endsWith('.mjs')).sort()
    if(names.join()!==have.join()||made.outputFiles.some(f=>!fs.readFileSync(f.path).equals(f.contents)))throw Error('Stale viewer. Run npm run devcenter.')
    if(!fs.existsSync(out+'/draco/draco_decoder.js')||!fs.readFileSync(out+'/draco/draco_decoder.js').equals(fs.readFileSync(draco)))throw Error('Stale model decoder. Run npm run devcenter.')
    for(const [f,text] of combat)if(fs.readFileSync(f,'utf8')!==text)throw Error('Stale combat lab. Run npm run devcenter.')
    for(const [file,text] of frames)if(fs.readFileSync(file,'utf8')!==text)throw Error('Stale Classic views. Run npm run devcenter.')
    release(true)
    return
  }
  fs.mkdirSync(out+'/draco',{recursive:true});fs.copyFileSync(draco,out+'/draco/draco_decoder.js')
  for(const f of fs.readdirSync(out))if(f.endsWith('.mjs'))fs.unlinkSync(path.join(out,f))
  for(const f of made.outputFiles)fs.writeFileSync(f.path,f.contents)
  for(const [f,text] of [...combat,...frames])fs.writeFileSync(f,text)
  if(process.argv.includes('--thumbs'))await thumbs()
  release(false)
}
// A published shell fingerprint, not a GitHub commit: Pages can lag main.
// The index and the marker agree on the exact content, without recursive hashing.
function release(check){
  const root='docs/development-center',page=root+'/index.html',marker=root+'/release.json'
  const files=fs.readdirSync(root,{recursive:true}).map(f=>String(f).replaceAll('\\','/')).filter(f=>/\.(mjs|js|css|html|json|webmanifest|png|webp)$/.test(f)&&f!=='release.json'&&fs.statSync(path.join(root,f)).isFile()).sort()
  const hash=createHash('sha256')
  const stamp=/<meta name="studio-release" content="[a-f0-9]{16}">/
  const html=fs.readFileSync(page,'utf8')
  if(!stamp.test(html))throw Error('Missing studio release meta')
  for(const f of files)hash.update(f+'\0').update(f==='index.html'?html.replace(stamp,'<meta name="studio-release" content="0000000000000000">'):fs.readFileSync(path.join(root,f))).update('\0')
  const version=hash.digest('hex').slice(0,16),next=JSON.stringify({release:version})+'\n',index=html.replace(stamp,'<meta name="studio-release" content="'+version+'">')
  if(check){
    if(!fs.existsSync(marker)||fs.readFileSync(marker,'utf8')!==next||html!==index)throw Error('Stale studio release. Expected '+version+'. Run npm run devcenter.')
  }else{fs.writeFileSync(marker,next);fs.writeFileSync(page,index)}
}
async function thumbs(){
  const data=JSON.parse(fs.readFileSync('docs/development-center/data.json'))
  const items=[...data.parts.map(p=>({type:'part',id:p.ids[0],kind:p.kind,variant:p.variant,alone:true})),...data.buildings.map(b=>({type:'building',id:b.id,level:b.levels}))]
  const code=await build({entryPoints:['src/devcenter/bench.ts'],bundle:true,format:'iife',globalName:'Bench',write:false})
  const browser=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  try{
    const page=await browser.newPage()
    await page.addScriptTag({content:code.outputFiles[0].text})
    const sheet=await page.evaluate(items=>{
      const size=160,columns=10,canvas=document.createElement('canvas'),bench=Bench.createBench(canvas,true)
      const sheet=document.createElement('canvas');sheet.width=size*columns;sheet.height=size*Math.ceil(items.length/columns)
      const pen=sheet.getContext('2d')
      bench.resize(size*2,size*2,1)
      items.forEach((item,i)=>{
        bench.show(item);bench.draw(item.kind==='wing'?-25:item.kind==='mark'?0:30,item.type==='building'?20:7,1,0)
        pen.drawImage(canvas,i%columns*size,Math.floor(i/columns)*size,size,size)
      })
      return sheet.toDataURL('image/webp',.88).split(',')[1]
    },items)
    fs.writeFileSync('docs/development-center/thumbs.webp',Buffer.from(sheet,'base64'))
    console.log(items.length+' pictures')
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
