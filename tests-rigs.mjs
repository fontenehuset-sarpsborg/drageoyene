// Check all bind poses and animated transforms without a browser or GPU.
import {build} from 'esbuild'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {portraits} from './docs/atlas.mjs'
const result=await build({entryPoints:['src/armature.ts'],bundle:true,format:'esm',platform:'node',write:false})
const {rig}=await import('data:text/javascript;base64,'+Buffer.from(result.outputFiles[0].contents).toString('base64'))
globalThis.document={createElement:()=>({getContext:()=>({drawImage(){}})})}
for(const [id,rect] of Object.entries(portraits))test(id+' skin and animation',()=>{
 const {mesh,pose,dispose}=rig(id,{},rect,0)
 const {skinIndex,skinWeight}=mesh.geometry.attributes
 assert.equal(mesh.skeleton.bones.length,9)
 for(let i=0;i<skinWeight.count;i++){
  let sum=0
  for(let j=0;j<4;j++){
   assert.ok(skinIndex.array[4*i+j]<9)
   sum+=skinWeight.array[4*i+j]
  }
  assert.ok(Math.abs(sum-1)<1e-5)
 }
 const matrices=[]
 for(const [t,m] of [[0,'idle'],[.35,'strike'],[.52,'flight']]){
  pose(t,m);mesh.updateMatrixWorld(true);mesh.skeleton.update()
  const data=Array.from(mesh.skeleton.boneMatrices)
  assert.ok(data.every(Number.isFinite));matrices.push(data)
 }
 assert.notDeepEqual(matrices[0],matrices[1])
 assert.notDeepEqual(matrices[1],matrices[2])
 dispose()
})
