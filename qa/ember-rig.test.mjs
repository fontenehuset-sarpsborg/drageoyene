import {build} from 'esbuild'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DURATION} from '../docs/lab/motion.mjs'
const code=await build({entryPoints:['src/lab/emberlab/model.ts'],platform:'node',bundle:true,write:false,format:'cjs'})
const mod={exports:{}}
new Function('module',code.outputFiles[0].text)(mod)
const {makeEmbertail}=mod.exports
for(const small of [true,false]){
 test('Embertail '+(small?'battle':'studio')+' rig holds together through all four actions',t=>{
  const {root,pose,mouth,fire}=makeEmbertail(small)
  const bones=[]
  let triangles=0
  root.traverse(node=>{
    if(!node.isMesh)return
    bones.push(node)
    const {index,attributes:{normal,position,color}}=node.geometry
    triangles+=(index?.count??position.count)/3
    for(const attr of [position,normal,color]){
      assert.equal(attr.count,position.count)
      assert.ok(attr.array.every(Number.isFinite))
    }
  })
  t.diagnostic(triangles+' triangles in '+bones.length+' batches')
  assert.ok(bones.length<48)
  assert.ok(triangles<(small?36000:92000))
  for(const [mode,duration] of Object.entries(DURATION)){
    let first,delta=0,wrapError=0
    for(let i=0;i<=36;i++){
      const p=i/36
      pose(mode,p*duration,p)
      root.updateMatrixWorld(true)
      const values=bones.flatMap(o=>o.matrixWorld.toArray())
      assert.ok(values.every(Number.isFinite))
      if(!i)first=values
      const distance=Math.max(...values.map((x,k)=>Math.abs(x-first[k])))
      delta=Math.max(distance,delta)
      wrapError=distance
      assert.ok(mouth.matrixWorld.elements[12]>2.4,mode+' muzzle')
      assert.ok(fire.matrixWorld.elements[12]<-1.25,mode+' flame')
    }
    assert.ok(delta>.01,mode+' static')
    assert.ok(wrapError<1e-5,mode+' loop discontinuity '+wrapError)
  }
 })
}
