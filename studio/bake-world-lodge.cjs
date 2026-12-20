// Bake the movable Keeper's lodge without changing the island terrain.
const {build}=require('esbuild')
const {chromium}=require('playwright')
const path=require('node:path')
const fs=require('node:fs/promises')

async function main(){
 const root=path.resolve(__dirname,'..')
 const code=await build({absWorkingDir:root,entryPoints:['src/world/lodge.ts'],bundle:true,format:'iife',globalName:'model',write:false})
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{
   const page=await browser.newPage()
   await page.addScriptTag({content:code.outputFiles[0].text})
   const data=await page.evaluate(()=>model.bakeLodge())
   if(!data.startsWith('data:image/webp;base64,'))throw Error('Lodge requires WebP support')
   const bytes=Buffer.from(data.split(',')[1],'base64')
   await fs.mkdir(path.join(root,'docs/world'),{recursive:true})
   await fs.writeFile(path.join(root,'docs/world/lodge.webp'),bytes)
   console.log('Keeper’s lodge · 384 × 384 · ground centre 192,288 · '+bytes.length+' bytes')
 }finally{await browser.close()}
}
main().catch(error=>{console.error(error);process.exitCode=1})
