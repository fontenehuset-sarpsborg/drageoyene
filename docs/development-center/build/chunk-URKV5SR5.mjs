import{a as ue,c as de}from"./chunk-T4QDPQAH.mjs";import{b as ne,f as le,j as L,m as ce,s as me,t as pe,u as fe}from"./chunk-5AG6LQ2N.mjs";import{a as he}from"./chunk-A4X3VJ4W.mjs";import{d as ie,e as re}from"./chunk-CM3O7RUY.mjs";import{$ as B,C as V,F as M,Ha as se,Ka as ae,L as _,R as J,U as Q,X as G,Y as ee,Z as F,ba as te,ha as oe}from"./chunk-ZGIKRWXO.mjs";function ze(){let s=new ae(1,8,6),a=s.getAttribute("position"),t=s.getIndex();if(!t)throw Error("Missing steam geometry");let e=[],i=[],p=[];for(let c=0;c<4;c++){let r=c===0?16:12;for(let m=0;m<r;m++){let W=e.length/3;for(let l=0;l<a.count;l++)e.push(a.getX(l),a.getY(l),a.getZ(l)),i.push(c,m/r,m%3-1);for(let l=0;l<t.count;l++)p.push(W+t.getX(l))}}s.dispose();let n=new ee;return n.setAttribute("position",new G(e,3)),n.setAttribute("jet",new G(i,3)),n.setIndex(p),n}function ve(){let s=Array.from({length:4},()=>new M),a={tips:{value:s},flow:{value:new _},pulse:{value:new _},shape:{value:new _}},t=new F(ze(),new B({uniforms:a,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      attribute vec3 jet;
      uniform vec3 tips[4];
      uniform vec4 flow, pulse, shape;
      varying vec3 n;
      varying vec2 cloud;
      void main(){
        float tail=1.-step(.5,jet.x);
        float enabled=mix(flow.z,flow.w,tail);
        float seconds=flow.x, wind=flow.y;
        float power=pulse.x, hit=pulse.y, pressure=pulse.z;
        float size=shape.x, volume=shape.y, particles=shape.z;
        float age=fract(jet.y+seconds*.57+jet.x*.17);
        float breath=.5-.5*cos(seconds*4.38-1.14*jet.x);
        float width=mix(.82+.29*breath,size,tail);
        float lift=mix(.99,1.51,tail)*(.83+.18*breath+.32*power);
        float spread=.68+.68*power+.23*hit;
        float release=smoothstep(.0,.11,age)*(1.-smoothstep(.49,1.,age));
        float wisp=age*age;
        float phase=7.4*age-.73*seconds+.63*jet.x;
        float curl=sin(phase)*age;
        vec3 p=tips[int(jet.x)];
        p.y+=width*lift*(age*(.76+.24*pressure)+.44*pulse.w);
        p.x+=width*(.32*curl-.26*age*(1.-tail)-wind*wisp*1.32+age*jet.z*.35*spread);
        p.z+=width*(.19*cos(phase)*age+.15*jet.z*age);
        float r=(.16+.52*age)*width*spread*(.84+.16*breath);
        r*=enabled*mix(.57,1.,tail)*(.82+.33*particles)*(.7+.3*pressure)*(.75+.25*volume);
        p+=position*vec3(1.,1.14,1.)*r;
        n=normalMatrix*position;
        cloud=vec2(enabled*release*pressure*(.58+.3*volume),age);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      varying vec3 n;
      varying vec2 cloud;
      void main(){
        vec3 normal=normalize(n);
        float top=smoothstep(-.82,.38,normal.y+.3*normal.x);
        float a=cloud.x*smoothstep(.0,.76,normal.z);
        vec3 hue=mix(vec3(.112,.38,.58),vec3(.94,1.,.98),top);
        hue+=vec3(.12,.04,0.)*(1.-cloud.y);
        gl_FragColor=vec4(hue,a);
        #include <colorspace_fragment>
      }
    `}));return t.frustumCulled=!1,t.visible=!1,t.renderOrder=1,t.name="steam",{mist:t,tips:s,pose(e,i,p){let n=e.reduced||!e.motion,c=e.out<0?0:Math.min(1,e.out/.66),r=n||e.out<0?e.life:e.particles*.36*(1-c);t.visible=(i||p)&&r>0,a.flow.value.set(n?0:e.time*e.motion,e.wind,Number(i),Number(p)),a.pulse.value.set(e.power,e.shock,r,c),a.shape.value.set(e.size,e.intensity,e.reduced?0:e.particles,0)},dispose(){t.removeFromParent(),t.geometry.dispose(),t.material.dispose()}}}function Ce(s){let a={value:new J},t={value:new M},e={value:0},i={value:0},p={value:0},n=s.onBeforeCompile,c=s.customProgramCacheKey();return s.customProgramCacheKey=()=>`${c}-species`,s.onBeforeCompile=(r,m)=>{n.call(s,r,m),Object.assign(r.uniforms,{ink:a,flame:t,warmth:e,mineral:i,heat:p}),r.vertexShader=`attribute float wingMask; varying float fin; varying vec3 spot,rest;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
rest=position; fin=wingMask; spot=(modelMatrix*vec4(transformed,1.)).xyz;`),r.fragmentShader=`varying float fin; varying vec3 spot,rest; uniform vec3 ink, flame; uniform float warmth, mineral, heat;
`+r.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 c=diffuseColor.rgb;
        float red=smoothstep(-.12,.32,(c.r-c.g*2.32)/max(c.r,.05));
        float crest=smoothstep(.55,.92,vLid.y)*smoothstep(.0,.22,c.r-c.g*1.21);
        float eyes=step(eyeOrigin.z,abs(vLid.z))*(1.-smoothstep(.48,.74,length(vLid.xy)));
        red=max(red,crest)*(1.-eyes*(1.-smoothstep(.08,.84,blinkAmount)));
        if(mineral>0.){
          // Bind-space pigment masks ride on the skin, including the wings.
          float hot=step(1.5,mineral);
          float membrane=smoothstep(.07,.5,fin);
          float mask=max(red, smoothstep(.14,.45,c.r-c.g*1.4)*(1.-eyes));
          vec3 slate=vec3(.063,.083,.15);
          vec3 scale=mix(vec3(.046,.46,.49),slate,hot);
          vec3 mineralInk=c.r*scale+c.g*vec3(.25,.53,.51);
          float pale=smoothstep(1.35,2.6,rest.y+.22*rest.x);
          vec3 silk=mix(vec3(.3,.74,.75),vec3(.94,.95,.75),pale);
          vec3 sail=mix(silk,vec3(1.,.124+.35*pale,.036),hot);
          float skin=1.-smoothstep(.46,.81,fin);
          float ivory=smoothstep(3.98,4.08,rest.y)*smoothstep(.215,.305,abs(rest.z))*(1.-smoothstep(2.05,2.18,rest.x));
          float iris=eyes*(1.-smoothstep(.12,.82,blinkAmount));
          float side=smoothstep(.18,.36,abs(rest.z));
          float brow=side*smoothstep(3.67,3.78,rest.y)*smoothstep(2.09,2.24,rest.x);
          mask*=1.-smoothstep(.12,.37,brow)*smoothstep(.11,.23,c.g);
          float cheek=smoothstep(1.97,2.43,rest.x)*smoothstep(2.28,2.61,rest.y)*(1.-smoothstep(2.92,3.19,rest.y))*smoothstep(.12,.41,c.g);
          mask*=1.-cheek;
          vec3 cloth=mix(mineralInk*.75,c.r*sail*1.09,smoothstep(.05,.38,c.g));
          vec3 coat=mix(c,mineralInk,mask);
          vec3 paint=mix(coat,cloth,membrane);
          // Pen strokes at the shoulder, haunch and along the lifted tail.
          float x=rest.x;
          float y=rest.y;
          vec2 mark=vec2(x+.85+.44*(y-1.5),y-1.27);
          float row=abs(fract(mark.x*3.18)-.5);
          float stroke=(1.-smoothstep(.062,.105,row+.305*abs(mark.y)));
          stroke*=smoothstep(-1.7,-1.23,x)*(1.-smoothstep(-.68,-.47,x));

          float band=y-.92-.095*x*x+.13*sin(x*3.27);
          float outer=1.-smoothstep(.014,.047,abs(band-.095)-.026);
          float stripe=(1.-smoothstep(.007,.029,abs(band+.065)))*.83;
          float plume=(outer+stripe)*smoothstep(-2.54,-2.19,x)*(1.-smoothstep(-1.74,-1.43,x));
          float markX=x-1.49+.24*(y-1.13);
          float armY=y-1.03-.36*markX;
          float arm=length(vec2(markX+.055*sin(armY*7.3),armY*.66))+.08*armY;
          float gem=(1.-smoothstep(.092,.121,arm))*smoothstep(.42,.69,abs(rest.z));
          float fleck=(1.-smoothstep(.03,.049,abs(arm-.194)))*smoothstep(.45,.66,abs(rest.z));
          float brush=max(max(stroke,plume),.79*gem+.67*fleck)*skin*mask;
          vec3 seam=mix(vec3(.5,.975,.79),vec3(1.,.22,.024),hot);
          paint=mix(paint,seam,brush*(.73+.24*heat));
          vec3 horn=mix(vec3(.79,.361,.094),vec3(1.,.898,.586),smoothstep(4.04,4.57,y));
          paint=mix(paint,horn,ivory);
          diffuseColor.rgb=mix(paint,c,iris);
        }else if(ink.b>0.){
          vec3 scales=c.r*ink+vec3(c.b*.5,c.g*.78,c.g*.66);
          vec3 sail=vec3(.065,.87,.54)*c.g+ink*(c.r+.18*c.g);
          diffuseColor.rgb=mix(mix(c,scales,red),sail,smoothstep(.17,.86,fin));
        }
      `).replace("#include <opaque_fragment>",`
        float edge=1.-smoothstep(.055,.36,abs(dot(normalize(vViewPosition),normal)));
        outgoingLight*=1.-edge*.32;
        outgoingLight+=vec3(1.,.29,.037)*warmth*(1.-smoothstep(.14,1.25,length(spot-flame)));
        #include <opaque_fragment>
      `)},{ink:a,flame:t,warmth:e,mineral:i,heat:p}}function Ye(s,a){let t=he(s.scene),e=new te;e.add(t),t.updateMatrixWorld(!0);let i=t.getObjectByName("body"),p=t.getObjectByName("head");if(!(i instanceof oe)||!p)throw Error("Missing body or head");let n=i.skeleton,c=n.bones.findIndex(o=>o.name==="tail5"),r=n.bones[c];if(!r)throw Error("Missing joint");let{geometry:m,anchor:W}=pe(i.geometry,c),l=m.getAttribute("skinIndex"),ge=m.getAttribute("skinWeight"),N=new Q(new Float32Array(l.count),1);for(let o=0;o<l.count;o++){let f=0;for(let h=0;h<4;h++)n.bones[l.getComponent(o,h)]?.name.startsWith("wing")&&(f+=ge.getComponent(o,h));N.setX(o,f)}m.setAttribute("wingMask",N),i.geometry=m;let we=r.worldToLocal(i.localToWorld(W)),x=i.material.clone();i.material=x;let b=ie(!0,!0);if(!s.eyes||!("center"in s.eyes))throw Error("Missing eye calibration");re(x,s.eyes,b.amount,b.look);let g=Ce(x),ye=x.roughness,xe=a?.shape(t,a.stage),A=me(t),O=ne(t,s.clips),D=le(t,s.clips),I=de(t,s.clips),d=fe();e.add(d.root);let w=ve();e.add(w.mist);let be=(o,f)=>{let h=w.tips[f+1];h&&e.worldToLocal(h.copy(o))},ke=new M,v=new F(new se(6.95,1.06),new B({transparent:!0,depthWrite:!1,uniforms:{weight:{value:1}},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p; uniform float weight; void main(){gl_FragColor=vec4(.037,.129,.248,weight*.38*(1.-smoothstep(.05,1.,length(p))));}"}));v.position.set(0,-.23,-.9),v.renderOrder=-2,e.add(v);let Te=new Map(s.clips.map(o=>[o.name,o.duration])),E=new M;return{parent:e,pose:(o,f,h,X=!1)=>{let{t:S,air:j,lift:Me,strike:R,receive:U,fall:z,rise:q,strength:Se,moving:K,reaction:C,element:y,combat:u}=ce(o,f),{action:P}=f;A.select(o),g.ink.value.setHex(o.coat==="fire"?0:o.coat==="tide"?1476825:8168754),g.mineral.value=o.coat==="steam"?1:o.coat==="fire-steam"?2:0,g.heat.value=y.life*(.33+.64*y.power),x.roughness=g.mineral.value===1?.47:ye;let H=h??(j?"hover":"idle"),k=S,T=0;K&&(k-=L),R&&(k-=u.actionSeconds+u.hold),U&&(k-=u.hitAt+(u.hit?u.hold+u.recoverySeconds:0)),q&&(k-=1.32);let Y=V.euclideanModulo((P==="sleep"?.25:1)*k/(Te.get(H)??1),1);b.pose(H,Y),h?(t.rotation.set(0,0,0),t.position.set(0,0,0),O.pose(h,Y)):K&&S<L?(t.rotation.set(0,0,0),t.position.set(0,0,0),O.pose(P==="land"?"landing":"takeoff",S/L)):R&&k<0?T=D.sample(u.attack,j,u.power,u.strike):q&&C>0||U&&u.hit&&(z||C<1)?T=I.sample(j,Se,z,C):I.rest(j,Y),P==="sleep"&&(T=1),P==="weak"&&(T=.38),b.amount.value=Math.max(b.amount.value,T),b.look?.value.multiplyScalar(1-T);let Z=z?V.smoothstep(C,0,1):0;A.pose(f.reduced?0:z?Math.min(S,2)*(1-Z):S),xe?.(),e.updateMatrixWorld(!0),d.root.position.copy(we).applyMatrix4(r.matrixWorld),g.flame.value.copy(d.root.position),e.worldToLocal(d.root.position),d.pose(o.tail,y,Z),w.pose(y,o.back==="steam",o.tail==="steam"),w.mist.visible&&(o.back==="steam"&&A.sources(be),o.tail==="steam"&&w.tips[0]?.copy(e.worldToLocal(d.source(ke)))),g.warmth.value=o.tail==="fire"?y.intensity*y.life*(.35+.18*y.power):0;let $=v.material.uniforms.weight;$&&($.value=1-.61*(j&&z?1-V.smoothstep(C,0,ue):Me)),v.visible=!X,d.root.visible=!((X||a&&f.view==="head")&&o.tail==="fire"),(X||a&&f.view==="head")&&(w.mist.visible=!1),v.position.x=t.position.x,f.view==="tail"?E.copy(g.flame.value).y+=.73:p.getWorldPosition(E)},focus:E,dispose(){A.dispose(),O.dispose(),D.dispose(),I.dispose(),d.dispose(),w.dispose(),m.dispose(),n.dispose(),x.dispose(),v.geometry.dispose(),v.material.dispose(),e.removeFromParent()}}}export{Ye as a};
