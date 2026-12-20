import * as T from 'three'

// The second attachment stores the chosen tint on the visible surface.
// Depth, coverage, joints and orientation are shared with the color draw.
// A single pass expands this mask BEHIND the actors, never over their faces.
export function outlinePass(renderer:T.WebGLRenderer){
  const target=new T.WebGLRenderTarget(1,1,{count:2,samples:2,resolveDepthBuffer:false})
  const [base,mask]=target.textures
  mask.generateMipmaps=true
  mask.minFilter=T.LinearMipmapLinearFilter
  const uniforms={base:{value:base},mask:{value:mask},stepUV:{value:new T.Vector2()},lod:{value:0}}
  const material=new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,blending:T.NoBlending,
    vertexShader:`
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      uniform sampler2D base,mask;
      uniform vec2 stepUV;
      uniform float lod;
      varying vec2 at;
      void main(){
        vec4 actor=texture2D(base,at);
        gl_FragColor=actor;
        if(actor.a>=1.)return;
        vec4 glow=textureLod(mask,at,lod);
        if(glow.a<=0.)return;
        vec4 edge=vec4(0.);
        vec2 d=vec2(1.,0.);
        for(int i=0;i<12;i++){
          vec4 tap=textureLod(mask,at+d*stepUV,0.);
          if(tap.a>edge.a)edge=tap;
          d=mat2(.8660254,.5,-.5,.8660254)*d;
        }
        vec3 ink=edge.a>0.?edge.rgb/edge.a:glow.rgb/glow.a;
        float soft=.63*smoothstep(0.,.36,glow.a);
        float opacity=mix(soft,1.,smoothstep(0.,1.,edge.a));
        gl_FragColor+=vec4(ink,1.)*(1.-actor.a)*opacity;
      }
    `
  })
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),material)
  quad.frustumCulled=false
  return {
    render(scene:T.Scene,camera:T.Camera,width:number,height:number,ratio:number){
      target.setSize(width,height)
      renderer.setRenderTarget(target)
      renderer.render(scene,camera)
      renderer.setRenderTarget(null)
      const r=2.15*ratio
      uniforms.stepUV.value.set(r/width,r/height)
      uniforms.lod.value=Math.max(0,Math.log2(3.7*r))
      renderer.render(quad,camera)
    },
    dispose(){quad.geometry.dispose();material.dispose();target.dispose()}
  }
}

// Cache only the used cells. Build the contour from the alpha of the exact
// held pose, then apply the actor's transform to both layers at draw time.
export function spriteEdges(width:number,height:number){
  const cache=new Map<string,{image:HTMLCanvasElement,pad:number}>()
  const stamp=document.createElement('canvas')
  const pen=stamp.getContext('2d')!
  function get(sheet:HTMLImageElement,pose:string,col:number,row:number,color:string,scale:number){
    const radius=Math.min(6,Math.max(1.5,Math.round(4.3/scale)*.5))
    const key=[pose,col,row,color,radius].join('/')
    const cached=cache.get(key)
    if(cached){cache.delete(key);cache.set(key,cached);return cached}
    const pad=Math.ceil(radius*3.5)
    const image=document.createElement('canvas')
    image.width=width+2*pad;image.height=height+2*pad
    if(stamp.width!==image.width) {stamp.width=image.width;stamp.height=image.height}
    pen.globalCompositeOperation='source-over'
    pen.clearRect(0,0,stamp.width,stamp.height)
    for(let i=0;i<16;i++){
      const angle=i*Math.PI/8
      pen.drawImage(sheet,col*width,row*height,width,height,pad+radius*Math.cos(angle),pad+radius*Math.sin(angle),width,height)
    }
    pen.globalCompositeOperation='source-in'
    pen.fillStyle=color
    pen.fillRect(0,0,stamp.width,stamp.height)
    const ctx=image.getContext('2d')!
    ctx.shadowColor=color
    ctx.shadowBlur=radius*2.5
    ctx.drawImage(stamp,0,0)
    const result={image,pad}
    if(cache.size>=64){
      const oldest=cache.keys().next().value!
      cache.get(oldest)!.image.width=0
      cache.delete(oldest)
    }
    cache.set(key,result)
    return result
  }
  function clear(){
    for(const {image} of cache.values())image.width=0
    cache.clear();stamp.width=0
  }
  return {get,clear}
}
