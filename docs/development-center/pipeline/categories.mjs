// What an asset can be, and what we ask of it. The limits are starting points,
// not rules of nature: each says where it comes from, and the owner can change
// them on the page. Exceeding one is advice. Only broken data is a failure.
export const categories=Object.freeze([
  ['architecture','Dragon Base Architecture','dragon'],['species','Dragon Species','dragon'],['bodypart','Dragon Body Parts','part'],['evolution','Evolution Stage','dragon'],
  ['building','Buildings','building'],['habitat','Habitats','building'],['npc','NPCs','character'],['event','Events','building'],['landscape','Landscape','landscape'],
  ['vegetation','Vegetation','prop'],['prop','Props','prop'],['egg','Eggs','prop'],['animation','Animation Assets','motion'],['other','Other','prop']
].map(([id,name,profile])=>Object.freeze({id,name,profile})))
export const category=id=>categories.find(c=>c.id===id)||categories.at(-1)
export const isDragon=id=>['architecture','species','bodypart','evolution'].includes(id)
export const sources=Object.freeze(['Tripo','Meshy','Blender','Dragon Isles','Annet'])

// [id, label, unit, smallest, largest, step]
export const limits=Object.freeze([['triangles','Trekanter','',500,500000,500],['materials','Materialer','',1,40,1],['drawCalls','Tegnekall','',1,200,1],['textures','Teksturer','',0,40,1],['textureSize','Største tekstur','px',256,8192,256],['textureMemory','Teksturminne','MB',4,512,4],['bones','Ledd','',0,300,5],['megabytes','Filstørrelse','MB',1,95,1]])
const p=(name,why,x)=>Object.freeze({name,why,...x})
export const profiles=Object.freeze({
  dragon:p('Drage','Spillets drager har 59 500 til 80 600 trekanter i full kvalitet og 25 000 til 31 100 i kamp. De bruker opptil 11 materialer og 11 tegnekall som GLB. Ingen bruker bildeteksturer i dag, så teksturgrensene er et forsiktig valg for mobil.',{triangles:80000,materials:12,drawCalls:36,textures:8,textureSize:2048,textureMemory:64,bones:80,megabytes:15,rig:true,animations:['idle','walk','flight','strike']}),
  part:p('Del av drage','En del skal deles av mange drager. Grensen er rundt en fjerdedel av en hel drage.',{triangles:20000,materials:3,drawCalls:6,textures:4,textureSize:1024,textureMemory:24,bones:30,megabytes:6}),
  building:p('Bygning','Habitatene i spillet har 6 100 til 41 000 trekanter.',{triangles:45000,materials:8,drawCalls:20,textures:8,textureSize:2048,textureMemory:64,bones:20,megabytes:15}),
  landscape:p('Landskap','Starfall Cay har 330 000 trekanter og er den største modellen i spillet.',{triangles:330000,materials:12,drawCalls:30,textures:12,textureSize:2048,textureMemory:128,bones:0,megabytes:40}),
  character:p('Figur','Spillet har ingen 3D-figurer ennå. Grensen følger kampmodellen til en drage.',{triangles:30000,materials:4,drawCalls:10,textures:6,textureSize:1024,textureMemory:32,bones:70,megabytes:10,rig:true}),
  prop:p('Rekvisitt','Kisten og sokkelen i spillet har rundt 1 000 trekanter.',{triangles:5000,materials:3,drawCalls:4,textures:4,textureSize:1024,textureMemory:16,bones:10,megabytes:4}),
  motion:p('Animasjon','Fila skal gi bevegelse til en eksisterende rigg. Formen er mindre viktig.',{triangles:80000,materials:12,drawCalls:36,textures:8,textureSize:2048,textureMemory:64,bones:80,megabytes:15,rig:true,moves:true})
})
export const profileFor=(ws,cat)=>{
  const id=category(cat).profile,own=ws?.get('assetprofile-'+id)?.values||{},basis=profiles[id],out={...basis,id}
  for(const [k,,,lo,hi] of limits)if(Number.isFinite(own[k]))out[k]=Math.min(hi,Math.max(lo,own[k]))
  return {...out,changed:limits.some(([k])=>out[k]!==basis[k])}
}
