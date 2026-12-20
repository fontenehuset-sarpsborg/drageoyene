// Bundle the actual scene and bake an orbit at each held pose. A device
// without WebGL can still inspect all four shapes from 24 directions.
const esbuild=require('esbuild')
const fs=require('node:fs')
const path=require('node:path')
const out='docs/lab/ember'
process.chdir(path.join(__dirname,'..'))
async function main(){
 if(!process.argv.includes('--atlas')){
   await esbuild.build({entryPoints:['src/lab/emberlab/viewer.ts'],bundle:true,format:'esm',
     target:'es2020',minify:true,outfile:out+'/viewer.mjs'})
 }
 if(process.argv.includes('--live'))return
 const code=await esbuild.build({entryPoints:['src/lab/emberlab/studio.ts'],bundle:true,
   format:'iife',globalName:'Art',write:false})
 const browser=await require('playwright').chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{
   const page=await browser.newPage()
   page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
   await page.addScriptTag({content:code.outputFiles[0].text})
   const modes=await page.evaluate(()=>{
     window.model=document.createElement('canvas')
     window.scene=Art.studio(model,true)
     scene.resize(Art.tile,Art.tile,1)
     return Art.modes
   })
   for(const mode of modes){
     const image=await page.evaluate(mode=>{
       const {frameCount,tile,atlasColumns:start,held,startAngle}=Art
       const sheet=document.createElement('canvas')
       sheet.width=start*tile;sheet.height=tile*Math.ceil(frameCount/start)
       const pen=sheet.getContext('2d',{willReadFrequently:true})
       for(let frame=0;frame<frameCount;frame++){
         const x=frame%start*tile,y=Math.floor(frame/start)*tile
         scene.draw(mode,held[mode],startAngle+360*frame/frameCount,7,1,false)
         pen.drawImage(model,x,y)
         const pixels=pen.getImageData(x,y,tile,tile).data
         let filled=0,edge=0
         for(let i=0;i<tile*tile;i++)if(pixels[i*4+3]>124){
           filled++
           if(i%tile<2||i%tile>=tile-2||i<tile*2||i>=tile*(tile-2))edge++
         }
         if(filled<tile*tile*.064||edge)throw Error(mode+' pose '+frame+' has '+filled+' pixels and '+edge+' hits on its edge')
       }
       return sheet.toDataURL('image/webp',.9).split(',')[1]
     },mode)
     fs.writeFileSync(out+'/turn-'+mode+'.webp',Buffer.from(image,'base64'))
     console.log('Embertail',mode,'orbit verified')
   }
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
