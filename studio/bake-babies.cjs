// Render two juvenile ages with the live nursery rig. The four founders have
// no parent recipe and do not consume tiles in either offline portrait atlas.
const fs=require('node:fs/promises')
const path=require('node:path')
const {build}=require('esbuild')
const {chromium}=require('playwright')
const root=path.resolve(__dirname,'..')

async function render({ids,stage}){
  const canvas=document.createElement('canvas'),sheet=document.createElement('canvas')
  const width=256,height=208,columns=8
  sheet.width=width*columns
  sheet.height=height*Math.ceil(ids.length/columns)
  const ctx=sheet.getContext('2d',{willReadFrequently:true})
  ctx.imageSmoothingQuality='high'
  const nursery=Baby.nursery(canvas,true)
  try{
    for(const [i,id] of ids.entries()){
      nursery.select(id,stage)
      nursery.draw(2*width,2*height)
      ctx.drawImage(canvas,i%columns*width,Math.floor(i/columns)*height,width,height)
    }
  }finally{nursery.dispose()}
  const url=sheet.toDataURL('image/webp',.9)
  if(!url.startsWith('data:image/webp'))throw Error('WebP encoder is required')
  const decoded=new Image()
  decoded.src=url
  await decoded.decode()
  ctx.clearRect(0,0,sheet.width,sheet.height)
  ctx.drawImage(decoded,0,0)
  const signatures=new Set()
  let margin=Infinity
  for(const [i,id] of ids.entries()){
    const pixels=ctx.getImageData(i%columns*width,Math.floor(i/columns)*height,width,height).data
    let body=0,signature=0
    for(let j=0;j<width*height;j++){
      if(pixels[j*4+3]<16)continue
      const x=j%width,y=Math.floor(j/width)
      margin=Math.min(margin,x,y,width-x-1,height-y-1)
      signature=Math.imul(signature^pixels[j*4]^j,16777619)
      body++
    }
    if(body<width*height*.17||margin<3||signatures.has(signature))throw Error([id,stage,'area',body,'margin',margin].join(' '))
    signatures.add(signature)
  }
  return {url,margin}
}

async function main(){
  const {ids,book}=await import('../docs/lab/bloodline/book.mjs')
  const children=ids.filter(id=>book[id].parents.length)
  const code=await build({absWorkingDir:root,entryPoints:['src/world/hatchling.ts'],bundle:true,
    target:'es2020',format:'iife',globalName:'Baby',write:false})
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
  const files={}
  try{
    const page=await browser.newPage()
    page.on('console',msg=>{if(msg.type()==='error')console.error(msg.text())})
    await page.addScriptTag({content:code.outputFiles[0].text})
    for(const [stage,file] of ['babies.webp','young.webp'].entries()){
      const {url,margin}=await page.evaluate(render,{ids:children,stage})
      files[file]=Buffer.from(url.split(',')[1],'base64')
      console.log('PASS',children.length,file,files[file].length,'bytes, margin',margin,'px')
    }
  }finally{await browser.close()}
  for(const [name,bytes] of Object.entries(files))await fs.writeFile(path.join(root,'docs/world',name),bytes)
}
main().catch(e=>{console.error(e);process.exitCode=1})
