import{a as ot,c as nt,g as st,h as rt,i as it,j as at}from"./chunk-TXLTS52Q.mjs";import{a as et,b as tt}from"./chunk-SWVHS7ZS.mjs";import{d as Je,e as Qe}from"./chunk-J3L7BZZZ.mjs";import"./chunk-VSJGM4ID.mjs";import"./chunk-R7PWCZKN.mjs";import{$ as te,$a as $e,Aa as he,Ba as _e,C as H,Ca as He,F as T,Ha as Ue,Ka as qe,L as Te,Na as ge,R as E,U as Ne,W as De,X as F,Y as q,Z as X,a as ke,ba as $,ca as Ye,cb as Ze,db as Me,e as We,ha as oe,ia as Ge,ob as Ke}from"./chunk-ZGIKRWXO.mjs";var lt=["idle","takeoff","hover","land","sleep","dash","wingBash","hit","weak","defeat","revive"],{smoothstep:Y,clamp:ct}=H,be=1.6,ce={action:"idle",time:0,view:"body",angle:.37,strength:.75,reduced:!1,air:!1};function mt(e,t){let{action:o,reduced:r}=t,n=Number.isFinite(t.time)?Math.max(0,t.time):0,i=o==="dash"||o==="wingBash",s=o==="hit"||o==="defeat",c=o==="revive",m=o==="takeoff"||o==="land",p=o==="hover"||t.air&&(i||s||o==="weak")||o==="takeoff"&&n>=be,d=Number.isFinite(t.strength)?ct(t.strength,0,1):ce.strength,u=o==="defeat"||c,l=it({attack:o==="wingBash"?"wingBash":"dash",air:p,level:1+49*d,damage:u?100:Math.min(99.99,d*100),health:100},n),h=s?n-l.hitAt:-1,a=l.hitAt+l.hold+l.recoverySeconds,v=a+.24,S=c?1-Y(n,.18,1.32):l.reaction,y=m?Math.abs((o==="land"?1:0)-Y(n,.26,1.42)):p?1-(u?Y(S,0,.66):0):0,g=d*(Y(h,0,.06)-Y(h,.06,.47)),b=(i?Y(l.strike,.08,.39)-Y(l.strike,.44,.81):0)*(.22+.78*l.power),x=1;if(c)x=Y(n,.22,.94);else if(u){let M=r?0:.24*Math.sin(41*(n-a))*(Y(n,a-.4,a)-Y(n,a,v));x=ct((1-Y(n,a-.39,v))*(1+M),0,1)}else o==="weak"?x=.42+(r?0:.07*Math.sin(7*n)):o==="sleep"&&(x=.57);let A=!c&&u&&n>=v?n-v:-1,{size:C,intensity:R,motion:P,particles:z}=e,j=Math.min(1,.32*y+(o==="dash"?.8:.24)*b);return{t:n,strength:d,air:p,lift:y,fall:u,rise:c,receive:s,strike:i,moving:m,reaction:S,combat:l,element:{time:n,size:C,intensity:R,motion:P,particles:z,power:b,wind:j,shock:g,life:x,out:A,reduced:r}}}var le=class{constructor(){ke(this,"positions",[]);ke(this,"indices",[]);ke(this,"colors",[])}add(t,o){this.positions.push(t.x,t.y,t.z),this.colors.push(o.r,o.g,o.b)}quad(t,o,r,n){this.indices.push(t,o,r,o,n,r)}sweep(t,o=12,r=1,n="smooth"){let i=this.positions.length/3,s=t.map(([m,p,d])=>new T(m,p,d));for(let[m,[,,,p,d]]of t.entries()){let u=s[m];if(!u)throw Error("Incomplete ornament profile");let l=(s[m+1]??u).clone().sub(s[m-1]??u).normalize();n==="vent"&&l.set(0,1,0);let h=new T(l.y,-l.x,0).normalize(),f=l.clone().cross(h);for(let a=0;a<o;a++){let v=Math.PI*2*a/o,S=n==="leaf"?Math.abs(a%(o/2)-o/4):-1,y=n==="bark"?Math.sin(v*5+m*.18):0,g=Math.cos(v)*(S===1?.18:1)*(1+.034*y),k=Math.sin(v)*(S===0?1.21:S===1?1.126:1)*(1+.034*y),b=u.clone().addScaledVector(h,p*g).addScaledVector(f,p*r*k),x=new E(d).multiplyScalar(.89+.11*g+.18*y);if(S===0&&x.lerp(new E(14936418),.74),this.add(b,x),m>0){let A=i+(m-1)*o,C=(a+1)%o;this.quad(A+a,A+C,A+a+o,A+C+o)}}}let c=i+(t.length-1)*o;for(let m=1;m<o-1;m++)this.indices.push(i,i+m+1,i+m,c,c+m,c+m+1)}build(t=!1){if(t){let r=this.positions.length/3;this.positions.push(...this.positions.map((n,i)=>i%3===2?-n:n)),this.colors.push(...this.colors),this.indices.push(...this.indices.map(n=>n+r).reverse())}let o=new q;return o.setAttribute("position",new F(this.positions,3)),o.setAttribute("color",new F(this.colors,3)),o.setIndex(this.indices),o.computeVertexNormals(),o}};function ve(e,t,o,r,n){let i=new T(...t),s=new T(...o),c=new He(i,i.clone().lerp(s,.5).add(new T(0,r*2,0)),s),m=[[0,.25,1196327],[.18,.75,3372583],[.4,1,6002984],[.6,.89,8632621],[.8,.52,11193137],[.94,.15,12901968],[1,.022,15725968]];e.sweep(m.map(([p,d,u])=>{let l=c.getPoint(p);return[l.x,l.y,l.z,d*n,u]}),12,.33,"leaf")}function ft(e,t,o,r,n=1){let i=e.positions.length/3,s=n>1?[[.02,-.104,.15,1389641],[.01,.003,.195,1656663],[.004,.113,.21,2254970],[-.018,.23,.198,3310994],[-.089,.333,.181,3773853],[-.176,.399,.157,6802628],[-.229,.428,.143,16762217],[-.236,.445,.124,16772271],[-.236,.445,.097,16768393],[-.236,.432,.093,1588055],[-.22,.414,.009,599620]]:[[0,-.13,.169,1259856],[0,.02,.215,2184550],[-.04,.15,.212,3769995],[-.075,.27,.149,5609100],[-.087,.32,.137,2114644],[-.091,.35,.179,16167262],[-.101,.41,.182,16769953],[-.102,.443,.151,16774342],[-.102,.443,.13,16767384],[-.102,.436,.126,1653078],[-.096,.401,.009,405580]];if(e.sweep(s.map(([c,m,p,d])=>[t+c*r,o+m*r*n,0,p*r,d]),12,n===1?.87:.75,"vent"),n>1){for(let c=i;c<e.positions.length/3;c++){let m=e.positions[c*3]??t,p=e.positions[c*3+1]??o,d=H.smoothstep(p-o,.15*r*n,.37*r*n);e.positions[c*3+1]=p+.49*d*(m-t+.23*r)}for(let c of[-1,1]){let m=[[.015,.043,.056,.088,1259856],[.029,.129,.104,.125,1526630],[.043,.242,.137,.113,2783374],[.01,.341,.147,.109,4568504],[-.053,.416,.13,.091,9429713],[-.149,.467,.106,.063,13168589],[-.248,.496,.069,.037,16773054],[-.354,.503,.04,.004,16764794]];e.sweep(m.map(([p,d,u,l,h])=>[t+p*r,o+d*r*n,u*r*c,l*r,h]),9,.46)}}return i+(s.length-1)*12}function pt(){let e=new le;ft(e,0,0,1.26);for(let t of[-1,1])e.sweep([[0,-.128,0,.103,1529956],[.034,.019,.09*t,.157,2254970],[.073,.153,.158*t,.18,2790305],[.17,.238,.18*t,.177,4964029],[.298,.302,.172*t,.143,8446156],[.394,.398,.143*t,.108,12446681],[.421,.509,.134*t,.076,16775117],[.392,.584,.135*t,.041,16767640],[.355,.628,.149*t,.005,16768142]],10,.51),e.sweep([[-.034,-.105,.013*t,.075,999501],[-.134,.012,.121*t,.106,1399152],[-.224,.105,.128*t,.114,2852497],[-.3,.155,.096*t,.092,6864059],[-.387,.217,.063*t,.059,9233103],[-.426,.278,.046*t,.015,16772554]],10,.62);return e.build()}function jt(e){let t=new le;return e==="steam"?t.sweep([[2.115,3.876,.334,.139,1327450],[2.03,3.955,.383,.22,1528679],[1.973,4.011,.414,.234,5022634],[1.926,4.062,.436,.21,1590618],[1.89,4.095,.457,.222,14651966],[1.824,4.145,.489,.222,16768647],[1.788,4.174,.513,.208,16772513],[1.738,4.204,.556,.186,5671835],[1.585,4.292,.63,.206,6007982],[1.474,4.424,.689,.209,7982276],[1.446,4.591,.709,.188,11790810],[1.488,4.737,.714,.151,14742751],[1.582,4.831,.706,.119,16774106],[1.692,4.876,.678,.081,16773083],[1.791,4.867,.646,.044,16768924],[1.835,4.844,.623,.01,16767634]],14,.92):e==="tide"?t.sweep([[2.115,3.876,.334,.139,1189702],[2.03,3.955,.383,.218,1130855],[1.978,4.009,.413,.232,2453142],[1.955,4.032,.425,.22,1459825],[1.9,4.089,.46,.209,2253722],[1.813,4.156,.507,.211,3315394],[1.792,4.17,.52,.197,1398658],[1.694,4.223,.578,.191,2591692],[1.629,4.245,.61,.184,5225170],[1.604,4.251,.622,.167,1536670],[1.49,4.269,.676,.155,3519441],[1.365,4.275,.726,.137,5625052],[1.24,4.29,.779,.12,8774621],[1.13,4.331,.837,.102,14741454],[1.042,4.394,.885,.079,16770221],[.984,4.478,.919,.051,16770998],[.95,4.571,.936,.021,16773066],[.944,4.618,.938,.003,16774104]]):(t.sweep([[2.115,3.876,.334,.139,5645339],[2.03,3.955,.383,.219,8339235],[1.973,4.011,.414,.231,13271098],[1.936,4.049,.435,.194,8076060],[1.83,4.144,.502,.182,10047268],[1.7,4.222,.576,.155,11361060],[1.547,4.253,.648,.13,12151598],[1.386,4.255,.715,.121,13072181],[1.26,4.27,.766,.114,13073207],[1.137,4.321,.816,.104,13863746],[1.03,4.402,.853,.084,14323776],[.96,4.517,.87,.065,15180886],[.919,4.646,.874,.036,16764788],[.9,4.712,.874,.004,16768664]],16,1,"bark"),t.sweep([[1.75,4.17,.55,.139,10375974],[1.732,4.295,.586,.101,11362346],[1.761,4.408,.62,.073,13334578],[1.751,4.54,.647,.047,14915400],[1.685,4.673,.687,.004,16767889]],9),t.sweep([[1.36,4.326,.729,.028,8804644],[1.36,4.42,.766,.02,6321962],[1.384,4.51,.79,.014,8099874]],6),ve(t,[1.36,4.41,.77],[1.537,4.796,.922],.041,.123)),t.build(!0)}function Lt(e){let t=[[[1.905,3.6,.45],[1.53,3.959,.855],[1.118,4.045,.969],[.795,3.845,1.056]],[[1.81,3.536,.54],[1.48,3.732,.769],[1.05,3.68,.791],[.879,3.458,.821]],[[1.78,3.442,.515],[1.419,3.51,.697],[1.114,3.323,.781],[1.043,3.005,.776]],[[1.747,3.306,.524],[1.503,3.303,.606],[1.307,3.082,.643],[1.259,2.735,.71]]],o=7,r=6,n=t.map(([i,s,c,m])=>new _e(new T(...i),new T(...s),new T(...c),new T(...m)));for(let[i,s]of n.entries()){let c=n[i+1];if(!c)break;let m=e.positions.length/3;for(let p=0;p<=r;p++){let d=p/r,u=4*d*(1-d);for(let l=0;l<=o;l++){let h=l/o,f=h-.169*u*h**3,a=s.getPoint(f).lerp(c.getPoint(f),d);a.z-=.043*u*h;let v=new E(480897).lerp(new E(6092508),h*h*(.61+.39*u));l===o&&v.lerp(new E(12517102),.55),e.add(a,v);let S=m+p*(o+1)+l;p&&l&&e.quad(S-o-2,S-o-1,S-1,S)}}}for(let[i,s]of n.entries()){let c=[];for(let m=0;m<=o;m++){let p=m/o,d=s.getPoint(p),u=new E(1131125).lerp(new E(4775658),p*p);c.push([d.x,d.y,d.z,.003+(.078-.011*i)*(1-p*p),u.getHex()])}e.sweep(c,8)}}function Ft(e){let t=new le;if(e==="steam")for(let[o,r,n,i,s]of[[1.87,3.56,.515,.16,1.04],[1.816,3.47,.501,-.171,.93],[1.763,3.34,.466,-.49,.78]]){let c=[[0,.062,1393495],[.28,.124,2253699],[.49,.171,5156024],[.66,.18,8181971],[.77,.158,11988952],[.882,.109,14874585],[.944,.056,16773582],[.96,.01,16772260]];t.sweep(c.map(([m,p,d])=>[o-m*s,r+i*m+.097*Math.sin(Math.PI*m),n+.292*m,s*p,d]),10,.52)}else e==="tide"?Lt(t):(ve(t,[1.706,3.293,.488],[1.074,2.871,.716],.132,.16),ve(t,[1.777,3.467,.497],[.916,3.364,.713],.194,.196),ve(t,[1.832,3.604,.524],[.81,3.862,.964],.148,.205));return t.build(!0)}function Rt(e,t,o){let r=new le,n=[],i=[],s=e.geometry.getAttribute("skinIndex"),c=e.geometry.getAttribute("skinWeight"),m=e.geometry.getAttribute("position"),p=[[3502,.86],[3015,1],[2586,1],[1905,.86],[1355,.63]];for(let[u,l]of p){let h=m.getX(u),f=m.getY(u);if(t==="steam"){if(u===3015||u===1905)continue;o.push(ft(r,h,f,l*1.55,u===3502?2.01:u===2586?1.64:1.5))}else if(t==="grove")ve(r,[h+.09,f-.134,0],[h-.604*l,f+.435*l,0],.118*l,.225*l);else{let[a,v,S]=t==="fire"?[9772579,15746077,16756283]:[931167,1674429,8781810],y=t==="fire"?.267:.515;r.sweep([[h+.04,f-.14,0,.123*l,a],[h,f-.028,0,.206*l,a],[h-.019*l,f+.089*l,0,.193*l,v],[h-.22*y*l,f+.206*l,0,.147*l,v],[h-.53*y*l,f+.323*l,0,.091*l,v],[h-y*l,f+.424*l,0,.005,S]],10,.51)}for(;n.length/4<r.positions.length/3;)for(let a=0;a<4;a++)n.push(s.getComponent(u,a)),i.push(c.getComponent(u,a))}let d=r.build();return d.setAttribute("skinIndex",new De(n,4)),d.setAttribute("skinWeight",new F(i,4)),d}function Et(e){let t=e.getAttribute("position"),o=[];for(let n=0;n<t.count;n++){let i=t.getX(n),s=t.getY(n),c=t.getZ(n);i>1&&i<2.197&&s>3.985&&Math.abs(c)>.151+.26*(s-4)&&o.push([n,i,s,c])}let r=!1;return n=>{if(n!==r){for(let[i,s,c,m]of o)n?t.setXYZ(i,1.95+.074*(s-1.95),4.038+.074*(c-4.038),Math.sign(m)*.388+.074*m):t.setXYZ(i,s,c,m);t.needsUpdate=!0,r=n}}}function dt(e){let t=e.getObjectByName("body"),o=e.getObjectByName("head");if(!(t instanceof oe)||!(o instanceof Ge))throw Error("Missing ornament bindings");e.updateWorldMatrix(!0,!0);let r=new $;r.matrixAutoUpdate=!1,r.matrix.copy(o.matrixWorld).invert().multiply(t.matrixWorld),o.add(r);let n=new ge({vertexColors:!0,roughness:.7,side:We}),i=new Map,s=Et(t.geometry),c=[],m=new T,p,d,u=(l,h)=>{let f=`${l}-${h}`,a=i.get(f);if(!a){if(l==="back"){let v=new oe(Rt(t,h,c),n);v.bind(t.skeleton,t.bindMatrix),v.frustumCulled=!1,t.add(v),a=v}else a=new X(l==="horns"?jt(h):Ft(h),n),l==="neck"&&(a.geometry.translate(-1.8,-3.45,0),a.position.set(1.8,3.45,0)),r.add(a);a.name=f,i.set(f,a)}return a.visible=!0,a};return{select(l){let{horns:h,neck:f,back:a}=l;if(!(p?.horns===h&&p.neck===f&&p.back===a)){for(let v of i.values())v.visible=!1;s(h!=="fire"),h!=="fire"&&u("horns",h),d=f==="fire"?void 0:u("neck",f),a!=="none"&&u("back",a),p={horns:h,neck:f,back:a}}},sources(l){let h=i.get("back-steam");if(h?.visible)for(let[f,a]of c.entries())h.getVertexPosition(a,m).applyMatrix4(h.matrixWorld),l(m,f)},pose(l){d&&(d.rotation.z=.019*Math.sin(l*2.9))},dispose(){s(!1);for(let l of i.values())l.removeFromParent(),l.geometry.dispose();i.clear(),r.removeFromParent(),n.dispose()}}}function It(){let e=new qe(1,8,6),t=e.getAttribute("position"),o=e.getIndex();if(!o)throw Error("Missing steam geometry");let r=[],n=[],i=[];for(let c=0;c<4;c++){let m=c===0?16:12;for(let p=0;p<m;p++){let d=r.length/3;for(let u=0;u<t.count;u++)r.push(t.getX(u),t.getY(u),t.getZ(u)),n.push(c,p/m,p%3-1);for(let u=0;u<o.count;u++)i.push(d+o.getX(u))}}e.dispose();let s=new q;return s.setAttribute("position",new F(r,3)),s.setAttribute("jet",new F(n,3)),s.setIndex(i),s}function ut(){let e=Array.from({length:4},()=>new T),t={tips:{value:e},flow:{value:new Te},pulse:{value:new Te},shape:{value:new Te}},o=new X(It(),new te({uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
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
    `}));return o.frustumCulled=!1,o.visible=!1,o.renderOrder=1,o.name="steam",{mist:o,tips:e,pose(r,n,i){let s=r.reduced||!r.motion,c=r.out<0?0:Math.min(1,r.out/.66),m=s||r.out<0?r.life:r.particles*.36*(1-c);o.visible=(n||i)&&m>0,t.flow.value.set(s?0:r.time*r.motion,r.wind,Number(n),Number(i)),t.pulse.value.set(r.power,r.shock,m,c),t.shape.value.set(r.size,r.intensity,r.reduced?0:r.particles,0)},dispose(){o.removeFromParent(),o.geometry.dispose(),o.material.dispose()}}}function Ot(){let e=[],t=[],o=[];function r(i,s,c){let m=new he(i.map(([l,h,,,f])=>new T(l,h,f)),!1,"catmullrom"),p=new he(i.map(([,,l,h,f])=>new T(l,h,f)),!1,"catmullrom"),d=(i.length-1)*2,u=e.length/3;for(let l=0;l<=d;l++){let h=m.getPoint(l/d),f=p.getPoint(l/d);for(let a=0;a<s;a++){let v=a*2*Math.PI/s,S=Math.cos(v),y=Math.sin(v),g=h.clone().lerp(f,.5+.5*S);if(g.z+=y*(f.x-h.x)*.45,e.push(g.x,g.y,g.z),c?t.push((g.x-.47)*1.61,(g.z+.059)*1.85):t.push(S,y),l>0){let k=u+(l-1)*s+a,b=u+(l-1)*s+(a+1)%s;o.push(k,k+s,b,b,k+s,b+s)}}}}r([[0,-.11,0,-.11,0],[-.135,0,.135,0,0],[-.092,.146,.319,.14,.03],[-.295,.285,.495,.225,.067],[-.435,.423,.566,.346,.109],[-.472,.617,.524,.447,.123],[-.384,.8,.499,.51,.101],[-.196,.941,.631,.568,.04],[.092,.988,.847,.706,-.016],[.235,1.095,.93,.925,-.097],[.256,1.24,.89,1.15,-.15],[.139,1.399,.772,1.342,-.13],[-.005,1.569,.55,1.48,-.068],[-.016,1.724,.236,1.59,.04],[.089,1.86,.191,1.771,.1],[.318,1.96,.318,1.96,.15]],14,!1),r([[-.04,.65,.12,.65,.02],[-.1,.9,.2,.98,0],[-.186,1.009,.072,1.13,-.02],[-.26,1.023,-.18,1.123,-.04],[-.38,.947,-.38,.947,-.06]],8,!0);let n=new q;return n.setIndex(o),n.setAttribute("position",new F(e,3)),n.setAttribute("surface",new F(t,2)),n}function Xt(){let e=[],t=[],o=[];for(let n=0;n<16;n++){let i=n*4;e.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0),o.push(n,n,n,n),t.push(i,i+1,i+2,i,i+2,i+3)}let r=new q;return r.setIndex(t),r.setAttribute("position",new F(e,3)),r.setAttribute("mote",new F(o,1)),r}var Ve=`
  uniform float seconds, motion, power, shock, wind, warmth, life, age, density;
 `,ht=`
  vec3 drift(vec3 p){
    float h=max(p.y,0.)*.51;
    float wave=seconds*5.1-7.8*h;
    float sway=motion*h;
    p.x+=sway*(.126*sin(wave)+.064*sin(1.24*wave+.8)) - wind*h*(.64+.43*h);
    p.z+=sway*(.15*cos(.83*wave)-.06*sin(1.47*wave));
    p.y+=sway*(.071*sin(wave*.78)+.036*cos(1.47*wave));
    return p;
  }
`;function gt(){let e=new $,t={seconds:{value:0},motion:{value:0},power:{value:0},shock:{value:0},wind:{value:0},warmth:{value:0},life:{value:0},age:{value:0},density:{value:0}},o=new X(Ot(),new te({uniforms:t,toneMapped:!1,vertexShader:Ve+ht+`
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
    `,fragmentShader:Ve+`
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
    `})),r=new X(Xt(),new te({uniforms:t,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:Ve+ht+`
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
    `}));o.frustumCulled=r.frustumCulled=!1,o.name="flame",r.name="cinders",e.add(o,r);function n(s){let c=s.reduced,m=s.life;t.seconds.value=c||!s.motion?0:s.time,t.motion.value=c?0:s.motion,t.power.value=s.power,t.shock.value=s.shock,t.wind.value=s.wind,t.life.value=m,t.age.value=s.out,t.warmth.value=s.intensity,t.density.value=c?0:s.particles,e.scale.setScalar(s.size);let p=Math.sqrt(m)*(1+.1*s.power+.09*s.shock);o.scale.set(p,m*(.93+.17*s.power-.19*s.shock),p),o.visible=m>0,r.visible=m>0||!c&&s.particles>0&&s.out>=0&&s.out<1.27,e.visible=o.visible||r.visible}function i(){e.removeFromParent();for(let s of[o,r])s.geometry.dispose(),s.material.dispose()}return{root:e,pose:n,dispose:i}}function vt(e,t){let o=e.clone(),r=o.getIndex();if(!r||t<0)throw Error("Missing tail");let n=o.getAttribute("position"),i=o.getAttribute("normal"),s=o.getAttribute("skinIndex"),c=o.getAttribute("skinWeight"),m=o.getAttribute("uv"),p=g=>n.getX(g)<-1.2&&n.getY(g)>2.6&&Math.abs(n.getZ(g))<.7,d=[],u=[];for(let g=0;g<r.count;g+=3){let k=r.getX(g),b=r.getX(g+1),x=r.getX(g+2);(p(k)||p(b)||p(x)?d:u).push(k,b,x)}let l=new Set(u),h=new Set(d.filter(g=>!l.has(g))).values(),f=[];for(let g=0;g<d.length;g++){let k=d[g],b=d[g%3===2?g-2:g+1];k!==void 0&&b!==void 0&&l.has(k)&&l.has(b)&&f.push([k,b])}if(d.length!==774*3||f.length!==12)throw Error("Tail seam does not match this rig");let a=new T;for(let[g]of f)a.add(new T().fromBufferAttribute(n,g));a.divideScalar(f.length);let v=new T(.46,1,0).normalize(),S=new Map;function y(g,k){if(!k)return g;let b=4*g+k,x=S.get(b);if(x!==void 0)return x;let A=h.next();if(A.done)throw Error("Missing cap vertex");let C=A.value,R=k*Math.PI/6,P=new T().fromBufferAttribute(n,g).sub(a),z=P.clone().multiplyScalar(Math.cos(R)).add(a).addScaledVector(v,.19*Math.sin(R));n.setXYZ(C,z.x,z.y,z.z);let j=P.normalize().lerp(v,k/3).normalize();i.setXYZ(C,j.x,j.y,j.z),m.setXY(C,m.getX(g),m.getY(g)),s.setXYZW(C,t,0,0,0),c.setXYZW(C,1,0,0,0);for(let N of o.morphAttributes.position??[])N.setXYZ(C,0,0,0);return S.set(b,C),C}for(let[g,k]of f)for(let b=0;b<3;b++){let x=y(g,b),A=y(k,b),C=y(g,b+1);u.push(x,A,C),b<2&&u.push(C,A,y(k,b+1))}return o.setIndex(u),{geometry:o,anchor:a.addScaledVector(v,.085)}}function bt(e){let t=[],o=[],r=[],n=new E(e?13167925:5831423),i=new E(e?2254632:28588),s=new E(e?16772471:11730934),c=12,m=16;for(let d of[1,-1]){let u=new he((e?[[0,-.08,0],[0,.35,0],[.21,.75,.02],[.66,1.03,.06],[.99,1.08,.13]]:d===1?[[0,-.09,0],[.16,.38,0],[.21,.84,.06],[.18,1.32,.07],[.55,1.65,-.03]]:[[0,-.09,0],[-.09,.36,0],[-.43,.6,-.05],[-.76,.86,-.09],[-.84,1.37,-.04]]).map(([h=0,f=0,a=0])=>new T(e?d*h:h,f*(e&&d===-1?.78:1),e?d*a:a))),l=t.length/3;for(let h=0;h<=m;h++){let f=h/m,a=Math.sin(Math.PI*H.clamp((f-.25)/.75,0,1)),v=e?.09*(1-f)+.27*a**.74:.155*(1-f)+.325*Math.sin(Math.PI*f**.78)**1.27,S=u.getPoint(f),y=u.getTangent(f),g=new T(-y.y,y.x,0).normalize().applyAxisAngle(y,d*(.48-f*.83)),k=g.clone().cross(y);for(let b=0;b<c;b++){let x=2*Math.PI*b/c,A=Math.cos(x),C=Math.sin(x),R=b===3||b===9,P=S.clone().addScaledVector(g,v*A).addScaledVector(k,v*C*(.38+(R?.15:0))),z=i.clone().lerp(n,Math.min(1,f*.89+Math.max(0,C)*.17));R?z.lerp(s,e?.89:.41):e||z.lerp(n,.38*Math.abs(A)),t.push(P.x,P.y,P.z),o.push(z.r,z.g,z.b);let j=l+h*c+b,N=l+h*c+(b+1)%c;h<m&&r.push(j,j+c,N,N,j+c,N+c)}}}let p=new q;return p.setAttribute("position",new F(t,3)),p.setAttribute("color",new F(o,3)),p.setIndex(r),p.computeVertexNormals(),new X(p,new ge({vertexColors:!0,roughness:.64}))}function xt(){let e=new $,t=gt(),o=bt(!0),r=bt(!1),n=new X(pt(),new ge({vertexColors:!0,roughness:.46}));e.add(t.root,o,r,n);function i(s,c,m){if(t.root.visible=s==="fire",o.visible=s==="grove",n.visible=s==="steam",r.visible=s==="tide",s==="fire")t.pose(c);else if(s!=="bare"){let p=s==="grove"?o:s==="steam"?n:r,d=c.reduced?0:c.motion*(1-m);p.rotation.set(.13*d*Math.sin(2*c.time),0,.13*d*Math.sin(3*c.time)+.35*c.wind+.51*m+.21*c.shock),p.scale.setScalar(c.size)}}return{root:e,pose:i,source(s){return n.localToWorld(s.set(-.13,.5,0))},dispose(){t.dispose();for(let s of[o,r,n])s.geometry.dispose(),s.material.dispose()}}}function Wt(e){let t={value:new E},o={value:new T},r={value:0},n={value:0},i={value:0},s=e.onBeforeCompile,c=e.customProgramCacheKey();return e.customProgramCacheKey=()=>`${c}-species`,e.onBeforeCompile=(m,p)=>{s.call(e,m,p),Object.assign(m.uniforms,{ink:t,flame:o,warmth:r,mineral:n,heat:i}),m.vertexShader=`attribute float wingMask; varying float fin; varying vec3 spot,rest;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
rest=position; fin=wingMask; spot=(modelMatrix*vec4(transformed,1.)).xyz;`),m.fragmentShader=`varying float fin; varying vec3 spot,rest; uniform vec3 ink, flame; uniform float warmth, mineral, heat;
`+m.fragmentShader.replace("#include <color_fragment>",`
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
      `)},{ink:t,flame:o,warmth:r,mineral:n,heat:i}}function ze(e){let t=et(e.scene),o=new $;o.add(t),t.updateMatrixWorld(!0);let r=t.getObjectByName("body"),n=t.getObjectByName("head");if(!(r instanceof oe)||!n)throw Error("Missing body or head");let i=r.skeleton,s=i.bones.findIndex(M=>M.name==="tail5"),c=i.bones[s];if(!c)throw Error("Missing joint");let{geometry:m,anchor:p}=vt(r.geometry,s),d=m.getAttribute("skinIndex"),u=m.getAttribute("skinWeight"),l=new Ne(new Float32Array(d.count),1);for(let M=0;M<d.count;M++){let O=0;for(let L=0;L<4;L++)i.bones[d.getComponent(M,L)]?.name.startsWith("wing")&&(O+=u.getComponent(M,L));l.setX(M,O)}m.setAttribute("wingMask",l),r.geometry=m;let h=c.worldToLocal(r.localToWorld(p)),f=r.material.clone();r.material=f;let a=Je(!0,!0);if(!e.eyes||!("center"in e.eyes))throw Error("Missing eye calibration");Qe(f,e.eyes,a.amount,a.look);let v=Wt(f),S=f.roughness,y=dt(t),g=nt(t,e.clips),k=st(t,e.clips),b=at(t,e.clips),x=xt();o.add(x.root);let A=ut();o.add(A.mist);let C=(M,O)=>{let L=A.tips[O+1];L&&o.worldToLocal(L.copy(M))},R=new T,P=new X(new Ue(6.95,1.06),new te({transparent:!0,depthWrite:!1,uniforms:{weight:{value:1}},vertexShader:"varying vec2 p; void main(){p=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p; uniform float weight; void main(){gl_FragColor=vec4(.037,.129,.248,weight*.38*(1.-smoothstep(.05,1.,length(p))));}"}));P.position.set(0,-.23,-.9),P.renderOrder=-2,o.add(P);let z=new Map(e.clips.map(M=>[M.name,M.duration])),j=new T;return{parent:o,pose:(M,O)=>{let{t:L,air:Q,lift:D,strike:U,receive:pe,fall:de,rise:Fe,strength:Bt,moving:Re,reaction:ue,element:ee,combat:_}=mt(M,O),{action:ye}=O;y.select(M),v.ink.value.setHex(M.coat==="fire"?0:M.coat==="tide"?1476825:8168754),v.mineral.value=M.coat==="steam"?1:M.coat==="fire-steam"?2:0,v.heat.value=ee.life*(.33+.64*ee.power),f.roughness=v.mineral.value===1?.47:S;let Ee=Q?"hover":"idle",ie=L,ae=0;Re&&(ie-=be),U&&(ie-=_.actionSeconds+_.hold),pe&&(ie-=_.hitAt+(_.hit?_.hold+_.recoverySeconds:0)),Fe&&(ie-=1.32);let Ie=H.euclideanModulo((ye==="sleep"?.25:1)*ie/(z.get(Ee)??1),1);a.pose(Ee,Ie),Re&&L<be?(t.rotation.set(0,0,0),t.position.set(0,0,0),g.pose(ye==="land"?"landing":"takeoff",L/be)):U&&ie<0?ae=k.sample(_.attack,Q,_.power,_.strike):Fe&&ue>0||pe&&_.hit&&(de||ue<1)?ae=b.sample(Q,Bt,de,ue):b.rest(Q,Ie),ye==="sleep"&&(ae=1),ye==="weak"&&(ae=.38),a.amount.value=Math.max(a.amount.value,ae),a.look?.value.multiplyScalar(1-ae);let Oe=de?H.smoothstep(ue,0,1):0;y.pose(O.reduced?0:de?Math.min(L,2)*(1-Oe):L),o.updateMatrixWorld(!0),x.root.position.copy(h).applyMatrix4(c.matrixWorld),v.flame.value.copy(x.root.position),o.worldToLocal(x.root.position),x.pose(M.tail,ee,Oe),A.pose(ee,M.back==="steam",M.tail==="steam"),A.mist.visible&&(M.back==="steam"&&y.sources(C),M.tail==="steam"&&A.tips[0]?.copy(o.worldToLocal(x.source(R)))),v.warmth.value=M.tail==="fire"?ee.intensity*ee.life*(.35+.18*ee.power):0;let Xe=P.material.uniforms.weight;Xe&&(Xe.value=1-.61*(Q&&de?1-H.smoothstep(ue,0,ot):D)),P.position.x=t.position.x,O.view==="tail"?j.copy(v.flame.value).y+=.73:n.getWorldPosition(j)},focus:j,dispose(){y.dispose(),g.dispose(),k.dispose(),b.dispose(),x.dispose(),A.dispose(),m.dispose(),i.dispose(),f.dispose(),P.geometry.dispose(),P.material.dispose(),o.removeFromParent()}}}async function wt(e){let t=PACKED[0];if(!t)throw Error("Missing model");let o=Uint8Array.from(atob(t.glb),f=>f.charCodeAt(0)),r=await tt(o.buffer,t.walkSpeed,t.eyes);rt(r.clips.map(f=>f.name));let n=new Ye,i=new Ze(-1,1,1,-1,.01,100),s=new Ke({canvas:e,antialias:!0,alpha:!0}),c=new Me(16772827,2.34),m=new Me(16770223,1.6),p=new Me(14808575,.89);c.position.set(2,7,6),m.position.set(-2,4,-5),p.position.set(-6,3,4),n.add(new $e(16775407,12175606,1.92),c,m,p);let d=ze(r);n.add(d.parent);let u=[d],l=new T;function h(f,a){let v=Math.max(1,e.clientWidth),S=Math.max(1,e.clientHeight),y=Math.min(window.devicePixelRatio||1,2,Math.sqrt(18e5/(v*S))),g=Math.max(1,Math.round(v*y)),k=Math.max(1,Math.round(S*y));(e.width!==g||e.height!==k)&&s.setSize(g,k,!1);let b=a.view==="team",x=Math.max(0,f.size-1),A=x*3.5;for(;b&&u.length<6;){let D=ze(r);u.push(D),n.add(D.parent)}for(let[D,U]of u.entries()){if(U.parent.visible=b||!D,!U.parent.visible)continue;let pe=D%2===1;U.parent.position.set(b?pe?4.23:-4.23:0,D<2?0:D<=3?7.85+A:-6.1-x,0),U.parent.rotation.y=b?pe?Math.PI+.23:-.23:0,U.parent.updateMatrixWorld(!0),U.pose(f,D===0?a:{...a,action:"idle",time:a.time+D*.91})}let C=a.view==="back",R=a.action==="hover"||a.action==="takeoff"||a.action==="land"||a.air&&["dash","wingBash","hit","defeat","weak"].includes(a.action),P=a.action==="dash"||a.action==="wingBash",z=P?10:8,j=R?P?9.8:8.4:P?7.6:6.15;l.set(P?.79:0,R?P?4.04:3.34:P?3:2.36,0),a.action==="hit"&&(z=9),(a.action==="defeat"||a.action==="revive")&&(z=9.7,l.x=-.55),a.view==="head"||a.view==="tail"?(l.copy(d.focus),a.view==="head"&&l.add(new T(.15,.22,0)),z=a.view==="head"?3.65:3.75,j=a.view==="tail"&&P?4.25:3.65):b?(z=18.8,j=20.82+A+x*2,l.set(0,3.48+A*.5,0)):C&&(l.set(P?.8:l.x,R?2.99:2.25,0),z=Math.max(z,8.5),j=R?10:7.45),!b&&a.view!=="head"&&f.tail!=="bare"&&(j+=2.38*x,l.y+=.82*x,z+=1.7*x);let N=Math.max(j,z*k/g)/2;i.top=N,i.bottom=-N,i.right=N*g/k,i.left=-i.right;let M=Number.isFinite(a.angle)?a.angle:0,O=b?0:M-(C?.67:0);i.position.set(Math.sin(O)*24,C?16:b?1.2:2.5,Math.cos(O)*24).add(l),i.lookAt(l),i.updateProjectionMatrix(),s.render(n,i);let{calls:L,triangles:Q}=s.info.render;return{calls:L,triangles:Q}}return{render:h,dispose(){for(let f of u)f.dispose();r.scene.traverse(f=>{if(!(f instanceof oe))return;let a=f.material;a.map?.dispose(),a.map?.image?.close?.(),a.dispose(),f.geometry.dispose(),f.skeleton.dispose()}),s.dispose()}}}var me=["fire","tide","grove","steam"],Se=[...me,"fire-steam"],yt="classic-adult-base@8";function Z(e){return e==="fire-steam"?{...Z("steam"),coat:e,horns:"fire",tail:"fire"}:{version:1,base:yt,coat:e,horns:e,neck:e,back:e==="fire"?"none":e,tail:e,size:1,intensity:.8,motion:.75,particles:.65}}var Be=4096;function Ae(e){let t=()=>Error("Velg en gyldig Classic-oppskrift fra denne versjonen.");if(e.length>Be)throw t();let o;try{o=JSON.parse(e)}catch{throw t()}let r=Z("fire");if(!o||typeof o!="object"||Array.isArray(o)||Object.keys(o).length!==Object.keys(r).length||!Object.keys(r).every(s=>Object.hasOwn(o,s)))throw t();let n=o,i=(s,c=0,m=1)=>Number.isFinite(s)&&s>=c&&s<=m;if(n.version!==1||n.base!==yt||!Se.includes(n.coat)||![n.horns,n.neck].every(s=>me.includes(s))||n.back!=="none"&&!me.includes(n.back)||n.tail!=="bare"&&!me.includes(n.tail)||!i(n.size,.55,1.4)||![n.intensity,n.motion,n.particles].every(s=>i(s)))throw t();return n}function V(e){let t=document.getElementById(e);if(!t)throw Error(`Missing ${e}`);return t}var G=e=>V(e),W=e=>V(e),re=e=>document.querySelectorAll(`[data-${e}]`),K=V("dragon"),kt={idle:"Hvile",takeoff:"Ta av",hover:"Sveve",land:"Lande",sleep:"D\xF8se",dash:"Dash",wingBash:"Vingeslag",hit:"Skade",weak:"Lite liv",defeat:"Nederlag",revive:"Reis opp"},Ce=["coat","horns","neck","back","tail"],Tt=["size","intensity","motion","particles","strength"],Mt={steam:"Damp","fire-steam":"Ild + Damp",fire:"Ild",tide:"Vann",grove:"Natur",bare:"Bar",none:"Ingen"},je=new Set(["dash","wingBash","hit","weak","defeat"]),Le="dragon-isles:creator:classic:8:1",B=Z("fire"),w={...ce,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches},fe="parts",se=w.reduced,ne=!0,St;function xo(e,t,o){e==="elements"?(fe="parts",B=t?Ae(t):Z("fire-steam"),Le="dragon-isles:creator:classic:8:elements:1",V("element-switch").hidden=!1,V("creator-heading").hidden=!0,V("presets").hidden=!0,V("slot-note").textContent="Lagring her er adskilt fra Deler og Effekter. Bruk JSON for \xE5 flytte utkastet."):(t&&(B=Ae(t)),fe=e),St=o,I()}var Nt=()=>se?"Spill":"Pause";function At(){let e=Math.min(6,w.time);W("time").value=String(Math.round(e*100)),Ct("time",`${e.toFixed(2).replace(".",",")} s`)}function Ct(e,t){let o=document.querySelector(`output[for="${e}"]`);o&&o.textContent!==t&&(o.textContent=t)}function I(){St?.(JSON.stringify(B));let{view:e,action:t}=w;for(let i of document.querySelectorAll(".panel"))i.hidden=i.id!==fe;let o=(i,s)=>{for(let c of re(i))c.setAttribute("aria-pressed",String(c.dataset[i]===s))};o("tab",fe),o("view",e),o("tip",B.tail),o("action",t);let r=Se.find(i=>{let s=Z(i);return Ce.every(c=>B[c]===s[c])})??"";o("theme",r),o("look",r);for(let i of Ce)G(i).value=B[i];G("action").value=t,G("air").disabled=!je.has(t),G("air").value=(je.has(t)?w.air:["hover","land"].includes(t))?"air":"floor",V("badge").textContent=(e==="team"?"Midt til venstre \xB7 ":"")+kt[t],V("pause").textContent=Nt(),V("reset").disabled=e==="team",W("reduced").checked=w.reduced;let n=B.tail==="steam"||B.back==="steam";for(let i of Tt){let s=W(i);s.value=String(Math.round((i==="strength"?w.strength:B[i])*100)),Ct(i,`${s.value} %`),s.disabled=i==="strength"?!je.has(t)&&t!=="revive"||t==="weak":B.tail==="bare"&&(i==="size"||!n)||!n&&B.tail!=="fire"&&(i==="particles"||i==="intensity")||w.reduced&&(i==="particles"||i==="motion")}V("intensity-label").textContent=n?"Styrke":"Gl\xF8d",V("live").textContent=n?"Dampen f\xF8lger pusten og \xF8ker ved angrep. Ved nederlag d\xF8r skyene ut og skallet blir igjen.":B.tail==="fire"?"Flammen f\xF8lger dragen. Ved nederlag d\xF8r den ut i gl\xF8r og r\xF8yk.":"Gl\xF8d og partikler h\xF8rer til flammen. Finner og blad f\xF8lger halen ogs\xE5 etter et fall.",V("context").textContent=t==="dash"||t==="wingBash"?"Kraft styrer uttrykket i angrepet, uavhengig av skade.":t==="hit"?"Kraft angir andel av maks liv i dette treffet. Dragen overlever.":t==="defeat"?"Ogs\xE5 et svakt treff kan ta siste liv. Dragen blir liggende.":"Dra i tidslinjen for \xE5 se de f\xF8rste seks sekundene bilde for bilde.",V("summary").textContent=Ce.map(i=>`${G(i).labels?.[0]?.firstChild?.textContent} \xB7 ${Mt[B[i]]}`).join("   /   "),At(),ne=!0}function Pe(e){w.action=e,(e==="hover"||e==="takeoff")&&(w.air=!0),(e==="land"||e==="idle"||e==="revive"||e==="sleep")&&(w.air=!1),w.time=0,se=!1,I()}function Pt(e){B=e,w.view="body",w.angle=ce.angle,w.time=0,w.air=!1,w.action="idle",I()}for(let e of Ce){let t=G(e);for(let o of e==="coat"?Se:me)t.add(new Option(Mt[o],o));e==="tail"&&t.add(new Option("Bar","bare")),e==="back"&&t.add(new Option("Ingen","none")),t.onchange=()=>{B={...B,[e]:t.value},w.view!=="team"&&(w.view=e==="neck"||e==="horns"?"head":e==="coat"?"body":e),I()}}for(let e of Tt)W(e).oninput=()=>{let t=Number(W(e).value)/100;e==="strength"?w.strength=t:B[e]=t,I()};for(let e of lt)G("action").add(new Option(kt[e],e));G("action").onchange=()=>Pe(G("action").value);G("air").onchange=()=>{w.air=G("air").value==="air",Pe(w.action)};for(let e of re("tab"))e.onclick=()=>{fe=e.dataset.tab??"parts",I()};for(let e of re("action"))e.onclick=()=>Pe(e.dataset.action);for(let e of re("theme"))e.onclick=()=>Pt(Z(e.dataset.theme));for(let e of re("look"))e.onclick=()=>{B=Z(e.dataset.look),I()};for(let e of re("tip"))e.onclick=()=>{B.tail=e.dataset.tip,I()};for(let e of re("view"))e.onclick=()=>{w.view=e.dataset.view,w.angle=ce.angle,I()};W("time").oninput=()=>{se=!0,w.time=Number(W("time").value)/100,I()};W("reduced").onchange=()=>{w.reduced=W("reduced").checked,I()};V("pause").onclick=()=>{se=!se,I()};V("reset").onclick=()=>{w.angle=ce.angle,ne=!0};V("replay").onclick=()=>Pe(w.action);var we;K.onpointerdown=e=>{!e.isPrimary||w.view==="team"||(K.setPointerCapture(e.pointerId),we=e.clientX)};K.onpointermove=e=>{we===void 0||!e.isPrimary||(w.angle-=(e.clientX-we)*6/K.clientWidth,we=e.clientX,ne=!0)};K.onlostpointercapture=()=>{we=void 0};K.onkeydown=e=>{e.key!=="ArrowLeft"&&e.key!=="ArrowRight"||(e.preventDefault(),w.angle+=e.key==="ArrowLeft"?.18:-.18,ne=!0)};var J=e=>{V("message").textContent=e},Vt=()=>JSON.stringify(B,null,2);V("remember").onclick=()=>{try{localStorage.setItem(Le,Vt()),J("Lagret i denne nettleseren.")}catch{J("Lokal lagring er sperret her. Bruk JSON.")}};function zt(e){try{Pt(Ae(e)),J("Oppskriften er \xE5pnet.")}catch{J("Ugyldig Classic-oppskrift. Valgene er beholdt.")}}V("restore").onclick=()=>{try{let e=localStorage.getItem(Le);e?zt(e):J("Ingen oppskrift lagret her enn\xE5.")}catch{J("Lokal lagring er sperret her. Bruk JSON.")}};V("export").onclick=()=>{let e=URL.createObjectURL(new Blob([Vt()],{type:"application/json"})),t=document.createElement("a");t.href=e,t.download=`Classic-${B.coat}.json`,document.body.append(t),t.click(),t.remove(),window.setTimeout(()=>URL.revokeObjectURL(e),3e4)};W("import").onchange=async()=>{let e=W("import").files?.[0];if(e){if(W("import").value="",e.size>Be)return J("Velg en Classic-oppskrift under 4 kB.");try{zt(await e.text())}catch{J("Fikk ikke lest oppskriften.")}}};async function Dt(){I();let e=await wt(K),t=new ResizeObserver(()=>{ne=!0});t.observe(K);let o=performance.now();function r(n){se||(w.time+=Math.max(0,Math.min(.1,(n-o)/1e3))),o=n,(!se||ne)&&(e.render(B,w),fe==="moves"&&At(),ne=!1),requestAnimationFrame(r)}r(o),V("notice").hidden=!0,window.addEventListener("pagehide",n=>{n.persisted||(t.disconnect(),e.dispose())})}Dt().catch(()=>{V("notice").textContent="Visningen krever WebGL 2. \xC5pne HTML-filen i en nettleser som st\xF8tter 3D."});export{xo as inStudio};
