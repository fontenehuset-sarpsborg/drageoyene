const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const Frost=require('./ice.js')
const {generate}=require('./daily.cjs')
const bank=require('./daily.json')
const dirs=['up','right','down','left']
const code=state=>state.mask*25+state.at

test('365 compact daily levels reproduce byte for byte',()=>{
  const text=fs.readFileSync(require.resolve('./daily.json'),'utf8')
  assert.equal(text,JSON.stringify(generate())+'\n')
  assert.equal(bank.length,365)
  assert.ok(text.length<30000)
  for(const lake of bank){
    const {start,bell,rocks,shards,par}=lake
    assert.ok(Number.isInteger(par)&&par>=6&&par<=12)
    assert.ok(rocks.length>=4&&rocks.length<=6)
    assert.ok(shards.length===2||shards.length===3)
    const cells=[start,bell,...rocks,...shards]
    assert.ok(cells.every(i=>Number.isInteger(i)&&i>=0&&i<25))
    assert.equal(new Set(cells).size,cells.length)
    assert.ok(dirs.filter(d=>Frost.move(lake,Frost.begin(lake),d).at!==start).length>=2)
  }
})

// Independent of the generator: apply the 8 symmetries directly to
// coordinates and direction vectors. Ignore the bell and shards entirely.
test('No repeated rock pattern or optimal route, even rotated or mirrored',()=>{
  const seenRocks=new Set(),seenRoutes=new Set()
  const vectors=[[0,-1],[1,0],[0,1],[-1,0]]
  for(const [idx,lake] of [...Frost.levels,...bank].entries()){
    const path=Frost.solve(lake).map(dir=>vectors[dirs.indexOf(dir)])
    const rocks=lake.rocks.map(i=>[i%5-2,Math.floor(i/5)-2])
    const patterns=new Set(),routes=new Set()
    for(const swap of [false,true])for(const a of [-1,1])for(const b of [-1,1]){
      const transform=([x,y])=>swap?[a*y,b*x]:[a*x,b*y]
      patterns.add(rocks.map(transform).map(([x,y])=>5*y+x+12).sort((a,b)=>a-b).join(','))
      routes.add(JSON.stringify(path.map(transform)))
    }
    if(idx>=Frost.levels.length){
      for(const p of patterns)assert.ok(!seenRocks.has(p),'Repeated rocks on day '+(idx+1-Frost.levels.length))
      for(const r of routes)assert.ok(!seenRoutes.has(r),'Repeated route on day '+(idx+1-Frost.levels.length))
    }
    for(const p of patterns)seenRocks.add(p)
    for(const r of routes)seenRoutes.add(r)
  }
})

test('The hint solver can finish from every position and shard mask, including wrong turns',()=>{
  for(const lake of bank){
    const costs=new Map(),moves=new Map()
    for(let at=0;at<25;at++)if(!lake.rocks.includes(at)){
      for(let mask=0;mask<1<<lake.shards.length;mask++){
        const state={at,mask}
        const answer=Frost.solve(lake,state)
        assert.ok(Array.isArray(answer))
        const end=answer.reduce((s,d)=>Frost.move(lake,s,d),state)
        assert.ok(Frost.won(lake,end))
        costs.set(code(state),answer.length)
        moves.set(code(state),dirs.map(d=>code(Frost.move(lake,state,d))))
      }
    }
    // A shortest distance is exactly one more than the cheapest neighbour,
    // except at the one terminal state. Check every edge, including no-ops.
    const goal=code({at:lake.bell,mask:(1<<lake.shards.length)-1})
    for(const [from,tos] of moves){
      const expected=from===goal?0:1+Math.min(...tos.map(i=>costs.get(i)))
      assert.equal(costs.get(from),expected)
      assert.ok(expected<=16)
    }
    let current=code(Frost.begin(lake))
    assert.equal(costs.get(current),lake.par)
    while(current!==goal){
      const choices=moves.get(current).filter(id=>costs.get(id)===costs.get(current)-1)
      assert.equal(choices.length,1,'Every daily start has a unique optimal route')
      current=choices[0]
    }
  }
})

test('Daily play mixes pickups in motion, landings, double pickups and revisiting the bell',()=>{
  let glide=0,land=0,double=0,cross=0,early=0
  for(const lake of bank){
    let s=Frost.begin(lake),collectingTurns=0
    const tricks=new Set()
    for(const d of Frost.solve(lake)){
      const t=Frost.move(lake,s,d)
      const step=[-5,1,5,-1][dirs.indexOf(d)]
      assert.notEqual(s.at,t.at)
      for(let i=s.at+step;i!==t.at;i+=step)if(i===lake.bell)tricks.add('cross')
      if(t.at===lake.bell&&!Frost.won(lake,t))tricks.add('early')
      const gained=lake.shards.filter((_,i)=>(t.mask^s.mask)&(1<<i))
      if(gained.length)collectingTurns++
      if(gained.includes(t.at))tricks.add('land')
      if(gained.some(i=>i!==t.at))tricks.add('glide')
      if(gained.length>1)tricks.add('double')
      s=t
    }
    assert.ok(collectingTurns>=2)
    glide+=tricks.has('glide')
    land+=tricks.has('land')
    double+=tricks.has('double')
    cross+=tricks.has('cross')
    early+=tricks.has('early')
  }
  assert.ok(glide>=200&&land>=200&&double>=10&&cross>=50&&early>=50)
  for(let par=6;par<=12;par++)assert.ok(bank.filter(l=>l.par===par).length>=25)
  for(let n=4;n<=6;n++)assert.ok(bank.filter(l=>l.rocks.length===n).length>=100)
  assert.equal(new Set(bank.map(l=>l.start)).size,25)
  assert.equal(new Set(bank.map(l=>l.bell)).size,25)
})
