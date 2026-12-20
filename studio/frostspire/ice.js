// Northsail glides until the next step would hit a rock or leave the ice.
// Positions count left to right, top to bottom. Bits follow shard order.
const Frost=(()=>{
  const width=5
  const levels=[
    // A rock can act as a brake. Then learn to collect in flight or at rest.
    {start:17,bell:9,rocks:[2,4,18],shards:[],par:2},
    {start:1,bell:20,rocks:[5,7,19],shards:[12],par:4},
    {start:19,bell:15,rocks:[0,8,16,20],shards:[10],par:5},
    // Two shards. On the fifth lake you can glide straight over the bell.
    {start:3,bell:19,rocks:[6,14,17,20],shards:[15,23],par:6},
    {start:23,bell:10,rocks:[0,12,14,16,24],shards:[2,7],par:7},
    // Three shards. The last lake rewards returning to the centre from the west.
    {start:19,bell:3,rocks:[0,7,14,15,23],shards:[6,10,18],par:8},
    {start:0,bell:12,rocks:[6,13,15,22,24],shards:[3,7,20],par:11}
  ]

  function begin(level){
    return {at:level.start,mask:0}
  }

  function move(level,state,dir){
    const dx=dir==='right'?1:dir==='left'?-1:0
    const dy=dir==='down'?1:dir==='up'?-1:0
    if(!dx&&!dy)return state
    let {at,mask}=state
    for(;;){
      const x=at%width+dx,y=Math.floor(at/width)+dy
      if(x<0||x>=width||y<0||y>=width)break
      const next=y*width+x
      if(level.rocks.includes(next))break
      at=next
      const shard=level.shards.indexOf(at)
      if(shard>=0)mask|=1<<shard
    }
    return at===state.at?state:{at,mask}
  }

  function won(level,state){
    return state.at===level.bell&&state.mask===(1<<level.shards.length)-1
  }

  // Breadth-first search distinguishes collecting a shard and coming back
  // to the same square from a loop that makes no progress.
  function solve(level,state=begin(level)){
    const key=s=>s.mask*width*width+s.at
    const seen=new Set([key(state)])
    const queue=[{state,path:[]}]
    for(let i=0;i<queue.length;i++){
      const current=queue[i]
      if(won(level,current.state))return current.path
      for(const dir of ['up','left','right','down']){
        const next=move(level,current.state,dir)
        if(seen.has(key(next)))continue
        seen.add(key(next))
        queue.push({state:next,path:[...current.path,dir]})
      }
    }
    return null
  }

  return {levels,begin,move,won,solve}
})()
if(typeof module!=='undefined')module.exports=Frost
