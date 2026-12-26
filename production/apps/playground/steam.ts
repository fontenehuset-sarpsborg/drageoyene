import * as T from 'three'
import type { EmberFrame } from './ember.ts'

// Four sockets in actor space. The tip is a continuous plume and three
// smaller vents on the back exhale in sequence. Merged cloudlets use a
// single transparent draw call. All motion is a function of the pose time.
function clouds() {
  const shape = new T.SphereGeometry(1, 8, 6)
  const ball = shape.getAttribute('position')
  const surface = shape.getIndex()
  if (!surface) throw Error('Missing steam geometry')
  const positions: number[] = [],
    jet: number[] = [],
    indices: number[] = []
  for (let i = 0; i < 4; i++) {
    const count = i === 0 ? 16 : 12
    for (let j = 0; j < count; j++) {
      const offset = positions.length / 3
      for (let v = 0; v < ball.count; v++) {
        positions.push(ball.getX(v), ball.getY(v), ball.getZ(v))
        jet.push(i, j / count, (j % 3) - 1)
      }
      for (let k = 0; k < surface.count; k++) indices.push(offset + surface.getX(k))
    }
  }
  shape.dispose()
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setAttribute('jet', new T.Float32BufferAttribute(jet, 3))
  g.setIndex(indices)
  return g
}

export function createSteam() {
  const tips = Array.from({ length: 4 }, () => new T.Vector3())
  const uniforms = {
    tips: { value: tips },
    flow: { value: new T.Vector4() },
    pulse: { value: new T.Vector4() },
    shape: { value: new T.Vector4() },
  }
  const mist = new T.Mesh(
    clouds(),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      vertexShader: `
      attribute vec3 jet;
      uniform vec3 tips[4];
      uniform vec4 flow, pulse, shape;
      varying vec3 n;
      varying vec2 cloud;
      void main(){
        float tail=1.-step(.5,jet.x);
        float enabled=mix(flow.z,flow.w,tail);
        float seconds=flow.x, wind=flow.y;
        float power=pulse.x, hit=pulse.y, pressure=pulse.z;
        float size=shape.x, volume=shape.y, particles=shape.z;
        float age=fract(jet.y+seconds*.57+jet.x*.17);
        float breath=.5-.5*cos(seconds*4.38-1.14*jet.x);
        float width=mix(.82+.29*breath,size,tail);
        float lift=mix(.99,1.51,tail)*(.83+.18*breath+.32*power);
        float spread=.68+.68*power+.23*hit;
        float release=smoothstep(.0,.11,age)*(1.-smoothstep(.49,1.,age));
        float wisp=age*age;
        float phase=7.4*age-.73*seconds+.63*jet.x;
        float curl=sin(phase)*age;
        vec3 p=tips[int(jet.x)];
        p.y+=width*lift*(age*(.76+.24*pressure)+.44*pulse.w);
        p.x+=width*(.32*curl-.26*age*(1.-tail)-wind*wisp*1.32+age*jet.z*.35*spread);
        p.z+=width*(.19*cos(phase)*age+.15*jet.z*age);
        float r=(.16+.52*age)*width*spread*(.84+.16*breath);
        r*=enabled*mix(.57,1.,tail)*(.82+.33*particles)*(.7+.3*pressure)*(.75+.25*volume);
        p+=position*vec3(1.,1.14,1.)*r;
        n=normalMatrix*position;
        cloud=vec2(enabled*release*pressure*(.58+.3*volume),age);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,
      fragmentShader: `
      varying vec3 n;
      varying vec2 cloud;
      void main(){
        vec3 normal=normalize(n);
        float top=smoothstep(-.82,.38,normal.y+.3*normal.x);
        float a=cloud.x*smoothstep(.0,.76,normal.z);
        vec3 hue=mix(vec3(.112,.38,.58),vec3(.94,1.,.98),top);
        hue+=vec3(.12,.04,0.)*(1.-cloud.y);
        gl_FragColor=vec4(hue,a);
        #include <colorspace_fragment>
      }
    `,
    }),
  )
  mist.frustumCulled = false
  mist.visible = false
  mist.renderOrder = 1
  mist.name = 'steam'
  return {
    mist,
    tips,
    pose(f: EmberFrame, back: boolean, tail: boolean) {
      const still = f.reduced || !f.motion
      const cloud = f.out < 0 ? 0 : Math.min(1, f.out / 0.66)
      const pressure = still ? f.life : f.out < 0 ? f.life : f.particles * 0.36 * (1 - cloud)
      mist.visible = (back || tail) && pressure > 0
      uniforms.flow.value.set(still ? 0 : f.time * f.motion, f.wind, Number(back), Number(tail))
      uniforms.pulse.value.set(f.power, f.shock, pressure, cloud)
      uniforms.shape.value.set(f.size, f.intensity, f.reduced ? 0 : f.particles, 0)
    },
    dispose() {
      mist.removeFromParent()
      mist.geometry.dispose()
      mist.material.dispose()
    },
  }
}
