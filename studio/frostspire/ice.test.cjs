const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const Frost=require('./ice.js')

const directions=['up','left','right','down']

test('Frost works as a plain browser script without a Node module loader',()=>{
  const source=fs.readFileSync(require.resolve('./ice.js'),'utf8')
  const browser=vm.createContext({})
  vm.runInContext(source,browser)
  assert.equal(vm.runInContext('Frost.solve(Frost.levels[0]).join(",")',browser),'up,right')
})

test('Seven lakes teach braking, collecting and returning to the bell',()=>{
  assert.deepEqual(Frost.levels.map(l=>l.par),[2,4,5,6,7,8,11])
  assert.deepEqual(Frost.levels.map(l=>l.shards.length),[0,1,1,2,2,3,3])
  for(const l of Frost.levels){
    const cells=[l.start,l.bell,...l.rocks,...l.shards]
    assert.ok(cells.every(n=>Number.isInteger(n)&&n>=0&&n<25))
    assert.equal(new Set(cells).size,cells.length)
    assert.deepEqual(Frost.begin(l),{at:l.start,mask:0})
    assert.equal(Frost.solve(l,Frost.begin(l)).length,l.par)
  }
})

test('Only stopping at the bell with every shard collected rings it',()=>{
  const l={start:10,bell:12,rocks:[7,17],shards:[11,13,14]}
  const start=Object.freeze(Frost.begin(l))
  const across=Frost.move(l,start,'right')
  assert.deepEqual(across,{at:14,mask:7})
  assert.equal(Frost.won(l,across),false)
  assert.deepEqual(Frost.move(l,across,'left'),{at:10,mask:7})
  assert.equal(Frost.move(l,across,'right'),across)
  assert.equal(Frost.move(l,start,'left'),start)
  assert.equal(Frost.move(l,start,'diagonal'),start)
  assert.equal(Frost.won(l,{at:12,mask:3}),false)
  assert.equal(Frost.won(l,{at:12,mask:7}),true)
  assert.deepEqual(Frost.solve(l,{at:12,mask:7}),[])
  // No horizontal brake or vertical entrance on this synthetic lake.
  assert.equal(Frost.solve(l,start),null)
})

// Independent movement oracle. Build full rows and columns, cut the line
// at its first rock, then check all shards on that segment together.
function reference(l,s,dir){
  const col=s.at%5,row=Math.floor(s.at/5)
  const line=Array.from({length:5},(_,i)=>
    dir==='up'||dir==='down'?col+5*i:row*5+i)
  if(dir==='up'||dir==='left')line.reverse()
  const track=line.slice(line.indexOf(s.at)+1)
  const rock=track.findIndex(x=>l.rocks.includes(x))
  if(rock!==-1)track.length=rock
  const mask=l.shards.reduce((m,x,i)=>track.includes(x)?m|(1<<i):m,s.mask)
  return {at:track.at(-1)??s.at,mask}
}

for(const [index,l] of Frost.levels.entries()){
  test('Lake '+(index+1)+' has no dead ends and offers a shortest route from every state',()=>{
    // Include even a hypothetical spawn over an uncollected shard. This
    // superset of playable states also covers every undo and hint position.
    const key=s=>s.at+25*s.mask
    const states=[],incoming=new Map(),edges=new Map()
    for(let at=0;at<25;at++){
      if(l.rocks.includes(at))continue
      for(let mask=0;mask<1<<l.shards.length;mask++){
        const state=Object.freeze({at,mask})
        states.push(state)
        incoming.set(key(state),[])
      }
    }
    for(const s of states){
      const out={}
      for(const dir of directions){
        const expected=reference(l,s,dir)
        const actual=Frost.move(l,s,dir)
        assert.deepEqual(actual,expected)
        if(s.at===actual.at)assert.equal(actual,s)
        out[dir]=key(expected)
        incoming.get(out[dir]).push(key(s))
      }
      edges.set(key(s),out)
    }

    // Compute distances backwards from the only winning state, independent
    // of the hint solver. An absent distance would mean a stranded dragon.
    const finish=key({at:l.bell,mask:(1<<l.shards.length)-1})
    const queue=[finish],distance=new Map([[finish,0]])
    for(let i=0;i<queue.length;i++){
      for(const previous of incoming.get(queue[i])){
        if(distance.has(previous))continue
        distance.set(previous,distance.get(queue[i])+1)
        queue.push(previous)
      }
    }
    assert.equal(distance.size,states.length)
    assert.equal(distance.get(l.start),l.par)
    for(const s of states){
      let k=key(s)
      assert.equal(Frost.won(l,s),k===finish)
      const path=Frost.solve(l,s)
      assert.ok(Array.isArray(path))
      assert.equal(path.length,distance.get(k))
      for(const dir of path){
        assert.ok(directions.includes(dir))
        k=edges.get(k)[dir]
      }
      assert.equal(k,finish)
    }
    // Every optimal step from the start is a genuine choice with one
    // best direction, so hints don't oscillate between equivalent routes.
    let current=l.start
    while(current!==finish){
      const best=Object.values(edges.get(current)).filter(n=>distance.get(n)===distance.get(current)-1)
      assert.equal(best.length,1)
      current=best[0]
    }
  })
}
