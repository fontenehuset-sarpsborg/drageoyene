import{a as Ke,b as qe}from"./chunk-TU33EROH.mjs";import{a as Pe}from"./chunk-X7TJ5VLC.mjs";import{d as Mt}from"./chunk-TRPLFVCN.mjs";import{a as St,e as ye}from"./chunk-QBK5CHE4.mjs";import"./chunk-RJJS2KWU.mjs";import{$ as ut,A as oe,C as q,Ha as gt,Ia as Z,J as lt,O as ze,U as ve,V as Ee,W as Ae,Wa as ht,Y as dt,Z as ft,Za as bt,_ as mt,_a as Oe,b as at,db as vt,e as ct,ea as Le,eb as yt,fb as xt,gb as wt,hb as kt,ib as De,jb as Tt,ra as pt,z as Ce}from"./chunk-WJOM252B.mjs";var Be=t=>t==="hover"||t==="flight"||t==="glide",_e=t=>t==="takeoff"||t==="landing"||Be(t);function Ne(t){let i=new Set(t);if(!["idle","takeoff","hover","landing"].every(d=>i.has(d)))return;let o="idle",a=d=>{o=d==="takeoff"?"hover":d==="landing"?"idle":d};return{get target(){return o},reset:a,request(d,s){if(i.has(s)&&(a(s),!_e(d)))return Be(o)?"takeoff":o},after(d){if(d==="landing")return Be(o)?"takeoff":o;if(!(!_e(d)||d===o))return Be(o)?o:"landing"}}}var ie=t=>({value:t});function Ge(t){return Ce.smoothstep(t,0,.085)*(1-Ce.smoothstep(t,.135,.26))}function Ct(t=!1,i=!1){let o=ie(0),a=t?ie(new q):void 0,d=t?Number.NEGATIVE_INFINITY:-2.6,s=d,f=0;return{amount:o,look:a,pose(c,g){a&&(f=Ge(jt(c,g,a.value)),i&&(a.value.z=0),o.value=Math.max(Ge(s),f))},get active(){return s>=0},trigger(){s=0},update(c){s+=c,s>.26&&(s=t?d:s-4.37),o.value=Math.max(Ge(s),f)}}}function zt(t,i,o,a){let d=t.onBeforeCompile,s=t.customProgramCacheKey;return a&&(t.customProgramCacheKey=()=>"painted-iris-v1"),t.onBeforeCompile=f=>{f.uniforms.blinkAmount=o,a&&(f.uniforms.eyeLook=a),f.uniforms.lidColor=ie(new ze(i.color));let c=Math.cos(i.slope),g=Math.sin(i.slope);f.uniforms.eyeAxis=ie(new oe(c,g)),f.uniforms.eyeOrigin=ie(new q(i.center[0],i.center[1],i.side)),f.uniforms.eyeRadii=ie(new oe(i.radii[0],i.radii[1])),f.vertexShader=`
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     `+f.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec2 offset = position.xy - eyeOrigin.xy;
       vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
     `),f.fragmentShader=`
       ${a?"uniform vec3 eyeLook;":""}
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     `+f.fragmentShader.replace("#include <map_fragment>",`
       ${a?Ot:"#include <map_fragment>"}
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
     `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=d,t.customProgramCacheKey=s,t.needsUpdate=!0}}var Ut=new Map([["idle",{seconds:6,blinks:[1.85,4.94],cues:[[.78,.89,-.52,.18,0],[1.39,1.46,-.39,-.15,0],[1.89,1.98,0,0,0],[3.58,3.69,.68,.33,.23],[4.18,4.27,.41,.16,.12],[4.96,5.09,0,0,0]]}],["curious",{seconds:3,blinks:[2.35],cues:[[.1,.2,1,.54,.6],[.53,.87,.48,.27,.42],[1.18,1.25,.6,.07,.38],[1.74,1.84,.72,.63,.54],[2.36,2.51,0,0,0]]}],["startle",{seconds:1.5,blinks:[.025],cues:[[.07,.22,.21,.84,1],[.65,.76,0,.23,.55],[.99,1.34,0,0,0]]}],["takeoff",{seconds:1.6,blinks:[.18],cues:[[.02,.13,0,.49,0],[.48,.58,.1,.67,0],[1.06,1.38,0,0,0]]}],["hover",{seconds:1.6,blinks:[],cues:[[.08,.21,.26,.13,0],[.74,.89,-.2,-.16,0],[1.26,1.49,0,0,0]]}],["flight",{seconds:2.4,blinks:[],cues:[[.04,.24,0,.24,0],[1.22,1.38,0,.1,0],[2,2.28,0,0,0]]}],["glide",{seconds:2.4,blinks:[],cues:[[.2,.38,.27,-.32,0],[1.48,1.68,.15,-.09,0],[1.98,2.25,0,0,0]]}],["landing",{seconds:1.6,blinks:[.899],cues:[[.055,.2,0,-.56,0],[.82,.92,0,-.27,0],[1.04,1.34,0,0,0]]}],["walk",{seconds:1,blinks:[],cues:[[.1,.4,0,-.27,0],[.64,.92,0,0,0]]}],["flap",{seconds:1,blinks:[],cues:[[.1,.32,0,.33,.15],[.61,.91,0,0,0]]}],["bite",{seconds:1,blinks:[],cues:[[.03,.14,0,-.55,0],[.56,.82,0,0,0]]}]]);function jt(t,i,o){o.set(0,0,0);let a=Ut.get(t);if(!a)return-1;let d=i*a.seconds;for(let[f,c,g,h,D]of a.cues){if(d<=f)break;let V=Ce.smoothstep(d,f,c);o.x+=(g-o.x)*V,o.y+=(h-o.y)*V,o.z+=(D-o.z)*V}let s=-1;for(let f of a.blinks)d>=f&&(s=d-f);return s}var Ot=`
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
`;function Dt(t){let i=t.getAttribute("position"),o=t.index;if(!o)throw new Error("An indexed skin is needed for the eye sockets");let a=[],d=new Map,s=c=>i.getX(c)>2.12&&i.getX(c)<2.88&&i.getY(c)>2.98&&i.getY(c)<3.49&&Math.abs(i.getZ(c))>.06;for(let c=0;c<o.count;c+=3)if(!(!s(o.getX(c))&&!s(o.getX(c+1))&&!s(o.getX(c+2))))for(let g=0;g<3;g++){let h=o.getX(c+g),D=d.get(h)??d.size;d.set(h,D),a.push(D)}let f=new Ee;for(let c of["position","normal","skinWeight","skinIndex"]){let g=t.getAttribute(c),h=[];for(let D of d.keys())for(let V=0;V<g.itemSize;V++)h.push(g.getComponent(D,V));f.setAttribute(c,new ve(h,g.itemSize))}return f.setIndex(a)}var Kt=`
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
`,qt=`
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
`;function Et(t,i){let o=new oe,a=new dt({uniforms:{blink:i,gaze:{value:o}},transparent:!0,depthWrite:!0,vertexShader:Kt,fragmentShader:qt}),d=Dt(t.geometry),s=new Le(d,a);s.name="ClassicEyes",s.bind(t.skeleton,t.bindMatrix),s.frustumCulled=!1,t.add(s);let f=0;return{update(c){f+=c,o.set(.079*Math.sin(f*1.37),.045*Math.sin(f*1.91))},dispose(){t.remove(s),d.dispose(),a.dispose()}}}function Nt(t){let i=t.onBeforeCompile,o=t.customProgramCacheKey,a=o.call(t);return t.customProgramCacheKey=()=>`${a}:classic-smile-2`,t.onBeforeCompile=function(d,s){i.call(this,d,s),d.vertexShader=`varying vec3 vSmile;
`+d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSmile = position;`),d.fragmentShader=`varying vec3 vSmile;
`+d.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=i,t.customProgramCacheKey=o,t.needsUpdate=!0}}function Gt(){let t=[],i=[],o=[],d=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let f of[1,-1]){let c=t.length/3;for(let[h,[D,V,y,p,N]]of d.entries()){let U=.787+.001*h*h;for(let I=0;I<14;I++){let j=2*Math.PI*I/14,F=D+p*Math.cos(j),L=y*Math.sin(j),R=F*Math.cos(U)-L*Math.sin(U),ae=F*Math.sin(U)+L*Math.cos(U);if(t.push(2.41+R,V+.5*L,f*ae),i.push(N,N*.85,N*.58),h>0){let O=c+h*14+I,T=c+h*14+(I+1)%14;o.push(O-14,T-14,O,T-14,T,O)}}}let g=c+14*(d.length-1);for(let h=1;h<13;h++)o.push(c,c+h+1,c+h,g,g+h,g+h+1)}let s=new Ee;s.setAttribute("position",new ve(t,3)),s.setAttribute("color",new ve(i,3));for(let f=o.length/2;f<o.length;f+=3){let c=o[f],g=o[f+1];c!==void 0&&g!==void 0&&(o[f]=g,o[f+1]=c)}return s.setIndex(o),s.computeVertexNormals(),s}function At(t){let i=t.skeleton,o=i.bones.findIndex(h=>h.name==="head"),a=i.bones[o],d=i.boneInverses[o];if(!a||!d||!(t.material instanceof Z))throw new Error("Classic smile needs a rigged head and its own surface");let s=Nt(t.material),f=Gt();f.applyMatrix4(d.clone().multiply(t.bindMatrix));let c=new Z({vertexColors:!0,roughness:.56}),g=new Ae(f,c);return g.name="ClassicTeeth",a.add(g),{dispose(){g.removeFromParent(),f.dispose(),c.dispose(),s()}}}function Ht(t){let i=t.onBeforeCompile,o=t.customProgramCacheKey,a=o.call(t),d=t.roughness;return t.roughness=.78,t.customProgramCacheKey=()=>`${a}:warm-paint-2`,t.onBeforeCompile=function(s,f){i.call(this,s,f),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=i,t.customProgramCacheKey=o,t.roughness=d,t.needsUpdate=!0}}function Xt(t){let i=t.onBeforeCompile,o=t.customProgramCacheKey,a=o.call(t),d=t.roughness;return t.roughness=.94,t.customProgramCacheKey=()=>`${a}:warm-paint-21`,t.onBeforeCompile=function(s,f){i.call(this,s,f),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`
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
    `)},t.needsUpdate=!0,()=>{t.onBeforeCompile=i,t.customProgramCacheKey=o,t.roughness=d,t.needsUpdate=!0}}function Lt(t,i){let o=Ct("gaze"in i&&i.gaze,"browMotion"in i&&i.browMotion),a=[];if(t.traverse(s=>{s instanceof Le&&a.push(s)}),"profile"in i){let s=a[0];if(i.profile!=="ember-v2"&&i.profile!=="ember-v21"||a.length!==1||!s||!(s.material instanceof Z)||!s.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let f=Et(s,o.amount),c=At(s),g=i.profile==="ember-v21"?Xt(s.material):Ht(s.material);return{...o,get active(){return o.active},update(h){o.update(h),f.update(h)},dispose(){g(),c.dispose(),f.dispose()}}}let d=new Set;for(let s of a)for(let f of[s.material].flat())f instanceof Z&&d.add(zt(f,i,o.amount,o.look));return{get active(){return o.active},trigger:o.trigger,pose:o.pose,update:o.update,dispose(){for(let s of d)s();d.clear()}}}var He={fb68295c030053351ac9afbf48f1a8705272eae083a6aef8c09c1829b5436ee9:{center:[2.526,3.225],radii:[.269,.151],slope:-.5236,side:.105,color:"#cf3823"},acd4bf4f0f5e0af4f2714470cdb4523b8c0b59e84bc89302eda62d4dacd8d6b1:{profile:"ember-v2"},f9f2bf18bb8ad61ef767eb22482691f69ddb75c69368a298c32d6d8744ee0afd:{profile:"ember-v21"},d7e34f8fc77a694fe1ffdd238a6c083d50d628292d6353bbff8ee1fd29a8235c:{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c"},"6c006ce9a1ea182d9d509aca6385b327c8a3866c79027c4b48144f09849232a3":{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c"},"85039dd81206aefbbc7f7e5d99d246c07a5287b70509a569b57c359a54486e36":{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c",gaze:!0},"1802ffa3c68e630788a66c4b3893a62a0c7591f69a36700e458997827eedf201":{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c",gaze:!0,browMotion:!0},d0807eed550cffe193ff8f6300f6dd91f99b4ba42a6e0de434c359fc00290c26:{center:[2.516,3.488],radii:[.286,.188],slope:-.57,side:.13,color:"#ce422c",gaze:!0,browMotion:!0}};var Xe={threequarter:[35,12],front:[0,0],back:[180,0],left:[-90,0],right:[90,0],top:[0,89.9],under:[0,-60]},Wt=[["strike",/strike|attack|bite|angrep/i],["flight",/fl(y|ight)|glide|hover/i],["walk",/walk|gå\b/i],["idle",/idle|rest|stand|hvile/i]],$t=t=>Wt.find(i=>i[1].test(t))?.[0]??t.toLowerCase(),{PI:Ye,sin:G,cos:H,max:_,min:J,hypot:Pt}=Math,Bt=Ye/180,Zt={projection:"perspective",background:"sky",light:"studio",wireframe:!1,textures:!0,box:!1,bones:!1,ground:!0,same:!0},_t={sky:["#a8dcf7","#4f94cf"],dark:["#1b3450","#071a31"],light:["#ffffff","#dfe5ea"],grey:["#808080","#808080"]};function vo(){let t=document.createElement("div");t.className="view inspector";let i=document.createElement("button");i.type="button",i.title="Snu fritt";let o=document.createElement("div");o.className="viewtools",o.append(i);let a=document.createElement("canvas");a.tabIndex=0,a.setAttribute("role","img");let d=document.createElement("div");d.className="panes",d.setAttribute("aria-hidden","true");let s=document.createElement("p");s.className="viewnote",s.setAttribute("role","status"),t.append(a,d,s,o);let f=e=>{t.classList.toggle("big",e),document.body.classList.toggle("viewing",e),i.textContent=e?"\xD7":"\u2922",i.setAttribute("aria-label",e?"Lukk stor visning":"Stor visning, snu fritt"),T=!0};i.onclick=()=>{t.classList.contains("big")?history.state?.view?history.back():f(!1):(history.pushState({view:!0},""),f(!0))},addEventListener("popstate",()=>{t.classList.contains("big")&&f(!1)});let c=new Tt({canvas:a,antialias:!0,alpha:!0});c.shadowMap.enabled=!0,c.shadowMap.type=at,c.autoClear=!1;let g=new ft(26,1,.1,100),h=new bt(-1,1,1,-1,.1,100),D=new De(c).fromScene(new Ke,.04).texture,V=new Z({color:13226716,roughness:.75,metalness:0,side:ct}),y={...Zt},p=[],N=[],U=35,I=12,j=1,F=new oe,L=null,R=0,ae=1,O=!0,T=!0,We=!0,$e=0,C=0,P=0,ce=!1,Q=!1,xe=!1,Fe=!1,we,ke=e=>Q?e:$t(e),Te=(e,n)=>n==null?null:e.names.includes(n)?n:e.names.find(r=>ke(r)===ke(n))??null;O=!matchMedia("(prefers-reduced-motion: reduce)").matches;let le=()=>{},Me=[0,1].map(()=>{let e=new ut,n=new ht(16775412,12170460,1),r=new Oe(16773078,1),l=new Oe(16772299,1),m=new Ae(new pt(1,64).rotateX(-Ye/2),new gt({opacity:.28})),u=new xt(20,20,3493995,3493995);return u.material.transparent=!0,u.material.opacity=.32,r.castShadow=!0,r.shadow.mapSize.set(1024,1024),r.shadow.bias=-5e-4,m.receiveShadow=!0,e.add(n,r,r.target,l,m,u),{s:e,sky:n,sun:r,rim:l,floor:m,grid:u}});function It(e,n){let r=3.12,l,m,u=()=>{},M=[],x=w=>1,z=!1,E=()=>{};if(e.type==="file"){if(m=e.root,z=!0,E=()=>ye(m),n&&Object.hasOwn(He,n)){let S=He[n];"center"in S&&(r=S.center[1]-.105),l=Lt(m,S),E=()=>{l?.dispose(),ye(m)}}let w=new vt(m),b=new Map;e.clips.forEach((S,W)=>{let K=S.name||"Animasjon "+(W+1);for(;b.has(K);)K+=" \u2019";b.set(K,S)}),M=[...b.keys()],x=S=>b.get(S)?.duration||1;let B=null,Y=null;u=(S,W)=>{let K=S!=null?b.get(S):void 0;if((K?S:null)!==Y&&(w.stopAllAction(),B=K?w.clipAction(K):null,B?.play(),Y=K?S:null),B){let Se=B.getClip().duration||1;B.time=W%Se,w.update(0),l?.pose(Y||"",B.time/Se)}else l?.pose("",0)}}else if(e.type==="dragon"){let w=Mt(e.id,!!e.small,e.stage);m=w.root,M=e.stage===2?Object.keys(Pe):["idle"],x=b=>Pe[b]||3,u=(b,B)=>{let Y=b&&M.includes(b)?b:"idle",S=Pe[Y]||3;w.pose(Y,B%S,B%S/S)},u("idle",0),E=()=>ye(m)}else m=qe[e.id].make(e.level??qe[e.id].levels??1),E=()=>ye(m);let v=new mt;v.add(m),v.updateMatrixWorld(!0);let k=new lt,ge=0;if(m.traverseVisible(w=>{let b=w;b.isMesh&&(k.expandByObject(b,!0),b.frustumCulled=!1,b.material.isMeshBasicMaterial||(b.castShadow=!0,b.receiveShadow=!0)),w.isBone&&ge++}),k.isEmpty()||!Number.isFinite(k.min.x+k.max.x+k.min.y+k.max.y+k.min.z+k.max.z))throw E(),Error("Empty model");let he=St({root:v,clips:e.type==="file"?e.clips:[]},e.type==="file"?"Fil":"Spillet");e.type==="dragon"&&(he.animations=M.map(w=>({name:w,seconds:x(w),channels:0})));let X=[],be=new wt(k,new ze("#ffd966"));be.name="box",X.push(be);let A=new kt(_(...k.getSize(new q).toArray())*.35);if(A.name="box",X.push(A),v.add(...X),ge){let w=new yt(m);w.name="bones",w.material.depthTest=!1,X.push(w)}return{portraitY:r,blink:l,root:m,home:v,box:k,size:k.getSize(new q),centre:k.getCenter(new q),names:M,length:x,play:u,own:z,helpers:X,bones:ge,saved:new Map,facts:he,free:E}}function Ze(e){let n=p[e];if(n){Je(n,!0),Me[e].s.remove(n.home,...n.helpers);for(let r of n.helpers)r.dispose?.();n.free(),p[e]=null}}function Je(e,n=!1){for(let[r,l]of e.saved)r.material=l;e.saved.clear(),e.root.traverse(r=>{let l=r;if(!l.isMesh)return;let m=[l.material].flat();if(!(e.blink&&(l.name==="ClassicEyes"||l.name==="ClassicTeeth")&&(l.visible=n||y.textures,!l.visible))){if(!n&&!y.textures){e.saved.set(l,l.material),l.material=V;return}for(let u of m)"wireframe"in u&&(u.wireframe=!n&&y.wireframe)}}),V.wireframe=!n&&y.wireframe&&!y.textures}function de(){let e=p.filter(Boolean).length===2,n=_(...p.map(r=>r?_(r.size.x,r.size.y,r.size.z):0));p.forEach((r,l)=>{let m=Me[l];if(!r)return;Je(r);for(let E of r.helpers)E.visible=E.name==="box"?y.box:y.bones;let u=_(r.size.x,r.size.y,r.size.z),M=e&&y.same?n/u:1;r.home.scale.setScalar(M);let x=r.own,z={studio:[x?.35:1.7,x?1.5:2.4,x?.5:1.5,x?.75:0],game:[1.7,2.4,1.5,0],flat:[3,0,0,x?.4:0],side:[.15,4,.2,x?.12:0]}[y.light]||[1,1,1,.5];[m.sky.intensity,m.sun.intensity,m.rim.intensity]=z,m.s.environment=z[3]?D:null,m.s.environmentIntensity=z[3],m.floor.visible=m.grid.visible=y.ground});for(let r of d.children)r.className=y.background==="light"?"ink":"";T=!0}function Ft(){let e=p.filter(Boolean),n=new q,r=[];for(let l of p){if(!l){r.push(new q);continue}let m=l.home.scale.x;n.max(l.size.clone().multiplyScalar(m)),r.push(l.centre.clone().multiplyScalar(m))}if(Fe){let l=n.y*.42;n.y+=l;for(let m of r)m.y+=l*.5}return{size:n,mid:r,live:e}}function Qe(){let{size:e,mid:n,live:r}=Ft();if(!r.length||!C||!P)return;let l=p.length>1,m=l&&C<P*1.25,u=l?m?[C,P/2]:[C/2,P]:[C,P],M=u[0]/u[1],[x,z]=[U*Bt,I*Bt],E=Pt(e.x,e.z),v=_(e.x,e.y,e.z)||1,k=Math.tan(g.fov*Ye/360),ge=e.y*Math.abs(H(z))+E*Math.abs(G(z)),he=_(ge,E/M)*.56,X=he/k+E*.5;c.setScissorTest(!1),c.clear();let be=Q&&L?R/ee()%1:null;p.forEach((A,w)=>{if(!A)return;let b=Me[w],B=n[w].clone(),Y=new q(H(x),0,-G(x)),S=new q(-G(z)*G(x),H(z),-G(z)*H(x)),W=Te(A,L);Q&&L&&!W?A.play(Te(A,"idle"),0):A.play(W,W&&be!==null?be*A.length(W):R);let K=A.box.min.y*A.home.scale.x;b.floor.position.set(B.x,K,B.z),b.floor.scale.setScalar(v*2),b.grid.position.set(0,K+5e-4*v,0);let Se=10**Math.round(Math.log10(v/6));b.grid.scale.setScalar(Se);let Re=he,ot=X;if(xe&&A.blink){A.home.updateMatrixWorld(!0);let te=A.root.getObjectByProperty("isSkinnedMesh",!0),{bones:it,boneInverses:Rt}=te.skeleton,je=it.findIndex(Vt=>Vt.name==="head");je>=0&&(B.set(2.2,A.portraitY,0).applyMatrix4(te.bindMatrix).applyMatrix4(Rt[je]).applyMatrix4(it[je].matrixWorld),Re=_(1.02,1.26/M)*A.home.scale.x,ot=Re/k+.25)}let nt=B.add(Y.multiplyScalar(F.x*v)).add(S.multiplyScalar(F.y*v)),$=y.projection==="ortho"?h:g,Ve=y.projection==="ortho"?X*2:ot/j;if($.position.set(G(x)*H(z),G(z),H(x)*H(z)).multiplyScalar(Ve).add(nt),$.up.set(0,1,0),$.lookAt(nt),$.near=_(v*.002,Ve-E*2.5-v),$.far=Ve+E*3+v*3,$===g)g.aspect=M;else{let te=Re/j;h.top=te,h.bottom=-te,h.left=-te*M,h.right=te*M}$.updateProjectionMatrix();let Ue=n[w];b.sun.position.set(G(x-.6)*1.4,2,H(x-.6)*1.4).multiplyScalar(v).add(Ue),b.sun.target.position.copy(Ue),b.rim.position.set(-G(x),.5,-H(x)).multiplyScalar(v).add(Ue),Object.assign(b.sun.shadow.camera,{left:-v,right:v,top:v,bottom:-v,near:v*.1,far:v*6}),b.sun.shadow.normalBias=v*.004,b.sun.shadow.camera.updateProjectionMatrix();let rt=l&&!m&&w?C/2:0,st=l&&m&&!w?P/2:0;c.setViewport(rt,st,...u),c.setScissor(rt,st,...u),c.setScissorTest(!0),c.render(b.s,$)}),d.classList.toggle("down",m),c.setScissorTest(!1)}function et(e){requestAnimationFrame(et);let n=J(.1,(e-$e)/1e3);if($e=e,!t.isConnected||!We||document.hidden||ce)return;let r=a.clientWidth,l=a.clientHeight,m=O&&p.some(u=>u&&u.names.length&&(L||!u.own));if(r!==C||l!==P){if(C=r,P=l,!C||!P)return;c.setPixelRatio(J(devicePixelRatio,2,Math.sqrt(16e5/(C*P)))),c.setSize(C,P,!1),T=!0}for(let u of p)u?.blink&&(m||u.blink.active)&&(u.blink.update(n*ae),T=!0);if(!(!m&&!T)){if(m&&(R+=n*ae,L&&we&&R>=ee())){let u=R%ee();we(L),R=u}T=!1,Qe(),L&&le(R/ee()%1,O)}}let ee=()=>{if(!L)return 1;let e=p.map(n=>{let r=n&&Te(n,L);return n&&r?n.length(r):0});return Q&&e[0]?e[0]:_(.001,...e)};requestAnimationFrame(et),new IntersectionObserver(e=>{We=e[e.length-1].isIntersecting,T=!0}).observe(t),a.addEventListener("webglcontextlost",e=>{e.preventDefault(),ce=!0,s.textContent=tt}),a.addEventListener("webglcontextrestored",()=>{ce=!1,s.textContent="",D=new De(c).fromScene(new Ke,.04).texture,de()});let tt="3D-visningen stoppet fordi telefonen trengte minnet. Vent litt, eller last siden p\xE5 nytt.",ne=new Map,fe=0,re=null,me=(e,n)=>{U=(U+e)%360,I=_(-89.9,J(89.9,I+n)),T=!0},ue=e=>{j=_(.3,J(12,j*e)),T=!0},se=(e,n)=>{let r=1.4/(j*_(200,J(C,P)));F.x=_(-2,J(2,F.x-e*r)),F.y=_(-2,J(2,F.y+n*r)),T=!0};a.addEventListener("pointerdown",e=>{ne.set(e.pointerId,[e.clientX,e.clientY]),a.setPointerCapture?.(e.pointerId),fe=0,re=null}),a.addEventListener("pointermove",e=>{let n=ne.get(e.pointerId);if(n)if(ne.set(e.pointerId,[e.clientX,e.clientY]),ne.size===1)e.shiftKey||e.buttons&6?se(e.clientX-n[0],e.clientY-n[1]):me(-(e.clientX-n[0])*.5,(e.clientY-n[1])*.35);else{let[r,l]=[...ne.values()],m=Pt(r[0]-l[0],r[1]-l[1]),u=[(r[0]+l[0])/2,(r[1]+l[1])/2];fe&&ue(m/fe),re&&se(u[0]-re[0],u[1]-re[1]),fe=m,re=u}});for(let e of["pointerup","pointercancel"])a.addEventListener(e,n=>{ne.delete(n.pointerId),fe=0,re=null});a.addEventListener("contextmenu",e=>e.preventDefault()),a.addEventListener("wheel",e=>{(e.ctrlKey||e.metaKey||document.activeElement===a)&&(e.preventDefault(),ue(Math.exp(-e.deltaY*.002)))},{passive:!1}),a.addEventListener("keydown",e=>{let n=e.shiftKey,r={ArrowLeft:()=>n?se(20,0):me(-12,0),ArrowRight:()=>n?se(-20,0):me(12,0),ArrowUp:()=>n?se(0,20):me(0,8),ArrowDown:()=>n?se(0,-20):me(0,-8),"+":()=>ue(1.2),"-":()=>ue(1/1.2),0:()=>pe.view("threequarter")};r[e.key]&&(e.preventDefault(),r[e.key]())});let pe={el:t,show(e,n={}){Q=!!n.syncPhase,we=void 0,p.forEach((l,m)=>Ze(m)),p=[],N=[],L=null,R=0,s.textContent=ce?tt:"";let r=[];return e.slice(0,2).forEach((l,m)=>{let u=null;if(l)try{u=It(l.source,l.rigHash)}catch(M){console.warn(M),r.push(m)}p[m]=u,N[m]=l?.name||"",u&&Me[m].s.add(u.home,...u.helpers.filter(M=>M.name==="bones"))}),d.replaceChildren(...N.map(l=>{let m=document.createElement("span");return m.textContent=p.length>1?l:"",m})),a.setAttribute("aria-label",N.filter(Boolean).join(" og ")+". Dra for \xE5 snu, knip for \xE5 zoome."),p.some(Boolean)||(s.textContent="Modellen kan ikke vises."),Fe=Q&&p.some(l=>l&&Ne(l.names)),C=0,pe.view("threequarter"),de(),r},get portrait(){return xe},airborne:_e,flight:()=>Q?Ne(p[0]?.names||[]):void 0,onBoundary(e){we=e},canBlink:()=>p.some(e=>e?.blink),blink:()=>p.forEach(e=>e?.blink?.trigger()),settings(e){return y={...y,...e},t.style.background="radial-gradient(circle at 50% 35%,"+(_t[y.background]||_t.sky).join(",")+")",de(),y},get current(){return{...y}},canFocusFace:()=>p.some(e=>e?.blink)&&p.every(e=>!e||e.blink),view(e){(e==="face"||e==="threequarter")&&(xe=e==="face"&&pe.canFocusFace()),[U,I]=xe&&e==="face"?[34,3]:Fe&&e==="threequarter"?[42,19]:Xe[e]||Xe.threequarter,j=1,F.set(0,0),T=!0},zoom:ue,clips(){let[e,n]=p.map(r=>r?.names||[]);return[...e||[],...(n||[]).filter(r=>!(e||[]).some(l=>ke(l)===ke(r)))]},lacks:e=>N.filter((n,r)=>p[r]&&!Te(p[r],e)),hasBones:()=>p.some(e=>e&&e.bones>0),seconds:()=>ee(),clip(e){L=e,R=0,T=!0},play(e){O=e,T=!0,le(R/ee()%1,O)},seek(e){R=J(.9999,e)*ee(),O=!1,T=!0,le(e,O)},speed(e){ae=e},get playing(){return O},follow(e){le=e},facts:(e=0)=>p[e]?.facts??null,size:(e=0)=>p[e]?.size.toArray()??null,snapshot(){let e=p[0];if(!e||ce)return null;let n=document.createElement("canvas");n.width=n.height=240;let r={...y},l=p;p=[e],y={...y,wireframe:!1,textures:!0,box:!1,bones:!1,ground:!1,projection:"perspective"},de();let[m,u,M,x]=[U,I,j,F.clone()];[U,I]=Xe.threequarter,j=1.05,F.set(0,0);let[z,E]=[C,P];C=P=480,c.setPixelRatio(1),c.setSize(480,480,!1),Qe();let v=n.getContext("2d"),k=v.createRadialGradient(120,90,10,120,110,170);return k.addColorStop(0,"#a8dcf7"),k.addColorStop(1,"#4f94cf"),v.fillStyle=k,v.fillRect(0,0,240,240),v.drawImage(a,0,0,240,240),U=m,I=u,j=M,F.copy(x),p=l,y=r,C=z,P=E,C=0,de(),n.toDataURL("image/webp",.8)},close(){f(!1),p.forEach((e,n)=>Ze(n)),p=[],le=()=>{},T=!0},stats:()=>({...c.info.memory,panes:p.filter(Boolean).length})};return f(!1),pe.settings({}),pe}export{vo as createInspector,Zt as defaults,Xe as views};
