// Rebuild the terrain independently of dragon animation. Fixed orthographic
// camera, so even devices without WebGL can visit the same island.
const {build}=require('esbuild')
const {chromium}=require('playwright')
const fs=require('node:fs/promises')
const path=require('node:path')
async function main(){
 const root=path.resolve(__dirname,'..')
 const bundle=await build({absWorkingDir:root,entryPoints:['src/world/model.ts'],bundle:true,format:'iife',globalName:'island',write:false})
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--enable-unsafe-swiftshader']})
 try{
   const page=await browser.newPage()
   page.on('console',m=>console.log(m.text().slice(0,120)))
   await page.addScriptTag({content:bundle.outputFiles[0].text})
   const data=await page.evaluate(()=>island.bake())
   await fs.mkdir(path.join(root,'docs/world'),{recursive:true})
   await fs.writeFile(path.join(root,'docs/world/cay.webp'),Buffer.from(data,'base64'))
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
