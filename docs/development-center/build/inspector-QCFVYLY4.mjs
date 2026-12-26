import{a as Ue,b as je}from"./chunk-TU33EROH.mjs";import{a as Ae}from"./chunk-X7TJ5VLC.mjs";import{d as yt}from"./chunk-TRPLFVCN.mjs";import{a as xt,e as xe}from"./chunk-QBK5CHE4.mjs";import"./chunk-RJJS2KWU.mjs";import{$ as ct,A as ee,C as K,Ha as dt,Ia as Z,J as st,O as Ce,U as ye,V as ze,W as Ee,Wa as mt,Y as rt,Z as it,Za as ft,_ as at,_a as Ve,b as ot,db as ut,e as nt,ea as Le,eb as pt,fb as ht,gb as gt,hb as bt,ib as Re,jb as vt,ra as lt,z as ve}from"./chunk-WJOM252B.mjs";var Ft=new Map([["idle",{seconds:6,blinks:[1.85,4.94],cues:[[.78,.89,-.52,.18,0],[1.39,1.46,-.39,-.15,0],[1.89,1.98,0,0,0],[3.58,3.69,.68,.33,.23],[4.18,4.27,.41,.16,.12],[4.96,5.09,0,0,0]]}],["curious",{seconds:3,blinks:[2.35],cues:[[.1,.2,1,.54,.6],[.53,.87,.48,.27,.42],[1.18,1.25,.6,.07,.38],[1.74,1.84,.72,.63,.54],[2.36,2.51,0,0,0]]}],["startle",{seconds:1.5,blinks:[.025],cues:[[.07,.22,.21,.84,1],[.65,.76,0,.23,.55],[.99,1.34,0,0,0]]}],["walk",{seconds:1,blinks:[],cues:[[.1,.4,0,-.27,0],[.64,.92,0,0,0]]}],["flap",{seconds:1,blinks:[],cues:[[.1,.32,0,.33,.15],[.61,.91,0,0,0]]}],["bite",{seconds:1,blinks:[],cues:[[.03,.14,0,-.55,0],[.56,.82,0,0,0]]}]]);function wt(t,c,s){s.set(0,0,0);let d=Ft.get(t);if(!d)return-1;let f=c*d.seconds;for(let[i,a,b,h,O]of d.cues){if(f<=i)break;let V=ve.smoothstep(f,i,a);s.x+=(b-s.x)*V,s.y+=(h-s.y)*V,s.z+=(O-s.z)*V}let r=-1;for(let i of d.blinks)f>=i&&(r=f-i);return r}var kt=`
  #ifdef USE_MAP
    vec2 irisUV = vMapUv;
    if (abs(vLid.z) > eyeOrigin.z && dot(vLid.xy,vLid.xy) < 1.0) {
      bool right = vLid.z > 0.;
      vec2 center = right ? vec2(1726.,1126.) : vec2(1581.,1482.);
      vec2 along = right ? vec2(.80,.60) : vec2(.96,-.28);
      vec2 up = right ? vec2(.60,-.80) : vec2(.28,.96);
      vec2 delta = vMapUv * 2048. - center;
      vec2 p = vec2(dot(delta,along),dot(delta,up));
      vec2 edge = 1. - smoothstep(vec2(17.,16.),vec2(39.,33.),abs(p));
      float iris = edge.x * edge.y;
      float lid = 1. - smoothstep(.61,1.,length(p/vec2(46.,37.)));
      vec2 slide = right ? vec2(-5.,-1.1) : vec2(4.75,1.);
      vec2 lift = right ? vec2(.7,-3.1) : vec2(-1.1,2.8);
      irisUV -= (iris*(eyeLook.x*slide + eyeLook.y*lift) + lid*up*p.y*.12*eyeLook.z)/2048.;
    }
  #endif
  // Redirect only the color map. Retain Three's standard map and color conversion.
  #define vMapUv irisUV
  #include <map_fragment>
  #undef vMapUv
`;var se=t=>({value:t});function Oe(t){return ve.smoothstep(t,0,.085)*(1-ve.smoothstep(t,.135,.26))}function Tt(t=!1){let c=se(0),s=t?se(new K):void 0,d=t?Number.NEGATIVE_INFINITY:-2.6,f=d,r=0;return{amount:c,look:s,pose(i,a){s&&(r=Oe(wt(i,a,s.value)),c.value=Math.max(Oe(f),r))},get active(){return f>=0},trigger(){f=0},update(i){f+=i,f>.26&&(f=t?d:f-4.37),c.value=Math.max(Oe(f),r)}}}function Mt(t,c,s,d){let f=t.onBeforeCompile,r=t.customProgramCacheKey;return d&&(t.customProgramCacheKey=()=>"painted-iris-v1"),t.onBeforeCompile=i=>{i.uniforms.blinkAmount=s,d&&(i.uniforms.eyeLook=d),i.uniforms.lidColor=se(new Ce(c.color));let a=Math.cos(c.slope),b=Math.sin(c.slope);i.uniforms.eyeAxis=se(new ee(a,b)),i.uniforms.eyeOrigin=se(new K(c.center[0],c.center[1],c.side)),i.uniforms.eyeRadii=se(new ee(c.radii[0],c.radii[1])),i.vertexShader=`
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     `+i.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec2 offset = position.xy - eyeOrigin.xy;
       vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
     `),i.fragmentShader=`
       ${d?"uniform vec3 eyeLook;":""}
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     `+i.fragmentShader.replace("#include <map_fragment>",`
       ${d?kt:"#include <map_fragment>"}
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
     `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=f,t.customProgramCacheKey=r,t.needsUpdate=!0}}function Vt(t){let c=t.getAttribute("position"),s=t.index;if(!s)throw new Error("An indexed skin is needed for the eye sockets");let d=[],f=new Map,r=a=>c.getX(a)>2.12&&c.getX(a)<2.88&&c.getY(a)>2.98&&c.getY(a)<3.49&&Math.abs(c.getZ(a))>.06;for(let a=0;a<s.count;a+=3)if(!(!r(s.getX(a))&&!r(s.getX(a+1))&&!r(s.getX(a+2))))for(let b=0;b<3;b++){let h=s.getX(a+b),O=f.get(h)??f.size;f.set(h,O),d.push(O)}let i=new ze;for(let a of["position","normal","skinWeight","skinIndex"]){let b=t.getAttribute(a),h=[];for(let O of f.keys())for(let V=0;V<b.itemSize;V++)h.push(b.getComponent(O,V));i.setAttribute(a,new ye(h,b.itemSize))}return i.setIndex(d)}var Rt=`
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
`,Ut=`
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
`;function St(t,c){let s=new ee,d=new rt({uniforms:{blink:c,gaze:{value:s}},transparent:!0,depthWrite:!0,vertexShader:Rt,fragmentShader:Ut}),f=Vt(t.geometry),r=new Le(f,d);r.name="ClassicEyes",r.bind(t.skeleton,t.bindMatrix),r.frustumCulled=!1,t.add(r);let i=0;return{update(a){i+=a,s.set(.079*Math.sin(i*1.37),.045*Math.sin(i*1.91))},dispose(){t.remove(r),f.dispose(),d.dispose()}}}function jt(t){let c=t.onBeforeCompile,s=t.customProgramCacheKey,d=s.call(t);return t.customProgramCacheKey=()=>`${d}:classic-smile-2`,t.onBeforeCompile=function(f,r){c.call(this,f,r),f.vertexShader=`varying vec3 vSmile;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSmile = position;`),f.fragmentShader=`varying vec3 vSmile;
`+f.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=c,t.customProgramCacheKey=s,t.needsUpdate=!0}}function Ot(){let t=[],c=[],s=[],f=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let i of[1,-1]){let a=t.length/3;for(let[h,[O,V,y,p,N]]of f.entries()){let R=.787+.001*h*h;for(let B=0;B<14;B++){let U=2*Math.PI*B/14,I=O+p*Math.cos(U),F=y*Math.sin(U),G=I*Math.cos(R)-F*Math.sin(R),re=I*Math.sin(R)+F*Math.cos(R);if(t.push(2.41+G,V+.5*F,i*re),c.push(N,N*.85,N*.58),h>0){let j=a+h*14+B,T=a+h*14+(B+1)%14;s.push(j-14,T-14,j,T-14,T,j)}}}let b=a+14*(f.length-1);for(let h=1;h<13;h++)s.push(a,a+h+1,a+h,b,b+h,b+h+1)}let r=new ze;r.setAttribute("position",new ye(t,3)),r.setAttribute("color",new ye(c,3));for(let i=s.length/2;i<s.length;i+=3){let a=s[i],b=s[i+1];a!==void 0&&b!==void 0&&(s[i]=b,s[i+1]=a)}return r.setIndex(s),r.computeVertexNormals(),r}function Ct(t){let c=t.skeleton,s=c.bones.findIndex(h=>h.name==="head"),d=c.bones[s],f=c.boneInverses[s];if(!d||!f||!(t.material instanceof Z))throw new Error("Classic smile needs a rigged head and its own surface");let r=jt(t.material),i=Ot();i.applyMatrix4(f.clone().multiply(t.bindMatrix));let a=new Z({vertexColors:!0,roughness:.56}),b=new Ee(i,a);return b.name="ClassicTeeth",d.add(b),{dispose(){b.removeFromParent(),i.dispose(),a.dispose(),r()}}}function Dt(t){let c=t.onBeforeCompile,s=t.customProgramCacheKey,d=s.call(t),f=t.roughness;return t.roughness=.78,t.customProgramCacheKey=()=>`${d}:warm-paint-2`,t.onBeforeCompile=function(r,i){c.call(this,r,i),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=c,t.customProgramCacheKey=s,t.roughness=f,t.needsUpdate=!0}}function Kt(t){let c=t.onBeforeCompile,s=t.customProgramCacheKey,d=s.call(t),f=t.roughness;return t.roughness=.94,t.customProgramCacheKey=()=>`${d}:warm-paint-21`,t.onBeforeCompile=function(r,i){c.call(this,r,i),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=c,t.customProgramCacheKey=s,t.roughness=f,t.needsUpdate=!0}}function zt(t,c){let s=Tt("gaze"in c&&c.gaze),d=[];if(t.traverse(r=>{r instanceof Le&&d.push(r)}),"profile"in c){let r=d[0];if(c.profile!=="ember-v2"&&c.profile!=="ember-v21"||d.length!==1||!r||!(r.material instanceof Z)||!r.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let i=St(r,s.amount),a=Ct(r),b=c.profile==="ember-v21"?Kt(r.material):Dt(r.material);return{...s,get active(){return s.active},update(h){s.update(h),i.update(h)},dispose(){b(),a.dispose(),i.dispose()}}}let f=new Set;for(let r of d)for(let i of[r.material].flat())i instanceof Z&&f.add(Mt(i,c,s.amount,s.look));return{get active(){return s.active},trigger:s.trigger,pose:s.pose,update:s.update,dispose(){for(let r of f)r();f.clear()}}}var De={fb68295c030053351ac9afbf48f1a8705272eae083a6aef8c09c1829b5436ee9:{center:[2.526,3.225],radii:[.269,.151],slope:-.5236,side:.105,color:"#cf3823"},acd4bf4f0f5e0af4f2714470cdb4523b8c0b59e84bc89302eda62d4dacd8d6b1:{profile:"ember-v2"},f9f2bf18bb8ad61ef767eb22482691f69ddb75c69368a298c32d6d8744ee0afd:{profile:"ember-v21"},d7e34f8fc77a694fe1ffdd238a6c083d50d628292d6353bbff8ee1fd29a8235c:{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c"},"6c006ce9a1ea182d9d509aca6385b327c8a3866c79027c4b48144f09849232a3":{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c"},"85039dd81206aefbbc7f7e5d99d246c07a5287b70509a569b57c359a54486e36":{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c",gaze:!0}};var Ke={threequarter:[35,12],front:[0,0],back:[180,0],left:[-90,0],right:[90,0],top:[0,89.9],under:[0,-60]},Nt=[["strike",/strike|attack|bite|angrep/i],["flight",/fl(y|ight)|glide|hover/i],["walk",/walk|gå\b/i],["idle",/idle|rest|stand|hvile/i]],qt=t=>Nt.find(c=>c[1].test(t))?.[0]??t.toLowerCase(),{PI:Ge,sin:q,cos:H,max:_,min:J,hypot:Et}=Math,Lt=Ge/180,Ht={projection:"perspective",background:"sky",light:"studio",wireframe:!1,textures:!0,box:!1,bones:!1,ground:!0,same:!0},At={sky:["#a8dcf7","#4f94cf"],dark:["#1b3450","#071a31"],light:["#ffffff","#dfe5ea"],grey:["#808080","#808080"]};function uo(){let t=document.createElement("div");t.className="view inspector";let c=document.createElement("button");c.type="button",c.title="Snu fritt";let s=document.createElement("div");s.className="viewtools",s.append(c);let d=document.createElement("canvas");d.tabIndex=0,d.setAttribute("role","img");let f=document.createElement("div");f.className="panes",f.setAttribute("aria-hidden","true");let r=document.createElement("p");r.className="viewnote",r.setAttribute("role","status"),t.append(d,f,r,s);let i=e=>{t.classList.toggle("big",e),document.body.classList.toggle("viewing",e),c.textContent=e?"\xD7":"\u2922",c.setAttribute("aria-label",e?"Lukk stor visning":"Stor visning, snu fritt"),T=!0};c.onclick=()=>{t.classList.contains("big")?history.state?.view?history.back():i(!1):(history.pushState({view:!0},""),i(!0))},addEventListener("popstate",()=>{t.classList.contains("big")&&i(!1)});let a=new vt({canvas:d,antialias:!0,alpha:!0});a.shadowMap.enabled=!0,a.shadowMap.type=ot,a.autoClear=!1;let b=new it(26,1,.1,100),h=new ft(-1,1,1,-1,.1,100),O=new Re(a).fromScene(new Ue,.04).texture,V=new Z({color:13226716,roughness:.75,metalness:0,side:nt}),y={...Ht},p=[],N=[],R=35,B=12,U=1,I=new ee,F=null,G=0,re=1,j=!0,T=!0,Ne=!0,qe=0,C=0,A=0,ie=!1,ae=!1,Pe=!1,ke=e=>ae?e:qt(e),Te=(e,o)=>o==null?null:e.names.includes(o)?o:e.names.find(n=>ke(n)===ke(o))??null;j=!matchMedia("(prefers-reduced-motion: reduce)").matches;let ce=()=>{},Me=[0,1].map(()=>{let e=new ct,o=new mt(16775412,12170460,1),n=new Ve(16773078,1),m=new Ve(16772299,1),l=new Ee(new lt(1,64).rotateX(-Ge/2),new dt({opacity:.28})),u=new ht(20,20,3493995,3493995);return u.material.transparent=!0,u.material.opacity=.32,n.castShadow=!0,n.shadow.mapSize.set(1024,1024),n.shadow.bias=-5e-4,l.receiveShadow=!0,e.add(o,n,n.target,m,l,u),{s:e,sky:o,sun:n,rim:m,floor:l,grid:u}});function Pt(e,o){let n=3.12,m,l,u=()=>{},M=[],x=w=>1,z=!1,E=()=>{};if(e.type==="file"){if(l=e.root,z=!0,E=()=>xe(l),o&&Object.hasOwn(De,o)){let S=De[o];"center"in S&&(n=S.center[1]-.105),m=zt(l,S),E=()=>{m?.dispose(),xe(l)}}let w=new ut(l),g=new Map;e.clips.forEach((S,W)=>{let D=S.name||"Animasjon "+(W+1);for(;g.has(D);)D+=" \u2019";g.set(D,S)}),M=[...g.keys()],x=S=>g.get(S)?.duration||1;let P=null,Y=null;u=(S,W)=>{let D=S!=null?g.get(S):void 0;if((D?S:null)!==Y&&(w.stopAllAction(),P=D?w.clipAction(D):null,P?.play(),Y=D?S:null),P){let Se=P.getClip().duration||1;P.time=W%Se,w.update(0),m?.pose(Y||"",P.time/Se)}else m?.pose("",0)}}else if(e.type==="dragon"){let w=yt(e.id,!!e.small,e.stage);l=w.root,M=e.stage===2?Object.keys(Ae):["idle"],x=g=>Ae[g]||3,u=(g,P)=>{let Y=g&&M.includes(g)?g:"idle",S=Ae[Y]||3;w.pose(Y,P%S,P%S/S)},u("idle",0),E=()=>xe(l)}else l=je[e.id].make(e.level??je[e.id].levels??1),E=()=>xe(l);let v=new at;v.add(l),v.updateMatrixWorld(!0);let k=new st,he=0;if(l.traverseVisible(w=>{let g=w;g.isMesh&&(k.expandByObject(g,!0),g.frustumCulled=!1,g.material.isMeshBasicMaterial||(g.castShadow=!0,g.receiveShadow=!0)),w.isBone&&he++}),k.isEmpty()||!Number.isFinite(k.min.x+k.max.x+k.min.y+k.max.y+k.min.z+k.max.z))throw E(),Error("Empty model");let ge=xt({root:v,clips:e.type==="file"?e.clips:[]},e.type==="file"?"Fil":"Spillet");e.type==="dragon"&&(ge.animations=M.map(w=>({name:w,seconds:x(w),channels:0})));let X=[],be=new gt(k,new Ce("#ffd966"));be.name="box",X.push(be);let L=new bt(_(...k.getSize(new K).toArray())*.35);if(L.name="box",X.push(L),v.add(...X),he){let w=new pt(l);w.name="bones",w.material.depthTest=!1,X.push(w)}return{portraitY:n,blink:m,root:l,home:v,box:k,size:k.getSize(new K),centre:k.getCenter(new K),names:M,length:x,play:u,own:z,helpers:X,bones:he,saved:new Map,facts:ge,free:E}}function He(e){let o=p[e];if(o){Xe(o,!0),Me[e].s.remove(o.home,...o.helpers);for(let n of o.helpers)n.dispose?.();o.free(),p[e]=null}}function Xe(e,o=!1){for(let[n,m]of e.saved)n.material=m;e.saved.clear(),e.root.traverse(n=>{let m=n;if(!m.isMesh)return;let l=[m.material].flat();if(!(e.blink&&(m.name==="ClassicEyes"||m.name==="ClassicTeeth")&&(m.visible=o||y.textures,!m.visible))){if(!o&&!y.textures){e.saved.set(m,m.material),m.material=V;return}for(let u of l)"wireframe"in u&&(u.wireframe=!o&&y.wireframe)}}),V.wireframe=!o&&y.wireframe&&!y.textures}function le(){let e=p.filter(Boolean).length===2,o=_(...p.map(n=>n?_(n.size.x,n.size.y,n.size.z):0));p.forEach((n,m)=>{let l=Me[m];if(!n)return;Xe(n);for(let E of n.helpers)E.visible=E.name==="box"?y.box:y.bones;let u=_(n.size.x,n.size.y,n.size.z),M=e&&y.same?o/u:1;n.home.scale.setScalar(M);let x=n.own,z={studio:[x?.35:1.7,x?1.5:2.4,x?.5:1.5,x?.75:0],game:[1.7,2.4,1.5,0],flat:[3,0,0,x?.4:0],side:[.15,4,.2,x?.12:0]}[y.light]||[1,1,1,.5];[l.sky.intensity,l.sun.intensity,l.rim.intensity]=z,l.s.environment=z[3]?O:null,l.s.environmentIntensity=z[3],l.floor.visible=l.grid.visible=y.ground});for(let n of f.children)n.className=y.background==="light"?"ink":"";T=!0}function _t(){let e=p.filter(Boolean),o=new K,n=[];for(let m of p){if(!m){n.push(new K);continue}let l=m.home.scale.x;o.max(m.size.clone().multiplyScalar(l)),n.push(m.centre.clone().multiplyScalar(l))}return{size:o,mid:n,live:e}}function Ye(){let{size:e,mid:o,live:n}=_t();if(!n.length||!C||!A)return;let m=p.length>1,l=m&&C<A*1.25,u=m?l?[C,A/2]:[C/2,A]:[C,A],M=u[0]/u[1],[x,z]=[R*Lt,B*Lt],E=Et(e.x,e.z),v=_(e.x,e.y,e.z)||1,k=Math.tan(b.fov*Ge/360),he=e.y*Math.abs(H(z))+E*Math.abs(q(z)),ge=_(he,E/M)*.56,X=ge/k+E*.5;a.setScissorTest(!1),a.clear();let be=ae&&F?G/de()%1:null;p.forEach((L,w)=>{if(!L)return;let g=Me[w],P=o[w].clone(),Y=new K(H(x),0,-q(x)),S=new K(-q(z)*q(x),H(z),-q(z)*H(x)),W=Te(L,F);ae&&F&&!W?L.play(Te(L,"idle"),0):L.play(W,W&&be!==null?be*L.length(W):G);let D=L.box.min.y*L.home.scale.x;g.floor.position.set(P.x,D,P.z),g.floor.scale.setScalar(v*2),g.grid.position.set(0,D+5e-4*v,0);let Se=10**Math.round(Math.log10(v/6));g.grid.scale.setScalar(Se);let _e=ge,Ze=X;if(Pe&&L.blink){L.home.updateMatrixWorld(!0);let Q=L.root.getObjectByProperty("isSkinnedMesh",!0),{bones:tt,boneInverses:Bt}=Q.skeleton,Fe=tt.findIndex(It=>It.name==="head");Fe>=0&&(P.set(2.2,L.portraitY,0).applyMatrix4(Q.bindMatrix).applyMatrix4(Bt[Fe]).applyMatrix4(tt[Fe].matrixWorld),_e=_(1.02,1.26/M)*L.home.scale.x,Ze=_e/k+.25)}let Je=P.add(Y.multiplyScalar(I.x*v)).add(S.multiplyScalar(I.y*v)),$=y.projection==="ortho"?h:b,Be=y.projection==="ortho"?X*2:Ze/U;if($.position.set(q(x)*H(z),q(z),H(x)*H(z)).multiplyScalar(Be).add(Je),$.up.set(0,1,0),$.lookAt(Je),$.near=_(v*.002,Be-E*2.5-v),$.far=Be+E*3+v*3,$===b)b.aspect=M;else{let Q=_e/U;h.top=Q,h.bottom=-Q,h.left=-Q*M,h.right=Q*M}$.updateProjectionMatrix();let Ie=o[w];g.sun.position.set(q(x-.6)*1.4,2,H(x-.6)*1.4).multiplyScalar(v).add(Ie),g.sun.target.position.copy(Ie),g.rim.position.set(-q(x),.5,-H(x)).multiplyScalar(v).add(Ie),Object.assign(g.sun.shadow.camera,{left:-v,right:v,top:v,bottom:-v,near:v*.1,far:v*6}),g.sun.shadow.normalBias=v*.004,g.sun.shadow.camera.updateProjectionMatrix();let Qe=m&&!l&&w?C/2:0,et=m&&l&&!w?A/2:0;a.setViewport(Qe,et,...u),a.setScissor(Qe,et,...u),a.setScissorTest(!0),a.render(g.s,$)}),f.classList.toggle("down",l),a.setScissorTest(!1)}function We(e){requestAnimationFrame(We);let o=J(.1,(e-qe)/1e3);if(qe=e,!t.isConnected||!Ne||document.hidden||ie)return;let n=d.clientWidth,m=d.clientHeight,l=j&&p.some(u=>u&&u.names.length&&(F||!u.own));if(n!==C||m!==A){if(C=n,A=m,!C||!A)return;a.setPixelRatio(J(devicePixelRatio,2,Math.sqrt(16e5/(C*A)))),a.setSize(C,A,!1),T=!0}for(let u of p)u?.blink&&(l||u.blink.active)&&(u.blink.update(o*re),T=!0);!l&&!T||(l&&(G+=o*re),T=!1,Ye(),F&&ce(G/de()%1,j))}let de=()=>{if(!F)return 1;let e=p.map(o=>{let n=o&&Te(o,F);return o&&n?o.length(n):0});return ae&&e[0]?e[0]:_(.001,...e)};requestAnimationFrame(We),new IntersectionObserver(e=>{Ne=e[e.length-1].isIntersecting,T=!0}).observe(t),d.addEventListener("webglcontextlost",e=>{e.preventDefault(),ie=!0,r.textContent=$e}),d.addEventListener("webglcontextrestored",()=>{ie=!1,r.textContent="",O=new Re(a).fromScene(new Ue,.04).texture,le()});let $e="3D-visningen stoppet fordi telefonen trengte minnet. Vent litt, eller last siden p\xE5 nytt.",te=new Map,me=0,oe=null,fe=(e,o)=>{R=(R+e)%360,B=_(-89.9,J(89.9,B+o)),T=!0},ue=e=>{U=_(.3,J(12,U*e)),T=!0},ne=(e,o)=>{let n=1.4/(U*_(200,J(C,A)));I.x=_(-2,J(2,I.x-e*n)),I.y=_(-2,J(2,I.y+o*n)),T=!0};d.addEventListener("pointerdown",e=>{te.set(e.pointerId,[e.clientX,e.clientY]),d.setPointerCapture?.(e.pointerId),me=0,oe=null}),d.addEventListener("pointermove",e=>{let o=te.get(e.pointerId);if(o)if(te.set(e.pointerId,[e.clientX,e.clientY]),te.size===1)e.shiftKey||e.buttons&6?ne(e.clientX-o[0],e.clientY-o[1]):fe(-(e.clientX-o[0])*.5,(e.clientY-o[1])*.35);else{let[n,m]=[...te.values()],l=Et(n[0]-m[0],n[1]-m[1]),u=[(n[0]+m[0])/2,(n[1]+m[1])/2];me&&ue(l/me),oe&&ne(u[0]-oe[0],u[1]-oe[1]),me=l,oe=u}});for(let e of["pointerup","pointercancel"])d.addEventListener(e,o=>{te.delete(o.pointerId),me=0,oe=null});d.addEventListener("contextmenu",e=>e.preventDefault()),d.addEventListener("wheel",e=>{(e.ctrlKey||e.metaKey||document.activeElement===d)&&(e.preventDefault(),ue(Math.exp(-e.deltaY*.002)))},{passive:!1}),d.addEventListener("keydown",e=>{let o=e.shiftKey,n={ArrowLeft:()=>o?ne(20,0):fe(-12,0),ArrowRight:()=>o?ne(-20,0):fe(12,0),ArrowUp:()=>o?ne(0,20):fe(0,8),ArrowDown:()=>o?ne(0,-20):fe(0,-8),"+":()=>ue(1.2),"-":()=>ue(1/1.2),0:()=>pe.view("threequarter")};n[e.key]&&(e.preventDefault(),n[e.key]())});let pe={el:t,show(e,o={}){ae=!!o.syncPhase,p.forEach((m,l)=>He(l)),p=[],N=[],F=null,G=0,r.textContent=ie?$e:"";let n=[];return e.slice(0,2).forEach((m,l)=>{let u=null;if(m)try{u=Pt(m.source,m.rigHash)}catch(M){console.warn(M),n.push(l)}p[l]=u,N[l]=m?.name||"",u&&Me[l].s.add(u.home,...u.helpers.filter(M=>M.name==="bones"))}),f.replaceChildren(...N.map(m=>{let l=document.createElement("span");return l.textContent=p.length>1?m:"",l})),d.setAttribute("aria-label",N.filter(Boolean).join(" og ")+". Dra for \xE5 snu, knip for \xE5 zoome."),p.some(Boolean)||(r.textContent="Modellen kan ikke vises."),C=0,pe.view("threequarter"),le(),n},canBlink:()=>p.some(e=>e?.blink),blink:()=>p.forEach(e=>e?.blink?.trigger()),settings(e){return y={...y,...e},t.style.background="radial-gradient(circle at 50% 35%,"+(At[y.background]||At.sky).join(",")+")",le(),y},get current(){return{...y}},canFocusFace:()=>p.some(e=>e?.blink)&&p.every(e=>!e||e.blink),view(e){(e==="face"||e==="threequarter")&&(Pe=e==="face"&&pe.canFocusFace()),[R,B]=Pe&&e==="face"?[34,3]:Ke[e]||Ke.threequarter,U=1,I.set(0,0),T=!0},zoom:ue,clips(){let[e,o]=p.map(n=>n?.names||[]);return[...e||[],...(o||[]).filter(n=>!(e||[]).some(m=>ke(m)===ke(n)))]},lacks:e=>N.filter((o,n)=>p[n]&&!Te(p[n],e)),hasBones:()=>p.some(e=>e&&e.bones>0),seconds:()=>de(),clip(e){F=e,G=0,T=!0},play(e){j=e,T=!0,ce(G/de()%1,j)},seek(e){G=J(.9999,e)*de(),j=!1,T=!0,ce(e,j)},speed(e){re=e},get playing(){return j},follow(e){ce=e},facts:(e=0)=>p[e]?.facts??null,size:(e=0)=>p[e]?.size.toArray()??null,snapshot(){let e=p[0];if(!e||ie)return null;let o=document.createElement("canvas");o.width=o.height=240;let n={...y},m=p;p=[e],y={...y,wireframe:!1,textures:!0,box:!1,bones:!1,ground:!1,projection:"perspective"},le();let[l,u,M,x]=[R,B,U,I.clone()];[R,B]=Ke.threequarter,U=1.05,I.set(0,0);let[z,E]=[C,A];C=A=480,a.setPixelRatio(1),a.setSize(480,480,!1),Ye();let v=o.getContext("2d"),k=v.createRadialGradient(120,90,10,120,110,170);return k.addColorStop(0,"#a8dcf7"),k.addColorStop(1,"#4f94cf"),v.fillStyle=k,v.fillRect(0,0,240,240),v.drawImage(d,0,0,240,240),R=l,B=u,U=M,I.copy(x),p=m,y=n,C=z,A=E,C=0,le(),o.toDataURL("image/webp",.8)},close(){i(!1),p.forEach((e,o)=>He(o)),p=[],ce=()=>{},T=!0},stats:()=>({...a.info.memory,panes:p.filter(Boolean).length})};return i(!1),pe.settings({}),pe}export{uo as createInspector,Ht as defaults,Ke as views};
