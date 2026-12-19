// Pixel rectangles [left, top, width, height]. Stable species IDs, independent of balance order.
export const portraits=Object.fromEntries(
 'ember brook fern kite cinder opal thicket aurora star sunroot skytide jade'.split(' ').map((id,n)=>{
  const x=[0,364,722,1085,1448], y=[0,340,706,1086],i=n%4,j=Math.floor(n/4)
  return [id,[x[i]+2,y[j]+2,x[i+1]-x[i]-4,y[j+1]-y[j]-4]]
 }))
export const buildings=[
 [5,836,400,392],[8,2,415,389],[427,13,380,377],[828,2,419,391],
 [15,396,391,420],[420,401,405,416],[864,395,378,423],
 [416,819,410,414],[829,845,421,388]
]
let loading
export function artwork(){
 return loading??=Promise.all(['flock','havly','isles'].map(async name=>{
   const image=new Image()
   image.src=new URL('./'+name+'.webp',import.meta.url).href
   await image.decode()
   return image
 }))
}
buildings.push([14,12,396,395],[430,6,394,407],[840,4,409,402],
 [16,423,404,390],[429,420,394,389],[889,429,290,384],
 [0,939,424,239],[426,815,393,432],[842,807,402,437])
buildings.push([32,0,567,414],[659,0,542,414],[41,415,566,411],
 [647,425,566,402],[76,831,482,422],[712,831,492,422])

// Keep extra sprite sheets out of the initial island decode.
export const tides='puff sprig flint ribbon coral acorn candle squall glacier orchid comet eclipse'.split(' ')
const schools=new Map()
for(const [n,id] of tides.entries()){
 portraits[id]=[n%2*360,Math.floor(n%4/2)*360,360,360,3+Math.floor(n/4)]
}
const forms=Object.keys(portraits)
export function poseRect(id,age=1){
 if(age===1)return portraits[id]
 const n=forms.indexOf(id),cell=n%12
 return [cell%4*320,Math.floor(cell/4)*320,320,320,6+Math.floor(n/12)+(age===2?2:0)]
}
export async function portraitImage(id,age=1){
 const sheet=poseRect(id,age)[4]
 if(!sheet)return (await artwork())[0]
 if(!schools.has(sheet)){
   const img=new Image()
   img.src=new URL((sheet>=6?'./age-'+(sheet-6):'./tides-'+(sheet-2))+'.webp',import.meta.url).href
   schools.set(sheet,img.decode().then(()=>img).catch(e=>{schools.delete(sheet);throw e}))
 }
 return schools.get(sheet)
}
export async function islandImages(team){
 const images=[...await artwork()]
 await Promise.all(team.map(async({id,species=id,age})=>{
   const sheet=poseRect(species,age)[4]
   if(sheet)images[sheet]=await portraitImage(species,age)
 }))
 return images
}
