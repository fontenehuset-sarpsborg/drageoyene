// tier, marking, palette, hue shift, ink, head pivot, shoulder, tail, wing beat, ornament
export const tiers=['Common','Uncommon','Rare','Epic','Legendary']
export const traits={
 ember:[0,'Cinder bars','Rosefire',-30,'#fff27a',.68,.43,.40,.48,.31,.73,4.7],
 brook:[0,'Tide pearls','Deepwater',34,'#aeffff',.72,.41,.46,.46,.30,.66,3.6],
 fern:[0,'Fern veins','Autumn',-46,'#ffef91',.69,.43,.43,.48,.34,.66,3.1],
 kite:[1,'Thunder forks','Volt blue',-56,'#fffb98',.70,.44,.42,.49,.29,.68,5.7],
 cinder:[1,'Forge plates','Brass',27,'#fff4b0',.69,.45,.44,.47,.34,.72,3.3],
 opal:[2,'Lunar crescents','Orchid ice',66,'#ffe8ff',.71,.43,.47,.45,.29,.68,3.7,'Pearl orbit'],
 thicket:[2,'Blossom rings','Redwood',-32,'#ffadcc',.67,.43,.43,.46,.31,.67,2.8,'Petal orbit'],
 aurora:[3,'Peacock eyes','Borealis',-97,'#87fffd',.68,.40,.48,.45,.30,.69,4.2,'Aurora crest'],
 star:[4,'Solar flares','White flame',-43,'#ffffca',.70,.42,.44,.48,.30,.66,4.9,'Solar crown'],
 sunroot:[1,'Sun petals','Wild lilac',-88,'#ffeffc',.70,.42,.42,.48,.33,.68,3.2],
 skytide:[3,'Cloud spirals','Dusk',53,'#fff5bb',.70,.41,.44,.48,.33,.64,3.5,'Cloud crest'],
 jade:[4,'Crystal facets','Royal sapphire',60,'#ffe997',.68,.40,.40,.45,.30,.69,3.9,'Jade crown'],
 puff:[0,'Bubble rings','Raspberry mist',141,'#efffff',.68,.44,.42,.47,.29,.71,3.8],
 sprig:[0,'Vine curls','Maple blush',-112,'#f0ff92',.72,.41,.43,.49,.32,.68,4.2],
 flint:[1,'Fault lines','Blue basalt',-152,'#ffca69',.69,.47,.44,.51,.30,.70,2.7],
 ribbon:[1,'Kite knots','Seafoam',-107,'#fff5ac',.70,.40,.42,.46,.27,.66,5.9],
 coral:[2,'Shell fans','Lagoon',-52,'#ffdbbe',.71,.42,.46,.47,.29,.66,3.9,'Reef orbit'],
 acorn:[2,'Oak scales','Mulberry',-68,'#d8ff8f',.71,.46,.44,.50,.30,.71,2.6,'Amber orbit'],
 candle:[1,'Wax drops','Ice lantern',159,'#fff4af',.70,.42,.43,.47,.30,.70,4.6],
 squall:[2,'Gale chevrons','Rose thunder',91,'#fff575',.68,.45,.41,.49,.28,.69,3.4,'Voltage orbit'],
 glacier:[3,'Frost spires','Polar violet',72,'#dbffff',.70,.44,.43,.47,.32,.73,2.9,'Rime crest'],
 orchid:[3,'Orchid masks','Sunset garden',-83,'#ffb4ef',.68,.41,.41,.47,.31,.67,3.7,'Bloom crest'],
 comet:[4,'Meteor trails','Ghost fire',-153,'#ffe981',.69,.43,.44,.46,.30,.70,5.1,'Meteor crown'],
 eclipse:[4,'Moon sigils','Crimson dusk',105,'#ffe899',.70,.42,.44,.49,.30,.64,3.8,'Lunar crown']
}
export const rarity=id=>tiers[traits[id][0]]
// Genetic colors are baked once into the skin so the portrait, reduced-motion
// fallback and skinned WebGL mesh all share the same appearance.
export function pigment(ctx,w,h,degrees,flags,accent){
 const pixels=ctx.getImageData(0,0,w,h),a=pixels.data
 const prism=flags.has('Prismatic'),white=flags.has('Albino')
 const tint=accent?parseInt(accent.slice(1),16):0
 const colors=[tint>>16,tint>>8&255,tint&255]
 // Color-wheel matrix per diagonal, not per pixel.
 const angles=Array.from({length:prism?w+h:1},(_,n)=>{
   const r=(degrees+(prism?450*n/(w+h):0))*Math.PI/180
   return [Math.cos(r),Math.sin(r)/Math.sqrt(3)]
 })
 for(let i=0;i<a.length;i+=4){
   if(!a[i+3])continue
   const x=i/4%w,y=Math.floor(i/4/w)
   const [k,s]=angles[prism?x+y:0]
   const R=a[i],G=a[i+1],B=a[i+2],v=(R+G+B)*(1-k)/3
   const light=(.299*R+.587*G+.114*B)/255
   // Pearl white with lilac shadows and rosy midtones keeps dark contours.
   if(white&&!prism){
     const pearl=255*(1-(1-light)**2.8),shade=light*(1-light)
     a[i]=pearl+14*shade;a[i+1]=pearl-53*shade;a[i+2]=pearl+24*shade
   }else{
     const saturation=prism?1.35:1,offset=(1-saturation)*light*255+(white?45:0)
     a[i]=(R*k+v+(B-G)*s)*saturation+offset
     a[i+1]=(G*k+v+(R-B)*s)*saturation+offset
     a[i+2]=(B*k+v+(G-R)*s)*saturation+offset
   }
   // Feathered secondary pigment on the left wing and curled tail.
   if(accent){
     const blend=Math.max(0,1-x/(.55*w))*light*(1-light)*2.55
     for(let j=0;j<3;j++)a[i+j]+=blend*(colors[j]-a[i+j])
   }
 }
 ctx.putImageData(pixels,0,0)
}

// Shared by flat portraits and skinned actors. Sheets 6–7 are hatchlings,
// 8–9 are adults. Young dragons use the original species anchors.
export function anatomy(id,rect){
 const [,,,,,hx,hy,wx,wy,tx,ty]=traits[id]
 const age=rect[4]>=8?2:rect[4]>=6?0:1
 if(age===0)return {age,hx,hy:hy+.035,wx:wx-.055,wy:wy+.06,tx:tx-.06,ty:ty+.015,span:.55}
 if(age===2)return {age,hx:hx+.085,hy:hy-.11,wx:wx+.08,wy:wy-.05,tx:tx-.045,ty:ty+.018,span:1.25}
 return {age,hx,hy,wx,wy,tx,ty,span:1}
}
function ornaments(g,body,w,h,tier,ink,flags){
 const {hx,hy,wx,wy,tx,ty,span,age}=body
 g.save()
 g.globalCompositeOperation='source-over'
 g.scale(w/100,h/100)
 g.lineJoin='round';g.lineCap='round'
 const metal=tier===4?'#ffc049':tier===3?'#bf92ff':tier===2?'#7edcff':ink
 const crest=(x,y,path,color,shine,scale=1)=>{
   g.save();g.translate(x*100,y*100);g.scale(scale*span,scale*span)
   const form=new Path2D(path),paint=g.createLinearGradient(-7,-14,1,3)
   paint.addColorStop(0,'#fffbe2');paint.addColorStop(.35,color);paint.addColorStop(.77,metal);paint.addColorStop(1,'#553057')
   g.strokeStyle='#442538';g.lineWidth=.78;g.stroke(form)
   g.fillStyle=paint;g.fill(form)
   g.lineWidth=.48;g.strokeStyle='#fff7c7';g.stroke(new Path2D(shine))
   g.restore()
 }
 if(flags.has('Unique wings')){
   g.globalAlpha=.77
   // A second swept fan, rooted at the shoulder, rides both wing joints.
   crest(wx,wy,'M2 2Q-2 -16 -23 -18Q-15 -14 -15 -9Q-10 -10 -10 -5Q-5 -7 2 2Z',ink,'M0 0Q-8 -14 -20 -17M0 0Q-9 -12 -14 -10M0 0L-9 -6')
   crest(wx-.03,wy+.012,'M1 1Q-5 -9 -22 -7Q-15 -6 -15 0Q-10 -3 -8 2Q-4 -1 1 1Z',metal,'M-1 0Q-9 -6 -18 -6M-2 0L-13 -1')
 }
 g.globalAlpha=1
 if(flags.has('Special horns')){
   crest(hx+.055,hy-[.15,.154,.099][age],'M-3 0Q-4 -7 -12 -14Q-1 -12 3 -2Q2 2 -3 0Z',metal,'M0 -2Q-2 -9 -10 -13',.84)
   crest(hx-.008,hy-[.12,.11,.082][age],'M3 0Q-1 -9 -9 -10L-15 -15Q-14 -6 -7 -5L-3 1Z',ink,'M0 -2Q-3 -8 -9 -8L-13 -12')
 }
 // Fin and inlaid jewel follow the species-specific tail pivot.
 if(tier>=2||flags.has('Elemental aura')){
   const n=Math.min(tier===4?1.06:.8,(tx-.04)*100/(16*span))
   crest(tx-.03,ty+.025,'M1 1Q-8 -7 -10 -14Q-14 -9 -9 -3L-16 -5Q-12 4 1 1Z',metal,'M-11 -10Q-11 -4 -3 0L-13 -4',n)
   crest(tx-.032,ty+.027,'M-4 0L0 -4L4 0L0 4Z',ink,'M-3 0L0 -3L2 -1',n)
 }
 if(tier>=3){
   crest(hx+.067,hy-[.135,.13,.083][age],'M-6 0L-11 -8L-4 -5L-4 -11L2 -5L5 -8L4 -2L0 1Z',metal,'M-6 -2L0 0L3 -2M-4 -9L-2 -5',tier===4?.79:.59)
 }
 if(flags.has('Elemental aura')||flags.has('Prismatic')){
   g.globalCompositeOperation='destination-over'
   g.shadowColor=ink;g.shadowBlur=w*.038*span
   g.drawImage(g.canvas,0,0,100,100)
   g.shadowBlur=0;g.globalCompositeOperation='source-over'
   for(const [x,y,r] of [[15,43,3],[49,14,2],[85,73,4],[76,82,2]]){
     g.save();g.translate(x,y);g.scale(r*span,r*span)
     g.fillStyle=ink;g.fill(new Path2D('M0 -1Q.1 -.1 .82 0Q.1 .1 0 1Q-.1 .1 -.82 0Q-.1 -.1 0 -1Z'))
     g.restore()
   }
 }
 g.restore()
}

export function coat(id,image,rect,style=0,genes){
 const [base,,,hue,baseInk]=traits[id], [x,y,w,h]=rect
 const body=anatomy(id,rect)
 const tier=genes?.tier??base,flags=new Set(genes?.mutations)
 const ink=genes?.ink||baseInk
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const ctx=c.getContext('2d')
 ctx.drawImage(image,x,y,w,h,0,0,w,h)
 const degrees=(style===2?hue:0)+(genes?.hue||0)
 const accent=ink!==baseInk?ink:null
 if(degrees||accent||flags.has('Prismatic')||flags.has('Albino'))pigment(ctx,w,h,degrees,flags,accent)
 if(style||flags.has('Rare markings')){
   ctx.globalCompositeOperation='source-atop'
   ctx.strokeStyle='#281538';ctx.lineWidth=4;ctx.fillStyle=ink;ctx.lineJoin='round'
   const paths={
    ember:'M-12 -20 L10 -15 L3 20Z',brook:'M0 -16 Q26 12 0 16 Q-26 12 0 -16',
    fern:'M-16 14 Q-16 -12 16 -16 Q14 12 -16 14 M-10 8 L9 -9',
    kite:'M1 -22 L-15 5 H-3 L-6 22 L16 -5 H4 L12 -22Z',
    cinder:'M-17 -9 L0 -17 L17 -9 L12 10 L0 19 L-12 10Z',
    opal:'M10 -17 A18 18 0 1 0 10 17 Q-9 0 10 -17Z',
    thicket:'M0 -8 C-13 -32 -30 -7 -11 0 C-30 16 -3 26 0 9 C16 27 26 0 10 0 C28 -22 2 -25 0 -8',
    aurora:'M-20 0 Q0 -26 20 0 Q0 26 -20 0 M-5 0 A5 5 0 1 0 5 0 A5 5 0 1 0 -5 0',
    star:'M0 -22 L5 -6 L20 0 L5 6 L0 22 L-5 6 L-20 0 L-5 -6Z',
    sunroot:'M0 -22 Q22 -2 0 18 Q-22 -2 0 -22 M0 -14 L0 10',
    skytide:'M0 0 Q1 -10 8 -3 C17 21 -21 21 -15 -3 Q-13 -25 17 -12 Q-20 -15 -3 4Z',
    jade:'M0 -21 L15 0 L0 21 L-15 0Z M0 -17 L0 17 M-14 0 H14',
    puff:'M-17 0 A17 17 0 1 0 17 0 A17 17 0 1 0 -17 0 M-9 0 A9 9 0 1 0 9 0 A9 9 0 1 0 -9 0',
    sprig:'M-18 17 Q-13 -19 6 -18 C27 -18 19 12 4 6 Q-5 -1 8 -8 Q-10 -7 -8 16Z',
    flint:'M-17 -15 L-3 -5 L-8 2 L12 19 L5 3 L17 -3 L1 -4 L6 -17 L-4 -11Z',
    ribbon:'M0 -4 L-17 -18 L-13 7 L-3 3 L-11 20 L1 11 L11 20 L4 2 L17 7 L17 -18Z',
    coral:'M-4 16 L-20 -5 Q-16 -19 -8 -12 Q0 -25 8 -12 Q17 -19 20 -5 L4 16Z M0 8 L0 -12 M-4 9 L-12 -6 M4 9 L12 -6',
    acorn:'M-16 -5 Q0 -24 16 -5 L0 13Z M-18 2 L0 19 L18 2 L14 11 L0 23 L-14 11Z',
    candle:'M0 -22 C-3 -8 -22 1 -9 14 C3 24 22 9 8 -6 Q10 8 4 5Z M0 1 Q-10 13 0 13 Q8 12 0 1',
    squall:'M-19 12 L0 -6 L19 12 L19 20 L0 3 L-19 20Z M-19 -2 L0 -20 L19 -2 L19 5 L0 -11 L-19 5Z',
    glacier:'M-16 9 L-20 -9 L-7 0 L0 -23 L7 0 L20 -9 L16 9 L0 18Z M0 -12 L0 14',
    orchid:'M0 -4 Q-24 -29 -18 -2 L-6 4 Q-19 20 -3 13 L0 22 L3 13 Q19 20 6 4 L18 -2 Q24 -29 0 -4Z M-4 0 L0 7 L4 0Z',
    comet:'M-20 15 L1 -11 A11 11 0 1 1 12 4 L-9 20 L-3 8Z M1 -2 A5 5 0 1 1 11 -2 A5 5 0 1 1 1 -2',
    eclipse:'M-20 -9 Q0 14 20 -9 Q0 33 -20 -9Z M0 -22 L5 -11 L0 -2 L-5 -11Z M0 13 L4 18 L0 22 L-4 18Z'

   }
   const glyph=new Path2D(paths[id])
   ctx.globalAlpha=.78
   if(flags.has('Rare markings')){
     ctx.globalAlpha=.85;ctx.shadowColor=ink;ctx.shadowBlur=5
     for(const [u,v] of [[.28,.49],[.4,.52],[.48,.6],[.54,.73],[.32,.76]]){
       ctx.save();ctx.translate(w*u,h*v);ctx.scale(.38*body.span,.38*body.span);ctx.stroke(glyph);ctx.fill(glyph,'evenodd');ctx.restore()
     }
     ctx.shadowBlur=0;ctx.globalAlpha=.73
   }
   for(const [u,v,size] of [[.21,.24,.74],[.31,.29,.96],[.41,.34,.67],[.57,.56,.56],[.52,.64,.39],[.46,.7,.31],[.27,.75,.46]]){
     ctx.save();ctx.translate(w*u,h*v);ctx.scale(size*body.span,size*body.span);ctx.stroke(glyph);ctx.fill(glyph,'evenodd');ctx.restore()
   }
 }
 ctx.globalAlpha=1
 if(genes)ornaments(ctx,body,w,h,tier,ink,flags)
 return c
}
