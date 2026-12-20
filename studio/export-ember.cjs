// Rebuild the download only after a complete glTF round trip in Chromium.
const fs=require('node:fs/promises')
const path=require('node:path')
const {build}=require('esbuild')
const {chromium}=require('playwright')
const root=path.resolve(__dirname,'..')

async function roundTrip(){
  const {T,GLTFLoader,makeEmbertail,dragonGLB,DURATION}=window.EmberExport
  const bytes=await dragonGLB()
  const {scene,animations}=await new GLTFLoader().parseAsync(bytes,'')
  const model=makeEmbertail(false),nodes=[]
  model.root.traverse(n=>nodes.push(n))
  // The skin shares one vertex buffer across the different painted materials.
  const skin=scene.getObjectByProperty('isSkinnedMesh',true)
  const {position,skinIndex}=skin.geometry.attributes
  const vertexCount=nodes.reduce((sum,n)=>sum+(n.geometry?.attributes.position.count||0),0)
  if(position.count!==vertexCount||skin.skeleton.bones.length!==nodes.length)throw Error('Incomplete rig')
  const localIndex=new Uint32Array(vertexCount),counts=new Uint32Array(nodes.length)
  for(let i=0;i<vertexCount;i++)localIndex[i]=counts[skinIndex.getX(i)]++
  const actual=new T.Vector3(),expected=new T.Vector3()
  const report={}
  for(const clip of animations){
    const mode=clip.name.toLowerCase(),duration=DURATION[mode]
    if(!clip.validate()||!duration||Math.abs(clip.duration-duration)>.00001)throw Error('Invalid clip '+mode)
    const steps=Math.ceil(duration*30)
    const mixer=new T.AnimationMixer(scene)
    const action=mixer.clipAction(clip)
    action.setLoop(T.LoopOnce,1)
    action.clampWhenFinished=true
    action.play()
    let maxError=0
    const box=new T.Box3()
    // Compare all vertices at sampled keys, including the impact and final pose.
    for(const p of [0,.15,.36,.62,.83,1]){
      const phase=Math.round(steps*p)/steps
      model.pose(mode,duration*phase,phase)
      model.root.updateMatrixWorld(true)
      mixer.setTime(phase*clip.duration)
      scene.updateMatrixWorld(true)
      for(let i=0;i<vertexCount;i++){
        const source=nodes[skinIndex.getX(i)]
        expected.fromBufferAttribute(source.geometry.attributes.position,localIndex[i]).applyMatrix4(source.matrixWorld)
        skin.getVertexPosition(i,actual).applyMatrix4(skin.matrixWorld)
        maxError=Math.max(maxError,actual.distanceTo(expected))
        box.expandByPoint(actual)
      }
    }
    mixer.stopAllAction()
    if(!(maxError<.0001))throw Error(mode+' pose error '+maxError)
    report[mode]={maxError,extent:box.getSize(actual).toArray().map(v=>+v.toFixed(3))}
  }
  if(Object.keys(report).length!==Object.keys(DURATION).length)throw Error('Missing animations')
  const encoded=await new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result.split(',')[1])
    reader.onerror=()=>reject(reader.error)
    reader.readAsDataURL(new Blob([bytes]))
  })
  return {encoded,vertexCount,joints:nodes.length,report}
}

async function main(){
  const bundle=await build({
    absWorkingDir:root,write:false,bundle:true,format:'iife',globalName:'EmberExport',target:'es2020',
    stdin:{resolveDir:root,contents:`
      export * as T from 'three'
      export {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
      export {makeEmbertail} from './src/lab/emberlab/model'
      export {dragonGLB} from './src/lab/emberlab/export'
      export {DURATION} from './docs/lab/motion.mjs'
    `}
  })
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']})
  try{
    const page=await browser.newPage()
    page.on('console',msg=>console.log(msg.text()))
    await page.addScriptTag({content:bundle.outputFiles[0].text})
    const {encoded,...stats}=await page.evaluate(roundTrip)
    const bytes=Buffer.from(encoded,'base64')
    const dir=path.join(root,'docs/lab/ember')
    await fs.mkdir(dir,{recursive:true})
    await fs.writeFile(path.join(dir,'Embertail.glb'),bytes)
    console.log('Embertail.glb',bytes.length,'bytes',JSON.stringify(stats,null,2))
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
