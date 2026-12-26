import{a as Ie,b as Re}from"./chunk-TU33EROH.mjs";import{a as Te}from"./chunk-X7TJ5VLC.mjs";import{d as bt}from"./chunk-TRPLFVCN.mjs";import{a as yt,e as he}from"./chunk-QBK5CHE4.mjs";import"./chunk-RJJS2KWU.mjs";import{$ as it,A as J,C as K,Ha as lt,Ia as Y,J as ot,O as ve,U as pe,V as xe,W as we,Wa as ct,Y as nt,Z as st,Za as mt,_ as rt,_a as _e,b as et,db as ft,e as tt,ea as ke,eb as dt,fb as ut,gb as pt,hb as ht,ib as Fe,jb as gt,ra as at,z as Be}from"./chunk-WJOM252B.mjs";var ge=t=>({value:t});function Bt(t){return Be.smoothstep(t,0,.085)*(1-Be.smoothstep(t,.135,.26))}function vt(){let t=ge(0),r=-2.6;return{amount:t,get active(){return r>=0},trigger(){r=0},update(i){r+=i,r>.26&&(r-=4.37),t.value=Bt(r)}}}function xt(t,r,i){t.onBeforeCompile=l=>{l.uniforms.blinkAmount=i,l.uniforms.lidColor=ge(new ve(r.color));let c=Math.cos(r.slope),f=Math.sin(r.slope);l.uniforms.eyeAxis=ge(new J(c,f)),l.uniforms.eyeOrigin=ge(new K(r.center[0],r.center[1],r.side)),l.uniforms.eyeRadii=ge(new J(r.radii[0],r.radii[1])),l.vertexShader=`
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     `+l.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec2 offset = position.xy - eyeOrigin.xy;
       vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
     `),l.fragmentShader=`
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     `+l.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       if (blinkAmount > 0.0 && abs(vLid.z) > eyeOrigin.z && dot(vLid.xy,vLid.xy) < 1.0) {
          float x = vLid.x, y = vLid.y;
          float mask = 1.0 - smoothstep(0.72,1.0,length(vLid.xy));
          float arc = -0.24 + 0.35*x*x;
          float span = sqrt(1.0-x*x);
          float top = mix(span,arc,blinkAmount);
          float lower = mix(-span,arc,blinkAmount);
          float cover = smoothstep(-.055,.055,max(y-top,lower-y));
          float crease = 1.0 - smoothstep(.01,.115,abs(y-top)+.11*x*x);
          vec3 lid = lidColor * (0.88 + 0.18*y + .18*x);
          vec3 surface = mix(diffuseColor.rgb,lid,cover);
          surface = mix(surface,vec3(.045,.008,.007),crease);
          diffuseColor.rgb = mix(diffuseColor.rgb,surface,mask*smoothstep(0.0,.17,blinkAmount));
       }
     `)}}function _t(t){let r=t.getAttribute("position"),i=t.index;if(!i)throw new Error("An indexed skin is needed for the eye sockets");let l=[],c=new Map,f=a=>r.getX(a)>2.12&&r.getX(a)<2.88&&r.getY(a)>2.98&&r.getY(a)<3.49&&Math.abs(r.getZ(a))>.06;for(let a=0;a<i.count;a+=3)if(!(!f(i.getX(a))&&!f(i.getX(a+1))&&!f(i.getX(a+2))))for(let b=0;b<3;b++){let y=i.getX(a+b),U=c.get(y)??c.size;c.set(y,U),l.push(U)}let h=new xe;for(let a of["position","normal","skinWeight","skinIndex"]){let b=t.getAttribute(a),y=[];for(let U of c.keys())for(let N=0;N<b.itemSize;N++)y.push(b.getComponent(U,N));h.setAttribute(a,new pe(y,b.itemSize))}return h.setIndex(l)}var Ft=`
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
`,It=`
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
`;function wt(t,r){let i=new J,l=new nt({uniforms:{blink:r,gaze:{value:i}},transparent:!0,depthWrite:!0,vertexShader:Ft,fragmentShader:It}),c=_t(t.geometry),f=new ke(c,l);f.name="ClassicEyes",f.bind(t.skeleton,t.bindMatrix),f.frustumCulled=!1,t.add(f);let h=0;return{update(a){h+=a,i.set(.079*Math.sin(h*1.37),.045*Math.sin(h*1.91))},dispose(){t.remove(f),c.dispose(),l.dispose()}}}function Rt(t){let r=t.onBeforeCompile,i=t.customProgramCacheKey,l=i.call(t);return t.customProgramCacheKey=()=>`${l}:classic-smile-2`,t.onBeforeCompile=function(c,f){r.call(this,c,f),c.vertexShader=`varying vec3 vSmile;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSmile = position;`),c.fragmentShader=`varying vec3 vSmile;
`+c.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float smileFeather=clamp(max(fwidth(vSmile.y),fwidth(vSmile.x))*.67,.0027,.013);
      if(vSmile.x>2.41 && vSmile.y>2.59 && vSmile.y<3.04) {
        float t=atan(abs(vSmile.z),vSmile.x-2.41)/1.39626;
        float endFade=1.-smoothstep(.985,1.075,t);
        float seam=2.723+.229*t*t*t*(.70+.30*t)-.044*smoothstep(.97,1.085,t);
        float h=vSmile.y-seam;
        float top=(.011+.004*smoothstep(.37,.72,t))*endFade;
        float bottom=-(.040+.016*smoothstep(.07,.60,t))*(1.-smoothstep(.44,1.12,t));
        float blush=1.-smoothstep(.005,.028,abs(h-bottom));
        diffuseColor.rgb+=vec3(.036,.012,.004)*blush*endFade;
        float inside=smoothstep(-smileFeather,smileFeather,min(top-h,h-bottom))*endFade;
        float width=max(.001,top-bottom);
        float innerHeight=clamp((h-bottom)/width,0.,1.);
        vec3 mouth=mix(vec3(.12,.015,.019),vec3(.025,.002,.004),smoothstep(.05,.74,innerHeight));
        mouth*=1.-.55*smoothstep(.26,.87,t);
        float tongue=1.-smoothstep(.18,.62,innerHeight+1.3*t*t);
        mouth=mix(mouth,vec3(.405,.06,.054),tongue*.88);
        float edge=smoothstep(.0,.18,min(innerHeight,1.-innerHeight));
        diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.018,.001,.003),mouth,edge),inside);
      }
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=i,t.needsUpdate=!0}}function jt(){let t=[],r=[],i=[],c=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let h of[1,-1]){let a=t.length/3;for(let[y,[U,N,v,u,q]]of c.entries()){let _=.787+.001*y*y;for(let P=0;P<14;P++){let F=2*Math.PI*P/14,B=U+u*Math.cos(F),I=v*Math.sin(F),O=B*Math.cos(_)-I*Math.sin(_),oe=B*Math.sin(_)+I*Math.cos(_);if(t.push(2.41+O,N+.5*I,h*oe),r.push(q,q*.85,q*.58),y>0){let R=a+y*14+P,S=a+y*14+(P+1)%14;i.push(R-14,S-14,R,S-14,S,R)}}}let b=a+14*(c.length-1);for(let y=1;y<13;y++)i.push(a,a+y+1,a+y,b,b+y,b+y+1)}let f=new xe;f.setAttribute("position",new pe(t,3)),f.setAttribute("color",new pe(r,3));for(let h=i.length/2;h<i.length;h+=3){let a=i[h],b=i[h+1];a!==void 0&&b!==void 0&&(i[h]=b,i[h+1]=a)}return f.setIndex(i),f.computeVertexNormals(),f}function kt(t){let r=t.skeleton,i=r.bones.findIndex(y=>y.name==="head"),l=r.bones[i],c=r.boneInverses[i];if(!l||!c||!(t.material instanceof Y))throw new Error("Classic smile needs a rigged head and its own surface");let f=Rt(t.material),h=jt();h.applyMatrix4(c.clone().multiply(t.bindMatrix));let a=new Y({vertexColors:!0,roughness:.56}),b=new we(h,a);return b.name="ClassicTeeth",l.add(b),{dispose(){b.removeFromParent(),h.dispose(),a.dispose(),f()}}}function Ot(t){let r=t.onBeforeCompile,i=t.customProgramCacheKey,l=i.call(t),c=t.roughness;return t.roughness=.78,t.customProgramCacheKey=()=>`${l}:warm-paint-2`,t.onBeforeCompile=function(f,h){r.call(this,f,h),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
     #include <map_fragment>
     vec3 dye=diffuseColor.rgb;
     float ochre=smoothstep(.20,.39,dye.g/max(.04,dye.r))*smoothstep(.045,.18,dye.r);
     float crimson=(1.-ochre)*smoothstep(.045,.26,dye.r);
     vec3 cream=mix(dye,vec3(1.,.82,.58),.26*(1.-smoothstep(.18,1.,dye.r)));
     vec3 scarlet=dye*vec3(1.05,.99,.95)+vec3(.028,.004,.001);
     diffuseColor.rgb=mix(mix(dye,cream,ochre),scarlet,crimson);
    `).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.067,.053,.04);
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=i,t.roughness=c,t.needsUpdate=!0}}function Vt(t){let r=t.onBeforeCompile,i=t.customProgramCacheKey,l=i.call(t),c=t.roughness;return t.roughness=.94,t.customProgramCacheKey=()=>`${l}:warm-paint-21`,t.onBeforeCompile=function(f,h){r.call(this,f,h),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 dye=diffuseColor.rgb;
      vec3 p=vec3(vSmile.xy,abs(vSmile.z));
      // Paint over a few stray gold texels where the wings join the neck.
      vec3 offset=(p-vec3(1.40,2.298,.558))*vec3(2.6,4.15,4.5);
      offset.yz+=offset.x*vec2(.58,-.86);
      dye=mix(dye,vec3(.409,.027,.024)+vec3(.108,.010,-.007)*offset.x,1.-smoothstep(.91,1.92,dot(offset,offset)));
      // Lift the jaw's baked shadow. Keep the dark lip, dorsal red and gold.
      float tone=dye.g/max(.03,dye.r);
      float cheek=smoothstep(1.73,2.08,p.x)*smoothstep(2.39,2.68,p.y)*(1.-smoothstep(3.,3.13,p.y));
      float ivory=smoothstep(.18,.34,tone)*smoothstep(.08,.24,dye.r);
      float scarlet=(1.-smoothstep(.066,.14,tone))*smoothstep(.114,.287,dye.r)*(1.-smoothstep(.54,1.15,dye.b/max(.005,dye.g)));
      vec3 cream=mix(dye,vec3(1.,.73,.399),.40*(1.-smoothstep(.21,1.,dye.r)));
      cream=mix(cream,vec3(1.,.694,.394),.82*cheek);
      vec3 red=mix(dye,vec3(.554,.034,.017),.49-.23*smoothstep(2.2,3.,p.y));
      diffuseColor.rgb=mix(mix(dye,cream,ivory),red,scarlet);
    `).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance+=diffuseColor.rgb*vec3(.096,.048,.024);
    `).replace("#include <opaque_fragment>",`
      // Warm rim from the upper left and a softer reflection below.
      float edgeLight=1.-smoothstep(.06,.46,abs(normal.z));
      float warmEdge=smoothstep(-.33,.9,normal.y-.51*normal.x);
      outgoingLight+=edgeLight*warmEdge*vec3(.478,.166,.042)*smoothstep(.04,.24,dye.r);
      outgoingLight+=diffuseColor.rgb*vec3(.178,.091,.012)*(1.-smoothstep(-.8,.1,normal.y));
      #include <opaque_fragment>
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=i,t.roughness=c,t.needsUpdate=!0}}function Tt(t,r){let i=vt(),l=[];if(t.traverse(c=>{c instanceof ke&&l.push(c)}),"profile"in r){let c=l[0];if(r.profile!=="ember-v2"&&r.profile!=="ember-v21"||l.length!==1||!c||!(c.material instanceof Y)||!c.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let f=wt(c,i.amount),h=kt(c),a=r.profile==="ember-v21"?Vt(c.material):Ot(c.material);return{...i,get active(){return i.active},update(b){i.update(b),f.update(b)},dispose(){a(),h.dispose(),f.dispose()}}}for(let c of l)for(let f of[c.material].flat())f instanceof Y&&xt(f,r,i.amount);return{get active(){return i.active},trigger:i.trigger,update:i.update,dispose(){}}}var je={fb68295c030053351ac9afbf48f1a8705272eae083a6aef8c09c1829b5436ee9:{center:[2.526,3.225],radii:[.269,.151],slope:-.5236,side:.105,color:"#cf3823"},acd4bf4f0f5e0af4f2714470cdb4523b8c0b59e84bc89302eda62d4dacd8d6b1:{profile:"ember-v2"},f9f2bf18bb8ad61ef767eb22482691f69ddb75c69368a298c32d6d8744ee0afd:{profile:"ember-v21"}};var Oe={threequarter:[35,12],front:[0,0],back:[180,0],left:[-90,0],right:[90,0],top:[0,89.9],under:[0,-60]},Kt=[["strike",/strike|attack|bite|angrep/i],["flight",/fl(y|ight)|glide|hover/i],["walk",/walk|gå\b/i],["idle",/idle|rest|stand|hvile/i]],Me=t=>Kt.find(r=>r[1].test(t))?.[0]??t.toLowerCase(),Ve=(t,r)=>r==null?null:t.names.includes(r)?r:t.names.find(i=>Me(i)===Me(r))??null,{PI:De,sin:H,cos:G,max:L,min:$,hypot:St}=Math,Mt=De/180,Ut={projection:"perspective",background:"sky",light:"studio",wireframe:!1,textures:!0,box:!1,bones:!1,ground:!0,same:!0},Ct={sky:["#a8dcf7","#4f94cf"],dark:["#1b3450","#071a31"],light:["#ffffff","#dfe5ea"],grey:["#808080","#808080"]};function io(){let t=document.createElement("div");t.className="view inspector";let r=document.createElement("button");r.type="button",r.title="Snu fritt";let i=document.createElement("div");i.className="viewtools",i.append(r);let l=document.createElement("canvas");l.tabIndex=0,l.setAttribute("role","img");let c=document.createElement("div");c.className="panes",c.setAttribute("aria-hidden","true");let f=document.createElement("p");f.className="viewnote",f.setAttribute("role","status"),t.append(l,c,f,i);let h=e=>{t.classList.toggle("big",e),document.body.classList.toggle("viewing",e),r.textContent=e?"\xD7":"\u2922",r.setAttribute("aria-label",e?"Lukk stor visning":"Stor visning, snu fritt"),S=!0};r.onclick=()=>{t.classList.contains("big")?history.state?.view?history.back():h(!1):(history.pushState({view:!0},""),h(!0))},addEventListener("popstate",()=>{t.classList.contains("big")&&h(!1)});let a=new gt({canvas:l,antialias:!0,alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=et,a.autoClear=!1;let b=new st(26,1,.1,100),y=new mt(-1,1,1,-1,.1,100),U=new Fe(a).fromScene(new Ie,.04).texture,N=new Y({color:13226716,roughness:.75,metalness:0,side:tt}),v={...Ut},u=[],q=[],_=35,P=12,F=1,B=new J,I=null,O=0,oe=1,R=!0,S=!0,Ke=!0,Ue=0,C=0,E=0,ne=!1,Ce=!1,ze=!1;R=!matchMedia("(prefers-reduced-motion: reduce)").matches;let se=()=>{},be=[0,1].map(()=>{let e=new it,n=new ct(16775412,12170460,1),o=new _e(16773078,1),s=new _e(16772299,1),m=new we(new at(1,64).rotateX(-De/2),new lt({opacity:.28})),d=new ut(20,20,3493995,3493995);return d.material.transparent=!0,d.material.opacity=.32,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.bias=-5e-4,m.receiveShadow=!0,e.add(n,o,o.target,s,m,d),{s:e,sky:n,sun:o,rim:s,floor:m,grid:d}});function zt(e,n){let o,s,m=()=>{},d=[],M=g=>1,w=!1,k=()=>{};if(e.type==="file"){s=e.root,w=!0,k=()=>he(s),n&&Object.hasOwn(je,n)&&(o=Tt(s,je[n]),k=()=>{o?.dispose(),he(s)});let g=new ft(s),x=new Map;e.clips.forEach((A,ue)=>{let j=A.name||"Animasjon "+(ue+1);for(;x.has(j);)j+=" \u2019";x.set(j,A)}),d=[...x.keys()],M=A=>x.get(A)?.duration||1;let T=null,D=null;m=(A,ue)=>{let j=A!=null?x.get(A):void 0;(j?A:null)!==D&&(g.stopAllAction(),T=j?g.clipAction(j):null,T?.play(),D=j?A:null),T&&(T.time=ue%(T.getClip().duration||1),g.update(0))}}else if(e.type==="dragon"){let g=bt(e.id,!!e.small,e.stage);s=g.root,d=e.stage===2?Object.keys(Te):["idle"],M=x=>Te[x]||3,m=(x,T)=>{let D=x&&d.includes(x)?x:"idle",A=Te[D]||3;g.pose(D,T%A,T%A/A)},m("idle",0),k=()=>he(s)}else s=Re[e.id].make(e.level??Re[e.id].levels??1),k=()=>he(s);let z=new rt;z.add(s),z.updateMatrixWorld(!0);let p=new ot,V=0;if(s.traverseVisible(g=>{let x=g;x.isMesh&&(p.expandByObject(x,!0),x.frustumCulled=!1,x.material.isMeshBasicMaterial||(x.castShadow=!0,x.receiveShadow=!0)),g.isBone&&V++}),p.isEmpty()||!Number.isFinite(p.min.x+p.max.x+p.min.y+p.max.y+p.min.z+p.max.z))throw k(),Error("Empty model");let ye=yt({root:z,clips:e.type==="file"?e.clips:[]},e.type==="file"?"Fil":"Spillet");e.type==="dragon"&&(ye.animations=d.map(g=>({name:g,seconds:M(g),channels:0})));let X=[],fe=new pt(p,new ve("#ffd966"));fe.name="box",X.push(fe);let de=new ht(L(...p.getSize(new K).toArray())*.35);if(de.name="box",X.push(de),z.add(...X),V){let g=new dt(s);g.name="bones",g.material.depthTest=!1,X.push(g)}return{blink:o,root:s,home:z,box:p,size:p.getSize(new K),centre:p.getCenter(new K),names:d,length:M,play:m,own:w,helpers:X,bones:V,saved:new Map,facts:ye,free:k}}function qe(e){let n=u[e];if(n){He(n,!0),be[e].s.remove(n.home,...n.helpers);for(let o of n.helpers)o.dispose?.();n.free(),u[e]=null}}function He(e,n=!1){for(let[o,s]of e.saved)o.material=s;e.saved.clear(),e.root.traverse(o=>{let s=o;if(!s.isMesh)return;let m=[s.material].flat();if(!(e.blink&&(s.name==="ClassicEyes"||s.name==="ClassicTeeth")&&(s.visible=n||v.textures,!s.visible))){if(!n&&!v.textures){e.saved.set(s,s.material),s.material=N;return}for(let d of m)"wireframe"in d&&(d.wireframe=!n&&v.wireframe)}}),N.wireframe=!n&&v.wireframe&&!v.textures}function re(){let e=u.filter(Boolean).length===2,n=L(...u.map(o=>o?L(o.size.x,o.size.y,o.size.z):0));u.forEach((o,s)=>{let m=be[s];if(!o)return;He(o);for(let z of o.helpers)z.visible=z.name==="box"?v.box:v.bones;let d=L(o.size.x,o.size.y,o.size.z),M=e&&v.same?n/d:1;o.home.scale.setScalar(M);let w=o.own,k={studio:[w?.35:1.7,w?1.5:2.4,w?.5:1.5,w?.75:0],game:[1.7,2.4,1.5,0],flat:[3,0,0,w?.4:0],side:[.15,4,.2,w?.12:0]}[v.light]||[1,1,1,.5];[m.sky.intensity,m.sun.intensity,m.rim.intensity]=k,m.s.environment=k[3]?U:null,m.s.environmentIntensity=k[3],m.floor.visible=m.grid.visible=v.ground});for(let o of c.children)o.className=v.background==="light"?"ink":"";S=!0}function Et(){let e=u.filter(Boolean),n=new K,o=[];for(let s of u){if(!s){o.push(new K);continue}let m=s.home.scale.x;n.max(s.size.clone().multiplyScalar(m)),o.push(s.centre.clone().multiplyScalar(m))}return{size:n,mid:o,live:e}}function Ge(){let{size:e,mid:n,live:o}=Et();if(!o.length||!C||!E)return;let s=u.length>1,m=s&&C<E*1.25,d=s?m?[C,E/2]:[C/2,E]:[C,E],M=d[0]/d[1],[w,k]=[_*Mt,P*Mt],z=St(e.x,e.z),p=L(e.x,e.y,e.z)||1,V=Math.tan(b.fov*De/360),ye=e.y*Math.abs(G(k))+z*Math.abs(H(k)),X=L(ye,z/M)*.56,fe=X/V+z*.5;a.setScissorTest(!1),a.clear();let de=Ce&&I?O/ie()%1:null;u.forEach((g,x)=>{if(!g)return;let T=be[x],D=n[x].clone(),A=new K(G(w),0,-H(w)),ue=new K(-H(k)*H(w),G(k),-H(k)*G(w)),j=Ve(g,I);g.play(j,j&&de!==null?de*g.length(j):O);let We=g.box.min.y*g.home.scale.x;T.floor.position.set(D.x,We,D.z),T.floor.scale.setScalar(p*2),T.grid.position.set(0,We+5e-4*p,0);let At=10**Math.round(Math.log10(p/6));T.grid.scale.setScalar(At);let Ee=X,Ye=fe;if(ze&&g.blink){g.home.updateMatrixWorld(!0);let Z=g.root.getObjectByProperty("isSkinnedMesh",!0),{bones:Qe,boneInverses:Lt}=Z.skeleton,Pe=Qe.findIndex(Pt=>Pt.name==="head");Pe>=0&&(D.set(2.2,3.12,0).applyMatrix4(Z.bindMatrix).applyMatrix4(Lt[Pe]).applyMatrix4(Qe[Pe].matrixWorld),Ee=L(1.02,1.26/M)*g.home.scale.x,Ye=Ee/V+.25)}let $e=D.add(A.multiplyScalar(B.x*p)).add(ue.multiplyScalar(B.y*p)),W=v.projection==="ortho"?y:b,Ae=v.projection==="ortho"?fe*2:Ye/F;if(W.position.set(H(w)*G(k),H(k),G(w)*G(k)).multiplyScalar(Ae).add($e),W.up.set(0,1,0),W.lookAt($e),W.near=L(p*.002,Ae-z*2.5-p),W.far=Ae+z*3+p*3,W===b)b.aspect=M;else{let Z=Ee/F;y.top=Z,y.bottom=-Z,y.left=-Z*M,y.right=Z*M}W.updateProjectionMatrix();let Le=n[x];T.sun.position.set(H(w-.6)*1.4,2,G(w-.6)*1.4).multiplyScalar(p).add(Le),T.sun.target.position.copy(Le),T.rim.position.set(-H(w),.5,-G(w)).multiplyScalar(p).add(Le),Object.assign(T.sun.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:p*.1,far:p*6}),T.sun.shadow.normalBias=p*.004,T.sun.shadow.camera.updateProjectionMatrix();let Ze=s&&!m&&x?C/2:0,Je=s&&m&&!x?E/2:0;a.setViewport(Ze,Je,...d),a.setScissor(Ze,Je,...d),a.setScissorTest(!0),a.render(T.s,W)}),c.classList.toggle("down",m),a.setScissorTest(!1)}function Ne(e){requestAnimationFrame(Ne);let n=$(.1,(e-Ue)/1e3);if(Ue=e,!t.isConnected||!Ke||document.hidden||ne)return;let o=l.clientWidth,s=l.clientHeight,m=R&&u.some(d=>d&&d.names.length&&(I||!d.own));if(o!==C||s!==E){if(C=o,E=s,!C||!E)return;a.setPixelRatio($(devicePixelRatio,2,Math.sqrt(16e5/(C*E)))),a.setSize(C,E,!1),S=!0}for(let d of u)d?.blink&&(m||d.blink.active)&&(d.blink.update(n*oe),S=!0);!m&&!S||(m&&(O+=n*oe),S=!1,Ge(),I&&se(O/ie()%1,R))}let ie=()=>{if(!I)return 1;let e=u.map(n=>{let o=n&&Ve(n,I);return n&&o?n.length(o):0});return Ce&&e[0]?e[0]:L(.001,...e)};requestAnimationFrame(Ne),new IntersectionObserver(e=>{Ke=e[e.length-1].isIntersecting,S=!0}).observe(t),l.addEventListener("webglcontextlost",e=>{e.preventDefault(),ne=!0,f.textContent=Xe}),l.addEventListener("webglcontextrestored",()=>{ne=!1,f.textContent="",U=new Fe(a).fromScene(new Ie,.04).texture,re()});let Xe="3D-visningen stoppet fordi telefonen trengte minnet. Vent litt, eller last siden p\xE5 nytt.",Q=new Map,ae=0,ee=null,le=(e,n)=>{_=(_+e)%360,P=L(-89.9,$(89.9,P+n)),S=!0},ce=e=>{F=L(.3,$(12,F*e)),S=!0},te=(e,n)=>{let o=1.4/(F*L(200,$(C,E)));B.x=L(-2,$(2,B.x-e*o)),B.y=L(-2,$(2,B.y+n*o)),S=!0};l.addEventListener("pointerdown",e=>{Q.set(e.pointerId,[e.clientX,e.clientY]),l.setPointerCapture?.(e.pointerId),ae=0,ee=null}),l.addEventListener("pointermove",e=>{let n=Q.get(e.pointerId);if(n)if(Q.set(e.pointerId,[e.clientX,e.clientY]),Q.size===1)e.shiftKey||e.buttons&6?te(e.clientX-n[0],e.clientY-n[1]):le(-(e.clientX-n[0])*.5,(e.clientY-n[1])*.35);else{let[o,s]=[...Q.values()],m=St(o[0]-s[0],o[1]-s[1]),d=[(o[0]+s[0])/2,(o[1]+s[1])/2];ae&&ce(m/ae),ee&&te(d[0]-ee[0],d[1]-ee[1]),ae=m,ee=d}});for(let e of["pointerup","pointercancel"])l.addEventListener(e,n=>{Q.delete(n.pointerId),ae=0,ee=null});l.addEventListener("contextmenu",e=>e.preventDefault()),l.addEventListener("wheel",e=>{(e.ctrlKey||e.metaKey||document.activeElement===l)&&(e.preventDefault(),ce(Math.exp(-e.deltaY*.002)))},{passive:!1}),l.addEventListener("keydown",e=>{let n=e.shiftKey,o={ArrowLeft:()=>n?te(20,0):le(-12,0),ArrowRight:()=>n?te(-20,0):le(12,0),ArrowUp:()=>n?te(0,20):le(0,8),ArrowDown:()=>n?te(0,-20):le(0,-8),"+":()=>ce(1.2),"-":()=>ce(1/1.2),0:()=>me.view("threequarter")};o[e.key]&&(e.preventDefault(),o[e.key]())});let me={el:t,show(e,n={}){Ce=!!n.syncPhase,u.forEach((s,m)=>qe(m)),u=[],q=[],I=null,O=0,f.textContent=ne?Xe:"";let o=[];return e.slice(0,2).forEach((s,m)=>{let d=null;if(s)try{d=zt(s.source,s.rigHash)}catch(M){console.warn(M),o.push(m)}u[m]=d,q[m]=s?.name||"",d&&be[m].s.add(d.home,...d.helpers.filter(M=>M.name==="bones"))}),c.replaceChildren(...q.map(s=>{let m=document.createElement("span");return m.textContent=u.length>1?s:"",m})),l.setAttribute("aria-label",q.filter(Boolean).join(" og ")+". Dra for \xE5 snu, knip for \xE5 zoome."),u.some(Boolean)||(f.textContent="Modellen kan ikke vises."),C=0,me.view("threequarter"),re(),o},canBlink:()=>u.some(e=>e?.blink),blink:()=>u.forEach(e=>e?.blink?.trigger()),settings(e){return v={...v,...e},t.style.background="radial-gradient(circle at 50% 35%,"+(Ct[v.background]||Ct.sky).join(",")+")",re(),v},get current(){return{...v}},canFocusFace:()=>u.some(e=>e?.blink)&&u.every(e=>!e||e.blink),view(e){(e==="face"||e==="threequarter")&&(ze=e==="face"&&me.canFocusFace()),[_,P]=ze&&e==="face"?[34,3]:Oe[e]||Oe.threequarter,F=1,B.set(0,0),S=!0},zoom:ce,clips(){let[e,n]=u.map(o=>o?.names||[]);return[...e||[],...(n||[]).filter(o=>!(e||[]).some(s=>Me(s)===Me(o)))]},lacks:e=>q.filter((n,o)=>u[o]&&!Ve(u[o],e)),hasBones:()=>u.some(e=>e&&e.bones>0),seconds:()=>ie(),clip(e){I=e,O=0,S=!0},play(e){R=e,S=!0,se(O/ie()%1,R)},seek(e){O=$(.9999,e)*ie(),R=!1,S=!0,se(e,R)},speed(e){oe=e},get playing(){return R},follow(e){se=e},facts:(e=0)=>u[e]?.facts??null,size:(e=0)=>u[e]?.size.toArray()??null,snapshot(){let e=u[0];if(!e||ne)return null;let n=document.createElement("canvas");n.width=n.height=240;let o={...v},s=u;u=[e],v={...v,wireframe:!1,textures:!0,box:!1,bones:!1,ground:!1,projection:"perspective"},re();let[m,d,M,w]=[_,P,F,B.clone()];[_,P]=Oe.threequarter,F=1.05,B.set(0,0);let[k,z]=[C,E];C=E=480,a.setPixelRatio(1),a.setSize(480,480,!1),Ge();let p=n.getContext("2d"),V=p.createRadialGradient(120,90,10,120,110,170);return V.addColorStop(0,"#a8dcf7"),V.addColorStop(1,"#4f94cf"),p.fillStyle=V,p.fillRect(0,0,240,240),p.drawImage(l,0,0,240,240),_=m,P=d,F=M,B.copy(w),u=s,v=o,C=k,E=z,C=0,re(),n.toDataURL("image/webp",.8)},close(){h(!1),u.forEach((e,n)=>qe(n)),u=[],se=()=>{},S=!0},stats:()=>({...a.info.memory,panes:u.filter(Boolean).length})};return h(!1),me.settings({}),me}export{io as createInspector,Ut as defaults,Oe as views};
