import{$ as E,C as y,D as g,F as T,Na as f,R as U,X as h,Y as x,Z as B,ha as b}from"./chunk-ZGIKRWXO.mjs";var k=e=>e==="hover"||e==="flight"||e==="glide",F=e=>e==="takeoff"||e==="landing"||k(e);function Q(e){let s=new Set(e);if(!["idle","takeoff","hover","landing"].every(r=>s.has(r)))return;let t="idle",a=r=>{t=r==="takeoff"?"hover":r==="landing"?"idle":r};return{get target(){return t},reset:a,request(r,o){if(s.has(o)&&(a(o),!F(r)))return k(t)?"takeoff":t},after(r){if(r==="landing")return k(t)?"takeoff":t;if(!(!F(r)||r===t))return k(t)?t:"landing"}}}var u=e=>({value:e});function z(e){return y.smoothstep(e,0,.085)*(1-y.smoothstep(e,.135,.26))}function P(e=!1,s=!1){let t=u(0),a=e?u(new T):void 0,r=e?Number.NEGATIVE_INFINITY:-2.6,o=r,n=0;return{amount:t,look:a,pose(i,c){a&&(n=z(X(i,c,a.value)),s&&(a.value.z=0),t.value=Math.max(z(o),n))},get active(){return o>=0},trigger(){o=0},update(i){o+=i,o>.26&&(o=e?r:o-4.37),t.value=Math.max(z(o),n)}}}function V(e,s,t,a){let r=e.onBeforeCompile,o=e.customProgramCacheKey;return a&&(e.customProgramCacheKey=()=>"painted-iris-v1"),e.onBeforeCompile=n=>{n.uniforms.blinkAmount=t,a&&(n.uniforms.eyeLook=a),n.uniforms.lidColor=u(new U(s.color));let i=Math.cos(s.slope),c=Math.sin(s.slope);n.uniforms.eyeAxis=u(new g(i,c)),n.uniforms.eyeOrigin=u(new T(s.center[0],s.center[1],s.side)),n.uniforms.eyeRadii=u(new g(s.radii[0],s.radii[1])),n.vertexShader=`
       uniform vec2 eyeAxis, eyeRadii;
       uniform vec3 eyeOrigin;
       varying vec3 vLid;
     `+n.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec2 offset = position.xy - eyeOrigin.xy;
       vLid = vec3(vec2(dot(offset, eyeAxis), dot(offset, vec2(-eyeAxis.y,eyeAxis.x))) / eyeRadii, position.z);
     `),n.fragmentShader=`
       ${a?"uniform vec3 eyeLook;":""}
       uniform float blinkAmount;
       uniform vec3 lidColor, eyeOrigin;
       varying vec3 vLid;
     `+n.fragmentShader.replace("#include <map_fragment>",`
       ${a?H:"#include <map_fragment>"}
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
     `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=r,e.customProgramCacheKey=o,e.needsUpdate=!0}}var N=new Map([["idle",{seconds:6,blinks:[1.85,4.94],cues:[[.78,.89,-.52,.18,0],[1.39,1.46,-.39,-.15,0],[1.89,1.98,0,0,0],[3.58,3.69,.68,.33,.23],[4.18,4.27,.41,.16,.12],[4.96,5.09,0,0,0]]}],["curious",{seconds:3,blinks:[2.35],cues:[[.1,.2,1,.54,.6],[.53,.87,.48,.27,.42],[1.18,1.25,.6,.07,.38],[1.74,1.84,.72,.63,.54],[2.36,2.51,0,0,0]]}],["startle",{seconds:1.5,blinks:[.025],cues:[[.07,.22,.21,.84,1],[.65,.76,0,.23,.55],[.99,1.34,0,0,0]]}],["takeoff",{seconds:1.6,blinks:[.18],cues:[[.02,.13,0,.49,0],[.48,.58,.1,.67,0],[1.06,1.38,0,0,0]]}],["hover",{seconds:1.6,blinks:[],cues:[[.08,.21,.26,.13,0],[.74,.89,-.2,-.16,0],[1.26,1.49,0,0,0]]}],["flight",{seconds:2.4,blinks:[],cues:[[.04,.24,0,.24,0],[1.22,1.38,0,.1,0],[2,2.28,0,0,0]]}],["glide",{seconds:2.4,blinks:[],cues:[[.2,.38,.27,-.32,0],[1.48,1.68,.15,-.09,0],[1.98,2.25,0,0,0]]}],["landing",{seconds:1.6,blinks:[.899],cues:[[.055,.2,0,-.56,0],[.82,.92,0,-.27,0],[1.04,1.34,0,0,0]]}],["walk",{seconds:1,blinks:[],cues:[[.1,.4,0,-.27,0],[.64,.92,0,0,0]]}],["flap",{seconds:1,blinks:[],cues:[[.1,.32,0,.33,.15],[.61,.91,0,0,0]]}],["bite",{seconds:1,blinks:[],cues:[[.03,.14,0,-.55,0],[.56,.82,0,0,0]]}]]);function X(e,s,t){t.set(0,0,0);let a=N.get(e);if(!a)return-1;let r=s*a.seconds;for(let[n,i,c,l,m]of a.cues){if(r<=n)break;let d=y.smoothstep(r,n,i);t.x+=(c-t.x)*d,t.y+=(l-t.y)*d,t.z+=(m-t.z)*d}let o=-1;for(let n of a.blinks)r>=n&&(o=r-n);return o}var H=`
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
`;function $(e){let s=e.getAttribute("position"),t=e.index;if(!t)throw new Error("An indexed skin is needed for the eye sockets");let a=[],r=new Map,o=i=>s.getX(i)>2.12&&s.getX(i)<2.88&&s.getY(i)>2.98&&s.getY(i)<3.49&&Math.abs(s.getZ(i))>.06;for(let i=0;i<t.count;i+=3)if(!(!o(t.getX(i))&&!o(t.getX(i+1))&&!o(t.getX(i+2))))for(let c=0;c<3;c++){let l=t.getX(i+c),m=r.get(l)??r.size;r.set(l,m),a.push(m)}let n=new x;for(let i of["position","normal","skinWeight","skinIndex"]){let c=e.getAttribute(i),l=[];for(let m of r.keys())for(let d=0;d<c.itemSize;d++)l.push(c.getComponent(m,d));n.setAttribute(i,new h(l,c.itemSize))}return n.setIndex(a)}var q=`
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
`,W=`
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
`;function I(e,s){let t=new g,a=new E({uniforms:{blink:s,gaze:{value:t}},transparent:!0,depthWrite:!0,vertexShader:q,fragmentShader:W}),r=$(e.geometry),o=new b(r,a);o.name="ClassicEyes",o.bind(e.skeleton,e.bindMatrix),o.frustumCulled=!1,e.add(o);let n=0;return{update(i){n+=i,t.set(.079*Math.sin(n*1.37),.045*Math.sin(n*1.91))},dispose(){e.remove(o),r.dispose(),a.dispose()}}}function Y(e){let s=e.onBeforeCompile,t=e.customProgramCacheKey,a=t.call(e);return e.customProgramCacheKey=()=>`${a}:classic-smile-2`,e.onBeforeCompile=function(r,o){s.call(this,r,o),r.vertexShader=`varying vec3 vSmile;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSmile = position;`),r.fragmentShader=`varying vec3 vSmile;
`+r.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=s,e.customProgramCacheKey=t,e.needsUpdate=!0}}function D(){let e=[],s=[],t=[],r=[[.353,2.804,.026,.015,.28],[.372,2.775,.032,.016,.67],[.372,2.754,.026,.015,.98],[.366,2.733,.017,.012,1],[.358,2.718,.008,.006,1],[.356,2.715,.002,.002,1]];for(let n of[1,-1]){let i=e.length/3;for(let[l,[m,d,R,O,w]]of r.entries()){let v=.787+.001*l*l;for(let p=0;p<14;p++){let L=2*Math.PI*p/14,A=m+O*Math.cos(L),C=R*Math.sin(L),j=A*Math.cos(v)-C*Math.sin(v),G=A*Math.sin(v)+C*Math.cos(v);if(e.push(2.41+j,d+.5*C,n*G),s.push(w,w*.85,w*.58),l>0){let M=i+l*14+p,S=i+l*14+(p+1)%14;t.push(M-14,S-14,M,S-14,S,M)}}}let c=i+14*(r.length-1);for(let l=1;l<13;l++)t.push(i,i+l+1,i+l,c,c+l,c+l+1)}let o=new x;o.setAttribute("position",new h(e,3)),o.setAttribute("color",new h(s,3));for(let n=t.length/2;n<t.length;n+=3){let i=t[n],c=t[n+1];i!==void 0&&c!==void 0&&(t[n]=c,t[n+1]=i)}return o.setIndex(t),o.computeVertexNormals(),o}function K(e){let s=e.skeleton,t=s.bones.findIndex(l=>l.name==="head"),a=s.bones[t],r=s.boneInverses[t];if(!a||!r||!(e.material instanceof f))throw new Error("Classic smile needs a rigged head and its own surface");let o=Y(e.material),n=D();n.applyMatrix4(r.clone().multiply(e.bindMatrix));let i=new f({vertexColors:!0,roughness:.56}),c=new B(n,i);return c.name="ClassicTeeth",a.add(c),{dispose(){c.removeFromParent(),n.dispose(),i.dispose(),o()}}}function Z(e){let s=e.onBeforeCompile,t=e.customProgramCacheKey,a=t.call(e),r=e.roughness;return e.roughness=.78,e.customProgramCacheKey=()=>`${a}:warm-paint-2`,e.onBeforeCompile=function(o,n){s.call(this,o,n),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=s,e.customProgramCacheKey=t,e.roughness=r,e.needsUpdate=!0}}function J(e){let s=e.onBeforeCompile,t=e.customProgramCacheKey,a=t.call(e),r=e.roughness;return e.roughness=.94,e.customProgramCacheKey=()=>`${a}:warm-paint-21`,e.onBeforeCompile=function(o,n){s.call(this,o,n),o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>",`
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
    `)},e.needsUpdate=!0,()=>{e.onBeforeCompile=s,e.customProgramCacheKey=t,e.roughness=r,e.needsUpdate=!0}}function ae(e,s){let t=P("gaze"in s&&s.gaze,"browMotion"in s&&s.browMotion),a=[];if(e.traverse(o=>{o instanceof b&&a.push(o)}),"profile"in s){let o=a[0];if(s.profile!=="ember-v2"&&s.profile!=="ember-v21"||a.length!==1||!o||!(o.material instanceof f)||!o.skeleton.getBoneByName("head"))throw new Error("Face profile does not match this skin");let n=I(o,t.amount),i=K(o),c=s.profile==="ember-v21"?J(o.material):Z(o.material);return{...t,get active(){return t.active},update(l){t.update(l),n.update(l)},dispose(){c(),i.dispose(),n.dispose()}}}let r=new Set;for(let o of a)for(let n of[o.material].flat())n instanceof f&&r.add(V(n,s,t.amount,t.look));return{get active(){return t.active},trigger:t.trigger,pose:t.pose,update:t.update,dispose(){for(let o of r)o();r.clear()}}}export{F as a,Q as b,z as c,P as d,V as e,ae as f};
