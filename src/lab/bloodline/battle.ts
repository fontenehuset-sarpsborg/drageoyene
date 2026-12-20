// The four combat ids belong to the resolver. Only the render list can
// contain this fifth id, so an opposing Embertail keeps its own appearance.
import * as T from 'three'
import {makeBrood as regular} from '../shapes'
import {makeDragon} from './dragon'
import {ids,getLook,rarities} from './spec'

export const previewSlot=4
const props=new URLSearchParams(location.search)
const raw=props.get('species')||''
const id=ids.includes(raw)?raw:'nightveil'
export const look=getLook(id)
const {tier}=look
const query=new URLSearchParams({species:id})
export const back='<a href="../bloodline/?'+query.toString()+'">Back to Dragon Book</a>'
export const note='<p><strong>'+rarities[tier]+' '+look.name+'</strong> · Cosmetic preview<br>Uses Embertail’s Fire attacks and stats.</p>'
export const picture='../bloodline/'+id+'.webp'
export const portrait='../bloodline/faces.webp?pages=50) '+(100*ids.indexOf(id)/(ids.length-1))+'% 50% / '+(100*ids.length)+'%'
export const effect='Lineage'
export const tones=[look.ink,look.shadow,look.accent,look.glow,'#ffffff']
export function apply(){
 document.title=look.name+' · Practice Arena · Dragon Isles'
 Object.assign(document.body.dataset,{species:id,tier,mark:look.mark})
 document.body.style.setProperty('--study','url('+picture+') center / contain no-repeat')
}

const scale=.742
export function makeBrood(index:number,small:boolean){
 if(index!==previewSlot)return regular(index,small)
 const actor=makeDragon(id,true)
 const root=new T.Group()
 root.name=look.name
 root.scale.setScalar(scale)
 root.rotation.set(-.245,-.555,0,'XYZ')
 root.add(actor.root)
 return {root,pose:actor.pose,mouth:actor.mouth}
}

// The same single render used in the gallery. Match the orthographic
// framing from scene.ts to put its feet on the perch. This still follows
// the stage's lunge and recoil motion on devices without WebGL.
export function drawStudy(c:CanvasRenderingContext2D,img:HTMLImageElement,o:any){
 const rise=tier===4?.60:tier>=2?.23:0
 const span=6.98*scale
 const base=(2.5+rise*.48)*scale
 c.drawImage(img,-span/2,-span/2-base,span,span)
 c.restore()
 const {x,y,dir,tilt,lift}=o
 const a=1.81,b=2.31
 return {x:x+dir*(a*Math.cos(tilt)-b*Math.sin(tilt))*o.scale,
         y:y-lift-(a*Math.sin(tilt)+b*Math.cos(tilt))*o.scale}
}
