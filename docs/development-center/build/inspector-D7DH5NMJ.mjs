import{a as Ie,b as Re}from"./chunk-TU33EROH.mjs";import{a as Te}from"./chunk-X7TJ5VLC.mjs";import{d as bt}from"./chunk-TRPLFVCN.mjs";import{a as yt,e as he}from"./chunk-QBK5CHE4.mjs";import"./chunk-RJJS2KWU.mjs";import{$ as it,A as J,C as H,Ha as lt,Ia as Y,J as ot,O as ve,U as pe,V as xe,W as we,Wa as ct,Y as nt,Z as st,Za as mt,_ as rt,_a as Fe,b as et,db as dt,e as tt,ea as ke,eb as ft,fb as ut,gb as pt,hb as ht,ib as _e,jb as gt,ra as at,z as Be}from"./chunk-WJOM252B.mjs";var ge=t=>({value:t});function Bt(t){return Be.smoothstep(t,0,.085)*(1-Be.smoothstep(t,.135,.26))}function vt(){let t=ge(0),r=-2.6;return{amount:t,get active(){return r>=0},trigger(){r=0},update(a){r+=a,r>.26&&(r-=4.37),t.value=Bt(r)}}}function xt(t,r,a){t.onBeforeCompile=l=>{l.uniforms.blinkAmount=a,l.uniforms.lidColor=ge(new ve(r.color));let m=Math.cos(r.slope),f=Math.sin(r.slope);l.uniforms.eyeAxis=ge(new J(m,f)),l.uniforms.eyeOrigin=ge(new H(r.center[0],r.center[1],r.side)),l.uniforms.eyeRadii=ge(new J(r.radii[0],r.radii[1])),l.vertexShader=`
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
     `)}}function Ft(t){let r=t.getAttribute("position"),a=t.index;if(!a)throw new Error("An indexed skin is needed for the eye sockets");let l=[],m=new Map,f=i=>r.getX(i)>2.12&&r.getX(i)<2.88&&r.getY(i)>2.98&&r.getY(i)<3.49&&Math.abs(r.getZ(i))>.06;for(let i=0;i<a.count;i+=3)if(!(!f(a.getX(i))&&!f(a.getX(i+1))&&!f(a.getX(i+2))))for(let b=0;b<3;b++){let y=a.getX(i+b),U=m.get(y)??m.size;m.set(y,U),l.push(U)}let h=new xe;for(let i of["position","normal","skinWeight","skinIndex"]){let b=t.getAttribute(i),y=[];for(let U of m.keys())for(let N=0;N<b.itemSize;N++)y.push(b.getComponent(U,N));h.setAttribute(i,new pe(y,b.itemSize))}return h.setIndex(l)}var _t=`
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
`;function wt(t,r){let a=new J,l=new nt({uniforms:{blink:r,gaze:{value:a}},transparent:!0,depthWrite:!0,vertexShader:_t,fragmentShader:It}),m=Ft(t.geometry),f=new ke(m,l);f.name="ClassicEyes",f.bind(t.skeleton,t.bindMatrix),f.frustumCulled=!1,t.add(f);let h=0;return{update(i){h+=i,a.set(.079*Math.sin(h*1.37),.045*Math.sin(h*1.91))},dispose(){t.remove(f),m.dispose(),l.dispose()}}}function Rt(t){let r=t.onBeforeCompile,a=t.customProgramCacheKey,l=a.call(t);return t.customProgramCacheKey=()=>`${l}:classic-smile-2`,t.onBeforeCompile=function(m,f){r.call(this,m,f),m.vertexShader=`varying vec3 vSmile;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSmile = position;`),m.fragmentShader=`varying vec3 vSmile;
`+m.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=a,t.needsUpdate=!0}}function jt(){let t=[],r=[],a=[],m=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let h of[1,-1]){let i=t.length/3;for(let[y,[U,N,x,u,q]]of m.entries()){let F=.787+.001*y*y;for(let P=0;P<14;P++){let _=2*Math.PI*P/14,B=U+u*Math.cos(_),I=x*Math.sin(_),O=B*Math.cos(F)-I*Math.sin(F),oe=B*Math.sin(F)+I*Math.cos(F);if(t.push(2.41+O,N+.5*I,h*oe),r.push(q,q*.85,q*.58),y>0){let R=i+y*14+P,S=i+y*14+(P+1)%14;a.push(R-14,S-14,R,S-14,S,R)}}}let b=i+14*(m.length-1);for(let y=1;y<13;y++)a.push(i,i+y+1,i+y,b,b+y,b+y+1)}let f=new xe;f.setAttribute("position",new pe(t,3)),f.setAttribute("color",new pe(r,3));for(let h=a.length/2;h<a.length;h+=3){let i=a[h],b=a[h+1];i!==void 0&&b!==void 0&&(a[h]=b,a[h+1]=i)}return f.setIndex(a),f.computeVertexNormals(),f}function kt(t){let r=t.skeleton,a=r.bones.findIndex(y=>y.name==="head"),l=r.bones[a],m=r.boneInverses[a];if(!l||!m||!(t.material instanceof Y))throw new Error("Classic smile needs a rigged head and its own surface");let f=Rt(t.material),h=jt();h.applyMatrix4(m.clone().multiply(t.bindMatrix));let i=new Y({vertexColors:!0,roughness:.56}),b=new we(h,i);return b.name="ClassicTeeth",l.add(b),{dispose(){b.removeFromParent(),h.dispose(),i.dispose(),f()}}}function Ot(t){let r=t.onBeforeCompile,a=t.customProgramCacheKey,l=a.call(t),m=t.roughness;return t.roughness=.78,t.customProgramCacheKey=()=>`${l}:warm-paint-2`,t.onBeforeCompile=function(f,h){r.call(this,f,h),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=a,t.roughness=m,t.needsUpdate=!0}}function Tt(t,r){let a=vt(),l=[];if(t.traverse(m=>{m instanceof ke&&l.push(m)}),"profile"in r){let m=l[0];if(r.profile!=="ember-v2"||l.length!==1||!m||!(m.material instanceof Y)||!m.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let f=wt(m,a.amount),h=kt(m),i=Ot(m.material);return{...a,get active(){return a.active},update(b){a.update(b),f.update(b)},dispose(){i(),h.dispose(),f.dispose()}}}for(let m of l)for(let f of[m.material].flat())f instanceof Y&&xt(f,r,a.amount);return{get active(){return a.active},trigger:a.trigger,update:a.update,dispose(){}}}var je={fb68295c030053351ac9afbf48f1a8705272eae083a6aef8c09c1829b5436ee9:{center:[2.526,3.225],radii:[.269,.151],slope:-.5236,side:.105,color:"#cf3823"},acd4bf4f0f5e0af4f2714470cdb4523b8c0b59e84bc89302eda62d4dacd8d6b1:{profile:"ember-v2"}};var Oe={threequarter:[35,12],front:[0,0],back:[180,0],left:[-90,0],right:[90,0],top:[0,89.9],under:[0,-60]},Dt=[["strike",/strike|attack|bite|angrep/i],["flight",/fl(y|ight)|glide|hover/i],["walk",/walk|gå\b/i],["idle",/idle|rest|stand|hvile/i]],Me=t=>Dt.find(r=>r[1].test(t))?.[0]??t.toLowerCase(),Ve=(t,r)=>r==null?null:t.names.includes(r)?r:t.names.find(a=>Me(a)===Me(r))??null,{PI:De,sin:G,cos:K,max:L,min:$,hypot:St}=Math,Mt=De/180,Ht={projection:"perspective",background:"sky",light:"studio",wireframe:!1,textures:!0,box:!1,bones:!1,ground:!0,same:!0},Ct={sky:["#a8dcf7","#4f94cf"],dark:["#1b3450","#071a31"],light:["#ffffff","#dfe5ea"],grey:["#808080","#808080"]};function ro(){let t=document.createElement("div");t.className="view inspector";let r=document.createElement("button");r.type="button",r.title="Snu fritt";let a=document.createElement("div");a.className="viewtools",a.append(r);let l=document.createElement("canvas");l.tabIndex=0,l.setAttribute("role","img");let m=document.createElement("div");m.className="panes",m.setAttribute("aria-hidden","true");let f=document.createElement("p");f.className="viewnote",f.setAttribute("role","status"),t.append(l,m,f,a);let h=e=>{t.classList.toggle("big",e),document.body.classList.toggle("viewing",e),r.textContent=e?"\xD7":"\u2922",r.setAttribute("aria-label",e?"Lukk stor visning":"Stor visning, snu fritt"),S=!0};r.onclick=()=>{t.classList.contains("big")?history.state?.view?history.back():h(!1):(history.pushState({view:!0},""),h(!0))},addEventListener("popstate",()=>{t.classList.contains("big")&&h(!1)});let i=new gt({canvas:l,antialias:!0,alpha:!0});i.shadowMap.enabled=!0,i.shadowMap.type=et,i.autoClear=!1;let b=new st(26,1,.1,100),y=new mt(-1,1,1,-1,.1,100),U=new _e(i).fromScene(new Ie,.04).texture,N=new Y({color:13226716,roughness:.75,metalness:0,side:tt}),x={...Ht},u=[],q=[],F=35,P=12,_=1,B=new J,I=null,O=0,oe=1,R=!0,S=!0,He=!0,Ue=0,C=0,A=0,ne=!1,Ce=!1,ze=!1;R=!matchMedia("(prefers-reduced-motion: reduce)").matches;let se=()=>{},be=[0,1].map(()=>{let e=new it,n=new ct(16775412,12170460,1),o=new Fe(16773078,1),s=new Fe(16772299,1),c=new we(new at(1,64).rotateX(-De/2),new lt({opacity:.28})),d=new ut(20,20,3493995,3493995);return d.material.transparent=!0,d.material.opacity=.32,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.bias=-5e-4,c.receiveShadow=!0,e.add(n,o,o.target,s,c,d),{s:e,sky:n,sun:o,rim:s,floor:c,grid:d}});function zt(e,n){let o,s,c=()=>{},d=[],M=g=>1,w=!1,k=()=>{};if(e.type==="file"){s=e.root,w=!0,k=()=>he(s),n&&Object.hasOwn(je,n)&&(o=Tt(s,je[n]),k=()=>{o?.dispose(),he(s)});let g=new dt(s),v=new Map;e.clips.forEach((E,ue)=>{let j=E.name||"Animasjon "+(ue+1);for(;v.has(j);)j+=" \u2019";v.set(j,E)}),d=[...v.keys()],M=E=>v.get(E)?.duration||1;let T=null,D=null;c=(E,ue)=>{let j=E!=null?v.get(E):void 0;(j?E:null)!==D&&(g.stopAllAction(),T=j?g.clipAction(j):null,T?.play(),D=j?E:null),T&&(T.time=ue%(T.getClip().duration||1),g.update(0))}}else if(e.type==="dragon"){let g=bt(e.id,!!e.small,e.stage);s=g.root,d=e.stage===2?Object.keys(Te):["idle"],M=v=>Te[v]||3,c=(v,T)=>{let D=v&&d.includes(v)?v:"idle",E=Te[D]||3;g.pose(D,T%E,T%E/E)},c("idle",0),k=()=>he(s)}else s=Re[e.id].make(e.level??Re[e.id].levels??1),k=()=>he(s);let z=new rt;z.add(s),z.updateMatrixWorld(!0);let p=new ot,V=0;if(s.traverseVisible(g=>{let v=g;v.isMesh&&(p.expandByObject(v,!0),v.frustumCulled=!1,v.material.isMeshBasicMaterial||(v.castShadow=!0,v.receiveShadow=!0)),g.isBone&&V++}),p.isEmpty()||!Number.isFinite(p.min.x+p.max.x+p.min.y+p.max.y+p.min.z+p.max.z))throw k(),Error("Empty model");let ye=yt({root:z,clips:e.type==="file"?e.clips:[]},e.type==="file"?"Fil":"Spillet");e.type==="dragon"&&(ye.animations=d.map(g=>({name:g,seconds:M(g),channels:0})));let X=[],de=new pt(p,new ve("#ffd966"));de.name="box",X.push(de);let fe=new ht(L(...p.getSize(new H).toArray())*.35);if(fe.name="box",X.push(fe),z.add(...X),V){let g=new ft(s);g.name="bones",g.material.depthTest=!1,X.push(g)}return{blink:o,root:s,home:z,box:p,size:p.getSize(new H),centre:p.getCenter(new H),names:d,length:M,play:c,own:w,helpers:X,bones:V,saved:new Map,facts:ye,free:k}}function qe(e){let n=u[e];if(n){Ge(n,!0),be[e].s.remove(n.home,...n.helpers);for(let o of n.helpers)o.dispose?.();n.free(),u[e]=null}}function Ge(e,n=!1){for(let[o,s]of e.saved)o.material=s;e.saved.clear(),e.root.traverse(o=>{let s=o;if(!s.isMesh)return;let c=[s.material].flat();if(!n&&!x.textures){e.saved.set(s,s.material),s.material=N;return}for(let d of c)"wireframe"in d&&(d.wireframe=!n&&x.wireframe)}),N.wireframe=!n&&x.wireframe&&!x.textures}function re(){let e=u.filter(Boolean).length===2,n=L(...u.map(o=>o?L(o.size.x,o.size.y,o.size.z):0));u.forEach((o,s)=>{let c=be[s];if(!o)return;Ge(o);for(let z of o.helpers)z.visible=z.name==="box"?x.box:x.bones;let d=L(o.size.x,o.size.y,o.size.z),M=e&&x.same?n/d:1;o.home.scale.setScalar(M);let w=o.own,k={studio:[w?.35:1.7,w?1.5:2.4,w?.5:1.5,w?.75:0],game:[1.7,2.4,1.5,0],flat:[3,0,0,w?.4:0],side:[.15,4,.2,w?.12:0]}[x.light]||[1,1,1,.5];[c.sky.intensity,c.sun.intensity,c.rim.intensity]=k,c.s.environment=k[3]?U:null,c.s.environmentIntensity=k[3],c.floor.visible=c.grid.visible=x.ground});for(let o of m.children)o.className=x.background==="light"?"ink":"";S=!0}function At(){let e=u.filter(Boolean),n=new H,o=[];for(let s of u){if(!s){o.push(new H);continue}let c=s.home.scale.x;n.max(s.size.clone().multiplyScalar(c)),o.push(s.centre.clone().multiplyScalar(c))}return{size:n,mid:o,live:e}}function Ke(){let{size:e,mid:n,live:o}=At();if(!o.length||!C||!A)return;let s=u.length>1,c=s&&C<A*1.25,d=s?c?[C,A/2]:[C/2,A]:[C,A],M=d[0]/d[1],[w,k]=[F*Mt,P*Mt],z=St(e.x,e.z),p=L(e.x,e.y,e.z)||1,V=Math.tan(b.fov*De/360),ye=e.y*Math.abs(K(k))+z*Math.abs(G(k)),X=L(ye,z/M)*.56,de=X/V+z*.5;i.setScissorTest(!1),i.clear();let fe=Ce&&I?O/ie()%1:null;u.forEach((g,v)=>{if(!g)return;let T=be[v],D=n[v].clone(),E=new H(K(w),0,-G(w)),ue=new H(-G(k)*G(w),K(k),-G(k)*K(w)),j=Ve(g,I);g.play(j,j&&fe!==null?fe*g.length(j):O);let We=g.box.min.y*g.home.scale.x;T.floor.position.set(D.x,We,D.z),T.floor.scale.setScalar(p*2),T.grid.position.set(0,We+5e-4*p,0);let Et=10**Math.round(Math.log10(p/6));T.grid.scale.setScalar(Et);let Ae=X,Ye=de;if(ze&&g.blink){g.home.updateMatrixWorld(!0);let Z=g.root.getObjectByProperty("isSkinnedMesh",!0),{bones:Qe,boneInverses:Lt}=Z.skeleton,Pe=Qe.findIndex(Pt=>Pt.name==="head");Pe>=0&&(D.set(2.2,3.12,0).applyMatrix4(Z.bindMatrix).applyMatrix4(Lt[Pe]).applyMatrix4(Qe[Pe].matrixWorld),Ae=L(1.02,1.26/M)*g.home.scale.x,Ye=Ae/V+.25)}let $e=D.add(E.multiplyScalar(B.x*p)).add(ue.multiplyScalar(B.y*p)),W=x.projection==="ortho"?y:b,Ee=x.projection==="ortho"?de*2:Ye/_;if(W.position.set(G(w)*K(k),G(k),K(w)*K(k)).multiplyScalar(Ee).add($e),W.up.set(0,1,0),W.lookAt($e),W.near=L(p*.002,Ee-z*2.5-p),W.far=Ee+z*3+p*3,W===b)b.aspect=M;else{let Z=Ae/_;y.top=Z,y.bottom=-Z,y.left=-Z*M,y.right=Z*M}W.updateProjectionMatrix();let Le=n[v];T.sun.position.set(G(w-.6)*1.4,2,K(w-.6)*1.4).multiplyScalar(p).add(Le),T.sun.target.position.copy(Le),T.rim.position.set(-G(w),.5,-K(w)).multiplyScalar(p).add(Le),Object.assign(T.sun.shadow.camera,{left:-p,right:p,top:p,bottom:-p,near:p*.1,far:p*6}),T.sun.shadow.normalBias=p*.004,T.sun.shadow.camera.updateProjectionMatrix();let Ze=s&&!c&&v?C/2:0,Je=s&&c&&!v?A/2:0;i.setViewport(Ze,Je,...d),i.setScissor(Ze,Je,...d),i.setScissorTest(!0),i.render(T.s,W)}),m.classList.toggle("down",c),i.setScissorTest(!1)}function Ne(e){requestAnimationFrame(Ne);let n=$(.1,(e-Ue)/1e3);if(Ue=e,!t.isConnected||!He||document.hidden||ne)return;let o=l.clientWidth,s=l.clientHeight,c=R&&u.some(d=>d&&d.names.length&&(I||!d.own));if(o!==C||s!==A){if(C=o,A=s,!C||!A)return;i.setPixelRatio($(devicePixelRatio,2,Math.sqrt(16e5/(C*A)))),i.setSize(C,A,!1),S=!0}for(let d of u)d?.blink&&(c||d.blink.active)&&(d.blink.update(n*oe),S=!0);!c&&!S||(c&&(O+=n*oe),S=!1,Ke(),I&&se(O/ie()%1,R))}let ie=()=>{if(!I)return 1;let e=u.map(n=>{let o=n&&Ve(n,I);return n&&o?n.length(o):0});return Ce&&e[0]?e[0]:L(.001,...e)};requestAnimationFrame(Ne),new IntersectionObserver(e=>{He=e[e.length-1].isIntersecting,S=!0}).observe(t),l.addEventListener("webglcontextlost",e=>{e.preventDefault(),ne=!0,f.textContent=Xe}),l.addEventListener("webglcontextrestored",()=>{ne=!1,f.textContent="",U=new _e(i).fromScene(new Ie,.04).texture,re()});let Xe="3D-visningen stoppet fordi telefonen trengte minnet. Vent litt, eller last siden p\xE5 nytt.",Q=new Map,ae=0,ee=null,le=(e,n)=>{F=(F+e)%360,P=L(-89.9,$(89.9,P+n)),S=!0},ce=e=>{_=L(.3,$(12,_*e)),S=!0},te=(e,n)=>{let o=1.4/(_*L(200,$(C,A)));B.x=L(-2,$(2,B.x-e*o)),B.y=L(-2,$(2,B.y+n*o)),S=!0};l.addEventListener("pointerdown",e=>{Q.set(e.pointerId,[e.clientX,e.clientY]),l.setPointerCapture?.(e.pointerId),ae=0,ee=null}),l.addEventListener("pointermove",e=>{let n=Q.get(e.pointerId);if(n)if(Q.set(e.pointerId,[e.clientX,e.clientY]),Q.size===1)e.shiftKey||e.buttons&6?te(e.clientX-n[0],e.clientY-n[1]):le(-(e.clientX-n[0])*.5,(e.clientY-n[1])*.35);else{let[o,s]=[...Q.values()],c=St(o[0]-s[0],o[1]-s[1]),d=[(o[0]+s[0])/2,(o[1]+s[1])/2];ae&&ce(c/ae),ee&&te(d[0]-ee[0],d[1]-ee[1]),ae=c,ee=d}});for(let e of["pointerup","pointercancel"])l.addEventListener(e,n=>{Q.delete(n.pointerId),ae=0,ee=null});l.addEventListener("contextmenu",e=>e.preventDefault()),l.addEventListener("wheel",e=>{(e.ctrlKey||e.metaKey||document.activeElement===l)&&(e.preventDefault(),ce(Math.exp(-e.deltaY*.002)))},{passive:!1}),l.addEventListener("keydown",e=>{let n=e.shiftKey,o={ArrowLeft:()=>n?te(20,0):le(-12,0),ArrowRight:()=>n?te(-20,0):le(12,0),ArrowUp:()=>n?te(0,20):le(0,8),ArrowDown:()=>n?te(0,-20):le(0,-8),"+":()=>ce(1.2),"-":()=>ce(1/1.2),0:()=>me.view("threequarter")};o[e.key]&&(e.preventDefault(),o[e.key]())});let me={el:t,show(e,n={}){Ce=!!n.syncPhase,u.forEach((s,c)=>qe(c)),u=[],q=[],I=null,O=0,f.textContent=ne?Xe:"";let o=[];return e.slice(0,2).forEach((s,c)=>{let d=null;if(s)try{d=zt(s.source,s.rigHash)}catch(M){console.warn(M),o.push(c)}u[c]=d,q[c]=s?.name||"",d&&be[c].s.add(d.home,...d.helpers.filter(M=>M.name==="bones"))}),m.replaceChildren(...q.map(s=>{let c=document.createElement("span");return c.textContent=u.length>1?s:"",c})),l.setAttribute("aria-label",q.filter(Boolean).join(" og ")+". Dra for \xE5 snu, knip for \xE5 zoome."),u.some(Boolean)||(f.textContent="Modellen kan ikke vises."),C=0,me.view("threequarter"),re(),o},canBlink:()=>u.some(e=>e?.blink),blink:()=>u.forEach(e=>e?.blink?.trigger()),settings(e){return x={...x,...e},t.style.background="radial-gradient(circle at 50% 35%,"+(Ct[x.background]||Ct.sky).join(",")+")",re(),x},get current(){return{...x}},canFocusFace:()=>u.some(e=>e?.blink)&&u.every(e=>!e||e.blink),view(e){(e==="face"||e==="threequarter")&&(ze=e==="face"&&me.canFocusFace()),[F,P]=ze&&e==="face"?[34,3]:Oe[e]||Oe.threequarter,_=1,B.set(0,0),S=!0},zoom:ce,clips(){let[e,n]=u.map(o=>o?.names||[]);return[...e||[],...(n||[]).filter(o=>!(e||[]).some(s=>Me(s)===Me(o)))]},lacks:e=>q.filter((n,o)=>u[o]&&!Ve(u[o],e)),hasBones:()=>u.some(e=>e&&e.bones>0),seconds:()=>ie(),clip(e){I=e,O=0,S=!0},play(e){R=e,S=!0,se(O/ie()%1,R)},seek(e){O=$(.9999,e)*ie(),R=!1,S=!0,se(e,R)},speed(e){oe=e},get playing(){return R},follow(e){se=e},facts:(e=0)=>u[e]?.facts??null,size:(e=0)=>u[e]?.size.toArray()??null,snapshot(){let e=u[0];if(!e||ne)return null;let n=document.createElement("canvas");n.width=n.height=240;let o={...x},s=u;u=[e],x={...x,wireframe:!1,textures:!0,box:!1,bones:!1,ground:!1,projection:"perspective"},re();let[c,d,M,w]=[F,P,_,B.clone()];[F,P]=Oe.threequarter,_=1.05,B.set(0,0);let[k,z]=[C,A];C=A=480,i.setPixelRatio(1),i.setSize(480,480,!1),Ke();let p=n.getContext("2d"),V=p.createRadialGradient(120,90,10,120,110,170);return V.addColorStop(0,"#a8dcf7"),V.addColorStop(1,"#4f94cf"),p.fillStyle=V,p.fillRect(0,0,240,240),p.drawImage(l,0,0,240,240),F=c,P=d,_=M,B.copy(w),u=s,x=o,C=k,A=z,C=0,re(),n.toDataURL("image/webp",.8)},close(){h(!1),u.forEach((e,n)=>qe(n)),u=[],se=()=>{},S=!0},stats:()=>({...i.info.memory,panes:u.filter(Boolean).length})};return h(!1),me.settings({}),me}export{ro as createInspector,Ht as defaults,Oe as views};
