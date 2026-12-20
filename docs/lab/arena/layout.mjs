// One layout for 3D, baked poses, HP plates and gesture targets. All
// coordinates in CSS pixels. y is the point where a dragon's feet land.
export function layout(width,top,bottom){
 const {min,max}=Math,h=bottom-top,mid=(top+bottom)/2,x=width/2
 const tall=h>=width*.92
 const seats=[[],[]],belt=[]
 let size
 const seat=(x,y,w)=>({x,y,w})
 if(tall){
   size=min(width*.166,h*.138,86)
   size=max(44,size)
   const stride=min(size*1.16,width*.194)
   for(let i=0;i<5;i++)belt.push({x:x+stride*(i-2),y:mid+((i-2)**2*.068-.123)*size})
   const lead=min(width*.444,h*.252,248),side=min(width*.297,h*.185,176)
   const spread=min(width*.324,lead*.997),room=h-size
   const lift=min(20,Math.max(0,(room-360)*.066))
   const leadRoom=lead*.81+size*.5
   seats[0].push(seat(x,mid+leadRoom+lift*.64,lead))
   seats[1].push(seat(x,mid-.59*size-lead*.22-35-lift*.2,lead))
   for(const sign of [-1,1]){
     seats[0].push(seat(x+sign*spread,bottom-side*.225-30-lift*.22,side))
     seats[1].push(seat(x+sign*spread,top+.806*side+3+lift*.34,side))
   }
 }else{
   size=max(44,min(h*.175,width*.095,82))
   const spacing=min((h-size-6)/4,size*1.15)
   // A shallow stagger keeps the full 44px hit circles on short displays.
   const offset=Math.sqrt(max(0,(size+5)**2-spacing**2))*.5
   for(let i=0;i<5;i++)belt.push({x:x+(offset?(i%2?offset:-offset):(.13-(i-2)**2*.066)*size),y:mid+(i-2)*spacing})
   const span=min(width*.5,h*1.48,725)
   const lead=min(span*.51,h*.59,264),side=min(span*.365,h*.39,185)
   const near=min(span*.48,max(size*.68+lead*.48,span*.39))
   const far=min(span*.795,span-side*.535)
   for(const team of [0,1]){
     const sign=team?1:-1
     seats[team]=[seat(x+sign*near,mid+lead*.24,lead),
       seat(x+sign*far,mid-h*.259+side*.265,side),
       seat(x+sign*far,mid+h*.236+side*.265,side)]
   }
 }
 return {seats,belt,tall,size,width,top,bottom,mid}
}
