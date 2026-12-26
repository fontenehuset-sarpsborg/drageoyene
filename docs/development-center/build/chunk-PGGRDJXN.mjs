import{a as Ve,c as Ce,g as je,i as Be,j as Fe}from"./chunk-TXLTS52Q.mjs";import{a as Pe}from"./chunk-SWVHS7ZS.mjs";import{d as Ae,e as ze}from"./chunk-J3L7BZZZ.mjs";import{$ as L,Aa as Q,Ba as ke,C as O,Ca as Te,F as k,Ha as Me,Ka as Se,L as re,Na as ee,R as C,U as ge,W as we,X as V,Y,Z as B,a as ne,ba as _,e as ve,ha as J,ia as ye}from"./chunk-ZGIKRWXO.mjs";var mt=["idle","takeoff","hover","land","sleep","dash","wingBash","hit","weak","defeat","revive"],{smoothstep:X,clamp:Ie}=O,te=1.6,He={action:"idle",time:0,view:"body",angle:.37,strength:.75,reduced:!1,air:!1};function Xe(r,t){let{action:e,reduced:s}=t,o=Number.isFinite(t.time)?Math.max(0,t.time):0,l=e==="dash"||e==="wingBash",n=e==="hit"||e==="defeat",a=e==="revive",i=e==="takeoff"||e==="land",m=e==="hover"||t.air&&(l||n||e==="weak")||e==="takeoff"&&o>=te,d=Number.isFinite(t.strength)?Ie(t.strength,0,1):He.strength,u=e==="defeat"||a,c=Be({attack:e==="wingBash"?"wingBash":"dash",air:m,level:1+49*d,damage:u?100:Math.min(99.99,d*100),health:100},o),p=n?o-c.hitAt:-1,f=c.hitAt+c.hold+c.recoverySeconds,x=f+.24,g=a?1-X(o,.18,1.32):c.reaction,M=i?Math.abs((e==="land"?1:0)-X(o,.26,1.42)):m?1-(u?X(g,0,.66):0):0,b=d*(X(p,0,.06)-X(p,.06,.47)),v=(l?X(c.strike,.08,.39)-X(c.strike,.44,.81):0)*(.22+.78*c.power),S=1;if(a)S=X(o,.22,.94);else if(u){let q=s?0:.24*Math.sin(41*(o-f))*(X(o,f-.4,f)-X(o,f,x));S=Ie((1-X(o,f-.39,x))*(1+q),0,1)}else e==="weak"?S=.42+(s?0:.07*Math.sin(7*o)):e==="sleep"&&(S=.57);let A=!a&&u&&o>=x?o-x:-1,{size:y,intensity:P,motion:R,particles:j}=r,z=Math.min(1,.32*M+(e==="dash"?.8:.24)*v);return{t:o,strength:d,air:m,lift:M,fall:u,rise:a,receive:n,strike:l,moving:i,reaction:g,combat:c,element:{time:o,size:y,intensity:P,motion:R,particles:j,power:v,wind:z,shock:b,life:S,out:A,reduced:s}}}var ie=["fire","tide","grove","steam"],$e=[...ie,"fire-steam"],Re="classic-adult-base@8";function We(r){return r==="fire-steam"?{...We("steam"),coat:r,horns:"fire",tail:"fire"}:{version:1,base:Re,coat:r,horns:r,neck:r,back:r==="fire"?"none":r,tail:r,size:1,intensity:.8,motion:.75,particles:.65}}var Ke=4096;function pt(r){let t=()=>Error("Velg en gyldig Classic-oppskrift fra denne versjonen.");if(r.length>Ke)throw t();let e;try{e=JSON.parse(r)}catch{throw t()}let s=We("fire");if(!e||typeof e!="object"||Array.isArray(e)||Object.keys(e).length!==Object.keys(s).length||!Object.keys(s).every(n=>Object.hasOwn(e,n)))throw t();let o=e,l=(n,a=0,i=1)=>Number.isFinite(n)&&n>=a&&n<=i;if(o.version!==1||o.base!==Re||!$e.includes(o.coat)||![o.horns,o.neck].every(n=>ie.includes(n))||o.back!=="none"&&!ie.includes(o.back)||o.tail!=="bare"&&!ie.includes(o.tail)||!l(o.size,.55,1.4)||![o.intensity,o.motion,o.particles].every(n=>l(n)))throw t();return o}var U=class{constructor(){ne(this,"positions",[]);ne(this,"indices",[]);ne(this,"colors",[])}add(t,e){this.positions.push(t.x,t.y,t.z),this.colors.push(e.r,e.g,e.b)}quad(t,e,s,o){this.indices.push(t,e,s,e,o,s)}sweep(t,e=12,s=1,o="smooth"){let l=this.positions.length/3,n=t.map(([i,m,d])=>new k(i,m,d));for(let[i,[,,,m,d]]of t.entries()){let u=n[i];if(!u)throw Error("Incomplete ornament profile");let c=(n[i+1]??u).clone().sub(n[i-1]??u).normalize();o==="vent"&&c.set(0,1,0);let p=new k(c.y,-c.x,0).normalize(),h=c.clone().cross(p);for(let f=0;f<e;f++){let x=Math.PI*2*f/e,g=o==="leaf"?Math.abs(f%(e/2)-e/4):-1,M=o==="bark"?Math.sin(x*5+i*.18):0,b=Math.cos(x)*(g===1?.18:1)*(1+.034*M),w=Math.sin(x)*(g===0?1.21:g===1?1.126:1)*(1+.034*M),v=u.clone().addScaledVector(p,m*b).addScaledVector(h,m*s*w),S=new C(d).multiplyScalar(.89+.11*b+.18*M);if(g===0&&S.lerp(new C(14936418),.74),this.add(v,S),i>0){let A=l+(i-1)*e,y=(f+1)%e;this.quad(A+f,A+y,A+f+e,A+y+e)}}}let a=l+(t.length-1)*e;for(let i=1;i<e-1;i++)this.indices.push(l,l+i+1,l+i,a,a+i,a+i+1)}build(t=!1){if(t){let s=this.positions.length/3;this.positions.push(...this.positions.map((o,l)=>l%3===2?-o:o)),this.colors.push(...this.colors),this.indices.push(...this.indices.map(o=>o+s).reverse())}let e=new Y;return e.setAttribute("position",new V(this.positions,3)),e.setAttribute("color",new V(this.colors,3)),e.setIndex(this.indices),e.computeVertexNormals(),e}};function oe(r,t,e,s,o){let l=new k(...t),n=new k(...e),a=new Te(l,l.clone().lerp(n,.5).add(new k(0,s*2,0)),n),i=[[0,.25,1196327],[.18,.75,3372583],[.4,1,6002984],[.6,.89,8632621],[.8,.52,11193137],[.94,.15,12901968],[1,.022,15725968]];r.sweep(i.map(([m,d,u])=>{let c=a.getPoint(m);return[c.x,c.y,c.z,d*o,u]}),12,.33,"leaf")}function Oe(r,t,e,s,o=1){let l=r.positions.length/3,n=o>1?[[.02,-.104,.15,1389641],[.01,.003,.195,1656663],[.004,.113,.21,2254970],[-.018,.23,.198,3310994],[-.089,.333,.181,3773853],[-.176,.399,.157,6802628],[-.229,.428,.143,16762217],[-.236,.445,.124,16772271],[-.236,.445,.097,16768393],[-.236,.432,.093,1588055],[-.22,.414,.009,599620]]:[[0,-.13,.169,1259856],[0,.02,.215,2184550],[-.04,.15,.212,3769995],[-.075,.27,.149,5609100],[-.087,.32,.137,2114644],[-.091,.35,.179,16167262],[-.101,.41,.182,16769953],[-.102,.443,.151,16774342],[-.102,.443,.13,16767384],[-.102,.436,.126,1653078],[-.096,.401,.009,405580]];if(r.sweep(n.map(([a,i,m,d])=>[t+a*s,e+i*s*o,0,m*s,d]),12,o===1?.87:.75,"vent"),o>1){for(let a=l;a<r.positions.length/3;a++){let i=r.positions[a*3]??t,m=r.positions[a*3+1]??e,d=O.smoothstep(m-e,.15*s*o,.37*s*o);r.positions[a*3+1]=m+.49*d*(i-t+.23*s)}for(let a of[-1,1]){let i=[[.015,.043,.056,.088,1259856],[.029,.129,.104,.125,1526630],[.043,.242,.137,.113,2783374],[.01,.341,.147,.109,4568504],[-.053,.416,.13,.091,9429713],[-.149,.467,.106,.063,13168589],[-.248,.496,.069,.037,16773054],[-.354,.503,.04,.004,16764794]];r.sweep(i.map(([m,d,u,c,p])=>[t+m*s,e+d*s*o,u*s*a,c*s,p]),9,.46)}}return l+(n.length-1)*12}function Ye(){let r=new U;Oe(r,0,0,1.26);for(let t of[-1,1])r.sweep([[0,-.128,0,.103,1529956],[.034,.019,.09*t,.157,2254970],[.073,.153,.158*t,.18,2790305],[.17,.238,.18*t,.177,4964029],[.298,.302,.172*t,.143,8446156],[.394,.398,.143*t,.108,12446681],[.421,.509,.134*t,.076,16775117],[.392,.584,.135*t,.041,16767640],[.355,.628,.149*t,.005,16768142]],10,.51),r.sweep([[-.034,-.105,.013*t,.075,999501],[-.134,.012,.121*t,.106,1399152],[-.224,.105,.128*t,.114,2852497],[-.3,.155,.096*t,.092,6864059],[-.387,.217,.063*t,.059,9233103],[-.426,.278,.046*t,.015,16772554]],10,.62);return r.build()}function Je(r){let t=new U;return r==="steam"?t.sweep([[2.115,3.876,.334,.139,1327450],[2.03,3.955,.383,.22,1528679],[1.973,4.011,.414,.234,5022634],[1.926,4.062,.436,.21,1590618],[1.89,4.095,.457,.222,14651966],[1.824,4.145,.489,.222,16768647],[1.788,4.174,.513,.208,16772513],[1.738,4.204,.556,.186,5671835],[1.585,4.292,.63,.206,6007982],[1.474,4.424,.689,.209,7982276],[1.446,4.591,.709,.188,11790810],[1.488,4.737,.714,.151,14742751],[1.582,4.831,.706,.119,16774106],[1.692,4.876,.678,.081,16773083],[1.791,4.867,.646,.044,16768924],[1.835,4.844,.623,.01,16767634]],14,.92):r==="tide"?t.sweep([[2.115,3.876,.334,.139,1189702],[2.03,3.955,.383,.218,1130855],[1.978,4.009,.413,.232,2453142],[1.955,4.032,.425,.22,1459825],[1.9,4.089,.46,.209,2253722],[1.813,4.156,.507,.211,3315394],[1.792,4.17,.52,.197,1398658],[1.694,4.223,.578,.191,2591692],[1.629,4.245,.61,.184,5225170],[1.604,4.251,.622,.167,1536670],[1.49,4.269,.676,.155,3519441],[1.365,4.275,.726,.137,5625052],[1.24,4.29,.779,.12,8774621],[1.13,4.331,.837,.102,14741454],[1.042,4.394,.885,.079,16770221],[.984,4.478,.919,.051,16770998],[.95,4.571,.936,.021,16773066],[.944,4.618,.938,.003,16774104]]):(t.sweep([[2.115,3.876,.334,.139,5645339],[2.03,3.955,.383,.219,8339235],[1.973,4.011,.414,.231,13271098],[1.936,4.049,.435,.194,8076060],[1.83,4.144,.502,.182,10047268],[1.7,4.222,.576,.155,11361060],[1.547,4.253,.648,.13,12151598],[1.386,4.255,.715,.121,13072181],[1.26,4.27,.766,.114,13073207],[1.137,4.321,.816,.104,13863746],[1.03,4.402,.853,.084,14323776],[.96,4.517,.87,.065,15180886],[.919,4.646,.874,.036,16764788],[.9,4.712,.874,.004,16768664]],16,1,"bark"),t.sweep([[1.75,4.17,.55,.139,10375974],[1.732,4.295,.586,.101,11362346],[1.761,4.408,.62,.073,13334578],[1.751,4.54,.647,.047,14915400],[1.685,4.673,.687,.004,16767889]],9),t.sweep([[1.36,4.326,.729,.028,8804644],[1.36,4.42,.766,.02,6321962],[1.384,4.51,.79,.014,8099874]],6),oe(t,[1.36,4.41,.77],[1.537,4.796,.922],.041,.123)),t.build(!0)}function Qe(r){let t=[[[1.905,3.6,.45],[1.53,3.959,.855],[1.118,4.045,.969],[.795,3.845,1.056]],[[1.81,3.536,.54],[1.48,3.732,.769],[1.05,3.68,.791],[.879,3.458,.821]],[[1.78,3.442,.515],[1.419,3.51,.697],[1.114,3.323,.781],[1.043,3.005,.776]],[[1.747,3.306,.524],[1.503,3.303,.606],[1.307,3.082,.643],[1.259,2.735,.71]]],e=7,s=6,o=t.map(([l,n,a,i])=>new ke(new k(...l),new k(...n),new k(...a),new k(...i)));for(let[l,n]of o.entries()){let a=o[l+1];if(!a)break;let i=r.positions.length/3;for(let m=0;m<=s;m++){let d=m/s,u=4*d*(1-d);for(let c=0;c<=e;c++){let p=c/e,h=p-.169*u*p**3,f=n.getPoint(h).lerp(a.getPoint(h),d);f.z-=.043*u*p;let x=new C(480897).lerp(new C(6092508),p*p*(.61+.39*u));c===e&&x.lerp(new C(12517102),.55),r.add(f,x);let g=i+m*(e+1)+c;m&&c&&r.quad(g-e-2,g-e-1,g-1,g)}}}for(let[l,n]of o.entries()){let a=[];for(let i=0;i<=e;i++){let m=i/e,d=n.getPoint(m),u=new C(1131125).lerp(new C(4775658),m*m);a.push([d.x,d.y,d.z,.003+(.078-.011*l)*(1-m*m),u.getHex()])}r.sweep(a,8)}}function et(r){let t=new U;if(r==="steam")for(let[e,s,o,l,n]of[[1.87,3.56,.515,.16,1.04],[1.816,3.47,.501,-.171,.93],[1.763,3.34,.466,-.49,.78]]){let a=[[0,.062,1393495],[.28,.124,2253699],[.49,.171,5156024],[.66,.18,8181971],[.77,.158,11988952],[.882,.109,14874585],[.944,.056,16773582],[.96,.01,16772260]];t.sweep(a.map(([i,m,d])=>[e-i*n,s+l*i+.097*Math.sin(Math.PI*i),o+.292*i,n*m,d]),10,.52)}else r==="tide"?Qe(t):(oe(t,[1.706,3.293,.488],[1.074,2.871,.716],.132,.16),oe(t,[1.777,3.467,.497],[.916,3.364,.713],.194,.196),oe(t,[1.832,3.604,.524],[.81,3.862,.964],.148,.205));return t.build(!0)}function tt(r,t,e){let s=new U,o=[],l=[],n=r.geometry.getAttribute("skinIndex"),a=r.geometry.getAttribute("skinWeight"),i=r.geometry.getAttribute("position"),m=[[3502,.86],[3015,1],[2586,1],[1905,.86],[1355,.63]];for(let[u,c]of m){let p=i.getX(u),h=i.getY(u);if(t==="steam"){if(u===3015||u===1905)continue;e.push(Oe(s,p,h,c*1.55,u===3502?2.01:u===2586?1.64:1.5))}else if(t==="grove")oe(s,[p+.09,h-.134,0],[p-.604*c,h+.435*c,0],.118*c,.225*c);else{let[f,x,g]=t==="fire"?[9772579,15746077,16756283]:[931167,1674429,8781810],M=t==="fire"?.267:.515;s.sweep([[p+.04,h-.14,0,.123*c,f],[p,h-.028,0,.206*c,f],[p-.019*c,h+.089*c,0,.193*c,x],[p-.22*M*c,h+.206*c,0,.147*c,x],[p-.53*M*c,h+.323*c,0,.091*c,x],[p-M*c,h+.424*c,0,.005,g]],10,.51)}for(;o.length/4<s.positions.length/3;)for(let f=0;f<4;f++)o.push(n.getComponent(u,f)),l.push(a.getComponent(u,f))}let d=s.build();return d.setAttribute("skinIndex",new we(o,4)),d.setAttribute("skinWeight",new V(l,4)),d}function ot(r){let t=r.getAttribute("position"),e=[];for(let o=0;o<t.count;o++){let l=t.getX(o),n=t.getY(o),a=t.getZ(o);l>1&&l<2.197&&n>3.985&&Math.abs(a)>.151+.26*(n-4)&&e.push([o,l,n,a])}let s=!1;return o=>{if(o!==s){for(let[l,n,a,i]of e)o?t.setXYZ(l,1.95+.074*(n-1.95),4.038+.074*(a-4.038),Math.sign(i)*.388+.074*i):t.setXYZ(l,n,a,i);t.needsUpdate=!0,s=o}}}function Ee(r){let t=r.getObjectByName("body"),e=r.getObjectByName("head");if(!(t instanceof J)||!(e instanceof ye))throw Error("Missing ornament bindings");r.updateWorldMatrix(!0,!0);let s=new _;s.matrixAutoUpdate=!1,s.matrix.copy(e.matrixWorld).invert().multiply(t.matrixWorld),e.add(s);let o=new ee({vertexColors:!0,roughness:.7,side:ve}),l=new Map,n=ot(t.geometry),a=[],i=new k,m,d,u=(c,p)=>{let h=`${c}-${p}`,f=l.get(h);if(!f){if(c==="back"){let x=new J(tt(t,p,a),o);x.bind(t.skeleton,t.bindMatrix),x.frustumCulled=!1,t.add(x),f=x}else f=new B(c==="horns"?Je(p):et(p),o),c==="neck"&&(f.geometry.translate(-1.8,-3.45,0),f.position.set(1.8,3.45,0)),s.add(f);f.name=h,l.set(h,f)}return f.visible=!0,f};return{select(c){let{horns:p,neck:h,back:f}=c;if(!(m?.horns===p&&m.neck===h&&m.back===f)){for(let x of l.values())x.visible=!1;n(p!=="fire"),p!=="fire"&&u("horns",p),d=h==="fire"?void 0:u("neck",h),f!=="none"&&u("back",f),m={horns:p,neck:h,back:f}}},sources(c){let p=l.get("back-steam");if(p?.visible)for(let[h,f]of a.entries())p.getVertexPosition(f,i).applyMatrix4(p.matrixWorld),c(i,h)},pose(c){d&&(d.rotation.z=.019*Math.sin(c*2.9))},dispose(){n(!1);for(let c of l.values())c.removeFromParent(),c.geometry.dispose();l.clear(),s.removeFromParent(),o.dispose()}}}function st(){let r=new Se(1,8,6),t=r.getAttribute("position"),e=r.getIndex();if(!e)throw Error("Missing steam geometry");let s=[],o=[],l=[];for(let a=0;a<4;a++){let i=a===0?16:12;for(let m=0;m<i;m++){let d=s.length/3;for(let u=0;u<t.count;u++)s.push(t.getX(u),t.getY(u),t.getZ(u)),o.push(a,m/i,m%3-1);for(let u=0;u<e.count;u++)l.push(d+e.getX(u))}}r.dispose();let n=new Y;return n.setAttribute("position",new V(s,3)),n.setAttribute("jet",new V(o,3)),n.setIndex(l),n}function _e(){let r=Array.from({length:4},()=>new k),t={tips:{value:r},flow:{value:new re},pulse:{value:new re},shape:{value:new re}},e=new B(st(),new L({uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `}));return e.frustumCulled=!1,e.visible=!1,e.renderOrder=1,e.name="steam",{mist:e,tips:r,pose(s,o,l){let n=s.reduced||!s.motion,a=s.out<0?0:Math.min(1,s.out/.66),i=n||s.out<0?s.life:s.particles*.36*(1-a);e.visible=(o||l)&&i>0,t.flow.value.set(n?0:s.time*s.motion,s.wind,Number(o),Number(l)),t.pulse.value.set(s.power,s.shock,i,a),t.shape.value.set(s.size,s.intensity,s.reduced?0:s.particles,0)},dispose(){e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}}}function nt(){let r=[],t=[],e=[];function s(l,n,a){let i=new Q(l.map(([c,p,,,h])=>new k(c,p,h)),!1,"catmullrom"),m=new Q(l.map(([,,c,p,h])=>new k(c,p,h)),!1,"catmullrom"),d=(l.length-1)*2,u=r.length/3;for(let c=0;c<=d;c++){let p=i.getPoint(c/d),h=m.getPoint(c/d);for(let f=0;f<n;f++){let x=f*2*Math.PI/n,g=Math.cos(x),M=Math.sin(x),b=p.clone().lerp(h,.5+.5*g);if(b.z+=M*(h.x-p.x)*.45,r.push(b.x,b.y,b.z),a?t.push((b.x-.47)*1.61,(b.z+.059)*1.85):t.push(g,M),c>0){let w=u+(c-1)*n+f,v=u+(c-1)*n+(f+1)%n;e.push(w,w+n,v,v,w+n,v+n)}}}}s([[0,-.11,0,-.11,0],[-.135,0,.135,0,0],[-.092,.146,.319,.14,.03],[-.295,.285,.495,.225,.067],[-.435,.423,.566,.346,.109],[-.472,.617,.524,.447,.123],[-.384,.8,.499,.51,.101],[-.196,.941,.631,.568,.04],[.092,.988,.847,.706,-.016],[.235,1.095,.93,.925,-.097],[.256,1.24,.89,1.15,-.15],[.139,1.399,.772,1.342,-.13],[-.005,1.569,.55,1.48,-.068],[-.016,1.724,.236,1.59,.04],[.089,1.86,.191,1.771,.1],[.318,1.96,.318,1.96,.15]],14,!1),s([[-.04,.65,.12,.65,.02],[-.1,.9,.2,.98,0],[-.186,1.009,.072,1.13,-.02],[-.26,1.023,-.18,1.123,-.04],[-.38,.947,-.38,.947,-.06]],8,!0);let o=new Y;return o.setIndex(e),o.setAttribute("position",new V(r,3)),o.setAttribute("surface",new V(t,2)),o}function rt(){let r=[],t=[],e=[];for(let o=0;o<16;o++){let l=o*4;r.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0),e.push(o,o,o,o),t.push(l,l+1,l+2,l,l+2,l+3)}let s=new Y;return s.setIndex(t),s.setAttribute("position",new V(r,3)),s.setAttribute("mote",new V(e,1)),s}var me=`
  uniform float seconds, motion, power, shock, wind, warmth, life, age, density;
 `,Ge=`
  vec3 drift(vec3 p){
    float h=max(p.y,0.)*.51;
    float wave=seconds*5.1-7.8*h;
    float sway=motion*h;
    p.x+=sway*(.126*sin(wave)+.064*sin(1.24*wave+.8)) - wind*h*(.64+.43*h);
    p.z+=sway*(.15*cos(.83*wave)-.06*sin(1.47*wave));
    p.y+=sway*(.071*sin(wave*.78)+.036*cos(1.47*wave));
    return p;
  }
`;function Le(){let r=new _,t={seconds:{value:0},motion:{value:0},power:{value:0},shock:{value:0},wind:{value:0},warmth:{value:0},life:{value:0},age:{value:0},density:{value:0}},e=new B(nt(),new L({uniforms:t,toneMapped:!1,vertexShader:me+Ge+`
      attribute vec2 surface;
      varying vec2 shape;
      void main(){
        vec3 p=drift(position);
        float h=max(position.y,0.)*.51;
        // Project the local rings across the eye, for painted bands of
        // constant width around the real mesh even as the neck bends.
        vec2 across=vec2(modelViewMatrix[2].z,-modelViewMatrix[0].z);
        across/=max(length(across),.001);
        vec2 core=vec2(-.12*sin(10.5*h-2.1),.075*cos(10.*h));
        shape=vec2(dot(surface-core,across),h);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }
    `,fragmentShader:me+`
      varying vec2 shape;
      void main(){
        float y=shape.y;
        float heat=1.-abs(shape.x)-.92*smoothstep(.45,.95,y)-.68*(1.-smoothstep(.0,.2,y));
        heat+=.063*motion*sin(y*12.-seconds*5.1)+.19*(warmth-.8)+.09*power;
        vec3 c=mix(vec3(.84,.038,.001),vec3(1.,.128,.002),smoothstep(-.18,.22,heat));
        c=mix(c,vec3(1.,.341,.007),smoothstep(.14,.41,heat));
        c=mix(c,vec3(1.,.70,.052),smoothstep(.43,.59,heat));
        c=mix(c,vec3(1.,.96,.36),smoothstep(.675,.785,heat));
        c=mix(vec3(.66,.04,.008),c,.32+.68*life);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }
    `})),s=new B(rt(),new L({uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:me+Ge+`
      attribute float mote;
      varying vec3 tile;
      varying vec4 tint;
      void main(){
        float i=mote;
        float seed=fract(i*.693);
        vec3 p;
        vec2 radius;
        float angle=0.;
        if(i<1.) {
          float ember=age<0.?0.:density*(1.-smoothstep(.0,.35,age));
          p=drift(vec3(.12,.72,0.))*life+vec3(0.,.14*ember,0.);
          radius=vec2(1.45,1.48)*life+.68*ember;
          tint=vec4(1.,.57,.19,(.39*warmth+.09*power)*life+.57*ember);
        }else if(i<5.){
          float t=max(0.,age-.09*(i-1.));
          p=vec3(.17*sin(5.*t+seed*2.)-.20*t,.04+t*(.9+.24*seed),.1*seed);
          radius=vec2(.08+.3*t);
          tint=vec4(.25,.19,.20, density*.38*smoothstep(0.,.13,t)*(1.-smoothstep(.2,1.0,t)));
        }else{
          float n=i-5.;
          float t=fract(seed+seconds*(.56+.26*seed));
          float a=i*2.68+.83*t;
          float span=.59+.44*sin(t*2.9);
          p=drift(vec3(.22+span*cos(a),.38+t*1.89,span*sin(a)))*life;
          float f=smoothstep(0.,.2,t)*(1.-smoothstep(.6,1.,t))*life;
          float count=density*(9.+2.*max(shock,power));
          if(age>=0.){
            // Once detached, no wrapping or resampling the live cycle.
            a=i*2.68+.48*age;
            t=age*(1.25+.64*seed);
            p=vec3(.60*cos(a),1.13+.38*seed,.60*sin(a))*t;
            p.y+=.071-.68*t*t;
            f=1.-smoothstep(.02,.96,t);
            count=density*8.;
          }
          angle=sin(a)*.76-wind*.43;
          radius=vec2(.051,.126)*(.64+.44*seed)*f;
          tint=vec4(1.,.37,.006,clamp(count-n,0.,1.)*f);
        }
        tile=vec3(position.xy,mote);
        vec4 center=modelViewMatrix*vec4(p,1.);
        vec2 d=tint.a>0.?position.xy*radius:vec2(0.);
        center.xy+=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*d*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*center;
      }
    `,fragmentShader:`
      varying vec3 tile;
      varying vec4 tint;
      void main(){
        float r=dot(tile.xy,tile.xy);
        vec4 c=tint;
        if(tile.z<5.) c.a*=pow(max(0.,1.-r),3.);
        else{
          float leaf=abs(tile.x)+tile.y*tile.y;
          c.a*=1.-smoothstep(.82,1.,leaf);
          c.rgb=mix(vec3(1.,1.,.44),tint.rgb,smoothstep(.08,.70,leaf));
        }
        gl_FragColor=c;
        #include <colorspace_fragment>
      }
    `}));e.frustumCulled=s.frustumCulled=!1,e.name="flame",s.name="cinders",r.add(e,s);function o(n){let a=n.reduced,i=n.life;t.seconds.value=a||!n.motion?0:n.time,t.motion.value=a?0:n.motion,t.power.value=n.power,t.shock.value=n.shock,t.wind.value=n.wind,t.life.value=i,t.age.value=n.out,t.warmth.value=n.intensity,t.density.value=a?0:n.particles,r.scale.setScalar(n.size);let m=Math.sqrt(i)*(1+.1*n.power+.09*n.shock);e.scale.set(m,i*(.93+.17*n.power-.19*n.shock),m),e.visible=i>0,s.visible=i>0||!a&&n.particles>0&&n.out>=0&&n.out<1.27,r.visible=e.visible||s.visible}function l(){r.removeFromParent();for(let n of[e,s])n.geometry.dispose(),n.material.dispose()}return{root:r,pose:o,dispose:l}}function Ze(r,t){let e=r.clone(),s=e.getIndex();if(!s||t<0)throw Error("Missing tail");let o=e.getAttribute("position"),l=e.getAttribute("normal"),n=e.getAttribute("skinIndex"),a=e.getAttribute("skinWeight"),i=e.getAttribute("uv"),m=b=>o.getX(b)<-1.2&&o.getY(b)>2.6&&Math.abs(o.getZ(b))<.7,d=[],u=[];for(let b=0;b<s.count;b+=3){let w=s.getX(b),v=s.getX(b+1),S=s.getX(b+2);(m(w)||m(v)||m(S)?d:u).push(w,v,S)}let c=new Set(u),p=new Set(d.filter(b=>!c.has(b))).values(),h=[];for(let b=0;b<d.length;b++){let w=d[b],v=d[b%3===2?b-2:b+1];w!==void 0&&v!==void 0&&c.has(w)&&c.has(v)&&h.push([w,v])}if(d.length!==774*3||h.length!==12)throw Error("Tail seam does not match this rig");let f=new k;for(let[b]of h)f.add(new k().fromBufferAttribute(o,b));f.divideScalar(h.length);let x=new k(.46,1,0).normalize(),g=new Map;function M(b,w){if(!w)return b;let v=4*b+w,S=g.get(v);if(S!==void 0)return S;let A=p.next();if(A.done)throw Error("Missing cap vertex");let y=A.value,P=w*Math.PI/6,R=new k().fromBufferAttribute(o,b).sub(f),j=R.clone().multiplyScalar(Math.cos(P)).add(f).addScaledVector(x,.19*Math.sin(P));o.setXYZ(y,j.x,j.y,j.z);let z=R.normalize().lerp(x,w/3).normalize();l.setXYZ(y,z.x,z.y,z.z),i.setXY(y,i.getX(b),i.getY(b)),n.setXYZW(y,t,0,0,0),a.setXYZW(y,1,0,0,0);for(let E of e.morphAttributes.position??[])E.setXYZ(y,0,0,0);return g.set(v,y),y}for(let[b,w]of h)for(let v=0;v<3;v++){let S=M(b,v),A=M(w,v),y=M(b,v+1);u.push(S,A,y),v<2&&u.push(y,A,M(w,v+1))}return e.setIndex(u),{geometry:e,anchor:f.addScaledVector(x,.085)}}function Ne(r){let t=[],e=[],s=[],o=new C(r?13167925:5831423),l=new C(r?2254632:28588),n=new C(r?16772471:11730934),a=12,i=16;for(let d of[1,-1]){let u=new Q((r?[[0,-.08,0],[0,.35,0],[.21,.75,.02],[.66,1.03,.06],[.99,1.08,.13]]:d===1?[[0,-.09,0],[.16,.38,0],[.21,.84,.06],[.18,1.32,.07],[.55,1.65,-.03]]:[[0,-.09,0],[-.09,.36,0],[-.43,.6,-.05],[-.76,.86,-.09],[-.84,1.37,-.04]]).map(([p=0,h=0,f=0])=>new k(r?d*p:p,h*(r&&d===-1?.78:1),r?d*f:f))),c=t.length/3;for(let p=0;p<=i;p++){let h=p/i,f=Math.sin(Math.PI*O.clamp((h-.25)/.75,0,1)),x=r?.09*(1-h)+.27*f**.74:.155*(1-h)+.325*Math.sin(Math.PI*h**.78)**1.27,g=u.getPoint(h),M=u.getTangent(h),b=new k(-M.y,M.x,0).normalize().applyAxisAngle(M,d*(.48-h*.83)),w=b.clone().cross(M);for(let v=0;v<a;v++){let S=2*Math.PI*v/a,A=Math.cos(S),y=Math.sin(S),P=v===3||v===9,R=g.clone().addScaledVector(b,x*A).addScaledVector(w,x*y*(.38+(P?.15:0))),j=l.clone().lerp(o,Math.min(1,h*.89+Math.max(0,y)*.17));P?j.lerp(n,r?.89:.41):r||j.lerp(o,.38*Math.abs(A)),t.push(R.x,R.y,R.z),e.push(j.r,j.g,j.b);let z=c+p*a+v,E=c+p*a+(v+1)%a;p<i&&s.push(z,z+a,E,E,z+a,E+a)}}}let m=new Y;return m.setAttribute("position",new V(t,3)),m.setAttribute("color",new V(e,3)),m.setIndex(s),m.computeVertexNormals(),new B(m,new ee({vertexColors:!0,roughness:.64}))}function Ue(){let r=new _,t=Le(),e=Ne(!0),s=Ne(!1),o=new B(Ye(),new ee({vertexColors:!0,roughness:.46}));r.add(t.root,e,s,o);function l(n,a,i){if(t.root.visible=n==="fire",e.visible=n==="grove",o.visible=n==="steam",s.visible=n==="tide",n==="fire")t.pose(a);else if(n!=="bare"){let m=n==="grove"?e:n==="steam"?o:s,d=a.reduced?0:a.motion*(1-i);m.rotation.set(.13*d*Math.sin(2*a.time),0,.13*d*Math.sin(3*a.time)+.35*a.wind+.51*i+.21*a.shock),m.scale.setScalar(a.size)}}return{root:r,pose:l,source(n){return o.localToWorld(n.set(-.13,.5,0))},dispose(){t.dispose();for(let n of[e,s,o])n.geometry.dispose(),n.material.dispose()}}}function it(r){let t={value:new C},e={value:new k},s={value:0},o={value:0},l={value:0},n=r.onBeforeCompile,a=r.customProgramCacheKey();return r.customProgramCacheKey=()=>`${a}-species`,r.onBeforeCompile=(i,m)=>{n.call(r,i,m),Object.assign(i.uniforms,{ink:t,flame:e,warmth:s,mineral:o,heat:l}),i.vertexShader=`attribute float wingMask; varying float fin; varying vec3 spot,rest;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
rest=position; fin=wingMask; spot=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=`varying float fin; varying vec3 spot,rest; uniform vec3 ink, flame; uniform float warmth, mineral, heat;
`+i.fragmentShader.replace("#include <color_fragment>",`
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
      `)},{ink:t,flame:e,warmth:s,mineral:o,heat:l}}function jt(r,t){let e=Pe(r.scene),s=new _;s.add(e),e.updateMatrixWorld(!0);let o=e.getObjectByName("body"),l=e.getObjectByName("head");if(!(o instanceof J)||!l)throw Error("Missing body or head");let n=o.skeleton,a=n.bones.findIndex(T=>T.name==="tail5"),i=n.bones[a];if(!i)throw Error("Missing joint");let{geometry:m,anchor:d}=Ze(o.geometry,a),u=m.getAttribute("skinIndex"),c=m.getAttribute("skinWeight"),p=new ge(new Float32Array(u.count),1);for(let T=0;T<u.count;T++){let F=0;for(let I=0;I<4;I++)n.bones[u.getComponent(T,I)]?.name.startsWith("wing")&&(F+=c.getComponent(T,I));p.setX(T,F)}m.setAttribute("wingMask",p),o.geometry=m;let h=i.worldToLocal(o.localToWorld(d)),f=o.material.clone();o.material=f;let x=Ae(!0,!0);if(!r.eyes||!("center"in r.eyes))throw Error("Missing eye calibration");ze(f,r.eyes,x.amount,x.look);let g=it(f),M=f.roughness,b=t?.shape(e,t.stage),w=Ee(e),v=Ce(e,r.clips),S=je(e,r.clips),A=Fe(e,r.clips),y=Ue();s.add(y.root);let P=_e();s.add(P.mist);let R=(T,F)=>{let I=P.tips[F+1];I&&s.worldToLocal(I.copy(T))},j=new k,z=new B(new Me(6.95,1.06),new L({transparent:!0,depthWrite:!1,uniforms:{weight:{value:1}},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p; uniform float weight; void main(){gl_FragColor=vec4(.037,.129,.248,weight*.38*(1.-smoothstep(.05,1.,length(p))));}"}));z.position.set(0,-.23,-.9),z.renderOrder=-2,s.add(z);let E=new Map(r.clips.map(T=>[T.name,T.duration])),q=new k;return{parent:s,pose:(T,F,I,ce=!1)=>{let{t:D,air:H,lift:qe,strike:fe,receive:pe,fall:$,rise:ue,strength:De,moving:de,reaction:K,element:G,combat:W}=Xe(T,F),{action:se}=F;w.select(T),g.ink.value.setHex(T.coat==="fire"?0:T.coat==="tide"?1476825:8168754),g.mineral.value=T.coat==="steam"?1:T.coat==="fire-steam"?2:0,g.heat.value=G.life*(.33+.64*G.power),f.roughness=g.mineral.value===1?.47:M;let he=I??(H?"hover":"idle"),N=D,Z=0;de&&(N-=te),fe&&(N-=W.actionSeconds+W.hold),pe&&(N-=W.hitAt+(W.hit?W.hold+W.recoverySeconds:0)),ue&&(N-=1.32);let le=O.euclideanModulo((se==="sleep"?.25:1)*N/(E.get(he)??1),1);x.pose(he,le),I?(e.rotation.set(0,0,0),e.position.set(0,0,0),v.pose(I,le)):de&&D<te?(e.rotation.set(0,0,0),e.position.set(0,0,0),v.pose(se==="land"?"landing":"takeoff",D/te)):fe&&N<0?Z=S.sample(W.attack,H,W.power,W.strike):ue&&K>0||pe&&W.hit&&($||K<1)?Z=A.sample(H,De,$,K):A.rest(H,le),se==="sleep"&&(Z=1),se==="weak"&&(Z=.38),x.amount.value=Math.max(x.amount.value,Z),x.look?.value.multiplyScalar(1-Z);let be=$?O.smoothstep(K,0,1):0;w.pose(F.reduced?0:$?Math.min(D,2)*(1-be):D),b?.(),s.updateMatrixWorld(!0),y.root.position.copy(h).applyMatrix4(i.matrixWorld),g.flame.value.copy(y.root.position),s.worldToLocal(y.root.position),y.pose(T.tail,G,be),P.pose(G,T.back==="steam",T.tail==="steam"),P.mist.visible&&(T.back==="steam"&&w.sources(R),T.tail==="steam"&&P.tips[0]?.copy(s.worldToLocal(y.source(j)))),g.warmth.value=T.tail==="fire"?G.intensity*G.life*(.35+.18*G.power):0;let xe=z.material.uniforms.weight;xe&&(xe.value=1-.61*(H&&$?1-O.smoothstep(K,0,Ve):qe)),z.visible=!ce,y.root.visible=!((ce||t&&F.view==="head")&&T.tail==="fire"),(ce||t&&F.view==="head")&&(P.mist.visible=!1),z.position.x=e.position.x,F.view==="tail"?q.copy(g.flame.value).y+=.73:l.getWorldPosition(q)},focus:q,dispose(){w.dispose(),v.dispose(),S.dispose(),A.dispose(),y.dispose(),P.dispose(),m.dispose(),n.dispose(),f.dispose(),z.geometry.dispose(),z.material.dispose(),s.removeFromParent()}}}export{mt as a,He as b,jt as c,ie as d,$e as e,We as f,Ke as g,pt as h};
