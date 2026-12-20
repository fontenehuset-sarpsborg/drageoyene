// Browser round trip of every species in the fixed catalogue.
// Uses the same Three.js loader as the Embertail rig checks.
const {build}=require('esbuild')
const {chromium}=require('playwright')
const path=require('node:path')
const root=path.resolve(__dirname,'..')

async function roundTrip(id){
  const {T,GLTFLoader,makeDragon,getLook,download,DURATION}=window.Atelier
  const {name,tier,mark}=getLook(id)
  function check(ok,msg){
    if(!ok)throw Error(id+' tier '+tier+' '+msg)
  }
  const blob=await download(id)
  const bytes=await blob.arrayBuffer()
  const header=new DataView(bytes)
  check(blob.type==='model/gltf-binary'&&header.getUint32(0,true)===0x46546c67&&
    header.getUint32(4,true)===2&&header.getUint32(8,true)===bytes.byteLength,'invalid GLB')
  const {scene,animations,parser}=await new GLTFLoader().parseAsync(bytes,'')
  check(parser.json.buffers.length===1&&!parser.json.buffers[0].uri&&!parser.json.images,'external dependency')
  const model=makeDragon(id),nodes=[]
  model.root.traverseVisible(node=>nodes.push(node))
  const meta=scene.userData
  check(meta.species===id&&meta.tier===tier&&meta.mark===mark,'catalogue mismatch')
  check(scene.getObjectByName(T.PropertyBinding.sanitizeNodeName(name))?.isBone,'wrong species name')
  const skin=scene.getObjectByProperty('isSkinnedMesh',true)
  check(parser.json.skins.length===1&&skin.skeleton.bones.length===nodes.length,'missing joint')
  check(scene.getObjectByName('Jaw').parent.name==='Head','jaw detached')
  const indexCount=g=>g.index?.count??g.attributes.position.count
  const expected=nodes.reduce((n,node)=>n+(node.isMesh?indexCount(node.geometry):0),0)
  let actualCount=0
  scene.traverse(node=>{
    if(!node.isMesh)return
    check(node.isSkinnedMesh&&node.material.vertexColors,'missing skin or paint')
    actualCount+=indexCount(node.geometry)
  })
  check(expected===actualCount,'missing or duplicated faces')
  const {position,normal,color,skinIndex,skinWeight}=skin.geometry.attributes
  const count=nodes.reduce((n,node)=>n+(node.geometry?.attributes.position.count||0),0)
  check(count===position.count&&color.count===count&&normal.count===count,'missing geometry')
  const zero=new T.Vector3(),ref=new T.Vector3(),actual=new T.Vector3(),samples=[]
  let i=0
  nodes.forEach((node,j)=>{
    if(!node.isMesh)return
    const attrs=node.geometry.attributes
    for(let k=0;k<attrs.position.count;k++,i++){
      check(skinIndex.getX(i)===j&&skinWeight.getX(i)===1,'incorrect joint weight')
      check(Math.abs(actual.fromBufferAttribute(normal,i).length()-1)<.001,'invalid normal')
      if(attrs.color){
        ref.fromBufferAttribute(attrs.color,k).max(zero)
        ref.divideScalar(Math.max(1,ref.x,ref.y,ref.z))
        check(actual.fromBufferAttribute(color,i).distanceTo(ref)<.00002,'color mismatch')
      }
      if(k%47===0||k===attrs.position.count-1)samples.push({i,k,node})
    }
  })
  let error=0
  check(animations.length===Object.keys(DURATION).length,'missing clips')
  for(const [mode,seconds] of Object.entries(DURATION)){
    const clip=animations.find(c=>c.name.toLowerCase()===mode)
    check(clip?.validate()&&Math.abs(clip.duration-seconds)<.00001,mode+' duration')
    for(const track of clip.tracks){
      check(scene.getObjectByName(track.name.split('.')[0])?.isBone,'orphan track '+track.name)
      const values=track.values
      check(values.every(Number.isFinite),mode+' invalid key')
      const n=track.getValueSize()
      for(let k=0;k<n;k++)check(Math.abs(values[k]-values.at(k-n))<.00001,mode+' broken loop '+track.name)
    }
    const mixer=new T.AnimationMixer(scene)
    const action=mixer.clipAction(clip)
    action.setLoop(T.LoopOnce,1)
    action.clampWhenFinished=true
    action.play()
    const steps=Math.ceil(seconds*30)
    for(const t of [0,.26,.62,.78,1]){
      const phase=Math.round(t*steps)/steps
      model.pose(mode,seconds*phase,phase)
      model.root.updateMatrixWorld(true)
      mixer.setTime(phase*clip.duration)
      scene.updateMatrixWorld(true)
      for(const {i,k,node} of samples){
        ref.fromBufferAttribute(node.geometry.attributes.position,k).applyMatrix4(node.matrixWorld)
        skin.getVertexPosition(i,actual).applyMatrix4(skin.matrixWorld)
        error=Math.max(error,actual.distanceTo(ref))
      }
    }
    mixer.stopAllAction()
  }
  check(error<.0001,'pose mismatch '+error)
  return {error,bytes:bytes.byteLength}
}

async function runBloodlineGLB(browser){
  const code=await build({
    absWorkingDir:root,write:false,bundle:true,format:'iife',globalName:'Atelier',target:'es2020',
    stdin:{resolveDir:root,contents:`
      export * as T from 'three'
      export {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
      export {download} from './src/lab/bloodline/download'
      export {makeDragon} from './src/lab/bloodline/dragon'
      export {ids,getLook} from './src/lab/bloodline/spec'
      export {DURATION} from './docs/lab/motion.mjs'
    `}
  })
  const page=await browser.newPage()
  try{
    await page.addScriptTag({content:code.outputFiles[0].text})
    const ids=await page.evaluate(()=>Atelier.ids)
    if(ids.length!==50||new Set(ids).size!==50||ids.at(-1)!=='solstice')throw Error('Expected all 50 issued species through Solstice')
    let maxBytes=0,maxError=0
    for(const id of ids){
      const {bytes,error}=await page.evaluate(roundTrip,id)
      maxBytes=Math.max(maxBytes,bytes)
      maxError=Math.max(maxError,error)
    }
    console.log('PASS',ids.length,'animated GLBs in memory. Largest',maxBytes,'bytes, maximum vertex position error',maxError)
  }finally{await page.close()}
}
async function main(){
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
  try{await runBloodlineGLB(browser)}finally{await browser.close()}
}
module.exports={runBloodlineGLB}
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1})
