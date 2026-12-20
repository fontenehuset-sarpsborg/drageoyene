// Run with "node daily.cjs". The browser only needs the resulting JSON.
const fs=require('node:fs')
const path=require('node:path')
const Frost=require('./ice.js')
const directions=['up','right','down','left']
const cells=Array.from({length:25},(_,i)=>i)
const distance=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5))

// Compare all eight orientations of the rocks alone. Moving a bell or a
// shard is not enough to qualify the same lake for a second appearance.
function rockKey(rocks){
  const variants=[]
  for(const flip of [false,true]){
    let tiles=rocks.map(i=>flip?i+4-2*(i%5):i)
    for(let r=0;r<4;r++){
      variants.push(tiles.reduce((bits,i)=>bits|(1<<i),0))
      tiles=tiles.map(i=>(i%5)*5+4-Math.floor(i/5))
    }
  }
  return Math.min(...variants)
}

// Compare the turns in two optimal solutions, regardless of compass heading
// and handedness. This rules out repeating the same dance on different ice.
function routeKey(dirs){
  const turns=dirs.map((d,i)=>(d-dirs[0]+4)%4)
  return [turns.join(''),turns.map(d=>(4-d)%4).join('')].sort()[0]
}

// One backwards search counts all shortest paths for every position and
// shard set. A glide's destination is independent of previous pickups.
function analyse(level){
  const masks=1<<level.shards.length,space=cells.filter(i=>!level.rocks.includes(i))
  const incoming=Array.from({length:25*masks},()=>[])
  const moves=[]
  for(const at of space){
    moves[at]=[]
    for(const [d,dir] of directions.entries()){
      const next=Frost.move(level,{at,mask:0},dir)
      if(next.at===at)continue
      moves[at].push({d,...next})
      for(let mask=0;mask<masks;mask++){
        incoming[next.at+25*(mask|next.mask)].push(at+25*mask)
      }
    }
  }
  const target=level.bell+25*(masks-1)
  const cost=new Int16Array(incoming.length).fill(-1)
  const ways=new Uint8Array(incoming.length)
  const queue=[target]
  cost[target]=0
  ways[target]=1
  for(let i=0;i<queue.length;i++){
    const to=queue[i]
    for(const from of incoming[to]){
      if(cost[from]===-1){
        cost[from]=cost[to]+1
        queue.push(from)
      }
      if(cost[from]===cost[to]+1)ways[from]=Math.min(2,ways[from]+ways[to])
    }
  }
  if(queue.length!==space.length*masks||cost[queue.at(-1)]>16)return null
  return {moves,cost,ways}
}

function route(start,graph){
  const {moves,cost}=graph
  let at=start,mask=0,pickups=0
  const dirs=[],swept=new Set([at])
  while(cost[at+25*mask]){
    const current=cost[at+25*mask]
    const next=moves[at].find(m=>cost[m.at+25*(m.mask|mask)]===current-1)
    dirs.push(next.d)
    if((mask|next.mask)!==mask)pickups++
    mask|=next.mask
    const step=[-5,1,5,-1][next.d]
    while(at!==next.at){at+=step;swept.add(at)}
  }
  return {dirs,pickups,squares:swept.size}
}

function generate(){
  let seed=1637791
  function random(max){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return Math.floor((seed/4294967296)*max)
  }
  const bank=[],rocksSeen=new Set(),routesSeen=new Set()
  for(const l of Frost.levels){
    rocksSeen.add(rockKey(l.rocks))
    routesSeen.add(routeKey(Frost.solve(l).map(d=>directions.indexOf(d))))
  }
  // Alternate easier and more demanding days, with a longer finale.
  const cadence=[6,8,9,7,10,8,11,7,9,10,8,11,9,12]
  for(let day=0;day<365;day++){
    const par=cadence[day%cadence.length]
    const count=4+(day*2+Math.floor(day/3))%3
    const pieces=par<=7?2:par>=11?3:2+random(2)
    for(let attempt=0;;attempt++){
      if(attempt===20000)throw new Error('No lake for day '+(day+1))
      const open=[...cells],pick=()=>open.splice(random(open.length),1)[0]
      const rocks=Array.from({length:count},pick).sort((a,b)=>a-b)
      const touching=rocks.reduce((n,i)=>n+rocks.filter(j=>i<j&&distance(i,j)===1).length,0)
      if(touching>count-4||rocks.every(i=>i<5||i>19||i%5===0||i%5===4))continue
      const key=rockKey(rocks)
      if(rocksSeen.has(key))continue
      const shards=Array.from({length:pieces},pick).sort((a,b)=>a-b)
      if(shards.some(a=>shards.some(b=>distance(a,b)===1)))continue
      const bell=pick()
      if(bell>4&&bell<20&&bell%5&&bell%5!==4&&!rocks.some(i=>distance(i,bell)===1))continue
      const graph=analyse({rocks,shards,bell})
      if(!graph)continue
      let added=false
      while(open.length){
        const start=pick()
        if(graph.cost[start]!==par||graph.ways[start]!==1||graph.moves[start].length<2)continue
        if(start===bank.at(-1)?.start||bell===bank.at(-1)?.bell)continue
        const {dirs,pickups,squares}=route(start,graph)
        if(pickups<2||squares<Math.min(14,par+5))continue
        const signature=routeKey(dirs)
        if(routesSeen.has(signature))continue
        bank.push({start,bell,rocks,shards,par})
        rocksSeen.add(key)
        routesSeen.add(signature)
        added=true
        break
      }
      if(added)break
    }
  }
  return bank
}

if(require.main===module){
  const bank=generate()
  fs.writeFileSync(path.join(__dirname,'daily.json'),JSON.stringify(bank)+'\n')
  console.log('Generated '+bank.length+' Frostspire lakes.')
}
module.exports={generate}
