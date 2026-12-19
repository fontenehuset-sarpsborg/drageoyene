import {artwork,buildings} from './atlas.mjs'
// Hand-drawn terrain in world coordinates
export const plots=[[35,27],[53,25],[69,38],[27,47],[46,46],[61,56],[38,65],[52,76],[73,72]];
export const route=[[12,69],[23,46],[13,23],[34,17],[43,38],[34,66],[48,81],[61,60],[58,23],[75,16],[87,40],[81,74]];
export function world(el,map,sites){
 const c=el.getContext('2d');el.width=1800;el.height=1080;c.scale(1.8,1.8);
 let seed=181;const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const oval=(x,y,w,h,f)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()};
 const poly=(points,f)=>{c.fillStyle=f;c.beginPath();for(let p of points)c.lineTo(...p);c.closePath();c.fill()};
 const grad=c.createLinearGradient(0,0,0,600);grad.addColorStop(0,'#153e65');grad.addColorStop(.6,'#0e8796');grad.addColorStop(1,'#104e70');c.fillStyle=grad;c.fillRect(0,0,1000,600);
 for(let i=0;i<800;i++)oval(r()*1000,r()*600,2+r()*19,r()+.2,'#affaff28');
 function island(x,y,w,h,k){
 let pts=Array.from({length:68},(_,i)=>{let a=i*Math.PI/34,t=1+.056*Math.sin(a*5)+.04*Math.cos(a*9)+r()*.025;return [w*Math.cos(a)*t,h*Math.sin(a)*t]});
 for(let [scale,dy,col] of [[1.13,20,'#6ef4da38'],[1.065,19,'#9bffe896'],[1.025,17,'#fcde9a'],[1,12,'#825544'],[1,3,'#bf834e'],[1,0,'#ffe4a4'],[.94,-4,['#bada6a','#7cd7af','#c4c0ed'][k]],[.88,-6,['#78af52','#429e7a','#878aba'][k]]])poly(pts.map(([a,b])=>[x+a*scale,y+b*scale+dy]),col);
 for(let i=0;i<w;i++){let a=r()*6.28,t=Math.sqrt(r())*.84;oval(x+Math.cos(a)*w*t,y+Math.sin(a)*h*t,1+r()*4,1+r()*2,'#fff3ae55')}
 for(let i=0;i<w/6;i++){let a=r()*6.28,xx=x+Math.cos(a)*w*.78,yy=y+Math.sin(a)*h*.78,sz=(.5+r()*.65)*(map?.54:1);if(!map&&plots.some(([u,v])=>Math.hypot(xx-u*10,yy-v*6)<74))continue;
 c.save();c.translate(xx,yy);c.scale(sz,sz);oval(4,4,18,6,'#234b4355');c.fillStyle='#714433';c.fillRect(-3,-17,6,20);
 for(let j=0;j<3;j++){let l=18-3*j,b=-5-j*11;poly([[-l,b],[0,b-31],[l,b],[0,b+5]],['#135c54','#198463',k===2?'#e3f8ff':'#8acc5a'][j]);poly([[0,b-30],[l,b],[0,b+5]],'#0b395741')}c.restore()}
 }
 if(map){for(let i=0;i<12;i++){let [x,y]=route[i];island(x*10,y*6,68,43,Math.floor(i/4))}
 c.lineWidth=5;c.strokeStyle='#fff3c4';c.setLineDash([3,12]);c.lineCap='round';c.beginPath();route.forEach(([x,y])=>c.lineTo(x*10,y*6));c.stroke();return}
 artwork().then(([,build,shore])=>{
  if(!el.isConnected)return
  c.drawImage(shore,50,0,900,600)
  sites.forEach((p,i)=>{
    if(!p)return
    const rect=buildings[p.t],size=107+8*p.l
    c.drawImage(build,...rect,plots[i][0]*10-size/2,plots[i][1]*6-size*.74,size,size)
  })
 }).catch(()=>island(495,295,395,237,0))
}
