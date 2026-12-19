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
 jade:[4,'Crystal facets','Royal sapphire',60,'#ffe997',.68,.40,.40,.45,.30,.69,3.9,'Jade crown']
}
export const rarity=id=>tiers[traits[id][0]]
export function coat(id,image,rect,style=0){
 const [tier,,,hue,ink]=traits[id], [x,y,w,h]=rect
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 const ctx=c.getContext('2d')
 ctx.drawImage(image,x,y,w,h,0,0,w,h)
 // Rotate chroma in pixel space for consistent results even without Canvas.filter.
 if(style===2){
   const pixels=ctx.getImageData(0,0,w,h),a=pixels.data
   const r=hue*Math.PI/180,k=Math.cos(r),s=Math.sin(r)/Math.sqrt(3)
   for(let i=0;i<a.length;i+=4){
     const R=a[i],G=a[i+1],B=a[i+2],v=(R+G+B)*(1-k)/3
     a[i]=R*k+v+(B-G)*s;a[i+1]=G*k+v+(R-B)*s;a[i+2]=B*k+v+(G-R)*s
   }
   ctx.putImageData(pixels,0,0)
 }
 if(style){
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
    jade:'M0 -21 L15 0 L0 21 L-15 0Z M0 -17 L0 17 M-14 0 H14'
   }
   const glyph=new Path2D(paths[id])
   for(const [u,v,size] of [[.21,.24,.74],[.31,.29,.96],[.41,.34,.67],[.57,.56,.56],[.52,.64,.39],[.46,.7,.31],[.27,.75,.46]]){
     ctx.save();ctx.translate(w*u,h*v);ctx.scale(size,size);ctx.stroke(glyph);ctx.fill(glyph,'evenodd');ctx.restore()
   }
 }
 return c
}
