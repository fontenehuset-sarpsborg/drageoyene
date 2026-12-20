import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {layout} from '../docs/lab/arena/layout.mjs'
import {atlas} from '../docs/lab/arena/poses.mjs'
import {ids} from '../docs/lab/arena/rules.mjs'
import {buildArena} from '../studio/build-arena.cjs'
import {frameMonitor} from '../src/lab/arena/pacing.mjs'

test('Combat 7.0 · only sustained low frame rates request the 2.5D renderer',()=>{
  const m=frameMonitor()
  const feed=(n,dt)=>Array.from({length:n},()=>m.add(dt)).some(Boolean)
  assert.equal(feed(2,1800),false)
  assert.equal(feed(60,45),false)
  assert.equal(m.add(3600),false)
  assert.equal(feed(16,115),false)
  assert.equal(feed(10,220),false)
  m.reset()
  assert.equal(feed(17,220),false)
  assert.equal(m.add(220),true)
  m.reset()
  assert.equal(feed(7,520),false)
  assert.equal(m.add(520),true)
})

test('Combat 7.0 · shared actor, gesture and spell layout',()=>{
  for(const [w,h] of [[320,568],[375,667],[390,844],[430,932],[568,320],[844,390],[768,1024],[1366,768]]){
    const top=h<635?54:58,bottom=h-(h<=390?65:h<635?73:91)
    const {seats,belt,size,tall}=layout(w,top,bottom)
    assert.equal(seats.flat().length,6)
    assert.equal(belt.length,5)
    assert.ok(size>=44)
    for(const [i,o] of belt.entries()){
      assert.ok(o.x-size/2>=0&&o.x+size/2<=w)
      assert.ok(o.y-size/2>=top&&o.y+size/2<=bottom)
      if(i)assert.ok(Math.hypot(belt[i-1].x-o.x,belt[i-1].y-o.y)>=size)
    }
    for(const a of seats.flat()){
      assert.ok(a.w>=44&&a.x-a.w*.44>0&&a.x+a.w*.44<w)
      assert.ok(a.y-a.w*.72>top&&a.y<bottom)
      for(const b of belt)assert.ok(Math.hypot(b.x-a.x,b.y-(a.y-.35*a.w))>size/2+22)
    }
    if(tall)assert.ok(seats[1][0].y<belt[1].y&&seats[0][0].y>belt[1].y)
    else assert.ok(seats[1][0].x>belt[1].x&&seats[0][0].x<belt[1].x)
  }
})

test('Combat 7.0 · every baked pose has a matching jaw and atlas cell',()=>{
  assert.deepEqual(atlas.ids,ids)
  for(const [pose,jaw] of Object.entries(atlas.anchors)){
    assert.equal(jaw.length,12)
    const file=readFileSync(new URL('../docs/lab/arena/crew-'+pose+'.webp',import.meta.url))
    assert.equal(file.toString('ascii',8,16),'WEBPVP8X')
    assert.equal(1+file.readUIntLE(24,3),atlas.width*jaw.length)
    assert.equal(1+file.readUIntLE(27,3),atlas.height*ids.length)
    for(const [x,y] of jaw)assert.ok(x>0&&x<atlas.width/2&&y<0&&y>-atlas.floor)
  }
})
test('Combat 7.0 · bundle, offline files and cache key are current',()=>buildArena(true))
test('Combat 7.0 · all 165 squads and the Wraith regression',()=>{
  execFileSync(process.execPath,['qa/arena-balance.mjs'],{stdio:'inherit'})
})
