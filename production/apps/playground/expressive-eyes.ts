import * as T from 'three'

// One extra draw for both eyes. Sample the two sockets in bind space, retaining
// the actual skin weights so the lids follow both the head and neck.
function sockets(body: T.BufferGeometry) {
  const base = body.getAttribute('position')
  const index = body.index
  if (!index) throw new Error('An indexed skin is needed for the eye sockets')
  const indices: number[] = []
  const vertices = new Map<number, number>()
  const near = (i: number) =>
    base.getX(i) > 2.12 &&
    base.getX(i) < 2.88 &&
    base.getY(i) > 2.98 &&
    base.getY(i) < 3.49 &&
    Math.abs(base.getZ(i)) > 0.06
  for (let i = 0; i < index.count; i += 3) {
    if (!near(index.getX(i)) && !near(index.getX(i + 1)) && !near(index.getX(i + 2))) continue
    for (let off = 0; off < 3; off++) {
      const original = index.getX(i + off)
      const local = vertices.get(original) ?? vertices.size
      vertices.set(original, local)
      indices.push(local)
    }
  }
  const face = new T.BufferGeometry()
  for (const key of ['position', 'normal', 'skinWeight', 'skinIndex']) {
    const attr = body.getAttribute(key)
    const data: number[] = []
    for (const i of vertices.keys()) {
      for (let j = 0; j < attr.itemSize; j++) data.push(attr.getComponent(i, j))
    }
    face.setAttribute(key, new T.Float32BufferAttribute(data, attr.itemSize))
  }
  return face.setIndex(indices)
}

const vertex = `
#include <common>
#include <skinning_pars_vertex>
varying vec3 eye;
void main(){
  float side = sign(position.z);
  vec3 socket = position - vec3(2.52,3.219,side*.43);
  float x = dot(socket,vec3(.68,0.,-.733*side))/.27;
  float y = (socket.y+.081*x)/.13;
  eye=vec3(x,y,side);
  // Curved cornea, taper down to the original skin at the outer lid.
  vec3 forward = vec3(.733,0.,.68*side);
  float depth=dot(socket,forward);
  float outer=min(x,0.);
  float dome=.040-.021*x*x-.024*y*y-.055*outer*outer+.009*y;
  float lift=max(0.,dome-depth)*(1.-smoothstep(.98,1.32,length(vec2(.94*x,.88*y))));
  vec3 transformed = position + .002*normal+forward*(.003+lift);
  #include <skinbase_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
}
`

const fragment = `
#include <common>
varying vec3 eye;
uniform float blink;
uniform vec2 gaze;
float aa(float distance){
  float width=max(.001, fwidth(distance)*.65);
  return 1.-smoothstep(-width,width,distance);
}
void main(){
  // Coordinates run from the outer corner to the snout on both sides.
  float x=eye.x;
  float y=eye.y;
  float x2=x*x;
  float span=max(0.,1.-x2);
  float arch=pow(span,.72);
  float top=1.00*arch-.01*x;
  float bottom=-1.009*arch-.01*x;
  float crease=-.41*span-.045*x;
  top=mix(top,crease,blink);
  bottom=mix(bottom,crease,blink);
  // A warm rim fades gently into the red cheek and occludes the former paint.
  float edge=length(vec2(x*.824,y*.83));
  if(edge>1.26) discard;
  float mask=1.-smoothstep(.935,1.26,edge);
  vec3 base=mix(vec3(.43,.021,.009),vec3(.63,.045,.015),smoothstep(-.92,.56,y));
  float curve=smoothstep(-.7,.12,y-crease);
  base*=mix(vec3(.75,.65,.48),vec3(1.07,1.,.97),curve);
  base*=1.0-.32*smoothstep(.3,1.23,y+x*.26);
  base*=.92+.07*cos(3.*x+1.1);
  base*=1.-.36*exp(-6.0*abs(y-top-.17));
  base+=vec3(.092,.022,.012)*exp(-10.0*abs(y-bottom+.172));
  float shade=smoothstep(.0,.67,top-y);
  vec3 sclera=mix(vec3(.36,.141,.055),vec3(1.,.847,.609),shade);
  sclera*=.79+.21*smoothstep(.0,.27,y-bottom);
  sclera*=1.-.19*x*x;
  // De-skew the iris relative to the eye and mirror the shared gaze.
  vec2 p=vec2((x-.238)*1.95,y-.62*x+.119)-vec2(eye.z*gaze.x,gaze.y);
  float iris=length(p);
  float glow=(1.-smoothstep(-1.08,.27,p.y));
  vec3 gold=mix(vec3(.14,.019,.002),vec3(1.,.45,.008),glow);
  gold+=vec3(.16,.075,.01)*exp(-35.*((iris-.79)*(iris-.79)));
  gold+=vec3(.107,.052,.009)*cos(atan(p.y,p.x)*24.+.16*sin(iris*7.))*smoothstep(.72,.88,iris)*(1.-smoothstep(.89,.96,iris));
  vec3 limbus=vec3(.113,.027,.008);
  vec3 pupil=mix(vec3(.029,.005,.003),vec3(.008,.002,.002),1.-smoothstep(-.73,.17,p.y));
  vec3 irisColor=mix(limbus,gold,aa(iris-.92));
  float core=length((p-vec2(.03,.12))*vec2(1.84,1.29));
  irisColor=mix(irisColor,pupil,1.-smoothstep(.94,1.03,core));
  irisColor+=vec3(.055,.033,.019)*smoothstep(.18,.77,p.y)*(1.-smoothstep(.65,.94,iris));
  vec3 color=mix(sclera,irisColor,aa(iris-1.02));
  color*=.58+.42*shade;
  vec2 light_point=p-vec2(-.325*eye.z,.44);
  color+=vec3(.16,.089,.041)*exp(-17.*dot(light_point,light_point));
  color+=vec3(.99,.92,.82)*aa(length(light_point)-.154);
  color+=vec3(.66,.58,.42)*aa(length(p-vec2(.38*eye.z,-.475))-.064);
  float inside=aa(max(max(y-top,bottom-y),abs(x)-1.));
  color=mix(base,color,inside*(1.-smoothstep(.93,1.,blink)));
  // Keep the lashes over the iris at every stage of the blink.
  float lid=aa(abs(y-top-.018)-(.019+.065*arch+.02*(1.-x)))*aa(abs(x)-1.);

  float lower=aa(abs(y-bottom)-.029)*aa(abs(x)-1.);
  color=mix(color,vec3(.094,.011,.002),.86*lower);
  color=mix(color,vec3(.019,.003,.001),lid);
  gl_FragColor=vec4(color,mask);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`

export function attachEyes(mesh: T.SkinnedMesh, amount: T.IUniform<number>) {
  const gaze = new T.Vector2()
  const material = new T.ShaderMaterial({
    uniforms: { blink: amount, gaze: { value: gaze } },
    transparent: true,
    depthWrite: true,
    vertexShader: vertex,
    fragmentShader: fragment,
  })
  const geometry = sockets(mesh.geometry)
  const eyes = new T.SkinnedMesh(geometry, material)
  eyes.name = 'ClassicEyes'
  eyes.bind(mesh.skeleton, mesh.bindMatrix)
  // The patch stays in the same skeleton space as the avatar.
  eyes.frustumCulled = false
  mesh.add(eyes)
  let time = 0
  return {
    update(dt: number) {
      time += dt
      gaze.set(0.079 * Math.sin(time * 1.37), 0.045 * Math.sin(time * 1.91))
    },
    dispose() {
      mesh.remove(eyes)
      geometry.dispose()
      material.dispose()
    },
  }
}
