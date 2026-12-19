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
   for(const [u,v,size] of [[.21,.24,.74],[.31,.29,.96],[.41,.34,.67],[.57,.56,.56],[.52,.64,.39],[.46,.7,.31],[.27,.75,.46]]){
     ctx.save();ctx.translate(w*u,h*v);ctx.scale(size,size);ctx.stroke(glyph);ctx.fill(glyph,'evenodd');ctx.restore()
   }
 }
 return c
}
