// Screen coordinates follow the two living portraits at any viewport size.
const colors={Fire:'#ff672c',Water:'#46e0ff',Nature:'#82ef55',Storm:'#bb88ff'}
export async function cast(a,b,element,special,ms){
 const box=a.closest('.arena'),r=box.getBoundingClientRect(),x=a.getBoundingClientRect(),y=b.getBoundingClientRect()
 const fx=document.createElement('canvas'),ctx=fx.getContext('2d'),scale=Math.min(devicePixelRatio,2)
 fx.width=r.width*scale;fx.height=r.height*scale;fx.className='spell'
 box.append(fx);ctx.scale(scale,scale)
 const start=x.left-r.left+x.width*.5,end=y.left-r.left+y.width*.5,base=y.top-r.top+y.height*.52
 const size=special?1.6:1,ink=colors[element],dir=Math.sign(end-start)
 a.dataset.pose='strike';a.dataset.hit=performance.now()
 a.animate([{translate:'0'},{translate:dir*18+'px -10px'},{translate:'0'}],{duration:ms})
 const arc=t=>[start+(end-start)*t,base-Math.sin(Math.PI*t)*Math.min(52,r.height*.16)]
 const line=(points,width,color)=>{
   ctx.beginPath();for(const [u,v] of points)ctx.lineTo(u,v)
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
 }
 ctx.lineCap='round';ctx.lineJoin='round'
 const begin=performance.now()
 await new Promise(resolve=>{
  function draw(now){
   const t=Math.min(1,(now-begin)/ms)
   if(!box.isConnected||t>=1)return resolve()
   ctx.clearRect(0,0,r.width,r.height)
   const progress=Math.min(1,t*1.2),[u,v]=arc(progress)
   ctx.shadowColor=ink;ctx.shadowBlur=10
   if(element==='Storm'){
     const pts=Array.from({length:17},(_,i)=>[start+(u-start)*i/16,base+(v-base)*i/16+(i%16?Math.sin(i*47+Math.floor(t*9))*17:0)])
     line(pts,8*size,ink);line(pts,2*size,'white')
   }else{
     for(let i=16;i>=0;i--){
       const [px,py]=arc(Math.max(0,progress-i*.019)),w=size*(1-i/19)
       ctx.save();ctx.translate(px,py+Math.sin(i*.6+t*18)*6)
       ctx.fillStyle=i%3?ink:'#fff8bf';ctx.globalAlpha=1-i/18;ctx.beginPath()
       if(element==='Nature')ctx.ellipse(0,0,w*13,w*5,t*12+i,0,Math.PI*2)
       if(element==='Water')ctx.arc(0,0,w*10,0,Math.PI*2)
       if(element==='Fire'){ctx.moveTo(-dir*21*w,0);ctx.lineTo(0,-10*w);ctx.arc(0,0,10*w,-Math.PI/2,Math.PI/2,dir<0)}
       ctx.fill();ctx.restore()
     }
   }
   if(t>.8){
     const rad=(t-.8)*240*size
     ctx.beginPath();ctx.arc(end,base,rad,0,Math.PI*2);ctx.strokeStyle=ink;ctx.lineWidth=5;ctx.stroke()
   }
   requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
 })
 fx.remove();a.dataset.pose='idle';delete a.dataset.hit
}
