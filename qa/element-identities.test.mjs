import {test} from 'node:test'
import assert from 'node:assert/strict'
import {ids} from '../docs/development-center/production/element-balance.mjs'
import {looks,sketch} from '../docs/development-center/production/element-identities.mjs'

test('each element has a full visual vocabulary, with a readable silhouette and named colours',()=>{
  assert.deepEqual(Object.keys(looks),ids)
  for(const field of ['head','body','back','wing','tail','motion','effect','rest','hornPath','wingPath','tailPath']){
    const fields=ids.map(id=>looks[id][field])
    assert.ok(fields.every(v=>typeof v==='string'&&v.length>10),field)
    assert.equal(new Set(fields).size,18,field)
  }
  for(const id of ids){
    const single=sketch(id)
    assert.equal(single.defense,id)
    assert.equal(single.head,looks[id].head)
    assert.equal(single.wing,looks[id].wing)
    assert.equal(single.palette.length,3)
    for(const [label,color] of single.palette){
      assert.ok(label.length>2)
      assert.match(color,/^#[0-9a-f]{6}$/)
    }
  }
})

test('visual order changes the design while 171 unique defenses stay unordered',()=>{
  const art=new Set(),defense=new Set()
  for(const first of ids){
    for(const second of ['',...ids.filter(id=>id!==first)]){
      const s=sketch(first,second)
      art.add([s.hornPath,s.wingPath,s.tailPath,...s.palette.flat()].join('|'))
      defense.add(s.defense)
      assert.equal(s.classic,[first,second].every(id=>['','steam','fire'].includes(id)))
      if(second)assert.equal(s.defense,sketch(second,first).defense)
    }
  }
  assert.equal(art.size,324)
  assert.equal(defense.size,171)
  assert.notEqual(sketch('fire','steam').body,sketch('fire').body)
  assert.throws(()=>sketch('fire','fire'))
  assert.throws(()=>sketch('other'))
  assert.throws(()=>sketch('fire','other'))
})
