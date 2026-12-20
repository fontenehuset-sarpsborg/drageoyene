import * as T from 'three'
import {makeLand} from './terrain'
import {makeHabitat} from './habitats'
import {harbour} from './harbour'
import {plots} from './sites.mjs'
export function bake(){
 const w=1600,h=1200,scale=2
 const scene=new T.Scene()
 const camera=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,40,5500)
 const angle=32*Math.PI/180
 camera.position.set(0,3000*Math.sin(angle),3000*Math.cos(angle))
 camera.lookAt(0,0,0)
 const world=makeLand()
 scene.add(world,harbour())
 for(const [id,[x,y]] of Object.entries(plots)){
   const den=makeHabitat(id as any)
   den.position.set(x,2,y/Math.sin(angle))
   scene.add(den)
 }
 const render=new T.WebGLRenderer({alpha:true,preserveDrawingBuffer:true,antialias:true})
 render.setSize(w*scale,h*scale)
 render.shadowMap.enabled=true
 render.shadowMap.type=T.PCFSoftShadowMap
 const sun=new T.DirectionalLight(0xffedd1,2.28)
 sun.position.set(-950,1550,750)
 Object.assign(sun.shadow.camera,{left:-1050,right:1050,top:1120,bottom:-1120,near:100,far:4200})
 sun.shadow.mapSize.set(4096,4096)
 sun.shadow.normalBias=.75;sun.shadow.bias=-.00019;sun.castShadow=true
 const rim=new T.DirectionalLight(0xffedbe,.58)
 rim.position.set(200,300,-700)
 const ambient=new T.HemisphereLight(0xfffbff,0x9e9fdc,1.79)
 scene.add(sun,rim,ambient)
 render.render(scene,camera)
 console.log('Starfall mesh',render.info.render.triangles)
 const data=render.domElement.toDataURL('image/webp',.948)
 if(!data.startsWith('data:image/webp'))throw Error('Need a WebP encoder')
 render.dispose()
 return data.split(',')[1]
}
