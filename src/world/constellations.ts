// One chart occupies a 200 × 110 window. Lines refer to the same numbered
// stars in the keeper's miniature and in the sky. The order is saved.
type Star=[x:number,y:number,light?:1|2|3]
type Chart=[name:string,stars:Star[],cyan:number[][],gold:number[][]]
const charts:Chart[]=[
 ['First Flight',
  [[10,17,2],[57,22],[100,53,3],[143,22],[190,17,2],[155,47],[118,66],
   [130,95],[100,82,2],[70,95],[82,66],[45,47]],
  [[0,1,2,3,4,5,6,7,8,9,10,11,0]],[[10,2,6],[2,8]]],
 ['Tide Runner',
  [[10,18,2],[54,55],[99,17,3],[149,23],[190,55,2],[146,87],[96,93,2],
   [10,92,2],[126,56],[158,48,2]],
  [[0,1,2,3,4,5,6,1,7,0]],[[3,8,5],[1,8]]],
 ['Moon Sail',
  [[10,72,2],[100,72],[190,72,2],[150,97],[44,97],[100,12,3],[35,57],
   [100,57],[120,26],[165,57],[120,57],[64,17,2]],
  [[0,1,2,3,4,0],[1,7,5,6,7]],[[5,11],[8,9,10,8]]],
 ['Ember Peak',
  [[10,92,2],[50,40],[68,61],[100,12,3],[138,64],[157,46],[190,92,2],
   [79,45],[94,51],[104,37,2],[121,42],[49,92],[158,92]],
  [[0,1,2],[4,5,6],[0,11,2,7,3,10,4,12,6]],[[7,8,9,10]]],
 ['Twin Leaves',
  [[10,15,2],[57,17],[89,43],[100,77,3],[48,71],[21,51],[148,28],[190,20,2],
   [174,62],[142,79],[101,98,2],[51,43],[145,55]],
  [[0,1,2,3,4,5,0],[3,6,7,8,9,3]],[[0,11,3,12,7],[3,10]]],
 ['Storm Arrow',
  [[10,88,2],[57,72],[82,39],[38,55],[66,98],[96,85],[131,45,2],
   [107,27],[190,12,3],[141,76]],
  [[0,3,2,1,4,5,1],[7,8,9,6,7]],[[0,1,6,8]]],
 ['Sky Harp',
  [[10,31,2],[45,14,3],[79,27],[113,34],[150,27],[190,12,2],[131,94,3],
   [79,94],[48,78],[32,52],[113,94],[150,68]],
  [[0,1,2,3,4,5,11,6,10,7,8,9,0]],[[1,8],[2,7],[3,10],[4,11]]],
 ['Pearl Shell',
  [[10,50,2],[29,28],[61,18],[100,11,3],[139,18],[171,28],[190,50,2],
   [129,82],[119,97],[81,97],[71,82],[100,79,2]],
  [[0,1,2,3,4,5,6,7,8,9,10,0],[1,10],[5,7]],[[2,11,4],[3,11],[10,11,7]]],
 ['Night Moth',
  [[10,13,2],[60,28],[100,53,3],[140,28],[190,13,2],[174,55],[148,64],
   [162,87],[132,96],[100,75,2],[68,96],[38,87],[52,64],[26,55],[83,13],[117,13]],
  [[0,1,2,3,4,5,6,7,8,9,10,11,12,13,0],[12,2,6]],[[14,2,15],[2,9]]],
 ['Star Fox',
  [[10,12,2],[72,34],[128,34],[190,12,2],[171,58],[184,69],[138,76],
   [100,97,3],[62,76],[16,69],[29,58],[66,57,2],[134,57,2]],
  [[0,1,2,3,4,5,6,7,8,9,10,0],[0,11],[3,12]],[[1,11,7,12,2]]],
 ['Ice Crown',
  [[10,24,2],[55,54],[65,19,2],[82,43],[100,12,3],[118,43],[135,19,2],[145,54],
   [190,24,2],[165,94],[35,94],[29,77],[171,77],[100,78,2]],
  [[0,1,2,3,4,5,6,7,8,12,9,10,11,0]],[[11,13,12],[1,13,7]]],
 ['Sun Wheel',
  [[10,55,2],[61,55],[73,28],[100,11,2],[127,28],[139,55],[127,82],[100,99,2],
   [73,82],[190,55,2],[100,55,3],[43,39],[43,71],[157,39],[157,71]],
  [[0,11,1,12,0],[1,2,3,4,5,6,7,8,1],[5,13,9,14,5]],[[1,10,5],[3,10,7],[2,10,6],[4,10,8]]],
 ['Elder Dragon',
  [[10,47,2],[31,78],[64,83],[84,64],[54,17,2],[102,30],[124,54],[143,34],
   [135,11,2],[164,29,3],[190,48,2],[170,58],[154,55],[135,81],[100,98],[105,60,2],[40,48]],
  [[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,2],[0,16,1],[7,9]],[[4,15,6],[3,15,14],[5,15]]]
]
export const chartNames:string[]=charts.map(([name])=>name)
const ink=['#8eefff','#ffda78']
const rays='M0 -1L.19 -.22L.92 0L.19 .22L0 1L-.19 .22L-.92 0L-.19 -.22Z'
const lines=charts.map(([,points,...paths])=>paths.map(strokes=>strokes.map(row=>
  row.map((i,j)=>(j?'L':'M')+points[i][0]+' '+points[i][1]).join('')).join('')))
const starColor=(light:number)=>light===1?ink[0]:ink[1]
const size=[0,2.25,5.6,8.2]

export function chartBadge(index:number):string{
 const chart=charts[index]
 if(!Number.isInteger(index)||!chart)return ''
 const paths=lines[index].map((d,i)=>'<path stroke="'+ink[i]+'" d="'+d+'"/>').join('')
 const stars=chart[1].map(([x,y,l=1])=>{
   const dot='<circle r="'+(l+1.75)+'" fill="#fffde4"/>'
   const flash=l===1?'':'<path fill="'+starColor(l)+'" d="'+rays+'" transform="scale('+(size[l]+1)+')"/>'
   return '<g transform="translate('+x+' '+y+')">'+flash+dot+'</g>'
 }).join('')
 return '<svg class="chartBadge" viewBox="0 0 200 110" aria-hidden="true"><g fill="none" stroke-linejoin="round" stroke-width="3">'+paths+'</g>'+stars+'</svg>'
}

// Build paths lazily so the names and the previews also work outside a browser.
const tracings:Path2D[][]=[]
let flash:Path2D
export function drawChart(c:CanvasRenderingContext2D,index:number,x:number,y:number,width:number,t:number):void{
 const chart=charts[index]
 if(!Number.isInteger(index)||!chart||!(width>0))return
 const paths=tracings[index]??=lines[index].map(line=>new Path2D(line))
 flash??=new Path2D(rays)
 const alpha=c.globalAlpha,scale=width/200
 c.save()
 c.translate(x,y);c.scale(scale,scale);c.translate(-100,-55)
 c.lineJoin=c.lineCap='round'
 const weight=Math.max(1.2,Math.min(2.5,1.25/scale))
 for(let pass=0;pass<3;pass++){
   c.globalAlpha=alpha*[.38,.2,.95][pass]
   c.lineWidth=weight*[4.6,2.8,1][pass]
   for(let k=0;k<paths.length;k++){
     c.strokeStyle=pass===0?'#081d50':ink[k]
     c.stroke(paths[k])
   }
 }
 chart[1].forEach(([a,b,light=1],i)=>{
   // Twinkle in place. Keeping the full reach of a ray inside the chart
   // leaves both the island HUD and the top of the lighthouse clear.
   const pulse=(.5+.5*Math.sin(t*(1.25+i%3*.17)+2.4*i))**3
   const radius=size[light]*(.78+.22*pulse)
   const color=starColor(light)
   c.save()
   c.translate(a,b)
   const halo=Math.min(9.5,radius*(light===1?2.55:1.7))
   const shine=c.createRadialGradient(0,0,0,0,0,halo)
   shine.addColorStop(0,color+'ef');shine.addColorStop(.46,color+'64');shine.addColorStop(1,color+'00')
   c.fillStyle=shine;c.globalAlpha=alpha*(.73+.27*pulse)
   c.fillRect(-halo,-halo,halo*2,halo*2)
   c.fillStyle=color;c.globalAlpha=alpha;c.scale(radius,radius)
   c.fill(flash)
   c.fillStyle='#fffde5'
   c.beginPath();c.arc(0,0,light===1?.87:.39,0,Math.PI*2);c.fill()
   c.restore()
 })
 c.restore()
}
