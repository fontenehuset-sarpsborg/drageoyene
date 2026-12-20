// Coordinates shared by the orthographic scene, the touch surface and the spell arc.
// Index 0 is the lead. The other two slots sit a little farther from the spell arc.
export function layout(width,top,bottom,tall){
 const min=Math.min,max=Math.max
 const h=bottom-top,mx=width/2,my=(top+bottom)/2
 const teams=[[],[]],moves=[]
 const slot=(x,y,w)=>({x,y,w})
 let size
 if(tall){
   const spread=min(width*.192,h*.182,104)
   size=max(44,min(spread-6,h*.138,85))
   for(let i=-2;i<=2;i++){
     moves.push({x:mx+spread*i,y:my+(i*i-2)*size*.105})
   }
   const band=(h-size*1.45)/2
   const lead=min(width*.461,band*.84,255),rear=min(width*.307,band*.64,189)
   const gap=min(width*.338,lead*.89)
   // Put the active dragon at the near end of the casting arc. Clearance
   // accounts for the feet, shadow and the foliage below each island.
   teams[0].push(slot(mx,bottom-band+lead*.72-Math.max(0,9-(h-374)*.06),lead))
   teams[1].push(slot(mx,top+band-lead*.412-min(13,band*.065),lead))
   for(const sign of [-1,1]){
     teams[0].push(slot(mx+sign*gap,bottom-rear*.45,rear))
     teams[1].push(slot(mx+sign*gap,top+rear*.765,rear))
   }
 }else{
   size=max(44,min(width*.09,h*.28,76))
   const shift=size*.55,dy=min((h-size)*.24,size*.76)
   // A staggered fan gives the outer spells room even at 568 × 320.
   for(let i=-2;i<=2;i++){
     moves.push({x:mx+(i%2?shift:-shift),y:my+dy*i})
   }
   const span=min(width*.5,670)
   const lead=min(span*.513,h*.69,267),rear=min(span*.381,h*.419,182)
   const near=min(span*.47,size*1.22+lead*.50),far=span*.795
   for(const side of [0,1]){
     const sign=side?1:-1
     teams[side]=[slot(mx+sign*near,my+lead*.14,lead),
       slot(mx+sign*far,my-h*.237+rear*.12,rear),
       slot(mx+sign*far,my+h*.257+rear*.12,rear)]
   }
 }
 return {teams,moves,size,tall,top,bottom,width,height:h}
}
