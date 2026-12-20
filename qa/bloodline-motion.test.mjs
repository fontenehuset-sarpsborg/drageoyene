import test from 'node:test'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {DURATION} from '../docs/lab/motion.mjs'
import {ids} from '../docs/lab/bloodline/book.mjs'

const code=await build({
  stdin:{resolveDir:process.cwd(),contents:`
    export {makeDragon} from './src/lab/bloodline/dragon'
    export {bodyPlanFor} from './src/lab/bloodline/anatomy'
    export {fieldNote} from './src/lab/bloodline/movements'
    export {makeEmbertail} from './src/lab/emberlab/model'
  `},
  platform:'node',bundle:true,write:false,format:'cjs'
})
const mod={exports:{}}
new Function('module',code.outputFiles[0].text)(mod)
const {makeDragon,bodyPlanFor,fieldNote,makeEmbertail}=mod.exports

const joints=['Head','Jaw','Right wing','Left wing','Tail swivel','Wick','Right eyelid','Left eyelid']
const feet=['Front L paw','Front R paw','Hind L paw','Hind R paw']
const read=(rig,names)=>names.flatMap(name=>rig.root.getObjectByName(name).matrixWorld.elements)
const pose=(rig,mode,p,names=joints)=>{
  rig.pose(mode,DURATION[mode]*p,p)
  rig.root.updateMatrixWorld(true)
  return read(rig,names)
}
const error=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])))

test('Field notes describe distinct gestures with no drift, sliding feet or broken loop seams',()=>{
  const embertail=makeEmbertail(),notes=new Set(),motions=new Set()
  for(const id of ids){
    const rig=makeDragon(id),signature=[]
    // The compact rig has no individual gesture. Compare against its own
    // anatomy when the original four-leg reference is no longer applicable.
    const classic=bodyPlanFor(id)==='classic'
    const reference=classic?embertail:makeDragon(id,true)
    const landmarks=classic?joints:['Head','Jaw','Breath socket','Right eyelid','Left eyelid']
    const frame=(actor,mode,p)=>pose(actor,mode,p,landmarks)
    const contacts=[]
    rig.root.traverseVisible(node=>{if(node.name.endsWith(' paw'))contacts.push(node.name)})
    if(classic)assert.deepEqual(contacts.sort(),[...feet].sort(),id)
    const note=fieldNote(id)
    assert.match(note,/^[A-Z].+\.$/,id)
    notes.add(note)
    let peak=0
    for(const mode of Object.keys(DURATION)){
      const first=frame(rig,mode,0)
      assert.deepEqual(first,frame(reference,mode,0),id+' portrait changed')
      const middle=frame(rig,mode,.5)
      for(let i=1;i<20;i++){
        const actual=frame(rig,mode,i/20)
        const base=frame(reference,mode,i/20)
        assert.ok(actual.every(Number.isFinite),id)
        assert.deepEqual(read(rig,contacts),read(reference,contacts),id+' changed the gait')
        if(mode==='idle'){
          peak=Math.max(peak,error(actual,base))
          signature.push(...actual.map(v=>Math.round(v*100)))
        }
      }
      assert.ok(error(frame(rig,mode,1),first)<1e-7,id+' '+mode+' loop')
      assert.deepEqual(frame(rig,mode,.5),middle,id+' depends on playback order')
    }
    assert.ok(peak>.09,id+' needs a visible gesture')
    motions.add(signature.join(','))
  }
  assert.equal(notes.size,ids.length)
  assert.equal(motions.size,ids.length)
})

test('Classic battle and island models keep the exact baked motion on every shared joint',()=>{
  const reference=makeEmbertail(true)
  for(const id of ids.filter(id=>bodyPlanFor(id)==='classic')){
    const rig=makeDragon(id,true)
    for(const mode of Object.keys(DURATION))for(const p of [0,.19,.42,.66,.85,1]){
      assert.deepEqual(pose(rig,mode,p),pose(reference,mode,p),id+' '+mode+' '+p)
    }
  }
})
