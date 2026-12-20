import test from 'node:test'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {ids,book} from '../docs/species.mjs'
import {DURATION} from '../docs/lab/motion.mjs'

// Exercise the actual Three.js meshes and arena packer without a GPU.
const code=await build({
  stdin:{resolveDir:process.cwd(),contents:`
    export {Vector3,Box3} from 'three'
    export {bodyPlanFor} from './src/lab/bloodline/anatomy'
    export {makeDragon} from './src/lab/bloodline/dragon'
    export {bookSpread,BOOK_WIDTH} from './src/lab/bloodline/scene'
    export {hatchling} from './src/world/hatchling'
    export {pack,ACTOR_PART_LIMIT} from './src/lab/arena/actors'
  `},
  platform:'node',bundle:true,write:false,format:'cjs'
})
const mod={exports:{}}
new Function('module',code.outputFiles[0].text)(mod)
const {Vector3,Box3,bodyPlanFor,makeDragon,bookSpread,BOOK_WIDTH,hatchling,pack,ACTOR_PART_LIMIT}=mod.exports
const examples={
  ember:{plan:'classic',paws:4,parts:['Breast and neck','Right wing','Left wing']},
  hook:{plan:'wyvern',paws:2,parts:['Right forewing','Left forewing']},
  ribbon:{plan:'serpent',paws:0,parts:['Coiled body','Serpentine neck','Serpentine tail','Sail R','Sail L']}
}

function meshes(root){
  const parts=[]
  root.traverseVisible(node=>{if(node.isMesh)parts.push(node)})
  return parts
}

// Walk only visible vertices. Hidden classic limbs must never affect framing.
function vertices(visible,visit){
  const point=new Vector3()
  for(const m of visible){
    const p=m.geometry.attributes.position
    for(let i=0;i<p.count;i++)visit(point.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld))
  }
}

test('The two new silhouettes still resolve the original pages and families',()=>{
  assert.deepEqual([book.ribbon.no,...book.ribbon.parents],[28,'ember','kite'])
  assert.deepEqual([book.hook.no,...book.hook.parents],[44,'ribbon','squall'])
  for(const bad of ['__proto__','constructor','unknown'])assert.throws(()=>bodyPlanFor(bad),RangeError)
  for(const stage of [-1,.5,3,NaN])assert.throws(()=>makeDragon('hook',false,stage),RangeError)
})

test('Every species in the book fits the packed Adventure actor',t=>{
  let peak=0
  for(const id of ids){
    assert.equal(bodyPlanFor(id),examples[id]?.plan??'classic',id)
    const actor=pack(id)
    const {position,color,normal,pivot}=actor.geo.attributes
    assert.ok(position.count>0,id)
    for(const attr of [position,normal,color,pivot]){
      assert.equal(attr.count,position.count,id)
      assert.ok(attr.array.every(Number.isFinite),id)
    }
    let parts=0
    for(let i=0;i<pivot.count;i++)parts=Math.max(parts,1+pivot.getX(i))
    assert.ok(parts<=ACTOR_PART_LIMIT,id+' exceeds the shader palette')
    peak=Math.max(peak,parts)
    const joints=new Float32Array(ACTOR_PART_LIMIT*16)
    for(const [pose,p] of [['idle',0],['strike',.6]]){
      joints.fill(NaN)
      const muzzle=actor.pose({id,pose,p},joints,new Vector3())
      assert.ok(joints.subarray(0,parts*16).every(Number.isFinite),id+' unset joint')
      assert.ok(muzzle.toArray().every(Number.isFinite)&&muzzle.x>0,id+' breath socket')
    }
    actor.geo.dispose()
  }
  t.diagnostic(ids.length+' species, peak '+peak+' of '+ACTOR_PART_LIMIT+' joints')
})

for(const [id,{plan,paws,parts}] of Object.entries(examples)){
  test(plan+' preserves anatomy and growth through the nursery greeting',()=>{
    let headRatio=Infinity
    for(const stage of [0,1,2]){
      const rig=hatchling(id,stage)
      const label=id+' stage '+stage
      assert.equal(rig.look.name,book[id].name,label)
      const visible=meshes(rig.root)
      const feet=visible.filter(m=>m.name.endsWith(' paw'))
      assert.equal(feet.length,paws,label)
      if(plan==='wyvern')assert.ok(feet.every(m=>m.name.startsWith('Hind ')),label)
      for(const name of parts)assert.ok(visible.some(m=>m.name===name),label+' missing '+name)
      function pose(time,age){
        rig.pose(time,age)
        rig.root.updateMatrixWorld(true)
        return visible.flatMap(m=>m.matrixWorld.elements)
      }
      const rest=pose(0,2)
      const bounds=new Box3()
      vertices(visible,v=>bounds.expandByPoint(v))
      const size=bounds.getSize(new Vector3())
      assert.ok(size.toArray().every(v=>Number.isFinite(v)&&v>0),label)
      assert.ok(Math.abs(bounds.min.y)<.05,label+' floor '+bounds.min.y)
      const head=new Box3().setFromObject(rig.root.getObjectByName('Head'),true)
      const ratio=head.getSize(new Vector3()).x/size.x
      assert.ok(ratio<headRatio,label+' should have a proportionately smaller face')
      headRatio=ratio
      const jump=pose(.43,.43)
      assert.ok(jump.every(Number.isFinite),label)
      assert.ok(rig.root.position.y>.1,label+' greeting did not leave the ground')
      assert.deepEqual(pose(0,2),rest,label+' greeting drift')
    }
  })

  test(plan+' fits the unzoomed book throughout a full turn in flight',()=>{
    const rig=makeDragon(id),visible=meshes(rig.root)
    const radius=BOOK_WIDTH*bookSpread(rig.family,'flight')/2
    // The horizontal projection at any yaw is bounded by the radius in XZ.
    // 5/12 catches Galehook's maximum reach when facing the camera.
    for(let i=0;i<24;i++){
      const p=i/24
      rig.pose('flight',p*DURATION.flight,p)
      rig.root.updateMatrixWorld(true)
      let reach2=0
      vertices(visible,v=>{reach2=Math.max(reach2,v.x*v.x+v.z*v.z)})
      assert.ok(reach2<radius*radius,id+' clipped at flight phase '+p)
    }
  })

  test(plan+' keeps the jaw, tail light and animated meshes attached in both detail levels',()=>{
    for(const small of [true,false]){
      const {root,pose,mouth,fire}=makeDragon(id,small)
      assert.equal(root.name,book[id].name,id)
      const jaw=root.getObjectByName('Jaw')
      assert.equal(mouth.parent,root.getObjectByName('Head'))
      assert.equal(jaw.parent,mouth.parent)
      assert.ok(root.getObjectById(fire.id),id+' detached tail light')
      const visible=meshes(root)
      function sample(mode,p){
        pose(mode,DURATION[mode]*p,p)
        root.updateMatrixWorld(true)
        const values=[...visible,mouth,fire].flatMap(node=>node.matrixWorld.elements)
        assert.ok(values.every(Number.isFinite),id+' '+mode)
        return values
      }
      for(const mode of Object.keys(DURATION)){
        const start=sample(mode,0),closed=jaw.rotation.z
        const middle=sample(mode,.6)
        assert.ok(middle.some((v,i)=>Math.abs(v-start[i])>.01),id+' static '+mode)
        if(mode==='strike')assert.ok(jaw.rotation.z<closed-.1,id+' jaw remains closed')
        const end=sample(mode,1)
        assert.ok(end.every((v,i)=>Math.abs(v-start[i])<1e-6),id+' broken '+mode+' loop')
        assert.deepEqual(sample(mode,.6),middle,id+' '+mode+' accumulates transforms')
      }
    }
  })
}
