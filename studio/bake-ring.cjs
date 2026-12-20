// Render the floating compass court once for the combat stage and fallback.
// CHROMIUM_PATH=/usr/bin/chromium node studio/bake-ring.cjs
const path = require('node:path')
const fs = require('node:fs/promises')
const { build } = require('esbuild')
const { chromium } = require('playwright')

const root = path.resolve(__dirname, '..')
async function bake(){
  const bundle = await build({
    absWorkingDir: root, write: false, bundle: true, target: 'es2020', format: 'iife',
    globalName: 'Court',
    stdin:{contents:"export * as THREE from 'three'; export {makeRing} from './src/lab/ring'",resolveDir:root}
  })
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,
    args:['--no-sandbox','--enable-unsafe-swiftshader']})
  try {
    const page=await browser.newPage()
    page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
    await page.addScriptTag({content:bundle.outputFiles[0].text})
    const {data,pad,triangles} = await page.evaluate(async()=>{
      const T = Court.THREE
      const w=1120,h=840,x=560,y=300,unit=w/8.4
      const camera=new T.OrthographicCamera(-x/unit,(w-x)/unit,y/unit,(y-h)/unit,.1,60)
      const pitch=32*Math.PI/180
      camera.position.set(0,30*Math.sin(pitch),30*Math.cos(pitch))
      camera.lookAt(0,0,0)
      const scene=new T.Scene()
      const sun=new T.DirectionalLight(0xffedce,2.18)
      sun.position.set(-6,10,6)
      sun.castShadow=true
      sun.shadow.mapSize.set(2048,2048)
      sun.shadow.normalBias=.012
      sun.shadow.bias=-.0002
      const rim=new T.DirectionalLight(0xffdba1,1.12)
      rim.position.set(4,4,-8)
      scene.add(Court.makeRing(),new T.HemisphereLight(0xfff4ea,0x9eafff,1.8),sun,rim)
      const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
      renderer.setSize(2*w,2*h,false)
      renderer.shadowMap.enabled=true
      renderer.shadowMap.type=T.PCFSoftShadowMap
      renderer.render(scene,camera)
      const canvas=document.createElement('canvas')
      canvas.width=w
      canvas.height=h
      const ctx=canvas.getContext('2d')
      ctx.imageSmoothingQuality='high'
      ctx.drawImage(renderer.domElement,0,0,w,h)
      const pixels=ctx.getImageData(0,0,w,h).data
      const pad=[w,h,w,h]
      for(let i=0;i<pixels.length;i+=4){
        if(pixels[i+3]<2)continue
        const x=i/4%w,y=Math.floor(i/4/w)
        pad[0]=Math.min(pad[0],x)
        pad[1]=Math.min(pad[1],y)
        pad[2]=Math.min(pad[2],w-1-x)
        pad[3]=Math.min(pad[3],h-1-y)
      }
      if(pixels[4*(y*w+x)+3]!==255||Math.min(...pad)===0)throw Error('Clipped or empty ring, LTRB '+pad)
      const result=canvas.toDataURL('image/webp',.94)
      if(!result.startsWith('data:image/webp;'))throw Error('WebP encoder unavailable')
      return {data:result.split(',')[1],pad,triangles:renderer.info.render.triangles}
    })
    const file=Buffer.from(data,'base64')
    await fs.mkdir(path.join(root,'docs/lab/combat'),{recursive:true})
    await fs.writeFile(path.join(root,'docs/lab/combat/ring.webp'),file)
    console.log('ring.webp',file.length,'bytes, minimum padding LTRB',pad,'source triangles',triangles)
  }finally{await browser.close()}
}
bake().catch(error=>{console.error(error);process.exitCode=1})
