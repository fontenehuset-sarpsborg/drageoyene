// Fixed silhouettes for the full fitting review. Each column is a permutation.
const boards=[
 ['Bris',1,1,1,1,1,1,1,0,9,0],
 ['Kongeblå',4,9,6,4,3,2,6,11,1,65],
 ['Skumring',3,4,9,3,11,7,8,7,10,-35],
 ['Tidevann',8,3,4,10,7,6,1,10,5,20],
 ['Koralldyp',7,7,10,12,9,4,7,11,8,15],
 ['Sydvest',5,2,2,8,8,9,9,6,9,-55],
 ['Kaldfront',12,12,12,5,6,12,4,9,2,40],
 ['Sjøgress',6,8,8,11,12,5,5,5,4,-40],
 ['Vulkan',10,11,7,7,5,3,2,3,1,100],
 ['Månesjø',2,10,3,2,2,10,3,2,7,-15],
 ['Sandrev',11,5,5,6,4,11,10,11,0,30],
 ['Dypstrøm',9,6,11,9,10,8,6,1,6,-75]
]
export const collection=boards.map(([name,horn,neck,back,tail,hook,feet,coat,a,b,build])=>({name,
 opts:{horn,neck,back,tail,hook,feet,coat,hornMat:a,neckMat:b,backMat:a,tailMat:b,hookMat:a,feetMat:b,build,
  scale:1,handScale:.8,moonHeight:1,scales:true,recess:true,claws:a+1}
}))
