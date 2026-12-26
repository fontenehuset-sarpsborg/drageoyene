import{a as Re,b as je}from"./chunk-TU33EROH.mjs";import{a as Se}from"./chunk-X7TJ5VLC.mjs";import{d as bt}from"./chunk-TRPLFVCN.mjs";import{a as yt,e as be}from"./chunk-QBK5CHE4.mjs";import"./chunk-RJJS2KWU.mjs";import{$ as it,A as ee,C as K,Ha as lt,Ia as W,J as ot,O as xe,U as ge,V as we,W as ke,Wa as ct,Y as nt,Z as rt,Za as mt,_ as st,_a as Fe,b as et,db as ft,e as tt,ea as Te,eb as dt,fb as ut,gb as pt,hb as ht,ib as Ie,jb as gt,ra as at,z as _e}from"./chunk-WJOM252B.mjs";var ye=t=>({value:t});function Bt(t){return _e.smoothstep(t,0,.085)*(1-_e.smoothstep(t,.135,.26))}function vt(){let t=ye(0),r=-2.6;return{amount:t,get active(){return r>=0},trigger(){r=0},update(i){r+=i,r>.26&&(r-=4.37),t.value=Bt(r)}}}function xt(t,r,i){t.onBeforeCompile=c=>{c.uniforms.blinkAmount=i,c.uniforms.lidColor=ye(new xe(r.color));let m=Math.cos(r.slope),f=Math.sin(r.slope);c.uniforms.eyeAxis=ye(new ee(m,f)),c.uniforms.eyeOrigin=ye(new K(r.center[0],r.center[1],r.side)),c.uniforms.eyeRadii=ye(new ee(r.radii[0],r.radii[1])),c.vertexShader=`
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     `+c.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec2 offset = position.xy - eyeOrigin.xy;
       vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
     `),c.fragmentShader=`
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     `+c.fragmentShader.replace("#include <map_fragment>",`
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
     `)}}function _t(t){let r=t.getAttribute("position"),i=t.index;if(!i)throw new Error("An indexed skin is needed for the eye sockets");let c=[],m=new Map,f=a=>r.getX(a)>2.12&&r.getX(a)<2.88&&r.getY(a)>2.98&&r.getY(a)<3.49&&Math.abs(r.getZ(a))>.06;for(let a=0;a<i.count;a+=3)if(!(!f(i.getX(a))&&!f(i.getX(a+1))&&!f(i.getX(a+2))))for(let b=0;b<3;b++){let y=i.getX(a+b),U=m.get(y)??m.size;m.set(y,U),c.push(U)}let p=new we;for(let a of["position","normal","skinWeight","skinIndex"]){let b=t.getAttribute(a),y=[];for(let U of m.keys())for(let N=0;N<b.itemSize;N++)y.push(b.getComponent(U,N));p.setAttribute(a,new ge(y,b.itemSize))}return p.setIndex(c)}var Ft=`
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
`;function wt(t,r){let i=new ee,c=new nt({uniforms:{blink:r,gaze:{value:i}},transparent:!0,depthWrite:!0,vertexShader:Ft,fragmentShader:It}),m=_t(t.geometry),f=new Te(m,c);f.name="ClassicEyes",f.bind(t.skeleton,t.bindMatrix),f.frustumCulled=!1,t.add(f);let p=0;return{update(a){p+=a,i.set(.079*Math.sin(p*1.37),.045*Math.sin(p*1.91))},dispose(){t.remove(f),m.dispose(),c.dispose()}}}function Rt(t){let r=t.onBeforeCompile,i=t.customProgramCacheKey,c=i.call(t);return t.customProgramCacheKey=()=>`${c}:classic-smile-2`,t.onBeforeCompile=function(m,f){r.call(this,m,f),m.vertexShader=`varying vec3 vSmile;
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=i,t.needsUpdate=!0}}function jt(){let t=[],r=[],i=[],m=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let p of[1,-1]){let a=t.length/3;for(let[y,[U,N,v,u,q]]of m.entries()){let I=.787+.001*y*y;for(let B=0;B<14;B++){let R=2*Math.PI*B/14,_=U+u*Math.cos(R),j=v*Math.sin(R),D=_*Math.cos(I)-j*Math.sin(I),re=_*Math.sin(I)+j*Math.cos(I);if(t.push(2.41+D,N+.5*j,p*re),r.push(q,q*.85,q*.58),y>0){let O=a+y*14+B,T=a+y*14+(B+1)%14;i.push(O-14,T-14,O,T-14,T,O)}}}let b=a+14*(m.length-1);for(let y=1;y<13;y++)i.push(a,a+y+1,a+y,b,b+y,b+y+1)}let f=new we;f.setAttribute("position",new ge(t,3)),f.setAttribute("color",new ge(r,3));for(let p=i.length/2;p<i.length;p+=3){let a=i[p],b=i[p+1];a!==void 0&&b!==void 0&&(i[p]=b,i[p+1]=a)}return f.setIndex(i),f.computeVertexNormals(),f}function kt(t){let r=t.skeleton,i=r.bones.findIndex(y=>y.name==="head"),c=r.bones[i],m=r.boneInverses[i];if(!c||!m||!(t.material instanceof W))throw new Error("Classic smile needs a rigged head and its own surface");let f=Rt(t.material),p=jt();p.applyMatrix4(m.clone().multiply(t.bindMatrix));let a=new W({vertexColors:!0,roughness:.56}),b=new ke(p,a);return b.name="ClassicTeeth",c.add(b),{dispose(){b.removeFromParent(),p.dispose(),a.dispose(),f()}}}function Ot(t){let r=t.onBeforeCompile,i=t.customProgramCacheKey,c=i.call(t),m=t.roughness;return t.roughness=.78,t.customProgramCacheKey=()=>`${c}:warm-paint-2`,t.onBeforeCompile=function(f,p){r.call(this,f,p),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=i,t.roughness=m,t.needsUpdate=!0}}function Vt(t){let r=t.onBeforeCompile,i=t.customProgramCacheKey,c=i.call(t),m=t.roughness;return t.roughness=.94,t.customProgramCacheKey=()=>`${c}:warm-paint-21`,t.onBeforeCompile=function(f,p){r.call(this,f,p),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=r,t.customProgramCacheKey=i,t.roughness=m,t.needsUpdate=!0}}function Tt(t,r){let i=vt(),c=[];if(t.traverse(m=>{m instanceof Te&&c.push(m)}),"profile"in r){let m=c[0];if(r.profile!=="ember-v2"&&r.profile!=="ember-v21"||c.length!==1||!m||!(m.material instanceof W)||!m.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let f=wt(m,i.amount),p=kt(m),a=r.profile==="ember-v21"?Vt(m.material):Ot(m.material);return{...i,get active(){return i.active},update(b){i.update(b),f.update(b)},dispose(){a(),p.dispose(),f.dispose()}}}for(let m of c)for(let f of[m.material].flat())f instanceof W&&xt(f,r,i.amount);return{get active(){return i.active},trigger:i.trigger,update:i.update,dispose(){}}}var Oe={fb68295c030053351ac9afbf48f1a8705272eae083a6aef8c09c1829b5436ee9:{center:[2.526,3.225],radii:[.269,.151],slope:-.5236,side:.105,color:"#cf3823"},acd4bf4f0f5e0af4f2714470cdb4523b8c0b59e84bc89302eda62d4dacd8d6b1:{profile:"ember-v2"},f9f2bf18bb8ad61ef767eb22482691f69ddb75c69368a298c32d6d8744ee0afd:{profile:"ember-v21"},d7e34f8fc77a694fe1ffdd238a6c083d50d628292d6353bbff8ee1fd29a8235c:{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c"},"6c006ce9a1ea182d9d509aca6385b327c8a3866c79027c4b48144f09849232a3":{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c"}};var Ve={threequarter:[35,12],front:[0,0],back:[180,0],left:[-90,0],right:[90,0],top:[0,89.9],under:[0,-60]},Kt=[["strike",/strike|attack|bite|angrep/i],["flight",/fl(y|ight)|glide|hover/i],["walk",/walk|gå\b/i],["idle",/idle|rest|stand|hvile/i]],Ce=t=>Kt.find(r=>r[1].test(t))?.[0]??t.toLowerCase(),De=(t,r)=>r==null?null:t.names.includes(r)?r:t.names.find(i=>Ce(i)===Ce(r))??null,{PI:Ke,sin:H,cos:G,max:P,min:$,hypot:St}=Math,Mt=Ke/180,Ut={projection:"perspective",background:"sky",light:"studio",wireframe:!1,textures:!0,box:!1,bones:!1,ground:!0,same:!0},Ct={sky:["#a8dcf7","#4f94cf"],dark:["#1b3450","#071a31"],light:["#ffffff","#dfe5ea"],grey:["#808080","#808080"]};function io(){let t=document.createElement("div");t.className="view inspector";let r=document.createElement("button");r.type="button",r.title="Snu fritt";let i=document.createElement("div");i.className="viewtools",i.append(r);let c=document.createElement("canvas");c.tabIndex=0,c.setAttribute("role","img");let m=document.createElement("div");m.className="panes",m.setAttribute("aria-hidden","true");let f=document.createElement("p");f.className="viewnote",f.setAttribute("role","status"),t.append(c,m,f,i);let p=e=>{t.classList.toggle("big",e),document.body.classList.toggle("viewing",e),r.textContent=e?"\xD7":"\u2922",r.setAttribute("aria-label",e?"Lukk stor visning":"Stor visning, snu fritt"),T=!0};r.onclick=()=>{t.classList.contains("big")?history.state?.view?history.back():p(!1):(history.pushState({view:!0},""),p(!0))},addEventListener("popstate",()=>{t.classList.contains("big")&&p(!1)});let a=new gt({canvas:c,antialias:!0,alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=et,a.autoClear=!1;let b=new rt(26,1,.1,100),y=new mt(-1,1,1,-1,.1,100),U=new Ie(a).fromScene(new Re,.04).texture,N=new W({color:13226716,roughness:.75,metalness:0,side:tt}),v={...Ut},u=[],q=[],I=35,B=12,R=1,_=new ee,j=null,D=0,re=1,O=!0,T=!0,Ue=!0,qe=0,C=0,A=0,se=!1,ze=!1,Ee=!1;O=!matchMedia("(prefers-reduced-motion: reduce)").matches;let ie=()=>{},ve=[0,1].map(()=>{let e=new it,n=new ct(16775412,12170460,1),o=new Fe(16773078,1),l=new Fe(16772299,1),s=new ke(new at(1,64).rotateX(-Ke/2),new lt({opacity:.28})),d=new ut(20,20,3493995,3493995);return d.material.transparent=!0,d.material.opacity=.32,o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.bias=-5e-4,s.receiveShadow=!0,e.add(n,o,o.target,l,s,d),{s:e,sky:n,sun:o,rim:l,floor:s,grid:d}});function zt(e,n){let o=3.12,l,s,d=()=>{},S=[],x=w=>1,z=!1,E=()=>{};if(e.type==="file"){if(s=e.root,z=!0,E=()=>be(s),n&&Object.hasOwn(Oe,n)){let M=Oe[n];"center"in M&&(o=M.center[1]-.105),l=Tt(s,M),E=()=>{l?.dispose(),be(s)}}let w=new ft(s),h=new Map;e.clips.forEach((M,J)=>{let V=M.name||"Animasjon "+(J+1);for(;h.has(V);)V+=" \u2019";h.set(V,M)}),S=[...h.keys()],x=M=>h.get(M)?.duration||1;let F=null,Z=null;d=(M,J)=>{let V=M!=null?h.get(M):void 0;(V?M:null)!==Z&&(w.stopAllAction(),F=V?w.clipAction(V):null,F?.play(),Z=V?M:null),F&&(F.time=J%(F.getClip().duration||1),w.update(0))}}else if(e.type==="dragon"){let w=bt(e.id,!!e.small,e.stage);s=w.root,S=e.stage===2?Object.keys(Se):["idle"],x=h=>Se[h]||3,d=(h,F)=>{let Z=h&&S.includes(h)?h:"idle",M=Se[Z]||3;w.pose(Z,F%M,F%M/M)},d("idle",0),E=()=>be(s)}else s=je[e.id].make(e.level??je[e.id].levels??1),E=()=>be(s);let g=new st;g.add(s),g.updateMatrixWorld(!0);let k=new ot,ue=0;if(s.traverseVisible(w=>{let h=w;h.isMesh&&(k.expandByObject(h,!0),h.frustumCulled=!1,h.material.isMeshBasicMaterial||(h.castShadow=!0,h.receiveShadow=!0)),w.isBone&&ue++}),k.isEmpty()||!Number.isFinite(k.min.x+k.max.x+k.min.y+k.max.y+k.min.z+k.max.z))throw E(),Error("Empty model");let pe=yt({root:g,clips:e.type==="file"?e.clips:[]},e.type==="file"?"Fil":"Spillet");e.type==="dragon"&&(pe.animations=S.map(w=>({name:w,seconds:x(w),channels:0})));let X=[],he=new pt(k,new xe("#ffd966"));he.name="box",X.push(he);let L=new ht(P(...k.getSize(new K).toArray())*.35);if(L.name="box",X.push(L),g.add(...X),ue){let w=new dt(s);w.name="bones",w.material.depthTest=!1,X.push(w)}return{portraitY:o,blink:l,root:s,home:g,box:k,size:k.getSize(new K),centre:k.getCenter(new K),names:S,length:x,play:d,own:z,helpers:X,bones:ue,saved:new Map,facts:pe,free:E}}function He(e){let n=u[e];if(n){Ge(n,!0),ve[e].s.remove(n.home,...n.helpers);for(let o of n.helpers)o.dispose?.();n.free(),u[e]=null}}function Ge(e,n=!1){for(let[o,l]of e.saved)o.material=l;e.saved.clear(),e.root.traverse(o=>{let l=o;if(!l.isMesh)return;let s=[l.material].flat();if(!(e.blink&&(l.name==="ClassicEyes"||l.name==="ClassicTeeth")&&(l.visible=n||v.textures,!l.visible))){if(!n&&!v.textures){e.saved.set(l,l.material),l.material=N;return}for(let d of s)"wireframe"in d&&(d.wireframe=!n&&v.wireframe)}}),N.wireframe=!n&&v.wireframe&&!v.textures}function ae(){let e=u.filter(Boolean).length===2,n=P(...u.map(o=>o?P(o.size.x,o.size.y,o.size.z):0));u.forEach((o,l)=>{let s=ve[l];if(!o)return;Ge(o);for(let E of o.helpers)E.visible=E.name==="box"?v.box:v.bones;let d=P(o.size.x,o.size.y,o.size.z),S=e&&v.same?n/d:1;o.home.scale.setScalar(S);let x=o.own,z={studio:[x?.35:1.7,x?1.5:2.4,x?.5:1.5,x?.75:0],game:[1.7,2.4,1.5,0],flat:[3,0,0,x?.4:0],side:[.15,4,.2,x?.12:0]}[v.light]||[1,1,1,.5];[s.sky.intensity,s.sun.intensity,s.rim.intensity]=z,s.s.environment=z[3]?U:null,s.s.environmentIntensity=z[3],s.floor.visible=s.grid.visible=v.ground});for(let o of m.children)o.className=v.background==="light"?"ink":"";T=!0}function Et(){let e=u.filter(Boolean),n=new K,o=[];for(let l of u){if(!l){o.push(new K);continue}let s=l.home.scale.x;n.max(l.size.clone().multiplyScalar(s)),o.push(l.centre.clone().multiplyScalar(s))}return{size:n,mid:o,live:e}}function Ne(){let{size:e,mid:n,live:o}=Et();if(!o.length||!C||!A)return;let l=u.length>1,s=l&&C<A*1.25,d=l?s?[C,A/2]:[C/2,A]:[C,A],S=d[0]/d[1],[x,z]=[I*Mt,B*Mt],E=St(e.x,e.z),g=P(e.x,e.y,e.z)||1,k=Math.tan(b.fov*Ke/360),ue=e.y*Math.abs(G(z))+E*Math.abs(H(z)),pe=P(ue,E/S)*.56,X=pe/k+E*.5;a.setScissorTest(!1),a.clear();let he=ze&&j?D/le()%1:null;u.forEach((L,w)=>{if(!L)return;let h=ve[w],F=n[w].clone(),Z=new K(G(x),0,-H(x)),M=new K(-H(z)*H(x),G(z),-H(z)*G(x)),J=De(L,j);L.play(J,J&&he!==null?he*L.length(J):D);let V=L.box.min.y*L.home.scale.x;h.floor.position.set(F.x,V,F.z),h.floor.scale.setScalar(g*2),h.grid.position.set(0,V+5e-4*g,0);let At=10**Math.round(Math.log10(g/6));h.grid.scale.setScalar(At);let Ae=pe,We=X;if(Ee&&L.blink){L.home.updateMatrixWorld(!0);let Q=L.root.getObjectByProperty("isSkinnedMesh",!0),{bones:Qe,boneInverses:Lt}=Q.skeleton,Be=Qe.findIndex(Pt=>Pt.name==="head");Be>=0&&(F.set(2.2,L.portraitY,0).applyMatrix4(Q.bindMatrix).applyMatrix4(Lt[Be]).applyMatrix4(Qe[Be].matrixWorld),Ae=P(1.02,1.26/S)*L.home.scale.x,We=Ae/k+.25)}let $e=F.add(Z.multiplyScalar(_.x*g)).add(M.multiplyScalar(_.y*g)),Y=v.projection==="ortho"?y:b,Le=v.projection==="ortho"?X*2:We/R;if(Y.position.set(H(x)*G(z),H(z),G(x)*G(z)).multiplyScalar(Le).add($e),Y.up.set(0,1,0),Y.lookAt($e),Y.near=P(g*.002,Le-E*2.5-g),Y.far=Le+E*3+g*3,Y===b)b.aspect=S;else{let Q=Ae/R;y.top=Q,y.bottom=-Q,y.left=-Q*S,y.right=Q*S}Y.updateProjectionMatrix();let Pe=n[w];h.sun.position.set(H(x-.6)*1.4,2,G(x-.6)*1.4).multiplyScalar(g).add(Pe),h.sun.target.position.copy(Pe),h.rim.position.set(-H(x),.5,-G(x)).multiplyScalar(g).add(Pe),Object.assign(h.sun.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:g*.1,far:g*6}),h.sun.shadow.normalBias=g*.004,h.sun.shadow.camera.updateProjectionMatrix();let Ze=l&&!s&&w?C/2:0,Je=l&&s&&!w?A/2:0;a.setViewport(Ze,Je,...d),a.setScissor(Ze,Je,...d),a.setScissorTest(!0),a.render(h.s,Y)}),m.classList.toggle("down",s),a.setScissorTest(!1)}function Xe(e){requestAnimationFrame(Xe);let n=$(.1,(e-qe)/1e3);if(qe=e,!t.isConnected||!Ue||document.hidden||se)return;let o=c.clientWidth,l=c.clientHeight,s=O&&u.some(d=>d&&d.names.length&&(j||!d.own));if(o!==C||l!==A){if(C=o,A=l,!C||!A)return;a.setPixelRatio($(devicePixelRatio,2,Math.sqrt(16e5/(C*A)))),a.setSize(C,A,!1),T=!0}for(let d of u)d?.blink&&(s||d.blink.active)&&(d.blink.update(n*re),T=!0);!s&&!T||(s&&(D+=n*re),T=!1,Ne(),j&&ie(D/le()%1,O))}let le=()=>{if(!j)return 1;let e=u.map(n=>{let o=n&&De(n,j);return n&&o?n.length(o):0});return ze&&e[0]?e[0]:P(.001,...e)};requestAnimationFrame(Xe),new IntersectionObserver(e=>{Ue=e[e.length-1].isIntersecting,T=!0}).observe(t),c.addEventListener("webglcontextlost",e=>{e.preventDefault(),se=!0,f.textContent=Ye}),c.addEventListener("webglcontextrestored",()=>{se=!1,f.textContent="",U=new Ie(a).fromScene(new Re,.04).texture,ae()});let Ye="3D-visningen stoppet fordi telefonen trengte minnet. Vent litt, eller last siden p\xE5 nytt.",te=new Map,ce=0,oe=null,me=(e,n)=>{I=(I+e)%360,B=P(-89.9,$(89.9,B+n)),T=!0},fe=e=>{R=P(.3,$(12,R*e)),T=!0},ne=(e,n)=>{let o=1.4/(R*P(200,$(C,A)));_.x=P(-2,$(2,_.x-e*o)),_.y=P(-2,$(2,_.y+n*o)),T=!0};c.addEventListener("pointerdown",e=>{te.set(e.pointerId,[e.clientX,e.clientY]),c.setPointerCapture?.(e.pointerId),ce=0,oe=null}),c.addEventListener("pointermove",e=>{let n=te.get(e.pointerId);if(n)if(te.set(e.pointerId,[e.clientX,e.clientY]),te.size===1)e.shiftKey||e.buttons&6?ne(e.clientX-n[0],e.clientY-n[1]):me(-(e.clientX-n[0])*.5,(e.clientY-n[1])*.35);else{let[o,l]=[...te.values()],s=St(o[0]-l[0],o[1]-l[1]),d=[(o[0]+l[0])/2,(o[1]+l[1])/2];ce&&fe(s/ce),oe&&ne(d[0]-oe[0],d[1]-oe[1]),ce=s,oe=d}});for(let e of["pointerup","pointercancel"])c.addEventListener(e,n=>{te.delete(n.pointerId),ce=0,oe=null});c.addEventListener("contextmenu",e=>e.preventDefault()),c.addEventListener("wheel",e=>{(e.ctrlKey||e.metaKey||document.activeElement===c)&&(e.preventDefault(),fe(Math.exp(-e.deltaY*.002)))},{passive:!1}),c.addEventListener("keydown",e=>{let n=e.shiftKey,o={ArrowLeft:()=>n?ne(20,0):me(-12,0),ArrowRight:()=>n?ne(-20,0):me(12,0),ArrowUp:()=>n?ne(0,20):me(0,8),ArrowDown:()=>n?ne(0,-20):me(0,-8),"+":()=>fe(1.2),"-":()=>fe(1/1.2),0:()=>de.view("threequarter")};o[e.key]&&(e.preventDefault(),o[e.key]())});let de={el:t,show(e,n={}){ze=!!n.syncPhase,u.forEach((l,s)=>He(s)),u=[],q=[],j=null,D=0,f.textContent=se?Ye:"";let o=[];return e.slice(0,2).forEach((l,s)=>{let d=null;if(l)try{d=zt(l.source,l.rigHash)}catch(S){console.warn(S),o.push(s)}u[s]=d,q[s]=l?.name||"",d&&ve[s].s.add(d.home,...d.helpers.filter(S=>S.name==="bones"))}),m.replaceChildren(...q.map(l=>{let s=document.createElement("span");return s.textContent=u.length>1?l:"",s})),c.setAttribute("aria-label",q.filter(Boolean).join(" og ")+". Dra for \xE5 snu, knip for \xE5 zoome."),u.some(Boolean)||(f.textContent="Modellen kan ikke vises."),C=0,de.view("threequarter"),ae(),o},canBlink:()=>u.some(e=>e?.blink),blink:()=>u.forEach(e=>e?.blink?.trigger()),settings(e){return v={...v,...e},t.style.background="radial-gradient(circle at 50% 35%,"+(Ct[v.background]||Ct.sky).join(",")+")",ae(),v},get current(){return{...v}},canFocusFace:()=>u.some(e=>e?.blink)&&u.every(e=>!e||e.blink),view(e){(e==="face"||e==="threequarter")&&(Ee=e==="face"&&de.canFocusFace()),[I,B]=Ee&&e==="face"?[34,3]:Ve[e]||Ve.threequarter,R=1,_.set(0,0),T=!0},zoom:fe,clips(){let[e,n]=u.map(o=>o?.names||[]);return[...e||[],...(n||[]).filter(o=>!(e||[]).some(l=>Ce(l)===Ce(o)))]},lacks:e=>q.filter((n,o)=>u[o]&&!De(u[o],e)),hasBones:()=>u.some(e=>e&&e.bones>0),seconds:()=>le(),clip(e){j=e,D=0,T=!0},play(e){O=e,T=!0,ie(D/le()%1,O)},seek(e){D=$(.9999,e)*le(),O=!1,T=!0,ie(e,O)},speed(e){re=e},get playing(){return O},follow(e){ie=e},facts:(e=0)=>u[e]?.facts??null,size:(e=0)=>u[e]?.size.toArray()??null,snapshot(){let e=u[0];if(!e||se)return null;let n=document.createElement("canvas");n.width=n.height=240;let o={...v},l=u;u=[e],v={...v,wireframe:!1,textures:!0,box:!1,bones:!1,ground:!1,projection:"perspective"},ae();let[s,d,S,x]=[I,B,R,_.clone()];[I,B]=Ve.threequarter,R=1.05,_.set(0,0);let[z,E]=[C,A];C=A=480,a.setPixelRatio(1),a.setSize(480,480,!1),Ne();let g=n.getContext("2d"),k=g.createRadialGradient(120,90,10,120,110,170);return k.addColorStop(0,"#a8dcf7"),k.addColorStop(1,"#4f94cf"),g.fillStyle=k,g.fillRect(0,0,240,240),g.drawImage(c,0,0,240,240),I=s,B=d,R=S,_.copy(x),u=l,v=o,C=z,A=E,C=0,ae(),n.toDataURL("image/webp",.8)},close(){p(!1),u.forEach((e,n)=>He(n)),u=[],ie=()=>{},T=!0},stats:()=>({...a.info.memory,panes:u.filter(Boolean).length})};return p(!1),de.settings({}),de}export{io as createInspector,Ut as defaults,Ve as views};
