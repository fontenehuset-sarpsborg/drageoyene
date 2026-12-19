import {coat} from './traits.mjs'
import {poseRect,portraitImage} from './atlas.mjs'
import {dragon} from './game.mjs';
const TAU=Math.PI*2;
function path(c,fill,stroke,fn,w=2){c.beginPath();fn(c);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}}
function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fillStyle=fill;c.fill()}
function shade(hex,f){let a=parseInt(hex.slice(1),16);return '#'+[a>>16,(a>>8)&255,a&255].map(x=>Math.max(0,Math.min(255,Math.round(x*f))).toString(16).padStart(2,'0')).join('')}
function canvas(c,w,h){let scale=Math.min(devicePixelRatio||1,2);c.canvas.width=w*scale;c.canvas.height=h*scale;c.scale(scale,scale);}
export function drawDragon(el,id){
 const age=Number(el.dataset.age??1),rect=poseRect(id,age)
 if(rect)portraitImage(id,age).then((img)=>{
   if(!el.isConnected||el.dataset.dragon!==id||age!==Number(el.dataset.age??1))return
   const [x,y,w,h]=rect
   el.width=w;el.height=h
   const style=Number(el.dataset.look||0),genes=el.dataset.genes?JSON.parse(el.dataset.genes):undefined
   el.getContext('2d').drawImage(coat(id,img,rect,style,genes),0,0)
   if(el.closest('.fighter,.specimen,.havenMeadow,.evolution,.masteryPanel,.academyPanel,.lineage,.discovery,.codexVista:not(.unknown)')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     import('./island.mjs').then(m=>{if(el.isConnected)m.animatePortrait(el,id,img,rect,style,genes)}).catch(()=>{})
   }
 }).catch(()=>{})
 drawFallback(el,id)
}
function drawFallback(el,id){const d=dragon(id);if(!d)return;let c=el.getContext('2d');canvas(c,320,240);let col=d.color,lit=d.accent,edge=shade(col,.45),shadow=shade(col,.74),light=shade(col,1.18);c.lineJoin='round';c.lineCap='round';
ellipse(c,159,215,108,12,'#061e2480');
// Far wing, curled tail and broad webbed near wing.
path(c,shadow,edge,c=>{c.moveTo(154,145);c.bezierCurveTo(87,123,68,48,80,23);c.bezierCurveTo(104,50,128,27,148,74);c.bezierCurveTo(162,105,175,108,188,128);c.lineTo(164,158)},3);
path(c,lit,edge,c=>{c.moveTo(149,132);c.bezierCurveTo(112,88,100,63,91,42);c.quadraticCurveTo(129,63,141,102);c.lineTo(166,138)},2);
path(c,col,edge,c=>{c.moveTo(127,166);c.bezierCurveTo(78,176,46,169,42,151);c.bezierCurveTo(36,129,59,123,68,139);c.bezierCurveTo(76,152,56,150,56,143);c.bezierCurveTo(52,161,92,162,128,143);c.lineTo(144,169)},3);
path(c,lit,edge,c=>{c.moveTo(51,142);c.lineTo(29,141);c.lineTo(46,122);c.lineTo(60,134)},2);
path(c,shadow,edge,c=>{c.moveTo(169,170);c.bezierCurveTo(187,176,189,196,179,208);c.lineTo(199,209);c.quadraticCurveTo(204,220,180,221);c.lineTo(158,220);c.quadraticCurveTo(149,201,157,177)},3);
path(c,col,edge,c=>{c.moveTo(105,161);c.bezierCurveTo(99,132,125,111,166,116);c.bezierCurveTo(204,119,218,151,203,178);c.bezierCurveTo(188,199,142,205,115,184);c.closePath()},3);
path(c,lit,null,c=>{c.moveTo(175,135);c.bezierCurveTo(199,146,200,167,186,181);c.bezierCurveTo(170,193,143,191,132,180);c.quadraticCurveTo(162,180,175,135)});
path(c,shadow,edge,c=>{c.moveTo(137,173);c.quadraticCurveTo(154,178,149,202);c.lineTo(166,209);c.quadraticCurveTo(162,222,136,220);c.lineTo(118,218);c.quadraticCurveTo(114,194,125,177)},3);
path(c,light,edge,c=>{c.moveTo(155,146);c.bezierCurveTo(127,121,91,79,98,40);c.bezierCurveTo(122,57,123,41,143,63);c.quadraticCurveTo(164,83,176,111);c.lineTo(190,139);c.lineTo(164,153)},3);
path(c,lit,edge,c=>{c.moveTo(163,139);c.bezierCurveTo(134,110,114,82,108,55);c.quadraticCurveTo(128,76,135,84);c.lineTo(145,72);c.quadraticCurveTo(149,104,163,139)},2);
path(c,lit,edge,c=>{c.moveTo(167,139);c.quadraticCurveTo(159,111,150,94);c.quadraticCurveTo(175,108,180,134)},2);
// Neck/head and species-specific crest.
path(c,col,edge,c=>{c.moveTo(169,153);c.bezierCurveTo(175,134,165,112,180,87);c.bezierCurveTo(199,60,234,66,250,88);c.quadraticCurveTo(268,100,278,113);c.quadraticCurveTo(287,127,270,139);c.quadraticCurveTo(245,150,220,133);c.quadraticCurveTo(211,144,208,165);c.quadraticCurveTo(188,174,169,153)},3);
path(c,light,null,c=>{c.moveTo(190,94);c.bezierCurveTo(207,75,240,82,252,105);c.bezierCurveTo(229,95,209,100,192,112);c.closePath()});
if(d.form===0||d.form===2){for(let [x,y] of [[194,82],[211,74]])path(c,lit,edge,c=>{c.moveTo(x-8,y+8);c.quadraticCurveTo(x-14,y-12,x+3,y-28);c.quadraticCurveTo(x+1,y-8,x+10,y+6)},2)}
else {path(c,lit,edge,c=>{c.moveTo(190,92);c.quadraticCurveTo(168,72,177,47);c.quadraticCurveTo(187,63,207,77);c.lineTo(204,93)},3);path(c,lit,edge,c=>{c.moveTo(211,79);c.lineTo(217,44);c.quadraticCurveTo(234,56,233,83)},2)}
path(c,shadow,edge,c=>{c.moveTo(187,107);c.quadraticCurveTo(165,106,164,86);c.quadraticCurveTo(181,82,198,102)},2);
ellipse(c,240,104,13,16,edge);ellipse(c,241,103,10,13,'#fff4ce');ellipse(c,245,104,5.5,10,'#19363c');ellipse(c,247,100,2.5,3,'white');ellipse(c,271,119,2.7,2,edge);
c.beginPath();c.moveTo(247,132);c.quadraticCurveTo(263,137,273,129);c.strokeStyle=edge;c.lineWidth=2;c.stroke();
for(let i=0;i<5;i++)ellipse(c,125+i*11,151+Math.sin(i)*6,3,2,light);for(let i=0;i<3;i++)ellipse(c,216+i*6,119+i%2*5,2.2,2,lit);
}
function rand(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function terrain(c,w,h,arena=false,progress=0){let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#173f57');g.addColorStop(.48,'#6aa9a0');g.addColorStop(1,'#214e58');c.fillStyle=g;c.fillRect(0,0,w,h);let r=rand(90);ellipse(c,w*.77,h*.19,h*.09,h*.09,'#f7dba3');for(let i=0;i<18;i++){let x=r()*w,y=r()*h*.45;ellipse(c,x,y,30+r()*60,4+r()*8,'#d5e6ce35')}
for(let i=0;i<4;i++){let x=w*(i*.31-.04),y=h*(.45+i%2*.06);path(c,'#345b65',null,c=>{c.moveTo(x-w*.14,h*.7);c.lineTo(x+w*.05,y-h*.2);c.lineTo(x+w*.13,y-h*.07);c.lineTo(x+w*.19,y-h*.14);c.lineTo(x+w*.36,h*.7)});}
c.fillStyle='#356f78';c.fillRect(0,h*.60,w,h*.4);for(let i=0;i<55;i++){let x=r()*w,y=h*(.61+r()*.39);ellipse(c,x,y,8+r()*33,.7,'#b0dbcb46')}
if(arena){ellipse(c,w/2,h*.91,w*.54,h*.20,'#183a40');ellipse(c,w/2,h*.84,w*.55,h*.17,'#6b8c75');ellipse(c,w/2,h*.82,w*.50,h*.13,'#a0b590');for(let i=0;i<23;i++)ellipse(c,r()*w,h*(.87+r()*.12),2+r()*8,2,'#d6d6a7');return}
const ix=w*.5,iy=h*.52,iw=w*.38,ih=h*.22;
ellipse(c,ix,iy+ih*.95,iw*1.06,ih*.77,'#0c435c70');
path(c,'#575b53','#374e48',c=>{c.moveTo(ix-iw,iy);c.lineTo(ix-iw*.83,iy+ih*.84);c.lineTo(ix-iw*.42,iy+ih*1.48);c.lineTo(ix+iw*.19,iy+ih*1.62);c.lineTo(ix+iw*.80,iy+ih*.82);c.lineTo(ix+iw,iy);},2);
for(let i=0;i<14;i++){let x=ix-iw+i*iw/7;path(c,i%2?'#737163':'#454c49',null,c=>{c.moveTo(x,iy);c.lineTo(x+iw*.12,iy+ih*.03);c.lineTo(x+iw*.08,iy+ih*(1-Math.abs(x-ix)/iw*.55));c.lineTo(x-iw*.02,iy+ih*.5)})}
ellipse(c,ix,iy,iw,ih,'#9fb275');ellipse(c,ix,iy-4,iw*.95,ih*.92,'#6e986b');
c.beginPath();c.moveTo(ix-iw*.67,iy+ih*.15);c.bezierCurveTo(ix-iw*.1,iy-ih*.5,ix+iw*.08,iy+ih*.7,ix+iw*.65,iy-ih*.28);c.strokeStyle='#d4ba8c';c.lineWidth=12;c.stroke();c.strokeStyle='#e3cf9e';c.lineWidth=7;c.stroke();
function tree(x,y,s){ellipse(c,x+3,y+5,13*s,5*s,'#31594177');c.fillStyle='#635946';c.fillRect(x-2*s,y-21*s,4*s,23*s);for(let i=0;i<3;i++){let yy=y-18*s-i*9*s;path(c,['#356a5b','#488564','#70a576'][i],null,c=>{c.moveTo(x-13*s+i*2*s,yy+8*s);c.lineTo(x,yy-15*s);c.lineTo(x+13*s-i*2*s,yy+8*s)})}}
function hut(x,y,s,k){ellipse(c,x,y+9*s,27*s,8*s,'#355b4680');path(c,'#d3be8f','#8e795c',c=>{c.moveTo(x-18*s,y-12*s);c.lineTo(x+15*s,y-12*s);c.lineTo(x+15*s,y+8*s);c.lineTo(x-18*s,y+8*s)},1);path(c,k,'#4e635c',c=>{c.moveTo(x-25*s,y-10*s);c.lineTo(x,y-35*s);c.lineTo(x+24*s,y-10*s)},2);c.fillStyle='#5a6659';c.fillRect(x-5*s,y-5*s,10*s,13*s);ellipse(c,x+10*s,y-1*s,3*s,3*s,'#ffe0a1')}
for(let i=0;i<17;i++){let a=r()*TAU,rr=.62+r()*.22;tree(ix+Math.cos(a)*iw*rr,iy+Math.sin(a)*ih*rr,.65+r()*.35)}
hut(ix-iw*.37,iy-ih*.12,1.35,'#b7674e');hut(ix+iw*.35,iy-ih*.12,1.3,'#477b96');hut(ix,iy+ih*.45,1,'#bda36b');
if(progress>=3)hut(ix+iw*.12,iy-ih*.55,1.15,'#b66b9c');
if(progress>=6){ellipse(c,ix-iw*.16,iy-ih*.39,27,13,'#b5e8d5');for(let i=0;i<5;i++)ellipse(c,ix-iw*.16+i*6-12,iy-ih*.39,3,2,'#f6d6a2')}
if(progress>=9)hut(ix+iw*.63,iy+ih*.25,1.2,'#c594d2');
if(progress>=12){path(c,'#ebcf92','#977b58',c=>{c.moveTo(ix,iy-ih*.3);c.lineTo(ix-14,iy-ih*.3-45);c.lineTo(ix,iy-ih*.3-65);c.lineTo(ix+14,iy-ih*.3-45)});ellipse(c,ix,iy-ih*.3-54,6,8,'#f9f5cf')}
}
export function drawLandscape(el,progress=0,arena=false){let c=el.getContext('2d'),w=arena?900:850,h=arena?380:480;canvas(c,w,h);terrain(c,w,h,arena,progress)}
