import{$ as U,C as x,D as h,F as S,L as F,Na as u,R as P,X as v,Y as y,Z as _,ha as b}from"./chunk-ZGIKRWXO.mjs";var k=e=>e==="hover"||e==="flight"||e==="glide",I=e=>e==="takeoff"||e==="landing"||k(e);function ae(e){let r=new Set(e);if(!["idle","takeoff","hover","landing"].every(n=>r.has(n)))return;let t="idle",s=n=>{t=n==="takeoff"?"hover":n==="landing"?"idle":n};return{get target(){return t},reset:s,request(n,o){if(r.has(o)&&(s(o),!I(n)))return k(t)?"takeoff":t},after(n){if(n==="landing")return k(t)?"takeoff":t;if(!(!I(n)||n===t))return k(t)?t:"landing"}}}var m=e=>({value:e});function z(e){return x.smoothstep(e,0,.085)*(1-x.smoothstep(e,.135,.26))}function K(e=!1,r=!1){let t=m(0),s=e?m(new S):void 0,n=e?Number.NEGATIVE_INFINITY:-2.6,o=n,i=0;return{amount:t,look:s,pose(a,c){s&&(i=z(H(a,c,s.value)),r&&(s.value.z=0),t.value=Math.max(z(o),i))},get active(){return o>=0},trigger(){o=0},update(a){o+=a,o>.26&&(o=e?n:o-4.37),t.value=Math.max(z(o),i)}}}function E(e,r,t,s){let n=e.onBeforeCompile,o=e.customProgramCacheKey,i=r.socket;return i?e.customProgramCacheKey=()=>s?"socket-iris-v1":"socket-lids-v1":s&&(e.customProgramCacheKey=()=>"painted-iris-v1"),e.onBeforeCompile=a=>{a.uniforms.blinkAmount=t,s&&(a.uniforms.eyeLook=s),a.uniforms.lidColor=m(new P(r.color));let c=Math.cos(r.slope),l=Math.sin(r.slope);a.uniforms.eyeAxis=m(new h(c,l)),a.uniforms.eyeOrigin=m(new S(r.center[0],r.center[1],r.side)),a.uniforms.eyeRadii=m(new h(r.radii[0],r.radii[1])),i&&(a.uniforms.socket=m(new F().fromArray(i))),a.vertexShader=`
       ${i?V:""}
       ${i&&s?"uniform vec3 eyeLook;":""}
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     `+a.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       ${i?Y:X}
       ${i&&s?Z:""}
     `),a.fragmentShader=`
       ${i?V:""}
       ${s&&!i?"uniform vec3 eyeLook;":""}
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     `+a.fragmentShader.replace("#include <map_fragment>",`
       ${s&&!i?G:"#include <map_fragment>"}
       ${i?J:Q}
     `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=n,e.customProgramCacheKey=o,e.needsUpdate=!0}}var $=new Map([["idle",{seconds:6,blinks:[1.85,4.94],cues:[[.78,.89,-.52,.18,0],[1.39,1.46,-.39,-.15,0],[1.89,1.98,0,0,0],[3.58,3.69,.68,.33,.23],[4.18,4.27,.41,.16,.12],[4.96,5.09,0,0,0]]}],["curious",{seconds:3,blinks:[2.35],cues:[[.1,.2,1,.54,.6],[.53,.87,.48,.27,.42],[1.18,1.25,.6,.07,.38],[1.74,1.84,.72,.63,.54],[2.36,2.51,0,0,0]]}],["startle",{seconds:1.5,blinks:[.025],cues:[[.07,.22,.21,.84,1],[.65,.76,0,.23,.55],[.99,1.34,0,0,0]]}],["takeoff",{seconds:1.6,blinks:[.18],cues:[[.02,.13,0,.49,0],[.48,.58,.1,.67,0],[1.06,1.38,0,0,0]]}],["hover",{seconds:1.6,blinks:[],cues:[[.08,.21,.26,.13,0],[.74,.89,-.2,-.16,0],[1.26,1.49,0,0,0]]}],["flight",{seconds:2.4,blinks:[],cues:[[.04,.24,0,.24,0],[1.22,1.38,0,.1,0],[2,2.28,0,0,0]]}],["glide",{seconds:2.4,blinks:[],cues:[[.2,.38,.27,-.32,0],[1.48,1.68,.15,-.09,0],[1.98,2.25,0,0,0]]}],["landing",{seconds:1.6,blinks:[.899],cues:[[.055,.2,0,-.56,0],[.82,.92,0,-.27,0],[1.04,1.34,0,0,0]]}],["walk",{seconds:1,blinks:[],cues:[[.1,.4,0,-.27,0],[.64,.92,0,0,0]]}],["flap",{seconds:1,blinks:[],cues:[[.1,.32,0,.33,.15],[.61,.91,0,0,0]]}],["bite",{seconds:1,blinks:[],cues:[[.03,.14,0,-.55,0],[.56,.82,0,0,0]]}]]);function H(e,r,t){t.set(0,0,0);let s=$.get(e);if(!s)return-1;let n=r*s.seconds;for(let[i,a,c,l,d]of s.cues){if(n<=i)break;let f=x.smoothstep(n,i,a);t.x+=(c-t.x)*f,t.y+=(l-t.y)*f,t.z+=(d-t.z)*f}let o=-1;for(let i of s.blinks)n>=i&&(o=n-i);return o}var G=`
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
`,X=`
  vec2 offset = position.xy - eyeOrigin.xy;
  vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
`,Q=`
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
`,V=`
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
`;function ee(e){let r=e.getAttribute("position"),t=e.index;if(!t)throw new Error("An indexed skin is needed for the eye sockets");let s=[],n=new Map,o=a=>r.getX(a)>2.12&&r.getX(a)<2.88&&r.getY(a)>2.98&&r.getY(a)<3.49&&Math.abs(r.getZ(a))>.06;for(let a=0;a<t.count;a+=3)if(!(!o(t.getX(a))&&!o(t.getX(a+1))&&!o(t.getX(a+2))))for(let c=0;c<3;c++){let l=t.getX(a+c),d=n.get(l)??n.size;n.set(l,d),s.push(d)}let i=new y;for(let a of["position","normal","skinWeight","skinIndex"]){let c=e.getAttribute(a),l=[];for(let d of n.keys())for(let f=0;f<c.itemSize;f++)l.push(c.getComponent(d,f));i.setAttribute(a,new v(l,c.itemSize))}return i.setIndex(s)}var te=`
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
`,oe=`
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
`;function O(e,r){let t=new h,s=new U({uniforms:{blink:r,gaze:{value:t}},transparent:!0,depthWrite:!0,vertexShader:te,fragmentShader:oe}),n=ee(e.geometry),o=new b(n,s);o.name="ClassicEyes",o.bind(e.skeleton,e.bindMatrix),o.frustumCulled=!1,e.add(o);let i=0;return{update(a){i+=a,t.set(.079*Math.sin(i*1.37),.045*Math.sin(i*1.91))},dispose(){e.remove(o),n.dispose(),s.dispose()}}}function ne(e){let r=e.onBeforeCompile,t=e.customProgramCacheKey,s=t.call(e);return e.customProgramCacheKey=()=>`${s}:classic-smile-2`,e.onBeforeCompile=function(n,o){r.call(this,n,o),n.vertexShader=`varying vec3 vSmile;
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=r,e.customProgramCacheKey=t,e.needsUpdate=!0}}function re(){let e=[],r=[],t=[],n=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let i of[1,-1]){let a=e.length/3;for(let[l,[d,f,N,D,M]]of n.entries()){let g=.787+.001*l*l;for(let p=0;p<14;p++){let A=2*Math.PI*p/14,B=d+D*Math.cos(A),w=N*Math.sin(A),R=B*Math.cos(g)-w*Math.sin(g),j=B*Math.sin(g)+w*Math.cos(g);if(e.push(2.41+R,f+.5*w,i*j),r.push(M,M*.85,M*.58),l>0){let C=a+l*14+p,T=a+l*14+(p+1)%14;t.push(C-14,T-14,C,T-14,T,C)}}}let c=a+14*(n.length-1);for(let l=1;l<13;l++)t.push(a,a+l+1,a+l,c,c+l,c+l+1)}let o=new y;o.setAttribute("position",new v(e,3)),o.setAttribute("color",new v(r,3));for(let i=t.length/2;i<t.length;i+=3){let a=t[i],c=t[i+1];a!==void 0&&c!==void 0&&(t[i]=c,t[i+1]=a)}return o.setIndex(t),o.computeVertexNormals(),o}function q(e){let r=e.skeleton,t=r.bones.findIndex(l=>l.name==="head"),s=r.bones[t],n=r.boneInverses[t];if(!s||!n||!(e.material instanceof u))throw new Error("Classic smile needs a rigged head and its own surface");let o=ne(e.material),i=re();i.applyMatrix4(n.clone().multiply(e.bindMatrix));let a=new u({vertexColors:!0,roughness:.56}),c=new _(i,a);return c.name="ClassicTeeth",s.add(c),{dispose(){c.removeFromParent(),i.dispose(),a.dispose(),o()}}}function he(e){if(e&&"center"in e){let r=e.portrait,[t=NaN,s=NaN,n=NaN]=r??[];return r?.length===3&&[t,s,n].every(Number.isFinite)&&n>0?{x:t,y:s,scale:n}:{x:2.2,y:(e.center[1]??3.225)-.105,scale:1}}return{x:2.2,y:3.12,scale:1}}function ie(e){let r=e.onBeforeCompile,t=e.customProgramCacheKey,s=t.call(e),n=e.roughness;return e.roughness=.78,e.customProgramCacheKey=()=>`${s}:warm-paint-2`,e.onBeforeCompile=function(o,i){r.call(this,o,i),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=r,e.customProgramCacheKey=t,e.roughness=n,e.needsUpdate=!0}}function se(e){let r=e.onBeforeCompile,t=e.customProgramCacheKey,s=t.call(e),n=e.roughness;return e.roughness=.94,e.customProgramCacheKey=()=>`${s}:warm-paint-21`,e.onBeforeCompile=function(o,i){r.call(this,o,i),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=r,e.customProgramCacheKey=t,e.roughness=n,e.needsUpdate=!0}}function ve(e,r){let t=K("gaze"in r&&r.gaze,"browMotion"in r&&r.browMotion),s=[];if(e.traverse(o=>{o instanceof b&&s.push(o)}),"profile"in r){let o=s[0];if(r.profile!=="ember-v2"&&r.profile!=="ember-v21"||s.length!==1||!o||!(o.material instanceof u)||!o.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let i=O(o,t.amount),a=q(o),c=r.profile==="ember-v21"?se(o.material):ie(o.material);return{...t,get active(){return t.active},update(l){t.update(l),i.update(l)},dispose(){c(),a.dispose(),i.dispose()}}}let n=new Set;for(let o of s)for(let i of[o.material].flat())i instanceof u&&n.add(E(i,r,t.amount,t.look));return{get active(){return t.active},trigger:t.trigger,pose:t.pose,update:t.update,dispose(){for(let o of n)o();n.clear()}}}function xe(e){let r=new Map,t=new Map,s=e.clone();return W(e,s,function(n,o){r.set(o,n),t.set(n,o)}),s.traverse(function(n){if(!n.isSkinnedMesh)return;let o=n,i=r.get(n),a=i.skeleton.bones;o.skeleton=i.skeleton.clone(),o.bindMatrix.copy(i.bindMatrix),o.skeleton.bones=a.map(function(c){return t.get(c)}),o.bind(o.skeleton,o.bindMatrix)}),s}function W(e,r,t){t(e,r);for(let s=0;s<e.children.length;s++)W(e.children[s],r.children[s],t)}export{I as a,ae as b,z as c,K as d,E as e,he as f,ve as g,xe as h};
