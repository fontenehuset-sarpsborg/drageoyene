// Run on arena-mobile's empty loopback seed page, before the game starts.
// Render the same poses twice so every edge is checked against its own alpha.
const {build}=require('esbuild')
const path=require('node:path')

async function runOutline(page,ids){
  const bundle=await build({entryPoints:[path.resolve(__dirname,'../src/lab/arena/actors.ts')],
    format:'iife',globalName:'OutlineQA',bundle:true,write:false})
  await page.addScriptTag({content:bundle.outputFiles[0].text})
  const checks=await page.evaluate(compare,ids)
  console.log('PASS outline, moving contours, glow, clear and intact neighbors',checks)
}

async function compare(ids){
  if(location.hostname!=='127.0.0.1')throw Error('Use the local arena test server')
  const base=document.createElement('base')
  base.href=new URL('lab/arena/',location.href).href
  document.head.append(base)
  const canvas=()=>document.createElement('canvas')
  const copy=canvas(),ctx=copy.getContext('2d',{willReadFrequently:true})
  const width=copy.width=738,height=copy.height=264
  const counts={}
  try{
    for(const mode of ['sprites','live']){
      const surface=canvas()
      if(mode==='live'&&!canvas().getContext('webgl2'))continue
      const renderer=mode==='live'?OutlineQA.createActors(surface):await OutlineQA.createSprites(surface)
      counts[mode]=0
      function draw(players){
        renderer.render(width/1.5,height/1.5,1.5,players)
        ctx.clearRect(0,0,width,height)
        ctx.drawImage(surface,0,0)
        return ctx.getImageData(0,0,width,height).data
      }
      try{
        for(let i=0;i<ids.length;i+=2){
          // A clear middle cell catches color leaking to a bystander.
          const colors=['#ff7755',null,'#78ecff']
          const group=colors.map((_,j)=>({id:ids[(i+[0,2,1][j])%ids.length],
            x:82+164*j,y:141,w:137,dir:j===2?-1:1,pose:i%4?'strike':'idle',
            p:i/ids.length,tilt:.09*Math.sin(i+j),yaw:12*Math.cos(i+j)}))
          const plain=draw(group)
          const marked=draw(group.map((p,j)=>({...p,highlight:colors[j]})))
          for(let j=0;j<group.length;j++){
            const tag=mode+' '+group[j].id
            let border=0,rim=0,glow=0
            for(let y=1;y<height-1;y++)for(let x=j*width/3+1;x<(j+1)*width/3-1;x++){
              const k=(y*width+x)*4,a=plain[k+3],b=marked[k+3]
              // Ignore near-transparent rounding at the very end of the glow.
              if((a===255||!colors[j])&&Math.max(a,b)>2){
                for(let c=k;c<k+4;c++)if(Math.abs(plain[c]-marked[c])>1)throw Error(tag+' tinted body or neighbor')
              }
              if(a||!colors[j])continue
              if(b>4&&b<170)glow++
              if(plain[k-1]>80||plain[k+7]>80||plain[k+3-width*4]>80||plain[k+3+width*4]>80){
                border++
                if(b>165&&(j===0?marked[k]>marked[k+2]:marked[k]<marked[k+2]))rim++
              }
            }
            if(colors[j]&&(border<100||rim<border*.96||glow<100))throw Error(tag+' weak contour '+rim+'/'+border+' or glow '+glow)
            counts[mode]++
          }
          if(i===0&&draw(group).some((v,k)=>Math.abs(v-plain[k])>1))throw Error(mode+' stale outline')
        }
      }finally{renderer.dispose()}
    }
  }finally{base.remove()}
  return counts
}

module.exports={runOutline}
