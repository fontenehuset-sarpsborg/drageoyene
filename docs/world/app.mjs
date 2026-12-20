var et=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Xm=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function pu(n,e){return(n%e+e)%e}function Zm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function qm(n,e,t){return n!==e?(t-n)/(e-n):0}function co(n,e,t){return(1-t)*n+t*e}function Qm(n,e,t,i){return co(n,e,1-Math.exp(-t*i))}function Ym(n,e=1){return e-Math.abs(pu(n,e*2)-e)}function Jm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $m(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Km(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jm(n,e){return n+Math.random()*(e-n)}function e0(n){return n*(.5-Math.random())}function t0(n){n!==void 0&&(Nh=n);let e=Nh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n0(n){return n*lo}function i0(n){return n*Ts}function r0(n){return(n&n-1)===0&&n!==0}function s0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function o0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function a0(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),h=o((e-i)/2),d=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*f,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ms(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function gu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gf(){let n=po("canvas");return n.style.display="block",n}function As(n){n in Oh||(Oh[n]=!0,console.warn(n))}function Wf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function l0(){let n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),n}function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Sc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Tr.fromArray(n,s);let a=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),u=i.dot(Tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function Fc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function b0(n,e,t,i,r,s,o,a){let c;if(e.side===en?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ui,a),c===null)return null;ua.copy(a),ua.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:n}}function ha(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,oa),n.getVertexPosition(c,aa),n.getVertexPosition(l,la);let u=b0(n,e,t,i,oa,aa,la,Kh);if(u){let f=new F;ji.getBarycoord(Kh,oa,aa,la,f),r&&(u.uv=ji.getInterpolatedAttribute(r,a,c,l,f,new nt)),s&&(u.uv1=ji.getInterpolatedAttribute(s,a,c,l,f,new nt)),o&&(u.normal=ji.getInterpolatedAttribute(o,a,c,l,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new F,materialIndex:0};ji.getNormal(oa,aa,la,h.normal),u.face=h,u.barycoord=f}return u}function Fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Qt(n){let e={};for(let t=0;t<n.length;t++){let i=Fr(n[t]);for(let r in i)e[r]=i[r]}return e}function M0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}function yu(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+f)+(c-a)/f;h*=u,d*=u,r(o,a,h,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function R0(n,e){let t=1-n;return t*t*t*e}function L0(n,e){let t=1-n;return 3*t*t*n*e}function P0(n,e){return 3*(1-n)*n*n*e}function I0(n,e){return n*n*n*e}function Gc(n,e,t,i,r){return R0(n,e)+L0(n,t)+P0(n,i)+I0(n,r)}function pa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function D0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bu(n,e,t,i){let r=H0(i);switch(t){case au:return n*e;case cu:return n*e/r.components*r.byteLength;case Ka:return n*e/r.components*r.byteLength;case uu:return n*e*2/r.components*r.byteLength;case ja:return n*e*2/r.components*r.byteLength;case lu:return n*e*3/r.components*r.byteLength;case Dn:return n*e*4/r.components*r.byteLength;case el:return n*e*4/r.components*r.byteLength;case Ro:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Po:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:case rl:return Math.max(n,16)*Math.max(e,8)/4;case tl:case il:return Math.max(n,8)*Math.max(e,8)/2;case sl:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Sl:case wl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function H0(n){switch(n){case xi:case iu:return{byteLength:1,components:1};case Ds:case ru:case ks:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case or:case Ya:case yi:return{byteLength:4,components:1};case su:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var tf,Jc,nf,$c,rf,mi,Ui,en,ct,jn,Rr,Kc,jc,eu,sf,tr,of,af,lf,cf,uf,hf,ff,df,ga,xa,pf,mf,gf,xf,yf,_f,vf,bf,Mf,Oa,za,Va,Lr,Ha,Ga,Wa,Xa,tu,Sf,wf,Bi,Tf,Af,Ef,Cf,Rf,Lf,Pf,nu,kr,Ur,Za,qa,Eo,ya,er,_a,Pn,If,Co,Jn,Qa,gi,xi,iu,ru,Ds,Ya,or,yi,ks,Ja,$a,Us,su,ou,au,lu,Dn,ws,Fs,cu,Ka,uu,ja,el,Ro,Lo,Po,Io,tl,nl,il,rl,sl,ol,al,ll,cl,ul,hl,fl,dl,pl,ml,gl,xl,yl,_l,vl,bl,Ml,Sl,wl,Tl,Al,El,Cl,uo,va,ma,Wc,Xc,Zc,Df,kf,hu,Uf,Oi,Mn,Pr,ho,lt,Cr,qc,Ff,Nf,Bf,fu,Of,zf,Vf,Hf,Qc,du,Yn,fo,Fi,Zt,Nh,lo,Ts,mu,nt,Ni,F,_c,Bh,ze,vc,Oh,zh,Vh,tt,us,ba,c0,Es,u0,Mc,Sn,vt,Ma,In,mo,Sa,nr,Ri,Zn,Jo,hs,fs,ds,qi,Qi,wr,ro,$o,Ko,Tr,h0,so,wc,Cs,Li,Tc,jo,Yi,Ac,ea,Ec,wa,Tt,ps,qn,f0,d0,Ji,ta,vn,Hh,Gh,$n,go,p0,Wh,ms,Pi,na,oo,m0,g0,Xh,Zh,qh,Qh,x0,gs,Cc,Ot,Qn,Ii,Rc,Di,xs,ys,Yh,Lc,Pc,Ic,Dc,kc,Uc,ji,Xf,$i,ia,ne,qt,y0,ir,Kn,Pt,ra,_0,It,xo,yo,Ye,v0,Ln,Nc,_s,bn,ao,Bt,mt,Jh,Ar,sa,$h,oa,aa,la,Bc,ca,Kh,ua,$e,Rs,Zf,S0,w0,jt,_o,Ki,jh,ef,fn,vs,bs,Ta,vo,Aa,Ct,T0,Ls,bo,Oc,A0,E0,pi,Er,C0,fa,Mo,So,wo,To,da,zc,Vc,Hc,Dt,Ps,Ir,Wt,Ea,Ca,Dr,Ra,La,Pa,wn,rr,Ia,Da,ka,Ao,sr,Ua,Fa,qf,Na,Is,Ba,_u,k0,vu,U0,F0,N0,B0,O0,z0,V0,Yc,pt,R2,Mu=et(()=>{tf=0,Jc=1,nf=2,$c=1,rf=2,mi=3,Ui=0,en=1,ct=2,jn=0,Rr=1,Kc=2,jc=3,eu=4,sf=5,tr=100,of=101,af=102,lf=103,cf=104,uf=200,hf=201,ff=202,df=203,ga=204,xa=205,pf=206,mf=207,gf=208,xf=209,yf=210,_f=211,vf=212,bf=213,Mf=214,Oa=0,za=1,Va=2,Lr=3,Ha=4,Ga=5,Wa=6,Xa=7,tu=0,Sf=1,wf=2,Bi=0,Tf=1,Af=2,Ef=3,Cf=4,Rf=5,Lf=6,Pf=7,nu=300,kr=301,Ur=302,Za=303,qa=304,Eo=306,ya=1e3,er=1001,_a=1002,Pn=1003,If=1004,Co=1005,Jn=1006,Qa=1007,gi=1008,xi=1009,iu=1010,ru=1011,Ds=1012,Ya=1013,or=1014,yi=1015,ks=1016,Ja=1017,$a=1018,Us=1020,su=35902,ou=35899,au=1021,lu=1022,Dn=1023,ws=1026,Fs=1027,cu=1028,Ka=1029,uu=1030,ja=1031,el=1033,Ro=33776,Lo=33777,Po=33778,Io=33779,tl=35840,nl=35841,il=35842,rl=35843,sl=36196,ol=37492,al=37496,ll=37808,cl=37809,ul=37810,hl=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,yl=37818,_l=37819,vl=37820,bl=37821,Ml=36492,Sl=36494,wl=36495,Tl=36283,Al=36284,El=36285,Cl=36286,uo=2300,va=2301,ma=2302,Wc=2400,Xc=2401,Zc=2402,Df=3200,kf=3201,hu=0,Uf=1,Oi="",Mn="srgb",Pr="srgb-linear",ho="linear",lt="srgb",Cr=7680,qc=519,Ff=512,Nf=513,Bf=514,fu=515,Of=516,zf=517,Vf=518,Hf=519,Qc=35044,du="300 es",Yn=2e3,fo=2001,Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,lo=Math.PI/180,Ts=180/Math.PI;mu={DEG2RAD:lo,RAD2DEG:Ts,generateUUID:Ns,clamp:Ze,euclideanModulo:pu,mapLinear:Zm,inverseLerp:qm,lerp:co,damp:Qm,pingpong:Ym,smoothstep:Jm,smootherstep:$m,randInt:Km,randFloat:jm,randFloatSpread:e0,seededRandom:t0,degToRad:n0,radToDeg:i0,isPowerOfTwo:r0,ceilPowerOfTwo:s0,floorPowerOfTwo:o0,setQuaternionFromProperEuler:a0,normalize:Kt,denormalize:Ms},nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==h||l!==d||u!==g){let m=1-a,p=c*h+l*d+u*g+f*x,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let S=Math.sqrt(M),T=Math.atan2(S,p*b);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}let v=a*b;if(c=c*m+h*v,l=l*m+d*v,u=u*m+g*v,f=f*m+x*v,m===1-a){let S=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=S,l*=S,u*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=s[o],h=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*d-l*h,e[t+1]=c*g+u*h+l*f-a*d,e[t+2]=l*g+u*d+a*h-c*f,e[t+3]=u*g-a*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),f=a(s/2),h=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"YXZ":this._x=h*u*f+l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"ZXY":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f-h*d*g;break;case"ZYX":this._x=h*u*f-l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f+h*d*g;break;case"YZX":this._x=h*u*f+l*d*g,this._y=l*d*f+h*u*g,this._z=l*u*g-h*d*f,this._w=l*u*f-h*d*g;break;case"XZY":this._x=h*u*f-l*d*g,this._y=l*d*f-h*u*g,this._z=l*u*g+h*d*f,this._w=l*u*f+h*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*u,this.y=i+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _c.copy(this).projectOnVector(e),this.sub(_c)}reflect(e){return this.sub(_c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new F,Bh=new Ni,ze=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],h=i[2],d=i[5],g=i[8],x=r[0],m=r[3],p=r[6],b=r[1],M=r[4],v=r[7],S=r[2],T=r[5],C=r[8];return s[0]=o*x+a*b+c*S,s[3]=o*m+a*M+c*T,s[6]=o*p+a*v+c*C,s[1]=l*x+u*b+f*S,s[4]=l*m+u*M+f*T,s[7]=l*p+u*v+f*C,s[2]=h*x+d*b+g*S,s[5]=h*m+d*M+g*T,s[8]=h*p+d*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*s,d=l*s-o*c,g=t*f+i*h+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vc.makeScale(e,t)),this}rotate(e){return this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new ze;Oh={};zh=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt=l0();ba=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{us===void 0&&(us=po("canvas")),us.width=e.width,us.height=e.height;let r=us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ki(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c0=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bc(r[o].image)):s.push(bc(r[o]))}else s=bc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};u0=0,Mc=new F,Sn=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=er,r=er,s=Jn,o=gi,a=Dn,c=xi,l=n.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ns(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ya:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ya:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=nu;Sn.DEFAULT_ANISOTROPY=1;vt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(d+1)/2,S=(p+1)/2,T=(u+h)/4,C=(f+x)/4,R=(g+m)/4;return M>v&&M>S?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=T/i,s=C/i):v>S?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=T/r,s=R/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=C/s,r=R/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-x)/b,this.z=(h-u)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Sn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ma{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mo=class extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Sa=class extends Sn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nr=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(s,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),$o.subVectors(this.max,ro),hs.subVectors(e.a,ro),fs.subVectors(e.b,ro),ds.subVectors(e.c,ro),qi.subVectors(fs,hs),Qi.subVectors(ds,fs),wr.subVectors(hs,ds);let t=[0,-qi.z,qi.y,0,-Qi.z,Qi.y,0,-wr.z,wr.y,qi.z,0,-qi.x,Qi.z,0,-Qi.x,wr.z,0,-wr.x,-qi.y,qi.x,0,-Qi.y,Qi.x,0,-wr.y,wr.x,0];return!Sc(t,hs,fs,ds,$o)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,hs,fs,ds,$o))?!1:(Ko.crossVectors(qi,Qi),t=[Ko.x,Ko.y,Ko.z],Sc(t,hs,fs,ds,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,Jo=new nr,hs=new F,fs=new F,ds=new F,qi=new F,Qi=new F,wr=new F,ro=new F,$o=new F,Ko=new F,Tr=new F;h0=new nr,so=new F,wc=new F,Cs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):h0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(wc)),this.expandByPoint(so.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new F,Tc=new F,jo=new F,Yi=new F,Ac=new F,ea=new F,Ec=new F,wa=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Tc.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(Tc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(jo),a=Yi.dot(this.direction),c=-Yi.dot(jo),l=Yi.lengthSq(),u=Math.abs(1-o*o),f,h,d,g;if(u>0)if(f=o*c-a,h=o*a-c,g=s*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,d=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h=-s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-c),s),d=-f*f+h*(h+2*c)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),d=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Tc).addScaledVector(jo,h),d}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let i=Li.dot(this.direction),r=Li.dot(Li)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,r,s){Ac.subVectors(t,e),ea.subVectors(i,e),Ec.crossVectors(Ac,ea);let o=this.direction.dot(Ec),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let c=a*this.direction.dot(ea.crossVectors(Yi,ea));if(c<0)return null;let l=a*this.direction.dot(Ac.cross(Yi));if(l<0||c+l>o)return null;let u=-a*Yi.dot(Ec);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class n{constructor(e,t,i,r,s,o,a,c,l,u,f,h,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,f,h,d,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,f,h,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,g=l*u,x=l*f;t[0]=h+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,g=l*u,x=l*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=g*l-d,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*f,t[8]=g*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=o*u,t[9]=d*f-g,t[2]=g*f-d,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,d0)}lookAt(e,t,i){let r=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ji.crossVectors(i,vn),Ji.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ji.crossVectors(i,vn)),Ji.normalize(),ta.crossVectors(vn,Ji),r[0]=Ji.x,r[4]=ta.x,r[8]=vn.x,r[1]=Ji.y,r[5]=ta.y,r[9]=vn.y,r[2]=Ji.z,r[6]=ta.z,r[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],h=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],M=i[7],v=i[11],S=i[15],T=r[0],C=r[4],R=r[8],y=r[12],_=r[1],E=r[5],L=r[9],I=r[13],U=r[2],N=r[6],D=r[10],G=r[14],O=r[3],Y=r[7],X=r[11],j=r[15];return s[0]=o*T+a*_+c*U+l*O,s[4]=o*C+a*E+c*N+l*Y,s[8]=o*R+a*L+c*D+l*X,s[12]=o*y+a*I+c*G+l*j,s[1]=u*T+f*_+h*U+d*O,s[5]=u*C+f*E+h*N+d*Y,s[9]=u*R+f*L+h*D+d*X,s[13]=u*y+f*I+h*G+d*j,s[2]=g*T+x*_+m*U+p*O,s[6]=g*C+x*E+m*N+p*Y,s[10]=g*R+x*L+m*D+p*X,s[14]=g*y+x*I+m*G+p*j,s[3]=b*T+M*_+v*U+S*O,s[7]=b*C+M*E+v*N+S*Y,s[11]=b*R+M*L+v*D+S*X,s[15]=b*y+M*I+v*G+S*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*a*h+i*l*h+r*a*d-i*c*d)+x*(+t*c*d-t*l*h+s*o*h-r*o*d+r*l*u-s*c*u)+m*(+t*l*f-t*a*d-s*o*f+i*o*d+s*a*u-i*l*u)+p*(-r*a*u-t*c*f+t*a*h+r*o*f-i*o*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=f*m*l-x*h*l+x*c*d-a*m*d-f*c*p+a*h*p,M=g*h*l-u*m*l-g*c*d+o*m*d+u*c*p-o*h*p,v=u*x*l-g*f*l+g*a*d-o*x*d-u*a*p+o*f*p,S=g*f*c-u*x*c-g*a*h+o*x*h+u*a*m-o*f*m,T=t*b+i*M+r*v+s*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return e[0]=b*C,e[1]=(x*h*s-f*m*s-x*r*d+i*m*d+f*r*p-i*h*p)*C,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*C,e[3]=(f*c*s-a*h*s-f*r*l+i*h*l+a*r*d-i*c*d)*C,e[4]=M*C,e[5]=(u*m*s-g*h*s+g*r*d-t*m*d-u*r*p+t*h*p)*C,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*C,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*d+t*c*d)*C,e[8]=v*C,e[9]=(g*f*s-u*x*s-g*i*d+t*x*d+u*i*p-t*f*p)*C,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*p+t*a*p)*C,e[11]=(u*a*s-o*f*s-u*i*l+t*f*l+o*i*d-t*a*d)*C,e[12]=S*C,e[13]=(u*x*r-g*f*r+g*i*h-t*x*h-u*i*m+t*f*m)*C,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*C,e[15]=(o*f*r-u*a*r+u*i*c-t*f*c-o*i*h+t*a*h)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,h=s*l,d=s*u,g=s*f,x=o*u,m=o*f,p=a*f,b=c*l,M=c*u,v=c*f,S=i.x,T=i.y,C=i.z;return r[0]=(1-(x+p))*S,r[1]=(d+v)*S,r[2]=(g-M)*S,r[3]=0,r[4]=(d-v)*T,r[5]=(1-(h+p))*T,r[6]=(m+b)*T,r[7]=0,r[8]=(g+M)*C,r[9]=(m-b)*C,r[10]=(1-(h+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ps.set(r[0],r[1],r[2]).length(),o=ps.set(r[4],r[5],r[6]).length(),a=ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],qn.copy(this);let l=1/s,u=1/o,f=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,t.setFromRotationMatrix(qn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Yn,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Yn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===fo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Yn,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Yn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===fo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ps=new F,qn=new Tt,f0=new F(0,0,0),d0=new F(1,1,1),Ji=new F,ta=new F,vn=new F,Hh=new Tt,Gh=new Ni,$n=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p0=0,Wh=new F,ms=new Ni,Pi=new Tt,na=new F,oo=new F,m0=new F,g0=new Ni,Xh=new F(1,0,0),Zh=new F(0,1,0),qh=new F(0,0,1),Qh={type:"added"},x0={type:"removed"},gs={type:"childadded",child:null},Cc={type:"childremoved",child:null},Ot=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new $n,i=new Ni,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new ze}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?na.copy(e):na.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(oo,na,this.up):Pi.lookAt(na,oo,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Pi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x0),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,m0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,g0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ot.DEFAULT_UP=new F(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Qn=new F,Ii=new F,Rc=new F,Di=new F,xs=new F,ys=new F,Yh=new F,Lc=new F,Pc=new F,Ic=new F,Dc=new vt,kc=new vt,Uc=new vt,ji=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qn.subVectors(e,t),r.cross(Qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qn.subVectors(r,t),Ii.subVectors(i,t),Rc.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Ii),c=Qn.dot(Rc),l=Ii.dot(Ii),u=Ii.dot(Rc),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*c-a*u)*h,g=(o*u-a*c)*h;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Dc.setScalar(0),kc.setScalar(0),Uc.setScalar(0),Dc.fromBufferAttribute(e,t),kc.fromBufferAttribute(e,i),Uc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dc,s.x),o.addScaledVector(kc,s.y),o.addScaledVector(Uc,s.z),o}static isFrontFacing(e,t,i,r){return Qn.subVectors(i,t),Ii.subVectors(e,t),Qn.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Qn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;xs.subVectors(r,i),ys.subVectors(s,i),Lc.subVectors(e,i);let c=xs.dot(Lc),l=ys.dot(Lc);if(c<=0&&l<=0)return t.copy(i);Pc.subVectors(e,r);let u=xs.dot(Pc),f=ys.dot(Pc);if(u>=0&&f<=u)return t.copy(r);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(xs,o);Ic.subVectors(e,s);let d=xs.dot(Ic),g=ys.dot(Ic);if(g>=0&&d<=g)return t.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(ys,a);let m=u*g-d*f;if(m<=0&&f-u>=0&&d-g>=0)return Yh.subVectors(s,r),a=(f-u)/(f-u+(d-g)),t.copy(r).addScaledVector(Yh,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(xs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ia={h:0,s:0,l:0};ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=pu(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Fc(o,s,e+1/3),this.g=Fc(o,s,e),this.b=Fc(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let i=Xf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return tt.workingToColorSpace(qt.copy(this),e),Math.round(Ze(qt.r*255,0,255))*65536+Math.round(Ze(qt.g*255,0,255))*256+Math.round(Ze(qt.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(qt.copy(this),t);let i=qt.r,r=qt.g,s=qt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Mn){tt.workingToColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,r=qt.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(ia);let i=co($i.h,ia.h,t),r=co($i.s,ia.s,t),s=co($i.l,ia.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new ne;ne.NAMES=Xf;y0=0,ir=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Rr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=xa,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ga&&(i.blendSrc=this.blendSrc),this.blendDst!==xa&&(i.blendDst=this.blendDst),this.blendEquation!==tr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kn=class extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pt=new F,ra=new nt,_0=0,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qc,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Kt(t,this.array),i=Kt(i,this.array),r=Kt(r,this.array),s=Kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}},xo=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}},yo=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ye=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}},v0=0,Ln=new Tt,Nc=new Ot,_s=new F,bn=new nr,ao=new nr,Bt=new F,mt=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?yo:xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(bn.min,ao.min),bn.expandByPoint(Bt),Bt.addVectors(bn.max,ao.max),bn.expandByPoint(Bt)):(bn.expandByPoint(ao.min),bn.expandByPoint(ao.max))}bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Bt.fromBufferAttribute(a,l),c&&(_s.fromBufferAttribute(e,l),Bt.add(_s)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new F,c[R]=new F;let l=new F,u=new F,f=new F,h=new nt,d=new nt,g=new nt,x=new F,m=new F;function p(R,y,_){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,_),h.fromBufferAttribute(s,R),d.fromBufferAttribute(s,y),g.fromBufferAttribute(s,_),u.sub(l),f.sub(l),d.sub(h),g.sub(h);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(E),a[R].add(x),a[y].add(x),a[_].add(x),c[R].add(m),c[y].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,y=b.length;R<y;++R){let _=b[R],E=_.start,L=_.count;for(let I=E,U=E+L;I<U;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new F,v=new F,S=new F,T=new F;function C(R){S.fromBufferAttribute(r,R),T.copy(S);let y=a[R];M.copy(y),M.sub(S.multiplyScalar(S.dot(y))).normalize(),v.crossVectors(T,y);let E=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,E)}for(let R=0,y=b.length;R<y;++R){let _=b[R],E=_.start,L=_.count;for(let I=E,U=E+L;I<U;I+=3)C(e.getX(I+0)),C(e.getX(I+1)),C(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,u=new F,f=new F;if(e)for(let h=0,d=e.count;h<d;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[d++]}return new It(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new Tt,Ar=new wa,sa=new Cs,$h=new F,oa=new F,aa=new F,la=new F,Bc=new F,ca=new F,Kh=new F,ua=new F,$e=class extends Ot{constructor(e=new mt,t=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ca.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(Bc.fromBufferAttribute(f,e),o?ca.addScaledVector(Bc,u):ca.addScaledVector(Bc.sub(t),u))}t.add(ca)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(s),Ar.copy(e.ray).recast(e.near),!(sa.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(sa,$h)===null||Ar.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(Jh.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,S=M;v<S;v+=3){let T=a.getX(v),C=a.getX(v+1),R=a.getX(v+2);r=ha(this,p,e,i,l,u,f,T,C,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=ha(this,o,e,i,l,u,f,b,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,S=M;v<S;v+=3){let T=v,C=v+1,R=v+2;r=ha(this,p,e,i,l,u,f,T,C,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,M=m+1,v=m+2;r=ha(this,o,e,i,l,u,f,b,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Rs=class n extends mt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function g(x,m,p,b,M,v,S,T,C,R,y){let _=v/C,E=S/R,L=v/2,I=S/2,U=T/2,N=C+1,D=R+1,G=0,O=0,Y=new F;for(let X=0;X<D;X++){let j=X*E-I;for(let le=0;le<N;le++){let ge=le*_-L;Y[x]=ge*b,Y[m]=j*M,Y[p]=U,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(le/C),f.push(1-X/R),G+=1}}for(let X=0;X<R;X++)for(let j=0;j<C;j++){let le=h+j+N*X,ge=h+j+N*(X+1),xe=h+(j+1)+N*(X+1),_e=h+(j+1)+N*X;c.push(le,ge,_e),c.push(ge,xe,_e),O+=6}a.addGroup(d,O,y),d+=O,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Zf={clone:Fr,merge:Qt},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_o=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new F,jh=new nt,ef=new nt,fn=class extends _o{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,jh,ef),t.subVectors(ef,jh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,bs=1,Ta=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(vs,bs,e,t);r.layers=this.layers,this.add(r);let s=new fn(vs,bs,e,t);s.layers=this.layers,this.add(s);let o=new fn(vs,bs,e,t);o.layers=this.layers,this.add(o);let a=new fn(vs,bs,e,t);a.layers=this.layers,this.add(a);let c=new fn(vs,bs,e,t);c.layers=this.layers,this.add(c);let l=new fn(vs,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},vo=class extends Sn{constructor(e=[],t=kr,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Aa=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rs(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:jn});s.uniforms.tEquirect.value=t;let o=new $e(r,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Jn),new Ta(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ct=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&h>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bo=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oc=new F,A0=new F,E0=new ze,pi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Oc.subVectors(i,t).cross(A0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||E0.getNormalMatrix(e),r=this.coplanarPoint(Oc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new Cs,C0=new nt(.5,.5),fa=new F,Mo=class{constructor(e=new pi,t=new pi,i=new pi,r=new pi,s=new pi,o=new pi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],b=s[12],M=s[13],v=s[14],S=s[15];if(r[0].setComponents(l-o,d-u,p-g,S-b).normalize(),r[1].setComponents(l+o,d+u,p+g,S+b).normalize(),r[2].setComponents(l+a,d+f,p+x,S+M).normalize(),r[3].setComponents(l-a,d-f,p-x,S-M).normalize(),i)r[4].setComponents(c,h,m,v).normalize(),r[5].setComponents(l-c,d-h,p-m,S-v).normalize();else if(r[4].setComponents(l-c,d-h,p-m,S-v).normalize(),t===Yn)r[5].setComponents(l+c,d+h,p+m,S+v).normalize();else if(t===fo)r[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);let t=C0.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(fa.x=r.normal.x>0?e.max.x:e.min.x,fa.y=r.normal.y>0?e.max.y:e.min.y,fa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},So=class extends Sn{constructor(e,t,i=or,r,s,o,a=Pn,c=Pn,l,u=ws,f=1){if(u!==ws&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wo=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},To=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new nt:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],s=[],o=[],a=new F,c=new Tt;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ze(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Ze(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};da=new F,zc=new yu,Vc=new yu,Hc=new yu,Dt=class extends To{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(da.subVectors(r[0],r[1]).add(r[0]),l=da);let f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(da.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=da),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,g,x,m),Vc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,g,x,m),Hc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Vc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Hc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return i.set(zc.calc(c),Vc.calc(c),Hc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ps=class extends To{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Gc(e,r.x,s.x,o.x,a.x),Gc(e,r.y,s.y,o.y,a.y),Gc(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ir=class n extends mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,f=e/a,h=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*h-o;for(let M=0;M<l;M++){let v=M*f-s;g.push(v,-b,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let M=b+l*p,v=b+l*(p+1),S=b+1+l*(p+1),T=b+1+l*p;d.push(M,v,T),d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wt=class extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Dr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ra=class extends Dr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:s=e,a=2*t-i;break;case Zc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xc:o=e,c=2*i-t;break;case Zc:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let S=0;S!==a;++S)s[S]=p*o[u+S]+b*o[l+S]+M*o[c+S]+v*o[f+S];return s}},La=class extends Dr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*f+o[c+h]*u;return s}},Pa=class extends Dr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ra(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case va:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return va;case this.InterpolantFactoryMethodSmooth:return ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&D0(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ma,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,h=f-i,d=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=va;rr=class extends wn{constructor(e,t,i){super(e,t,i)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=uo;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;Ia=class extends wn{constructor(e,t,i,r){super(e,t,i,r)}};Ia.prototype.ValueTypeName="color";Da=class extends wn{constructor(e,t,i,r){super(e,t,i,r)}};Da.prototype.ValueTypeName="number";ka=class extends Dr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ni.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ao=class extends wn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;sr=class extends wn{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=uo;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;Ua=class extends wn{constructor(e,t,i,r){super(e,t,i,r)}};Ua.prototype.ValueTypeName="vector";Fa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qf=new Fa,Na=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";Is=class extends _o{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ba=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},_u="\\[\\]\\.:\\/",k0=new RegExp("["+_u+"]","g"),vu="[^"+_u+"]",U0="[^"+_u.replace("\\.","")+"]",F0=/((?:WC+[\/:])*)/.source.replace("WC",vu),N0=/(WCOD+)?/.source.replace("WCOD",U0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vu),O0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vu),z0=new RegExp("^"+F0+N0+B0+O0+"$"),V0=["material","materials","bones","map"],Yc=class{constructor(e,t,i){let r=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(e){let t=z0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);V0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Yc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];R2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function xd(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function W0(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<f.length;d++){let g=f[h],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}function Tx(n,e,t,i,r,s,o){let a=new ne(0),c=s===!0?0:1,l,u,f=null,h=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function x(M){let v=!1,S=g(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){let S=g(v);S&&(S.isCubeTexture||S.mapping===Eo)?(u===void 0&&(u=new $e(new Rs(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:Fr(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Nr.copy(v.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(Nr)),u.material.toneMapped=tt.getTransfer(S.colorSpace)!==lt,(f!==S||h!==S.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,f=S,h=S.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new $e(new Ir(2,2),new jt({name:"BackgroundMaterial",uniforms:Fr(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=tt.getTransfer(S.colorSpace)!==lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||h!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,h=S.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Rl,xu(n)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:b}}function Ax(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(_,E,L,I,U){let N=!1,D=f(I,L,E);s!==D&&(s=D,l(s.object)),N=d(_,I,L,U),N&&g(_,I,L,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,v(_,E,L,I),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function f(_,E,L){let I=L.wireframe===!0,U=i[_.id];U===void 0&&(U={},i[_.id]=U);let N=U[E.id];N===void 0&&(N={},U[E.id]=N);let D=N[I];return D===void 0&&(D=h(c()),N[I]=D),D}function h(_){let E=[],L=[],I=[];for(let U=0;U<t;U++)E[U]=0,L[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:L,attributeDivisors:I,object:_,attributes:{},index:null}}function d(_,E,L,I){let U=s.attributes,N=E.attributes,D=0,G=L.getAttributes();for(let O in G)if(G[O].location>=0){let X=U[O],j=N[O];if(j===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(j=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(j=_.instanceColor)),X===void 0||X.attribute!==j||j&&X.data!==j.data)return!0;D++}return s.attributesNum!==D||s.index!==I}function g(_,E,L,I){let U={},N=E.attributes,D=0,G=L.getAttributes();for(let O in G)if(G[O].location>=0){let X=N[O];X===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));let j={};j.attribute=X,X&&X.data&&(j.data=X.data),U[O]=j,D++}s.attributes=U,s.attributesNum=D,s.index=I}function x(){let _=s.newAttributes;for(let E=0,L=_.length;E<L;E++)_[E]=0}function m(_){p(_,0)}function p(_,E){let L=s.newAttributes,I=s.enabledAttributes,U=s.attributeDivisors;L[_]=1,I[_]===0&&(n.enableVertexAttribArray(_),I[_]=1),U[_]!==E&&(n.vertexAttribDivisor(_,E),U[_]=E)}function b(){let _=s.newAttributes,E=s.enabledAttributes;for(let L=0,I=E.length;L<I;L++)E[L]!==_[L]&&(n.disableVertexAttribArray(L),E[L]=0)}function M(_,E,L,I,U,N,D){D===!0?n.vertexAttribIPointer(_,E,L,U,N):n.vertexAttribPointer(_,E,L,I,U,N)}function v(_,E,L,I){x();let U=I.attributes,N=L.getAttributes(),D=E.defaultAttributeValues;for(let G in N){let O=N[G];if(O.location>=0){let Y=U[G];if(Y===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor)),Y!==void 0){let X=Y.normalized,j=Y.itemSize,le=e.get(Y);if(le===void 0)continue;let ge=le.buffer,xe=le.type,_e=le.bytesPerElement,Q=xe===n.INT||xe===n.UNSIGNED_INT||Y.gpuType===Ya;if(Y.isInterleavedBufferAttribute){let K=Y.data,he=K.stride,Ee=Y.offset;if(K.isInstancedInterleavedBuffer){for(let me=0;me<O.locationSize;me++)p(O.location+me,K.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let me=0;me<O.locationSize;me++)m(O.location+me);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let me=0;me<O.locationSize;me++)M(O.location+me,j/O.locationSize,xe,X,he*_e,(Ee+j/O.locationSize*me)*_e,Q)}else{if(Y.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,Y.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let K=0;K<O.locationSize;K++)M(O.location+K,j/O.locationSize,xe,X,j*_e,j/O.locationSize*K*_e,Q)}}else if(D!==void 0){let X=D[G];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(O.location,X);break;case 3:n.vertexAttrib3fv(O.location,X);break;case 4:n.vertexAttrib4fv(O.location,X);break;default:n.vertexAttrib1fv(O.location,X)}}}}b()}function S(){R();for(let _ in i){let E=i[_];for(let L in E){let I=E[L];for(let U in I)u(I[U].object),delete I[U];delete E[L]}delete i[_]}}function T(_){if(i[_.id]===void 0)return;let E=i[_.id];for(let L in E){let I=E[L];for(let U in I)u(I[U].object),delete I[U];delete E[L]}delete i[_.id]}function C(_){for(let E in i){let L=i[E];if(L[_.id]===void 0)continue;let I=L[_.id];for(let U in I)u(I[U].object),delete I[U];delete L[_.id]}}function R(){y(),o=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Ex(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let d=0;for(let g=0;g<f;g++)d+=u[g];t.update(d,i,1)}function c(l,u,f,h){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Dn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let R=C===ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==xi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==yi&&!R)}function c(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:S,maxSamples:T}}function Rx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new pi,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||r;return r=h,i=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let b=s?0:i,M=b*4,v=p.clippingState||null;c.value=v,v=u(g,h,M,d);for(let S=0;S!==M;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(f[M]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Lx(n){let e=new WeakMap;function t(o,a){return a===Za?o.mapping=kr:a===qa&&(o.mapping=Ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===qa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Aa(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function Ix(n){let e=[],t=[],i=[],r=n,s=n-Os+1+Qf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Os?c=Qf[o-n+Os-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){let C=T%3*2/3-1,R=T>2?0:-1,y=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];b.set(y,x*g*T),M.set(h,m*g*T);let _=[T,T,T,T,T,T];v.set(_,p*g*T)}let S=new mt;S.setAttribute("position",new It(b,x)),S.setAttribute("uv",new It(M,m)),S.setAttribute("faceIndex",new It(v,p)),e.push(S),r>Os&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $f(n,e,t){let i=new In(n,e,t);return i.texture.mapping=Eo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ll(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Dx(n,e,t){let i=new Float32Array(zr),r=new F(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:zr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Kf(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function jf(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Nu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function kx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Za||c===qa,u=c===kr||c===Ur;if(l||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Il(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Il(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ux(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&As("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Fx(n,e,t,i){let r={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let d=s.get(h);d&&(e.remove(d),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function c(f){let h=f.attributes;for(let d in h)e.update(h[d],n.ARRAY_BUFFER)}function l(f){let h=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let M=0,v=b.length;M<v;M+=3){let S=b[M+0],T=b[M+1],C=b[M+2];h.push(S,T,T,C,C,S)}}else if(g!==void 0){let b=g.array;x=g.version;for(let M=0,v=b.length/3-1;M<v;M+=3){let S=M+0,T=M+1,C=M+2;h.push(S,T,T,C,C,S)}}else return;let m=new(gu(h)?yo:xo)(h,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let h=s.get(f);if(h){let d=f.index;d!==null&&h.version<d.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function Nx(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function c(h,d){n.drawElements(i,d,s,h*o),t.update(d,i,1)}function l(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,h*o,g),t.update(d,i,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function f(h,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,h,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Bx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ox(n,e,t){let i=new WeakMap,r=new vt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let y=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",y)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*S*4*f),C=new mo(T,v,S,f);C.type=yi,C.needsUpdate=!0;let R=M*4;for(let _=0;_<f;_++){let E=m[_],L=p[_],I=b[_],U=v*S*4*_;for(let N=0;N<E.count;N++){let D=N*R;d===!0&&(r.fromBufferAttribute(E,N),T[U+D+0]=r.x,T[U+D+1]=r.y,T[U+D+2]=r.z,T[U+D+3]=0),g===!0&&(r.fromBufferAttribute(L,N),T[U+D+4]=r.x,T[U+D+5]=r.y,T[U+D+6]=r.z,T[U+D+7]=0),x===!0&&(r.fromBufferAttribute(I,N),T[U+D+8]=r.x,T[U+D+9]=r.y,T[U+D+10]=r.z,T[U+D+11]=I.itemSize===4?r.w:1)}}h={count:f,texture:C,size:new nt(v,S)},i.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function zx(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}function Vs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=td[r];if(s===void 0&&(s=new Float32Array(r),td[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){let t=nd[e];t===void 0&&(t=new Int32Array(e),nd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function Xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(kt(t,i))return;sd.set(i),n.uniformMatrix2fv(this.addr,!1,sd),Ut(t,i)}}function Zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(kt(t,i))return;rd.set(i),n.uniformMatrix3fv(this.addr,!1,rd),Ut(t,i)}}function qx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(kt(t,i))return;id.set(i),n.uniformMatrix4fv(this.addr,!1,id),Ut(t,i)}}function Qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function $x(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function Kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function ny(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ed.compareFunction=fu,s=ed):s=yd,t.setTexture2D(e||s,r)}function iy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vd,r)}function ry(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bd,r)}function sy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_d,r)}function oy(n){switch(n){case 5126:return Vx;case 35664:return Hx;case 35665:return Gx;case 35666:return Wx;case 35674:return Xx;case 35675:return Zx;case 35676:return qx;case 5124:case 35670:return Qx;case 35667:case 35671:return Yx;case 35668:case 35672:return Jx;case 35669:case 35673:return $x;case 5125:return Kx;case 36294:return jx;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(n,e){n.uniform1fv(this.addr,e)}function ly(n,e){let t=Vs(e,this.size,2);n.uniform2fv(this.addr,t)}function cy(n,e){let t=Vs(e,this.size,3);n.uniform3fv(this.addr,t)}function uy(n,e){let t=Vs(e,this.size,4);n.uniform4fv(this.addr,t)}function hy(n,e){let t=Vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fy(n,e){let t=Vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dy(n,e){let t=Vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function py(n,e){n.uniform1iv(this.addr,e)}function my(n,e){n.uniform2iv(this.addr,e)}function gy(n,e){n.uniform3iv(this.addr,e)}function xy(n,e){n.uniform4iv(this.addr,e)}function yy(n,e){n.uniform1uiv(this.addr,e)}function _y(n,e){n.uniform2uiv(this.addr,e)}function vy(n,e){n.uniform3uiv(this.addr,e)}function by(n,e){n.uniform4uiv(this.addr,e)}function My(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||yd,s[o])}function Sy(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vd,s[o])}function wy(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bd,s[o])}function Ty(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);kt(i,s)||(n.uniform1iv(this.addr,s),Ut(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_d,s[o])}function Ay(n){switch(n){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return uy;case 35674:return hy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return _y;case 36295:return vy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function od(n,e){n.seq.push(e),n.map[e.id]=e}function Ey(n,e,t){let i=n.name,r=i.length;for(Cu.lastIndex=0;;){let s=Cu.exec(i),o=Cu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){od(t,l===void 0?new Ru(a,n,e):new Lu(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Pu(a),od(t,f)),t=f}}}function ad(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Ly(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Py(n){tt._getMatrix(ld,tt.workingColorSpace,n);let e=`mat3( ${ld.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case ho:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ly(n.getShaderSource(e),a)}else return s}function Iy(n,e){let t=Py(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Dy(n,e){let t;switch(e){case Tf:t="Linear";break;case Af:t="Reinhard";break;case Ef:t="Cineon";break;case Cf:t="ACESFilmic";break;case Lf:t="AgX";break;case Pf:t="Neutral";break;case Rf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ky(){tt.getLuminanceCoefficients(Pl);let n=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function Fy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ny(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Do(n){return n!==""}function ud(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Iu(n){return n.replace(By,zy)}function zy(n,e){let t=Xe[e];if(t===void 0){let i=Oy.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Iu(t)}function fd(n){return n.replace(Vy,Hy)}function Hy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Gy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$c?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Wy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case kr:case Ur:e="ENVMAP_TYPE_CUBE";break;case Eo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Xy(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ur&&(e="ENVMAP_MODE_REFRACTION"),e}function Zy(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tu:e="ENVMAP_BLENDING_MULTIPLY";break;case Sf:e="ENVMAP_BLENDING_MIX";break;case wf:e="ENVMAP_BLENDING_ADD";break}return e}function qy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qy(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Gy(t),l=Wy(t),u=Xy(t),f=Zy(t),h=qy(t),d=Uy(t),g=Fy(s),x=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Do).join(`
`),p.length>0&&(p+=`
`)):(m=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),p=[dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),o=Iu(o),o=ud(o,t),o=hd(o,t),a=Iu(a),a=ud(a,t),a=hd(a,t),o=fd(o),a=fd(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,v=b+p+a,S=ad(r,r.VERTEX_SHADER,M),T=ad(r,r.FRAGMENT_SHADER,v);r.attachShader(x,S),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(E){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",I=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(T)||"",N=L.trim(),D=I.trim(),G=U.trim(),O=!0,Y=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,S,T);else{let X=cd(r,S,"vertex"),j=cd(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+X+`
`+j)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||G==="")&&(Y=!1);Y&&(E.diagnostics={runnable:O,programLog:N,vertexShader:{log:D,prefix:m},fragmentShader:{log:G,prefix:p}})}r.deleteShader(S),r.deleteShader(T),R=new zs(r,x),y=Ny(r,x)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,Cy)),_},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}function Jy(n,e,t,i,r,s,o){let a=new go,c=new Du,l=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,E,L,I){let U=L.fog,N=I.geometry,D=y.isMeshStandardMaterial?L.environment:null,G=(y.isMeshStandardMaterial?t:e).get(y.envMap||D),O=G&&G.mapping===Eo?G.image.height:null,Y=g[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=X!==void 0?X.length:0,le=0;N.morphAttributes.position!==void 0&&(le=1),N.morphAttributes.normal!==void 0&&(le=2),N.morphAttributes.color!==void 0&&(le=3);let ge,xe,_e,Q;if(Y){let ot=_i[Y];ge=ot.vertexShader,xe=ot.fragmentShader}else ge=y.vertexShader,xe=y.fragmentShader,c.update(y),_e=c.getVertexShaderID(y),Q=c.getFragmentShaderID(y);let K=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Ee=I.isInstancedMesh===!0,me=I.isBatchedMesh===!0,Be=!!y.map,Ft=!!y.matcap,k=!!G,yt=!!y.aoMap,Oe=!!y.lightMap,Ue=!!y.bumpMap,we=!!y.normalMap,_t=!!y.displacementMap,Te=!!y.emissiveMap,We=!!y.metalnessMap,Nt=!!y.roughnessMap,Et=y.anisotropy>0,P=y.clearcoat>0,w=y.dispersion>0,W=y.iridescence>0,$=y.sheen>0,te=y.transmission>0,J=Et&&!!y.anisotropyMap,Le=P&&!!y.clearcoatMap,ae=P&&!!y.clearcoatNormalMap,Ae=P&&!!y.clearcoatRoughnessMap,Ce=W&&!!y.iridescenceMap,se=W&&!!y.iridescenceThicknessMap,pe=$&&!!y.sheenColorMap,ke=$&&!!y.sheenRoughnessMap,Re=!!y.specularMap,fe=!!y.specularColorMap,He=!!y.specularIntensityMap,B=te&&!!y.transmissionMap,oe=te&&!!y.thicknessMap,ce=!!y.gradientMap,be=!!y.alphaMap,ie=y.alphaTest>0,ee=!!y.alphaHash,Se=!!y.extensions,Ne=Bi;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let ft={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:ge,fragmentShader:xe,defines:y.defines,customVertexShaderID:_e,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:me,batchingColor:me&&I._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&I.instanceColor!==null,instancingMorph:Ee&&I.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Pr,alphaToCoverage:!!y.alphaToCoverage,map:Be,matcap:Ft,envMap:k,envMapMode:k&&G.mapping,envMapCubeUVHeight:O,aoMap:yt,lightMap:Oe,bumpMap:Ue,normalMap:we,displacementMap:h&&_t,emissiveMap:Te,normalMapObjectSpace:we&&y.normalMapType===Uf,normalMapTangentSpace:we&&y.normalMapType===hu,metalnessMap:We,roughnessMap:Nt,anisotropy:Et,anisotropyMap:J,clearcoat:P,clearcoatMap:Le,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ae,dispersion:w,iridescence:W,iridescenceMap:Ce,iridescenceThicknessMap:se,sheen:$,sheenColorMap:pe,sheenRoughnessMap:ke,specularMap:Re,specularColorMap:fe,specularIntensityMap:He,transmission:te,transmissionMap:B,thicknessMap:oe,gradientMap:ce,opaque:y.transparent===!1&&y.blending===Rr&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:ie,alphaHash:ee,combine:y.combine,mapUv:Be&&x(y.map.channel),aoMapUv:yt&&x(y.aoMap.channel),lightMapUv:Oe&&x(y.lightMap.channel),bumpMapUv:Ue&&x(y.bumpMap.channel),normalMapUv:we&&x(y.normalMap.channel),displacementMapUv:_t&&x(y.displacementMap.channel),emissiveMapUv:Te&&x(y.emissiveMap.channel),metalnessMapUv:We&&x(y.metalnessMap.channel),roughnessMapUv:Nt&&x(y.roughnessMap.channel),anisotropyMapUv:J&&x(y.anisotropyMap.channel),clearcoatMapUv:Le&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(y.sheenRoughnessMap.channel),specularMapUv:Re&&x(y.specularMap.channel),specularColorMapUv:fe&&x(y.specularColorMap.channel),specularIntensityMapUv:He&&x(y.specularIntensityMap.channel),transmissionMapUv:B&&x(y.transmissionMap.channel),thicknessMapUv:oe&&x(y.thicknessMap.channel),alphaMapUv:be&&x(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(we||Et),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Be||be),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:le,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:Be&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ct,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Se&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&y.extensions.multiDraw===!0||me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)_.push(E),_.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(b(_,y),M(_,y),_.push(n.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function b(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function M(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let _=g[y.type],E;if(_){let L=_i[_];E=Zf.clone(L.uniforms)}else E=y.uniforms;return E}function S(y,_){let E;for(let L=0,I=u.length;L<I;L++){let U=u[L];if(U.cacheKey===_){E=U,++E.usedTimes;break}}return E===void 0&&(E=new Qy(n,_,y,s),u.push(E)),E}function T(y){if(--y.usedTimes===0){let _=u.indexOf(y);u[_]=u[u.length-1],u.pop(),y.destroy()}}function C(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:T,releaseShaderCache:C,programs:u,dispose:R}}function $y(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ky(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function md(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,d,g,x,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,h,d,g,x,m){let p=o(f,h,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(f,h,d,g,x,m){let p=o(f,h,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,h){t.length>1&&t.sort(f||Ky),i.length>1&&i.sort(h||pd),r.length>1&&r.sort(h||pd)}function u(){for(let f=e,h=n.length;f<h;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function jy(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new md,n.set(i,[o])):r>=s.length?(o=new md,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function e_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ne};break;case"SpotLight":t={position:new F,direction:new F,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":t={color:new ne,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function t_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function i_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r_(n){let e=new e_,t=t_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let r=new F,s=new Tt,o=new Tt;function a(l){let u=0,f=0,h=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,M=0,v=0,S=0,T=0,C=0;l.sort(i_);for(let y=0,_=l.length;y<_;y++){let E=l[y],L=E.color,I=E.intensity,U=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=L.r*I,f+=L.g*I,h+=L.b*I;else if(E.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(E.sh.coefficients[D],I);C++}else if(E.isDirectionalLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,O=t.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=E.shadow.matrix,b++}i.directional[d]=D,d++}else if(E.isSpotLight){let D=e.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(L).multiplyScalar(I),D.distance=U,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,i.spot[x]=D;let G=E.shadow;if(E.map&&(i.spotLightMap[S]=E.map,S++,G.updateMatrices(E),E.castShadow&&T++),i.spotLightMatrix[x]=G.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=N,v++}x++}else if(E.isRectAreaLight){let D=e.get(E);D.color.copy(L).multiplyScalar(I),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=D,m++}else if(E.isPointLight){let D=e.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity),D.distance=E.distance,D.decay=E.decay,E.castShadow){let G=E.shadow,O=t.get(E);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=E.shadow.matrix,M++}i.point[g]=D,g++}else if(E.isHemisphereLight){let D=e.get(E);D.skyColor.copy(E.color).multiplyScalar(I),D.groundColor.copy(E.groundColor).multiplyScalar(I),i.hemi[p]=D,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==b||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=b,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=C,i.version=n_++)}function c(l,u){let f=0,h=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function gd(n){let e=new r_(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function s_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new gd(n),e.set(r,[a])):s>=o.length?(a=new gd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function l_(n,e,t){let i=new Mo,r=new nt,s=new nt,o=new vt,a=new Ea({depthPacking:kf}),c=new Ca,l={},u=t.maxTextureSize,f={[Ui]:en,[en]:Ui,[ct]:ct},h=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:o_,fragmentShader:a_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new mt;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $e(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$c;let p=this.type;this.render=function(T,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let y=n.getRenderTarget(),_=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(jn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let I=p!==mi&&this.type===mi,U=p===mi&&this.type!==mi;for(let N=0,D=T.length;N<D;N++){let G=T[N],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Y=O.getFrameExtents();if(r.multiply(Y),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,O.mapSize.y=s.y)),O.map===null||I===!0||U===!0){let j=this.type!==mi?{minFilter:Pn,magFilter:Pn}:{};O.map!==null&&O.map.dispose(),O.map=new In(r.x,r.y,j),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let X=O.getViewportCount();for(let j=0;j<X;j++){let le=O.getViewport(j);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),L.viewport(o),O.updateMatrices(G,j),i=O.getFrustum(),v(C,R,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===mi&&b(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,_,E)};function b(T,C){let R=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(r.x,r.y)),h.uniforms.shadow_pass.value=T.map.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(C,null,R,h,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(C,null,R,d,x,null)}function M(T,C,R,y){let _=null,E=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)_=E;else if(_=R.isPointLight===!0?c:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=_.uuid,I=C.uuid,U=l[L];U===void 0&&(U={},l[L]=U);let N=U[I];N===void 0&&(N=_.clone(),U[I]=N,C.addEventListener("dispose",S)),_=N}if(_.visible=C.visible,_.wireframe=C.wireframe,y===mi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:f[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let L=n.properties.get(_);L.light=R}return _}function v(T,C,R,y,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===mi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let I=e.update(T),U=T.material;if(Array.isArray(U)){let N=I.groups;for(let D=0,G=N.length;D<G;D++){let O=N[D],Y=U[O.materialIndex];if(Y&&Y.visible){let X=M(T,Y,y,_);T.onBeforeShadow(n,T,C,R,I,X,O),n.renderBufferDirect(R,null,I,X,T,O),T.onAfterShadow(n,T,C,R,I,X,O)}}}else if(U.visible){let N=M(T,U,y,_);T.onBeforeShadow(n,T,C,R,I,N,null),n.renderBufferDirect(R,null,I,N,T,null),T.onAfterShadow(n,T,C,R,I,N,null)}}let L=T.children;for(let I=0,U=L.length;I<U;I++)v(L[I],C,R,y,_)}function S(T){T.target.removeEventListener("dispose",S);for(let R in l){let y=l[R],_=T.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}function u_(n,e){function t(){let B=!1,oe=new vt,ce=null,be=new vt(0,0,0,0);return{setMask:function(ie){ce!==ie&&!B&&(n.colorMask(ie,ie,ie,ie),ce=ie)},setLocked:function(ie){B=ie},setClear:function(ie,ee,Se,Ne,ft){ft===!0&&(ie*=Ne,ee*=Ne,Se*=Ne),oe.set(ie,ee,Se,Ne),be.equals(oe)===!1&&(n.clearColor(ie,ee,Se,Ne),be.copy(oe))},reset:function(){B=!1,ce=null,be.set(-1,0,0,0)}}}function i(){let B=!1,oe=!1,ce=null,be=null,ie=null;return{setReversed:function(ee){if(oe!==ee){let Se=e.get("EXT_clip_control");ee?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),oe=ee;let Ne=ie;ie=null,this.setClear(Ne)}},getReversed:function(){return oe},setTest:function(ee){ee?K(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(ee){ce!==ee&&!B&&(n.depthMask(ee),ce=ee)},setFunc:function(ee){if(oe&&(ee=c_[ee]),be!==ee){switch(ee){case Oa:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case Lr:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Ga:n.depthFunc(n.GEQUAL);break;case Wa:n.depthFunc(n.GREATER);break;case Xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=ee}},setLocked:function(ee){B=ee},setClear:function(ee){ie!==ee&&(oe&&(ee=1-ee),n.clearDepth(ee),ie=ee)},reset:function(){B=!1,ce=null,be=null,ie=null,oe=!1}}}function r(){let B=!1,oe=null,ce=null,be=null,ie=null,ee=null,Se=null,Ne=null,ft=null;return{setTest:function(ot){B||(ot?K(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(ot){oe!==ot&&!B&&(n.stencilMask(ot),oe=ot)},setFunc:function(ot,Ci,di){(ce!==ot||be!==Ci||ie!==di)&&(n.stencilFunc(ot,Ci,di),ce=ot,be=Ci,ie=di)},setOp:function(ot,Ci,di){(ee!==ot||Se!==Ci||Ne!==di)&&(n.stencilOp(ot,Ci,di),ee=ot,Se=Ci,Ne=di)},setLocked:function(ot){B=ot},setClear:function(ot){ft!==ot&&(n.clearStencil(ot),ft=ot)},reset:function(){B=!1,oe=null,ce=null,be=null,ie=null,ee=null,Se=null,Ne=null,ft=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,M=null,v=null,S=null,T=null,C=new ne(0,0,0),R=0,y=!1,_=null,E=null,L=null,I=null,U=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,G=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=G>=2);let Y=null,X={},j=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),ge=new vt().fromArray(j),xe=new vt().fromArray(le);function _e(B,oe,ce,be){let ie=new Uint8Array(4),ee=n.createTexture();n.bindTexture(B,ee),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<ce;Se++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(oe+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return ee}let Q={};Q[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Lr),Ue(!1),we(Jc),K(n.CULL_FACE),yt(jn);function K(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function he(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function Ee(B,oe){return f[B]!==oe?(n.bindFramebuffer(B,oe),f[B]=oe,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=oe),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function me(B,oe){let ce=d,be=!1;if(B){ce=h.get(oe),ce===void 0&&(ce=[],h.set(oe,ce));let ie=B.textures;if(ce.length!==ie.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Se=ie.length;ee<Se;ee++)ce[ee]=n.COLOR_ATTACHMENT0+ee;ce.length=ie.length,be=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,be=!0);be&&n.drawBuffers(ce)}function Be(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Ft={[tr]:n.FUNC_ADD,[of]:n.FUNC_SUBTRACT,[af]:n.FUNC_REVERSE_SUBTRACT};Ft[lf]=n.MIN,Ft[cf]=n.MAX;let k={[uf]:n.ZERO,[hf]:n.ONE,[ff]:n.SRC_COLOR,[ga]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[gf]:n.DST_COLOR,[pf]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[xa]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[mf]:n.ONE_MINUS_DST_ALPHA,[_f]:n.CONSTANT_COLOR,[vf]:n.ONE_MINUS_CONSTANT_COLOR,[bf]:n.CONSTANT_ALPHA,[Mf]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(B,oe,ce,be,ie,ee,Se,Ne,ft,ot){if(B===jn){x===!0&&(he(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),B!==sf){if(B!==m||ot!==y){if((p!==tr||v!==tr)&&(n.blendEquation(n.FUNC_ADD),p=tr,v=tr),ot)switch(B){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFunc(n.ONE,n.ONE);break;case jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,M=null,S=null,T=null,C.set(0,0,0),R=0,m=B,y=ot}return}ie=ie||oe,ee=ee||ce,Se=Se||be,(oe!==p||ie!==v)&&(n.blendEquationSeparate(Ft[oe],Ft[ie]),p=oe,v=ie),(ce!==b||be!==M||ee!==S||Se!==T)&&(n.blendFuncSeparate(k[ce],k[be],k[ee],k[Se]),b=ce,M=be,S=ee,T=Se),(Ne.equals(C)===!1||ft!==R)&&(n.blendColor(Ne.r,Ne.g,Ne.b,ft),C.copy(Ne),R=ft),m=B,y=!1}function Oe(B,oe){B.side===ct?he(n.CULL_FACE):K(n.CULL_FACE);let ce=B.side===en;oe&&(ce=!ce),Ue(ce),B.blending===Rr&&B.transparent===!1?yt(jn):yt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let be=B.stencilWrite;a.setTest(be),be&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(B){_!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),_=B)}function we(B){B!==tf?(K(n.CULL_FACE),B!==E&&(B===Jc?n.cullFace(n.BACK):B===nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),E=B}function _t(B){B!==L&&(D&&n.lineWidth(B),L=B)}function Te(B,oe,ce){B?(K(n.POLYGON_OFFSET_FILL),(I!==oe||U!==ce)&&(n.polygonOffset(oe,ce),I=oe,U=ce)):he(n.POLYGON_OFFSET_FILL)}function We(B){B?K(n.SCISSOR_TEST):he(n.SCISSOR_TEST)}function Nt(B){B===void 0&&(B=n.TEXTURE0+N-1),Y!==B&&(n.activeTexture(B),Y=B)}function Et(B,oe,ce){ce===void 0&&(Y===null?ce=n.TEXTURE0+N-1:ce=Y);let be=X[ce];be===void 0&&(be={type:void 0,texture:void 0},X[ce]=be),(be.type!==B||be.texture!==oe)&&(Y!==ce&&(n.activeTexture(ce),Y=ce),n.bindTexture(B,oe||Q[B]),be.type=B,be.texture=oe)}function P(){let B=X[Y];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(B){ge.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ge.copy(B))}function ke(B){xe.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),xe.copy(B))}function Re(B,oe){let ce=l.get(oe);ce===void 0&&(ce=new WeakMap,l.set(oe,ce));let be=ce.get(B);be===void 0&&(be=n.getUniformBlockIndex(oe,B.name),ce.set(B,be))}function fe(B,oe){let be=l.get(oe).get(B);c.get(oe)!==be&&(n.uniformBlockBinding(oe,be,B.__bindingPointIndex),c.set(oe,be))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Y=null,X={},f={},h=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,M=null,v=null,S=null,T=null,C=new ne(0,0,0),R=0,y=!1,_=null,E=null,L=null,I=null,U=null,ge.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:he,bindFramebuffer:Ee,drawBuffers:me,useProgram:Be,setBlending:yt,setMaterial:Oe,setFlipSided:Ue,setCullFace:we,setLineWidth:_t,setPolygonOffset:Te,setScissorTest:We,activeTexture:Nt,bindTexture:Et,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:W,texImage2D:Ce,texImage3D:se,updateUBOMapping:Re,uniformBlockBinding:fe,texStorage2D:ae,texStorage3D:Ae,texSubImage2D:$,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:Le,scissor:pe,viewport:ke,reset:He}}function h_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,u=new WeakMap,f,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):po("canvas")}function x(P,w,W){let $=1,te=Et(P);if((te.width>W||te.height>W)&&($=W/Math.max(te.width,te.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let J=Math.floor($*te.width),Le=Math.floor($*te.height);f===void 0&&(f=g(J,Le));let ae=w?g(J,Le):f;return ae.width=J,ae.height=Le,ae.getContext("2d").drawImage(P,0,0,J,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Le+")."),ae}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(P,w,W,$,te=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let J=w;if(w===n.RED&&(W===n.FLOAT&&(J=n.R32F),W===n.HALF_FLOAT&&(J=n.R16F),W===n.UNSIGNED_BYTE&&(J=n.R8)),w===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.R8UI),W===n.UNSIGNED_SHORT&&(J=n.R16UI),W===n.UNSIGNED_INT&&(J=n.R32UI),W===n.BYTE&&(J=n.R8I),W===n.SHORT&&(J=n.R16I),W===n.INT&&(J=n.R32I)),w===n.RG&&(W===n.FLOAT&&(J=n.RG32F),W===n.HALF_FLOAT&&(J=n.RG16F),W===n.UNSIGNED_BYTE&&(J=n.RG8)),w===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RG8UI),W===n.UNSIGNED_SHORT&&(J=n.RG16UI),W===n.UNSIGNED_INT&&(J=n.RG32UI),W===n.BYTE&&(J=n.RG8I),W===n.SHORT&&(J=n.RG16I),W===n.INT&&(J=n.RG32I)),w===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGB8UI),W===n.UNSIGNED_SHORT&&(J=n.RGB16UI),W===n.UNSIGNED_INT&&(J=n.RGB32UI),W===n.BYTE&&(J=n.RGB8I),W===n.SHORT&&(J=n.RGB16I),W===n.INT&&(J=n.RGB32I)),w===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),W===n.UNSIGNED_INT&&(J=n.RGBA32UI),W===n.BYTE&&(J=n.RGBA8I),W===n.SHORT&&(J=n.RGBA16I),W===n.INT&&(J=n.RGBA32I)),w===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),w===n.RGBA){let Le=te?ho:tt.getTransfer($);W===n.FLOAT&&(J=n.RGBA32F),W===n.HALF_FLOAT&&(J=n.RGBA16F),W===n.UNSIGNED_BYTE&&(J=Le===lt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(P,w){let W;return P?w===null||w===or||w===Us?W=n.DEPTH24_STENCIL8:w===yi?W=n.DEPTH32F_STENCIL8:w===Ds&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===or||w===Us?W=n.DEPTH_COMPONENT24:w===yi?W=n.DEPTH_COMPONENT32F:w===Ds&&(W=n.DEPTH_COMPONENT16),W}function S(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pn&&P.minFilter!==Jn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),R(w),w.isVideoTexture&&u.delete(w)}function C(P){let w=P.target;w.removeEventListener("dispose",C),_(w)}function R(P){let w=i.get(P);if(w.__webglInit===void 0)return;let W=P.source,$=h.get(W);if($){let te=$[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&y(P),Object.keys($).length===0&&h.delete(W)}i.remove(P)}function y(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let W=P.source,$=h.get(W);delete $[w.__cacheKey],o.memory.textures--}function _(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let te=0;te<w.__webglFramebuffer[$].length;te++)n.deleteFramebuffer(w.__webglFramebuffer[$][te]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let W=P.textures;for(let $=0,te=W.length;$<te;$++){let J=i.get(W[$]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(W[$])}i.remove(P)}let E=0;function L(){E=0}function I(){let P=E;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),E+=1,P}function U(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function N(P,w){let W=i.get(P);if(P.isVideoTexture&&We(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,P,w);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+w)}function D(P,w){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Q(W,P,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+w)}function G(P,w){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Q(W,P,w);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+w)}function O(P,w){let W=i.get(P);if(P.version>0&&W.__version!==P.version){K(W,P,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+w)}let Y={[ya]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},X={[Pn]:n.NEAREST,[If]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},j={[Ff]:n.NEVER,[Hf]:n.ALWAYS,[Nf]:n.LESS,[fu]:n.LEQUAL,[Bf]:n.EQUAL,[Vf]:n.GEQUAL,[Of]:n.GREATER,[zf]:n.NOTEQUAL};function le(P,w){if(w.type===yi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Jn||w.magFilter===Qa||w.magFilter===Co||w.magFilter===gi||w.minFilter===Jn||w.minFilter===Qa||w.minFilter===Co||w.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Y[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,X[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,X[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,j[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Pn||w.minFilter!==Co&&w.minFilter!==gi||w.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ge(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let $=w.source,te=h.get($);te===void 0&&(te={},h.set($,te));let J=U(w);if(J!==P.__cacheKey){te[J]===void 0&&(te[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[J].usedTimes++;let Le=te[P.__cacheKey];Le!==void 0&&(te[P.__cacheKey].usedTimes--,Le.usedTimes===0&&y(w)),P.__cacheKey=J,P.__webglTexture=te[J].texture}return W}function xe(P,w,W){return Math.floor(Math.floor(P/W)/w)}function _e(P,w,W,$){let J=P.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,W,$,w.data);else{J.sort((se,pe)=>se.start-pe.start);let Le=0;for(let se=1;se<J.length;se++){let pe=J[Le],ke=J[se],Re=pe.start+pe.count,fe=xe(ke.start,w.width,4),He=xe(pe.start,w.width,4);ke.start<=Re+1&&fe===He&&xe(ke.start+ke.count-1,w.width,4)===fe?pe.count=Math.max(pe.count,ke.start+ke.count-pe.start):(++Le,J[Le]=ke)}J.length=Le+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),Ae=n.getParameter(n.UNPACK_SKIP_PIXELS),Ce=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let se=0,pe=J.length;se<pe;se++){let ke=J[se],Re=Math.floor(ke.start/4),fe=Math.ceil(ke.count/4),He=Re%w.width,B=Math.floor(Re/w.width),oe=fe,ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,He),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,He,B,oe,ce,W,$,w.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function Q(P,w,W){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);let te=ge(P,w),J=w.source;t.bindTexture($,P.__webglTexture,n.TEXTURE0+W);let Le=i.get(J);if(J.version!==Le.__version||te===!0){t.activeTexture(n.TEXTURE0+W);let ae=tt.getPrimaries(tt.workingColorSpace),Ae=w.colorSpace===Oi?null:tt.getPrimaries(w.colorSpace),Ce=w.colorSpace===Oi||ae===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let se=x(w.image,!1,r.maxTextureSize);se=Nt(w,se);let pe=s.convert(w.format,w.colorSpace),ke=s.convert(w.type),Re=M(w.internalFormat,pe,ke,w.colorSpace,w.isVideoTexture);le($,w);let fe,He=w.mipmaps,B=w.isVideoTexture!==!0,oe=Le.__version===void 0||te===!0,ce=J.dataReady,be=S(w,se);if(w.isDepthTexture)Re=v(w.format===Fs,w.type),oe&&(B?t.texStorage2D(n.TEXTURE_2D,1,Re,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,pe,ke,null));else if(w.isDataTexture)if(He.length>0){B&&oe&&t.texStorage2D(n.TEXTURE_2D,be,Re,He[0].width,He[0].height);for(let ie=0,ee=He.length;ie<ee;ie++)fe=He[ie],B?ce&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe.width,fe.height,pe,ke,fe.data):t.texImage2D(n.TEXTURE_2D,ie,Re,fe.width,fe.height,0,pe,ke,fe.data);w.generateMipmaps=!1}else B?(oe&&t.texStorage2D(n.TEXTURE_2D,be,Re,se.width,se.height),ce&&_e(w,se,pe,ke)):t.texImage2D(n.TEXTURE_2D,0,Re,se.width,se.height,0,pe,ke,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){B&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Re,He[0].width,He[0].height,se.depth);for(let ie=0,ee=He.length;ie<ee;ie++)if(fe=He[ie],w.format!==Dn)if(pe!==null)if(B){if(ce)if(w.layerUpdates.size>0){let Se=bu(fe.width,fe.height,w.format,w.type);for(let Ne of w.layerUpdates){let ft=fe.data.subarray(Ne*Se/fe.data.BYTES_PER_ELEMENT,(Ne+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ne,fe.width,fe.height,1,pe,ft)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,se.depth,pe,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Re,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,fe.width,fe.height,se.depth,pe,ke,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Re,fe.width,fe.height,se.depth,0,pe,ke,fe.data)}else{B&&oe&&t.texStorage2D(n.TEXTURE_2D,be,Re,He[0].width,He[0].height);for(let ie=0,ee=He.length;ie<ee;ie++)fe=He[ie],w.format!==Dn?pe!==null?B?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,fe.width,fe.height,pe,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Re,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ce&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe.width,fe.height,pe,ke,fe.data):t.texImage2D(n.TEXTURE_2D,ie,Re,fe.width,fe.height,0,pe,ke,fe.data)}else if(w.isDataArrayTexture)if(B){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Re,se.width,se.height,se.depth),ce)if(w.layerUpdates.size>0){let ie=bu(se.width,se.height,w.format,w.type);for(let ee of w.layerUpdates){let Se=se.data.subarray(ee*ie/se.data.BYTES_PER_ELEMENT,(ee+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,pe,ke,Se)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,pe,ke,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,se.width,se.height,se.depth,0,pe,ke,se.data);else if(w.isData3DTexture)B?(oe&&t.texStorage3D(n.TEXTURE_3D,be,Re,se.width,se.height,se.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,pe,ke,se.data)):t.texImage3D(n.TEXTURE_3D,0,Re,se.width,se.height,se.depth,0,pe,ke,se.data);else if(w.isFramebufferTexture){if(oe)if(B)t.texStorage2D(n.TEXTURE_2D,be,Re,se.width,se.height);else{let ie=se.width,ee=se.height;for(let Se=0;Se<be;Se++)t.texImage2D(n.TEXTURE_2D,Se,Re,ie,ee,0,pe,ke,null),ie>>=1,ee>>=1}}else if(He.length>0){if(B&&oe){let ie=Et(He[0]);t.texStorage2D(n.TEXTURE_2D,be,Re,ie.width,ie.height)}for(let ie=0,ee=He.length;ie<ee;ie++)fe=He[ie],B?ce&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,pe,ke,fe):t.texImage2D(n.TEXTURE_2D,ie,Re,pe,ke,fe);w.generateMipmaps=!1}else if(B){if(oe){let ie=Et(se);t.texStorage2D(n.TEXTURE_2D,be,Re,ie.width,ie.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,ke,se)}else t.texImage2D(n.TEXTURE_2D,0,Re,pe,ke,se);m(w)&&p($),Le.__version=J.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function K(P,w,W){if(w.image.length!==6)return;let $=ge(P,w),te=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+W);let J=i.get(te);if(te.version!==J.__version||$===!0){t.activeTexture(n.TEXTURE0+W);let Le=tt.getPrimaries(tt.workingColorSpace),ae=w.colorSpace===Oi?null:tt.getPrimaries(w.colorSpace),Ae=w.colorSpace===Oi||Le===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ce=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,pe=[];for(let ee=0;ee<6;ee++)!Ce&&!se?pe[ee]=x(w.image[ee],!0,r.maxCubemapSize):pe[ee]=se?w.image[ee].image:w.image[ee],pe[ee]=Nt(w,pe[ee]);let ke=pe[0],Re=s.convert(w.format,w.colorSpace),fe=s.convert(w.type),He=M(w.internalFormat,Re,fe,w.colorSpace),B=w.isVideoTexture!==!0,oe=J.__version===void 0||$===!0,ce=te.dataReady,be=S(w,ke);le(n.TEXTURE_CUBE_MAP,w);let ie;if(Ce){B&&oe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,He,ke.width,ke.height);for(let ee=0;ee<6;ee++){ie=pe[ee].mipmaps;for(let Se=0;Se<ie.length;Se++){let Ne=ie[Se];w.format!==Dn?Re!==null?B?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,Ne.width,Ne.height,Re,Ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,He,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,Ne.width,Ne.height,Re,fe,Ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,He,Ne.width,Ne.height,0,Re,fe,Ne.data)}}}else{if(ie=w.mipmaps,B&&oe){ie.length>0&&be++;let ee=Et(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,He,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){B?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,pe[ee].width,pe[ee].height,Re,fe,pe[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,He,pe[ee].width,pe[ee].height,0,Re,fe,pe[ee].data);for(let Se=0;Se<ie.length;Se++){let ft=ie[Se].image[ee].image;B?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,ft.width,ft.height,Re,fe,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,He,ft.width,ft.height,0,Re,fe,ft.data)}}else{B?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,fe,pe[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,He,Re,fe,pe[ee]);for(let Se=0;Se<ie.length;Se++){let Ne=ie[Se];B?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,Re,fe,Ne.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,He,Re,fe,Ne.image[ee])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),J.__version=te.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function he(P,w,W,$,te,J){let Le=s.convert(W.format,W.colorSpace),ae=s.convert(W.type),Ae=M(W.internalFormat,Le,ae,W.colorSpace),Ce=i.get(w),se=i.get(W);if(se.__renderTarget=w,!Ce.__hasExternalTextures){let pe=Math.max(1,w.width>>J),ke=Math.max(1,w.height>>J);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Ae,pe,ke,w.depth,0,Le,ae,null):t.texImage2D(te,J,Ae,pe,ke,0,Le,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),Te(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,te,se.__webglTexture,0,_t(w)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,te,se.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(P,w,W){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let $=w.depthTexture,te=$&&$.isDepthTexture?$.type:null,J=v(w.stencilBuffer,te),Le=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=_t(w);Te(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,J,w.width,w.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,J,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,J,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,P)}else{let $=w.textures;for(let te=0;te<$.length;te++){let J=$[te],Le=s.convert(J.format,J.colorSpace),ae=s.convert(J.type),Ae=M(J.internalFormat,Le,ae,J.colorSpace),Ce=_t(w);W&&Te(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,Ae,w.width,w.height):Te(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce,Ae,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let te=$.__webglTexture,J=_t(w);if(w.depthTexture.format===ws)Te(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(w.depthTexture.format===Fs)Te(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Be(P){let w=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",te)};$.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=$}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?me(w.__webglFramebuffer[0],P):me(w.__webglFramebuffer,P)}else if(W){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),Ee(w.__webglDepthbuffer[$],P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}else{let $=P.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Ee(w.__webglDepthbuffer,P,!1);else{let te=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(P,w,W){let $=i.get(P);w!==void 0&&he($.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Be(P)}function k(P){let w=P.texture,W=i.get(P),$=i.get(w);P.addEventListener("dispose",C);let te=P.textures,J=P.isWebGLCubeRenderTarget===!0,Le=te.length>1;if(Le||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),J){W.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer[ae]=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)W.__webglFramebuffer[ae][Ae]=n.createFramebuffer()}else W.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){W.__webglFramebuffer=[];for(let ae=0;ae<w.mipmaps.length;ae++)W.__webglFramebuffer[ae]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ae=0,Ae=te.length;ae<Ae;ae++){let Ce=i.get(te[ae]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Te(P)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let Ae=te[ae];W.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ae]);let Ce=s.convert(Ae.format,Ae.colorSpace),se=s.convert(Ae.type),pe=M(Ae.internalFormat,Ce,se,Ae.colorSpace,P.isXRRenderTarget===!0),ke=_t(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,pe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,W.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),le(n.TEXTURE_CUBE_MAP,w);for(let ae=0;ae<6;ae++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)he(W.__webglFramebuffer[ae][Ae],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ae);else he(W.__webglFramebuffer[ae],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ae=0,Ae=te.length;ae<Ae;ae++){let Ce=te[ae],se=i.get(Ce),pe=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,se.__webglTexture),le(pe,Ce),he(W.__webglFramebuffer,P,Ce,n.COLOR_ATTACHMENT0+ae,pe,0),m(Ce)&&p(pe)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,$.__webglTexture),le(ae,w),w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)he(W.__webglFramebuffer[Ae],P,w,n.COLOR_ATTACHMENT0,ae,Ae);else he(W.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,ae,0);m(w)&&p(ae),t.unbindTexture()}P.depthBuffer&&Be(P)}function yt(P){let w=P.textures;for(let W=0,$=w.length;W<$;W++){let te=w[W];if(m(te)){let J=b(P),Le=i.get(te).__webglTexture;t.bindTexture(J,Le),p(J),t.unbindTexture()}}}let Oe=[],Ue=[];function we(P){if(P.samples>0){if(Te(P)===!1){let w=P.textures,W=P.width,$=P.height,te=n.COLOR_BUFFER_BIT,J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(P),ae=w.length>1;if(ae)for(let Ce=0;Ce<w.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ae=P.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ce=0;Ce<w.length;Ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let se=i.get(w[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,W,$,0,0,W,$,te,n.NEAREST),c===!0&&(Oe.length=0,Ue.length=0,Oe.push(n.COLOR_ATTACHMENT0+Ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Oe.push(J),Ue.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ue)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ce=0;Ce<w.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ce]);let se=i.get(w[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function _t(P){return Math.min(r.maxSamples,P.samples)}function Te(P){let w=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function We(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Nt(P,w){let W=P.colorSpace,$=P.format,te=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Pr&&W!==Oi&&(tt.getTransfer(W)===lt?($!==Dn||te!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),w}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Ft,this.setupRenderTarget=k,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Te}function f_(n,e){function t(i,r=Oi){let s,o=tt.getTransfer(r);if(i===xi)return n.UNSIGNED_BYTE;if(i===Ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return n.BYTE;if(i===ru)return n.SHORT;if(i===Ds)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===ks)return n.HALF_FLOAT;if(i===au)return n.ALPHA;if(i===lu)return n.RGB;if(i===Dn)return n.RGBA;if(i===ws)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===cu)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===uu)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===Ro||i===Lo||i===Po||i===Io)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ro)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ro)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===nl||i===il||i===rl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===ol||i===al)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sl||i===ol)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===al)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ll||i===cl||i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===yl||i===_l||i===vl||i===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ll)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ml||i===Sl||i===wl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ml)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Al||i===El||i===Cl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function g_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),M=b.envMap,v=b.envMapRotation;M&&(m.envMap.value=M,Br.copy(v),Br.x*=-1,Br.y*=-1,Br.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Br)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function x_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let v=M.program;i.uniformBlockBinding(b,v)}function l(b,M){let v=r[b.id];v===void 0&&(g(b),v=u(b),r[b.id]=v,b.addEventListener("dispose",m));let S=M.program;i.updateUBOMapping(b,S);let T=e.render.frame;s[b.id]!==T&&(h(b),s[b.id]=T)}function u(b){let M=f();b.__bindingPointIndex=M;let v=n.createBuffer(),S=b.__size,T=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let M=r[b.id],v=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,C=v.length;T<C;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let y=0,_=R.length;y<_;y++){let E=R[y];if(d(E,T,y,S)===!0){let L=E.__offset,I=Array.isArray(E.value)?E.value:[E.value],U=0;for(let N=0;N<I.length;N++){let D=I[N],G=x(D);typeof D=="number"||typeof D=="boolean"?(E.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,L+U,E.__data)):D.isMatrix3?(E.__data[0]=D.elements[0],E.__data[1]=D.elements[1],E.__data[2]=D.elements[2],E.__data[3]=0,E.__data[4]=D.elements[3],E.__data[5]=D.elements[4],E.__data[6]=D.elements[5],E.__data[7]=0,E.__data[8]=D.elements[6],E.__data[9]=D.elements[7],E.__data[10]=D.elements[8],E.__data[11]=0):(D.toArray(E.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,M,v,S){let T=b.value,C=M+"_"+v;if(S[C]===void 0)return typeof T=="number"||typeof T=="boolean"?S[C]=T:S[C]=T.clone(),!0;{let R=S[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return S[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){let M=b.uniforms,v=0,S=16;for(let C=0,R=M.length;C<R;C++){let y=Array.isArray(M[C])?M[C]:[M[C]];for(let _=0,E=y.length;_<E;_++){let L=y[_],I=Array.isArray(L.value)?L.value:[L.value];for(let U=0,N=I.length;U<N;U++){let D=I[U],G=x(D),O=v%S,Y=O%G.boundary,X=O+Y;v+=Y,X!==0&&S-X<G.storage&&(v+=S-X),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=G.storage}}}let T=v%S;return T>0&&(v+=S-T),b.__size=v,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var X0,Z0,q0,Q0,Y0,J0,$0,K0,j0,eg,tg,ng,ig,rg,sg,og,ag,lg,cg,ug,hg,fg,dg,pg,mg,gg,xg,yg,_g,vg,bg,Mg,Sg,wg,Tg,Ag,Eg,Cg,Rg,Lg,Pg,Ig,Dg,kg,Ug,Fg,Ng,Bg,Og,zg,Vg,Hg,Gg,Wg,Xg,Zg,qg,Qg,Yg,Jg,$g,Kg,jg,e1,t1,n1,i1,r1,s1,o1,a1,l1,c1,u1,h1,f1,d1,p1,m1,g1,x1,y1,_1,v1,b1,M1,S1,w1,T1,A1,E1,C1,R1,L1,P1,I1,D1,k1,U1,F1,N1,B1,O1,z1,V1,H1,G1,W1,X1,Z1,q1,Q1,Y1,J1,$1,K1,j1,ex,tx,nx,ix,rx,sx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,xx,yx,_x,vx,bx,Mx,Sx,Xe,ue,_i,Rl,Nr,wx,Os,Qf,zr,Su,Yf,wu,Tu,Au,Eu,Or,Bs,Jf,Px,Il,yd,ed,_d,vd,bd,td,nd,id,rd,sd,Ru,Lu,Pu,Cu,zs,Cy,Ry,ld,Pl,By,Oy,Vy,Yy,Du,ku,n_,o_,a_,c_,d_,p_,Uu,Fu,Br,m_,Dl,Tn=et(()=>{Mu();Mu();X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Z0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,K0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,eg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ig=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ng=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Og=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,v1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,L1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,k1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ax=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,px=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:X0,alphahash_pars_fragment:Z0,alphamap_fragment:q0,alphamap_pars_fragment:Q0,alphatest_fragment:Y0,alphatest_pars_fragment:J0,aomap_fragment:$0,aomap_pars_fragment:K0,batching_pars_vertex:j0,batching_vertex:eg,begin_vertex:tg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:rg,bumpmap_pars_fragment:sg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:lg,clipping_planes_vertex:cg,color_fragment:ug,color_pars_fragment:hg,color_pars_vertex:fg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:gg,displacementmap_pars_vertex:xg,displacementmap_vertex:yg,emissivemap_fragment:_g,emissivemap_pars_fragment:vg,colorspace_fragment:bg,colorspace_pars_fragment:Mg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:Ng,envmap_vertex:Eg,fog_vertex:Cg,fog_pars_vertex:Rg,fog_fragment:Lg,fog_pars_fragment:Pg,gradientmap_pars_fragment:Ig,lightmap_pars_fragment:Dg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Ug,lights_pars_begin:Fg,lights_toon_fragment:Bg,lights_toon_pars_fragment:Og,lights_phong_fragment:zg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:Zg,logdepthbuf_fragment:qg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:Yg,logdepthbuf_vertex:Jg,map_fragment:$g,map_pars_fragment:Kg,map_particle_fragment:jg,map_particle_pars_fragment:e1,metalnessmap_fragment:t1,metalnessmap_pars_fragment:n1,morphinstance_vertex:i1,morphcolor_vertex:r1,morphnormal_vertex:s1,morphtarget_pars_vertex:o1,morphtarget_vertex:a1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:u1,normal_pars_vertex:h1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:y1,packing:_1,premultiplied_alpha_fragment:v1,project_vertex:b1,dithering_fragment:M1,dithering_pars_fragment:S1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:E1,shadowmap_vertex:C1,shadowmask_pars_fragment:R1,skinbase_vertex:L1,skinning_pars_vertex:P1,skinning_vertex:I1,skinnormal_vertex:D1,specularmap_fragment:k1,specularmap_pars_fragment:U1,tonemapping_fragment:F1,tonemapping_pars_fragment:N1,transmission_fragment:B1,transmission_pars_fragment:O1,uv_pars_fragment:z1,uv_pars_vertex:V1,uv_vertex:H1,worldpos_vertex:G1,background_vert:W1,background_frag:X1,backgroundCube_vert:Z1,backgroundCube_frag:q1,cube_vert:Q1,cube_frag:Y1,depth_vert:J1,depth_frag:$1,distanceRGBA_vert:K1,distanceRGBA_frag:j1,equirect_vert:ex,equirect_frag:tx,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:rx,meshbasic_frag:sx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:lx,meshmatcap_frag:cx,meshnormal_vert:ux,meshnormal_frag:hx,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:gx,meshtoon_frag:xx,points_vert:yx,points_frag:_x,shadow_vert:vx,shadow_frag:bx,sprite_vert:Mx,sprite_frag:Sx},ue={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},_i={basic:{uniforms:Qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ne(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Qt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Qt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ne(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Qt([ue.points,ue.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Qt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Qt([ue.common,ue.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Qt([ue.sprite,ue.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Qt([ue.common,ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Qt([ue.lights,ue.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};_i.physical={uniforms:Qt([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};Rl={r:0,b:0,g:0},Nr=new $n,wx=new Tt;Os=4,Qf=[.125,.215,.35,.446,.526,.582],zr=20,Su=new Is,Yf=new ne,wu=null,Tu=0,Au=0,Eu=!1,Or=(1+Math.sqrt(5))/2,Bs=1/Or,Jf=[new F(-Or,Bs,0),new F(Or,Bs,0),new F(-Bs,0,Or),new F(Bs,0,Or),new F(0,Or,-Bs),new F(0,Or,Bs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Px=new F,Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Px}=s;wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wu,Tu,Au),this._renderer.xr.enabled=Eu,e.scissorTest=!1,Ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wu=this._renderer.getRenderTarget(),Tu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:ks,format:Dn,colorSpace:Pr,depthBuffer:!1},r=$f(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ix(s)),this._blurMaterial=Dx(s,e,t)}return r}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Su)}_sceneToCubeUV(e,t,i,r,s){let c=new fn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(Yf),f.toneMapping=Bi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Kn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new $e(new Rs,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Yf),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[M],s.y,s.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[M],s.z)):(c.up.set(0,l[M],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[M]));let S=this._cubeSize;Ll(r,v*S,M>2?S:0,S,S),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=h,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===kr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Ll(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Su)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Jf[(r-s-1)%Jf.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new $e(this._lodPlanes[r],l),h=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*zr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):zr;m>zr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zr}`);let p=[],b=0;for(let C=0;C<zr;++C){let R=C/x,y=Math.exp(-R*R/2);p.push(y),C===0?b+=y:C<m&&(b+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;let v=this._sizeLods[r],S=3*v*(r>M-Os?r-M+Os:0),T=4*(this._cubeSize-v);Ll(t,S,T,3*v,2*v),c.setRenderTarget(t),c.render(f,Su)}};yd=new Sn,ed=new So(1,1),_d=new mo,vd=new Sa,bd=new vo,td=[],nd=[],id=new Float32Array(16),rd=new Float32Array(9),sd=new Float32Array(4);Ru=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;zs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Ey(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};Cy=37297,Ry=0;ld=new ze;Pl=new F;By=/^[ \t]*#include +<([\w\d./]+)>/gm;Oy=new Map;Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Yy=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ku(e),t.set(e,i)),i}},ku=class{constructor(e){this.id=Yy++,this.code=e,this.usedTimes=0}};n_=0;o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;c_={[Oa]:za,[Va]:Wa,[Ha]:Xa,[Lr]:Ga,[za]:Oa,[Wa]:Va,[Xa]:Ha,[Ga]:Lr};d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new jt({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Ir(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Fi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Uu,p={},b=t.getContextAttributes(),M=null,v=null,S=[],T=[],C=new nt,R=null,y=new fn;y.viewport=new vt;let _=new fn;_.viewport=new vt;let E=[y,_],L=new Ba,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let K=S[Q];return K===void 0&&(K=new Ls,S[Q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Q){let K=S[Q];return K===void 0&&(K=new Ls,S[Q]=K),K.getGripSpace()},this.getHand=function(Q){let K=S[Q];return K===void 0&&(K=new Ls,S[Q]=K),K.getHandSpace()};function N(Q){let K=T.indexOf(Q.inputSource);if(K===-1)return;let he=S[K];he!==void 0&&(he.update(Q.inputSource,Q.frame,l||o),he.dispatchEvent({type:Q.type,data:Q.inputSource}))}function D(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",G);for(let Q=0;Q<S.length;Q++){let K=T[Q];K!==null&&(T[Q]=null,S[Q].disconnect(K))}I=null,U=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(M),d=null,h=null,f=null,r=null,v=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",D),r.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ee=null,me=null;b.depth&&(me=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=b.stencil?Fs:ws,Ee=b.stencil?Us:or);let Be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Be),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new In(h.textureWidth,h.textureHeight,{format:Dn,type:xi,depthTexture:new So(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let he={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new In(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),_e.setContext(r),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Q){for(let K=0;K<Q.removed.length;K++){let he=Q.removed[K],Ee=T.indexOf(he);Ee>=0&&(T[Ee]=null,S[Ee].disconnect(he))}for(let K=0;K<Q.added.length;K++){let he=Q.added[K],Ee=T.indexOf(he);if(Ee===-1){for(let Be=0;Be<S.length;Be++)if(Be>=T.length){T.push(he),Ee=Be;break}else if(T[Be]===null){T[Be]=he,Ee=Be;break}if(Ee===-1)break}let me=S[Ee];me&&me.connect(he)}}let O=new F,Y=new F;function X(Q,K,he){O.setFromMatrixPosition(K.matrixWorld),Y.setFromMatrixPosition(he.matrixWorld);let Ee=O.distanceTo(Y),me=K.projectionMatrix.elements,Be=he.projectionMatrix.elements,Ft=me[14]/(me[10]-1),k=me[14]/(me[10]+1),yt=(me[9]+1)/me[5],Oe=(me[9]-1)/me[5],Ue=(me[8]-1)/me[0],we=(Be[8]+1)/Be[0],_t=Ft*Ue,Te=Ft*we,We=Ee/(-Ue+we),Nt=We*-Ue;if(K.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Nt),Q.translateZ(We),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),me[10]===-1)Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Et=Ft+We,P=k+We,w=_t-Nt,W=Te+(Ee-Nt),$=yt*k/P*Et,te=Oe*k/P*Et;Q.projectionMatrix.makePerspective(w,W,$,te,Et,P),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function j(Q,K){K===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(K.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let K=Q.near,he=Q.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(he=m.depthFar)),L.near=_.near=y.near=K,L.far=_.far=y.far=he,(I!==L.near||U!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),I=L.near,U=L.far),L.layers.mask=Q.layers.mask|6,y.layers.mask=L.layers.mask&3,_.layers.mask=L.layers.mask&5;let Ee=Q.parent,me=L.cameras;j(L,Ee);for(let Be=0;Be<me.length;Be++)j(me[Be],Ee);me.length===2?X(L,y,_):L.projectionMatrix.copy(y.projectionMatrix),le(Q,L,Ee)};function le(Q,K,he){he===null?Q.matrix.copy(K.matrixWorld):(Q.matrix.copy(he.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(K.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(K.projectionMatrix),Q.projectionMatrixInverse.copy(K.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ts*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(Q){c=Q,h!==null&&(h.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Q){return p[Q]};let ge=null;function xe(Q,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let he=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ee=!1;he.length!==L.cameras.length&&(L.cameras.length=0,Ee=!0);for(let k=0;k<he.length;k++){let yt=he[k],Oe=null;if(d!==null)Oe=d.getViewport(yt);else{let we=f.getViewSubImage(h,yt);Oe=we.viewport,k===0&&(e.setRenderTargetTextures(v,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(v))}let Ue=E[k];Ue===void 0&&(Ue=new fn,Ue.layers.enable(k),Ue.viewport=new vt,E[k]=Ue),Ue.matrix.fromArray(yt.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(yt.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),k===0&&(L.matrix.copy(Ue.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ee===!0&&L.cameras.push(Ue)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let k=f.getDepthInformation(he[0]);k&&k.isValid&&k.texture&&m.init(k,r.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let k=0;k<he.length;k++){let yt=he[k].camera;if(yt){let Oe=p[yt];Oe||(Oe=new wo,p[yt]=Oe);let Ue=f.getCameraImage(yt);Oe.sourceTexture=Ue}}}}for(let he=0;he<S.length;he++){let Ee=T[he],me=S[he];Ee!==null&&me!==void 0&&me.update(Ee,K,l||o)}ge&&ge(Q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let _e=new xd;_e.setAnimationLoop(xe),this.setAnimationLoop=function(Q){ge=Q},this.dispose=function(){}}},Br=new $n,m_=new Tt;Dl=class{constructor(e={}){let{canvas:t=Gf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Mn;let T=0,C=0,R=null,y=-1,_=null,E=new vt,L=new vt,I=null,U=new ne(0),N=0,D=t.width,G=t.height,O=1,Y=null,X=null,j=new vt(0,0,D,G),le=new vt(0,0,D,G),ge=!1,xe=new Mo,_e=!1,Q=!1,K=new Tt,he=new F,Ee=new vt,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Ft(){return R===null?O:1}let k=i;function yt(A,z){return t.getContext(A,z)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",ie,!1),k===null){let z="webgl2";if(k=yt(z,A),k===null)throw yt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Oe,Ue,we,_t,Te,We,Nt,Et,P,w,W,$,te,J,Le,ae,Ae,Ce,se,pe,ke,Re,fe,He;function B(){Oe=new Ux(k),Oe.init(),Re=new f_(k,Oe),Ue=new Cx(k,Oe,e,Re),we=new u_(k,Oe),Ue.reversedDepthBuffer&&h&&we.buffers.depth.setReversed(!0),_t=new Bx(k),Te=new $y,We=new h_(k,Oe,we,Te,Ue,Re,_t),Nt=new Lx(v),Et=new kx(v),P=new W0(k),fe=new Ax(k,P),w=new Fx(k,P,_t,fe),W=new zx(k,w,P,_t),se=new Ox(k,Ue,We),ae=new Rx(Te),$=new Jy(v,Nt,Et,Oe,Ue,fe,ae),te=new g_(v,Te),J=new jy,Le=new s_(Oe),Ce=new Tx(v,Nt,Et,we,W,d,c),Ae=new l_(v,W,Ue),He=new x_(k,_t,Ue,we),pe=new Ex(k,Oe,_t),ke=new Nx(k,Oe,_t),_t.programs=$.programs,v.capabilities=Ue,v.extensions=Oe,v.properties=Te,v.renderLists=J,v.shadowMap=Ae,v.state=we,v.info=_t}B();let oe=new Fu(v,k);this.xr=oe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=Oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(D,G,!1))},this.getSize=function(A){return A.set(D,G)},this.setSize=function(A,z,Z=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=A,G=z,t.width=Math.floor(A*O),t.height=Math.floor(z*O),Z===!0&&(t.style.width=A+"px",t.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(D*O,G*O).floor()},this.setDrawingBufferSize=function(A,z,Z){D=A,G=z,O=Z,t.width=Math.floor(A*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(E)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,z,Z,q){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,z,Z,q),we.viewport(E.copy(j).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(le)},this.setScissor=function(A,z,Z,q){A.isVector4?le.set(A.x,A.y,A.z,A.w):le.set(A,z,Z,q),we.scissor(L.copy(le).multiplyScalar(O).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(A){we.setScissorTest(ge=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){X=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,Z=!0){let q=0;if(A){let V=!1;if(R!==null){let re=R.texture.format;V=re===el||re===ja||re===Ka}if(V){let re=R.texture.type,de=re===xi||re===or||re===Ds||re===Us||re===Ja||re===$a,Me=Ce.getClearColor(),ve=Ce.getClearAlpha(),De=Me.r,Fe=Me.g,Pe=Me.b;de?(g[0]=De,g[1]=Fe,g[2]=Pe,g[3]=ve,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=De,x[1]=Fe,x[2]=Pe,x[3]=ve,k.clearBufferiv(k.COLOR,0,x))}else q|=k.COLOR_BUFFER_BIT}z&&(q|=k.DEPTH_BUFFER_BIT),Z&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ce.dispose(),J.dispose(),Le.dispose(),Te.dispose(),Nt.dispose(),Et.dispose(),W.dispose(),fe.dispose(),He.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",di),oe.removeEventListener("sessionend",Ph),Mr.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let A=_t.autoReset,z=Ae.enabled,Z=Ae.autoUpdate,q=Ae.needsUpdate,V=Ae.type;B(),_t.autoReset=A,Ae.enabled=z,Ae.autoUpdate=Z,Ae.needsUpdate=q,Ae.type=V}function ie(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let z=A.target;z.removeEventListener("dispose",ee),Se(z)}function Se(A){Ne(A),Te.remove(A)}function Ne(A){let z=Te.get(A).programs;z!==void 0&&(z.forEach(function(Z){$.releaseProgram(Z)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,Z,q,V,re){z===null&&(z=me);let de=V.isMesh&&V.matrixWorld.determinant()<0,Me=Om(A,z,Z,q,V);we.setMaterial(q,de);let ve=Z.index,De=1;if(q.wireframe===!0){if(ve=w.getWireframeAttribute(Z),ve===void 0)return;De=2}let Fe=Z.drawRange,Pe=Z.attributes.position,Qe=Fe.start*De,ut=(Fe.start+Fe.count)*De;re!==null&&(Qe=Math.max(Qe,re.start*De),ut=Math.min(ut,(re.start+re.count)*De)),ve!==null?(Qe=Math.max(Qe,0),ut=Math.min(ut,ve.count)):Pe!=null&&(Qe=Math.max(Qe,0),ut=Math.min(ut,Pe.count));let At=ut-Qe;if(At<0||At===1/0)return;fe.setup(V,q,Me,Z,ve);let dt,ht=pe;if(ve!==null&&(dt=P.get(ve),ht=ke,ht.setIndex(dt)),V.isMesh)q.wireframe===!0?(we.setLineWidth(q.wireframeLinewidth*Ft()),ht.setMode(k.LINES)):ht.setMode(k.TRIANGLES);else if(V.isLine){let Ie=q.linewidth;Ie===void 0&&(Ie=1),we.setLineWidth(Ie*Ft()),V.isLineSegments?ht.setMode(k.LINES):V.isLineLoop?ht.setMode(k.LINE_LOOP):ht.setMode(k.LINE_STRIP)}else V.isPoints?ht.setMode(k.POINTS):V.isSprite&&ht.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))ht.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ie=V._multiDrawStarts,St=V._multiDrawCounts,rt=V._multiDrawCount,yn=ve?P.get(ve).bytesPerElement:1,cs=Te.get(q).currentProgram.getUniforms();for(let _n=0;_n<rt;_n++)cs.setValue(k,"_gl_DrawID",_n),ht.render(Ie[_n]/yn,St[_n])}else if(V.isInstancedMesh)ht.renderInstances(Qe,At,V.count);else if(Z.isInstancedBufferGeometry){let Ie=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,St=Math.min(Z.instanceCount,Ie);ht.renderInstances(Qe,At,St)}else ht.render(Qe,At)};function ft(A,z,Z){A.transparent===!0&&A.side===ct&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,Yo(A,z,Z),A.side=Ui,A.needsUpdate=!0,Yo(A,z,Z),A.side=ct):Yo(A,z,Z)}this.compile=function(A,z,Z=null){Z===null&&(Z=A),p=Le.get(Z),p.init(z),M.push(p),Z.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),A!==Z&&A.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let q=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let re=V.material;if(re)if(Array.isArray(re))for(let de=0;de<re.length;de++){let Me=re[de];ft(Me,Z,V),q.add(Me)}else ft(re,Z,V),q.add(re)}),p=M.pop(),q},this.compileAsync=function(A,z,Z=null){let q=this.compile(A,z,Z);return new Promise(V=>{function re(){if(q.forEach(function(de){Te.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){V(A);return}setTimeout(re,10)}Oe.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ot=null;function Ci(A){ot&&ot(A)}function di(){Mr.stop()}function Ph(){Mr.start()}let Mr=new xd;Mr.setAnimationLoop(Ci),typeof self<"u"&&Mr.setContext(self),this.setAnimationLoop=function(A){ot=A,oe.setAnimationLoop(A),A===null?Mr.stop():Mr.start()},oe.addEventListener("sessionstart",di),oe.addEventListener("sessionend",Ph),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,R),p=Le.get(A,M.length),p.init(z),M.push(p),K.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),xe.setFromProjectionMatrix(K,Yn,z.reversedDepth),Q=this.localClippingEnabled,_e=ae.init(this.clippingPlanes,Q),m=J.get(A,b.length),m.init(),b.push(m),oe.enabled===!0&&oe.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&xc(re,z,-1/0,v.sortObjects)}xc(A,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Y,X),Be=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Be&&Ce.addToRenderList(m,A),this.info.render.frame++,_e===!0&&ae.beginShadows();let Z=p.state.shadowsArray;Ae.render(Z,A,z),_e===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(p.setupLights(),z.isArrayCamera){let re=z.cameras;if(V.length>0)for(let de=0,Me=re.length;de<Me;de++){let ve=re[de];Dh(q,V,A,ve)}Be&&Ce.render(A);for(let de=0,Me=re.length;de<Me;de++){let ve=re[de];Ih(m,A,ve,ve.viewport)}}else V.length>0&&Dh(q,V,A,z),Be&&Ce.render(A),Ih(m,A,z);R!==null&&C===0&&(We.updateMultisampleRenderTarget(R),We.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,z),fe.resetDefaultState(),y=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],_e===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function xc(A,z,Z,q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||xe.intersectsSprite(A)){q&&Ee.setFromMatrixPosition(A.matrixWorld).applyMatrix4(K);let de=W.update(A),Me=A.material;Me.visible&&m.push(A,de,Me,Z,Ee.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||xe.intersectsObject(A))){let de=W.update(A),Me=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ee.copy(A.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ee.copy(de.boundingSphere.center)),Ee.applyMatrix4(A.matrixWorld).applyMatrix4(K)),Array.isArray(Me)){let ve=de.groups;for(let De=0,Fe=ve.length;De<Fe;De++){let Pe=ve[De],Qe=Me[Pe.materialIndex];Qe&&Qe.visible&&m.push(A,de,Qe,Z,Ee.z,Pe)}}else Me.visible&&m.push(A,de,Me,Z,Ee.z,null)}}let re=A.children;for(let de=0,Me=re.length;de<Me;de++)xc(re[de],z,Z,q)}function Ih(A,z,Z,q){let V=A.opaque,re=A.transmissive,de=A.transparent;p.setupLightsView(Z),_e===!0&&ae.setGlobalState(v.clippingPlanes,Z),q&&we.viewport(E.copy(q)),V.length>0&&Qo(V,z,Z),re.length>0&&Qo(re,z,Z),de.length>0&&Qo(de,z,Z),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Dh(A,z,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new In(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?ks:xi,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let re=p.state.transmissionRenderTarget[q.id],de=q.viewport||E;re.setSize(de.z*v.transmissionResolutionScale,de.w*v.transmissionResolutionScale);let Me=v.getRenderTarget(),ve=v.getActiveCubeFace(),De=v.getActiveMipmapLevel();v.setRenderTarget(re),v.getClearColor(U),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),Be&&Ce.render(Z);let Fe=v.toneMapping;v.toneMapping=Bi;let Pe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),_e===!0&&ae.setGlobalState(v.clippingPlanes,q),Qo(A,Z,q),We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ut=0,At=z.length;ut<At;ut++){let dt=z[ut],ht=dt.object,Ie=dt.geometry,St=dt.material,rt=dt.group;if(St.side===ct&&ht.layers.test(q.layers)){let yn=St.side;St.side=en,St.needsUpdate=!0,kh(ht,Z,q,Ie,St,rt),St.side=yn,St.needsUpdate=!0,Qe=!0}}Qe===!0&&(We.updateMultisampleRenderTarget(re),We.updateRenderTargetMipmap(re))}v.setRenderTarget(Me,ve,De),v.setClearColor(U,N),Pe!==void 0&&(q.viewport=Pe),v.toneMapping=Fe}function Qo(A,z,Z){let q=z.isScene===!0?z.overrideMaterial:null;for(let V=0,re=A.length;V<re;V++){let de=A[V],Me=de.object,ve=de.geometry,De=de.group,Fe=de.material;Fe.allowOverride===!0&&q!==null&&(Fe=q),Me.layers.test(Z.layers)&&kh(Me,z,Z,ve,Fe,De)}}function kh(A,z,Z,q,V,re){A.onBeforeRender(v,z,Z,q,V,re),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(v,z,Z,q,A,re),V.transparent===!0&&V.side===ct&&V.forceSinglePass===!1?(V.side=en,V.needsUpdate=!0,v.renderBufferDirect(Z,z,q,V,A,re),V.side=Ui,V.needsUpdate=!0,v.renderBufferDirect(Z,z,q,V,A,re),V.side=ct):v.renderBufferDirect(Z,z,q,V,A,re),A.onAfterRender(v,z,Z,q,V,re)}function Yo(A,z,Z){z.isScene!==!0&&(z=me);let q=Te.get(A),V=p.state.lights,re=p.state.shadowsArray,de=V.state.version,Me=$.getParameters(A,V.state,re,z,Z),ve=$.getProgramCacheKey(Me),De=q.programs;q.environment=A.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(A.isMeshStandardMaterial?Et:Nt).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",ee),De=new Map,q.programs=De);let Fe=De.get(ve);if(Fe!==void 0){if(q.currentProgram===Fe&&q.lightsStateVersion===de)return Fh(A,Me),Fe}else Me.uniforms=$.getUniforms(A),A.onBeforeCompile(Me,v),Fe=$.acquireProgram(Me,ve),De.set(ve,Fe),q.uniforms=Me.uniforms;let Pe=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),Fh(A,Me),q.needsLights=Vm(A),q.lightsStateVersion=de,q.needsLights&&(Pe.ambientLightColor.value=V.state.ambient,Pe.lightProbe.value=V.state.probe,Pe.directionalLights.value=V.state.directional,Pe.directionalLightShadows.value=V.state.directionalShadow,Pe.spotLights.value=V.state.spot,Pe.spotLightShadows.value=V.state.spotShadow,Pe.rectAreaLights.value=V.state.rectArea,Pe.ltc_1.value=V.state.rectAreaLTC1,Pe.ltc_2.value=V.state.rectAreaLTC2,Pe.pointLights.value=V.state.point,Pe.pointLightShadows.value=V.state.pointShadow,Pe.hemisphereLights.value=V.state.hemi,Pe.directionalShadowMap.value=V.state.directionalShadowMap,Pe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pe.spotShadowMap.value=V.state.spotShadowMap,Pe.spotLightMatrix.value=V.state.spotLightMatrix,Pe.spotLightMap.value=V.state.spotLightMap,Pe.pointShadowMap.value=V.state.pointShadowMap,Pe.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Fe,q.uniformsList=null,Fe}function Uh(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=zs.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function Fh(A,z){let Z=Te.get(A);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Om(A,z,Z,q,V){z.isScene!==!0&&(z=me),We.resetTextureUnits();let re=z.fog,de=q.isMeshStandardMaterial?z.environment:null,Me=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Pr,ve=(q.isMeshStandardMaterial?Et:Nt).get(q.envMap||de),De=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Fe=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!Z.morphAttributes.position,Qe=!!Z.morphAttributes.normal,ut=!!Z.morphAttributes.color,At=Bi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(At=v.toneMapping);let dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ht=dt!==void 0?dt.length:0,Ie=Te.get(q),St=p.state.lights;if(_e===!0&&(Q===!0||A!==_)){let $t=A===_&&q.id===y;ae.setState(q,A,$t)}let rt=!1;q.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==St.state.version||Ie.outputColorSpace!==Me||V.isBatchedMesh&&Ie.batching===!1||!V.isBatchedMesh&&Ie.batching===!0||V.isBatchedMesh&&Ie.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ie.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ie.instancing===!1||!V.isInstancedMesh&&Ie.instancing===!0||V.isSkinnedMesh&&Ie.skinning===!1||!V.isSkinnedMesh&&Ie.skinning===!0||V.isInstancedMesh&&Ie.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ie.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ie.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ie.instancingMorph===!1&&V.morphTexture!==null||Ie.envMap!==ve||q.fog===!0&&Ie.fog!==re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ae.numPlanes||Ie.numIntersection!==ae.numIntersection)||Ie.vertexAlphas!==De||Ie.vertexTangents!==Fe||Ie.morphTargets!==Pe||Ie.morphNormals!==Qe||Ie.morphColors!==ut||Ie.toneMapping!==At||Ie.morphTargetsCount!==ht)&&(rt=!0):(rt=!0,Ie.__version=q.version);let yn=Ie.currentProgram;rt===!0&&(yn=Yo(q,z,V));let cs=!1,_n=!1,io=!1,wt=yn.getUniforms(),Cn=Ie.uniforms;if(we.useProgram(yn.program)&&(cs=!0,_n=!0,io=!0),q.id!==y&&(y=q.id,_n=!0),cs||_!==A){we.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(k,"projectionMatrix",A.projectionMatrix),wt.setValue(k,"viewMatrix",A.matrixWorldInverse);let hn=wt.map.cameraPosition;hn!==void 0&&hn.setValue(k,he.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&wt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&wt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),_!==A&&(_=A,_n=!0,io=!0)}if(V.isSkinnedMesh){wt.setOptional(k,V,"bindMatrix"),wt.setOptional(k,V,"bindMatrixInverse");let $t=V.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),wt.setValue(k,"boneTexture",$t.boneTexture,We))}V.isBatchedMesh&&(wt.setOptional(k,V,"batchingTexture"),wt.setValue(k,"batchingTexture",V._matricesTexture,We),wt.setOptional(k,V,"batchingIdTexture"),wt.setValue(k,"batchingIdTexture",V._indirectTexture,We),wt.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&wt.setValue(k,"batchingColorTexture",V._colorsTexture,We));let Rn=Z.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&se.update(V,Z,yn),(_n||Ie.receiveShadow!==V.receiveShadow)&&(Ie.receiveShadow=V.receiveShadow,wt.setValue(k,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Cn.envMap.value=ve,Cn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Cn.envMapIntensity.value=z.environmentIntensity),_n&&(wt.setValue(k,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&zm(Cn,io),re&&q.fog===!0&&te.refreshFogUniforms(Cn,re),te.refreshMaterialUniforms(Cn,q,O,G,p.state.transmissionRenderTarget[A.id]),zs.upload(k,Uh(Ie),Cn,We)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zs.upload(k,Uh(Ie),Cn,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&wt.setValue(k,"center",V.center),wt.setValue(k,"modelViewMatrix",V.modelViewMatrix),wt.setValue(k,"normalMatrix",V.normalMatrix),wt.setValue(k,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let $t=q.uniformsGroups;for(let hn=0,yc=$t.length;hn<yc;hn++){let Sr=$t[hn];He.update(Sr,yn),He.bind(Sr,yn)}}return yn}function zm(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Vm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,Z){let q=Te.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Te.get(A.texture).__webglTexture=z,Te.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let Z=Te.get(A);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0};let Hm=k.createFramebuffer();this.setRenderTarget=function(A,z=0,Z=0){R=A,T=z,C=Z;let q=!0,V=null,re=!1,de=!1;if(A){let ve=Te.get(A);if(ve.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(k.FRAMEBUFFER,null),q=!1;else if(ve.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(ve.__hasExternalTextures)We.rebindTextures(A,Te.get(A.texture).__webglTexture,Te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Pe=A.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(A.width!==Pe.image.width||A.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let De=A.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(de=!0);let Fe=Te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[z])?V=Fe[z][Z]:V=Fe[z],re=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?V=Te.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?V=Fe[Z]:V=Fe,E.copy(A.viewport),L.copy(A.scissor),I=A.scissorTest}else E.copy(j).multiplyScalar(O).floor(),L.copy(le).multiplyScalar(O).floor(),I=ge;if(Z!==0&&(V=Hm),we.bindFramebuffer(k.FRAMEBUFFER,V)&&q&&we.drawBuffers(A,V),we.viewport(E),we.scissor(L),we.setScissorTest(I),re){let ve=Te.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,Z)}else if(de){let ve=z;for(let De=0;De<A.textures.length;De++){let Fe=Te.get(A.textures[De]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+De,Fe.__webglTexture,Z,ve)}}else if(A!==null&&Z!==0){let ve=Te.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,Z)}y=-1},this.readRenderTargetPixels=function(A,z,Z,q,V,re,de,Me=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){we.bindFramebuffer(k.FRAMEBUFFER,ve);try{let De=A.textures[Me],Fe=De.format,Pe=De.type;if(!Ue.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-q&&Z>=0&&Z<=A.height-V&&(A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me),k.readPixels(z,Z,q,V,Re.convert(Fe),Re.convert(Pe),re))}finally{let De=R!==null?Te.get(R).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,z,Z,q,V,re,de,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve)if(z>=0&&z<=A.width-q&&Z>=0&&Z<=A.height-V){we.bindFramebuffer(k.FRAMEBUFFER,ve);let De=A.textures[Me],Fe=De.format,Pe=De.type;if(!Ue.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.bufferData(k.PIXEL_PACK_BUFFER,re.byteLength,k.STREAM_READ),A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me),k.readPixels(z,Z,q,V,Re.convert(Fe),Re.convert(Pe),0);let ut=R!==null?Te.get(R).__webglFramebuffer:null;we.bindFramebuffer(k.FRAMEBUFFER,ut);let At=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Wf(k,At,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Qe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,re),k.deleteBuffer(Qe),k.deleteSync(At),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,Z=0){let q=Math.pow(2,-Z),V=Math.floor(A.image.width*q),re=Math.floor(A.image.height*q),de=z!==null?z.x:0,Me=z!==null?z.y:0;We.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,de,Me,V,re),we.unbindTexture()};let Gm=k.createFramebuffer(),Wm=k.createFramebuffer();this.copyTextureToTexture=function(A,z,Z=null,q=null,V=0,re=null){re===null&&(V!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=V,V=0):re=0);let de,Me,ve,De,Fe,Pe,Qe,ut,At,dt=A.isCompressedTexture?A.mipmaps[re]:A.image;if(Z!==null)de=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,ve=Z.isBox3?Z.max.z-Z.min.z:1,De=Z.min.x,Fe=Z.min.y,Pe=Z.isBox3?Z.min.z:0;else{let Rn=Math.pow(2,-V);de=Math.floor(dt.width*Rn),Me=Math.floor(dt.height*Rn),A.isDataArrayTexture?ve=dt.depth:A.isData3DTexture?ve=Math.floor(dt.depth*Rn):ve=1,De=0,Fe=0,Pe=0}q!==null?(Qe=q.x,ut=q.y,At=q.z):(Qe=0,ut=0,At=0);let ht=Re.convert(z.format),Ie=Re.convert(z.type),St;z.isData3DTexture?(We.setTexture3D(z,0),St=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(We.setTexture2DArray(z,0),St=k.TEXTURE_2D_ARRAY):(We.setTexture2D(z,0),St=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let rt=k.getParameter(k.UNPACK_ROW_LENGTH),yn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),cs=k.getParameter(k.UNPACK_SKIP_PIXELS),_n=k.getParameter(k.UNPACK_SKIP_ROWS),io=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,dt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,De),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Pe);let wt=A.isDataArrayTexture||A.isData3DTexture,Cn=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Rn=Te.get(A),$t=Te.get(z),hn=Te.get(Rn.__renderTarget),yc=Te.get($t.__renderTarget);we.bindFramebuffer(k.READ_FRAMEBUFFER,hn.__webglFramebuffer),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let Sr=0;Sr<ve;Sr++)wt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(A).__webglTexture,V,Pe+Sr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.get(z).__webglTexture,re,At+Sr)),k.blitFramebuffer(De,Fe,de,Me,Qe,ut,de,Me,k.DEPTH_BUFFER_BIT,k.NEAREST);we.bindFramebuffer(k.READ_FRAMEBUFFER,null),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Te.has(A)){let Rn=Te.get(A),$t=Te.get(z);we.bindFramebuffer(k.READ_FRAMEBUFFER,Gm),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,Wm);for(let hn=0;hn<ve;hn++)wt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,V,Pe+hn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,V),Cn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.__webglTexture,re,At+hn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$t.__webglTexture,re),V!==0?k.blitFramebuffer(De,Fe,de,Me,Qe,ut,de,Me,k.COLOR_BUFFER_BIT,k.NEAREST):Cn?k.copyTexSubImage3D(St,re,Qe,ut,At+hn,De,Fe,de,Me):k.copyTexSubImage2D(St,re,Qe,ut,De,Fe,de,Me);we.bindFramebuffer(k.READ_FRAMEBUFFER,null),we.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Cn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(St,re,Qe,ut,At,de,Me,ve,ht,Ie,dt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(St,re,Qe,ut,At,de,Me,ve,ht,dt.data):k.texSubImage3D(St,re,Qe,ut,At,de,Me,ve,ht,Ie,dt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,re,Qe,ut,de,Me,ht,Ie,dt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,re,Qe,ut,dt.width,dt.height,ht,dt.data):k.texSubImage2D(k.TEXTURE_2D,re,Qe,ut,de,Me,ht,Ie,dt);k.pixelStorei(k.UNPACK_ROW_LENGTH,rt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,yn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,cs),k.pixelStorei(k.UNPACK_SKIP_ROWS,_n),k.pixelStorei(k.UNPACK_SKIP_IMAGES,io),re===0&&z.generateMipmaps&&k.generateMipmap(St),we.unbindTexture()},this.initRenderTarget=function(A){Te.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),we.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,we.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}});function Uo(n,e){let t=Hr(n.length-2,Math.floor(e)),i=e-t,r=n[rn(0,t-1)],s=n[t],o=n[t+1],a=n[Hr(n.length-1,t+2)];return s.map((c,l)=>{let u=(o[l]-r[l])*.42,f=(a[l]-c)*.42,h=o[l]-c;return c+i*(u+i*(3*h-2*u-f+i*(u+f-2*h)))})}function Vu(){let n=[],e=[],t=[],i=(o,a,c,l)=>{n.push(o,a,c),e.push(l.r,l.g,l.b)};function r(o,a,c,l=!1){let u=n.length/3;a.forEach((h,d)=>{let g=u+d*o;for(let x=0;x<o;x++){if(c(h,x*Gs/o,i),!d)continue;let m=g+x,p=g+(x+1)%o;l?t.push(m-o,m,p,p,p-o,m-o):t.push(m-o,p-o,p,p,m,m-o)}});let f=n.length/3-o;for(let h=1;h<o-1;h++)l?t.push(u,u+h,u+h+1,f,f+h+1,f+h):t.push(u,u+h+1,u+h,f,f+h,f+h+1)}function s(o,a,c,l){let u=new mt;u.setAttribute("position",new Ye(n,3)),u.setAttribute("color",new Ye(e,3)),u.setIndex(t),u.translate(-c[0],-c[1],-c[2]),u.computeVertexNormals();let f=new $e(u,l);return f.name=o,f.position.set(...c),a.add(f),f}return{sweep:r,mesh:s}}function Fl(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function M_(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=Fl(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let l of a)o.push(l-.038,l,l+.075);o.sort((l,u)=>l-u);let c=Vu();return c.sweep(r,o,(l,u,f)=>{let h=Math.round(u/Gs*r),d=Hr(h,r-h),g=Uo(i,l)[5],x=d<=s,m=(h>r/2?-1:1)*(x?d*g/s:g+.018+(Vr-g-.018)*(d-s-1)/(r/2-s-1)),p=zi(m),b=nn(m),M=tn((l-3)/4)*tn((14-l)/2)*rn(0,p),[v,S,T,C,R]=Uo(i,l-.33*M),y=1,_=ko.clone().lerp(zu,.18+.2*rn(0,1-p)*.3);if(x){let L=a.reduce((U,N)=>Hr(U,Hs(l-N)),1),I=tn(1-L/.106)*(.22+.09*Hs(b));y-=I*.046,_.copy(v_).lerp(wd,I+.1*b*b)}else _.lerp(Ou,.17+.23*rn(0,p)),_.multiplyScalar(1-.14*Sd(-((l-5)**2)/9)*Hs(b));let E=.5+.5*p*y;f(v+(T-v)*E,S+(C-S)*E,R*b*y,_)},!0),c.mesh("Breast and neck",n,[0,1.94,0],t)}function Md(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,c=(e?.754:.675)*t,l=e?s?1.264:1.613:s?-1.12:-.79,u=e?1.1:.936,f=(e?.969:.874)*t,h=e?s?1.494:1.91:s?-1.245:-.78,d=.327,g=(e?1.014:.963)*t,x=e?1:.92,m=(e?"Front":"Hind")+(s?" R ":" L "),p=i?1:2;function b(D,G){let O=Vu();return O.sweep(i?12:18,Fl(D,p),(Y,X,j)=>{let[le,ge,xe,_e,Q,K=0]=Uo(D,Y),he=zi(X),Ee=nn(X),me=Y/(D.length-1),Be=ko.clone().lerp(Ou,.08+.12*zi((me-.37)*Vr)),Ft=G==="arm"?.08+.12*rn(0,-Ee*t)+.35*tn((me-.62)/.38):.08+.3*tn(1-me*4)+.07*tn((me-.74)*4);Be.lerp(zu,Ft),j(le+he*rn(.003,_e),ge+K*he,xe+Ee*rn(.003,Q),Be)}),O}let M=b(e?[[o-.075,a+.432,c,.014,.014,0],[o-.051,a+.382,c,.21,.19,0],[o-.024,a+.29,c,.389,.349,0],[o-.008,a+.11,c,.485,.44,.024],[o,a-.11,c+t*.034,.527,.466,.044],[o+(l-o)*.247,a-.341,c+t*.081,.495,.42,.068],[o+(l-o)*.743,u+.316,f-t*.062,.397,.37,.071],[l+.016,u+.095,f,.404,.381,.038],[l,u-.061,f,.346,.353,0],[l,u-.22,f,.228,.244,0],[l,u-.299,f,.015,.015,0]]:[[o,a+.507,c,.013,.016,0],[o,a+.448,c,.29,.263,.035],[o,a+.295,c,.525,.407,.094],[o,a+.061,c,.64,.494,.15],[o-.069,a-.226,c+t*.083,.648,.528,.175],[o+(l-o)*.389,a-.52,c+t*.144,.619,.508,.158],[o+(l-o)*.594,u+.213,f+t*.048,.516,.452,.156],[l+.181,u+.042,f+t*.027,.408,.388,.104],[l+.108,u-.128,f+t*.011,.283,.284,.053],[l,u-.216,f,.013,.014,0]],"arm").mesh(m+"upper",n,[o,a,c],r),v=h-(e?.115:.089),S=b([[l,u+.32,f,.015,.013,0],[l,u+.264,f,.2*x,.2*x,0],[l,u+.156,f,.343*x,.333*x,0],[l,u-.005,f,.391*x,.391*x,0],[l+(v-l)*.265,u-.148,f+(g-f)*.32,.411*x,.407*x,0],[l+(v-l)*.706,d+.263,f+(g-f)*.712,.407*x,.395*x,0],[v,d+.091,g,.394*x,.409*x,0],[v,d-.044,g,.371*x,.372*x,0],[v,d-.162,g,.305*x,.322*x,0],[v,d-.216,g,.012,.012,0]],"shin").mesh(m+"shank",M,[l,u,f],r);S.position.sub(M.position);let T=Vu(),C=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];T.sweep(i?24:44,Fl(C,p),(D,G,O)=>{let[Y,X,j,le]=Uo(C,D),ge=nn(G),xe=zi(G),_e=Sd(-(((Hs(ge)-.351)/.111)**2))*tn(xe*2)*tn((D-1)*.71)*tn((7.9-D)/2.4),Q=ko.clone().lerp(zu,.11+_e*.84+.39*tn((D-5)/2));Q.lerp(Ou,.09*(1-_e)),O(h+(Y+j*xe-.129*_e)*x,X*x*(1-.235*_e),g+le*ge*x,Q)});let R=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let D of[-1,0,1])T.sweep(i?8:12,Fl(R,p),(G,O,Y)=>{let[X,j,le,ge]=Uo(R,G),xe=D?1.075:1.211,_e=(X+le*zi(O))*xe,Q=b_.clone().lerp(wd,.06+.38*tn(-zi(O))+.17*tn((G-4)/2));Y(h+x*((D?.348:.484)+_e),j*x*xe-52e-5,g+x*(D*(.377+.206*_e)+ge*nn(O)*xe),Q)});let y=T.mesh(m+"paw",S,[h,d,g],r);y.position.sub(new F(l,u,f)),y.rotation.order="ZYX",y.rotation.y=-(e?.311:.384)*t;let _=new F(0,1,0);for(let D of[M,S,y]){let{normal:G,position:O,color:Y}=D.geometry.attributes,X=new F,j=new F,le=new F,ge=new ne,xe=D===M?[o,a,c]:D===S?[l,u,f]:[h,d,g];for(let _e=0;_e<O.count;_e++){X.fromBufferAttribute(O,_e),D===y&&X.applyAxisAngle(_,y.rotation.y);let Q=X.x+xe[0],K=X.y+xe[1],he=X.z+xe[2];j.fromBufferAttribute(G,_e),ge.fromBufferAttribute(Y,_e);let Ee=tn(1-rn(0,Hs(K-u)-.11)/.28),me=tn(1-rn(0,Hs(K-d-.054)-.068)/.195);if(Ee>0&&(le.set(Q-l,e?-.061:-(Q-l)*.32,he-f).normalize(),j.lerp(le,Ee*.983).normalize(),ge.lerp(ko,Ee*.93)),me>0&&Y.getY(_e)<.4){let Be=me*tn((.496-(Q-h))/.29);le.set(Q-v,.065+rn(0,Q-v-.14)*.55,he-g).normalize(),D===y&&le.applyAxisAngle(_,-y.rotation.y),j.lerp(le,Be*.99).normalize(),ge.lerp(ko,Be*.934)}G.setXYZ(_e,j.x,j.y,j.z),Y.setXYZ(_e,ge.r,ge.g,ge.b)}}let E=Bu(l-o,u-a),L=Bu(h-l,d-u),I=Ul(u-a,l-o),U=Ul(d-u,h-l);function N(D,G,O){let Y=(O+(s?0:.5)+(e?0:.5))*Gs,X=nn(Y),j=0,le=0,ge=0,xe=0;D==="walk"?(j=-.307*zi(Y),le=.241*rn(0,X)**1.6,ge=-.23*rn(0,X)**2*zi(Y),xe=.027*nn(Y*2)):D==="flight"?(j=e?-.34:-.46,le=(e?.55:.49)+.068*nn(Y),ge=-.53+.092*X):D==="strike"?(xe=-.109*nn(Vr*O)**2,e&&s&&(le=.23*nn(Vr*O)**4,j=.204*nn(Vr*O)**4)):xe=(e?.021:.009)*nn(G*Gs/3);let _e=h+j-o,Q=E+L-.006;M.position.y=Hr(a+xe,d+le+Math.sqrt(rn(.01,Q*Q-_e*_e)));let K=d+le-M.position.y,he=Bu(_e,K),Ee=Ul(K,_e)-y_(rn(-1,Hr(1,(E**2+he**2-L**2)/(2*E*he)))),me=Ul(K-E*nn(Ee),_e-E*zi(Ee));M.rotation.z=Ee-I,S.rotation.z=me-U-M.rotation.z,y.rotation.z=ge-(me-U)}return N}function Td(n,e){let t=new Wt({vertexColors:!0,roughness:.61,side:ct}),i=M_(n,e,t),r=[-1,1].flatMap(o=>[Md(n,!0,o,e,t),Md(n,!1,o,e,t)]),s=new Ot;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,c){let l=nn(a*Gs/3),u=o==="strike"?nn(Vr*c)**2:0,f=o==="idle"?l:0;i.scale.set(1+.003*f,1+.01*f-.013*u,1+.016*f),i.position.y=1.94-.057*u+(o==="walk"?.027*nn(c*Gs*2):0);for(let h of r)h(o,a,c)}}}var nn,zi,Vr,Hr,rn,Hs,Sd,Bu,Ul,y_,Gs,__,tn,ko,Ou,zu,v_,wd,b_,Ad=et(()=>{Tn();({sin:nn,cos:zi,PI:Vr,min:Hr,max:rn,abs:Hs,exp:Sd,hypot:Bu,atan2:Ul,acos:y_}=Math),Gs=Vr*2,__=n=>rn(0,Hr(1,n)),tn=n=>(n=__(n),n*n*(3-2*n)),ko=new ne(14434352),Ou=new ne(15882547),zu=new ne(11413296),v_=new ne(16764551),wd=new ne(14583614),b_=new ne(16770220)});function w_(n){let e=[],t=[],i=[],r=(x,m)=>{let p=e.length/3;return e.push(x.x-Xs[0],x.y-Xs[1],x.z-Xs[2]),t.push(m.r,m.g,m.b),p};function s(x,m,p,b){i.push(x,m,p,x,p,b)}function o(x,m,p,b=!1){let M=new F(0,0,1),v=0;for(let S=0;S<x.length;S++){let T=(x[S+1]||x[S]).clone().sub(x[S-1]||x[S]).normalize(),C=new F().crossVectors(M,T).normalize();M.crossVectors(T,C).normalize();let R=m[S],y=e.length/3;for(let _=0;_<p;_++){let E=2*Ws*_/p,L=C.clone().multiplyScalar(Xu(E)).addScaledVector(M,bi(E)),I=x[S].clone().addScaledVector(L,R),U=Math.max(0,L.y*.78+L.z*.62),N=vi.red.clone().lerp(vi.rim,b?.04:Math.max(0,.33-L.y*.46));if(N.lerp(vi.sun,ei(U,2)*.49),b&&N.lerp(vi.accent,.58*ei(S/(x.length-1),1.25)),r(I,N),S){let D=(_+1)%p;s(v+_,v+D,y+D,y+_)}}if(!S||S===x.length-1){let _=r(x[S],vi.red);for(let E=0;E<p;E++){let L=y+E,I=y+(E+1)%p;S?i.push(_,L,I):i.push(_,I,L)}}v=y}}function a(x,m,p,b,M){let v=n?11:20,S=M===2?n?4:7:n?9:15,T=[];for(let y of[1,-1]){let _=[];for(let E=0;E<=v;E++){let L=[],I=.052+.948*(E/v),U=x(I),N=m(I);for(let D=0;D<=S;D++){let G=D/S,O=4*G*(1-G),Y=p*O*I*I*I,X=U.clone().lerp(N,G);X.y+=Y,X.z+=b*O*I*(1.36-I)+y*(.006+.016*O*bi(Ws*I));let j=M===0?1:M===1?.93:.56,le=(1-ei(1-G,6)*.78)*(1-ei(G,7)*.56),ge=j*le,xe=vi.rim.clone().lerp(vi.rose,.23+.76*ge);if(xe.lerp(vi.glow,Math.min(1,ge*ei(I,1.12)*1.4)),xe.lerp(vi.haze,Math.min(1,j*ei(I,4))*.92),xe.lerp(vi.gold,j*ei(I,19)*.9),xe.multiplyScalar(1+.82*j*ei(I,1.42)+.3*O*I),y<0&&xe.multiplyScalar(.91),L.push(r(X,xe)),E&&D){let _e=_[E-1];y===1?s(_e[D-1],L[D-1],L[D],_e[D]):s(_e[D-1],_e[D],L[D],L[D-1])}}_.push(L)}T.push(_)}let[C,R]=T;for(let y=0;y<S;y++)s(C[v][y+1],C[v][y],R[v][y],R[v][y+1]),s(C[0][y],C[0][y+1],R[0][y+1],R[0][y]);for(let y=0;y<v;y++)s(C[y+1][0],C[y][0],R[y][0],R[y+1][0]),s(C[y][S],C[y+1][S],R[y+1][S],R[y][S])}a(Hu,Gu,.403,.26,0),a(Gu,Ed,.297,.228,1),a(Ed,Wu,.052,.144,2);let c=n?12:21,l=[],u=[];for(let x=c;x>=1;x--){let m=x/c,p=.88*m+.12;l.push(Wu(p)),u.push(.139+.066*p*p)}let f=new Ps(Wu(.12),Un([.699,3.674,1.016]),Un([.645,3.597,1.033]),Hu(.118)),h=n?8:14;for(let x=0;x<=h;x++)l.push(f.getPoint(x/h)),u.push(.139-.009*x/h+.004*bi(Ws*x/h));for(let x=1;x<=c;x++){let m=.118+.882*x/c;l.push(Hu(m)),u.push(.008+.137*ei(1-m,.77))}o(l,u,n?9:16);let d=Array.from({length:c+1},(x,m)=>m/c);o(d.map(Gu),d.map(x=>.01+.05*ei(1-x,.8)),n?6:10,!0);let g=new mt;return g.setAttribute("position",new Ye(e,3)),g.setAttribute("color",new Ye(t,3)),g.setIndex(i),g.computeVertexNormals(),g}function Cd(n,e=!1){let t=w_(e),i=new Wt({vertexColors:!0,side:ct,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let l=a.index.array;for(let u=0;u<l.length;u+=3){let f=l[u];l[u]=l[u+1],l[u+1]=f}}let c=new $e(a,i);return c.name=o>0?"Right wing":"Left wing",c.position.set(Xs[0],Xs[1],o*Xs[2]),n.add(c),c});function s(o,a,c){let l=2*Ws*c,u=0,f=0,h=0;if(o==="flight")u=.82+.09*Xu(l),f=.155+.655*bi(l-.3),h=-.17+.1*Xu(l+.38);else if(o==="strike"){let d=ei(bi(Ws*c),2);u=.54*d,f=d*(.18+.34*bi(l-2.4)),h=-.11*d}else if(o==="walk")u=.042+.026*bi(2*l),f=.066*bi(2*l-.3),h=.035*bi(2*l);else{let d=bi(a*2*Ws/3);u=.028*d,f=.041*d,h=-.022*d}r.forEach((d,g)=>{let x=g?-1:1;d.rotation.set(x*f,x*u,h,"XYZ")})}return{pose:s}}var Ws,bi,Xu,ei,Un,Zu,Xs,Nl,Hu,Gu,Ed,S_,Wu,vi,Rd=et(()=>{Tn();({PI:Ws,sin:bi,cos:Xu,pow:ei}=Math),Un=n=>new F(...n),Zu=(n,e,t,i)=>{let r=new Ps(Un(n),Un(e),Un(t),Un(i));return s=>r.getPoint(s)},Xs=[1.08,2.24,.68],Nl=[.65,3.58,1.02],Hu=Zu(Nl,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),Gu=Zu(Nl,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),Ed=Zu(Nl,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),S_=new Dt([Un(Nl),Un([.527,3.25,1.025]),Un([.535,2.89,1]),Un([.622,2.73,.96]),Un([1.075,2.45,.795]),Un([1.236,2.085,.476])],!1,"catmullrom",.4),Wu=n=>S_.getPoint(n),vi={red:new ne("#bd2e33"),sun:new ne("#f45d36"),rim:new ne("#851e2e"),rose:new ne("#db482b"),accent:new ne("#f57436"),glow:new ne("#ffb23e"),haze:new ne("#ffcc66"),gold:new ne("#ffdf86")}});function qu(n,e){let t=lr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[Mi(0,t-1)][s],a=n[t+1][s],c=n[lr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-c+i*(3*(r-a)+c-o)))})}function Qu(n,e,t,i,r){let s=new mt,o=[],a=[],c=[];for(let u=0;u<=e;u++)for(let f=0;f<t;f++){let[h,d]=r(u/e,f);if(o.push(h.x,h.y,h.z),a.push(d.r,d.g,d.b),u){let g=(u-1)*t+f,x=(u-1)*t+(f+1)%t;c.push(g,x,g+t,x,x+t,g+t)}}for(let u of[0,e*t]){let f=o.length/3,h=new F,d=new F;for(let g=0;g<t;g++){h.add(new F().fromArray(o,(u+g)*3)),d.add(new F().fromArray(a,(u+g)*3));let x=u+g,m=u+(g+1)%t;u?c.push(f,x,m):c.push(f,m,x)}o.push(...h.divideScalar(t).toArray()),a.push(...d.divideScalar(t).toArray())}s.setAttribute("position",new Ye(o,3)),s.setAttribute("color",new Ye(a,3)),s.setIndex(c),s.computeVertexNormals();let l=new $e(s,i);return l.name=n,l}function Pd(n,e=!1){let t=new Wt({vertexColors:!0,roughness:.63,side:ct}),i=new Kn({vertexColors:!0,side:ct,toneMapped:!1}),r=new Ct;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new Dt(Yu.map(v=>new F(v[0],v[1],v[2])),!1,"catmullrom",.5),c=Qu("Tapered tail",e?24:44,s,t,(v,S)=>{let T=a.getTangent(v),C=a.getPoint(v).sub(r.position),R=new F(-T.y*ti((v-.228)/.133),T.x,0).normalize(),y=T.clone().cross(R).normalize(),[,,,_,E,L]=qu(Yu,v*(Yu.length-1)),I=Mi(.04,L),U=e?.063:.029,N=S<=o,D=N?-I+2*I*S/o:I+U+(2*ar-2*(I+U))*(S-o-1)/(s-o-2);C.addScaledVector(R,Fo(D)*_).addScaledVector(y,dn(D)*E);let G=N?Fn(16764551).lerp(Fn(15898450),ti(v*.9)):Fn(14434352).lerp(Fn(11543345),ti((v-.38)*2.8));return N||(G.lerp(Fn(16535594),ti((v-.775)*5)),G.multiplyScalar(1-.16*Mi(0,-Fo(D))*ti(1-v*2))),N&&v>.72&&G.lerp(Fn(12396072),ti((v-.72)*8)),[C,G]});r.add(c);let l=new Ct;l.name="Wick",l.position.set(-2.488,2.806,.272).sub(r.position),r.add(l);let u=new Ct;u.name="Living ember",l.add(u);let f=new Ot;f.name="Ember centre",f.position.y=.897,u.add(f);let h=e?15:26,d=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],g=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(Fn),x=Qu("Flame",e?25:45,h*2,i,(v,S)=>{let[T,C,R,y,_,E,L,I,U]=qu(Ld,v*(Ld.length-1)),N=Mi(.3,R-C),D=me=>T_(1-2*ti((me-C)/N)),G=S<=h?1:-1,O=S<=h?S:2*h-S,Y=Mi(.18,lr(ar-.7,D(y))),X=lr(ar-.18,Mi(Y+.48,D(_))),j=lr(X-.21,Mi(Y+.104,D(E))),le=Mi(j+.11,lr(X-.1,D(L))),ge=[0,Y-.045,Y,j-.04,j,(j+le)/2,le,le+.04,X,X+.04,ar],xe=d.findIndex((me,Be)=>Be>0&&me>=O),_e=(O-d[xe-1])/(d[xe]-d[xe-1]),Q=ge[xe-1]+_e*(ge[xe]-ge[xe-1]),K=g[xe-1].clone().lerp(g[xe],_e),he=ti(1-lr(Q,ar-Q)/.44)**2;return K.lerp(Fn(16761143),he*ti((161-T)/50)*.66),K.lerp(Fn(16271380),ti((T-114)/50)),K.lerp(Fn(16756780),.41*ti((T-133)/30)*he),[new F((C+N*(1-Fo(Q))*.5)/100,T/100,(U+G*dn(Q)*Mi(.2,I))/100),K]});u.add(x);function m(v,S,T,C){let R=new Ct;R.position.set(T,C,0),u.add(R);let y=e?9:14,_=new Dt(S.map(L=>new F(L[0],L[1],L[2])),!1,"catmullrom",.5),E=Qu(v,e?10:16,y,i,(L,I)=>{let U=_.getTangent(L),N=_.getPoint(L).multiplyScalar(.01).sub(R.position),D=new F(-U.y,U.x,0).normalize(),G=U.clone().cross(D).normalize(),O=2*ar*I/y,Y=qu(S,L*(S.length-1))[3]/100;N.addScaledVector(D,Fo(O)*Y).addScaledVector(G,dn(O)*Y*.84);let X=Fn(16738580).lerp(Fn(16748819),.5-.45*Fo(O));return[N,X]});return R.add(E),R}let p=m("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),b=m("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function M(v,S,T){let C=T*2*ar,R=v==="walk",y=v==="flight",E=v==="strike"?dn(T*ar)**2:0,L=(R?.195:y?.118:.102)*dn(C);r.rotation.set(.056*dn(C),L,-.05*dn(C)+(y?.112:0)+.094*E),l.rotation.set(-.074*dn(C),.598+.147*dn(C*2),-.081*dn(C*2)+.06*E);let I=.058*dn(C*3)+.021*dn(C*5);u.scale.set(1-I*.65+E*.12,1+I+E*.14,1+I*.4),p.rotation.z=.126*dn(C*3),b.rotation.z=.111*dn(C*2)}return M("idle",0,0),{pose:M,fire:f}}var dn,Fo,ar,Mi,lr,T_,ti,Fn,Yu,Ld,Id=et(()=>{Tn();({sin:dn,cos:Fo,PI:ar,max:Mi,min:lr,acos:T_}=Math),ti=n=>lr(1,Mi(0,n)),Fn=n=>new ne(n);Yu=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Ld=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Bd(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[Ti(0,t-1)],r=n[t],s=n[t+1],o=n[Nd(n.length-1,t+2)],a=s[0]-r[0],c=wi((e-r[0])/a),l=1-c;return r.map((u,f)=>u*l*l*(1+2*c)+s[f]*c*c*(3-2*c)+a*c*l*(l*(s[f]-i[f])/(s[0]-i[0])-c*(o[f]-u)/(o[0]-r[0])))}function Zs(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],c=No(t);function l(h,d,g,x=1,m=!1){let p=s.length/3,b=m?h:h+1;for(let M=0;M<=d;M++)for(let v=0;v<b;v++){let[S,T]=g(v/h,M/d);if(s.push(...S.sub(c).toArray()),o.push(...T.toArray()),M<d&&v<h){let C=p+M*b+v,R=p+M*b+(v+1)%b;x>0?a.push(C,R,C+b,R,R+b,C+b):a.push(C,C+b,R,R,C+b,R+b)}}}function u(h,d,g,x=14,m=16,p=1,b=!1){let M=new Dt(h.map(([_,E,L])=>new F(_,E,L*p)),!1,"catmullrom",.45),v=new Dt(h.map(([,,,_,E])=>new F(_,E??_,0)),!1,"catmullrom",.45),S=new F(0,0,1),T=new F,C,R,y;l(x,m,(_,E)=>{_||(C=M.getTangent(E),R=M.getPoint(E),y=v.getPoint(E),T.crossVectors(S,C).normalize(),S.crossVectors(C,T).normalize());let L=b?1-.018*Gr(Ti(0,Si((E+.03)*sn*9)),12):1,I=R.clone().addScaledVector(T,Ti(5e-4,y.x)*Si(_*sn*2)*L).addScaledVector(S,Ti(5e-4,y.y)*pn(_*sn*2)*L),U=ni(d).lerp(ni(g),E).multiplyScalar(L<.99?.88:1);return[I,U]},1,!0)}function f(){let h=new mt;h.setAttribute("position",new Ye(s,3)),h.setAttribute("color",new Ye(o,3)),h.setIndex(a),h.computeVertexNormals();let d=i?new Kn({vertexColors:!0,side:ct}):new Wt({vertexColors:!0,side:ct,roughness:r?.26:.64}),g=new $e(h,d);return g.name=e,n.add(g),g}return{sweep:u,sheet:l,finish:f}}function Ud(n,e){let[,t,i,r]=Bd(Od,n),s=wi(2*(e-i)/(t-i)-1,-1,1);return r*Gr(Ti(0,1-Gr(Fd(s),2.4)),1/2.4)}function zd(n,e=!1){let t=new Ct;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=Zs(t,"Crown and muzzle",i),o=new Ct;o.name="Jaw",t.add(o),o.position.copy(No(r).sub(No(i)));let a=Zs(o,"Chin",r),c=Zs(t,"Mouth and teeth",i),l=Zs(t,"Crests and horns",i),u=p=>e?Math.ceil(p*.61):p;function f(p,b,M,v,S){p.sheet(u(36),u(52),(T,C)=>{let R=cr(b[0][0],b.at(-1)[0],(1-Si(C*sn))*.5),[,y,_,E]=Bd(b,R),L=2*sn*T,I=cr(_,y,.5+kd(pn(L),2/2.4)*.5),U=E*kd(Si(L),2/2.4),N=ni(M).lerp(ni(v),.5+.5*pn(L));if(S){let D=Math.exp(-(((R-2.48)*4.5)**2+((I-4.066)*5.6)**2));N.multiplyScalar(1-.44*D)}return[new F(R,I,U),N]},-1,!0)}f(s,Od,"c73323","ef4a2b",!0),f(a,A_,"ffcf8c","ffe2a8",!1),f(c,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let p of Dd){let b=(M,v,S,T,C=12,R=14,y=!1)=>M.sweep(v,S,T,u(C),u(R),p,y);b(l,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),b(l,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),b(l,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),b(l,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),b(l,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),b(l,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),b(l,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),b(l,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),b(c,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(u(22),u(5),(M,v)=>{let S=3.041+.062*v*Si(2*M*sn),T=3.746-.048*v*Si(2*M*sn)+.032*v*pn(2*M*sn);return[new F(S,T,p*(Ud(S,T)+.008)),ni("481621").lerp(ni("9d3022"),v*v)]},p,!0)}l.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",u(14),u(14)),s.finish(),a.finish(),l.finish(),c.finish();let d=Zs(o,"Tongue",r);f(d,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),d.finish();let g=[];for(let p of Dd){let C=function(R,y,_,E,L,I,U){v.sheet(u(L>=5?13:25),u(L>=5?4:10),(N,D)=>{let G=(N-.5)*sn,O=R+_*pn(G),[Y,X]=S(O),j=cr(Y,X,.056),le=cr(Y,X,.856),ge=E*Ti(.001,Si(G)),xe=cr(wi(y-ge,j,le),wi(y+ge,j,le),D);return[T(O,xe,L),ni(I).lerp(ni(U),wi(.5+.5*(xe-y)/E))]},p)},b=new Ct;b.name=p>0?"Left eyelid":"Right eyelid";let M=[2.45,4.08,.58*p];b.position.copy(No(M).sub(No(i))),t.add(b),g.push(b);let v=Zs(b,"Amber iris "+p,M,!0),S=R=>{let y=wi((R-2.156)/.541),_=Gr(Ti(1e-5,pn(sn*y)),.658),E=4.213-.218*y;return[E-.218*_,E+.132*_]},T=(R,y,_)=>{let[E,L]=S(R),I=wi((y-E)/(L-E)),U=.046*Gr(Ti(0,pn(sn*(R-2.156)/.541)),.64)*pn(sn*I);return new F(R,y,p*(Ud(R,y)+.009+U+_*.0046))};for(let R of[0,1])v.sheet(u(30),u(8),(y,_)=>{let E=2.156+.541*cr(.078*R,1-.041*R,y),[L,I]=S(E),U=cr(L,I,cr(.044*R,1-.134*R,_));return[T(E,U,R),R?ni("fff8cd").lerp(ni("efb878"),_**3):ni("3e1014")]},p);C(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),C(2.494,4.039,.144,.177,3,"ffc434","a33a07"),C(2.505,4.065,.087,.129,4,"461304","210d0a"),C(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),C(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),v.finish()}t.traverse(p=>{if(!(p instanceof $e))return;let b=p.geometry.attributes.position;for(let M=0;M<b.count;M++){let v=b.getX(M),S=v+(p.parent===o?r[0]:p.parent===t?i[0]:2.45);b.setX(M,v-.145*wi((S-2.699)/.51))}p.geometry.computeVertexNormals()});let x=new Ot;x.name="Breath socket",x.position.set(3.022-i[0],3.403-i[1],0),t.add(x);function m(p,b,M){let v=sn*2*M,S=pn(v),T=p==="flight",C=p==="walk",R=p==="strike",y=R?pn(sn*wi(M/.46))**2:0,_=R?pn(sn*wi((M-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*_+(C?.041*pn(v):T?.017*pn(v):.028*S),.027*S+(C?.051*pn(2*v):0)+(T?.069*Si(v):0)+.18*y-.07*_,"YXZ"),o.rotation.z=-.006*(1-Si(v))-.278*_-.023*y,x.position.y=3.403-i[1]-.095*_;let E=p==="idle"?Gr(Ti(0,Si(v-4.72)),130):0;for(let L of g)L.scale.y=1-.99*E}return{pose:m,mouth:x}}var Si,pn,sn,Fd,Ti,Nd,Gr,c3,ni,wi,cr,No,Dd,Od,A_,kd,Vd=et(()=>{Tn();({cos:Si,sin:pn,PI:sn,abs:Fd,max:Ti,min:Nd,pow:Gr,sqrt:c3}=Math),ni=n=>new ne("#"+n),wi=(n,e=0,t=1)=>Nd(t,Ti(e,n)),cr=(n,e,t)=>n+(e-n)*t,No=n=>new F(...n),Dd=[1,-1];Od=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],A_=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],kd=(n,e)=>Math.sign(n)*Gr(Fd(n),e)});function Hd(n=!1){let e=new Ct;e.name="Embertail";let t=Td(e,n),i=Cd(e,n),r=Pd(e,n),s=new Ct;s.name="Neck",e.add(s);let o=zd(s,n);function a(c,l,u){t.pose(c,l,u),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(c,l,u),i.pose(c,l,u),r.pose(c,l,u)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var Gd=et(()=>{Tn();Ad();Rd();Id();Vd()});function Wd(n){let{trigger:e,amount:t}=$u(n).passive;return E_[e](t)}var bt,Ju,$u,E_,Ku=et(()=>{bt=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),Ju={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:bt("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:bt("Healer",104,23,5,1,"Spring Tide","aid",14),fern:bt("Tank",168,17,9,1,"Stone Shell","armor",18),kite:bt("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:bt("Tank",161,20,8,1,"Copper Guard","opening",40),opal:bt("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:bt("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:bt("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:bt("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:bt("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:bt("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:bt("Bruiser",149,28,7,1,"River Rush","flow",16),puff:bt("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:bt("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:bt("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:bt("Assassin",79,38,3,2,"Slipstream","clean",15),coral:bt("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:bt("Tank",177,19,9,1,"Curl Up","curl",32),candle:bt("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:bt("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:bt("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:bt("Healer",119,26,6,1,"Dew Mist","dew",7),comet:bt("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:bt("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},$u=n=>Ju.species[n.split("~")[0]],E_={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var Xd,x3,y3,Zd=et(()=>{Xd={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},x3=10080*60*1e3,y3=Date.UTC(1970,0,5)});var qd=et(()=>{ju()});var C_,Mt,Qd,eh,th=et(()=>{C_={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},Mt=(n,e)=>C_[n][e].map(t=>t/100),Qd=["Common","Uncommon","Rare","Epic","Legendary"],eh={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...Mt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...Mt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...Mt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...Mt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...Mt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...Mt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...Mt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...Mt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...Mt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...Mt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...Mt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...Mt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...Mt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...Mt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...Mt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...Mt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...Mt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...Mt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...Mt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...Mt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...Mt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...Mt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...Mt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...Mt("eclipse",1),3.8,"Lunar crown"]}});var Yd,Wr,z3,V3,H3,G3,ju=et(()=>{Ku();Zd();qd();th();Yd=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],Wr={identity:Ju,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:Xd,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...Yd.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:Yd,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...$u(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,c,l],u)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:c,master:u,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(u/4)],...l?{trait:l,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},z3=Wr.genetics,V3=Wr.mastery,H3=Wr.abilities,G3=Wr.academy});var Jd,R_,$d,Bo,ur,Bl=et(()=>{ju();th();Ku();Jd=Object.freeze([...Qd]),R_={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."]},$d=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."]],Bo=Object.freeze($d.map(n=>n[0])),ur=Object.freeze(Object.fromEntries($d.map(([n,e,t,i,r,s,o],a)=>{let c=Wr.dragons.find(S=>S.id===n),[l,u,f,h,d,g]=c?[c.name,eh[n][0],c.role,c.skill,c.passive.name,Wd(n)]:R_[n],x=Object.freeze(i?i.split(" "):[]),m=Object.freeze(e.split(" ")),p={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[f],b=(u+1)*(s==="HP"?4:1),M=Math.round(2*t*p)+(s==="HP"?b:0),v=Math.round(t*(1-p)/2)+(s==="Attack"?b:0);return[n,Object.freeze({id:n,no:a+1,name:l,tier:u,rarity:Jd[u],elements:m,role:f,skill:h,trait:r,traitStat:s,traitBonus:b,passive:d,effect:g,power:t,hp:M,attack:v,parents:x,hint:o})]})))});function Je(n,e,t,i,r,s){let[o,a,c,l,u,f,h,d,g]=s.split(" ").map(x=>"#"+x);nh[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:c,belly:l,horn:u,accent:f,glow:h,ink:d,membrane:g})}function jd(n){if(!Object.hasOwn(Kd,n))throw new RangeError("Unknown species");return Kd[n]}var nh,Kd,ep=et(()=>{Bl();nh={};Je("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");Je("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");Je("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");Je("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");Je("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");Je("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");Je("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");Je("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");Je("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");Je("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");Je("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");Je("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");Je("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");Je("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");Je("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");Je("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");Je("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");Je("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");Je("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");Je("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");Je("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");Je("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");Je("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");Je("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");Je("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");Je("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");Je("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");Je("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");Je("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");Je("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");Je("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");Je("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");Je("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");Je("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");Je("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");Je("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");Kd=Object.freeze(Object.fromEntries(Bo.map(n=>{if(!nh[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=ur[n];return[n,Object.freeze({...nh[n],id:n,name:t,tier:e,role:i})]})))});function P_(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let g=function(x,m){let p=ii(x,m)*s.count+Vi(x,m);if(d.has(p))return d.get(p);let b=c.length/3,M=new F;for(let v=0;v<3;v++)c.push((c[x*3+v]+c[m*3+v])*.5),M.setComponent(v,(l[x*3+v]+l[m*3+v])*.5),u.push((u[x*3+v]+u[m*3+v])*.5);return l.push(...M.normalize().toArray()),d.set(p,b),b},{position:s,normal:o,color:a}=i.attributes,c=Array.from(s.array),l=Array.from(o.array),u=Array.from(a.array),f=i.index.array,h=[],d=new Map;for(let x=0;x<f.length;x+=3){let m=f[x],p=f[x+1],b=f[x+2];if([m,p,b].some(M=>e*c[3*M+2]>.21&&on(c[3*M]+.186)<.52&&on(c[3*M+1]+.198)<.44)){let M=g(m,p),v=g(p,b),S=g(b,m);h.push(m,M,S,M,p,v,S,v,b,M,v,S)}else h.push(m,p,b)}i.setIndex(h);for(let[x,m]of[["position",c],["normal",l],["color",u]])i.setAttribute(x,new Ye(m,3))}}function Ol(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],c=[],l=[],u=[],f=({p:g,n:x,c:m},p)=>(o.push(...g.toArray()),a.push(...x.toArray()),c.push(...(p?t:m).toArray()),c.length/3-1);for(let g=0;g<r.position.count;g++){let x=new F().fromBufferAttribute(r.position,g),m={p:x,n:new F().fromBufferAttribute(r.normal,g),c:new ne().fromBufferAttribute(r.color,g),d:e(g,x)};u.push(m),f(m,m.d>=0)}let h=new Map;function d(g,x){let m=ii(g,x)*u.length+Vi(g,x);if(!h.has(m)){let p=u[g],b=u[x],M=p.d/(p.d-b.d),v={p:p.p.clone().lerp(b.p,M),n:p.n.clone().lerp(b.n,M).normalize(),c:p.c.clone().lerp(b.c,M),d:0};h.set(m,[f(v,!1),f(v,!0)])}return h.get(m)}for(let g=0;g<s.length;g+=3){let x=[[],[]];for(let m=0;m<3;m++){let p=s[g+m],b=s[g+(m+1)%3],M=+(u[p].d>=0);if(x[M].push(p),M!==+(u[b].d>=0)){let v=d(p,b);x[0].push(v[0]),x[1].push(v[1])}}for(let m of x)for(let p=2;p<m.length;p++)l.push(m[0],m[p-1],m[p])}i.setAttribute("position",new Ye(o,3)),i.setAttribute("normal",new Ye(a,3)),i.setAttribute("color",new Ye(c,3)),i.setIndex(l)}function np(n,e,t){let{root:i}=n,r=Yt(e.main),s=Yt(e.shadow),o=Yt(e.light),a=Yt(e.belly),c=Yt(e.horn),l=Yt(e.accent),u=Yt(e.glow),f=Yt(e.ink),h=e.id==="voltclaw",d=e.secondary==="volt"||h,g=e.element==="dark",x=e.element==="smoke",m=new ne,p=S=>S<.72?s.clone().lerp(r,hr((S-.36)/.36)):r.clone().lerp(o,hr((S-.72)/.29)),b=h?f:e.id==="duskfire"?Yt("#ff7345"):g?Yt("#60d2ff"):d?l:s;if(e.id!=="ember"&&i.traverse(S=>{if(!(S instanceof $e))return;let T=S.name,C=S.geometry,R=C.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(T))return;let y=T==="Crests and horns",_=T.startsWith("Amber iris"),E=T.endsWith("paw"),L=T==="Tapered tail";for(let I=0;I<R.count;I++){m.fromBufferAttribute(R,I);let{r:U,g:N,b:D}=m,G;if(_){if(U>.96&&D>.43)continue;U>.75&&N>.35&&D>.13?G=Yt("#eaf7ff"):N<.04&&U<.2?G=Yt("#0d1025"):U<.27?G=f:G=(h?Yt("#eb6107"):l).clone().lerp(h?Yt("#ffe781"):u,hr(N*1.5))}else if(T==="Chin")G=a.clone().lerp(Yt("#fff3e1"),.14);else if(y&&D>.057)G=c.clone().lerp(h?f:s,.65*hr(1.16-N*1.35));else if(y&&N>.145)G=(h?f:l).clone().lerp(h?s:u,hr(N*1.8-.25)*.37);else if(T==="Crown and muzzle"&&U<.32)G=f;else if(E&&N>.21)G=(h?f:c).clone().multiplyScalar(.72+.36*N);else if(!y&&(N>.205||L&&I%(t?16:26)<=(t?5:8)))G=a.clone().multiplyScalar(.52+.76*ii(1,N/.68)),L&&N<.24&&G.lerp(s,hr(1-N*3.2));else if(G=p(U),y&&G.lerp(f,.11),L&&G.lerp(s,.42*hr((I/R.count-.52)*2.6)),T.endsWith("shank")||E){let O=E?1:hr(.6-C.attributes.position.getY(I)*1.3);h?G.lerp(f,O*O):(g||x)&&G.lerp(s,.56*O)}R.setXYZ(I,G.r,G.g,G.b)}if(L){let I=t?16:26,U=t?5:8,N=t?24:44;Ol(S,(D,G)=>{let O=Math.floor(D/I)/N,Y=D%I,X=on(2*(Y-U-1)/(I-U-2)-1);if(Y<=U||O>.825||O<.218)return-.06;let j=O-.081*X*X;return d?Vi(...[.262,.421,.581,.731].map((le,ge)=>.059-.008*ge-.031*X-on(j-le))):g||e.id==="duskfire"?Vi(...[.383,.558].map(le=>.024-.023*X-on(j-le))):.055-.033*X-on(O-.625+.069*tp(X*L_*1.6))},b)}T==="Breast and neck"&&(d||g||e.id==="duskfire")&&Ol(S,(I,U)=>{let N=U.x,D=U.y+1.94,G=on(U.z),O=Vi(...[-.98,-.42,.12,.64].map(j=>.17-on(N-j-.31*G)-.13*G));if(D<1.5)return-.2;let Y=ii(O,D-1.88,1.06-N),X=ii(1.73-N,.147-on(D-3.29+.42*(N-1.1)),.162-.2*(N-1.1));return Vi(Y,X)},b)}),e.tier>=1){let S=i.getObjectByName("Tapered tail");Ol(S,(T,C)=>ii(-C.x-1.04,.117-on(C.y-.303+.32*(C.x+1.75))),u)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let M={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],v=(h||e.id==="sunburst")&&e.mark==="volt"?f:Yt(M).lerp(e.tier>=2?u:r,e.tier>=2?.18:.14);i.traverse(S=>{if(!(S instanceof $e)||!S.name.includes("Hind")||!S.name.endsWith("upper"))return;let T=S.name.includes(" R ")?1:-1;P_(S,T,2),Ol(S,(C,R)=>{let y=R.x+.186,_=R.y+.198,E=y-.46*_,L=R.z*T-.198,I=(N,D,G)=>ii(D-on(E-N)-.21*on(_),G-on(_)),U=I(0,.144,.34);return e.mark==="fire"&&(U=Vi(I(-.04,.136,.32),I(.21,.081,.19))),e.mark==="dark"&&(U=ii(.297-Math.hypot(y,_),Math.hypot(y-.136,_-.115)-.236)),e.mark==="smoke"&&(U=ii(.315-on(y),.119-on(_+.105*tp(9*y)))),e.mark==="volt"&&(U=Vi(I(-.165,.122,.36),I(.19,.104,.28))),ii(U,L)},v)})}var ii,Vi,tp,on,L_,hr,Yt,ip=et(()=>{Tn();({min:ii,max:Vi,sin:tp,abs:on,PI:L_}=Math),hr=n=>Vi(0,ii(1,n)),Yt=n=>new ne(n)});function I_(n,e,t){if(e===2)return 0;let i=(r,s,o)=>zl(0,rp((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*ri(Nn(2*Bn*t),2)*(.6+t*.42)+.032*Nn(Bn*2*t):n==="water"?.13*ri(Nn(2*Bn*t),2)*(1-.38*t):n==="leaf"?.095*ri(Nn(Bn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*ri(Nn(Bn*t),14):0}function sp(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=new ne(e.ink),o=new ne(e.glow),a=new ne(e.shadow),c=new ne(e.membrane),l=new ne(e.light),u=new ne(e.accent),f=t?11:20,h=t?[9,9,4]:[15,15,7],[d,g,x]=D_[i],m=new ne,p=new F,b=new F;for(let M of["Right wing","Left wing"]){let S=n.root.getObjectByName(M).geometry,T=S.getAttribute("position"),C=S.getAttribute("color"),R=0;for(let[y,_]of h.entries())for(let E of[!0,!1]){for(let L=0;L<=_;L++){let I=L/_,U=4*I*(1-I),N=zl(0,I_(i,y,I)),D=(1-.8*ri(1-I,5))*(1-.77*ri(I,5)),G=y===2?0:d-(y===1&&i==="petal"?.104:0);for(let O=f;O>=0;O--){let Y=R+O*(_+1)+L,X=O/f,j=O*(1-X*N),le=Math.floor(j),ge=R+le*(_+1)+L;if(p.fromBufferAttribute(T,ge),le<f&&p.lerp(b.fromBufferAttribute(T,ge+_+1),j-le),y===0&&i==="volt"&&(p.x-=.338*N*X*X),y===0&&i==="ice"&&(p.x-=.195*N*X*X),p.y-=U*G*ri(j/f,3),y<2&&(i==="leaf"&&(p.y+=.14*Nn(2*Bn*I)*X*X*X,p.z+=Math.sign(p.z)*.074*U*X*X),i==="stone"&&(p.y+=.11*X*X*(zl(0,4*ih(I-.5)-1)-1)),i==="ice"&&(p.y-=.119*X*X*zl(0,1-4*ih(I-.47)))),T.setXYZ(Y,p.x,p.y,p.z),m.copy(s).lerp(c,(.26+.74*D)*(.34+.66*X)),y<2){if(i==="volt")m.lerp(u,.48*D*ri(X,1.5)),m.multiplyScalar(1+.56*D*X),m.lerp(s,fr(.72,.795,X));else{if(m.lerp(u,g*D*ri(X,2.8)),i==="leaf"){let xe=1-fr(0,.111,ih(I-.56+.295*X));m.lerp(o,xe*(.2+.43*X))}i==="ice"&&m.lerp(o,.39*fr(.42,.46,I)),i==="stone"&&(m.multiplyScalar(I<.48?.86:1.18),m.lerp(s,.82*fr(.68,.76,X)),m.lerp(u,.45*fr(.8,.92,X))),m.lerp(o,ri(X,x)*(i==="stone"?.26:.97)),m.multiplyScalar(1+.36*D*X)}E||m.multiplyScalar(.9)}else m.multiplyScalar(.76);C.setXYZ(Y,m.r,m.g,m.b)}}R+=(f+1)*(_+1)}for(let y=R;y<T.count;y++){let _=fr(.23,.84,C.getX(y));if(m.copy(s).lerp(a,(.16+.76*_)*(i==="volt"?.074:1)),m.lerp(l,ri(_,3)*(i==="volt"?.04:.36)),r>=3){let E=fr(.84,1.4,T.getY(y));m.lerp(o,E*E*_*(r===4?.88:.53))}C.setXYZ(y,m.r,m.g,m.b)}for(let y=0;y<T.count;y++){let _=T.getX(y),E=T.getY(y),L=fr(1.16,2.9,-_);i==="volt"&&T.setXY(y,_-.055*L,E+.42*L-.18*Nn(Bn*L)),i==="dark"&&T.setXY(y,_-.035*L,E+.102*L),i==="smoke"&&T.setXY(y,_+.046*L,E+.21*L+.13*Nn(Bn*L)),i==="water"&&T.setXY(y,_-.105*L,E+.173*L-.038*Nn(2*Bn*L)),i==="leaf"&&T.setXY(y,_+.026*L,E+.172*L+.155*Nn(Bn*L)),i==="petal"&&T.setXY(y,_+.184*L,E+.505*L+.14*Nn(Bn*L)),i==="stone"&&T.setXY(y,_+.211*L,E+.399*L+.132*rp(L*2,2-L*2)),i==="ice"&&T.setXY(y,_-.065*L,E+.39*L-.105*Nn(Bn*L))}S.computeVertexNormals(),S.computeBoundingSphere(),T.needsUpdate=C.needsUpdate=!0}}var Nn,Bn,zl,rp,ri,ih,fr,D_,op=et(()=>{Tn();({sin:Nn,PI:Bn,max:zl,min:rp,pow:ri,abs:ih}=Math),fr=(n,e,t)=>mu.smoothstep(t,n,e);D_={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]}});function ap(n,e,t,i,r,s){let o=[],a=[],c=[];for(let f=0;f<=e;f++){let[h,d,g]=r(f);for(let x=0;x<t;x++){let m=sh(2*Oo*x/t),p=On(2*Oo*x/t),b=h.clone().addScaledVector(d,m).addScaledVector(g,p);if(o.push(...b.toArray()),a.push(...s(f/e,m,p).toArray()),f<e){let M=f*t+x,v=f*t+(x+1)%t;c.push(M,M+t,v,v,M+t,v+t)}}if(f===0||f===e){let x=(e+1)*t+(f?1:0);for(let m=0;m<t;m++){let p=f*t+m,b=f*t+(m+1)%t;f?c.push(x,b,p):c.push(x,p,b)}}}for(let f of[0,e])o.push(...r(f)[0].toArray()),a.push(...s(f/e,0,0).toArray());let l=new mt;l.setAttribute("position",new Ye(o,3)),l.setAttribute("color",new Ye(a,3)),l.setIndex(c),l.computeVertexNormals();let u=new $e(l,i);return u.name=n,u}function Vl(n,e,t,i,r,s=!1){let o=new Dt(e.map(([l,u,f])=>qs(l,u,f))),a=new Dt(e.map(([,,,l,u])=>qs(l,u,0)),!1,"catmullrom",.35),c=(e.length-1)*(t?2:4);return ap(n,c,t?12:24,i,l=>{let u=l/c,f=o.getTangent(u),h=a.getPoint(u),d=qs(f.y,-f.x,0).normalize(),g=d.clone().cross(f).normalize(),x=s?.033*An((u-.1)*7)*An((.76-u)*7)*(1-sh(54*u-1)):0;return h.x+=x,h.y+=x*.63,[o.getPoint(u).addScaledVector(d,x),d.multiplyScalar(rh(.002,h.x)),g.multiplyScalar(rh(.002,h.y))]},r)}function F_(n,e){let t=new ne(2179991).lerp(new ne(n.shadow),.2),i=new ne(3727103).lerp(new ne(n.glow),.52);n.element==="smoke"&&(t.lerp(new ne(n.shadow),.85),i.lerp(new ne(n.accent),.78));let r=new ne(16056319),s=lp(),o=(u,f)=>{let h=An(1-Math.abs(f+.11*On(8*u))**1.8);return t.clone().lerp(i,An(h*1.85)).lerp(r,An((h-.64)*4)*On(Oo*u)).lerp(i,.45*An((u-.69)*4))},a=Vl("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),c=Vl("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),l=Vl("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(c,l),a}function N_(n,e){let t=new ne(4602207).lerp(new ne(n.shadow),.52),i=new ne(14671861).lerp(new ne(n.glow),.23),r=new ne(9866154).lerp(new ne(n.light),.38),s=new ne(n.accent);return Vl("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new Wt({vertexColors:!0,side:ct,roughness:.84}),(o,a)=>t.clone().lerp(r,An(.15+o+.36*a)).lerp(i,An(1.49*a-.45)*An(5*o)).lerp(s,.85*An(1-o*3.6)),!0)}function B_(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new ne(14970880).lerp(new ne(n.ink),.33),r=new ne(16759296).lerp(new ne(n.accent),.17);n.element==="dark"&&(i.lerp(new ne(n.shadow),.86),r.lerp(new ne(n.accent),.94));let s=new ne(16776148),o=new ne(16776620).lerp(new ne(n.glow),.21);return ap("Thunderbolt",t.length-1,e?16:32,lp(),a=>{let[c,l,u,f,h,d]=t[a];return[qs((c+u)*.5,(l+f)*.5,h),qs((u-c)*.5,(f-l)*.5,0),qs(0,0,d)]},(a,c,l)=>i.clone().lerp(r,An(l*l*2.7)).lerp(o,An((l*l-.55)*5)).lerp(s,.42*An(a*3-2)))}function cp(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?F_(e,t):e.tip==="volt"?B_(e,t):N_(e,t);i.add(r);function s(o,a,c){let l=2*Oo*c,u=o==="strike"?On(Oo*c)**2:0,f=e.tip==="volt",h=e.tip==="dark",d=f?.042*U_(On(3*l),8):h?.043*On(2*l):.048*On(l);i.scale.set(1-d*.56+u*.07,1+d+u*.092,1+d),r.rotation.set(.043*sh(l),.068*On(l),f?.019*On(l*4):.06*On(l)),h&&(r.children[0].rotation.z=.095*On(2*l),r.children[1].rotation.z=.052*On(3*l))}return s("idle",0,0),s}var Oo,On,sh,rh,k_,U_,An,qs,lp,up=et(()=>{Tn();({PI:Oo,sin:On,cos:sh,max:rh,min:k_,pow:U_}=Math),An=n=>k_(1,rh(0,n)),qs=(n,e,t)=>new F(n,e,t);lp=()=>new Kn({vertexColors:!0,side:ct,toneMapped:!1})});function z_(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",c=(e.length-1)*(o?1:t?2:4),l=o?6:t?12:20,u=new Dt(e.map(([p,b,M])=>oh(p,b,M))),f=new Dt(e.map(([,,,p,b])=>oh(p,b,0)),!1,"catmullrom",.34),h=[],d=[],g=[];for(let p=0;p<=c;p++){let b=p/c,M=u.getPoint(b),v=u.getTangent(b),S=oh(v.y,-v.x,0).normalize(),T=S.clone().cross(v).normalize(),C=f.getPoint(b);for(let R=0;R<l;R++){let y=Wl*2*R/l+(o?.36:0),_=o?Hl(y):hp(Hl(y))*Gi(Hl(y))**1.35,E=hp(dr(y))*Math.sqrt(Gl(0,1-_*_)),L=a?1-.56*Gi(_)+.15*Jt(1-Gi(_)*8):1,I=M.clone().addScaledVector(S,_*Gl(.002,C.x)).addScaledVector(T,E*Gl(.002,C.y)*L);h.push(...I.toArray()),d.push(...r(b,_,E).toArray());let U=p*l+R,N=p*l+(R+1)%l;p<c&&g.push(U,U+l,N,N,U+l,N+l),p===0&&g.push((c+1)*l,U,N),p===c&&g.push((c+1)*l+1,N,U)}}for(let p of[0,1])h.push(...u.getPoint(p).toArray()),d.push(...r(p,0,0).toArray());let x=new mt;x.setAttribute("position",new Ye(h,3)),x.setAttribute("color",new Ye(d,3)),x.setIndex(g),x.computeVertexNormals();let m=new $e(x,s);return m.name=n,m}function V_(n,e,t){let i=new Ct;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new Wt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:ct}),c=Hi(e.shadow),l=Hi(e.light),u=Hi(e.main),f=Hi(e.glow),h=Hi(e.accent),d=Hi("#fffcef");function g(x,m,p){i.add(z_(x,m,t,n,p,a))}if(r||s){let x=c.clone().lerp(u,.22),m=s?Hi("#54f1ff").lerp(f,.21):l.clone().lerp(h,.25),p=(b,M,v)=>{let S=s?Jt((b-.36)*1.85):.42*b+.18;return x.clone().lerp(u,Jt(b*3)).lerp(m,S).lerp(s?d:h,Jt((b-.69)*4)*.75).multiplyScalar(s?1.24+.53*Gi(v)-.32*M:.78+.24*Gi(v)+.14*M)};if(s){g("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],p);for(let b of[-1,1]){let M=b>0?.17:0;g("Frost shard "+b,[[.01,.232,.073,.078,.071],[.084+b*.16,.49,.113,.181,.19],[.12+b*.5,.987+M,.128,.168,.19],[.12+b*.78,1.415+M,.053,.003,.003]],p)}g("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],p)}else{g("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],p);for(let b of[-1,1]){let M=b>0?.14:0;g("Basalt tooth "+b,[[.124,.422,.041,.111,.094],[.122+b*.393,.635,.085,.275,.273],[.122+b*.543,.96+M,.132,.358,.349],[.117+b*.53,1.285+M,.108,.246,.225]],p)}}}else if(o){let x=Hi("#89ffff").lerp(f,.26),m=u.clone().lerp(Hi("#05afdd"),.57),p=(b,M,v)=>c.clone().lerp(m,Jt((b-.03)*2.3)).lerp(x,Jt(b*.44+.28*Gi(v)+.18*M)).lerp(d,.67*Jt((Gi(M)-.83)*6)*Jt(b*3)).multiplyScalar(1.16+.76*b);g("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],p),g("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],p),g("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],p)}else if(n==="leaf"){let x=l.clone().lerp(h,.3),m=x.clone().lerp(d,.46),p=(b,M)=>{let v=Jt(1-Gi(M)*8),S=Jt(1-Gi(4*(b-.17*M*M)-Math.round(4*(b-.17*M*M)))*7);return c.clone().lerp(u,Jt(.22+b*1.32)).lerp(x,Jt(.91*b+.24*M)).lerp(m,(v*.78+S*.29*(1-v))*dr(Wl*b)).multiplyScalar(1.18)};g("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],p),g("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],p),g("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],p)}else{let x=u.clone().lerp(h,.95),m=h.clone().lerp(f,.56),p=(b,M)=>c.clone().lerp(x,Jt(2*b)).lerp(m,Jt(.67*b+.18*M)).lerp(d,Jt(5*(b-.78))*.83);g("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(b,M)=>p(b,M,0).lerp(f,Jt(b-.39)*.96));for(let b of[-1,1])g("High petal "+b,[[.026,.227,.088,.133,.123],[.1+b*.245,.595,.071,.285,.267],[.131+b*.44,.946,.026,.256,.291],[.141+b*.552,1.241,.02,.132,.132],[.101+b*.786,1.477,-.069,.005,.005]],p),g("Open petal "+b,[[.051,.277,.153,.036,.042],[.104+b*.17,.521,.299,.179,.161],[.11+b*.44,.619,.448,.184,.152],[.107+b*.728,.67,.461,.105,.089],[.128+b*.938,.738,.325,.004,.004]],p)}return i}function fp(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=V_(r,e,t);i.add(s);function o(a,c,l){let u=l*2*Wl,f=a==="strike"?dr(l*Wl)**2:0,h=r==="stone"||r==="ice";i.scale.set(1,1,1),s.rotation.set(.031*dr(2*u),.043*dr(u),h?.055*dr(u)+f*.094:.069*dr(u)),h||s.children.forEach((d,g)=>{let x=g%2?-1:1;d.rotation.z=(g?x:0)*(.072*dr(2*u+g*.63)-.106*f),d.rotation.x=.047*Hl(u+g)})}return o("idle",0,0),o}var Wl,Hl,dr,Gi,Gl,O_,hp,Jt,oh,Hi,dp=et(()=>{Tn();({PI:Wl,cos:Hl,sin:dr,abs:Gi,max:Gl,min:O_,sign:hp}=Math),Jt=n=>O_(1,Gl(0,n)),oh=(n,e,t)=>new F(n,e,t),Hi=n=>new ne(n)});function _p(n,e,t){let i=[],r=[],s=[];function o(c,l,u,f,h){let d=i.length/3;for(let g=0;g<=u;g++)for(let x=0;x<l;x++){let[m,p]=f(g,x*2*H_/l);if(i.push(m.x-e[0],m.y-e[1],c*m.z-e[2]),r.push(p.r,p.g,p.b),!g)continue;let b=d+g*l+x,M=d+g*l+(x+1)%l;c>0?s.push(b-l,M-l,M,M,b,b-l):s.push(b-l,b,M,M,M-l,b-l)}if(h){let g=d+(h==="end"?l*u:0);for(let x=1;x<l-1;x++)h==="end"==c>0?s.push(g,g+x,g+x+1):s.push(g,g+x+1,g+x)}}function a(c){let l=new mt;l.setAttribute("position",new Ye(i,3)),l.setAttribute("color",new Ye(r,3)),l.setIndex(s),l.computeVertexNormals();let u=new $e(l,t);u.name=c,n.add(u)}return{loft:o,finish:a}}function bp(n,e,t){let i=e.tier;if(i===0)return yp;let r=n.root,s=r.getObjectByName("Head"),o=new Wt({vertexColors:!0,roughness:.38,metalness:.1,side:ct}),a=_p(s,[1.69,3.55,0],o),c=i===4,l=!c&&(e.element==="smoke"||e.element==="dark"),u=R=>new ne(R),f=u(l?"#94c6de":c?"#ffba35":"#e48e47"),h=u(l?"#efffff":c?"#fff1a1":"#ffe5a7"),d=u(l?"#324868":c?"#9f4110":"#7d341b"),g=u(e.ink),x=u(e.shadow),m=u(e.glow),p=zn(x,g,e.element==="volt"?.95:.35).multiplyScalar(.57),b=t?10:16,M=[[-.154,.192,d],[-.133,.255,d],[-.109,.263,h],[-.086,.253,f],[.096,.219,f],[.118,.222,h],[.143,.199,d],[.155,.154,d]],v=Vn(-.843,.279,.46).normalize(),S=Vn(0,0,1).cross(v).normalize(),T=v.clone().cross(S);for(let R of[-1,1])a.loft(R,b,M.length-1,(y,_)=>{let[E,L,I]=M[y],U=i===1&&(y===3||y===4)?u(e.horn).g<.1?m:p:I;return[Vn(1.543,4.51,.651).addScaledVector(v,E).addScaledVector(S,L*an(_)).addScaledVector(T,L*Xr(_)),Xl(U,.81-.19*an(_))]});function C(R,y,_){let E=gp(y.map(([Y,X,j])=>Vn(Y,X,j))),L=gp(y.map(([,,,Y,X])=>Vn(Y,X??Y,0))),I=t?8:14,U=(y.length-1)*(t?2:4),N=Vn(0,0,1),D=Vn(0,0,0),G,O;a.loft(R,I,U,(Y,X)=>{let j=Y/U;if(!X){let le=E.getTangent(j);D.crossVectors(N,le).normalize(),N.crossVectors(le,D).normalize(),O=E.getPoint(j),G=L.getPoint(j)}return[O.clone().addScaledVector(D,Hn(.001,G.x)*an(X)).addScaledVector(N,Hn(.001,G.y)*Xr(X)),_(j,X)]},"end")}if(i>=2){let R=u(e.horn),y=zn(x,u(e.main),.47),_=zn(u(e.accent),m,.26),E=c?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...xp[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];C(1,E,(L,I)=>{let U=an(I),N=c?zn(f,h,L*.8):zn(y,_,L*1.3);return zn(N,c?d:R,c?Zl(U*.6+.04):L*L)})}if(c){for(let L of[-1,1])C(L,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...xp[e.element].guard],(I,U)=>zn(zn(f,h,I),d,.58*Hn(0,an(U))));let R=Vn(.787,.617,0).normalize(),y=Vn(-R.y,R.x,0),_=u(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),E=[[1,0,d],[1,.058,f],[.93,.084,h],[.76,.083,f],[.71,.071,d],[.66,.081,Xl(_,.39)],[.37,.147,_],[.006,.164,zn(_,m,.28)]];a.loft(1,8,E.length-1,(L,I)=>{let[U,N,D]=E[L],G=U*(.88+.12*an(4*I)),O=Vn(2.456,4.548,0).addScaledVector(R,N+.115*Hn(0,an(I))*U+.017).addScaledVector(y,.306*G*an(I));return O.z+=.249*G*Xr(I),[O,L<5?D:zn(D,h,Hn(0,an(I-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let R of[-1,1]){let y=r.getObjectByName(R>0?"Front R upper":"Front L upper"),_=_p(y,[0,0,0],o),E=zn(f,d,.27),L=[[.002,1,E],[.14,1,f],[.24,1,h],[.29,1,E],[.32,.978,p],[.52,.982,zn(p,x,e.element==="volt"?.034:.16)],[.73,1,p],[.765,.99,g],[.787,1.025,d],[.82,1.034,h],[.91,1.04,f],[.936,1.035,h],[.978,.99,d],[1,.83,d]];if(_.loft(R,t?16:28,L.length-1,(I,U)=>{let[N,D,G]=L[I],O=an(U),Y=Xr(U),X=1.46+.692*mp(Hn(0,1-pp(O)),1.3)*Hn(0,Y)-.82*Hn(0,-Y),j=N*X,le=.602*O*Xr(j)*D,ge=.561*an(j)*D,xe=.533*Y*Xr(j)*D;return[Vn(le-.038-.061*Hn(0,-an(j)),ge+.033+le*.075,xe+.044-.051*an(j)),Xl(G,.9+.15*an(j)+.1*O)]},"start"),c){let I=[[0,.72,p],[.18,.97,p],[.31,1,d],[.4,1.015,f],[.7,1.02,f],[.82,1.023,h],[.91,1,d],[1,.79,p]];_.loft(R,t?20:32,I.length-1,(U,N)=>{let[D,G,O]=I[U],Y=an(N),X=Xr(N),j=mp(Hn(0,1-pp(Y)),1.26)*Hn(X,0),le=.114+.062*Y-(.279+.442*j)*D,ge=Zl((-le-.07)*2),xe=Zl(1.26+vp(0,X)*.58),_e=G*xe,Q=(.549-.074*ge*ge)*Y*_e-(R>0?.276:.059)*ge,K=(.497-.106*ge*ge)*X*_e+.027+.094*ge;return[Vn(Q,le,K),Xl(O,.75+.21*X+.13*Y)]})}_.finish("Shoulder scale "+(R>0?"R":"L"))}return yp}var Xr,an,H_,pp,Hn,vp,mp,Zl,zn,Xl,Vn,gp,xp,yp,Mp=et(()=>{Tn();({sin:Xr,cos:an,PI:H_,abs:pp,max:Hn,min:vp,pow:mp}=Math),Zl=n=>vp(1,Hn(0,n)),zn=(n,e,t)=>n.clone().lerp(e,Zl(t)),Xl=(n,e)=>n.clone().multiplyScalar(e),Vn=(n,e,t)=>new F(n,e,t),gp=n=>new Dt(n,!1,"catmullrom",.45),xp={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},yp=(n,e,t)=>{}});function Sp(n,e=!1){let t=jd(n),i=Hd(e);i.root.name=t.name,np(i,t,e),sp(i,t,e);let r=(["water","leaf","petal","ice","stone"].includes(t.tip)?fp:cp)(i,t,e),s=bp(i,t,e),o=(a,c,l)=>{i.pose(a,c,l),r(a,c,l),s(a,c,l)};return o("idle",0,0),{...i,look:t,pose:o}}var wp=et(()=>{Gd();ep();ip();op();up();dp();Mp()});var Tp,Ap,uS,hS,Ep=et(()=>{Tp={idle:3,walk:1.1,flight:1.35,strike:1.42},Ap=Math.atan2(5,11),uS=Math.cos(Ap),hS=Math.sin(Ap)});var Cp,Rp=et(()=>{Cp={width:198,height:170,floor:148,size:166,ids:["ember","brook","fern","voltclaw","ashdrift","cinderwing","duskfire","nightveil","wraith","nightbolt","umbra"],frames:{idle:10,walk:12,flight:12,sleep:6,strike:10,play:10}}});function Lp(n){let e=new In(1,1,{count:2,samples:2,resolveDepthBuffer:!1}),[t,i]=e.textures;i.generateMipmaps=!0,i.minFilter=gi;let r={base:{value:t},mask:{value:i},stepUV:{value:new nt},lod:{value:0}},s=new jt({uniforms:r,depthTest:!1,depthWrite:!1,blending:jn,vertexShader:`
      varying vec2 at;
      void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,fragmentShader:`
      uniform sampler2D base,mask;
      uniform vec2 stepUV;
      uniform float lod;
      varying vec2 at;
      void main(){
        vec4 actor=texture2D(base,at);
        gl_FragColor=actor;
        if(actor.a>=1.)return;
        vec4 glow=textureLod(mask,at,lod);
        if(glow.a<=0.)return;
        vec4 edge=vec4(0.);
        vec2 d=vec2(1.,0.);
        for(int i=0;i<12;i++){
          vec4 tap=textureLod(mask,at+d*stepUV,0.);
          if(tap.a>edge.a)edge=tap;
          d=mat2(.8660254,.5,-.5,.8660254)*d;
        }
        vec3 ink=edge.a>0.?edge.rgb/edge.a:glow.rgb/glow.a;
        float soft=.63*smoothstep(0.,.36,glow.a);
        float opacity=mix(soft,1.,smoothstep(0.,1.,edge.a));
        gl_FragColor+=vec4(ink,1.)*(1.-actor.a)*opacity;
      }
    `}),o=new $e(new Ir(2,2),s);return o.frustumCulled=!1,{render(a,c,l,u,f){e.setSize(l,u),n.setRenderTarget(e),n.render(a,c),n.setRenderTarget(null);let h=2.15*f;r.stepUV.value.set(h/l,h/u),r.lod.value=Math.max(0,Math.log2(3.7*h)),n.render(o,c)},dispose(){o.geometry.dispose(),s.dispose(),e.dispose()}}}function Pp(n,e){let t=new Map,i=document.createElement("canvas"),r=i.getContext("2d");function s(a,c,l,u,f,h){let d=Math.min(6,Math.max(1.5,Math.round(4.3/h)*.5)),g=[c,l,u,f,d].join("/"),x=t.get(g);if(x)return t.delete(g),t.set(g,x),x;let m=Math.ceil(d*3.5),p=document.createElement("canvas");p.width=n+2*m,p.height=e+2*m,i.width!==p.width&&(i.width=p.width,i.height=p.height),r.globalCompositeOperation="source-over",r.clearRect(0,0,i.width,i.height);for(let v=0;v<16;v++){let S=v*Math.PI/8;r.drawImage(a,l*n,u*e,n,e,m+d*Math.cos(S),m+d*Math.sin(S),n,e)}r.globalCompositeOperation="source-in",r.fillStyle=f,r.fillRect(0,0,i.width,i.height);let b=p.getContext("2d");b.shadowColor=f,b.shadowBlur=d*2.5,b.drawImage(i,0,0);let M={image:p,pad:m};if(t.size>=64){let v=t.keys().next().value;t.get(v).image.width=0,t.delete(v)}return t.set(g,M),M}function o(){for(let{image:a}of t.values())a.width=0;t.clear(),i.width=0}return{get:s,clear:o}}var Ip=et(()=>{Tn()});function W_(n){return new jt({side:ct,vertexColors:!0,uniforms:{sleeping:{value:!1},joints:{value:new Float32Array(ah*16)},facing:{value:1},rim:{value:new vt}},vertexShader:`
      uniform bool sleeping;
      uniform mat4 joints[${ah}];
      uniform float facing;
      attribute vec2 pivot;
      varying vec3 pigment;
      varying vec3 normalView;
      varying float gloss;
      void main(){
        mat4 joint=joints[int(pivot.x+.5)];
        gl_Position=projectionMatrix*modelViewMatrix*joint*vec4(position,1.);
        normalView=normalMatrix*mat3(joint)*normal;
        normalView.x*=facing;
        pigment=color;
        gloss=pivot.y*0.01-0.005;
        // Flattened pupils keep a dark lid line even at extreme zoom.
        if(pivot.y==1.0){
          gloss=-.005;
          if(sleeping)pigment=vec3(.031,.011,.015);
        }
      }
    `,fragmentShader:`
      ${n?"":"layout(location=1) out vec4 silhouette; uniform vec4 rim;"}
      varying vec3 pigment;
      varying vec3 normalView;
      varying float gloss;
      void main(){
        vec3 n=normalize(normalView);
        if(n.z<0.)n=-n;
        vec3 sun=normalize(vec3(-.50,.83,.62));
        vec3 halfVec=normalize(sun+vec3(0.,0.,1.));
        float high=smoothstep(-.14,.93,dot(n,sun));
        float kick=max(0.,dot(n,vec3(.49,.57,-.66)));
        float edge=pow(1.-min(n.z,1.),4.)*smoothstep(-.45,.82,n.y-.39*n.x);
        vec3 sky=mix(vec3(.22,.24,.39),vec3(.59,.62,.70),.5+.5*n.y);
        vec3 light=sky+vec3(.72,.63,.5)*high+vec3(1.,.84,.65)*kick;
        float spec=gloss*pow(max(0.,dot(n,halfVec)),31.);
        vec3 lit=pigment*light+spec+vec3(.68,.60,.52)*edge;
        gl_FragColor=vec4(gloss<0.?pigment:lit,1.);
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        ${n?"":"silhouette=rim;"}
      }
    `})}function X_(n){let e=l=>n.root.getObjectByName(l),t=e("Head"),i=e("Tail swivel"),r=e("Breast and neck"),s=e("Neck"),o=[e("Left wing"),e("Right wing")],a=[e("Left eyelid"),e("Right eyelid")],c=["Front L","Front R","Hind L","Hind R"].map((l,u)=>{let f=e(l+" upper"),h=e(l+" shank"),d=e(l+" paw"),{x:g,y:x}=h.position,{x:m,y:p}=d.position,b=Math.hypot(g,x),M=Math.hypot(m,p),v=g+m+(u<2?.5:.22);return S=>{f.position.y=u<2?2.048:1.89;let T=x+p+S,C=Math.hypot(v,T),R=Math.atan2(T,v)-Math.acos(Math.min(1,Math.max(-1,(b*b+C*C-M*M)/(2*b*C)))),y=Math.atan2(T-b*Math.sin(R),v-b*Math.cos(R));f.rotation.z=R-Math.atan2(x,g),h.rotation.z=y-Math.atan2(p,m)-f.rotation.z,d.rotation.z=-f.rotation.z-h.rotation.z}});return({pose:l,p:u})=>{let f=l==="play"?"strike":l==="sleep"?"idle":l;n.root.position.y=0,n.pose(f,Tp[f]*u,u);let h=Math.sin(Math.PI*2*u);if(l==="flight"){let d=.26*(Math.sin(2*Math.PI*u-.3)-1);o[0].rotation.x-=d,o[1].rotation.x+=d}else if(l==="sleep"){let d=.77-.021*h;n.root.position.y=-d;for(let g of c)g(d);r.scale.y*=.81,s.position.y-=.31,t.rotation.z=-.73+.032*h,t.rotation.y=-.34+.023*h;for(let g of a)g.scale.y=.19;for(let g of o)g.rotation.z+=.14;i.rotation.z+=.16}else if(l==="play"){let d=Math.sin(Math.PI*u)**2;t.rotation.z+=.42*d,t.rotation.y-=.18*d,o.forEach((g,x)=>{g.rotation.x+=(x?1:-1)*.34*d*Math.sin(Math.PI*4*u)}),i.rotation.z-=.18*d}}}function Z_(n){let e=Sp(n,!0),t=X_(e),i=[],r=0,s=0;if(e.root.traverseVisible(x=>{if(!(x instanceof $e))return;i.push(x);let m=x.geometry,p=m.attributes.position.count;r+=p,s+=m.index?.count??p}),i.length>ah)throw Error("Too many animated parts in "+n);let o=new mt,a=new It(new Float32Array(3*r),3),c=new It(new Float32Array(3*r),3),l=new It(new Float32Array(3*r),3),u=new It(new Uint8Array(2*r),2),f=new(r>=65536?Uint32Array:Uint16Array)(s),h=new mt,d=0,g=0;return i.forEach((x,m)=>{let p=x.geometry,b=p.attributes,M=b.position.count;a.array.set(b.position.array,d*3),c.array.set(b.normal.array,d*3),l.array.set(b.color.array,d*3);let v=x.material,S=x.name.startsWith("Amber iris")?1:v.isMeshStandardMaterial?v.roughness<.45?19:3:0;for(let T=0;T<M;T++)u.setXY(d+T,m,S);for(let T=0;T<(p.index?.count??M);T++)f[g++]=d+(p.index?p.index.getX(T):T);d+=M,x.geometry=h}),o.setAttribute("position",a),o.setAttribute("normal",c),o.setAttribute("color",l),o.setAttribute("pivot",u),o.setIndex(new It(f,1)),{geo:o,pose(x,m){t(x),e.root.updateMatrixWorld(!0);for(let p=0;p<i.length;p++)i[p].matrixWorld.toArray(m,p*16)}}}function q_(n,e=!1,t=!1){let i={alpha:!0,antialias:e,depth:e,powerPreference:"low-power",preserveDrawingBuffer:!0},r=n.getContext("webgl2",i);if(!r)throw Error("WebGL2 unavailable");if(t){let x=r.getExtension("WEBGL_debug_renderer_info");if(x&&/swiftshader|llvmpipe|software rasterizer/i.test(r.getParameter(x.UNMASKED_RENDERER_WEBGL)))throw r.getExtension("WEBGL_lose_context")?.loseContext(),Error("Use the baked poses on software graphics")}let s=new Dl({canvas:n,context:r,...i}),o=new Is(0,1,1,0,.1,3e4);o.position.z=16e3;let a=new bo,c=e?null:Lp(s),l=new Map,u=[],f=new Tt,h=new Tt().makeRotationX(15*Dp);function d(x,m,p,b){let M=Math.round(x*p),v=Math.round(m*p);(n.width!==M||n.height!==v)&&s.setSize(M,v,!1),o.top=m,o.right=x,o.updateProjectionMatrix();for(let S=b.length;S<u.length;S++)u[S].visible=!1;b.forEach((S,T)=>{let{id:C,dir:R,tilt:y=0,x:_,y:E}=S;l.has(C)||l.set(C,Z_(C));let L=l.get(C),I=u[T];I||(I=new $e(L.geo,W_(e)),I.frustumCulled=!1,I.matrixAutoUpdate=!1,a.add(I),u.push(I)),I.visible=!0,I.geometry=L.geo;let U=I.material.uniforms;if(U.facing.value=R,U.sleeping.value=S.pose==="sleep",S.highlight){let D=parseInt(S.highlight.slice(1),16);U.rim.value.set((D>>16)/255,(D>>8&255)/255,(D&255)/255,1)}else U.rim.value.set(0,0,0,0);L.pose(S,U.joints.value);let N=S.w/G_;I.matrix.makeRotationZ(-y).multiply(f.makeScale(R*N,N,N)).multiply(h).multiply(f.makeRotationY(-27*Dp)).setPosition(_,m-E,T*1024),I.matrixWorldNeedsUpdate=!0}),c?c.render(a,o,M,v,p):s.render(a,o)}function g(){c?.dispose();for(let x of u)x.material.dispose();for(let x of l.values())x.geo.dispose();u.length=0,l.clear(),a.clear(),s.dispose()}return{render:d,dispose:g}}async function Q_(n){let e=n.getContext("2d");if(!e)throw Error("Expected a fresh canvas for sprites");let{width:t,height:i,floor:r,size:s,ids:o,frames:a}=Cp,c={};await Promise.all(Object.entries(a).map(async([f,h])=>{let d=new Image;if(d.src="flock-"+f+".webp",await d.decode(),d.width!==t*Number(h)||d.height!==i*o.length)throw Error("Mismatched world sprite cells in "+f);c[f]=d}));let l=Pp(t,i);function u(f,h,d,g){(n.width!==Math.round(f*d)||n.height!==Math.round(h*d))&&(n.width=Math.round(f*d),n.height=Math.round(h*d)),e.resetTransform(),e.clearRect(0,0,n.width,n.height);let x=g.map(({id:m,pose:p,p:b,w:M,tilt:v=0,dir:S,x:T,y:C,highlight:R})=>{let y=o.indexOf(m);if(y===-1)throw Error("Unknown guest "+m);let _=Math.round((b-Math.floor(b))*a[p])%a[p],E=M/s,L=E*Math.cos(v),I=E*Math.sin(v),U=()=>e.setTransform(L*S*d,I*S*d,-I*d,L*d,T*d,C*d);if(R){let{image:N,pad:D}=l.get(c[p],p,_,y,R,E);U(),e.drawImage(N,-t/2-D,-r-D)}return{at:U,pose:p,row:y,col:_}});for(let{at:m,pose:p,row:b,col:M}of x)m(),e.drawImage(c[p],M*t,b*i,t,i,-t/2,-r,t,i)}return{render:u,dispose(){l.clear();for(let f of Object.values(c))f.removeAttribute("src")}}}async function kp(n,e,t=!1){return e?Q_(n):q_(n,!1,t)}var Dp,G_,ah,Up=et(()=>{Tn();wp();Ep();Rp();Ip();Dp=Math.PI/180,G_=6.45,ah=32});function Y_(n,e,t){let i=n.createGain();i.gain.value=0,i.gain.setTargetAtTime(.85,n.currentTime,.023),i.connect(n.destination);let r=n.createBuffer(1,Math.ceil(n.sampleRate*2.7),n.sampleRate),s=r.getChannelData(0);for(let S=0;S<s.length;S++)s[S]=Math.random()*2-1;let o=n.createStereoPanner?.(),a=n.createStereoPanner?.();o&&a&&(o.pan.value=-.68,a.pan.value=.68,o.connect(i),a.connect(i));let c=[];function l(S){let T=n.createBufferSource(),C=n.createBiquadFilter(),R=n.createBiquadFilter(),y=n.createGain();if(T.buffer=r,T.loop=!0,C.type="highpass",C.frequency.value=S?96:460,R.type="lowpass",R.frequency.value=S<0?820:S>0?1130:4400,C.Q.value=R.Q.value=.58,y.gain.value=S?.036:t*.037,T.connect(C).connect(R).connect(y).connect((S<0?o:S>0?a:null)??i),T.start(0,Wi(0,2.6)),c.push(T),S){let _=n.createOscillator(),E=n.createGain();_.frequency.value=S<0?.11:.076,E.gain.value=S*.022,_.connect(E).connect(y.gain),_.start(),c.push(_)}return y.gain}l(-1),l(1);let u=l(0);function f(S,T,C,R,y,_="sine",E=i,L=.012){let I=n.currentTime+C,U=n.createGain();U.gain.setValueAtTime(0,I),U.gain.linearRampToValueAtTime(y,I+L),U.gain.exponentialRampToValueAtTime(y*.001,I+R),U.connect(E);function N(D){D.setValueAtTime(S,I),D.exponentialRampToValueAtTime(T,I+R*.61)}if(_==="air"){let D=n.createBufferSource(),G=n.createBiquadFilter();G.type="bandpass",G.Q.value=.78,N(G.frequency),D.buffer=r,D.connect(G).connect(U),D.start(I,Wi(0,1.7)),D.stop(I+R)}else{let D=n.createOscillator();D.type=_,N(D.frequency),D.connect(U),D.start(I),D.stop(I+R)}}function h(S,T,C,R,y){f(S*1.004,S,T,C,R,"sine",y),f(S*2.02,S*2,T,C*.43,R*.21,"sine",y)}let d=n.currentTime+Wi(1.2,3.8),g=n.currentTime+Wi(11,23),x=-1,m=-1,p=-1;function b(S,T){let C=n.currentTime;if(T!==t&&(t=T,u.setTargetAtTime(T*.037,C,.38)),C>=d){let R=Math.random()<.5?o:a,y=(1-.72*T)*.011;if(S>.55){let _=Wi(2700,3250);for(let E=0;E<6;E++)f(_,_*1.04,E*.068+(E>=3?.17:0),.062,y*.42,"sine",R)}else{let _=Wi(1240,1690);f(_,_*1.56,0,.19,y,"sine",R,.055),f(_*1.31,_*.78,.174,.22,y*.86,"sine",R,.034),Math.random()<.55&&f(_*.9,_*1.2,.53,.17,y*.49,"sine",R,.04)}d=C+Wi(4,11)+t*6}C>=g&&C-m>2&&C-p>2&&((S>.55?[494,740,587]:[587,880,659]).forEach((y,_)=>h(y,_*Wi(.28,.44),1.65,.016-_*.002,_===1?a:o)),g=C+Wi(21,44))}function M(S,T){let C=n.currentTime;if(S==="tap"){if(C-x<.075)return;x=C,f(620,815,0,.097,.075);return}let[R,y,_]=Fp[T]||Fp.ember;if(S==="friend"||S==="memory"||S==="beacon"){if(C-p<.35)return;p=C,(S==="beacon"?[294,440,587,740,880,1175]:S==="memory"?[R,y,_,_*1.5]:[R,y,_]).forEach((L,I)=>h(L,.06+I*.136,.85,.094-I*.006));return}if(!(C-m<.092))if(m=C,S==="fly"){for(let E of[0,.36,.73])f(260,1640,E,.39,.17,"air",i,.132);h(y,.16,.42,.065),h(_,.42,.6,.075)}else if(S==="feed"){for(let E of[0,.14])f(325,130,E,.125,.087,"triangle"),f(1130,470,E,.1,.085,"air");f(R,y,.32,.28,.081)}else{let E=T==="voltclaw"||T==="nightbolt",L=T==="nightveil"||T==="wraith"||T==="umbra",I=E?.081:L?.15:.116;(S==="play"?[y,R,_,_*1.5]:[R,y,_]).forEach((N,D)=>{f(N*(E?1.23:.935),N,D*I,I*2.5,.088,L?"sine":"triangle"),f(N*2,N*2.03,D*I,I*2.1,.023)}),L?f(_*.5,_*.5,.15,.59,.06,"sine",i,.093):T==="brook"?f(R,R*2,.24,.18,.066):T==="fern"?f(490,170,.09,.21,.14,"air"):f(400,E?3300:1400,0,.36,.082,"air",i,.052)}}function v(){let S=n.currentTime;i.gain.setTargetAtTime(0,S,.003);for(let T of c)T.stop(S+.025);setTimeout(()=>i.disconnect(),33)}return{weather:b,play:M,hush:v}}function Bp(){let n,e,t=0,i=0,r=!1;function s(l){if(!r)try{if(!l){if(!e)return;e.hush(),e=void 0;let u=n;setTimeout(()=>{!e&&u?.state==="running"&&u.suspend().catch(()=>{})},35);return}if(!n||n.state==="closed"){let u=window.AudioContext||window.webkitAudioContext;if(!u)return;n=new u,e=void 0}n.state!=="running"&&n.resume().catch(()=>{}),e??(e=Y_(n,t,i))}catch{e=void 0}}function o(l,u){t=Np(l),i=Np(u),n?.state==="running"&&e?.weather(t,i)}function a(l,u="ember"){n?.state==="running"&&e?.play(l,u)}function c(){if(r)return;s(!1),r=!0;let l=n;n=void 0,l&&l.state!=="closed"&&setTimeout(()=>l.close().catch(()=>{}),39)}return{enable:s,weather:o,play:a,dispose:c}}var Fp,Np,Wi,Op=et(()=>{Fp={ember:[294,440,587],brook:[440,494,659],fern:[196,294,247],voltclaw:[587,880,740],ashdrift:[330,294,440],cinderwing:[392,494,784],duskfire:[220,165,330],nightveil:[247,370,294],wraith:[370,659,494],nightbolt:[494,370,740],umbra:[147,294,220]},Np=n=>Math.min(1,Math.max(0,n||0)),Wi=(n,e)=>n+(e-n)*Math.random()});function J_([n,e]){let t=e.map((i,r)=>'<stop offset="'+r/(e.length-1)+'" stop-color="#'+i+'"/>');return'<linearGradient id="a5-paint-'+n+'" x1="36%" y1="0%" x2="56%" y2="100%">'+t.join("")+"</linearGradient>"}function Wp(n){let e=String(n).toLowerCase();return Object.hasOwn(Hp,e)?'<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#a5-icon-'+e+'"/></svg>':""}var ye,lh,zp,Vp,H,Zr,ln,Ai,gt,Hp,Gp,Xp=et(()=>{ye="#101c39",lh={gold:["ffffe5","ffe969","ffac24","bc5007"],metal:["fff","d9fff9","73cfff","5983c6"],flame:["ffef4c","ff9d0b","ff4117","be0d36"],heat:["fffdec","fff24e","ffac04"],ruby:["ffbb75","ff574c","eb205d","9f0b4c"],tide:["bfffff","41f6fd","2198ef","2347a5"],foam:["fff","adfff8","39d8ff"],sprout:["f3ff98","b3f52e","51cd28","098261"],fern:["a0f587","43c741","00845c"],flash:["fffde5","fff77b","ffcf13","ff7800"],ash:["fff4e4","ebdffd","a0a3cc","625b92"],shade:["c1adf8","8360cb","3d2f7c","151633"],night:["b0afff","755cef","4c2799","2f1853"],soul:["ffffff","7fffee","3bddff","5570f0"],prism:["ffe4c5","ff8af5","c143f4","7533ac"]};zp=n=>Object.hasOwn(lh,n)?"url(#a5-paint-"+n+") #"+lh[n][1]:n,Vp=(n,e,t)=>'fill="'+zp(n)+'" stroke="'+(e?zp(e):"none")+'" stroke-width="'+t+'"',H=(n,e,t,i=3.2)=>'<path d="'+n+'" '+Vp(e,t,i)+"/>",Zr=(n,e,t=2)=>H(n,"none",e,t),ln=(n,e,t,i,r,s=3.2)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" '+Vp(i,r,s)+"/>",Ai=n=>n+'<g transform="translate(64 0) scale(-1 1)">'+n+"</g>",gt=(n,e,t,i="#fff")=>'<g transform="translate('+n+" "+e+") scale("+t/8+')">'+H("M0-8Q1-1 7 0Q1 1 0 8Q-1 1-7 0Q-1-1 0-8Z",i)+"</g>",Hp={attack:H("M13 51L9 47L21 34L30 43L17 55Z","night",ye)+Zr("M12 46L18 51M16 42L22 47","#ffcf5a",2.5)+ln(10,54,6.8,"gold",ye)+ln(10,54,3,"tide","#643c42",1.5)+H("M17 34L42 9L60 4L55 22L30 47Z","metal",ye)+H("M21 34L43 11L57 7L23 40Z","#fff")+H("M24 40L57 7L50 21L29 44Z","#5380c0")+H("M30 38L57 7L50 21Z","#9ce5ff")+H("M9 30L19 27L24 34L30 40L37 45L34 55L28 48L16 36Z","gold",ye)+Zr("M13 30L18 30L21 34M31 43L34 46","#fffbd2",2.3)+H("M17 40L18 33L26 31L33 38L31 46L24 47Z","gold","#41243e",2.3)+H("M20 39L25 34L30 39L25 44Z","tide","#304878",1.7)+gt(43,13,7.5),mark:ln(32,32,24,"ruby",ye)+ln(32,32,18,"metal","#93223e",1.7)+ln(32,32,12,"ruby","#5b2241",2)+ln(32,32,5,"flash")+Zr("M20 15Q25 11 34 11M45 48L48 45","#ffecc5",2.5)+[0,90,180,270].map(n=>'<g transform="rotate('+n+' 32 32)">'+H("M27 4L37 4L35 14L32 21L29 14Z","gold",ye,2.8)+H("M29 6L32 6V16Z","#fff")+"</g>").join(""),fire:H("M29 3C30 16 7 23 8 40C8 53 20 61 32 61C48 61 59 48 56 34Q55 27 50 22Q50 32 44 34C50 18 38 8 29 3Z","flame",ye)+H("M32 8C32 19 13 26 12 42C11 30 31 19 29 8Z","#fff399")+H("M33 20C36 30 15 34 18 47C20 57 32 61 41 55Q51 49 50 39Q45 45 39 44C43 32 38 25 33 20Z","heat")+H("M32 37C30 43 24 44 26 51C29 58 40 54 38 48Q36 43 32 37Z","#fffde1")+H("M12 11Q9 14 10 21Q18 17 17 8Z","heat",ye,2.4),water:H("M32 3C24 17 8 26 9 40C9 53 19 61 32 61C46 61 57 52 55 37C54 26 40 15 32 3Z","tide",ye)+H("M32 8C28 17 12 28 13 40C16 33 29 26 32 8Z","#e7fffe")+H("M14 44C22 52 32 50 40 44Q47 39 51 29C55 44 47 56 32 57Q18 56 14 44Z","foam")+H("M18 48C29 56 41 49 49 42Q44 54 32 54Q24 54 18 48Z","#fff")+Zr("M23 28Q19 32 19 36","#fff",5.6)+ln(26,22,2.2,"#fff")+gt(43,39,6),nature:H("M6 59L10 45C1 14 28 11 57 5Q57 63 18 52L11 61Z","sprout",ye)+H("M16 45Q37 25 52 13Q42 60 16 45Z","fern")+H("M13 38C16 17 37 19 52 9Q11 15 13 38Z","#fff6a9")+H("M8 58Q16 33 48 15Q23 36 12 58Z","#fff1a2","#194e44",1.8)+H("M19 37Q18 30 23 25L23 34ZM25 40Q33 38 39 33Q37 40 25 40Z","#fff698")+gt(41,14,6.4),electric:H("M35 4H56L39 24H57L14 61L24 38H6Z","gold",ye,3.8)+H("M36 7H49L29 29H46L20 53L28 35H12Z","flash")+H("M36 7H49L40 10L12 35Z","#fff")+H("M31 30L46 28L22 50Z","#ffffae")+H("M14 11L21 10L17 18L10 21Z","heat",ye,2)+H("M44 48L53 43L51 52L41 56Z","heat",ye,2),smoke:H("M12 48C-1 39 3 24 16 23C17 9 34 3 44 14Q56 12 57 24Q65 35 54 44Q59 58 44 58Q28 57 10 59Q19 56 20 50Z","ash",ye)+H("M9 40Q10 29 20 29C33 30 25 44 20 38C22 45 34 41 32 33C29 20 9 21 9 40Z","#fff")+H("M21 22C23 10 38 10 41 18C46 18 52 18 52 26Q47 19 39 23Q35 13 21 22Z","#fffaf1")+H("M52 39C49 48 39 47 35 42Q31 50 22 49Q26 55 15 57C24 54 33 54 42 55Q55 56 52 45L55 42Z","#68669f")+H("M54 32C56 40 46 47 39 42C29 37 36 23 45 27Q51 30 47 35Q46 30 42 32Q38 37 45 39Q51 39 54 32Z","#fff")+H("M26 51Q39 53 45 48Q45 53 26 51Z","#d1dbff"),dark:H("M36 5Q10 6 6 30C3 48 21 62 37 59Q54 56 60 39C35 51 17 22 36 5Z","shade",ye)+H("M28 9C13 12 5 32 13 43Q9 28 22 20Q24 13 28 9Z","#c1ecff")+H("M26 13C13 36 41 57 56 43C37 49 19 31 26 13Z","soul")+H("M43 5Q44 19 57 21Q44 22 43 35Q41 22 30 21Q41 19 43 5Z","soul",ye,2.6)+gt(43,20,7.5)+gt(54,31,4)+gt(22,46,5.8),ember:Ai(H("M31 32C24 19 13 24 4 5Q2 20 12 29L4 25Q7 37 18 40L11 41Q18 51 29 47L36 37Z","flame",ye,3)+H("M7 13Q11 28 26 32L13 24Q16 29 28 38Q17 37 11 32Q18 42 32 42Q27 25 22 24Q13 21 7 13Z","heat"))+H("M26 38Q21 30 29 21L24 13L34 18Q41 16 43 23L37 24C31 32 47 38 33 60C33 53 24 55 22 47Z","flame",ye,2.8)+H("M30 26Q29 35 38 39L33 54L25 43Q30 43 30 26Z","heat")+H("M32 19L37 21L35 23Z",ye)+gt(32,42,7),brook:H("M32 7C18 24 6 28 6 41C6 53 18 60 32 60C45 60 58 55 58 42C58 29 45 25 32 7Z","tide",ye)+Ai(H("M31 55Q9 56 5 41Q15 48 17 42Q7 37 4 24Q13 29 22 25L34 38Z","tide",ye,2.5)+H("M7 28Q13 33 21 29L25 44Q11 40 7 28Z","foam")+H("M11 47Q22 51 29 46L30 53Q17 54 11 47Z","#caffff"))+H("M25 11H39V22H49V35H39V46H25V35H15V22H25Z","foam","#124680",3)+H("M28 14H36V25H46V30H18V25H28Z","#fff")+gt(20,14,6,"#e8fff8"),fern:H("M6 15L32 4L58 15Q56 47 32 61Q8 47 6 15Z","gold",ye,3.8)+H("M12 18L32 10L52 18Q48 44 32 54Q16 44 12 18Z","fern","#503736",2.8)+H("M32 12L50 20Q45 42 32 53Z","#116959")+H("M32 47Q22 39 19 39L15 25Q25 26 28 35Q20 24 32 14Q44 24 36 35Q39 26 49 25L45 39Q42 39 32 47Z","sprout","#154f42",2.5)+H("M32 15Q30 26 32 43Q22 25 32 15Z","#fffcc2")+Ai(H("M16 27Q19 36 30 40Q25 32 16 27Z","#cfff69"))+Zr("M9 16L30 7M55 16L53 27","#fff7d0",2.4)+gt(16,14,6),voltclaw:H("M14 37C2 39 0 19 13 18C13 0 35 0 41 12Q56 9 56 24Q64 34 53 40L18 40Z","shade",ye)+H("M7 27Q7 19 17 21C14 10 33 2 39 16Q22 11 23 26Q14 27 12 35Z","metal")+H("M25 11L46 8L35 25L59 18L45 32L55 36L41 55L42 42L34 42L18 61L23 42L5 50L15 30L21 34L17 39L27 34L17 31Z","gold",ye,3)+H("M29 14L40 12L30 29L47 24L27 43L25 38L33 32L22 29Z","flash")+H("M29 15L35 14L27 29L22 29Z","#fff")+gt(33,31,8),ashdrift:H("M3 31C18 6 46 6 61 31Q31 63 3 31Z","ash",ye)+ln(32,29,15,"shade",ye,2.5)+ln(32,29,8,"#2c2043")+H("M8 28Q28 14 54 25Q28 5 8 28Z","#fff3cf")+gt(27,23,6.5)+H("M5 53Q8 46 20 45L7 40Q20 40 26 35Q32 30 38 33Q56 33 59 19C64 43 45 37 42 44L56 44Q52 49 43 50Q39 58 26 55Q13 51 5 53Z","ash",ye,3)+H("M16 41Q28 41 34 36Q43 38 53 33Q50 39 36 40Q27 44 16 41Z","#fff")+H("M16 48Q37 50 46 45Q39 53 16 48Z","#f7eefe"),cinderwing:H("M4 42Q4 22 38 7L31 20L60 4L51 31L46 26L41 44Q36 61 19 60C9 59 3 52 4 42Z","flame",ye)+H("M9 36L29 17L24 30L55 11L35 40L13 52Z","heat")+H("M12 31L25 28L36 35L34 48L24 56L12 53L7 42Z","shade","#712136",2.5)+H("M9 43L13 33L24 30L19 39Z","ruby")+H("M24 31L33 36L28 43L21 39Z","#ffc255")+H("M8 43L18 40L23 53L13 52Z","#6d2745")+Zr("M9 43L19 39L23 30M19 39L27 44L24 54M27 44L34 41","#ff9734",2.3)+H("M45 49L60 31L53 52L43 57Z","flame",ye,2.6)+H("M7 17L22 6L10 24L5 24Z","heat",ye,2.5)+gt(26,30,6),duskfire:H("M15 50C4 42 3 28 11 16Q12 25 19 28Q14 13 36 3Q31 9 40 18Q47 25 43 34Q51 29 51 16C66 37 52 55 40 56Z","ruby",ye,3.6)+H("M17 45Q9 38 11 26Q15 34 26 36Q16 23 31 12C26 24 43 26 38 40Q48 38 54 28Q55 41 44 49Z","heat")+H("M17 43L32 20L47 43L43 53L32 61L20 54Z","shade",ye,2.8)+H("M32 23L32 45L18 43Z","prism")+H("M32 23L46 43L32 46Z","#3e214f")+H("M20 45L32 46L33 58Z","#5e3479")+H("M32 23L31 42L27 43Z","#ffbac3")+gt(28,32,6),nightveil:H("M8 15L32 6L56 15Q56 46 32 60Q8 46 8 15Z","soul",ye,3.5)+H("M14 18L32 12L50 18Q48 43 32 54Q16 43 14 18Z","night","#274579",2.5)+H("M32 14L49 19Q46 41 32 52Z","#251e4e")+H("M30 45C21 42 14 36 21 24Q21 31 26 32Q24 21 36 16Q33 21 39 26Q44 33 39 38Q44 38 44 30Q48 42 30 45Z","soul")+H("M32 23Q32 27 29 32Q27 37 33 41Q38 34 32 23Z","#fff")+Ai(H("M17 49C6 44 2 35 4 26L14 33L10 35Q12 42 17 49Z","soul",ye,2.5))+gt(15,17,6),wraith:H("M41 6C18 2 3 18 4 35Q8 62 40 58C53 55 61 41 59 30Q43 47 30 32Q20 18 41 6Z","night",ye)+H("M31 8C10 14 19 34 27 36C6 32 9 13 31 8Z","soul")+H("M54 9Q56 15 62 16Q56 17 54 26Q52 17 46 16Q53 14 54 9Z","prism",ye,2)+H("M35 13Q37 23 54 27C58 36 50 49 40 50L34 57L28 50Q11 46 14 26Q28 26 35 13Z","shade",ye,2.8)+H("M35 17Q30 29 18 30Q30 29 34 40Q38 29 51 28Q38 26 35 17Z","prism")+H("M17 30Q25 31 32 38L30 42Q21 43 17 30ZM51 30Q40 31 36 38L38 42Q46 43 51 30Z","soul",ye,1.8)+gt(35,26,6),nightbolt:Ai(H("M28 20Q14 18 4 9C6 31 12 36 19 36L9 37Q12 45 24 48L36 35Z","night",ye)+H("M7 15Q13 25 29 25L30 34Q16 31 7 15Z","prism")+H("M10 25Q20 34 29 34L28 40Q14 34 10 25Z","#a387ff"))+H("M32 5L49 4L36 25L47 23L20 61L26 37L17 39Z","flash",ye,3.4)+H("M33 7L44 6L27 29L21 35Z","#fff")+H("M27 48L32 34L41 28Z","#fffabd")+gt(33,21,6),umbra:H("M32 2L40 13L53 10L51 25L62 32L51 40L53 53L40 51L32 62L24 51L11 53L13 40L2 32L13 25L11 10L24 13Z","flash",ye,3)+ln(32,32,21,"gold","#ae4c2e",1.5)+ln(32,32,18.5,"prism","#fff3ad",2.3)+ln(34,30,16,"#2a154b")+H("M18 31Q24 10 43 18Q31 12 24 19Q19 22 18 31Z","#f3c4ff")+H("M15 34Q23 56 46 47Q22 62 15 34Z","#fff3b2")+H("M32 21L38 31L32 42L26 31Z","prism","#fdf3b4",1.8)+H("M32 23L32 33L27 31Z","#fff9df")+gt(18,46,8)+gt(45,16,5),"sig-ember":H("M20 38Q18 25 5 11Q17 11 24 21L22 4L38 3L36 22Q44 12 59 10Q46 24 44 38Z","flame",ye)+H("M27 33Q23 24 16 18L30 26L28 7L34 6L32 27L48 18Q39 27 38 35Z","heat")+H("M20 31Q32 27 44 31Q47 44 61 55Q34 64 3 55Q15 45 20 31Z","shade",ye)+H("M21 35L9 54L22 46L18 55L32 42L37 56L56 54L42 34Z","#612449")+H("M20 31Q33 27 44 31L49 44L38 38L32 57L26 37L15 44Z","flame","#7f1a39",2)+H("M20 32Q31 28 44 32L35 35L32 47L29 35Z","#fff899")+Ai(ln(8,28,3.8,"heat",ye,2)),"sig-brook":H("M15 43C-2 43 0 19 15 20C21 0 47 4 49 20C63 21 65 43 49 43Z","tide",ye)+H("M8 32Q7 22 19 23Q24 5 41 14Q26 13 23 27Q11 25 8 32Z","#fff")+[14,32,50].map(n=>'<g transform="translate('+n+" "+(n===32?3:0)+')">'+H("M0 42Q-11 54 0 57Q11 55 0 42Z","foam",ye,2.6)+"</g>").join("")+H("M25 5H39V16H50V30H39V41H25V30H14V16H25Z","fern","#073c52",3.4)+H("M28 8H36V19H47V25H36V37H28V25H17V19H28Z","#eefff6"),"sig-fern":H("M32 4L45 17L61 9L55 28L61 29L49 42L54 45L32 61L10 45L15 42L3 29L9 28L3 9L19 17Z","sprout",ye)+Ai(H("M7 14L21 20L22 30L12 27ZM8 31L22 30L24 42L17 40Z","#fffbbe"))+H("M13 24L32 12L51 24Q48 48 32 58Q16 48 13 24Z","fern","#123341",3)+H("M32 15L48 25Q46 44 32 54Z","#17574f")+H("M32 12L44 40L32 35L20 40Z","gold","#15403f",2.6)+H("M32 15V31L23 36Z","#fffbd3")+gt(32,44,5),"sig-voltclaw":ln(32,32,22,"night",ye)+Ai(H("M20 5L3 36L13 34L9 54L25 25L15 28Z","gold",ye,3)+H("M17 14L7 33L14 32L19 29L11 31Z","#fffdeb"))+H("M32 11L38 25L53 26L41 36L45 51L32 43L19 51L23 36L11 26L26 25Z","flash",ye,3)+H("M32 15L35 29L47 28L32 34L18 28L28 28Z","#ffffd2")+gt(32,32,7)+ln(32,56,3.6,"flash",ye,2),"sig-ashdrift":H("M9 39C0 30 4 17 16 17C17 2 40 0 45 11C58 8 66 26 55 35Q65 47 50 49L13 49Q-2 47 9 39Z","ash",ye)+H("M7 30Q8 18 20 21Q21 5 39 10Q23 10 24 25Q12 21 7 30Z","#fff")+H("M20 44C2 34 14 13 32 13C53 13 60 37 44 44V53Q44 56 40 56H36V60H28V56H24Q20 56 20 53Z","sprout",ye)+Ai(H("M17 29L29 33Q29 42 22 41Q15 41 17 29Z","#332151"))+H("M32 37L36 45H28Z","#332151")+Zr("M27 51V56M37 51V56",ye,2.8)+H("M18 26Q22 15 40 18Q25 19 18 26Z","#ffffce"),"sig-cinderwing":H("M3 37Q6 12 42 3L24 18L30 18Z","flame",ye)+H("M26 61Q52 60 61 22L45 40L46 34Z","flame",ye)+H("M5 59Q9 29 34 16L31 25L59 5Q48 46 5 59Z","flame",ye,3.5)+H("M8 55L26 32L25 38L54 13Q34 46 8 55Z","heat")+H("M7 29Q14 15 32 9L18 21L21 21ZM34 57Q49 51 55 33L43 48L43 43Z","#fff581")+gt(34,32,8),"sig-duskfire":H("M32 3L40 19L56 9L50 25L62 29L49 37L56 55L39 48L32 61L24 48L7 55L14 38L2 30L15 25L8 9L24 19Z","ruby",ye,3)+H("M32 10L37 26L50 16L44 29L55 31L42 35L50 48L35 41L32 56L28 41L14 49L22 35L9 31L21 28L14 16L28 25Z","heat")+H("M32 17L47 32L32 49L17 32Z","night","#761637",3)+H("M32 19L31 34L19 32ZM44 32L34 35L32 46Z","prism")+H("M32 15L36 28L49 32L35 35L32 49L29 35L15 32L28 29Z","#fff5a2")+gt(32,32,9),"sig-nightveil":H("M4 48Q19 45 22 34L6 35L20 24L11 13L34 17L47 5L46 20L51 27L61 28L58 42L51 46L40 42L25 57L27 48Z","night",ye)+H("M23 30L35 21L44 12L41 24L29 33L34 34L12 47L26 34Z","soul")+H("M32 46L39 27L44 21L50 30L58 30L56 40L50 43L40 38Z","#231744")+H("M31 27L47 29Q46 43 31 27Z","#84fff7")+H("M56 32L51 33L55 36Z","#a1fff9")+H("M4 17L23 6L35 10L20 12ZM8 59L28 45L22 55Z","soul",ye,2.5)+gt(42,31,5),"sig-wraith":[0,60,120,180,240,300].map(n=>'<g transform="rotate('+n+' 32 32)">'+H("M32 3L38 11L36 15L42 12L42 18L36 23L36 33H28V23L22 18L22 12L28 15L26 11Z","soul",ye,2.7)+H("M32 5L32 27L29 21L25 16L32 19L29 11Z","#f6ffff")+"</g>").join("")+H("M32 18L44 25V39L32 46L20 39V25Z","tide","#1e3d72",3)+H("M32 20L36 29L43 32L36 35L32 44L28 35L21 32L28 29Z","#fff"),"sig-nightbolt":H("M4 15L39 14L29 24L58 24L23 50L29 41L6 48L15 32L3 33L13 26Z","night",ye)+H("M7 18L33 17L18 23ZM8 31L22 26L18 32ZM10 44L27 34L25 39Z","#ce98ff")+H("M24 6L61 30L20 58L31 39L10 41L29 24L41 27Z","flash",ye,3.5)+H("M30 12L57 30L43 34L20 37L31 27L48 32Z","#fffbde")+H("M46 35L27 51L36 37Z","#ff9421")+gt(50,31,7),"sig-umbra":Ai(H("M29 55Q6 51 4 24L13 32Q11 15 24 4Q20 24 31 28Z","prism",ye)+H("M8 31L18 39Q10 21 21 11Q16 32 28 39L28 52Z","#6037ae"))+H("M32 29C14 5 1 31 32 52C63 31 50 5 32 29Z","ruby",ye,3)+H("M17 30Q18 19 28 26Q20 24 17 30Z","#fff0ce")+H("M17 8L27 12L32 3L37 12L47 8L42 19H22Z","gold",ye,2.7)+H("M21 49L32 55L43 49L32 61Z","gold",ye,2.6)+gt(32,33,8,"#fff6d6")},Gp='<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;pointer-events:none"><defs>'+Object.entries(lh).map(J_).join("")+Object.entries(Hp).map(([n,e])=>'<g id="a5-icon-'+n+'" stroke-linecap="round" stroke-linejoin="round">'+e+"</g>").join("")+"</defs></svg>"});function zt(n){return $p[n]?'<svg aria-hidden="true" viewBox="0 0 64 64"><use href="#c-'+n+'"/></svg>':Wp(n)}var Ei,Qp,Yp,it,si,pr,ch,Jp,Zp,uh,qp,$_,$p,Kp,hh=et(()=>{Xp();Bl();Ei=n=>ur[n].name,Qp=n=>'<i class="portrait" style="background-position:'+100*Bo.indexOf(n)/(Bo.length-1)+'% center"></i>',Yp={honey:["fffdda","fff15e","ffad1f","d84d12"],leaf:["edff9c","afe831","40af3f","178662"],fruit:["fff4d2","ff7778","f82856","991a57"],ink:["fffddc","a9eeff","5993e1","3d449e"],aqua:["f4ffdf","60ffff","07c2de","0078c3"],violet:["fff4ff","edaaff","9745ff","5328af"],cloud:["ffffff","ffffff","c1e5ff","749ade"]},it=(n,e,t=2.6)=>'<path d="'+n+'" fill="'+(e in Yp?"url(#cay"+e+")":e)+'" stroke-width="'+t+'"/>',si=(n,e,t,i)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="url(#cay'+i+')" stroke-width="2.4"/>',pr=(n,e)=>'<ellipse cx="'+n+'" cy="'+e+'" rx="4.3" ry="2.5" transform="rotate(-36 '+n+" "+e+')" fill="#fffed8" stroke="none"/>',ch=(n,e,t,i="honey")=>'<g transform="translate('+n+" "+e+") scale("+t/30+')">'+it("M0 -30L9 -10L29 -9L14 5L18 25L0 16L-18 25L-14 5L-29 -9L-9 -10Z",i,3.3)+"</g>",Jp=(n,e)=>Array.from({length:n},(t,i)=>'<g transform="rotate('+i*360/n+' 32 32)">'+e+"</g>").join(""),Zp=it("M30 26Q29 11 12 6Q9 26 30 26L27 15Q39 0 54 8Q49 25 30 26","leaf")+si(20,32,13,"fruit")+si(43,32,13,"fruit")+si(32,47,13,"fruit")+pr(16,27)+pr(39,27)+pr(28,42),uh=si(32,32,18,"honey")+pr(25,24)+Jp(8,it("M27 10L32 2L37 10Z","honey",2)),qp=it("M18 52C2 53 2 33 13 31Q11 21 22 21C28 4 53 13 51 30C62 30 66 52 49 52Z","cloud"),$_=it("M7 53Q1 20 58 6Q58 22 43 26L55 25Q50 38 36 39L43 41Q33 50 23 48L13 57Z","cloud")+it("M10 54Q20 33 44 20Q30 32 21 46L15 57Z","honey",2),$p={berry:Zp,pear:it("M30 18Q31 7 43 4","none",5)+it("M31 17Q19 19 10 6Q30 3 31 17","leaf")+it("M20 26C21 11 42 11 43 26C44 33 56 37 53 48C50 63 13 63 10 48C7 36 19 34 20 26Z","leaf")+pr(21,39),sun:si(32,38,21,"honey")+it("M32 17Q26 4 10 6Q16 22 32 17Q51 21 54 6Q36 6 32 17","leaf")+pr(23,30),day:uh,auto:uh+'<g transform="translate(16 22) scale(.7)">'+qp+"</g>",night:it("M42 6C14 -1 -4 36 18 53C32 65 56 55 60 37C38 51 18 24 42 6Z","honey")+ch(47,19,11,"cloud"),rain:it("M16 45L10 57M32 45L26 57M48 45L42 57","#6bdbff",6)+it("M16 45L10 57M32 45L26 57M48 45L42 57","none",3).replace("stroke-width",'stroke="#89fbff" stroke-width')+'<g transform="translate(1 -8)">'+qp+"</g>",dusk:'<g transform="translate(0 7)">'+uh+"</g>"+it("M5 42H59V52H5Z","violet")+it("M17 56H47","none",4),play:si(32,32,26,"fruit")+it("M7 39Q23 34 27 19Q26 13 24 8Q36 4 46 11Q40 12 36 21Q38 36 58 33Q58 46 47 53Q43 37 33 31Q19 34 18 54Q9 49 7 39","honey",1.6)+si(31,23,8,"cloud")+pr(17,19),fly:$_,feed:Zp,heart:it("M32 56Q3 38 5 21C6 5 24 4 32 17C41 4 59 6 59 22Q58 39 32 56Z","fruit")+pr(16,17),journal:'<g transform="rotate(10 32 32)">'+it("M12 10Q12 6 19 6H53V55H18Q10 55 10 48Z","ink")+it("M54 48H17Q9 50 16 57H54Z","cloud")+it("M11 13Q11 6 20 6V48Q11 48 11 54Z","honey")+ch(36,27,13)+it("M33 49H43V62L38 58L33 62Z","fruit")+"</g>",crown:ch(32,33,27),compass:si(32,32,28,"honey")+si(32,32,22,"aqua")+Jp(4,it("M32 12L30 16H34Z","#fff",1))+'<g transform="rotate(35 32 32)">'+it("M32 6L23 32L32 56L41 32Z","cloud")+it("M32 6L23 32H41Z","fruit")+si(32,32,5,"honey")+"</g>",gear:it("M26 2H38L40 10L45 12L52 8L60 18L54 24L55 29L63 32L61 44L52 44L48 49L50 56L39 62L34 55H29L24 62L13 56L15 48L11 44L3 44L1 32L9 29L10 24L4 18L12 8L19 12L24 10Z","cloud")+si(32,32,15,"ink")+it("M22 32A10 10 0 1 0 42 32A10 10 0 1 0 22 32","#092346"),back:it("M37 9L13 32L37 55L47 45L34 32L47 19Z","honey",3),next:it("M24 9L48 32L24 55L14 45L27 32L14 19Z","honey",3),close:it("M16 7L32 23L48 7L57 16L41 32L57 48L48 57L32 41L16 57L7 48L23 32L7 16Z","honey"),add:it("M25 7H39V25H57V39H39V57H25V39H7V25H25Z","honey"),sub:it("M7 25H57V39H7Z","honey"),sound:it("M5 21H17L33 8V56L17 43H5Z","honey")+it("M41 21Q52 32 41 43M48 10Q68 32 48 54","none",5).replace("stroke-width",'stroke="#fff5ab" stroke-width')};Kp=Gp+'<svg class="art" width="0" height="0" aria-hidden="true"><defs>'+Object.entries(Yp).map(([n,e])=>'<linearGradient id="cay'+n+'" x2="0" y2="1">'+e.map((t,i)=>'<stop offset="'+i/3+'" stop-color="#'+t+'"/>').join("")+"</linearGradient>").join("")+Object.entries($p).map(([n,e])=>'<g stroke="#17223f" stroke-linejoin="round" stroke-linecap="round" id="c-'+n+'">'+e+"</g>").join("")+"</defs></svg>"});function Ql(n){let e={};for(let t of mn)[1,2].includes(n?.book?.[t])&&(e[t]=n.book[t]);return{book:e,lodge:jp(e,n?.lodge)?n.lodge:null,fave:mn.includes(n?.fave)?n.fave:null,sky:ql.includes(n?.sky)?n.sky:"auto"}}function em(n,e){let t=Ql(n),i=e?.id;if(e?.event==="sky"&&ql.includes(e.value)&&(t.sky=e.value),e?.event==="fave"&&(i===null||mn.includes(i))&&(t.fave=i),e?.event==="lodge"&&(e.value===null||jp(t.book,e.value))&&(t.lodge=e.value),!mn.includes(i))return t;let[r,s,o]=Xi[i];return e.event==="feed"&&r===e.value&&!t.book[i]&&(t.book[i]=1),t.book[i]===1&&e.event===s&&o===e.sky&&(t.sky==="auto"||t.sky===o)&&(t.book[i]=2),t}var Xi,mn,Gn,ql,zo,jp,fh,mr,dh=et(()=>{Xi={ember:["berry","play","day","Sniffs out red fruit even under a pile of leaves.","Chases the bright flecks in the waterfall."],brook:["pear","fly","rain","Waits for a green pear to drift downstream.","Skims the rain with the tips of those fins."],fern:["pear","play","rain","Follows the scent of pear blossoms.","Splashes in the puddles beneath the roots."],voltclaw:["sun","fly","dusk","Pounces on anything shaped like a small sun.","Leaves a gold trail in the last rays of light."],ashdrift:["berry","fly","dusk","Tints the smoke pink with crushed berries.","Weaves a ribbon of smoke through the sunset."],cinderwing:["sun","play","day","Roasts golden fruit on a warm stone.","Loves a game of catch on a sunny afternoon."],duskfire:["berry","play","dusk","A tiny red seed is stuck to one claw.","Tosses embers up to meet the setting sun."],nightveil:["pear","fly","night","Collects green fruit in a hollow log.","Hides among the stars as the moon rises."],wraith:["berry","play","night","A trail of red juice leads to the spring.","Paints ghostly rings in the moonlight."],nightbolt:["sun","play","rain","Sparks fly when a golden fruit rolls by.","Plays between the raindrops, quick as a flash."],umbra:["pear","fly","night","Saves the last green pear for a friend.","Unfurls a crown of stars above the dark sea."]},mn=Object.keys(Xi),Gn={fire:{name:"Ember Hollow",members:["ember","cinderwing","ashdrift","duskfire"],gift:"Ember lanterns"},tide:{name:"Pearl Lagoon",members:["brook","wraith"],gift:"Pearl fountain"},grove:{name:"Bloomwood",members:["fern"],gift:"Blossom trail"},star:{name:"Moonspire",members:["nightveil","voltclaw","nightbolt","umbra"],gift:"Moon crystals"}},ql=["auto","day","dusk","night","rain"],zo={beach:"Sandy Cove",west:"Palm Point",east:"Pearl Bluff"},jp=(n,e)=>Object.values(n).includes(2)&&Object.keys(zo).includes(e);fh=(n,e)=>Gn[e].members.filter(t=>n.book[t]===2).length,mr=(n,e)=>fh(n,e)===Gn[e].members.length});function mh(n,e){let t=e.book[n]||0;return'<span class="orb tier'+ur[n].tier+'">'+Qp(n)+(t?zt(t===2?"crown":"heart"):"")+"</span>"}function Qs(n,e){let[t,i,r]=Xi[n],s=e.book[n]||0;return s===2?"Memory found \xB7 "+Gn[Jl(n)].name:s===1?(i==="fly"?"Fly":"Play")+" "+K_[r]+" to make a memory.":Xi[n][3]}function tm(n,e,t,i){let r=n?"back":"leave";Ge("top").innerHTML='<div class="place"><button id="'+r+'" aria-label="'+(n?"Back to island":"Back to Tidehaven")+'">'+zt("back")+"</button><div><small>"+(n?ur[n].rarity:"Dragon Isles")+"</small><h1>"+(n?Ei(n):"Starfall Cay")+'</h1></div></div><div id="tools">'+gr("weather",t,"Change weather")+(n?'<button class="medal" id="favorite" aria-pressed="'+(e.fave===n)+'" aria-label="Favourite dragon">'+zt("heart")+"</button>":gr("settings","gear","Island settings"))+"</div>",Ge("bottom").innerHTML=n?'<div class="inspect"><div class="intro">'+gr("prev","back","Previous dragon")+'<button class="summary" id="entry"><span id="status"></span><span id="hint">'+Qs(n,e)+"</span></button>"+gr("next","next","Next dragon")+'</div><div class="trio">'+ph("feed","feed","Feed")+ph("play","play","Play")+ph("fly","fly","Fly")+"</div></div>":'<nav><button id="dragons">'+mh(e.fave||"ember",e)+"<span><small>11 residents</small>Dragons</span></button>"+gr("overview","compass","Frame entire island")+'<button id="journal">'+zt("journal")+"<span><small>"+oi(e)+" / 11</small>Journal</span></button></nav>",Ge("lens").innerHTML=gr("plus","add","Zoom in")+gr("minus","sub","Zoom out"),Ge("snacks").innerHTML='<b>Choose a free treat</b><div class="trio">'+Object.keys(Yl).map(s=>'<button data-snack="'+s+'">'+zt(s)+Yl[s]+"</button>").join("")+"</div>",document.body.dataset.focus=n||""}function nm(n,e,t,i,r,s){let o=(h,d)=>'<section class="panelhead"><div><small>'+d+"</small><h2>"+h+"</h2></div>"+gr("close","close","Close")+"</section>",a=h=>t.book[h]===2?"Memory found":t.book[h]===1?"Friend":"Meet me",c=h=>'<button class="card" data-visit="'+h+'">'+mh(h,t)+"<span>"+Ei(h)+"</span><small>"+a(h)+"</small></button>",l=h=>'<div class="grid">'+h.map(c).join("")+"</div>",u=h=>{let d=Gn[h];return'<button class="hab" data-home="'+h+'"><i class="building '+h+'"></i><span><b>'+d.name+"</b><small>"+d.gift+" \xB7 "+(mr(t,h)?"Lit":fh(t,h)+" / "+d.members.length)+"</small></span>"+zt("next")+"</button>"};if(n==="dragons")return o("Dragons","11 residents")+"<p>Choose a dragon to follow. A heart marks a friend and a star marks a memory.</p>"+l(mn);if(n==="journal")return o("Island journal",oi(t)+" / 11 memories")+'<p>Offer a favourite treat. Then play or fly in the right weather. Tap the sky button to change it any time.</p><div class="reward">'+zt("crown")+"<div><b>"+(oi(t)===11?"The beacon shines!":"Wake the beacon")+"</b><p>"+(oi(t)===11?"Visit the falls at night to see the light above the island.":"Make a memory with every resident of a home to light it up. Light all four homes to restore the beacon.")+'</p></div></div><button id="chooseLodge" class="hab" '+(oi(t)?"":"disabled")+'><img src="lodge.webp" alt="" width="55" height="55"><span><b>Keeper\u2019s lodge</b><small>'+(t.lodge?"Move your lodge":oi(t)?"Choose a spot":"Unlock with your first memory")+"</small></span>"+zt("next")+"</button>"+qr.map(u).join("")+'<button class="gold wide" id="find">'+(oi(t)===11?"Visit the beacon":"Find next dragon")+"</button>";if(qr.includes(n)){let h=Gn[n];return o(h.name,"Habitat \xB7 "+h.members.length+(h.members.length===1?" resident":" residents"))+'<div class="reward">'+zt(mr(t,n)?"crown":"heart")+"<div><b>"+h.gift+"</b><p>"+(mr(t,n)?"All memories found. This home is lit forever.":"Make a memory with each resident to light up this home.")+"</p></div></div>"+l(h.members)+'<button class="wide gold" data-look="'+n+'">See habitat</button>'}if(n==="weather")return o("Island sky","Time & weather")+"<p>"+(e?Qs(e,t):"Auto cycles through sunny days, showers, sunsets and starry nights.")+'</p><div class="weathergrid">'+ql.map(h=>'<button data-weather="'+h+'" aria-pressed="'+(t.sky===h)+'">'+zt(h)+gh[h]+(t.sky===h?" \u2713":"")+"</button>").join("")+"</div>";if(n==="entry"){let h=ur[e];return o(Ei(e),h.rarity+" \xB7 "+h.elements.join(" / "))+'<div class="reward">'+mh(e,t)+"<div><b>"+a(e)+"</b><p>"+Qs(e,t)+"</p></div></div><p>"+Xi[e][4]+"</p><p>"+(s.includes(e)?"Your Sky League crest is displayed beside this dragon.":"Win this dragon\u2019s trial in Sky League for a crest.")+"</p>"+u(Jl(e))+'<button id="changeWeather" class="gold wide">Change weather</button>'}let f=(h,d,g)=>'<button data-pref="'+h+'" aria-pressed="'+g+'">'+d+"<b>"+(g?"On":"Off")+"</b></button>";return o("Island settings","The Living World \xB7 8.0")+'<div class="settings">'+f("sound","Island sound",!r.muted)+f("low","Reduced motion",r.low)+'<button data-pref="graphics">Graphics <b>'+{auto:"Auto",live:"Live 3D",sprites:"2.5D"}[r.graphics]+'</b></button><button data-pref="photo">Hide controls '+zt("next")+"</button></div><p>Drag to explore and pinch to zoom. Tap the compass for the full island. Tap a dragon or its home to visit.</p><p>These eleven residents stay on Starfall Cay. Treats are free. Memories brighten the island and leave combat stats unchanged.</p>"}var Ge,Yl,gh,K_,qr,Jl,oi,gr,ph,im=et(()=>{hh();Bl();dh();Ge=n=>document.getElementById(n),Yl={berry:"Berries",pear:"Pear",sun:"Sunfruit"},gh={day:"Day",dusk:"Sunset",night:"Night",rain:"Rain",auto:"Auto"},K_={day:"in sunshine",night:"at night",rain:"in the rain",dusk:"at sunset"},qr=Object.keys(Gn),Jl=n=>qr.find(e=>Gn[e].members.includes(n)),oi=n=>mn.filter(e=>n.book[e]===2).length,gr=(n,e,t)=>'<button class="medal" id="'+n+'" aria-label="'+t+'">'+zt(e)+"</button>",ph=(n,e,t)=>'<button id="'+n+'">'+zt(e)+"<span>"+t+"</span></button>"});function ai(n,e,t,i,r,s){return Object.freeze({id:n,x:e,y:t,w:i,dir:r,kind:s})}function lm(n,e){n.pose="play",n.p=e;let t=Qr(jl*ec((e-.14)/.73))**2;n.lift=n.w*.103*t,n.tilt=-n.dir*.068*Qr(Vo*e)*t,n.status="Playing"}function e2(n,e,t){let i=Jr[n],[r,s,o,a,c,l,u,f]=Kl[n],h=Yr((e+s)/r)*r,d=am.has(i.id),g={...i,pose:"idle",p:Yr(e/3+n*.382),lift:0,tilt:0,status:t?d?"On night watch":"Resting":u};function x(m,p,b,M,v,S){let T=ec((h-m)/p),C=$r(T);g.x+=i.dir*En(b,M,C),g.y+=En(v,S,C)+l*.5*Qr(jl*C),g.dir=i.dir*Math.sign(M-b),T>0&&T<1&&(g.pose="walk",g.p=Yr(C*om(1,Math.round(Math.abs(M-b)/(.178*i.w)))),g.status=f)}if(h<8+c){x(.3+c,1.55,0,o,0,l);let m=h-(3.1+c);m>=0&&m<1.2&&lm(g,m/1.2)}else if(h<r-4){x(8.32+c,3.5,o,-a,l,-l*.5);let m=13.1+c;(t?!d:(xh((e+s)/r)+n)%4===0)&&h>=m&&h<r-5&&(g.pose="sleep",g.p=Yr((h-m)/4),g.status="Napping")}else x(r-3.8,2.25,-a,0,-l*.5,0);return g}function sm(n,e,t,i,r=1){let s=Jr[e],[,,,,,,,,o,a,c]=Kl[e],l=Qr(jl*t)**2,u=$r(Ys(t,1-t)*4)*r,f=l**.78,h=Yr(i/1.35);n.x=En(n.x,s.x+a*f,u),n.y=En(n.y,s.y+f*(20+24*Qr(Vo*t)),u),n.lift=En(n.lift,f*(c+20+24*Qr(Vo*t)+5*j_(Vo*h)),u),n.tilt=En(n.tilt,-Math.sign(a)*.138*Qr(Vo*t)*f,u),n.dir=Math.sign(a)*(t<.5?1:-1),n.pose="flight",n.p=h,n.status=o}function t2(n,e){let t=n[6];if(t.lift<25)return;let i=$r((t.lift-25)/128);for(let r=0;r<4;r++){let s=n[r],o=Math.sign(Jr[r].x);s.x=En(s.x,o*(r===1||r===2?202:338),i),r!==e&&i>0&&i<1&&s.pose!=="play"&&(s.pose="walk",s.p=Yr(3*i),s.dir=o*(t.dir===1?1:-1),s.status="Following the flock")}}function $l(n){let e=xh((n-6)/19),t=n-6-e*19;return{index:t<cm?n2[(e%11+11)%11]:-1,seconds:t}}function r2(n,e,t){let{age:i,duration:r}=e,s=Ys(.95,r*.21),o=l=>{let{index:u}=$l(l);return u!==-1&&u!==t?s:0},a=o(n-i),c=r-o(n-i+r);return{phase:ec((i-a)/(c-a)),remaining:i<a?1-$r(i/a):i>c?$r((i-c)/(r-c)):0}}function um(n,e={}){Number.isFinite(n)||(n=0);let{night:t=!1,rain:i=!1,low:r=!1,action:s}=e,o=s&&i2.has(s.pose)&&Number.isFinite(s.age)&&Number.isFinite(s.duration)&&s.age>=0&&s.age<s.duration?Jr.findIndex(f=>f.id===s.id):-1,{index:a,seconds:c}=$l(n),l=o>=0&&s.pose==="flight"?r2(n,s,o):null,u=Jr.map((f,h)=>{if(r){let S=o===h?s.pose:t&&!am.has(f.id)?"sleep":"idle",T={idle:0,sleep:.18,play:.41,strike:.59,flight:.88}[S],R={idle:i?rm[f.id]:t?"On night watch":Kl[h][6],sleep:"Napping",play:"Playing",strike:"Practising",flight:Kl[h][8]}[S];return{...f,pose:S,p:T,status:R,lift:0,tilt:0}}let d=e2(h,n,t);if(i&&d.pose==="idle"&&(d.status=rm[f.id]),h===a){let S=l&&h!==o?l.remaining:1;S>0&&sm(d,h,c/cm,c,S)}if(o!==h)return d;if(l)return l.remaining>0?d.status=l.phase===0?"Taking off":"Landing":sm(d,h,l.phase,s.age),d;let g=n-s.age,x=$l(g).index===h||$l(g+s.duration).index===h,m=x?0:$r(Ys(s.age,s.duration-s.age)/Ys(.58,s.duration*.35)),p=s.from;!x&&p?.id===f.id&&p.pose!=="flight"&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&(d.x=En(d.x,p.x,m),d.y=En(d.y,p.y,m),(p.dir===1||p.dir===-1)&&(d.dir=p.dir));let b=s.age/s.duration,M=d.lift*(1-m),v=d.tilt*(1-m);return s.pose==="play"?(lm(d,b),d.lift+=M,d.tilt+=v):(d.lift=M,d.tilt=v,d.pose=s.pose,d.p=s.pose==="sleep"?Yr(s.age/4):b,d.status=s.pose==="sleep"?"Napping":"Practising"),d});if(!r&&o>=0){let f=s.from,h=u[o];if(f?.id===h.id&&(f.pose==="flight"||f.lift>0)&&[f.x,f.y,f.lift,f.tilt].every(Number.isFinite)){let d=$r(s.age/Ys(.78,s.duration*.65));h.x=En(f.x,h.x,d),h.y=En(f.y,h.y,d),h.lift=En(f.lift,h.lift,d),h.tilt=En(f.tilt,h.tilt,d)}}return t2(u,o),u}var Jr,Kl,Qr,j_,jl,Ys,om,xh,Yr,En,ec,$r,Vo,am,rm,n2,cm,i2,hm=et(()=>{Jr=Object.freeze([ai("ashdrift",-310,-42,130,1,"fire"),ai("cinderwing",-105,-64,149,-1,"fire"),ai("brook",109,-69,158,1,"tide"),ai("nightveil",312,-43,133,-1,"star"),ai("fern",-221,100,164,1,"grove"),ai("voltclaw",221,102,163,-1,"star"),ai("ember",0,155,234,1,"fire"),ai("duskfire",-329,241,152,1,"fire"),ai("nightbolt",332,242,153,-1,"star"),ai("wraith",-145,315,149,-1,"tide"),ai("umbra",148,322,180,1,"star")]),Kl=[[31,1,32,17,0,4,"Watching the embers","Following sparks","Riding the smoke",-55,46],[31,1,26,20,.6,6,"Warming up","Exploring","Circling the falls",91,150],[37,17,24,25,.6,2,"Listening to water","Following ripples","Skimming the pool",-91,149],[37,17,32,16,0,7,"On lookout","Patrolling","Gliding over the reef",69,42],[29,7,16,33,0,-4,"Sunbathing","Foraging","Gliding over flowers",14,28],[29,7,16,33,.6,-2,"Gathering sparks","Chasing sparks","Darting about",-20,27],[24,0,16,16,.3,-8,"Watching the flock","Exploring","Soaring over the pool",15,283],[33,11,18,20,.6,8,"Basking","Searching the shore","Riding a thermal",-145,22],[41,26,15,16,0,10,"On lookout","Patrolling","Banking by the shore",134,26],[33,11,18,42,0,-8,"Daydreaming","Following the mist","Drifting on a breeze",-24,44],[41,26,14,39,.6,-8,"Watching the tide","Inspecting the beach","Surveying the bay",22,44]],{sin:Qr,cos:j_,PI:jl,min:Ys,max:om,floor:xh}=Math,Yr=n=>n-xh(n),En=(n,e,t)=>n+(e-n)*t,ec=n=>Ys(1,om(0,n)),$r=n=>{let e=ec(n);return e*e*(3-2*e)},Vo=2*jl,am=new Set(["nightveil","nightbolt","umbra","wraith"]),rm={ashdrift:"Watching the mist",cinderwing:"Chasing steam",brook:"Catching raindrops",nightveil:"Listening to rain",fern:"Drinking from leaves",voltclaw:"Watching the storm",ember:"Keeping warm",duskfire:"Warming up",nightbolt:"Listening for thunder",wraith:"Blending into mist",umbra:"Watching the clouds"};n2=[2,7,5,1,10,0,6,8,4,3,9],cm=8.1,i2=new Set(["flight","play","sleep","strike"])});function Js(n,e){let t=e>n,i=Math.max(.145,Math.min((n-8)/1470,(e-(t?148:72))/1110)),r=Math.max(i,Math.min(n/(t?1150:1390),t?e/1300:(e-76)/925));return{fit:i,start:r,max:Math.max(1.65,Math.min(n,e)/245),x:n*.5,y:e*(t?.48:.47)}}function Kr(n,e,t,i=!1){let r=Js(e,t),s=cn(n.z,r.fit,r.max),o=Math.max(0,810-e*.38/s),a=Math.max(0,665-t*.3/s);return{x:cn(n.x,-o,o),y:cn(n.y,-a,a),z:s}}function fm(n,e){let t=new Map,i=!1,r,s,o,a,c=([d,g])=>Math.max(12,Math.hypot(d.x-g.x,d.y-g.y)),l=([d,g])=>g?{x:(d.x+g.x)/2,y:(d.y+g.y)/2}:d;function u(){o=[...t.values()],r=l(o),s={...e.camera()}}let f=d=>({x:d.clientX,y:d.clientY});n.addEventListener("pointerdown",d=>{d.button===0&&(t.size||(i=!1,a=d.target.closest("button"),e.unlock()),t.set(d.pointerId,f(d)),t.size>1&&(i=!0),n.setPointerCapture(d.pointerId),u())}),n.addEventListener("pointermove",d=>{if(!t.has(d.pointerId))return;t.set(d.pointerId,f(d));let g=[...t.values()],x=l(g),m=x.x-r.x,p=x.y-r.y;if(!i&&Math.hypot(m,p)<7)return;i=!0;let b=Js(innerWidth,innerHeight),M=cn(s.z*(g.length<2?1:c(g)/c(o)),b.fit,b.max);e.move({x:s.x+(r.x-b.x)/s.z-(x.x-b.x)/M,y:s.y+(r.y-b.y)/s.z-(x.y-b.y)/M,z:M})});function h(d){if(t.delete(d.pointerId)){if(d.type!=="pointerup"&&(i=!0),t.size){u();return}i||e.tap(a,d.clientX,d.clientY),a=null}}for(let d of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(d,h);n.addEventListener("click",d=>{!d.detail&&!d.pointerType&&d.target.closest("button")&&e.tap(d.target.closest("button"))}),n.addEventListener("wheel",d=>{d.preventDefault();let g=Js(innerWidth,innerHeight),x=e.camera(),m=cn(x.z*Math.exp(-d.deltaY*.0017),g.fit,g.max);e.move({x:x.x+(d.clientX-g.x)*(1/x.z-1/m),y:x.y+(d.clientY-g.y)*(1/x.z-1/m),z:m})},{passive:!1}),window.addEventListener("blur",()=>{i=!0,t.clear()})}var cn,dm=et(()=>{cn=(n,e,t)=>Math.max(e,Math.min(t,n))});var $s,yh,_h=et(()=>{$s={fire:[-350,-196],tide:[350,-196],grove:[-468,95],star:[468,95]},yh={beach:[-113,415],west:[-489,221],east:[493,222]}});function qe(n,e,t,i,r,s=1,o=i,a=0){n.fillStyle=r,n.globalAlpha=s,n.beginPath(),n.ellipse(e,t,i,o,a,0,Ks),n.fill()}function gn(n,e,t,i,r,s){if(s<.01)return;let o=n.createRadialGradient(e,t,0,e,t,i);o.addColorStop(0,r),o.addColorStop(.32,r+"9b"),o.addColorStop(1,r+"00"),n.globalAlpha=s,n.fillStyle=o,n.fillRect(e-i,t-i,i*2,i*2)}function xr(n,e,t,i,r,s=es){n.globalAlpha=r,n.fillStyle=s,n.beginPath(),n.moveTo(e,t-i*1.3),n.quadraticCurveTo(e+i*.09,t-i*.1,e+i,t),n.quadraticCurveTo(e+i*.09,t+i*.1,e,t+i*1.3),n.quadraticCurveTo(e-i*.09,t+i*.1,e-i,t),n.quadraticCurveTo(e-i*.09,t-i*.1,e,t-i*1.3),n.fill()}function Mh(n,e,t,i,r,s,o,a,c){n.beginPath(),n.ellipse(e,t,i,r,0,o,a),n.globalAlpha=s,n.strokeStyle=yr,n.lineWidth=c,n.stroke()}function a2(n,e,t){let{rain:i,night:r,dusk:s}=t;for(let o=0;o<2;o++){let a=o?-332:-432,c=o?-246:-350,l=o?53:38,u=o?68:47,f=.55*r+.24*s;gn(n,0,c,u*1.23,"#46ffff",f*.66);for(let h=0;h<15;h++){let d=un(e*(.94+h%6*.095)+h*.418+o*.2),g=.6*d+.4*d*d,x=(h-7)/7.35,m=(l+(u-l)*g*g*(3-2*g))*x+1.7*Ve(d*4+h*.8),p=a+(c-a)*g,b=h%3===0?3.1:1.3,M=bh(p-a,(18+8*Vt(h))*d+9);n.fillStyle=h%4===0?"#22fcd7":"#edffff",n.globalAlpha=Ve(d*xn)*(.38+f*.46+i*.18),n.beginPath(),n.moveTo(m-x*3,p-M),n.lineTo(m+b,p-2),n.lineTo(m,p+2),n.lineTo(m-b,p-6),n.fill()}for(let h=0;h<12;h++){let d=(h-5.5)/5.7,g=un(e*.92+h*.737),x=(8+5*Ve(h*4.9))*(1+g);qe(n,d*(u-6+g*8),c+2+Ve(h*1.8)*5-g*6,x,yr,.56*Ve(xn*g),x*.76)}for(let h=0;h<(i>.4?24:17);h++){let d=un(e*(.95+.6*un(h*.832))+h*.607),g=(un(h*.38)-.5)*1.76*(u+30*d),x=c+6-4*d*(1-d)*(13+16*un(h*.433));qe(n,g,x,1.3+1.42*un(h*.47),"#f8ffff",.88*Ve(xn*d))}}for(let o=0;o<4;o++){let a=un(e*.42+o*.25);Mh(n,0,-228,28+82*a,7+29*a,(1-a)*.76,.38+a,.8*xn+a*.2,1.6)}for(let o=0;o<(i>.08?20:5);o++){let a=un(o*.712+e*(o<5?.5:1.5)),c=87*Ve(o*12.27),l=-204+27*Vt(o*2.063);o<5?xr(n,c,l,5*Ve(xn*a),.86*Ve(xn*a),yr):Mh(n,c,l,14*a,5*a,i*(1-a),0,Ks,1.5)}}function tc(n,e,t,i,r){gn(n,e,t,29,i,.18+r*.5),qe(n,e,t,5.5,i,r*.92,5.8),qe(n,e-1,t-1,3,es,r*.93,4.2)}function l2(n,e,t,i){for(let[o,[a,c]]of Object.entries($s)){if(!i(a,c,110,56))continue;let l=a>0?-1:1,u=o2[o],f=o==="fire"||o==="star"?48:o==="grove"?41:43;for(let d of[-1,1])tc(n,a+l*10+d*f,c+12-d*l*4,u,t);let h=.94+.05*Ve(e*4+a);gn(n,a+l*11,c+13,41,u,(.23+t*.6)*h),t>.02&&(gn(n,a+l*11,c+14,19,es,t*.42),qe(n,a+l*11,c+20,17,u,t*.38,4.1))}if(t>.01){for(let o of[-1,1])if(i(-468,52,115,60)&&(tc(n,-468+o*58+7,61-o*6,jr,t),tc(n,-468+o*79+2,30-o*8,"#ff9840",t)),i(0,380,82,95))for(let a of[330,441])tc(n,o*39,a,"#ffad3d",t)}i(344,-329,30,30)&&(gn(n,344,-329,27,"#acffff",.24+t*.55),xr(n,344,-332,11,.55+.44*Ve(e*2),yr)),i(468,-89,46,46)&&(gn(n,468,-89,42,"#ffbb32",.18+t*.38),xr(n,482,-99,9,.59+.4*Ve(e*2+2)));let[r,s]=$s.fire;if(i(r,-310,92,140)){gn(n,r+2,s-145,66,"#ffb11b",.22+.12*Ve(e*5)+.39*t),gn(n,r+3,s-156,45,"#ff6620",.63*t),n.fillStyle="#fffab1",n.globalAlpha=.9,n.beginPath(),n.moveTo(r-5,s-123),n.bezierCurveTo(r-15,s-130,r+4,s-138,r+6*Ve(e*4.7),s-150-4*Ve(e*6)),n.quadraticCurveTo(r+22,s-119,r-5,s-123),n.fill();for(let o=0;o<9;o++){let a=un(o*.62+e*(.45+.14*Ve(o))),c=r+Ve(o*4)*32+a*18+7*Vt(e*3+o),l=s-155-a*87;qe(n,c,l,1.8+Ve(o),"#ffdf42",Ve(xn*a),4,-.4)}for(let o of[-53,53])gn(n,-342+o,-226,14,"#ffd255",t*.72)}}function c2(n,e,t){for(let i of[-1,1]){let r=-308+6*Ve(e*1.5+i),s=-350+i*118+5*Vt(e*.69+i),o=-350+i*96;n.globalAlpha=1,n.strokeStyle="#834539",n.lineWidth=2,n.beginPath(),n.moveTo(o,-192),n.quadraticCurveTo(s,-215,s,r),n.stroke(),qe(n,o,-191,10,"#633849",.62,4),qe(n,o,-193,8,"#502c33",1,4),qe(n,o,-195,7,jr,1,4),qe(n,o,-198,5,"#9e3b20",1,5),qe(n,o-1,-201,3,es,.86,2),gn(n,s,r,48,"#ff7a25",.4+.36*t),qe(n,s,r,18,"#9d2626",1,21),qe(n,s,r-1,16,"#fb5223",1,19),qe(n,s,r-1,11,"#ffac23",1,19),qe(n,s,r-1,6,"#ffde55",1,18);for(let c of[-1,1])qe(n,s,r+c*19,11,"#812f27",1,4),qe(n,s,r+c*19-2,10,jr,1,3),qe(n,s-2,r+c*19-3,5,es,.84,1.5);xr(n,s,r,8,1);let a=s+3*Ve(e*2.4);qe(n,a,r+29,3,"#d03826",1,7),qe(n,a,r+34,2.8,jr)}}function u2(n,e){for(let t of[-1,1]){let i=344+t*119;n.beginPath(),n.moveTo(344+t*8,-332),n.bezierCurveTo(344+t*83,-432,i+t*16,-294,i,-205),n.lineWidth=7,n.globalAlpha=.72,n.strokeStyle="#00b9ea",n.stroke(),n.lineWidth=3,n.strokeStyle=yr,n.stroke(),qe(n,i+5,-187,29,"#0a3458",.39,8),qe(n,i,-194,20,"#164e67",1,11),qe(n,i,-192,18,jr,1,7),qe(n,i,-197,20,"#087c8b",1,8),qe(n,i,-201,26,"#13415f",1,10),qe(n,i,-204,26,jr,1,10),qe(n,i,-205,24,"#0f999f",1,8),qe(n,i,-206,23,"#59fff5",.84,6),Mh(n,i,-206,18+3*Ve(e*4),5,.85,.1,xn,2);for(let r=0;r<10;r++){let s=un(r*.1+e*.49),o=1-s,a=8*o**3+249*o*o*s+405*o*s*s+119*s**3,c=-332*o**3-3*432*o*o*s-3*294*o*s*s-205*s**3,l=3+2*Ve(r*1.78);qe(n,344+t*a,c,l,"#fffef9",.9);let u=un(r*.731+e*1.64);qe(n,i+22*Ve(r*2.42)*u,-207-61*u*(1-u),2.6,yr,Ve(u*xn))}}}function h2(){let n=Array.from({length:9},()=>new Path2D);function e(t,i,r,s,o,a=0){let c=n[t];c.moveTo(i+s*Vt(a),r+s*Ve(a)),c.ellipse(i,r,s,o,a,0,Ks)}for(let t=0;t<19;t++){let i=t/18,r=-487+206*i,s=139+35*Ve(xn*.91*i)+10*Vt(t*2.6),o=6+5*un(t*.583);e(0,r+4,s+5,o*1.3,o*.83),e(1,r+8*Vt(t),s+3,o*.92,o*.54,t),e(2,r-7*Vt(t),s,o,o*.4,-t),e(3,r+1,s+1,o,o*.89);for(let a=0;a<5;a++){let c=Ks*a/5+t;e(t%4===0?4:t%3===1?5:6,r+Vt(c)*o*.59,s+Ve(c)*o*.57,o*.45,o*.56,c-1.57)}e(7,r,s,o*.38,o*.38),e(8,r-1,s-1,o*.3,o*.3)}return n}function f2(n,e,t){vh??(vh=h2());let i=["#553e56","#197339","#73af2b","#a53369","#fff7e6","#ffacc3","#ff6b9d","#ef7a1e","#ffec6b"];for(let r=0;r<i.length;r++)n.globalAlpha=r===0?.37:r<4?.88-t*.48:1-t*.31,n.fillStyle=i[r],n.fill(vh[r]);for(let r=0;r<17;r++){let s=un(.18*e+r*.467),o=-510+149*s+26*Vt(r*.79+s*6),a=-57+213*s+32*Ve(r*2.3),c=Ve(s*xn);qe(n,o,a,6,r%3?"#ffb8ce":"#fff4ec",c,2.9,Ks*s+r)}}function d2(n,e,t){for(let i of[-1,1]){let r=i<0?356:525,s=i<0?109:136;qe(n,r,s+1,30,"#3f307d",.57,8),gn(n,r,s-25,51,"#ae74ff",.4+t*.41);for(let o of[0,-1,1]){let a=r+o*15,c=s+(o?3:0),l=o?9:14,u=(o?38:60)*(i<0?1:.81),f=o*8,h=a+f;n.globalAlpha=1,n.fillStyle="#6332aa",n.beginPath(),n.moveTo(h,c-u),n.lineTo(h+l,c-u*.69),n.lineTo(a+l*.6,c),n.lineTo(a-l*.6,c),n.lineTo(h-l,c-u*.69),n.fill(),n.fillStyle=o===1?"#6676ff":"#e076fa",n.beginPath(),n.moveTo(h,c-u),n.lineTo(h-l,c-u*.69),n.lineTo(a-l*.6,c-1),n.lineTo(a,c),n.fill(),n.fillStyle="#96faff",n.beginPath(),n.moveTo(h,c-u),n.lineTo(h+l,c-u*.69),n.lineTo(h,c-u*.58),n.lineTo(h-l,c-u*.69),n.fill(),n.fillStyle="#f1faff",n.beginPath(),n.moveTo(h,c-u),n.lineTo(h,c-u*.58),n.lineTo(h-l,c-u*.69),n.fill(),n.fillStyle="#9a5ae4",n.beginPath(),n.moveTo(a-l*.6,c),n.lineTo(a,c-u*.22),n.lineTo(a+l*.6,c),n.fill();let d=.5+.5*Ve(3*e+1.7*o+i);xr(n,h,c-u,4+5*d,d,yr)}}}function p2(n,e){let t=.5+.5*Ve(e*1.8);n.save(),n.translate(0,-524),n.rotate(e*.13);let i=n.createRadialGradient(0,0,0,0,0,115);i.addColorStop(0,"#fff7ac"),i.addColorStop(1,"#ffda7300"),n.globalAlpha=.61,n.fillStyle=i,n.beginPath();for(let r=0;r<12;r++){let s=106+10*Vt(2*r+e*.8),o=Ks*r/12;n.moveTo(0,0),n.lineTo(s*Vt(o-.1),s*Ve(o-.1)),n.lineTo(s*Vt(o+.1),s*Ve(o+.1))}n.fill(),n.restore(),gn(n,0,-524,105,jr,.62+.17*t),gn(n,0,-524,43,es,.94),xr(n,0,-524,28+9*t,1,"#ffffff"),xr(n,0,-478,16,.52+.38*t,yr);for(let r=0;r<9;r++){let s=un(r/9+e*.3);xr(n,Vt(r*6.98+2*s)*(18+s*94),-497-s*96,5*Ve(xn*s),Ve(xn*s))}}function m2(n,e,t,i,r,s){let o=(1-t)*(1-i);if(o>.05)for(let a=0;a<nc.length;a++){let[c,l,u,f]=nc[a],h=e*(.57+.07*(a%4))+a*2.31,d=c+u*Ve(h),g=l+f*.66*Ve(h*2)+6*Vt(h*5);if(!s(d,g,22,22))continue;n.save(),n.translate(d,g),n.rotate(.78*Vt(h)),n.scale(r,r);let x=.18+.82*Math.abs(Ve(a+8.3*e)),m=a%3===1?"#ff4e93":a%3===2?"#ffc523":"#36ecff";for(let p of[-1,1])qe(n,p*x*3.5,-2,4.5*x,"#593c46",o,6.8,p*x*.59),qe(n,p*x*3.5,-2,3.5*x,m,o,5.3,p*x*.59),qe(n,p*x*3,3.7,3.4*x,m,o,3.7,-p*.46),qe(n,p*x*5,-4,1,es,o,1.3);qe(n,0,0,1.3,"#42344f",o,4.2),n.restore()}if(t>.05)for(let a=0;a<30;a++){let[c,l]=nc[a%nc.length],u=c+107*Ve(a*.83+e*.42)+14*Vt(e*1.38+a),f=l+64*Vt(.53*e+a*4.28)+9*Ve(e*2.2+a);if(!s(u,f,22,22))continue;let h=t*(.54+.46*Ve(a+e*2.2));gn(n,u,f,14*r,"#caff50",h*.76),qe(n,u,f,2.7*r,"#fffbbb",h)}}function pm(n,e){let{restored:t,scale:i,low:r,night:s,dusk:o,rain:a}=e,c=r?1.7:e.time,l=bh(1,s+o*.54+a*.37),u=bh(1.48,s2(1,.54/i)),f=n.getTransform(),h=-f.e/f.a,d=(n.canvas.width-f.e)/f.a,g=-f.f/f.d,x=(n.canvas.height-f.f)/f.d,m=(p,b,M,v)=>p+M>h&&p-M<d&&b+v>g&&b-v<x;n.save(),n.lineCap="round",m(0,-300,133,152)&&a2(n,c,e),l2(n,c,l,m),t.includes("fire")&&m(-350,-264,180,110)&&c2(n,c,l),t.includes("tide")&&m(344,-270,154,110)&&u2(n,c),t.includes("grove")&&m(-387,53,173,164)&&f2(n,c,l),t.includes("star")&&m(440,99,146,86)&&d2(n,c,l),t.length===4&&m(0,-524,127,127)&&p2(n,c),m2(n,c,l,a,u,m),n.restore()}var Ve,Vt,xn,s2,bh,Ks,un,es,jr,yr,o2,vh,nc,mm=et(()=>{_h();({sin:Ve,cos:Vt,PI:xn,max:s2,min:bh}=Math),Ks=2*xn,un=n=>n-Math.floor(n),es="#fff9c2",jr="#ffbd31",yr="#cdffff",o2={fire:"#ff8833",grove:"#ffc550",tide:"#49f2ff",star:"#ad80ff"};nc=[[-254,-150,76,55],[-552,136,58,44],[308,197,85,41],[128,47,66,51],[-124,246,67,31],[497,-133,79,50],[-290,36,80,32]]});function rc(n,e,t,i){let r=document.getElementById(n);(r.width!==Math.round(e*i)||r.height!==Math.round(t*i))&&(r.width=Math.round(e*i),r.height=Math.round(t*i));let s=r.getContext("2d");return s.setTransform(i,0,0,i,0,0),s.clearRect(0,0,e,t),s}function js(n,e,t,i,r){n.fillStyle=r,n.beginPath();for(let s=0;s<8;s++){let o=i*(s%2?.245:1);n.lineTo(e+o*eo(s*_r/4),t+o*Rt(s*_r/4)*1.2)}n.fill()}function _m(n,e,t,i,r,s,o){n.save(),n.translate(r,s),n.scale(o,o),n.translate(0,64),n.lineJoin="round";for(let[a,c]of["#0d86cc11","#70f8f61d","#78fff82d","#47fff434","#2cbfc481","#1275a6bb"].entries())n.strokeStyle=c,n.lineWidth=[238,185,136,88,54,24][a],n.stroke(Ho);n.fillStyle="#05789c",n.fill(Ho),n.globalCompositeOperation="screen";for(let a=0;a<3;a++){n.save();let c=vr(e*.17+a/3),l=1.093-.092*c;n.scale(l,l),n.globalAlpha=.76*Rt(c*_r),n.strokeStyle="#dffff1",n.lineWidth=2.2+2*c,n.lineCap="round",n.setLineDash([22,6,7,13,15,10,68,24,4,6,18,5,5,19]),n.lineDashOffset=Rt(e*.95+a)*14+a*12,n.stroke(Ho),n.restore()}n.globalCompositeOperation="source-over";for(let a=0;a<20;a++){let c=vr(a*.618+e*.12);n.beginPath(),n.ellipse((a%2?1:-1)*39+Rt(a*12)*6,390+Wn(a)*68,3+c*12,1+c*4,0,0,ts),n.strokeStyle="rgba(195,255,240,"+.56*Rt(c*_r)+")",n.lineWidth=2,n.stroke()}n.fillStyle="#00376555",n.beginPath(),n.ellipse(111,462,67,25,.45,0,ts),n.fill();for(let a=0;a<25;a++){let c=ts*vr(Wn(a)*9+.001*e),l=1190*ic(eo(c)),u=610*ic(Rt(c)),f=Rt(a+e*.75)*.3;n.fillStyle="#01778b44",n.beginPath(),n.ellipse(l+13*eo(e+a),u+f*21,32,7,f,0,ts),n.fill()}n.restore();for(let a=0;a<140;a++){let c=t*Wn(a*3)+Rt(e*1.2+a)*7,l=i*(.14+.86*Wn(a*3+1)),u=ym(xm(0,Rt(e*(1.45+Wn(a))+a*21)),10);u<.03||(n.globalAlpha=u*.8,js(n,c,l,u*4+1,"#fffad8"))}n.globalAlpha=1}function vm(n,e,t,i,r){let{night:s,rain:o,dusk:a}=n,c="brightness("+(1-.37*s-.135*o-.06*a)+") saturate("+(1+.18*s+.24*a-.18*o)+")";e.style.filter=c,t.style.filter=c+" hue-rotate("+(a*18+s*24)+"deg)",i.style.background="linear-gradient(165deg,rgba(17,21,98,"+s*.74+"),rgba(49,29,98,"+s*.37+")),linear-gradient(135deg,rgba(255,116,25,"+a*.48+"),rgba(185,39,115,"+a*.26+")),rgba(35,73,138,"+o*.32+")",r.style.filter="brightness("+(1-s*.12-o*.06)+") saturate("+(1+.09*a)+")"}function bm(n,e,t,i,r,s){let{night:o,rain:a,dusk:c}=r;if(o>.025)for(let l=0;l<65;l++)n.globalAlpha=o*(.68+.27*Rt(e*1.4+l)),js(n,t*Wn(l),Wn(l*3)*i*.25,1.1+Wn(l+2)*2.4,"#ffffd5");if(a>.03){n.strokeStyle="#d8fffe",n.lineWidth=1.3,n.lineCap="round";for(let l=0;l<3;l++){n.globalAlpha=a*(.14+l*.075),n.beginPath();for(let u=l;u<gm(340,t*i/1920);u+=3){let f=vr(Wn(u)-e*.13)*t,h=vr(Wn(u+55)+e*(1.18+.16*l))*i;n.moveTo(f,h),n.lineTo(f-2-.7*l,h+9+l*4)}n.stroke()}}n.globalAlpha=1}function Mm(n,e,t,i){for(let r of e){let s=r.w*.45*(1-.36*Sh(r.lift/220));n.save(),n.translate(r.x,r.y-1),n.scale(s,s*.345);let o=n.createRadialGradient(0,0,.15,0,0,1);o.addColorStop(0,"#382036a1"),o.addColorStop(.68,"#38324968"),o.addColorStop(1,"#32204400"),n.globalAlpha=1-Sh(r.lift/280)*.65,n.fillStyle=o,n.fillRect(-1,-1,2,2),r.id===t&&(n.lineWidth=.037,n.strokeStyle="#fff5b4",n.beginPath(),n.arc(0,0,.95,0,ts),n.stroke(),n.fillStyle="#ffdb5433",n.fill()),n.restore()}}function Sm(n,e,t,i,r,s,o){if(!e)return;let{x:a,y:c,w:l}=e;if(o){n.save(),n.translate(a-e.dir*l*.32,c-l*.71);let u=Sh(l/220)*7+8;n.lineWidth=1.6,n.strokeStyle="#6b3714",n.fillStyle="#ffbf44",n.beginPath(),n.moveTo(-u,-u),n.lineTo(u,-u),n.quadraticCurveTo(u,u*.64,0,u*1.22),n.quadraticCurveTo(-u,u*.64,-u,-u),n.fill(),n.stroke(),n.fillStyle="#225194",n.beginPath(),n.arc(0,-u*.08,u*.72,0,ts),n.fill(),js(n,0,-u*.08,u*.58,"#fff4a7"),n.restore()}if(s){let u=a-l*.34*e.dir+(o?23*e.dir:0),f=c-l*.66;js(n,u,f,10,"#ffbe1d"),js(n,u,f,5,"#fffac9")}if(!i&&!r&&e.pose==="sleep"){n.fillStyle="#fff7e1",n.strokeStyle="#234877",n.font="900 15px Georgia",n.lineWidth=3;for(let u=0;u<2;u++){let f=vr(u*.5+t*.51);n.globalAlpha=Rt(_r*f);let h=a+e.dir*l*.32+Rt(f*4)*6,d=c-l*.46-f*38;n.strokeText("z",h,d),n.fillText("z",h,d)}}if(i&&e.id===i.id){let u=i.pose==="play"?["#ff466d","#fff3c2"]:["#fff6b1","#ffb334"],f=i.age/i.duration;for(let h=0;h<18;h++){let d=r?.6:vr(f*1.3+Wn(h)),g=h*2.4,x=(.35+.21*d)*l;n.globalAlpha=Rt(d*_r)*Rt(f*_r),js(n,a+eo(g)*x,c-l*.35+Rt(g)*x*.74,l*(.016+.023*Wn(h)),u[h%2])}}n.globalAlpha=1}var Rt,eo,_r,gm,xm,ym,g2,x2,ts,vr,Sh,Wn,Ho,ic,wm=et(()=>{({sin:Rt,cos:eo,PI:_r,min:gm,max:xm,pow:ym,abs:g2,sign:x2}=Math),ts=_r*2,vr=n=>n-Math.floor(n),Sh=n=>xm(0,gm(1,n)),Wn=n=>vr(45113.248*Rt(n*48.393+.748)),Ho=new Path2D,ic=n=>x2(n)*ym(g2(n),.89);for(let n=0;n<=300;n++){let e=ts*n/300,t=1+.021*Rt(e*7+2)+.025*eo(e*5-.6)+.018*Rt(13*e)+.01*Rt(21*e+3)+.006*Rt(29*e+1),i=710*ic(eo(e))*t,r=396*ic(Rt(e))*t;Ho.lineTo(i,r)}Ho.closePath()});var E2=Xm(()=>{Up();Op();hh();im();hm();dm();mm();wm();_h();dh();var Rh=Ge("scene"),Th=Ge("plate"),li=Ge("panel"),ui=Bp(),Em="windfarers-starfall-settings",hi=document.body.dataset,Cm=matchMedia("(prefers-reduced-motion: reduce)"),xt={graphics:"auto",low:Cm.matches,muted:!0};try{let n=JSON.parse(localStorage.getItem(Em)||"{}");["live","sprites"].includes(n.graphics)&&(xt.graphics=n.graphics),!Cm.matches&&typeof n.low=="boolean"&&(xt.low=n.low)}catch{}function Rm(){try{localStorage.setItem(Em,JSON.stringify({graphics:xt.graphics,low:xt.low}))}catch{}}var je=Ql({}),cc=[],Wo="",ci="day",at="",Lm="",Ht=null,Pm=0,ns=0,rs=0,is=0,st=innerWidth,Ke=innerHeight,sc=!1,Xo=!1,Xn=Js(st,Ke),Lt={x:0,y:0,z:Xn.start},Gt={...Lt},uc={...Lt},Zo,oc=Ge("flock"),ac=0,Go=[],br={day:1,night:0,dusk:0,rain:0},no=[],ss=-1,Tm="",lc=0,fi=!1,hc=!1,pc=(n,e={})=>{parent.postMessage({type:n,token:Wo,...e},location.origin)};function mc(n,e,t=at){let i={event:n,value:e,id:t,sky:ci};je=em(je,i),no=qr.filter(r=>mr(je,r)),pc("cay-action",i)}function os(){clearTimeout(Pm),Ge("note").classList.remove("visible")}function as(n,e=2400){os(),Ge("note").textContent=n,Ge("note").classList.add("visible"),Pm=window.setTimeout(os,e)}function gc(){Ge("snacks").hidden=!0,tm(at,je,je.sky==="auto"?"auto":ci,!1)}function Im(){xt.muted||ui.enable(!0)}function to(n){os(),Ge("snacks").hidden=!0,Lm=n,li.innerHTML=nm(n,at,je,ci,xt,cc),li.open||li.showModal(),li.scrollTop=0}function ls(){li.close(),Lm=""}function Zi(n){li.open&&ls(),!at&&n&&(uc={...Lt}),at=n,Ht=null,fi=!1,n||(Gt=Kr(uc,st,Ke)),gc(),os(),n&&ui.play("select",n)}function Dm(){at&&Zi(""),fi=!0,Gt={x:0,y:-15,z:Math.abs(Xn.fit-Lt.z)<.008?Xn.start:Xn.fit}}function Ah(n){fi=!0,Gt=Kr({...Gt,z:n},st,Ke)}function y2(n){mc("sky",n),ci=n==="auto"?Lh():n,ls(),gc(),at||as(n==="auto"?"Following the island sky":gh[n]+" on Starfall Cay",1800)}function Lh(){let n=rs%300;return n<103?"day":n<156?"dusk":n<238?"night":n<272?"rain":"day"}function Eh(n,e){let t=at,i=je.book[t]||0;if(!t)return;let r=n==="feed",s=Xi[t][0]===e;Ge("snacks").hidden=!0;let o=r?"strike":n==="fly"?"flight":"play";Ht={pose:o,id:t,value:e,start:rs,age:0,duration:o==="strike"?1.42:o==="play"?1.2:5.4,from:Go.find(l=>l.id===t)},Ge("gift").innerHTML=o==="flight"?"":zt(r?e:"play"),fi=!1,mc(n,e);let a=je.book[t]||0,c="";if(a===2&&i<2){let l=Jl(t);c=no.length===4?"The Starfall beacon is lit!":mr(je,l)?Gn[l].gift+" restored!":Ei(t)+" \xB7 Memory found!",oi(je)===1&&(c+=" \xB7 Lodge unlocked in Journal"),ui.play(no.length===4?"beacon":"memory",t)}else r?(c=s?i?Ei(t)+" loves "+Yl[e].toLowerCase()+"!":Ei(t)+" is your friend!":"Try another treat \xB7 "+Xi[t][3],ui.play(s?"friend":"feed",t)):(ui.play(n,t),i===1&&(c=Qs(t,je)));c&&as(c,3100),Ge("hint").textContent=Qs(t,je)}function _2(n){xt.graphics=n,Rm(),li.open&&to("settings"),qo(n==="sprites")}function v2(n){if(n==="photo"){ls(),hi.photo="true";return}if(n==="graphics"){_2({auto:"live",live:"sprites",sprites:"auto"}[xt.graphics]);return}n==="sound"?(xt.muted=!xt.muted,ui.enable(!xt.muted),pc("cay-action",{event:"sound",value:xt.muted})):n==="low"&&(xt.low=!xt.low,Rm(),Ht=null,ss=-1),to("settings")}var fc=new Image;fc.src="lodge.webp";var Xt="",dc=Lt;function km(){let[n,e]=yh[Xt],t=st>Ke&&Ke<=600,i=cn(t?Math.min((st-275)/220,Ke/210):Math.min(st/280,(Ke-140)/215),.5,2.3),r=t?(st-270)/2:st/2,s=t?Ke/2:(Ke-134)/2;Gt={x:n+(Xn.x-r)/i,y:e-33+(Xn.y-s)/i,z:i},Ge("site").textContent=zo[Xt],Ge("place").textContent=je.lodge===Xt?"Pack away":"Place here"}function Ch(n){if(!Xt){if(!oi(je))return;ls(),dc={...Lt},fi=!0,hi.build="true",Ge("placement").hidden=!1,Ge("westward").innerHTML=zt("back"),Ge("eastward").innerHTML=zt("next"),Xt=je.lodge||"beach"}let e=Object.keys(zo);Xt=e[(e.indexOf(Xt)+n+e.length)%e.length],km()}function Um(n){n&&(mc("lodge",je.lodge===Xt?null:Xt),as(je.lodge?"Keeper\u2019s lodge \xB7 "+zo[je.lodge]:"Lodge packed away"),ui.play("friend",je.fave||"ember")),Xt="",hi.build="false",Ge("placement").hidden=!0,Gt=Kr(dc,st,Ke)}function b2(n,e,t,i){let r=Xt||je.lodge;if(!r||!fc.naturalWidth)return;let[s,o]=yh[r];if(n.save(),n.translate(s,o),Xt&&(n.beginPath(),n.ellipse(0,-3,66,25,0,0,2*Math.PI),n.lineWidth=2.5,n.strokeStyle="#fff8ab",n.fillStyle="#fff9c339",n.fill(),n.stroke()),n.drawImage(fc,-60,-90,120,120),e+t+i>.01){n.globalCompositeOperation="source-atop",n.fillStyle="rgba(25,34,105,"+(e*.43+.17*i)+")",n.fillRect(-60,-90,120,120),n.globalCompositeOperation="lighter";let a=n.createRadialGradient(-6,-18,1,-6,-18,38);a.addColorStop(0,"rgba(251,145,28,"+(.86*e+.35*t)+")"),a.addColorStop(1,"#ffb34400"),n.fillStyle=a,n.fillRect(-48,-62,86,86)}n.restore()}function M2(n){let e=n.id,t=n.dataset;if(e==="chooseLodge"){Ch(0);return}if(e==="westward"||e==="eastward"){Ch(e==="westward"?-1:1);return}if(e==="cancelLodge"||e==="place"){Um(e==="place");return}if(e==="cancel"||e==="leave"){pc("cay-leave");return}if(e==="close"){ls();return}if(e==="back"){Zi("");return}if(e==="overview"){Dm();return}if(e==="favorite"){mc("fave",void 0,je.fave===at?null:at),gc(),as(je.fave?Ei(at)+" leads your flock":"Favourite cleared");return}if(e==="prev"||e==="next"){Zi(mn[(mn.indexOf(at)+(e==="next"?1:mn.length-1))%mn.length]);return}if(e==="changeWeather"){to("weather");return}if(["dragons","journal","settings","weather","entry"].includes(e)){to(e);return}if(e==="plus"||e==="minus"){Ah(Gt.z*(e==="plus"?1.38:1/1.38));return}if(e==="feed"){Ge("snacks").hidden=!Ge("snacks").hidden,os();return}if(t.snack){Eh("feed",t.snack);return}if(e==="play"||e==="fly"){Eh(e);return}if(t.visit){Zi(t.visit);return}if(t.home){to(t.home);return}if(t.weather){y2(t.weather);return}if(t.pref){v2(t.pref);return}if(e==="find"){let i=mn.find(r=>je.book[r]===1)||mn.find(r=>!je.book[r]);if(i){Zi(i);return}}if(t.look||e==="find"){ls(),at&&Zi("");let[i,r]=t.look?$s[t.look]:[0,-338];fi=!0,Gt={x:i,y:r-62,z:Math.min(st/540,Ke/500)},as(t.look?Gn[t.look].name:"The Starfall beacon")}}document.addEventListener("click",n=>{let e=n.target;if(e===li){let i=li.getBoundingClientRect();(n.clientX<i.left||n.clientX>i.right||n.clientY<i.top||n.clientY>i.bottom)&&ls()}let t=e.closest("button");!t||Rh.contains(t)||t.disabled||(Im(),ui.play("tap"),M2(t))});window.addEventListener("keydown",n=>{if(!li.open){if(Xt){n.key==="Escape"&&Um(!1),(n.key==="ArrowLeft"||n.key==="ArrowRight")&&Ch(n.key==="ArrowLeft"?-1:1);return}n.key==="Escape"&&(hi.photo==="true"?hi.photo="false":Ge("snacks").hidden?at?Zi(""):pc("cay-leave"):Ge("snacks").hidden=!0),(n.key==="+"||n.key==="=")&&Ah(Lt.z*1.3),n.key==="-"&&Ah(Lt.z/1.3),n.key==="0"&&Dm(),(n.key==="ArrowRight"||n.key==="ArrowLeft")&&(at?Ge(n.key==="ArrowRight"?"next":"prev").click():(fi=!0,Gt=Kr({...Gt,x:Gt.x+(n.key==="ArrowLeft"?-1:1)*72/Lt.z},st,Ke)))}});function S2(){return hi.photo==="true"?(hi.photo="false",!0):!1}fm(Rh,{camera:()=>Lt,unlock:Im,move:n=>{Xt||(fi=!0,Xo=!0,Lt=Gt=Kr(n,st,Ke),os())},tap:(n,e,t)=>{if(!(Xt||S2())){if(!Ge("snacks").hidden){Ge("snacks").hidden=!0;return}n?.dataset.id?at===n.dataset.id?Eh("play"):Zi(n.dataset.id):n?.dataset.home?to(n.dataset.home):at?Zi(""):os()}}});function Fm(){st=innerWidth,Ke=innerHeight;let n=Js(st,Ke),e=t=>Kr({...t,z:t.z/Xn.start*n.start},st,Ke);Lt=Gt=e(Lt),uc=e(uc),Xn=n,ss=-1,Xt&&(dc=e(dc),km()),at&&(fi=!1)}window.addEventListener("resize",Fm);function w2(n,e){if(at&&!fi&&n){let i=st>Ke&&Ke<=600,r=i?Math.min(st-252,Ke*.83):Math.min(st*.72,(Ke-230)/.95),s=cn(r/n.w,.56,2.35),o=i?(st-218)/2:st/2,a=i?Ke*.54:Ke*.5-31;Gt={x:n.x+(Xn.x-o)/s,y:n.y-n.w*.365-n.lift*.89+(Xn.y-a)/s,z:s}}let t=xt.low?1:Math.min(1,1-Math.exp(-e*(Xo?22:7)));for(let i of["x","y","z"])Lt[i]+=t*(Gt[i]-Lt[i]);Xo=!1}function Am(n,e,t,i,r){let s=Math.max(44,i),o=Math.max(44,r);n.style.width=s+"px",n.style.height=o+"px",n.style.transform="translate3d("+(e-s/2)+"px,"+(t-o/2)+"px,0)"}function T2(n){let e=Ge("gift");if(e.hidden=!n||!Ht||Ht.pose==="flight",e.hidden)return;let t=Ht.pose==="strike",i=xt.low?.39:Ht.age/Ht.duration,r=cn(i/.54,0,1),s=t?.33+.075*Math.sin(r*Math.PI):.38-.58*Math.sin(i*Math.PI)**2,o=t?-.12+.59*r+.3*Math.sin(r*Math.PI):.26+.63*Math.sin(i*Math.PI),a=cn(n.x+s*n.dir*n.w,24,st-24),c=cn(n.y-o*n.w,30,Ke-28),l=cn(n.w/317,.68,1.34)*(t?cn((.65-i)*6,0,1):cn((1-i)*8,0,1))*cn(i*10,0,1);e.style.transform="translate3d("+a+"px,"+c+"px,0) rotate("+(t?50*r-30:i*315)+"deg) scale("+l+")"}function Nm(n){let e=xt.low;e||(ns+=n),rs+=n,Ht&&(Ht.age=rs-Ht.start,Ht.age>Ht.duration&&(Ht=null)),je.sky==="auto"&&(ci=Lh());for(let d of Object.keys(br))br[d]+=((ci===d?1:0)-br[d])*(e?1:1-Math.exp(-n*2.8));let{night:t,rain:i,dusk:r}=br;Go=um(ns,{night:t>.5,rain:i>.5,low:e,action:Ht});let s=Go.find(d=>d.id===at);w2(s,n);let o=Lt.z,a=Xn.x-Lt.x*o,c=Xn.y-Lt.y*o,l=Math.min(devicePixelRatio,Math.max(1,Math.min(2,1600/Math.max(st,Ke))));Rh.dataset.zoom=o.toFixed(4),(ss<0||rs-ss>.12||Tm!==ci)&&(vm(br,Th,Ge("lagoon"),Ge("light"),oc),ui.weather(t,i),ss=rs,Tm=ci),Ge("lagoon").style.backgroundPosition=50+Lt.x*.016+"% top",Th.style.transform="translate3d("+(a-800*o)+"px,"+(c-600*o)+"px,0) scale("+o+")",(!at||o<.85||Math.abs(Lt.x)>280||Math.abs(Lt.y)>235||st/o>970||Ke/o>630)&&_m(rc("sea",st,Ke,Math.min(l,1.3)),ns,st,Ke,a,c,o);let u=rc("floor",st,Ke,l);u.save(),u.translate(a,c),u.scale(o,o),pm(u,{time:ns,night:t,rain:i,dusk:r,low:e,restored:no,scale:o}),b2(u,t,r,i),Mm(u,Go,at,ns),u.restore();for(let[d,[g,x]]of Object.entries($s)){let m=Ge("h-"+d);m.hidden=!!at,at||Am(m,a+g*o,c+(x-95)*o,181*o,182*o)}let f=[];for(let d of Go.sort((g,x)=>g.y+g.lift*5-x.y-x.lift*5)){let g=d.w*o,x=a+d.x*o,m=c+(d.y-d.lift)*o,p=Ge("d-"+d.id),b=x+g<0||x-g>st||m+g*.25<0||m-g>Ke;p.hidden=!!(at&&d.id!==at)||b,p.hidden||Am(p,x,m-g*.33,g*.75,g*.62),!b&&f.push({...d,x,y:m,w:g,highlight:d.id===at?"#ffdc5c":null})}T2(f.find(d=>d.id===at)),Zo.render(st,Ke,hi.mode==="live"?Math.min(1.5,l):l,f);let h=rc("fx",st,Ke,Math.min(1.5,l));bm(h,ns,st,Ke,br,e);for(let d of f)Sm(h,d,ns,Ht,e,je.fave===d.id,cc.includes(d.id));if(s){let d=(Ht?.pose==="strike"?"Enjoying a treat":s.status)+(cc.includes(at)?" \xB7 League crest":"");Ge("status").textContent!==d&&(Ge("status").textContent=d)}}async function qo(n){let e=++ac;sc=!0;let t=document.createElement("canvas");t.id="flock";let i;try{i=await kp(t,n,xt.graphics==="auto")}catch(s){if(n)throw sc=!1,s;return qo(!0)}if(e!==ac||hc){i.dispose();return}let r=Zo;Zo=i,oc.replaceWith(t),oc=t,r?.dispose(),hi.mode=n?"sprites":"live",n||oc.addEventListener("webglcontextlost",s=>{s.preventDefault(),!hc&&e===ac&&qo(!0)},{once:!0}),sc=!1,lc=0,is=0,ss=-1}var wh="";function Bm(n){if(requestAnimationFrame(Bm),hc||document.hidden||sc||!Zo||li.open){is=0;return}let e=is?n-is:0;if(is&&e<(xt.low&&!Xo?65:24))return;if(hi.mode==="live"&&xt.graphics==="auto"&&e&&(lc=Math.max(0,lc+(e>(xt.low?129:78)?1:-.4)),lc>=6)){qo(!0);return}is=n;let t=Math.min(.1,e/1e3||1/60);if(xt.low&&!Ht&&!Xo&&ss>=0){let i=[ac,st,Ke,at,fi,Gt.x,Gt.y,Gt.z,je.sky,je.sky==="auto"?Lh():ci,je.fave,no.join(),je.lodge,Xt].join("|");if(wh===i){rs+=t;return}wh=i}else wh="";Nm(t)}async function A2(n){Wo=n.token,je=Ql(n.progress),no=qr.filter(e=>mr(je,e)),ci=je.sky==="auto"?"day":je.sky;for(let e of Object.keys(br))br[e]=e===ci?1:0;xt.muted=n.muted,cc=n.crests,document.body.insertAdjacentHTML("afterbegin",Kp),Ge("targets").innerHTML=qr.map(e=>'<button id="h-'+e+'" data-home="'+e+'" aria-label="'+Gn[e].name+'"></button>').join("")+Jr.map(e=>'<button id="d-'+e.id+'" data-id="'+e.id+'" aria-label="'+Ei(e.id)+'"></button>').join(""),gc();try{await Promise.all([Th.decode(),fc.decode(),qo(xt.graphics==="sprites")]),Fm(),Nm(.016),hi.ready="true",Ge("boot").hidden=!0,requestAnimationFrame(Bm),!oi(je)&&(Ke>st||Ke>600)&&as("Tap a dragon \xB7 Drag to explore",4600)}catch(e){console.error(e),Ge("boot").querySelector("p").textContent="Reconnect and try again to load the island."}}window.addEventListener("visibilitychange",()=>{is=0,ui.enable(!document.hidden&&!xt.muted)});window.addEventListener("pagehide",n=>{n.persisted||(hc=!0,ui.dispose(),Zo?.dispose())});top===self?location.replace("../#world"):(window.addEventListener("message",n=>{if(n.source!==parent||n.origin!==location.origin)return;let e=n.data;!Wo&&e?.type==="cay-start"&&e.token&&A2(e),Wo&&e?.token===Wo&&e.type==="cay-warning"&&as("Storage full \xB7 Changes last only this visit")}),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(()=>{}),parent.postMessage({type:"cay-ready"},location.origin))});export default E2();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
