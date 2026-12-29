// Run with node --test qa/phone-results.test.mjs. No account or models needed.
import assert from 'node:assert/strict'
import test from 'node:test'
import {measurement,reportOf,versions} from '../docs/development-center/pipeline/classic-proof.mjs'
import {prepareTests,pathFor} from '../docs/development-center/pipeline/phone-results.mjs'
import {archived} from '../docs/development-center/pipeline/history.mjs'
import {families,progress,forStage} from '../docs/development-center/pipeline/milestones.mjs'

function sample(family,at=1000,frames=590){
  const clips=family==='serpent'?['walk','swim','settle']:['walk','flight','landing']
  return {...measurement(clips.map(clip=>
    ({clip,ms:10000,frames,p95:19,worst:36,triangles:24000})),true,family),at}
}
const payload=(family,...reports)=>({schema:1,version:versions[family],family,reports})
const plan=async(local,files={})=>{
  const tree=[]
  const head={files:new Map(Object.keys(files).map(n=>[pathFor(n),n]))}
  const hub={blob:async id=>new Blob([typeof files[id]==='string'?files[id]:JSON.stringify(files[id])])}
  const result=await prepareTests(head,hub,tree,async()=>local)
  return {...result,tree}
}
test('Only confirmed, correctly scoped, numeric mobile evidence can be published',async()=>{
  const valid=sample('classic')
  const invalid=[sample('wyvern'),{...valid,phone:false},{...valid,at:Date.now()+60000},{...valid,clips:valid.clips.slice(0,2)}]
  for(const patch of [{p95:35},{worst:151},{worst:'23'},{triangles:Infinity},{triangles:'1'},{frames:549},{ms:9999},{clip:'landing'}]){
    const row=sample('classic')
    Object.assign(row.clips[0],patch)
    invalid.push(row)
  }
  assert.equal((await plan({classic:invalid})).tree.length,0)
  const row=structuredClone(valid)
  row.extra='private'
  row.clips[1].extra='no'
  const {tree}=await plan({classic:[row,row]})
  assert.equal(tree.length,1)
  assert.equal(tree[0].path,pathFor('classic'))
  assert.deepEqual(JSON.parse(tree[0].content),payload('classic',valid))
  assert.equal(reportOf(row,'wyvern'),null)
})
test('Two devices keep distinct reports and retries do not write again',async()=>{
  const a=sample('wyvern'),b=sample('wyvern',1000,603),c=sample('wyvern',2000)
  const {tree}=await plan({wyvern:[b,a]}, {wyvern:payload('wyvern',a,c)})
  assert.equal(tree.length,1)
  const remote=JSON.parse(tree[0].content)
  assert.equal(remote.reports.length,3)
  assert.deepEqual(remote.reports.at(-1),c)
  const {tests,tree:again}=await plan({wyvern:[b,a]}, {wyvern:remote})
  assert.equal(again.length,0)
  assert.deepEqual(tests.wyvern.latest,c)
})
test('Only a complete Sjøkrone phone run can be shared for this three-age release',async()=>{
  const id='serpent'
  const row=sample(id)
  const models=['adult','baby','young'].map(age=>archived(id,age,'sjokrone').file.sha256.slice(0,8))
  assert.deepEqual(models,['60b074c2','9547e954','fc415d0a'])
  assert.equal(models.includes(forStage(id,'adult').file.sha256.slice(0,8)),false)
  assert.equal(forStage(id,'baby'),undefined)
  assert.equal(forStage(id,'young'),undefined)
  assert.equal(versions[id],'serpent-'+models.join('-')+'-sjokrone-1')
  assert.deepEqual(reportOf(row,id),row)
  const wrong=[{...row,phone:false},{...row,version:'coilback-1'},{...row,clips:sample('classic').clips},
    {...row,clips:[...row.clips].reverse()},sample('classic'),sample('wyvern')]
  for(const change of [{ms:9999},{frames:549},{worst:151},{p95:35},{triangles:0}]){
    const copy=sample(id)
    Object.assign(copy.clips[2],change)
    wrong.push(copy)
  }
  const rejected=await plan({serpent:wrong})
  assert.equal(rejected.tree.length,0)
  assert.equal(rejected.tests.serpent.latest,undefined)
  const {tree}=await plan({serpent:[row,row],wyvern:[row],classic:[row]})
  assert.deepEqual(tree.map(t=>t.path),[pathFor(id)])
  assert.deepEqual(JSON.parse(tree[0].content),payload(id,row))
  const {tests}=await plan({}, {serpent:payload(id,row)})
  assert.deepEqual(tests.serpent.latest,row)
})
test('Unknown or damaged files are preserved and never unlock progress',async()=>{
  const row=sample('classic'),good=payload('classic',row)
  for(const file of ['broken',{}, {...good,schema:2},{...good,model:'other'},{...good,family:'wyvern'},
    payload('classic',{...row,additional:1}),payload('classic',sample('wyvern'))]){
    const {tests,tree,issues}=await plan({classic:[row],wyvern:[sample('wyvern')]},{classic:file})
    assert.equal(issues,1)
    assert.equal(tests.classic.blocked,true)
    assert.ok(!tests.classic.latest)
    assert.deepEqual(tree.map(t=>t.path),[pathFor('wyvern')])
  }
})
test('An accepted phone test only completes the matching asset version',()=>{
  for(const id of Object.keys(versions)){
    const family=families.find(f=>f.id===id)
    const before=progress(family,null,undefined,false)
    const after=progress(family,null,undefined,true)
    if(id==='serpent'){
      assert.equal(before.percent,27)
      assert.deepEqual(after,before,'an archived Sjøkrone result must not count toward Adult A1')
      assert.equal(after.steps.find(s=>s.label==='Sluttkontroll').value,0)
    }else{
      assert.equal(before.percent,98)
      assert.equal(after.percent,100)
    }
    for(const stage of family.stages){
      const current=[{architecture:id,variant:'base',stage,file:{sha256:'changed'},clips:Array.from({length:11},(_,i)=>({name:String(i)}))}]
      assert.ok(progress(family,{current},undefined,true).percent<100)
    }
  }
})
test('An inaccessible blob does not replace the file or obstruct the other family',async()=>{
  const head={files:new Map([[pathFor('classic'),'gone']])}
  const tree=[]
  const missing=status=>({blob:async()=>{throw Object.assign(new Error('fetch failed'),{status})}})
  const read=async()=>({classic:[sample('classic')],wyvern:[sample('wyvern')]})
  const {issues}=await prepareTests(head,missing(404),tree,read)
  assert.equal(issues,1)
  assert.deepEqual(tree.map(e=>e.path),[pathFor('wyvern')])
  await assert.rejects(prepareTests(head,missing(429),[],read),{status:429})
})
