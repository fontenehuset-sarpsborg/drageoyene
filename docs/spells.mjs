// Height, waves, vertical sweep, trail count and silhouette per skill.
// Paths start at the caster's muzzle and end on the selected body.
export const signatures={
 ember:[.12,1,0,3,'sun'],brook:[.02,2,10,3,'wave'],fern:[.14,1,5,4,'leaf'],kite:[.08,1,0,2,'bolt'],
 cinder:[.2,1,0,5,'crown'],opal:[.19,1,0,2,'moon'],thicket:[-.10,3,5,3,'thorn'],aurora:[.24,1,9,3,'bolt'],
 star:[.29,2,0,3,'star'],sunroot:[.08,1,4,5,'petal'],skytide:[.21,3,4,4,'rain'],jade:[.02,3,8,3,'shard'],
 puff:[.15,4,7,4,'bubble'],sprig:[.24,1,0,2,'thorn'],flint:[-.06,2,5,4,'rock'],ribbon:[.01,3,18,2,'bolt'],
 coral:[.14,2,10,3,'moon'],acorn:[-.09,1,0,2,'rock'],candle:[.22,3,6,2,'sun'],squall:[-.08,2,12,4,'bolt'],
 glacier:[.05,1,0,5,'shard'],orchid:[.21,3,11,5,'petal'],comet:[.28,1,0,1,'star'],eclipse:[.21,2,10,2,'moon']
}
const colors={Fire:'#ff6a2b',Water:'#47cfff',Nature:'#83ec4d',Storm:'#c492ff'}
export async function cast(a,b,element,special,ms){
 const box=a.closest('.arena'),r=box.getBoundingClientRect(),x=a.getBoundingClientRect(),y=b.getBoundingClientRect()
 const fx=document.createElement('canvas'),c=fx.getContext('2d'),scale=Math.min(devicePixelRatio,2)
 fx.width=r.width*scale;fx.height=r.height*scale;fx.className='spell'
 box.append(fx);c.scale(scale,scale)
 const dir=a.closest('.enemy')?-1:1,ink=colors[element]
 const start=x.left-r.left+x.width*.5+dir*Math.min(x.width,x.height)*.26
 const end=y.left-r.left+y.width*.5,base=y.top-r.top+y.height*.52
 const origin=x.top-r.top+x.height*.46
 const [lift,waves,drift,count,shape]=special?signatures[a.dataset.dragon]:[.085,1,0,1,{Fire:'sun',Water:'bubble',Nature:'leaf',Storm:'bolt'}[element]]
 const size=Math.min(1,r.width/480+.2)*(special?1.32:1)
 a.dataset.pose=special?'skill':'strike';a.dataset.hit=performance.now()
 a.animate([{translate:'0'},{translate:dir*18+'px -9px',offset:.29},{translate:'0'}],{duration:ms})
 if(special){
   const offset=(r.width/2-end)*.045
   box.animate([{transform:'none'},{transform:'scale(1.045) translateX('+offset+'px)',offset:.72},{transform:'none'}],{duration:ms,easing:'ease-in-out'})
 }
 const arc=(t,j)=>{
   const arch=Math.sin(Math.PI*t)
   const spread=arch*(j-(count-1)/2)*15
   return [start+(end-start)*t,origin+(base-origin)*t+spread+
     arch*(drift*Math.sin(t*waves*Math.PI*2+j)-Math.min(260,r.height)*lift)]
 }
 function stroke(width,color){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
 function motif(x,y,t,j){
   c.save();c.translate(x,y);c.scale(size,size);c.rotate(t*6+j)
   c.fillStyle=ink;c.beginPath()
   if(shape==='moon'||shape==='bubble'||shape==='wave'){
     c.arc(0,0,10,0,Math.PI*2);c.fillStyle=ink+'77';c.fill();stroke(2,'#f5ffff')
     c.beginPath();c.arc(0,0,7,.2,shape==='moon'?4.8:1.6);stroke(shape==='moon'?5:2,'white')
   }else if(shape==='leaf'||shape==='petal'||shape==='rain'){
     c.fillStyle=shape==='petal'?'#ff9add':ink
     c.ellipse(0,0,14,5,0,0,Math.PI*2);c.fill();stroke(1.4,'#fff4c3')
   }else{
     const n={star:5,thorn:3,shard:4,rock:6,crown:7,bolt:4,sun:10}[shape]
     for(let k=0;k<n*2;k++){
       const v=k*Math.PI/n,z=k%2?(shape==='rock'?9:5):13
       c.lineTo(Math.sin(v)*z,Math.cos(v)*z)
     }
     c.closePath();c.fill();stroke(1.6,'#fff4cd')
   }
   c.restore()
 }
 c.lineJoin=c.lineCap='round'
 const begin=performance.now()
 await new Promise(resolve=>{
   function draw(now){
     const t=Math.min(1,(now-begin)/ms)
     if(!box.isConnected||t>=1)return resolve()
     c.clearRect(0,0,r.width,r.height);c.shadowColor=ink;c.shadowBlur=7
     const p=Math.min(1,t*1.25)
     for(let j=0;j<count;j++){
       c.beginPath()
       for(let i=0;i<=15;i++){
         const q=shape==='bolt'?p*i/15:Math.max(0,p-(15-i)*.026)
         const [u,v]=arc(q,j)
         c.lineTo(u,v+(shape==='bolt'&&i&&i<15?Math.sin(i*47+Math.floor(t*9)+j)*14:0))
       }
       stroke(6*size,ink);stroke(1.8,'#fffce0')
       if(p<1)motif(...arc(p,j),t,j)
     }
     if(p===1){
       const rad=(t-.8)*235*size
       c.globalAlpha=Math.max(0,(1-t)*5)
       c.beginPath();c.arc(end,base,rad,0,Math.PI*2);stroke(4,ink)
       if(special)for(let j=0;j<8;j++)motif(end+rad*Math.cos(j*Math.PI/4),base+rad*Math.sin(j*Math.PI/4),t,j)
       c.globalAlpha=1
     }
     requestAnimationFrame(draw)
   }
   requestAnimationFrame(draw)
 })
 fx.remove();a.dataset.pose='idle';delete a.dataset.hit
}
