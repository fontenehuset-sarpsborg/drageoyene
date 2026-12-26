import * as T from 'three'

/** One shared surface. Project both poses from above for soft, moving shadows. */
export function createStage(scene: T.Scene, renderer: T.WebGLRenderer) {
  const stage = new T.Group()
  scene.add(stage)
  const map = new T.WebGLRenderTarget(384, 192, {
    generateMipmaps: true,
    minFilter: T.LinearMipmapLinearFilter,
  })
  const top = new T.OrthographicCamera(-11, 11, 5.5, -5.5, 0.05, 20)
  top.position.set(0, 14, 0)
  top.up.set(0, 0, -1)
  top.lookAt(0, 0, 0)
  const white = new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide })
  const surface = new T.ShaderMaterial({
    uniforms: { mask: { value: map.texture }, lift: { value: 0 } },
    vertexShader: `
    varying vec2 p;
    void main(){p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,
    fragmentShader: `
    varying vec2 p;
    uniform sampler2D mask;
    uniform float lift;
    float disk(float d,float r) {
      float aa=max(.003,fwidth(d)*.68);
      return 1.-smoothstep(r-aa,r+aa,d);
    }
    float ring(float d,float r,float w){return disk(abs(d-r),w);}
    void main(){
      vec2 s=p*vec2(1./.947,2.);
      float r=length(s);
      if(r>9.99)discard;
      float a=atan(s.y,s.x+.0001);
      vec3 sky=vec3(.87,.944,.978), ink=vec3(.27,.55,.706), gold=vec3(1.,.745,.28);
      vec3 c=mix(vec3(.967,.99,1.),vec3(.58,.795,.9),smoothstep(1.,10.,r));
      float seam=ring(r,3.4,.03)+ring(r,6.9,.03)+ring(r,8.9,.03);
      float ray=disk(abs(sin(8.*a)*r),.115)*smoothstep(2.,4.,r);
      c=mix(c,ink,.27*clamp(seam+ray,0.,1.));
      // Compass at the centre and separate halo under each starting point.
      vec2 side=vec2(abs(p.x)-4.8,p.y);
      float halo=length(side);
      c=mix(c,sky,.52*disk(halo,2.72));
      c=mix(c,ink,.47*ring(halo,2.78,.05));
      c=mix(c,vec3(.985,1.,1.),.9*ring(halo,2.62,.061));
      vec2 q=abs(s);
      float kite=max(q.x,q.y)*.51+min(q.x,q.y)*1.45;
      c=mix(c,ink,.46*disk(kite,1.2));
      c=mix(c,vec3(1.,.928,.707),disk(kite,.98));
      c=mix(c,ink,disk(kite,.48));
      c=mix(c,ink,1.-disk(r,9.08));
      c=mix(c,vec3(.085,.31,.47),ring(r,9.5,.31));
      c=mix(c,gold,ring(r,9.84,.1)+ring(r,9.03,.064));
      c=mix(c,sky,ring(r,8.88,.051));
      float jewel=abs(r-9.47)*2.45+abs(sin(10.*a))*1.91;
      c=mix(c,gold,disk(jewel,1.));
      c=mix(c,vec3(.62,1.,.987),disk(jewel,.51));
      vec2 uv=p*vec2(1./22.,-1./11.)+.5;
      float shade=0.;
      for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
        vec2 off=vec2(float(i),float(j));
        shade+=textureLod(mask,uv+off*vec2(.01,.02)*(1.+lift),1.58+lift*1.8).r*exp(-.7*dot(off,off));
      }
      c=mix(c,vec3(.06,.19,.38),clamp(shade*(.117-.049*lift),0.,.57));
      gl_FragColor=vec4(c,1.);
    }
   `,
  })
  const floor = new T.Mesh(new T.PlaneGeometry(20, 10).rotateX(-Math.PI / 2), surface)
  floor.position.y = -0.006
  stage.add(floor)
  function band(top: number, bottom: number, y: number, h: number, color: string) {
    const ring = new T.Mesh(
      new T.CylinderGeometry(top, bottom, h, 128, 1, true),
      new T.MeshStandardMaterial({ color, metalness: 0.06, roughness: 0.65 }),
    )
    ring.scale.set(0.947, 1, 0.5)
    ring.position.y = y - h / 2
    stage.add(ring)
  }
  band(10, 9.94, -0.008, 0.098, '#89c3da')
  band(9.94, 9.87, -0.106, 0.097, '#ffc960')
  band(9.87, 9.62, -0.203, 0.21, '#2c5d81')
  band(9.62, 9.46, -0.413, 0.064, '#69b6ce')
  return (lift: number) => {
    stage.visible = false
    scene.overrideMaterial = white
    renderer.setRenderTarget(map)
    renderer.render(scene, top)
    renderer.setRenderTarget(null)
    scene.overrideMaterial = null
    stage.visible = true
    if (surface.uniforms.lift) surface.uniforms.lift.value = lift
  }
}
