// Ultimate crests travel with the projectile and unfold again on contact.
// Normalized paths keep the same silhouettes on the lead and the reserves.
// Art is supplied by magic.ts so the two effects share a single path cache.
import type {Effects,Pen,Tones} from './magic'

const {sin,cos,PI}=Math
const tau=PI*2
const silhouettes={
  phoenix:'M0 .93 Q-.28 .3 -.31 -.03 L-.62 -.45 Q-.38 -.5 -.22 -.42 L-.22 -.68 L-.52 -.89 Q-.13 -.87 0 -1.23 Q.13 -.87 .52 -.89 L.22 -.68 L.22 -.42 Q.38 -.5 .62 -.45 L.31 -.03 Q.28 .3 0 .93',
  wave:'M-1.42 .7Q-1 .55 -.91 -.23 Q-.81 -1.4 .42 -1.17 Q1.31 -1.05 1.24 .12 Q1 -.28 .79 -.22 Q.99 .05 .84 .32 Q.47 -.13 .2 .15 Q-.24 .65 .99 .81 Q.18 1.25 -1.42 .7',
  foam:'M-1.02 .11C-.92 -.8 -.27 -1.55 .62 -1.14 Q1.4 -.81 1.25 .17 Q1 -.16 .86 -.11 Q.98 .08 .9 .48 Q.35 -.14 .04 .37 Q-.09 -.28 .53 -.39 Q.08 -.81 -.47 -.2 Q-.16 -.71 .21 -.76 Q-.43 -.86 -1.02 .11',
  crownleaf:'M0 1.33 C-.21 .82 -1.12 .17 -.45 -.68 Q-.42 -.32 -.29 -.23 Q-.37 -.82 0 -1.27 Q.42 -.79 .26 -.22 Q.49 -.31 .45 -.74 C1.16 .21 .11 .86 0 1.33',
  cloud:'M-1.23 .36 Q-1.34 -.32 -.66 -.32 Q-.37 -1.19 .26 -.56 Q.74 -.91 .9 -.22 Q1.5 -.13 1.13 .42 Q.82 .7 -.12 .48 Q-.92 .84 -1.23 .36',
  spiral:'M-.35 .8C-1.35 .11 -.79 -1.04 .41 -.99 C1.54 -.94 1.31 .73 .32 .57 C-.32 .46 -.08 -.28 .31 -.07 C.19 -.28 .07 -.39 -.21 -.26 Q-.69 .09 -.35 .8',
  basalt:'M0 -1.22L.48 -.1L.34 .75L-.17 .94L-.54 .46L-.38 -.6Z',
  fracture:'M0 -1.18L.49 -.1L.24 .13L.44 .38L.13 .51L.32 .75L-.09 .9L-.27 .45L.04 .18L-.23 -.13L.11 -.36Z',
  bat:'M-.11 .36 Q.39 -.48 .86 -.52 Q1.68 -.81 2.15 -1.41 Q2.09 -.24 1.39 .35 Q1.28 .03 .91 .64 Q.71 .29 .29 .97Z',
  eye:'M.05 -.05Q.37 -.03 .64 -.33Q.55 .31 .05 -.05',
  claw:'M-1.29 .57Q-.13 -.07 .42 -.96 L.4 -.54L1.47 -1.29Q.77 .02 -.06 .37L.23 -.12Q-.3 .34 -1.29 .57',
  crescent:'M.83 -.91C-.17 -1.12 -.47 .42 .57 .48Q.96 .51 1.18 .25C.58 1.69 -1.32 1.18 -1.21 -.22C-1.1 -1.27 .14 -1.64 .83 -.91',
  ember:'M-.89 .45Q-.52 .12 -.11 -.69L-.04 -.38L.78 -1.19Q.48 -.57 .71 -.25 Q1.15 .4 .35 .94Q.66 .45 .4 .18Q.36 .55 -.35 .92Q-.12 .66 -.21 .39L-.89 .45',
}
type Shape=keyof typeof silhouettes
const paths:Partial<Record<Shape,Path2D>>={}
function form(c:Pen,key:Shape,x:number,y:number,r:number,a:number,color:string,rim?:string,w=.10){
  if(r<.35)return
  const path=paths[key]??=new Path2D(silhouettes[key])
  c.save();c.translate(x,y);c.rotate(a);c.scale(r,r)
  if(rim){
    c.lineWidth=w;c.strokeStyle=rim;c.stroke(path)
  }
  c.fillStyle=color;c.fill(path);c.restore()
}

export function ultimates({stamp,halo,circle,bubble,leaf,eclipse,bolt,seed,ease}:Effects){
  function phoenix(c:Pen,t:Tones,r:number,spread:number){
    for(const side of [-1,1]){
      c.save();c.scale(side,1)
      for(let i=0;i<4;i++){
        const a=.54-.71*spread+i*.32
        const length=r*(1.45-i*.19)
        stamp(c,'feather',.07*r,0,length,a,t[1],t[0],.12)
        stamp(c,'feather',.07*r,0,length*.82,a-.06,t[2])
        stamp(c,'feather',.07*r,0,length*.61,a-.09,t[3])
      }
      c.restore()
    }
    form(c,'phoenix',0,0,r*.86,0,t[3],t[0])
    form(c,'phoenix',0,0,r*.55,0,t[4])
    stamp(c,'blaze',0,r*.74,r*.54,-1.57,t[2],t[1])
  }
  function wave(c:Pen,t:Tones,r:number,u:number){
    form(c,'wave',0,0,r,0,t[1],t[0],.15)
    form(c,'wave',0,-r*.07,r*.84,.09,t[2])
    form(c,'foam',0,0,r,0,t[4],t[0],.058)
    for(let i=0;i<5;i++){
      const a=3.75+i*.54
      bubble(c,t,cos(a)*r*(1+u*.47),sin(a)*r*(1.25+u*.46),r*(.093+.13*seed(i)))
    }
  }
  function tree(c:Pen,t:Tones,r:number,u:number){
    for(const side of [-1,1]){
      c.save();c.scale(side,1)
      for(let i=0;i<3;i++){
        const k=1-i*.25
        stamp(c,'thorn',r*.04,r*.57,r*k*(1.31+.38*u),i*.46-.23,t[1],t[0],.12)
        leaf(c,t,r*(.89+.3*u),r*(.24-i*.37),r*.57,.49-i*.62)
      }
      c.restore()
    }
    form(c,'crownleaf',0,0,r,0,t[2],t[0],.13)
    form(c,'crownleaf',0,r*.17,r*.63,0,t[3])
    stamp(c,'shard',0,r*.17,r*.64,PI*.5,t[1])
  }
  function tempest(c:Pen,t:Tones,r:number,u:number){
    form(c,'cloud',0,-r*.56,r,0,t[0],t[1],.12)
    form(c,'cloud',0,-r*.68,r*.81,.04,'#8961bc')
    for(const side of [-1,1]){
      c.save();c.scale(side,1);c.translate(r*(.8+u*.66),r*.84);c.rotate(1.01)
      bolt(c,t,r*1.19,r*.22,u*.17,false);c.restore()
    }
    stamp(c,'spark',-.03*r,.19*r,r,.14,t[2],t[0],.16)
    stamp(c,'spark',0,r*.14,.8*r,.14,t[3])
    stamp(c,'spark',0,r*.10,.53*r,.14,t[4])
  }
  function smoke(c:Pen,t:Tones,r:number,u:number){
    for(let i=0;i<4;i++){
      const a=i*PI*.5+u*.74
      const k=r*(1.06+u*.14)
      form(c,'cloud',r*.72*cos(a),r*.61*sin(a),k*.81,a+1.33,t[1],t[0])
      form(c,'cloud',r*.78*cos(a),r*.66*sin(a),k*.74,a+1.33,t[2])
    }
    form(c,'spiral',0,0,r,u*1.06,t[0],t[1])
    form(c,'spiral',0,0,r*.81,u*1.06,t[3])
    stamp(c,'star',.35*r,-.43*r,r*.37,u,t[4])
  }
  function meteor(c:Pen,t:Tones,r:number,a:number){
    form(c,'ember',0,0,r*1.4,a,t[1],t[0],.14)
    form(c,'ember',0,0,r*1.25,a,t[2])
    circle(c,0,0,r*.69,t[0])
    circle(c,0,0,r*.73,t[3],r*.13)
    form(c,'fracture',0,0,.63*r,a,t[2])
    stamp(c,'star',.23*r,-.34*r,r*.34,.23,t[4])
  }
  function pyre(c:Pen,t:Tones,r:number,u:number){
    for(const i of [1,-1,0]){
      const x=r*i*(.59+.32*u),y=r*(i?.23:0),k=r*(i?.77:1.1)
      stamp(c,'blaze',x,y-.13*r,1.37*k,i*.45-PI*.5,t[2],t[0],.094)
      form(c,'basalt',x,y,k,i*.39,t[0],t[3],.08)
      form(c,'fracture',x,y,k*.94,i*.39,t[2])
      stamp(c,'shard',x,y+.11*r,k*.43,PI*.5+i*.43,t[3])
    }
  }
  function phantom(c:Pen,t:Tones,r:number,u:number){
    for(const i of [-1,1]){
      c.save();c.scale(i,1);c.rotate(.37-.49*u)
      form(c,'bat',0,0,.89*r,0,t[0],t[3])
      form(c,'bat',0,-.02*r,.76*r,0,t[1])
      form(c,'bat',0,-.03*r,.65*r,0,t[2])
      c.restore()
    }
    form(c,'crownleaf',0,0,r*.79,PI,t[0],t[3],.13)
    for(const i of [-1,1]){
      c.save();c.scale(i,1)
      form(c,'eye',.02*r,.03*r,r*.70,0,t[4]);c.restore()
    }
    stamp(c,'blaze',0,r*.50,r*.46,1.57,t[3],t[0],.12)
  }
  function moon(c:Pen,t:Tones,r:number,u:number){
    for(let i=0;i<3;i++){
      const a=i*2*PI/3+u*.91-.29
      stamp(c,'star',cos(a)*r*1.55,sin(a)*r*1.55,r*.28,a,t[4],t[1],.21)
    }
    form(c,'crescent',0,0,r,-.48+u*.28,t[2],t[0],.17)
    form(c,'crescent',r*.03,-r*.07,r*.93,-.48+u*.28,t[3])
    form(c,'crescent',r*.09,-r*.14,r*.85,-.48+u*.28,t[4])
    stamp(c,'star',.49*r,-.42*r,r*.62,.23,t[3],t[0],.16)
    stamp(c,'star',.49*r,-.42*r,r*.34,.23,t[4])
  }
  function hunt(c:Pen,t:Tones,r:number,u:number){
    for(let i=-1;i<2;i++){
      const x=i*r*.31,y=i*r*(.43+.23*u),k=i?r*.74:r
      form(c,'claw',x,y,k,.08,t[1],t[0],.18)
      form(c,'claw',x,y,k*.91,.08,t[3])
      form(c,'claw',x,y,k*.72,.08,t[4])
    }
  }

  function crest(c:Pen,id:string,t:Tones,r:number,q:number,flying=false){
    if(r<.5)return
    const open=flying?.55-.43*cos(q*tau):ease(q*3.5)
    c.save()
    halo(c,0,0,r*1.88,t[2])
    if(id==='ember')phoenix(c,t,r,open)
    if(id==='brook')wave(c,t,r,open)
    if(id==='fern')tree(c,t,r,open)
    if(id==='voltclaw')tempest(c,t,r,open)
    if(id==='ashdrift')smoke(c,t,r,q)
    if(id==='cinderwing'){
      if(!flying)for(let i=0;i<3;i++){
        const a=2.095*i+q*1.95-.67
        stamp(c,'blaze',r*1.12*cos(a),r*1.12*sin(a),r*.64,a+.5,t[2],t[0],.11)
      }
      meteor(c,t,r*1.07,.68+q*.24)
    }
    if(id==='duskfire')pyre(c,t,r,open)
    if(id==='nightveil')phantom(c,t,r,open)
    if(id==='wraith')moon(c,t,r,open)
    if(id==='nightbolt')hunt(c,t,r,open)
    if(id==='umbra'){
      const size=r*(1-ease((q-.47)/.52))
      if(!flying)for(let i=0;i<10;i++){
        const a=i*tau/10+q*.65
        stamp(c,'shard',cos(a)*size*1.49,sin(a)*size*1.49,size*.63,a,t[3],t[0],.12)
      }
      eclipse(c,t,0,0,flying?r:size,q,true)
    }
    c.restore()
  }
  return {crest}
}
