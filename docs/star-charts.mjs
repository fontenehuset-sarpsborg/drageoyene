// Every species has a place in the sky. These are optional collections of
// field notes. The calendar never gates a dragon, a clue or an island action.
const day=86400000
export const families=[
 ['ember','voltclaw','sunburst'],
 ['brook','brine','puff','sprig'],
 ['ashdrift','nightveil','wraith','nightbolt'],
 ['cinderwing','cinder','duskfire','candle'],
 ['fern','thicket','acorn','sunroot'],
 ['tempest','kite','ribbon','squall'],
 ['skytide','aurora','star','comet'],
 ['opal','coral','glacier','jade'],
 ['orchid','moth','lace','dew'],
 ['soot','nettle','fox','briar'],
 ['glass','bell','hook','rime'],
 ['amber','dawn','thimble','flint'],
 ['eclipse','umbra','solstice']
]
const chart=i=>Number.isInteger(i)&&i>=0&&i<families.length
export const dayNumber=ms=>Math.floor(ms/day)
export const remaining=(sky,i,ms=Date.now())=>Math.max(0,sky.since+7*i-dayNumber(ms))
export const complete=(sky,i)=>chart(i)&&sky?.lights[i]===families[i].length
export const clueAt=(sky,i)=>{
 if(!chart(i)||complete(sky,i))return null
 const group=families[i]
 return group[(i+1+(sky.lights[i]||0)*(group.length-1))%group.length]
}
export function readCharts(saved,found){
 if(!Number.isInteger(saved?.since)||saved.since<0||saved.since>100000000)return null
 const sky={since:saved.since,lights:{},active:null}
 families.forEach((group,i)=>{
   const count=saved.lights?.[i]
   if(Number.isInteger(count)&&count>0&&count<=group.length&&group.every(found))sky.lights[i]=count
 })
 if(complete(sky,saved.active))sky.active=saved.active
 return sky
}
export function chartEvent(log,d,found,ms){
 if(!log.charts&&d?.event==='stargaze')log.charts={since:dayNumber(ms),lights:{},active:null}
 const sky=log.charts
 if(!sky)return
 const i=d?.value
 if(d?.event==='display'&&(i===null||complete(sky,i)))sky.active=i
 if(d?.event!=='identify'||!chart(i)||complete(sky,i)||remaining(sky,i,ms)>0||!families[i].every(found))return
 if(d.id===clueAt(sky,i))sky.lights[i]=(sky.lights[i]||0)+1
}
