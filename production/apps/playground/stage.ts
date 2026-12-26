import * as T from 'three'
import { blinkClock } from './blink.ts'
import { createSampler } from './pose.ts'

export type View = 'team' | 'duel' | 'boss'
export const centerX = 5.15
export const bossX = 5.86
export const bossScale = 1.24
export const tilt = 0.12

/** Frame the formation, never the trajectory. A boss gets the large stage
 * to itself on the right. Only a boss finish may bring the camera closer. */
export function framing(view: View, aspect: number, fall: number, reduced: boolean) {
  const team = view === 'team'
  const focus = view === 'boss' && !reduced ? T.MathUtils.smoothstep(fall, 0.22, 0.86) : 0
  const width = team ? 21.6 : view === 'boss' ? 24.6 : 21.5
  const height = team ? 18.65 : view === 'boss' ? 12.6 : 10.4
  const span = Math.max(width, height * aspect) * (1 - 0.12 * focus)
  return {
    x: view === 'boss' ? 1.27 + 0.32 * focus : 0,
    y: team ? 3.53 : view === 'boss' ? 4.05 - 1 * focus : 3.35,
    span,
    tall: span / aspect,
  }
}

export const reserves = [
  { x: -6.48, y: 7.52, size: 0.68, phase: 0.21 },
  { x: 6.48, y: 7.52, size: 0.68, phase: 0.78 },
  { x: -6.05, y: -4.46, size: 0.76, phase: 0.94 },
  { x: 6.05, y: -4.46, size: 0.76, phase: 0.48 },
]

/** A painted contact shadow and simple team marks in the ground plane.
 * They require no extra render pass or shadow map on a phone. */
export function footing(parent: T.Object3D, role: 'ally' | 'target' | 'reserve') {
  const active = role !== 'reserve'
  const disk = new T.Mesh(
    new T.PlaneGeometry(6.36, 1.48),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        mark: { value: role === 'ally' ? 1 : active ? -1 : 0 },
        weight: { value: 1 },
        alpha: { value: 1 },
      },
      vertexShader: `varying vec2 p;
   void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 p;
   uniform float mark,weight,alpha;
   void main(){
     float d=length(p);
     float a=.64*weight*(1.-smoothstep(.13,.91,d));
     vec3 c=vec3(.025,.19,.235);
     if(mark!=0.){
       float aa=max(fwidth(d)*.6,.013);
       float dash=mark>0.?1.:smoothstep(-.72,-.52,cos(10.*atan(p.y,p.x+.0001)));
       float rim=(1.-smoothstep(.042,.042+aa,abs(d-.855)))*dash;
       float shine=1.-smoothstep(.008,.008+aa,abs(d-.75));
       float line=max(rim,shine*.75);
       vec3 ink=mark>0.?vec3(1.,.82,.28):vec3(.69,1.,.99);
       c=mix(c,ink,line);
       a=max(a,line);
     }
     gl_FragColor=vec4(c,a*alpha);
   }`,
    }),
  )
  // Draw below all six actors even during a fade.
  disk.rotation.y = -parent.rotation.y
  disk.position.set(0, -0.41, -3.4 * Math.cos(parent.rotation.y))
  disk.renderOrder = -2
  parent.add(disk)
  return (lift: number, alpha = 1) => {
    const material = disk.material
    const w = material.uniforms.weight,
      opacity = material.uniforms.alpha
    if (w) w.value = 1 - 0.56 * lift
    if (opacity) opacity.value = alpha
  }
}

export function standby(root: T.Object3D, clips: T.AnimationClip[], offset: number) {
  const sampler = createSampler(root, clips)
  const eyes = blinkClock(true, true)
  const seconds = clips.find((c) => c.name === 'idle')?.duration || 6
  return {
    blink: eyes.amount,
    look: eyes.look,
    pose(t: number) {
      const phase = T.MathUtils.euclideanModulo(offset + t / seconds, 1)
      sampler.pose('idle', phase)
      eyes.pose('idle', phase)
    },
  }
}
