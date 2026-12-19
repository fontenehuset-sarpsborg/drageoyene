import test from 'node:test'
import assert from 'node:assert/strict'
import {lineage,lineageView} from '../docs/lineage.mjs'
import {newSave,startWild,hatch,rename,genes} from '../docs/game.mjs'

const hour=3600000
function render(s,id,page=0){
 return lineageView(s,id,page,{
   btn:(label,action,cls,disabled)=>'<button data-action="'+action+'" class="'+cls+'"'+(disabled?' disabled':'')+'>'+label+'</button>',
   dragonArt:id=>'<canvas data-dragon="'+id+'"></canvas>',
   nameOf:id=>genes(s,id).name.replaceAll('&','&amp;'),
   emblem:index=>'<i>'+index+'</i>'
 })
}

test('Founders, legacy Selective hatchlings and unowned entries',()=>{
 const s=newSave()
 const root=render(s,'ember')
 assert.match(root,/Founder · No parents/)
 assert.match(root,/No offspring yet/)
 assert.doesNotMatch(root,/<path /)
 assert.equal(lineage(s,'sunroot'),null)
 assert.doesNotMatch(render(s,'sunroot'),/data-action|canvas/)
 s.hatched=['sunroot']
 assert.deepEqual(lineage(s,'sunroot').parents,['ember','fern'])
 assert.deepEqual(lineage(s,'ember').children,['sunroot'])
 const child=render(s,'sunroot')
 assert.match(child,/lineage:ember/)
 assert.match(child,/lineage:fern/)
 assert.match(child,/genes:sunroot/)
 assert.match(child,/Selective/)
})

test('Wild records connect three generations by individual ID after hatch and reload',()=>{
 const s=newSave()
 let now=0
 for(const parents of [['ember','brook'],['ember~1','fern'],['ember~2','brook']]){
   assert.ok(startWild(s,parents,now,()=>0))
   const id=s.egg
   assert.equal(lineage(s,id),null)
   assert.ok(!lineage(s,parents[0]).children.includes(id))
   assert.ok(hatch(s,id,now+=hour))
   assert.ok(rename(s,id,'Same & same'))
 }
 const save=JSON.parse(JSON.stringify(s)),before=JSON.stringify(save)
 const branch=lineage(save,'ember~2')
 assert.deepEqual(branch.parents,['ember~1','fern'])
 assert.deepEqual(branch.children,['ember~3'])
 assert.deepEqual(lineage(save,'ember').children,['ember~1'])
 const html=render(save,'ember~2')
 assert.equal(html.match(/Same &amp; same/g).length,3)
 assert.equal(html.match(/Wild · /g).length,3)
 assert.match(html,/data-action="lineage:ember~1"/)
 assert.match(html,/data-action="lineage:ember~3"/)
 assert.match(html,/data-action="genes:ember~2"/)
 assert.match(html,/>ember~2</)
 assert.equal(JSON.stringify(save),before)
})

test('Unavailable relatives and self-links never appear as selectable parents',()=>{
 const s=newSave()
 s.hatched=['ember~1']
 s.genes={'ember~1':{tier:0,parents:['ember','kite']}}
 assert.deepEqual(lineage(s,'ember~1').parents,['ember'])
 assert.doesNotMatch(render(s,'ember~1'),/lineage:kite/)
 s.genes['ember~1'].parents=['ember~1','kite']
 assert.match(render(s,'ember~1'),/No known parents/)
 assert.doesNotMatch(render(s,'ember~1'),/lineage:ember~1/)
})

test('Hundreds of offspring page without mounting the whole family',()=>{
 const s=newSave()
 s.hatched=['sunroot']
 s.genes={}
 for(let i=1;i<=501;i++){
   const id='sunroot~'+i
   s.hatched.push(id)
   s.genes[id]={tier:2,parents:['sunroot','brook']}
 }
 const tree=lineage(s,'sunroot',-1)
 assert.equal(tree.count,501)
 assert.equal(tree.pages,251)
 assert.deepEqual(tree.children,['sunroot~501','sunroot~500'])
 assert.deepEqual(lineage(s,'sunroot',1).children,['sunroot~499','sunroot~498'])
 assert.deepEqual(lineage(s,'sunroot',1000).children,['sunroot~1'])
 assert.equal(lineage(s,'sunroot','80').page,80)
 assert.equal(lineage(s,'sunroot','sunroot~1').page,250)
 assert.equal(lineage(s,'sunroot','sunroot~498').page,1)
 assert.equal(lineage(s,'sunroot','ember').page,0)
 assert.match(render(s,'sunroot','sunroot~1'),/lineage:sunroot~1"/)
 const first=render(s,'sunroot'),last=render(s,'sunroot',250)
 assert.equal(first.match(/<canvas /g).length,5)
 assert.equal(last.match(/<canvas /g).length,4)
 assert.match(first,/lineagePage:1"/)
 assert.match(last,/lineagePage:249"/)
 assert.match(last,/lineagePage:251"[^>]+ disabled/)
 assert.doesNotMatch(first,/lineage:sunroot~1"/)
 assert.match(last,/lineage:sunroot~1"/)
})
