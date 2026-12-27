import{$ as V,C as y,D as v,F as T,L as U,Na as u,R as B,X as g,Y as x,Z as F,ha as b}from"./chunk-ZGIKRWXO.mjs";var k=e=>e==="hover"||e==="flight"||e==="glide",P=e=>e==="takeoff"||e==="landing"||k(e);function re(e){let s=new Set(e);if(!["idle","takeoff","hover","landing"].every(n=>s.has(n)))return;let t="idle",a=n=>{t=n==="takeoff"?"hover":n==="landing"?"idle":n};return{get target(){return t},reset:a,request(n,o){if(s.has(o)&&(a(o),!P(n)))return k(t)?"takeoff":t},after(n){if(n==="landing")return k(t)?"takeoff":t;if(!(!P(n)||n===t))return k(t)?t:"landing"}}}var m=e=>({value:e});function z(e){return y.smoothstep(e,0,.085)*(1-y.smoothstep(e,.135,.26))}function K(e=!1,s=!1){let t=m(0),a=e?m(new T):void 0,n=e?Number.NEGATIVE_INFINITY:-2.6,o=n,i=0;return{amount:t,look:a,pose(r,l){a&&(i=z(G(r,l,a.value)),s&&(a.value.z=0),t.value=Math.max(z(o),i))},get active(){return o>=0},trigger(){o=0},update(r){o+=r,o>.26&&(o=e?n:o-4.37),t.value=Math.max(z(o),i)}}}function I(e,s,t,a){let n=e.onBeforeCompile,o=e.customProgramCacheKey,i=s.socket;return i?e.customProgramCacheKey=()=>a?"socket-iris-v1":"socket-lids-v1":a&&(e.customProgramCacheKey=()=>"painted-iris-v1"),e.onBeforeCompile=r=>{r.uniforms.blinkAmount=t,a&&(r.uniforms.eyeLook=a),r.uniforms.lidColor=m(new B(s.color));let l=Math.cos(s.slope),c=Math.sin(s.slope);r.uniforms.eyeAxis=m(new v(l,c)),r.uniforms.eyeOrigin=m(new T(s.center[0],s.center[1],s.side)),r.uniforms.eyeRadii=m(new v(s.radii[0],s.radii[1])),i&&(r.uniforms.socket=m(new U().fromArray(i))),r.vertexShader=`
       ${i?E:""}
       ${i&&a?"uniform vec3 eyeLook;":""}
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     `+r.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       ${i?Y:H}
       ${i&&a?Z:""}
     `),r.fragmentShader=`
       ${i?E:""}
       ${a&&!i?"uniform vec3 eyeLook;":""}
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     `+r.fragmentShader.replace("#include <map_fragment>",`
       ${a&&!i?X:"#include <map_fragment>"}
       ${i?J:W}
     `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=n,e.customProgramCacheKey=o,e.needsUpdate=!0}}var q=new Map([["idle",{seconds:6,blinks:[1.85,4.94],cues:[[.78,.89,-.52,.18,0],[1.39,1.46,-.39,-.15,0],[1.89,1.98,0,0,0],[3.58,3.69,.68,.33,.23],[4.18,4.27,.41,.16,.12],[4.96,5.09,0,0,0]]}],["curious",{seconds:3,blinks:[2.35],cues:[[.1,.2,1,.54,.6],[.53,.87,.48,.27,.42],[1.18,1.25,.6,.07,.38],[1.74,1.84,.72,.63,.54],[2.36,2.51,0,0,0]]}],["startle",{seconds:1.5,blinks:[.025],cues:[[.07,.22,.21,.84,1],[.65,.76,0,.23,.55],[.99,1.34,0,0,0]]}],["takeoff",{seconds:1.6,blinks:[.18],cues:[[.02,.13,0,.49,0],[.48,.58,.1,.67,0],[1.06,1.38,0,0,0]]}],["hover",{seconds:1.6,blinks:[],cues:[[.08,.21,.26,.13,0],[.74,.89,-.2,-.16,0],[1.26,1.49,0,0,0]]}],["flight",{seconds:2.4,blinks:[],cues:[[.04,.24,0,.24,0],[1.22,1.38,0,.1,0],[2,2.28,0,0,0]]}],["glide",{seconds:2.4,blinks:[],cues:[[.2,.38,.27,-.32,0],[1.48,1.68,.15,-.09,0],[1.98,2.25,0,0,0]]}],["landing",{seconds:1.6,blinks:[.899],cues:[[.055,.2,0,-.56,0],[.82,.92,0,-.27,0],[1.04,1.34,0,0,0]]}],["walk",{seconds:1,blinks:[],cues:[[.1,.4,0,-.27,0],[.64,.92,0,0,0]]}],["flap",{seconds:1,blinks:[],cues:[[.1,.32,0,.33,.15],[.61,.91,0,0,0]]}],["bite",{seconds:1,blinks:[],cues:[[.03,.14,0,-.55,0],[.56,.82,0,0,0]]}]]);function G(e,s,t){t.set(0,0,0);let a=q.get(e);if(!a)return-1;let n=s*a.seconds;for(let[i,r,l,c,f]of a.cues){if(n<=i)break;let d=y.smoothstep(n,i,r);t.x+=(l-t.x)*d,t.y+=(c-t.y)*d,t.z+=(f-t.z)*d}let o=-1;for(let i of a.blinks)n>=i&&(o=n-i);return o}var X=`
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
`,H=`
  vec2 offset = position.xy - eyeOrigin.xy;
  vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
`,W=`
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
`,E=`
  uniform vec4 socket;
  varying float vDepth;
`,Y=`
  vec3 offset = vec3(position.xy,abs(position.z)) - eyeOrigin;
  float along = dot(offset.xz,socket.xy);
  vLid = vec3(along / eyeRadii.x, (offset.y - along * eyeAxis.y) / eyeRadii.y, position.z);
  vDepth = dot(offset.xz,vec2(-socket.y,socket.x)) / eyeRadii.x;
`,Z=`
  if (abs(vDepth) < .38 && dot(vLid.xy,vLid.xy) < 1.) {
    float iris = 1. - smoothstep(.33,.91,length(vLid.xy - socket.zw));
    float edge = 1. - smoothstep(.57,.93,length(vLid.xy));
    float side = sign(position.z);
    vec2 slide = vec2(-side * eyeLook.x * .084,eyeLook.y * .076) * eyeRadii * iris * edge;
    transformed += vec3(socket.x * slide.x, slide.y, side*socket.y*slide.x);
  }
`,J=`
  if (blinkAmount > 0.0 && abs(vDepth) < .65 && dot(vLid.xy,vLid.xy) < 1.7) {
    float x = vLid.x, y = vLid.y;
    float mask = (1. - smoothstep(.93,1.10,sqrt(length(vLid.xy*vLid.xy)))) * (1. - smoothstep(.25,.42,abs(vDepth)));
    // Keep the golden brow exposed while covering the painted catchlight.
    float gold = smoothstep(.19,.4,diffuseColor.g) * (1. - smoothstep(.04,.13,diffuseColor.b));
    mask *= 1. - gold*smoothstep(.60,.72,y);
    float arc = -.16 + .34*x*x;
    float span = sqrt(max(0.,1.-x*x));
    float top = mix(span,arc,blinkAmount);
    float lower = mix(-span,arc,blinkAmount);
    float cover = smoothstep(-.04,.04,max(y-top,lower-y));
    float crease = 1. - smoothstep(.027,.108,abs(y-top)+.086*x*x);
    vec3 lid = lidColor * (.94 + .10*y + .11*x);
    vec3 surface = mix(diffuseColor.rgb,lid,cover);
    surface = mix(surface,vec3(.038,.006,.006),crease);
    diffuseColor.rgb = mix(diffuseColor.rgb,surface,mask*smoothstep(0.,.17,blinkAmount));
  }
`;function Q(e){let s=e.getAttribute("position"),t=e.index;if(!t)throw new Error("An indexed skin is needed for the eye sockets");let a=[],n=new Map,o=r=>s.getX(r)>2.12&&s.getX(r)<2.88&&s.getY(r)>2.98&&s.getY(r)<3.49&&Math.abs(s.getZ(r))>.06;for(let r=0;r<t.count;r+=3)if(!(!o(t.getX(r))&&!o(t.getX(r+1))&&!o(t.getX(r+2))))for(let l=0;l<3;l++){let c=t.getX(r+l),f=n.get(c)??n.size;n.set(c,f),a.push(f)}let i=new x;for(let r of["position","normal","skinWeight","skinIndex"]){let l=e.getAttribute(r),c=[];for(let f of n.keys())for(let d=0;d<l.itemSize;d++)c.push(l.getComponent(f,d));i.setAttribute(r,new g(c,l.itemSize))}return i.setIndex(a)}var ee=`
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
`,te=`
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
`;function N(e,s){let t=new v,a=new V({uniforms:{blink:s,gaze:{value:t}},transparent:!0,depthWrite:!0,vertexShader:ee,fragmentShader:te}),n=Q(e.geometry),o=new b(n,a);o.name="ClassicEyes",o.bind(e.skeleton,e.bindMatrix),o.frustumCulled=!1,e.add(o);let i=0;return{update(r){i+=r,t.set(.079*Math.sin(i*1.37),.045*Math.sin(i*1.91))},dispose(){e.remove(o),n.dispose(),a.dispose()}}}function oe(e){let s=e.onBeforeCompile,t=e.customProgramCacheKey,a=t.call(e);return e.customProgramCacheKey=()=>`${a}:classic-smile-2`,e.onBeforeCompile=function(n,o){s.call(this,n,o),n.vertexShader=`varying vec3 vSmile;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSmile = position;`),n.fragmentShader=`varying vec3 vSmile;
`+n.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=s,e.customProgramCacheKey=t,e.needsUpdate=!0}}function se(){let e=[],s=[],t=[],n=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let i of[1,-1]){let r=e.length/3;for(let[c,[f,d,$,O,w]]of n.entries()){let h=.787+.001*c*c;for(let p=0;p<14;p++){let _=2*Math.PI*p/14,A=f+O*Math.cos(_),C=$*Math.sin(_),D=A*Math.cos(h)-C*Math.sin(h),j=A*Math.sin(h)+C*Math.cos(h);if(e.push(2.41+D,d+.5*C,i*j),s.push(w,w*.85,w*.58),c>0){let M=r+c*14+p,S=r+c*14+(p+1)%14;t.push(M-14,S-14,M,S-14,S,M)}}}let l=r+14*(n.length-1);for(let c=1;c<13;c++)t.push(r,r+c+1,r+c,l,l+c,l+c+1)}let o=new x;o.setAttribute("position",new g(e,3)),o.setAttribute("color",new g(s,3));for(let i=t.length/2;i<t.length;i+=3){let r=t[i],l=t[i+1];r!==void 0&&l!==void 0&&(t[i]=l,t[i+1]=r)}return o.setIndex(t),o.computeVertexNormals(),o}function R(e){let s=e.skeleton,t=s.bones.findIndex(c=>c.name==="head"),a=s.bones[t],n=s.boneInverses[t];if(!a||!n||!(e.material instanceof u))throw new Error("Classic smile needs a rigged head and its own surface");let o=oe(e.material),i=se();i.applyMatrix4(n.clone().multiply(e.bindMatrix));let r=new u({vertexColors:!0,roughness:.56}),l=new F(i,r);return l.name="ClassicTeeth",a.add(l),{dispose(){l.removeFromParent(),i.dispose(),r.dispose(),o()}}}function pe(e){if(e&&"center"in e){let s=e.portrait,[t=NaN,a=NaN,n=NaN]=s??[];return s?.length===3&&[t,a,n].every(Number.isFinite)&&n>0?{x:t,y:a,scale:n}:{x:2.2,y:(e.center[1]??3.225)-.105,scale:1}}return{x:2.2,y:3.12,scale:1}}function ne(e){let s=e.onBeforeCompile,t=e.customProgramCacheKey,a=t.call(e),n=e.roughness;return e.roughness=.78,e.customProgramCacheKey=()=>`${a}:warm-paint-2`,e.onBeforeCompile=function(o,i){s.call(this,o,i),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=s,e.customProgramCacheKey=t,e.roughness=n,e.needsUpdate=!0}}function ie(e){let s=e.onBeforeCompile,t=e.customProgramCacheKey,a=t.call(e),n=e.roughness;return e.roughness=.94,e.customProgramCacheKey=()=>`${a}:warm-paint-21`,e.onBeforeCompile=function(o,i){s.call(this,o,i),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=s,e.customProgramCacheKey=t,e.roughness=n,e.needsUpdate=!0}}function ve(e,s){let t=K("gaze"in s&&s.gaze,"browMotion"in s&&s.browMotion),a=[];if(e.traverse(o=>{o instanceof b&&a.push(o)}),"profile"in s){let o=a[0];if(s.profile!=="ember-v2"&&s.profile!=="ember-v21"||a.length!==1||!o||!(o.material instanceof u)||!o.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let i=N(o,t.amount),r=R(o),l=s.profile==="ember-v21"?ie(o.material):ne(o.material);return{...t,get active(){return t.active},update(c){t.update(c),i.update(c)},dispose(){l(),r.dispose(),i.dispose()}}}let n=new Set;for(let o of a)for(let i of[o.material].flat())i instanceof u&&n.add(I(i,s,t.amount,t.look));return{get active(){return t.active},trigger:t.trigger,pose:t.pose,update:t.update,dispose(){for(let o of n)o();n.clear()}}}export{P as a,re as b,z as c,K as d,I as e,pe as f,ve as g};
