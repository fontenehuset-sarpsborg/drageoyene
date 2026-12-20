import {createSprites} from './actors'

// Decode as soon as the player commits the last turn. A restarted fight
// releases any pending atlas without ever drawing an old result.
export function preparePodium(){
 const layer=document.createElement('canvas')
 const stone=new Image()
 stone.src='../combat/ring.webp'
 return Promise.all([createSprites(layer),stone.decode().catch(()=>{})])
   .then(([sprites])=>({layer,stone,sprites})).catch(()=>null)
}

// Reuse the actual combat poses on the result card, without opening a second
// WebGL context. Drawing in a fixed coordinate system also survives rotation.
export function podium(canvas:HTMLCanvasElement,ids:string[],won:boolean,quiet:()=>boolean,ready:ReturnType<typeof preparePodium>){
 const g=canvas.getContext('2d')!
 const W=420,H=172,R=2
 canvas.width=W*R;canvas.height=H*R
 g.scale(R,R)
 let layer:HTMLCanvasElement,stone:HTMLImageElement
 let actor:Awaited<ReturnType<typeof createSprites>>|undefined
 let closed=false,frame=0,last=0,time=0
 function star(x:number,y:number,r:number){
   g.beginPath()
   for(let i=0;i<8;i++){
     const a=i*Math.PI/4,l=i%2?r*.32:r
     g.lineTo(x+Math.sin(a)*l,y+Math.cos(a)*l*1.22)
   }
   g.closePath();g.fill()
 }
 function draw(t:number){
   g.clearRect(0,0,W,H)
   g.save();g.translate(210,91);g.scale(1,.46)
   const aura=g.createRadialGradient(0,0,6,0,0,173)
   aura.addColorStop(0,won?'#fffad8':'#d0ecff')
   aura.addColorStop(.39,won?'#ffd477c2':'#95c1ff99')
   aura.addColorStop(1,'#227fff00')
   g.fillStyle=aura;g.fillRect(-175,-175,350,350);g.restore()
   if(won){
     g.save();g.translate(210,100);g.rotate(t*.085)
     const light=g.createRadialGradient(0,0,25,0,0,198)
     light.addColorStop(0,'#fffbdc59');light.addColorStop(1,'#ffffde00')
     g.fillStyle=light
     for(let i=0;i<16;i++){
       g.rotate(Math.PI/8)
       g.beginPath();g.moveTo(0,0);g.lineTo(226,-12);g.lineTo(226,19);g.fill()
     }
     g.restore()
     const fade=g.createLinearGradient(0,0,0,34)
     fade.addColorStop(0,'#fff');fade.addColorStop(1,'#fff0')
     g.globalCompositeOperation='destination-out'
     g.fillStyle=fade;g.fillRect(0,0,W,34)
     g.globalCompositeOperation='source-over'
   }
   const players=[1,2,0].map(index=>{
     const center=!index
     const x=center?210:index===1?68:352,y=center?145:117,w=center?168:115
     const elapsed=t-(center?.24:index===1?0:.47)
     const p=Math.max(0,Math.min(1,elapsed/.63))
     const lift=won?Math.sin(p*Math.PI)*(center?16:10):0
     const m=w*1.26
     if(stone.naturalWidth)g.drawImage(stone,x-m*.5,y-m*.268,m,m*.75)
     g.fillStyle='#0e254c55'
     g.beginPath();g.ellipse(x,y,w*.29-lift*.36,6,0,0,Math.PI*2);g.fill()
     const cheer=won&&center&&elapsed>0&&elapsed<1.09
     return {id:ids[index],dir:(index===2?-1:1) as 1|-1,x,y:y-lift,w,
       pose:cheer?'strike' as const:'idle' as const,
       p:cheer?elapsed/1.09:(t/3.1+.21*index)%1,
       tilt:won?-lift*.006*(index===2?-1:1):0,
       highlight:center&&won?'#ffdf75':null}
   })
   actor?.render(W,H,R,players)
   if(actor)g.drawImage(layer,0,0,W,H)
   if(!won)return
   for(let i=0;i<36;i++){
     const x=(i*137.51+21+8*Math.sin(t*2+i))%W,y=(i*61+t*(15+i%6*4))%H
     if(y>37&&y<137&&Math.abs(x-210)<65)continue
     const s=Math.sin(t*4+i)*.4+.65
     g.fillStyle=i%3?'#ffe692':'#ffffec'
     star(x,y,(2+i%4)*s)
   }
 }
 function animate(now:number){
   if(closed)return
   const blocked=document.hidden||document.querySelector('dialog[open]:not(#result)')
   if(!blocked&&(!last||now-last>=40)){
     if(last)time+=Math.min(.08,(now-last)/1000)
     last=now;draw(quiet()?2:time)
   }
   if(!quiet())frame=requestAnimationFrame(animate)
 }
 ready.then(assets=>{
   if(closed){assets?.sprites.dispose();return}
   if(!assets)throw Error('Portrait fallback')
   layer=assets.layer;stone=assets.stone;actor=assets.sprites
   draw(quiet()?2:0)
   canvas.dataset.ready='true'
   if(!quiet())frame=requestAnimationFrame(animate)
 }).catch(()=>{
   if(closed)return
   // Already-loaded portraits are a fallback if decoding a sheet failed.
   canvas.hidden=true
   canvas.insertAdjacentHTML('afterend','<div class="endteam">'+[1,0,2].map(i=>
     '<img src="../bloodline/'+ids[i]+'.webp" alt="">').join('')+'</div>')
 })
 return ()=>{closed=true;cancelAnimationFrame(frame);actor?.dispose();actor=undefined}
}
