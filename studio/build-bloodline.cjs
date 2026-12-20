// Render each named dragon exactly as its fixed species page describes it.
const fs=require('node:fs')
const path=require('node:path')
const {build}=require('esbuild')
const out='docs/lab/bloodline'
process.chdir(path.resolve(__dirname,'..'))

async function art(){
 const code=await build({stdin:{contents:"export * from './src/lab/bloodline/scene'; export * from './src/lab/bloodline/spec'",resolveDir:'.'},bundle:true,format:'iife',globalName:'Art',write:false})
 const b=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{
   const page=await b.newPage()
   page.on('console',e=>{if(e.type()==='error')console.log(e.text())})
   await page.addScriptTag({content:code.outputFiles[0].text})
   const ids=await page.evaluate(()=>{
     window.canvas=document.createElement('canvas')
     window.stage=Art.createStage(canvas,true)
     window.portraits=document.createElement('canvas')
     portraits.width=Art.ids.length*144;portraits.height=144
     return Art.ids
   })
   for(const id of ids){
     const data=await page.evaluate(id=>{
       const size=420
       stage.resize(size,size)
       stage.select(id)
       stage.draw()
       const shot=document.createElement('canvas')
       shot.width=shot.height=size
       const pen=shot.getContext('2d',{willReadFrequently:true})
       pen.drawImage(canvas,0,0)
       const pixels=pen.getImageData(0,0,size,size).data
       let used=0,edge=0
       for(let i=0;i<size*size;i++)if(pixels[i*4+3]>160){
         used++
         if(i%size<2||i%size>=size-2||i<size*2||i>=size*(size-2))edge++
       }
       if(used<.1*size*size||edge)throw Error([id,used,edge].join(' '))
       stage.draw('idle',0,33,7,1.05,true)
       portraits.getContext('2d').drawImage(canvas,Art.ids.indexOf(id)*144,0,144,144)
       return shot.toDataURL('image/webp',.95).split(',')[1]
     },id)
     fs.writeFileSync(out+'/'+id+'.webp',Buffer.from(data,'base64'))
     console.log(id,'verified')
   }
   const strip=await page.evaluate(()=>portraits.toDataURL('image/webp',.94).split(',')[1])
   fs.writeFileSync(out+'/faces.webp',Buffer.from(strip,'base64'))
 }finally{await b.close()}
}

async function main(){
 const check=process.argv.includes('--check')
 if(!check&&!process.argv.includes('--live'))await art()
 if(process.argv.includes('--art'))return
 const bundle=await build({write:!check,entryPoints:['src/lab/bloodline/app.ts'],target:'es2020',bundle:true,minify:true,
   splitting:true,format:'esm',outdir:out,outExtension:{'.js':'.mjs'},chunkNames:'[name]'})
 if(check)for(const file of bundle.outputFiles){
   if(!fs.readFileSync(file.path).equals(file.contents))throw Error('Stale book file '+file.path)
 }
 require('./bloodline-cache.cjs').refresh(check)
}
main().catch(e=>{console.error(e);process.exitCode=1})
