var H0=Object.defineProperty;var ct=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var hu=(n,e)=>{for(var t in e)H0(n,t,{get:e[t],enumerable:!0})};function Br(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function uh(n,e){return(n%e+e)%e}function G0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function W0(n,e,t){return n!==e?(t-n)/(e-n):0}function So(n,e,t){return(1-t)*n+t*e}function X0(n,e,t,i){return So(n,e,1-Math.exp(-t*i))}function q0(n,e=1){return e-Math.abs(uh(n,e*2)-e)}function Y0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Z0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function J0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function j0(n,e){return n+Math.random()*(e-n)}function $0(n){return n*(.5-Math.random())}function K0(n){n!==void 0&&(Df=n);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Q0(n){return n*Mo}function e1(n){return n*Ts}function t1(n){return(n&n-1)===0&&n!==0}function n1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function i1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function r1(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ms(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function hh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hd(){let n=Ro("canvas");return n.style.display="block",n}function As(n){n in Nf||(Nf[n]=!0,console.warn(n))}function Gd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function s1(){let n={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=Ss(r.r),r.g=Ss(r.g),r.b=Ss(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?Eo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return As("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return As("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ir]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:Ff,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Ff,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),n}function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function pu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function gu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){wr.fromArray(n,s);let a=r.x*Math.abs(wr.x)+r.y*Math.abs(wr.y)+r.z*Math.abs(wr.z),l=e.dot(wr),c=t.dot(wr),u=i.dot(wr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Ru(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function y1(n,e,t,i,r,s,o,a){let l;if(e.side===jt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ii,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Xa);return c<t.near||c>t.far?null:{distance:c,point:Xa.clone(),object:n}}function qa(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Va),n.getVertexPosition(l,Ha),n.getVertexPosition(c,Ga);let u=y1(n,e,t,i,Va,Ha,Ga,Zf);if(u){let f=new O;$i.getBarycoord(Zf,Va,Ha,Ga,f),r&&(u.uv=$i.getInterpolatedAttribute(r,a,l,c,f,new Te)),s&&(u.uv1=$i.getInterpolatedAttribute(s,a,l,c,f,new Te)),o&&(u.normal=$i.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};$i.getNormal(Va,Ha,Ga,d.normal),u.face=d,u.barycoord=f}return u}function Or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=Or(n[t]);for(let r in i)e[r]=i[r]}return e}function _1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}function dh(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function $f(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function A1(n,e){let t=1-n;return t*t*e}function E1(n,e){return 2*(1-n)*n*e}function C1(n,e){return n*n*e}function wo(n,e,t,i){return A1(n,e)+E1(n,t)+C1(n,i)}function R1(n,e){let t=1-n;return t*t*t*e}function P1(n,e){let t=1-n;return 3*t*t*n*e}function I1(n,e){return 3*(1-n)*n*n*e}function L1(n,e){return n*n*n*e}function To(n,e,t,i,r){return R1(n,e)+P1(n,t)+I1(n,i)+L1(n,r)}function D1(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=qd(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=B1(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let d=t;d<r;d+=t){let p=n[d],g=n[d+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Wo(s,o,t,a,l,c,0),o}function qd(n,e,t,i,r){let s;if(r===J1(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Kf(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Kf(o/i|0,n[o],n[o+1],s);return s&&ks(s,s.next)&&(qo(s),s=s.next),s}function Dr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ks(t,t.next)||St(t.prev,t,t.next)===0)){if(qo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Wo(n,e,t,i,r,s,o){if(!n)return;!o&&s&&G1(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?N1(n,i,r,s):k1(n)){e.push(l.i,n.i,c.i),qo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=F1(Dr(n),e),Wo(n,e,t,i,r,s,2)):o===2&&U1(n,e,t,i,r,s):Wo(Dr(n),e,t,i,r,s,1);break}}}function k1(n){let e=n.prev,t=n,i=n.next;if(St(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),p=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=p&&vo(r,a,s,l,o,c,g.x,g.y)&&St(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function N1(n,e,t,i){let r=n.prev,s=n,o=n.next;if(St(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,p=Math.min(a,l,c),g=Math.min(u,f,d),x=Math.max(a,l,c),m=Math.max(u,f,d),h=Hu(p,g,e,t,i),M=Hu(x,m,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=h&&y&&y.z<=M;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&vo(a,u,l,f,c,d,b.x,b.y)&&St(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&vo(a,u,l,f,c,d,y.x,y.y)&&St(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=h;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&vo(a,u,l,f,c,d,b.x,b.y)&&St(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&vo(a,u,l,f,c,d,y.x,y.y)&&St(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function F1(n,e){let t=n;do{let i=t.prev,r=t.next.next;!ks(i,r)&&Zd(i,t,t.next,r)&&Xo(i,r)&&Xo(r,i)&&(e.push(i.i,t.i,r.i),qo(t),qo(t.next),t=n=r),t=t.next}while(t!==n);return Dr(t)}function U1(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&q1(o,a)){let l=Jd(o,a);o=Dr(o,o.next),l=Dr(l,l.next),Wo(o,e,t,i,r,s,0),Wo(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function B1(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=qd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(X1(c))}r.sort(O1);for(let s=0;s<r.length;s++)t=z1(r[s],t);return t}function O1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function z1(n,e){let t=V1(n,e);if(!t)return e;let i=Jd(t,n);return Dr(i,i.next),Dr(t,t.next)}function V1(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(ks(n,t))return t;do{if(ks(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Yd(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Xo(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&H1(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function H1(n,e){return St(n.prev,n,e.prev)<0&&St(e.next,n,n.next)<0}function G1(n,e,t,i){let r=n;do r.z===0&&(r.z=Hu(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,W1(r)}function W1(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Hu(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function X1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Yd(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function vo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Yd(n,e,t,i,r,s,o,a)}function q1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Y1(n,e)&&(Xo(n,e)&&Xo(e,n)&&Z1(n,e)&&(St(n.prev,n,e.prev)||St(n,e.prev,e))||ks(n,e)&&St(n.prev,n,n.next)>0&&St(e.prev,e,e.next)>0)}function St(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ks(n,e){return n.x===e.x&&n.y===e.y}function Zd(n,e,t,i){let r=ja(St(n,e,t)),s=ja(St(n,e,i)),o=ja(St(t,i,n)),a=ja(St(t,i,e));return!!(r!==s&&o!==a||r===0&&Ja(n,t,e)||s===0&&Ja(n,i,e)||o===0&&Ja(t,n,i)||a===0&&Ja(t,e,i))}function Ja(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ja(n){return n>0?1:n<0?-1:0}function Y1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Zd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Xo(n,e){return St(n.prev,n,n.next)<0?St(n,e,n.next)>=0&&St(n,n.prev,e)>=0:St(n,e,n.prev)<0||St(n,n.next,e)<0}function Z1(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Jd(n,e){let t=Gu(n.i,n.x,n.y),i=Gu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Kf(n,e,t,i){let r=Gu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Gu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function J1(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}function Qf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ed(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function $1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function $a(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function K1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function gh(n,e,t,i){let r=ag(i);switch(t){case ih:return n*e;case sh:return n*e/r.components*r.byteLength;case Oc:return n*e/r.components*r.byteLength;case oh:return n*e*2/r.components*r.byteLength;case zc:return n*e*2/r.components*r.byteLength;case rh:return n*e*3/r.components*r.byteLength;case Nn:return n*e*4/r.components*r.byteLength;case Vc:return n*e*4/r.components*r.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Xc:return Math.max(n,16)*Math.max(e,8)/4;case Hc:case Wc:return Math.max(n,8)*Math.max(e,8)/2;case qc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ll:case ul:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pl:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(n){switch(n){case di:case Qu:return{byteLength:1,components:1};case Ns:case eh:case Fs:return{byteLength:2,components:1};case Uc:case Bc:return{byteLength:2,components:4};case sr:case Fc:case pi:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}var td,qu,nd,Yu,id,fi,Ii,jt,it,ki,Rr,Zu,Ju,ju,rd,Qi,sd,od,ad,cd,ld,ud,hd,fd,Qa,ec,dd,pd,md,gd,xd,yd,_d,bd,vd,Ac,Ec,Cc,Pr,Rc,Pc,Ic,Lc,$u,Md,Sd,Ni,wd,Td,Ad,Ed,Cd,Rd,Pd,Ku,Fr,Ur,Dc,kc,Ko,tc,Ki,nc,kn,Id,Qo,$n,Nc,rr,di,Qu,eh,Ns,Fc,sr,pi,Fs,Uc,Bc,Us,th,nh,ih,rh,Nn,ws,Bs,sh,Oc,oh,zc,Vc,ea,ta,na,ia,Hc,Gc,Wc,Xc,qc,Yc,Zc,Jc,jc,$c,Kc,Qc,el,tl,nl,il,rl,sl,ol,al,cl,ll,ul,hl,fl,dl,pl,ml,Ao,ic,Ka,Fu,Uu,Bu,Ld,Dd,ah,kd,Fi,yn,Ir,Eo,lt,Er,Ou,Nd,Fd,Ud,ch,Bd,Od,zd,Vd,zu,lh,jn,Co,Li,Ht,Df,Mo,Ts,or,Te,Di,O,fu,kf,$e,du,Nf,Ff,Uf,st,us,rc,o1,Es,a1,mu,bn,Tt,sc,hi,Po,oc,er,Ti,Yn,Ia,hs,fs,ds,Xi,qi,Sr,xo,La,Da,wr,c1,yo,xu,Cs,Ai,yu,ka,Yi,_u,Na,bu,ac,Rt,ps,Zn,l1,u1,Zi,Fa,gn,Bf,Of,Kn,Io,h1,zf,ms,Ei,Ua,_o,f1,d1,Vf,Hf,Gf,Wf,p1,gs,vu,Nt,Jn,Ci,Mu,Ri,xs,ys,Xf,Su,wu,Tu,Au,Eu,Cu,$i,Wd,Ji,Ba,ie,Gt,m1,tr,Wt,Ct,Oa,g1,_n,Lo,Do,Ue,x1,Dn,Pu,_s,xn,bo,kt,tt,qf,Tr,za,Yf,Va,Ha,Ga,Iu,Wa,Zf,Xa,Je,Rs,Xd,b1,v1,vn,ko,ji,Jf,jf,cn,bs,vs,cc,No,lc,ot,M1,Ps,Is,Lu,S1,w1,ui,Ar,T1,Ya,Fo,Uo,Bo,Mn,Ls,uc,Za,Du,ku,Nu,ft,Oo,Lr,zo,hc,Vo,fc,Ho,Vu,dc,Go,Ds,Wu,Cr,Yo,j1,Zo,Jo,jo,yt,pc,mc,kr,gc,xc,yc,Sn,nr,_c,bc,vc,$o,ir,Mc,Sc,jd,wc,Nr,Tc,ph,Q1,mh,eg,tg,ng,ig,rg,sg,og,Xu,xt,uv,xh=ct(()=>{td=0,qu=1,nd=2,Yu=1,id=2,fi=3,Ii=0,jt=1,it=2,ki=0,Rr=1,Zu=2,Ju=3,ju=4,rd=5,Qi=100,sd=101,od=102,ad=103,cd=104,ld=200,ud=201,hd=202,fd=203,Qa=204,ec=205,dd=206,pd=207,md=208,gd=209,xd=210,yd=211,_d=212,bd=213,vd=214,Ac=0,Ec=1,Cc=2,Pr=3,Rc=4,Pc=5,Ic=6,Lc=7,$u=0,Md=1,Sd=2,Ni=0,wd=1,Td=2,Ad=3,Ed=4,Cd=5,Rd=6,Pd=7,Ku=300,Fr=301,Ur=302,Dc=303,kc=304,Ko=306,tc=1e3,Ki=1001,nc=1002,kn=1003,Id=1004,Qo=1005,$n=1006,Nc=1007,rr=1008,di=1009,Qu=1010,eh=1011,Ns=1012,Fc=1013,sr=1014,pi=1015,Fs=1016,Uc=1017,Bc=1018,Us=1020,th=35902,nh=35899,ih=1021,rh=1022,Nn=1023,ws=1026,Bs=1027,sh=1028,Oc=1029,oh=1030,zc=1031,Vc=1033,ea=33776,ta=33777,na=33778,ia=33779,Hc=35840,Gc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Zc=37496,Jc=37808,jc=37809,$c=37810,Kc=37811,Qc=37812,el=37813,tl=37814,nl=37815,il=37816,rl=37817,sl=37818,ol=37819,al=37820,cl=37821,ll=36492,ul=36494,hl=36495,fl=36283,dl=36284,pl=36285,ml=36286,Ao=2300,ic=2301,Ka=2302,Fu=2400,Uu=2401,Bu=2402,Ld=3200,Dd=3201,ah=0,kd=1,Fi="",yn="srgb",Ir="srgb-linear",Eo="linear",lt="srgb",Er=7680,Ou=519,Nd=512,Fd=513,Ud=514,ch=515,Bd=516,Od=517,zd=518,Vd=519,zu=35044,lh="300 es",jn=2e3,Co=2001,Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,Mo=Math.PI/180,Ts=180/Math.PI;or={DEG2RAD:Mo,RAD2DEG:Ts,generateUUID:Br,clamp:et,euclideanModulo:uh,mapLinear:G0,inverseLerp:W0,lerp:So,damp:X0,pingpong:q0,smoothstep:Y0,smootherstep:Z0,randInt:J0,randFloat:j0,randFloatSpread:$0,seededRandom:K0,degToRad:Q0,radToDeg:e1,isPowerOfTwo:t1,ceilPowerOfTwo:n1,floorPowerOfTwo:i1,setQuaternionFromProperEuler:r1,normalize:Jt,denormalize:Ms},Te=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Di=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==d||c!==p||u!==g){let m=1-a,h=l*d+c*p+u*g+f*x,M=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,h*M);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let y=a*M;if(l=l*m+d*y,c=c*m+p*y,u=u*m+g*y,f=f*m+x*y,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*p-c*d,e[t+1]=l*g+u*d+c*f-a*p,e[t+2]=c*g+u*p+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"YXZ":this._x=d*u*f+c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"ZXY":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f-d*p*g;break;case"ZYX":this._x=d*u*f-c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f+d*p*g;break;case"YZX":this._x=d*u*f+c*p*g,this._y=c*p*f+d*u*g,this._z=c*u*g-d*p*f,this._w=c*u*f-d*p*g;break;case"XZY":this._x=d*u*f-c*p*g,this._y=c*p*f-d*u*g,this._z=c*u*g+d*p*f,this._w=c*u*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fu.copy(this).projectOnVector(e),this.sub(fu)}reflect(e){return this.sub(fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fu=new O,kf=new Di,$e=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],p=i[5],g=i[8],x=r[0],m=r[3],h=r[6],M=r[1],b=r[4],y=r[7],T=r[2],S=r[5],w=r[8];return s[0]=o*x+a*M+l*T,s[3]=o*m+a*b+l*S,s[6]=o*h+a*y+l*w,s[1]=c*x+u*M+f*T,s[4]=c*m+u*b+f*S,s[7]=c*h+u*y+f*w,s[2]=d*x+p*M+g*T,s[5]=d*m+p*b+g*S,s[8]=d*h+p*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,g=t*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(du.makeScale(e,t)),this}rotate(e){return this.premultiply(du.makeRotation(-e)),this}translate(e,t){return this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new $e;Nf={};Ff=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st=s1();rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{us===void 0&&(us=Ro("canvas")),us.width=e.width,us.height=e.height;let r=us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pi(t[i]/255)*255):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},o1=0,Es=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pu(r[o].image)):s.push(pu(r[o]))}else s=pu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};a1=0,mu=new O,bn=class n extends Li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ki,r=Ki,s=$n,o=rr,a=Nn,l=di,c=n.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Br(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mu).x}get height(){return this.source.getSize(mu).y}get depth(){return this.source.getSize(mu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tc:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case nc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tc:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case nc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Ku;bn.DEFAULT_ANISOTROPY=1;Tt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,y=(p+1)/2,T=(h+1)/2,S=(u+d)/4,w=(f+x)/4,C=(g+m)/4;return b>y&&b>T?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=S/i,s=w/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=S/r,s=C/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=w/s,r=C/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-x)/M,this.z=(d-u)/M,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new bn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends sc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Po=class extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},oc=class extends bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},er=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yn):Yn.fromBufferAttribute(s,o),Yn.applyMatrix4(e.matrixWorld),this.expandByPoint(Yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yn),Yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xo),La.subVectors(this.max,xo),hs.subVectors(e.a,xo),fs.subVectors(e.b,xo),ds.subVectors(e.c,xo),Xi.subVectors(fs,hs),qi.subVectors(ds,fs),Sr.subVectors(hs,ds);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-Sr.z,Sr.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,Sr.z,0,-Sr.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-Sr.y,Sr.x,0];return!gu(t,hs,fs,ds,La)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,hs,fs,ds,La))?!1:(Da.crossVectors(Xi,qi),t=[Da.x,Da.y,Da.z],gu(t,hs,fs,ds,La))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new O,new O,new O,new O,new O,new O,new O,new O],Yn=new O,Ia=new er,hs=new O,fs=new O,ds=new O,Xi=new O,qi=new O,Sr=new O,xo=new O,La=new O,Da=new O,wr=new O;c1=new er,yo=new O,xu=new O,Cs=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):c1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(xu)),this.expandByPoint(yo.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ai=new O,yu=new O,ka=new O,Yi=new O,_u=new O,Na=new O,bu=new O,ac=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yu.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(yu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ka),a=Yi.dot(this.direction),l=-Yi.dot(ka),c=Yi.lengthSq(),u=Math.abs(1-o*o),f,d,p,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(yu).addScaledVector(ka,d),p}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),r=Ai.dot(Ai)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,i,r,s){_u.subVectors(t,e),Na.subVectors(i,e),bu.crossVectors(_u,Na);let o=this.direction.dot(bu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Yi.subVectors(this.origin,e);let l=a*this.direction.dot(Na.crossVectors(Yi,Na));if(l<0)return null;let c=a*this.direction.dot(_u.cross(Yi));if(c<0||l+c>o)return null;let u=-a*Yi.dot(bu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,r,s,o,a,l,c,u,f,d,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,p,g,x,m)}set(e,t,i,r,s,o,a,l,c,u,f,d,p,g,x,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,g=c*u,x=c*f;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,g=c*u,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+x,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l1,e,u1)}lookAt(e,t,i){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Zi.crossVectors(i,gn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Zi.crossVectors(i,gn)),Zi.normalize(),Fa.crossVectors(gn,Zi),r[0]=Zi.x,r[4]=Fa.x,r[8]=gn.x,r[1]=Zi.y,r[5]=Fa.y,r[9]=gn.y,r[2]=Zi.z,r[6]=Fa.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],p=i[13],g=i[2],x=i[6],m=i[10],h=i[14],M=i[3],b=i[7],y=i[11],T=i[15],S=r[0],w=r[4],C=r[8],_=r[12],v=r[1],A=r[5],P=r[9],R=r[13],D=r[2],F=r[6],L=r[10],U=r[14],N=r[3],G=r[7],H=r[11],V=r[15];return s[0]=o*S+a*v+l*D+c*N,s[4]=o*w+a*A+l*F+c*G,s[8]=o*C+a*P+l*L+c*H,s[12]=o*_+a*R+l*U+c*V,s[1]=u*S+f*v+d*D+p*N,s[5]=u*w+f*A+d*F+p*G,s[9]=u*C+f*P+d*L+p*H,s[13]=u*_+f*R+d*U+p*V,s[2]=g*S+x*v+m*D+h*N,s[6]=g*w+x*A+m*F+h*G,s[10]=g*C+x*P+m*L+h*H,s[14]=g*_+x*R+m*U+h*V,s[3]=M*S+b*v+y*D+T*N,s[7]=M*w+b*A+y*F+T*G,s[11]=M*C+b*P+y*L+T*H,s[15]=M*_+b*R+y*U+T*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+x*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],h=e[15],M=f*m*c-x*d*c+x*l*p-a*m*p-f*l*h+a*d*h,b=g*d*c-u*m*c-g*l*p+o*m*p+u*l*h-o*d*h,y=u*x*c-g*f*c+g*a*p-o*x*p-u*a*h+o*f*h,T=g*f*l-u*x*l-g*a*d+o*x*d+u*a*m-o*f*m,S=t*M+i*b+r*y+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=M*w,e[1]=(x*d*s-f*m*s-x*r*p+i*m*p+f*r*h-i*d*h)*w,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*h+i*l*h)*w,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*w,e[4]=b*w,e[5]=(u*m*s-g*d*s+g*r*p-t*m*p-u*r*h+t*d*h)*w,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*h-t*l*h)*w,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*w,e[8]=y*w,e[9]=(g*f*s-u*x*s-g*i*p+t*x*p+u*i*h-t*f*h)*w,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*h+t*a*h)*w,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*p-t*a*p)*w,e[12]=T*w,e[13]=(u*x*r-g*f*r+g*i*d-t*x*d-u*i*m+t*f*m)*w,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*w,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,g=s*f,x=o*u,m=o*f,h=a*f,M=l*c,b=l*u,y=l*f,T=i.x,S=i.y,w=i.z;return r[0]=(1-(x+h))*T,r[1]=(p+y)*T,r[2]=(g-b)*T,r[3]=0,r[4]=(p-y)*S,r[5]=(1-(d+h))*S,r[6]=(m+M)*S,r[7]=0,r[8]=(g+b)*w,r[9]=(m-M)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ps.set(r[0],r[1],r[2]).length(),o=ps.set(r[4],r[5],r[6]).length(),a=ps.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zn.copy(this);let c=1/s,u=1/o,f=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=jn,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===jn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Co)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=jn,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===jn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Co)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ps=new O,Zn=new Rt,l1=new O(0,0,0),u1=new O(1,1,1),Zi=new O,Fa=new O,gn=new O,Bf=new Rt,Of=new Di,Kn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Of.setFromEuler(this),this.setFromQuaternion(Of,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},h1=0,zf=new O,ms=new Di,Ei=new Rt,Ua=new O,_o=new O,f1=new O,d1=new Di,Vf=new O(1,0,0),Hf=new O(0,1,0),Gf=new O(0,0,1),Wf={type:"added"},p1={type:"removed"},gs={type:"childadded",child:null},vu={type:"childremoved",child:null},Nt=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Kn,i=new Di,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new $e}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(Gf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(Gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(_o,Ua,this.up):Ei.lookAt(Ua,_o,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Ei),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(p1),vu.child=e,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,f1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,d1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new O(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Jn=new O,Ci=new O,Mu=new O,Ri=new O,xs=new O,ys=new O,Xf=new O,Su=new O,wu=new O,Tu=new O,Au=new Tt,Eu=new Tt,Cu=new Tt,$i=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Jn.subVectors(e,t),r.cross(Jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Jn.subVectors(r,t),Ci.subVectors(i,t),Mu.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Ci),l=Jn.dot(Mu),c=Ci.dot(Ci),u=Ci.dot(Mu),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Au.setScalar(0),Eu.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(e,t),Eu.fromBufferAttribute(e,i),Cu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Au,s.x),o.addScaledVector(Eu,s.y),o.addScaledVector(Cu,s.z),o}static isFrontFacing(e,t,i,r){return Jn.subVectors(i,t),Ci.subVectors(e,t),Jn.cross(Ci).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Jn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;xs.subVectors(r,i),ys.subVectors(s,i),Su.subVectors(e,i);let l=xs.dot(Su),c=ys.dot(Su);if(l<=0&&c<=0)return t.copy(i);wu.subVectors(e,r);let u=xs.dot(wu),f=ys.dot(wu);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(xs,o);Tu.subVectors(e,s);let p=xs.dot(Tu),g=ys.dot(Tu);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(ys,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Xf.subVectors(s,r),a=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(Xf,a);let h=1/(m+x+d);return o=x*h,a=d*h,t.copy(i).addScaledVector(xs,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Ba={h:0,s:0,l:0};ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=uh(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ru(o,s,e+1/3),this.g=Ru(o,s,e),this.b=Ru(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=yn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){let i=Wd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return st.workingToColorSpace(Gt.copy(this),e),Math.round(et(Gt.r*255,0,255))*65536+Math.round(et(Gt.g*255,0,255))*256+Math.round(et(Gt.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,r=Gt.g,s=Gt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=yn){st.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,r=Gt.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Ba);let i=So(Ji.h,Ba.h,t),r=So(Ji.s,Ba.s,t),s=So(Ji.l,Ba.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new ie;ie.NAMES=Wd;m1=0,tr=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=Rr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=ec,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qa&&(i.blendSrc=this.blendSrc),this.blendDst!==ec&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ou&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=$u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ct=new O,Oa=new Te,g1=0,_n=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zu,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ms(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),r=Jt(r,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zu&&(e.usage=this.usage),e}},Lo=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Do=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ue=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},x1=0,Dn=new Rt,Pu=new Nt,_s=new O,xn=new er,bo=new er,kt=new O,tt=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?Do:Lo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new $e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return Pu.lookAt(e),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(xn.min,bo.min),xn.expandByPoint(kt),kt.addVectors(xn.max,bo.max),xn.expandByPoint(kt)):(xn.expandByPoint(bo.min),xn.expandByPoint(bo.max))}xn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(kt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)kt.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(e,c),kt.add(_s)),r=Math.max(r,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new O,l[C]=new O;let c=new O,u=new O,f=new O,d=new Te,p=new Te,g=new Te,x=new O,m=new O;function h(C,_,v){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,_),f.fromBufferAttribute(i,v),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,_),g.fromBufferAttribute(s,v),u.sub(c),f.sub(c),p.sub(d),g.sub(d);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(A),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(A),a[C].add(x),a[_].add(x),a[v].add(x),l[C].add(m),l[_].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,_=M.length;C<_;++C){let v=M[C],A=v.start,P=v.count;for(let R=A,D=A+P;R<D;R+=3)h(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new O,y=new O,T=new O,S=new O;function w(C){T.fromBufferAttribute(r,C),S.copy(T);let _=a[C];b.copy(_),b.sub(T.multiplyScalar(T.dot(_))).normalize(),y.crossVectors(S,_);let A=y.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,A)}for(let C=0,_=M.length;C<_;++C){let v=M[C],A=v.start,P=v.count;for(let R=A,D=A+P;R<D;R+=3)w(e.getX(R+0)),w(e.getX(R+1)),w(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let h=0;h<u;h++)d[g++]=c[p++]}return new _n(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new Rt,Tr=new ac,za=new Cs,Yf=new O,Va=new O,Ha=new O,Ga=new O,Iu=new O,Wa=new O,Zf=new O,Xa=new O,Je=class extends Nt{constructor(e=new tt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Wa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Iu.fromBufferAttribute(f,e),o?Wa.addScaledVector(Iu,u):Wa.addScaledVector(Iu.sub(t),u))}t.add(Wa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(s),Tr.copy(e.ray).recast(e.near),!(za.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(za,Yf)===null||Tr.origin.distanceToSquared(Yf)>(e.far-e.near)**2))&&(qf.copy(s).invert(),Tr.copy(e.ray).applyMatrix4(qf),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],h=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,T=b;y<T;y+=3){let S=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);r=qa(this,h,e,i,c,u,f,S,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let M=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);r=qa(this,o,e,i,c,u,f,M,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],h=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,T=b;y<T;y+=3){let S=y,w=y+1,C=y+2;r=qa(this,h,e,i,c,u,f,S,w,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let M=m,b=m+1,y=m+2;r=qa(this,o,e,i,c,u,f,M,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Rs=class n extends tt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(f,2));function g(x,m,h,M,b,y,T,S,w,C,_){let v=y/w,A=T/C,P=y/2,R=T/2,D=S/2,F=w+1,L=C+1,U=0,N=0,G=new O;for(let H=0;H<L;H++){let V=H*A-R;for(let ae=0;ae<F;ae++){let ce=ae*v-P;G[x]=ce*M,G[m]=V*b,G[h]=D,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[h]=S>0?1:-1,u.push(G.x,G.y,G.z),f.push(ae/w),f.push(1-H/C),U+=1}}for(let H=0;H<C;H++)for(let V=0;V<w;V++){let ae=d+V+F*H,ce=d+V+F*(H+1),fe=d+(V+1)+F*(H+1),le=d+(V+1)+F*H;l.push(ae,ce,le),l.push(ce,fe,le),N+=6}a.addGroup(p,N,_),p+=N,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Xd={clone:Or,merge:Xt},b1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b1,this.fragmentShader=v1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ko=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new O,Jf=new Te,jf=new Te,cn=class extends ko{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Jf,jf),t.subVectors(jf,Jf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,vs=1,cc=class extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(bs,vs,e,t);r.layers=this.layers,this.add(r);let s=new cn(bs,vs,e,t);s.layers=this.layers,this.add(s);let o=new cn(bs,vs,e,t);o.layers=this.layers,this.add(o);let a=new cn(bs,vs,e,t);a.layers=this.layers,this.add(a);let l=new cn(bs,vs,e,t);l.layers=this.layers,this.add(l);let c=new cn(bs,vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},No=class extends bn{constructor(e=[],t=Fr,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new No(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rs(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:ki});s.uniforms.tEquirect.value=t;let o=new Je(r,s),a=t.minFilter;return t.minFilter===rr&&(t.minFilter=$n),new cc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ot=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},M1={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(M1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Is=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lu=new O,S1=new O,w1=new $e,ui=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Lu.subVectors(i,t).cross(S1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Lu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||w1.getNormalMatrix(e),r=this.coplanarPoint(Lu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ar=new Cs,T1=new Te(.5,.5),Ya=new O,Fo=class{constructor(e=new ui,t=new ui,i=new ui,r=new ui,s=new ui,o=new ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],p=s[7],g=s[8],x=s[9],m=s[10],h=s[11],M=s[12],b=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,h-g,T-M).normalize(),r[1].setComponents(c+o,p+u,h+g,T+M).normalize(),r[2].setComponents(c+a,p+f,h+x,T+b).normalize(),r[3].setComponents(c-a,p-f,h-x,T-b).normalize(),i)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(c-l,p-d,h-m,T-y).normalize();else if(r[4].setComponents(c-l,p-d,h-m,T-y).normalize(),t===jn)r[5].setComponents(c+l,p+d,h+m,T+y).normalize();else if(t===Co)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=T1.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ya.x=r.normal.x>0?e.max.x:e.min.x,Ya.y=r.normal.y>0?e.max.y:e.min.y,Ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uo=class extends bn{constructor(e,t,i=sr,r,s,o,a=kn,l=kn,c,u=ws,f=1){if(u!==ws&&u!==Bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bo=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Te:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,l=new Rt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(et(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(et(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ls=class extends Mn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uc=class extends Ls{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Za=new O,Du=new dh,ku=new dh,Nu=new dh,ft=class extends Mn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Za.subVectors(r[0],r[1]).add(r[0]),c=Za);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Za.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Za),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Du.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,g,x,m),ku.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,g,x,m),Nu.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Du.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),ku.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Nu.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Du.calc(l),ku.calc(l),Nu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Oo=class extends Mn{constructor(e=new Te,t=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(To(e,r.x,s.x,o.x,a.x),To(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends Mn{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(To(e,r.x,s.x,o.x,a.x),To(e,r.y,s.y,o.y,a.y),To(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends Mn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Mn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Mn{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wo(e,r.x,s.x,o.x),wo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fc=class extends Mn{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wo(e,r.x,s.x,o.x),wo(e,r.y,s.y,o.y),wo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set($f(a,l.x,c.x,u.x,f.x),$f(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},Vu=Object.freeze({__proto__:null,ArcCurve:uc,CatmullRomCurve3:ft,CubicBezierCurve:Oo,CubicBezierCurve3:Lr,EllipseCurve:Ls,LineCurve:zo,LineCurve3:hc,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:fc,SplineCurve:Ho}),dc=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Vu[r.type]().fromJSON(r))}return this}},Go=class extends dc{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new zo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Vo(this.currentPoint.clone(),new Te(e,t),new Te(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Oo(this.currentPoint.clone(),new Te(e,t),new Te(i,r),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ho(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Ls(e,t,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ds=class extends Go{constructor(e){super(e),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Go().fromJSON(r))}return this}};Wu=class{static triangulate(e,t,i=2){return D1(e,t,i)}},Cr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Qf(e),ed(i,e);let o=e.length;t.forEach(Qf);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,ed(i,t[l]);let a=Wu.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};Yo=class n extends tt{constructor(e=new Ds([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ue(r,3)),this.setAttribute("uv",new Ue(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:j1,b,y=!1,T,S,w,C;h&&(b=h.getSpacedPoints(u),y=!0,d=!1,T=h.computeFrenetFrames(u,!1),S=new O,w=new O,C=new O),d||(m=0,p=0,g=0,x=0);let _=a.extractPoints(c),v=_.shape,A=_.holes;if(!Cr.isClockWise(v)){v=v.reverse();for(let se=0,Q=A.length;se<Q;se++){let re=A[se];Cr.isClockWise(re)&&(A[se]=re.reverse())}}function R(se){let re=10000000000000001e-36,ne=se[0];for(let ve=1;ve<=se.length;ve++){let he=ve%se.length,_e=se[he],Ze=_e.x-ne.x,Ge=_e.y-ne.y,k=Ze*Ze+Ge*Ge,E=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(ne.x),Math.abs(ne.y)),X=re*E*E;if(k<=X){se.splice(he,1),ve--;continue}ne=_e}}R(v),A.forEach(R);let D=A.length,F=v;for(let se=0;se<D;se++){let Q=A[se];v=v.concat(Q)}function L(se,Q,re){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(Q,re)}let U=v.length;function N(se,Q,re){let ne,ve,he,_e=se.x-Q.x,Ze=se.y-Q.y,Ge=re.x-se.x,k=re.y-se.y,E=_e*_e+Ze*Ze,X=_e*k-Ze*Ge;if(Math.abs(X)>Number.EPSILON){let K=Math.sqrt(E),ue=Math.sqrt(Ge*Ge+k*k),ee=Q.x-Ze/K,Re=Q.y+_e/K,xe=re.x-k/ue,De=re.y+Ge/ue,ke=((xe-ee)*k-(De-Re)*Ge)/(_e*k-Ze*Ge);ne=ee+_e*ke-se.x,ve=Re+Ze*ke-se.y;let de=ne*ne+ve*ve;if(de<=2)return new Te(ne,ve);he=Math.sqrt(de/2)}else{let K=!1;_e>Number.EPSILON?Ge>Number.EPSILON&&(K=!0):_e<-Number.EPSILON?Ge<-Number.EPSILON&&(K=!0):Math.sign(Ze)===Math.sign(k)&&(K=!0),K?(ne=-Ze,ve=_e,he=Math.sqrt(E)):(ne=_e,ve=Ze,he=Math.sqrt(E/2))}return new Te(ne/he,ve/he)}let G=[];for(let se=0,Q=F.length,re=Q-1,ne=se+1;se<Q;se++,re++,ne++)re===Q&&(re=0),ne===Q&&(ne=0),G[se]=N(F[se],F[re],F[ne]);let H=[],V,ae=G.concat();for(let se=0,Q=D;se<Q;se++){let re=A[se];V=[];for(let ne=0,ve=re.length,he=ve-1,_e=ne+1;ne<ve;ne++,he++,_e++)he===ve&&(he=0),_e===ve&&(_e=0),V[ne]=N(re[ne],re[he],re[_e]);H.push(V),ae=ae.concat(V)}let ce;if(m===0)ce=Cr.triangulateShape(F,A);else{let se=[],Q=[];for(let re=0;re<m;re++){let ne=re/m,ve=p*Math.cos(ne*Math.PI/2),he=g*Math.sin(ne*Math.PI/2)+x;for(let _e=0,Ze=F.length;_e<Ze;_e++){let Ge=L(F[_e],G[_e],he);Ae(Ge.x,Ge.y,-ve),ne===0&&se.push(Ge)}for(let _e=0,Ze=D;_e<Ze;_e++){let Ge=A[_e];V=H[_e];let k=[];for(let E=0,X=Ge.length;E<X;E++){let K=L(Ge[E],V[E],he);Ae(K.x,K.y,-ve),ne===0&&k.push(K)}ne===0&&Q.push(k)}}ce=Cr.triangulateShape(se,Q)}let fe=ce.length,le=g+x;for(let se=0;se<U;se++){let Q=d?L(v[se],ae[se],le):v[se];y?(w.copy(T.normals[0]).multiplyScalar(Q.x),S.copy(T.binormals[0]).multiplyScalar(Q.y),C.copy(b[0]).add(w).add(S),Ae(C.x,C.y,C.z)):Ae(Q.x,Q.y,0)}for(let se=1;se<=u;se++)for(let Q=0;Q<U;Q++){let re=d?L(v[Q],ae[Q],le):v[Q];y?(w.copy(T.normals[se]).multiplyScalar(re.x),S.copy(T.binormals[se]).multiplyScalar(re.y),C.copy(b[se]).add(w).add(S),Ae(C.x,C.y,C.z)):Ae(re.x,re.y,f/u*se)}for(let se=m-1;se>=0;se--){let Q=se/m,re=p*Math.cos(Q*Math.PI/2),ne=g*Math.sin(Q*Math.PI/2)+x;for(let ve=0,he=F.length;ve<he;ve++){let _e=L(F[ve],G[ve],ne);Ae(_e.x,_e.y,f+re)}for(let ve=0,he=A.length;ve<he;ve++){let _e=A[ve];V=H[ve];for(let Ze=0,Ge=_e.length;Ze<Ge;Ze++){let k=L(_e[Ze],V[Ze],ne);y?Ae(k.x,k.y+b[u-1].y,b[u-1].x+re):Ae(k.x,k.y,f+re)}}}Y(),j();function Y(){let se=r.length/3;if(d){let Q=0,re=U*Q;for(let ne=0;ne<fe;ne++){let ve=ce[ne];be(ve[2]+re,ve[1]+re,ve[0]+re)}Q=u+m*2,re=U*Q;for(let ne=0;ne<fe;ne++){let ve=ce[ne];be(ve[0]+re,ve[1]+re,ve[2]+re)}}else{for(let Q=0;Q<fe;Q++){let re=ce[Q];be(re[2],re[1],re[0])}for(let Q=0;Q<fe;Q++){let re=ce[Q];be(re[0]+U*u,re[1]+U*u,re[2]+U*u)}}i.addGroup(se,r.length/3-se,0)}function j(){let se=r.length/3,Q=0;ge(F,Q),Q+=F.length;for(let re=0,ne=A.length;re<ne;re++){let ve=A[re];ge(ve,Q),Q+=ve.length}i.addGroup(se,r.length/3-se,1)}function ge(se,Q){let re=se.length;for(;--re>=0;){let ne=re,ve=re-1;ve<0&&(ve=se.length-1);for(let he=0,_e=u+m*2;he<_e;he++){let Ze=U*he,Ge=U*(he+1),k=Q+ne+Ze,E=Q+ve+Ze,X=Q+ve+Ge,K=Q+ne+Ge;Oe(k,E,X,K)}}}function Ae(se,Q,re){l.push(se),l.push(Q),l.push(re)}function be(se,Q,re){rt(se),rt(Q),rt(re);let ne=r.length/3,ve=M.generateTopUV(i,r,ne-3,ne-2,ne-1);B(ve[0]),B(ve[1]),B(ve[2])}function Oe(se,Q,re,ne){rt(se),rt(Q),rt(ne),rt(Q),rt(re),rt(ne);let ve=r.length/3,he=M.generateSideWallUV(i,r,ve-6,ve-3,ve-2,ve-1);B(he[0]),B(he[1]),B(he[3]),B(he[1]),B(he[2]),B(he[3])}function rt(se){r.push(l[se*3+0]),r.push(l[se*3+1]),r.push(l[se*3+2])}function B(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $1(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vu[r.type]().fromJSON(r)),new n(i,e.options)}},j1={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new Te(s,o),new Te(a,l),new Te(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-f),new Te(d,1-g),new Te(x,1-h)]:[new Te(a,1-l),new Te(u,1-f),new Te(p,1-g),new Te(m,1-h)]}};Zo=class n extends tt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=et(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new O,d=new Te,p=new O,g=new O,x=new O,m=0,h=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,p.x=h*1,p.y=-m,p.z=h*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let M=0;M<=t;M++){let b=i+M*u*r,y=Math.sin(b),T=Math.cos(b);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*y,f.y=e[S].y,f.z=e[S].x*T,o.push(f.x,f.y,f.z),d.x=M/t,d.y=S/(e.length-1),a.push(d.x,d.y);let w=l[3*S+0]*y,C=l[3*S+1],_=l[3*S+0]*T;c.push(w,C,_)}}for(let M=0;M<t;M++)for(let b=0;b<e.length-1;b++){let y=b+M*e.length,T=y,S=y+e.length,w=y+e.length+1,C=y+1;s.push(T,S,C),s.push(w,C,S)}this.setIndex(s),this.setAttribute("position",new Ue(o,3)),this.setAttribute("uv",new Ue(a,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Jo=class n extends tt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let h=0;h<u;h++){let M=h*d-o;for(let b=0;b<c;b++){let y=b*f-s;g.push(y,-M,0),x.push(0,0,1),m.push(b/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<a;M++){let b=M+c*h,y=M+c*(h+1),T=M+1+c*(h+1),S=M+1+c*h;p.push(b,y,S),p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},jo=class n extends tt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,d=new O,p=[],g=[],x=[],m=[];for(let h=0;h<=i;h++){let M=[],b=h/i,y=0;h===0&&o===0?y=.5/t:h===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let S=T/t;f.x=-e*Math.cos(r+S*s)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(r+S*s)*Math.sin(o+b*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(S+y,1-b),M.push(c++)}u.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let b=u[h][M+1],y=u[h][M],T=u[h+1][M],S=u[h+1][M+1];(h!==0||o>0)&&p.push(b,y,S),(h!==i-1||l<Math.PI)&&p.push(y,T,S)}this.setIndex(p),this.setAttribute("position",new Ue(g,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},yt=class extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pc=class extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};kr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends kr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uu:s=e,a=2*t-i;break;case Bu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:o=e,l=2*i-t;break;case Bu:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,h=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let T=0;T!==a;++T)s[T]=h*o[u+T]+M*o[c+T]+b*o[l+T]+y*o[f+T];return s}},xc=class extends kr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},yc=class extends kr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case ic:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&K1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ka,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,d=f-i,p=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ic;nr=class extends Sn{constructor(e,t,i){super(e,t,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Ao;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;_c=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};_c.prototype.ValueTypeName="color";bc=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};bc.prototype.ValueTypeName="number";vc=class extends kr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Di.slerpFlat(s,0,o,c-a,o,c,l);return s}},$o=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;ir=class extends Sn{constructor(e,t,i){super(e,t,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=Ao;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;Mc=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Mc.prototype.ValueTypeName="vector";Sc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},jd=new Sc,wc=class{constructor(e){this.manager=e!==void 0?e:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";Nr=class extends ko{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tc=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ph="\\[\\]\\.:\\/",Q1=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",eg="[^"+ph.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",mh),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),sg=new RegExp("^"+tg+ng+ig+rg+"$"),og=["material","materials","bones","map"],Xu=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);og.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Xu;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];uv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function bp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function fg(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}function Yx(n,e,t,i,r,s,o){let a=new ie(0),l=s===!0?0:1,c,u,f=null,d=0,p=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function x(b){let y=!1,T=g(b);T===null?h(a,l):T&&T.isColor&&(h(T,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===Ko)?(u===void 0&&(u=new Je(new Rs(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Or(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),zr.copy(y.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(zr)),u.material.toneMapped=st.getTransfer(T.colorSpace)!==lt,(f!==T||d!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=T,d=T.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Je(new Jo(2,2),new vn({name:"BackgroundMaterial",uniforms:Or(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=st.getTransfer(T.colorSpace)!==lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(gl,fh(n)),i.buffers.color.setClear(gl.r,gl.g,gl.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:x,addToRenderList:m,dispose:M}}function Zx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(v,A,P,R,D){let F=!1,L=f(R,P,A);s!==L&&(s=L,c(s.object)),F=p(v,R,P,D),F&&g(v,R,P,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(v,A,P,R),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function f(v,A,P){let R=P.wireframe===!0,D=i[v.id];D===void 0&&(D={},i[v.id]=D);let F=D[A.id];F===void 0&&(F={},D[A.id]=F);let L=F[R];return L===void 0&&(L=d(l()),F[R]=L),L}function d(v){let A=[],P=[],R=[];for(let D=0;D<t;D++)A[D]=0,P[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:R,object:v,attributes:{},index:null}}function p(v,A,P,R){let D=s.attributes,F=A.attributes,L=0,U=P.getAttributes();for(let N in U)if(U[N].location>=0){let H=D[N],V=F[N];if(V===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(V=v.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;L++}return s.attributesNum!==L||s.index!==R}function g(v,A,P,R){let D={},F=A.attributes,L=0,U=P.getAttributes();for(let N in U)if(U[N].location>=0){let H=F[N];H===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(H=v.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),D[N]=V,L++}s.attributes=D,s.attributesNum=L,s.index=R}function x(){let v=s.newAttributes;for(let A=0,P=v.length;A<P;A++)v[A]=0}function m(v){h(v,0)}function h(v,A){let P=s.newAttributes,R=s.enabledAttributes,D=s.attributeDivisors;P[v]=1,R[v]===0&&(n.enableVertexAttribArray(v),R[v]=1),D[v]!==A&&(n.vertexAttribDivisor(v,A),D[v]=A)}function M(){let v=s.newAttributes,A=s.enabledAttributes;for(let P=0,R=A.length;P<R;P++)A[P]!==v[P]&&(n.disableVertexAttribArray(P),A[P]=0)}function b(v,A,P,R,D,F,L){L===!0?n.vertexAttribIPointer(v,A,P,D,F):n.vertexAttribPointer(v,A,P,R,D,F)}function y(v,A,P,R){x();let D=R.attributes,F=P.getAttributes(),L=A.defaultAttributeValues;for(let U in F){let N=F[U];if(N.location>=0){let G=D[U];if(G===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),G!==void 0){let H=G.normalized,V=G.itemSize,ae=e.get(G);if(ae===void 0)continue;let ce=ae.buffer,fe=ae.type,le=ae.bytesPerElement,Y=fe===n.INT||fe===n.UNSIGNED_INT||G.gpuType===Fc;if(G.isInterleavedBufferAttribute){let j=G.data,ge=j.stride,Ae=G.offset;if(j.isInstancedInterleavedBuffer){for(let be=0;be<N.locationSize;be++)h(N.location+be,j.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let be=0;be<N.locationSize;be++)m(N.location+be);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let be=0;be<N.locationSize;be++)b(N.location+be,V/N.locationSize,fe,H,ge*le,(Ae+V/N.locationSize*be)*le,Y)}else{if(G.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)h(N.location+j,G.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let j=0;j<N.locationSize;j++)m(N.location+j);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let j=0;j<N.locationSize;j++)b(N.location+j,V/N.locationSize,fe,H,V*le,V/N.locationSize*j*le,Y)}}else if(L!==void 0){let H=L[U];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(N.location,H);break;case 3:n.vertexAttrib3fv(N.location,H);break;case 4:n.vertexAttrib4fv(N.location,H);break;default:n.vertexAttrib1fv(N.location,H)}}}}M()}function T(){C();for(let v in i){let A=i[v];for(let P in A){let R=A[P];for(let D in R)u(R[D].object),delete R[D];delete A[P]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;let A=i[v.id];for(let P in A){let R=A[P];for(let D in R)u(R[D].object),delete R[D];delete A[P]}delete i[v.id]}function w(v){for(let A in i){let P=i[A];if(P[v.id]===void 0)continue;let R=P[v.id];for(let D in R)u(R[D].object),delete R[D];delete P[v.id]}}function C(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Jx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,i,1)}function l(c,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function jx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Nn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===Fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==di&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==pi&&!C)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:T,maxSamples:S}}function $x(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ui,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let M=s?0:i,b=M*4,y=h.clippingState||null;l.value=y,y=u(g,d,b,p);for(let T=0;T!==b;++T)y[T]=t[T];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let h=p+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<h)&&(m=new Float32Array(h));for(let b=0,y=p;b!==x;++b,y+=4)o.copy(f[b]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Kx(n){let e=new WeakMap;function t(o,a){return a===Dc?o.mapping=Fr:a===kc&&(o.mapping=Ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dc||a===kc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function ey(n){let e=[],t=[],i=[],r=n,s=n-zs+1+$d.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-zs?l=$d[o-n+zs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,x=3,m=2,h=1,M=new Float32Array(x*g*p),b=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,C=S>2?0:-1,_=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(_,x*g*S),b.set(d,m*g*S);let v=[S,S,S,S,S,S];y.set(v,h*g*S)}let T=new tt;T.setAttribute("position",new _n(M,x)),T.setAttribute("uv",new _n(b,m)),T.setAttribute("faceIndex",new _n(y,h)),e.push(T),r>zs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ep(n,e,t){let i=new hi(n,e,t);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xl(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ty(n,e,t){let i=new Float32Array(Gr),r=new O(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function tp(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function np(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function ny(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Dc||l===kc,u=l===Fr||l===Ur;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _l(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new _l(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function iy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&As("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ry(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let b=0,y=M.length;b<y;b+=3){let T=M[b+0],S=M[b+1],w=M[b+2];d.push(T,S,S,w,w,T)}}else if(g!==void 0){let M=g.array;x=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let T=b+0,S=b+1,w=b+2;d.push(T,S,S,w,w,T)}}else return;let m=new(hh(d)?Do:Lo)(d,1);m.version=x;let h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function sy(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,i,1)}function f(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,x,0,g);let h=0;for(let M=0;M<g;M++)h+=p[M]*x[M];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function oy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function ay(n,e,t){let i=new WeakMap,r=new Tt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let _=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=a.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*f),w=new Po(S,y,T,f);w.type=pi,w.needsUpdate=!0;let C=b*4;for(let v=0;v<f;v++){let A=m[v],P=h[v],R=M[v],D=y*T*4*v;for(let F=0;F<A.count;F++){let L=F*C;p===!0&&(r.fromBufferAttribute(A,F),S[D+L+0]=r.x,S[D+L+1]=r.y,S[D+L+2]=r.z,S[D+L+3]=0),g===!0&&(r.fromBufferAttribute(P,F),S[D+L+4]=r.x,S[D+L+5]=r.y,S[D+L+6]=r.z,S[D+L+7]=0),x===!0&&(r.fromBufferAttribute(R,F),S[D+L+8]=r.x,S[D+L+9]=r.y,S[D+L+10]=r.z,S[D+L+11]=R.itemSize===4?r.w:1)}}d={count:f,texture:w,size:new Te(y,T)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function cy(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}function Hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=rp[r];if(s===void 0&&(s=new Float32Array(r),rp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bl(n,e){let t=sp[e];t===void 0&&(t=new Int32Array(e),sp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;cp.set(i),n.uniformMatrix2fv(this.addr,!1,cp),Lt(t,i)}}function py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;ap.set(i),n.uniformMatrix3fv(this.addr,!1,ap),Lt(t,i)}}function my(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(It(t,i))return;op.set(i),n.uniformMatrix4fv(this.addr,!1,op),Lt(t,i)}}function gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function _y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function by(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Sy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function wy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ip.compareFunction=ch,s=ip):s=vp,t.setTexture2D(e||s,r)}function Ty(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Sp,r)}function Ay(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||wp,r)}function Ey(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Mp,r)}function Cy(n){switch(n){case 5126:return ly;case 35664:return uy;case 35665:return hy;case 35666:return fy;case 35674:return dy;case 35675:return py;case 35676:return my;case 5124:case 35670:return gy;case 35667:case 35671:return xy;case 35668:case 35672:return yy;case 35669:case 35673:return _y;case 5125:return by;case 36294:return vy;case 36295:return My;case 36296:return Sy;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ey}}function Ry(n,e){n.uniform1fv(this.addr,e)}function Py(n,e){let t=Hs(e,this.size,2);n.uniform2fv(this.addr,t)}function Iy(n,e){let t=Hs(e,this.size,3);n.uniform3fv(this.addr,t)}function Ly(n,e){let t=Hs(e,this.size,4);n.uniform4fv(this.addr,t)}function Dy(n,e){let t=Hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ky(n,e){let t=Hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ny(n,e){let t=Hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fy(n,e){n.uniform1iv(this.addr,e)}function Uy(n,e){n.uniform2iv(this.addr,e)}function By(n,e){n.uniform3iv(this.addr,e)}function Oy(n,e){n.uniform4iv(this.addr,e)}function zy(n,e){n.uniform1uiv(this.addr,e)}function Vy(n,e){n.uniform2uiv(this.addr,e)}function Hy(n,e){n.uniform3uiv(this.addr,e)}function Gy(n,e){n.uniform4uiv(this.addr,e)}function Wy(n,e,t){let i=this.cache,r=e.length,s=bl(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||vp,s[o])}function Xy(n,e,t){let i=this.cache,r=e.length,s=bl(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Sp,s[o])}function qy(n,e,t){let i=this.cache,r=e.length,s=bl(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||wp,s[o])}function Yy(n,e,t){let i=this.cache,r=e.length,s=bl(t,r);It(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Mp,s[o])}function Zy(n){switch(n){case 5126:return Ry;case 35664:return Py;case 35665:return Iy;case 35666:return Ly;case 35674:return Dy;case 35675:return ky;case 35676:return Ny;case 5124:case 35670:return Fy;case 35667:case 35671:return Uy;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return Vy;case 36295:return Hy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Wy;case 35679:case 36299:case 36307:return Xy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Yy}}function lp(n,e){n.seq.push(e),n.map[e.id]=e}function Jy(n,e,t){let i=n.name,r=i.length;for(Sh.lastIndex=0;;){let s=Sh.exec(i),o=Sh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){lp(t,c===void 0?new wh(a,n,e):new Th(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Ah(a),lp(t,f)),t=f}}}function up(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Ky(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Qy(n){st._getMatrix(hp,st.workingColorSpace,n);let e=`mat3( ${hp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Eo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Ky(n.getShaderSource(e),a)}else return s}function e_(n,e){let t=Qy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t_(n,e){let t;switch(e){case wd:t="Linear";break;case Td:t="Reinhard";break;case Ad:t="Cineon";break;case Ed:t="ACESFilmic";break;case Rd:t="AgX";break;case Pd:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function n_(){st.getLuminanceCoefficients(yl);let n=yl.x.toFixed(4),e=yl.y.toFixed(4),t=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function r_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function s_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ra(n){return n!==""}function dp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Eh(n){return n.replace(o_,c_)}function c_(n,e){let t=Qe[e];if(t===void 0){let i=a_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}function mp(n){return n.replace(l_,u_)}function u_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function h_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===id?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function f_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fr:case Ur:e="ENVMAP_TYPE_CUBE";break;case Ko:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ur&&(e="ENVMAP_MODE_REFRACTION"),e}function p_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $u:e="ENVMAP_BLENDING_MULTIPLY";break;case Md:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function m_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function g_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=h_(t),c=f_(t),u=d_(t),f=p_(t),d=m_(t),p=i_(t),g=r_(s),x=r.createProgram(),m,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ra).join(`
`),h.length>0&&(h+=`
`)):(m=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),h=[gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ni?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,e_("linearToOutputTexel",t.outputColorSpace),n_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=Eh(o),o=dp(o,t),o=pp(o,t),a=Eh(a),a=dp(a,t),a=pp(a,t),o=mp(o),a=mp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let b=M+m+o,y=M+h+a,T=up(r,r.VERTEX_SHADER,b),S=up(r,r.FRAGMENT_SHADER,y);r.attachShader(x,T),r.attachShader(x,S),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(A){if(n.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(T)||"",D=r.getShaderInfoLog(S)||"",F=P.trim(),L=R.trim(),U=D.trim(),N=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,S);else{let H=fp(r,T,"vertex"),V=fp(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+H+`
`+V)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(L===""||U==="")&&(G=!1);G&&(A.diagnostics={runnable:N,programLog:F,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:h}})}r.deleteShader(T),r.deleteShader(S),C=new Vs(r,x),_=s_(r,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,jy)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$y++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}function y_(n,e,t,i,r,s,o){let a=new Io,l=new Ch,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,v,A,P,R){let D=P.fog,F=R.geometry,L=_.isMeshStandardMaterial?P.environment:null,U=(_.isMeshStandardMaterial?t:e).get(_.envMap||L),N=U&&U.mapping===Ko?U.image.height:null,G=g[_.type];_.precision!==null&&(p=r.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=H!==void 0?H.length:0,ae=0;F.morphAttributes.position!==void 0&&(ae=1),F.morphAttributes.normal!==void 0&&(ae=2),F.morphAttributes.color!==void 0&&(ae=3);let ce,fe,le,Y;if(G){let je=mi[G];ce=je.vertexShader,fe=je.fragmentShader}else ce=_.vertexShader,fe=_.fragmentShader,l.update(_),le=l.getVertexShaderID(_),Y=l.getFragmentShaderID(_);let j=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Ae=R.isInstancedMesh===!0,be=R.isBatchedMesh===!0,Oe=!!_.map,rt=!!_.matcap,B=!!U,se=!!_.aoMap,Q=!!_.lightMap,re=!!_.bumpMap,ne=!!_.normalMap,ve=!!_.displacementMap,he=!!_.emissiveMap,_e=!!_.metalnessMap,Ze=!!_.roughnessMap,Ge=_.anisotropy>0,k=_.clearcoat>0,E=_.dispersion>0,X=_.iridescence>0,K=_.sheen>0,ue=_.transmission>0,ee=Ge&&!!_.anisotropyMap,Re=k&&!!_.clearcoatMap,xe=k&&!!_.clearcoatNormalMap,De=k&&!!_.clearcoatRoughnessMap,ke=X&&!!_.iridescenceMap,de=X&&!!_.iridescenceThicknessMap,ye=K&&!!_.sheenColorMap,ze=K&&!!_.sheenRoughnessMap,Fe=!!_.specularMap,we=!!_.specularColorMap,Xe=!!_.specularIntensityMap,z=ue&&!!_.transmissionMap,pe=ue&&!!_.thicknessMap,Me=!!_.gradientMap,oe=!!_.alphaMap,te=_.alphaTest>0,$=!!_.alphaHash,Se=!!_.extensions,Be=Ni;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Be=n.toneMapping);let Ke={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:ce,fragmentShader:fe,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:be,batchingColor:be&&R._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&R.instanceColor!==null,instancingMorph:Ae&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ir,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:rt,envMap:B,envMapMode:B&&U.mapping,envMapCubeUVHeight:N,aoMap:se,lightMap:Q,bumpMap:re,normalMap:ne,displacementMap:d&&ve,emissiveMap:he,normalMapObjectSpace:ne&&_.normalMapType===kd,normalMapTangentSpace:ne&&_.normalMapType===ah,metalnessMap:_e,roughnessMap:Ze,anisotropy:Ge,anisotropyMap:ee,clearcoat:k,clearcoatMap:Re,clearcoatNormalMap:xe,clearcoatRoughnessMap:De,dispersion:E,iridescence:X,iridescenceMap:ke,iridescenceThicknessMap:de,sheen:K,sheenColorMap:ye,sheenRoughnessMap:ze,specularMap:Fe,specularColorMap:we,specularIntensityMap:Xe,transmission:ue,transmissionMap:z,thicknessMap:pe,gradientMap:Me,opaque:_.transparent===!1&&_.blending===Rr&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:te,alphaHash:$,combine:_.combine,mapUv:Oe&&x(_.map.channel),aoMapUv:se&&x(_.aoMap.channel),lightMapUv:Q&&x(_.lightMap.channel),bumpMapUv:re&&x(_.bumpMap.channel),normalMapUv:ne&&x(_.normalMap.channel),displacementMapUv:ve&&x(_.displacementMap.channel),emissiveMapUv:he&&x(_.emissiveMap.channel),metalnessMapUv:_e&&x(_.metalnessMap.channel),roughnessMapUv:Ze&&x(_.roughnessMap.channel),anisotropyMapUv:ee&&x(_.anisotropyMap.channel),clearcoatMapUv:Re&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(_.sheenRoughnessMap.channel),specularMapUv:Fe&&x(_.specularMap.channel),specularColorMapUv:we&&x(_.specularColorMap.channel),specularIntensityMapUv:Xe&&x(_.specularIntensityMap.channel),transmissionMapUv:z&&x(_.transmissionMap.channel),thicknessMapUv:pe&&x(_.thicknessMap.channel),alphaMapUv:oe&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ne||Ge),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(Oe||oe),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:R.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Be,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===lt,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===lt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===it,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Se&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&_.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function h(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)v.push(A),v.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(M(v,_),b(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function M(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function b(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let v=g[_.type],A;if(v){let P=mi[v];A=Xd.clone(P.uniforms)}else A=_.uniforms;return A}function T(_,v){let A;for(let P=0,R=u.length;P<R;P++){let D=u[P];if(D.cacheKey===v){A=D,++A.usedTimes;break}}return A===void 0&&(A=new g_(n,v,_,s),u.push(A)),A}function S(_){if(--_.usedTimes===0){let v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function w(_){l.remove(_)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:u,dispose:C}}function __(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function b_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,p,g,x,m){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=x,h.group=m),e++,h}function a(f,d,p,g,x,m){let h=o(f,d,p,g,x,m);p.transmission>0?i.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,g,x,m){let h=o(f,d,p,g,x,m);p.transmission>0?i.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||b_),i.length>1&&i.sort(d||xp),r.length>1&&r.sort(d||xp)}function u(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function v_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new yp,n.set(i,[o])):r>=s.length?(o=new yp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function M_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ie};break;case"SpotLight":t={position:new O,direction:new O,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":t={color:new ie,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function S_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function T_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function A_(n){let e=new M_,t=S_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new Rt,o=new Rt;function a(c){let u=0,f=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,g=0,x=0,m=0,h=0,M=0,b=0,y=0,T=0,S=0,w=0;c.sort(T_);for(let _=0,v=c.length;_<v;_++){let A=c[_],P=A.color,R=A.intensity,D=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=P.r*R,f+=P.g*R,d+=P.b*R;else if(A.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(A.sh.coefficients[L],R);w++}else if(A.isDirectionalLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,N=t.get(A);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=A.shadow.matrix,M++}i.directional[p]=L,p++}else if(A.isSpotLight){let L=e.get(A);L.position.setFromMatrixPosition(A.matrixWorld),L.color.copy(P).multiplyScalar(R),L.distance=D,L.coneCos=Math.cos(A.angle),L.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),L.decay=A.decay,i.spot[x]=L;let U=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,U.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=U.matrix,A.castShadow){let N=t.get(A);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=F,y++}x++}else if(A.isRectAreaLight){let L=e.get(A);L.color.copy(P).multiplyScalar(R),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=L,m++}else if(A.isPointLight){let L=e.get(A);if(L.color.copy(A.color).multiplyScalar(A.intensity),L.distance=A.distance,L.decay=A.decay,A.castShadow){let U=A.shadow,N=t.get(A);N.shadowIntensity=U.intensity,N.shadowBias=U.bias,N.shadowNormalBias=U.normalBias,N.shadowRadius=U.radius,N.shadowMapSize=U.mapSize,N.shadowCameraNear=U.camera.near,N.shadowCameraFar=U.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=A.shadow.matrix,b++}i.point[g]=L,g++}else if(A.isHemisphereLight){let L=e.get(A);L.skyColor.copy(A.color).multiplyScalar(R),L.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[h]=L,h++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==h||C.numDirectionalShadows!==M||C.numPointShadows!==b||C.numSpotShadows!==y||C.numSpotMaps!==T||C.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=h,C.numDirectionalShadows=M,C.numPointShadows=b,C.numSpotShadows=y,C.numSpotMaps=T,C.numLightProbes=w,i.version=w_++)}function l(c,u){let f=0,d=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){let b=c[h];if(b.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(b.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function _p(n){let e=new A_(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function E_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new _p(n),e.set(r,[a])):s>=o.length?(a=new _p(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function P_(n,e,t){let i=new Fo,r=new Te,s=new Te,o=new Tt,a=new pc({depthPacking:Dd}),l=new mc,c={},u=t.maxTextureSize,f={[Ii]:jt,[jt]:Ii,[it]:it},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:C_,fragmentShader:R_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let h=this.type;this.render=function(S,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=n.getRenderTarget(),v=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ki),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let R=h!==fi&&this.type===fi,D=h===fi&&this.type!==fi;for(let F=0,L=S.length;F<L;F++){let U=S[F],N=U.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let G=N.getFrameExtents();if(r.multiply(G),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,N.mapSize.y=s.y)),N.map===null||R===!0||D===!0){let V=this.type!==fi?{minFilter:kn,magFilter:kn}:{};N.map!==null&&N.map.dispose(),N.map=new hi(r.x,r.y,V),N.map.texture.name=U.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let H=N.getViewportCount();for(let V=0;V<H;V++){let ae=N.getViewport(V);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),P.viewport(o),N.updateMatrices(U,V),i=N.getFrustum(),y(w,C,N.camera,U,this.type)}N.isPointLightShadow!==!0&&this.type===fi&&M(N,C),N.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(_,v,A)};function M(S,w){let C=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hi(r.x,r.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,C,d,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,C,p,x,null)}function b(S,w,C,_){let v=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)v=A;else if(v=C.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=v.uuid,R=w.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let F=D[R];F===void 0&&(F=v.clone(),D[R]=F,w.addEventListener("dispose",T)),v=F}if(v.visible=w.visible,v.wireframe=w.wireframe,_===fi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:f[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=n.properties.get(v);P.light=C}return v}function y(S,w,C,_,v){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===fi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let R=e.update(S),D=S.material;if(Array.isArray(D)){let F=R.groups;for(let L=0,U=F.length;L<U;L++){let N=F[L],G=D[N.materialIndex];if(G&&G.visible){let H=b(S,G,_,v);S.onBeforeShadow(n,S,w,C,R,H,N),n.renderBufferDirect(C,null,R,H,S,N),S.onAfterShadow(n,S,w,C,R,H,N)}}}else if(D.visible){let F=b(S,D,_,v);S.onBeforeShadow(n,S,w,C,R,F,null),n.renderBufferDirect(C,null,R,F,S,null),S.onAfterShadow(n,S,w,C,R,F,null)}}let P=S.children;for(let R=0,D=P.length;R<D;R++)y(P[R],w,C,_,v)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let _=c[C],v=S.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}function L_(n,e){function t(){let z=!1,pe=new Tt,Me=null,oe=new Tt(0,0,0,0);return{setMask:function(te){Me!==te&&!z&&(n.colorMask(te,te,te,te),Me=te)},setLocked:function(te){z=te},setClear:function(te,$,Se,Be,Ke){Ke===!0&&(te*=Be,$*=Be,Se*=Be),pe.set(te,$,Se,Be),oe.equals(pe)===!1&&(n.clearColor(te,$,Se,Be),oe.copy(pe))},reset:function(){z=!1,Me=null,oe.set(-1,0,0,0)}}}function i(){let z=!1,pe=!1,Me=null,oe=null,te=null;return{setReversed:function($){if(pe!==$){let Se=e.get("EXT_clip_control");$?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),pe=$;let Be=te;te=null,this.setClear(Be)}},getReversed:function(){return pe},setTest:function($){$?j(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function($){Me!==$&&!z&&(n.depthMask($),Me=$)},setFunc:function($){if(pe&&($=I_[$]),oe!==$){switch($){case Ac:n.depthFunc(n.NEVER);break;case Ec:n.depthFunc(n.ALWAYS);break;case Cc:n.depthFunc(n.LESS);break;case Pr:n.depthFunc(n.LEQUAL);break;case Rc:n.depthFunc(n.EQUAL);break;case Pc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}oe=$}},setLocked:function($){z=$},setClear:function($){te!==$&&(pe&&($=1-$),n.clearDepth($),te=$)},reset:function(){z=!1,Me=null,oe=null,te=null,pe=!1}}}function r(){let z=!1,pe=null,Me=null,oe=null,te=null,$=null,Se=null,Be=null,Ke=null;return{setTest:function(je){z||(je?j(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(je){pe!==je&&!z&&(n.stencilMask(je),pe=je)},setFunc:function(je,qn,Vt){(Me!==je||oe!==qn||te!==Vt)&&(n.stencilFunc(je,qn,Vt),Me=je,oe=qn,te=Vt)},setOp:function(je,qn,Vt){($!==je||Se!==qn||Be!==Vt)&&(n.stencilOp(je,qn,Vt),$=je,Se=qn,Be=Vt)},setLocked:function(je){z=je},setClear:function(je){Ke!==je&&(n.clearStencil(je),Ke=je)},reset:function(){z=!1,pe=null,Me=null,oe=null,te=null,$=null,Se=null,Be=null,Ke=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,h=null,M=null,b=null,y=null,T=null,S=null,w=new ie(0,0,0),C=0,_=!1,v=null,A=null,P=null,R=null,D=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(N)[1]),L=U>=1):N.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),L=U>=2);let G=null,H={},V=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),ce=new Tt().fromArray(V),fe=new Tt().fromArray(ae);function le(z,pe,Me,oe){let te=new Uint8Array(4),$=n.createTexture();n.bindTexture(z,$),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<Me;Se++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,oe,0,n.RGBA,n.UNSIGNED_BYTE,te):n.texImage2D(pe+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,te);return $}let Y={};Y[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(Pr),re(!1),ne(qu),j(n.CULL_FACE),se(ki);function j(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function ge(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function Ae(z,pe){return f[z]!==pe?(n.bindFramebuffer(z,pe),f[z]=pe,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pe),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function be(z,pe){let Me=p,oe=!1;if(z){Me=d.get(pe),Me===void 0&&(Me=[],d.set(pe,Me));let te=z.textures;if(Me.length!==te.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Se=te.length;$<Se;$++)Me[$]=n.COLOR_ATTACHMENT0+$;Me.length=te.length,oe=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,oe=!0);oe&&n.drawBuffers(Me)}function Oe(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let rt={[Qi]:n.FUNC_ADD,[sd]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};rt[ad]=n.MIN,rt[cd]=n.MAX;let B={[ld]:n.ZERO,[ud]:n.ONE,[hd]:n.SRC_COLOR,[Qa]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[dd]:n.DST_ALPHA,[fd]:n.ONE_MINUS_SRC_COLOR,[ec]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[_d]:n.ONE_MINUS_CONSTANT_COLOR,[bd]:n.CONSTANT_ALPHA,[vd]:n.ONE_MINUS_CONSTANT_ALPHA};function se(z,pe,Me,oe,te,$,Se,Be,Ke,je){if(z===ki){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),z!==rd){if(z!==m||je!==_){if((h!==Qi||y!==Qi)&&(n.blendEquation(n.FUNC_ADD),h=Qi,y=Qi),je)switch(z){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFunc(n.ONE,n.ONE);break;case Ju:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ju:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ju:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,b=null,T=null,S=null,w.set(0,0,0),C=0,m=z,_=je}return}te=te||pe,$=$||Me,Se=Se||oe,(pe!==h||te!==y)&&(n.blendEquationSeparate(rt[pe],rt[te]),h=pe,y=te),(Me!==M||oe!==b||$!==T||Se!==S)&&(n.blendFuncSeparate(B[Me],B[oe],B[$],B[Se]),M=Me,b=oe,T=$,S=Se),(Be.equals(w)===!1||Ke!==C)&&(n.blendColor(Be.r,Be.g,Be.b,Ke),w.copy(Be),C=Ke),m=z,_=!1}function Q(z,pe){z.side===it?ge(n.CULL_FACE):j(n.CULL_FACE);let Me=z.side===jt;pe&&(Me=!Me),re(Me),z.blending===Rr&&z.transparent===!1?se(ki):se(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let oe=z.stencilWrite;a.setTest(oe),oe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),he(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function re(z){v!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),v=z)}function ne(z){z!==td?(j(n.CULL_FACE),z!==A&&(z===qu?n.cullFace(n.BACK):z===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),A=z}function ve(z){z!==P&&(L&&n.lineWidth(z),P=z)}function he(z,pe,Me){z?(j(n.POLYGON_OFFSET_FILL),(R!==pe||D!==Me)&&(n.polygonOffset(pe,Me),R=pe,D=Me)):ge(n.POLYGON_OFFSET_FILL)}function _e(z){z?j(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function Ze(z){z===void 0&&(z=n.TEXTURE0+F-1),G!==z&&(n.activeTexture(z),G=z)}function Ge(z,pe,Me){Me===void 0&&(G===null?Me=n.TEXTURE0+F-1:Me=G);let oe=H[Me];oe===void 0&&(oe={type:void 0,texture:void 0},H[Me]=oe),(oe.type!==z||oe.texture!==pe)&&(G!==Me&&(n.activeTexture(Me),G=Me),n.bindTexture(z,pe||Y[z]),oe.type=z,oe.texture=pe)}function k(){let z=H[G];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xe(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(z){ce.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ce.copy(z))}function ze(z){fe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function Fe(z,pe){let Me=c.get(pe);Me===void 0&&(Me=new WeakMap,c.set(pe,Me));let oe=Me.get(z);oe===void 0&&(oe=n.getUniformBlockIndex(pe,z.name),Me.set(z,oe))}function we(z,pe){let oe=c.get(pe).get(z);l.get(pe)!==oe&&(n.uniformBlockBinding(pe,oe,z.__bindingPointIndex),l.set(pe,oe))}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,H={},f={},d=new WeakMap,p=[],g=null,x=!1,m=null,h=null,M=null,b=null,y=null,T=null,S=null,w=new ie(0,0,0),C=0,_=!1,v=null,A=null,P=null,R=null,D=null,ce.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:ge,bindFramebuffer:Ae,drawBuffers:be,useProgram:Oe,setBlending:se,setMaterial:Q,setFlipSided:re,setCullFace:ne,setLineWidth:ve,setPolygonOffset:he,setScissorTest:_e,activeTexture:Ze,bindTexture:Ge,unbindTexture:k,compressedTexImage2D:E,compressedTexImage3D:X,texImage2D:ke,texImage3D:de,updateUBOMapping:Fe,uniformBlockBinding:we,texStorage2D:xe,texStorage3D:De,texSubImage2D:K,texSubImage3D:ue,compressedTexSubImage2D:ee,compressedTexSubImage3D:Re,scissor:ye,viewport:ze,reset:Xe}}function D_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,E){return p?new OffscreenCanvas(k,E):Ro("canvas")}function x(k,E,X){let K=1,ue=Ge(k);if((ue.width>X||ue.height>X)&&(K=X/Math.max(ue.width,ue.height)),K<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let ee=Math.floor(K*ue.width),Re=Math.floor(K*ue.height);f===void 0&&(f=g(ee,Re));let xe=E?g(ee,Re):f;return xe.width=ee,xe.height=Re,xe.getContext("2d").drawImage(k,0,0,ee,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ee+"x"+Re+")."),xe}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),k;return k}function m(k){return k.generateMipmaps}function h(k){n.generateMipmap(k)}function M(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(k,E,X,K,ue=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ee=E;if(E===n.RED&&(X===n.FLOAT&&(ee=n.R32F),X===n.HALF_FLOAT&&(ee=n.R16F),X===n.UNSIGNED_BYTE&&(ee=n.R8)),E===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.R8UI),X===n.UNSIGNED_SHORT&&(ee=n.R16UI),X===n.UNSIGNED_INT&&(ee=n.R32UI),X===n.BYTE&&(ee=n.R8I),X===n.SHORT&&(ee=n.R16I),X===n.INT&&(ee=n.R32I)),E===n.RG&&(X===n.FLOAT&&(ee=n.RG32F),X===n.HALF_FLOAT&&(ee=n.RG16F),X===n.UNSIGNED_BYTE&&(ee=n.RG8)),E===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RG8UI),X===n.UNSIGNED_SHORT&&(ee=n.RG16UI),X===n.UNSIGNED_INT&&(ee=n.RG32UI),X===n.BYTE&&(ee=n.RG8I),X===n.SHORT&&(ee=n.RG16I),X===n.INT&&(ee=n.RG32I)),E===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),X===n.UNSIGNED_INT&&(ee=n.RGB32UI),X===n.BYTE&&(ee=n.RGB8I),X===n.SHORT&&(ee=n.RGB16I),X===n.INT&&(ee=n.RGB32I)),E===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),X===n.UNSIGNED_INT&&(ee=n.RGBA32UI),X===n.BYTE&&(ee=n.RGBA8I),X===n.SHORT&&(ee=n.RGBA16I),X===n.INT&&(ee=n.RGBA32I)),E===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),E===n.RGBA){let Re=ue?Eo:st.getTransfer(K);X===n.FLOAT&&(ee=n.RGBA32F),X===n.HALF_FLOAT&&(ee=n.RGBA16F),X===n.UNSIGNED_BYTE&&(ee=Re===lt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(k,E){let X;return k?E===null||E===sr||E===Us?X=n.DEPTH24_STENCIL8:E===pi?X=n.DEPTH32F_STENCIL8:E===Ns&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===sr||E===Us?X=n.DEPTH_COMPONENT24:E===pi?X=n.DEPTH_COMPONENT32F:E===Ns&&(X=n.DEPTH_COMPONENT16),X}function T(k,E){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==kn&&k.minFilter!==$n?Math.log2(Math.max(E.width,E.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?E.mipmaps.length:1}function S(k){let E=k.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&u.delete(E)}function w(k){let E=k.target;E.removeEventListener("dispose",w),v(E)}function C(k){let E=i.get(k);if(E.__webglInit===void 0)return;let X=k.source,K=d.get(X);if(K){let ue=K[E.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&_(k),Object.keys(K).length===0&&d.delete(X)}i.remove(k)}function _(k){let E=i.get(k);n.deleteTexture(E.__webglTexture);let X=k.source,K=d.get(X);delete K[E.__cacheKey],o.memory.textures--}function v(k){let E=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let ue=0;ue<E.__webglFramebuffer[K].length;ue++)n.deleteFramebuffer(E.__webglFramebuffer[K][ue]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=k.textures;for(let K=0,ue=X.length;K<ue;K++){let ee=i.get(X[K]);ee.__webglTexture&&(n.deleteTexture(ee.__webglTexture),o.memory.textures--),i.remove(X[K])}i.remove(k)}let A=0;function P(){A=0}function R(){let k=A;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),A+=1,k}function D(k){let E=[];return E.push(k.wrapS),E.push(k.wrapT),E.push(k.wrapR||0),E.push(k.magFilter),E.push(k.minFilter),E.push(k.anisotropy),E.push(k.internalFormat),E.push(k.format),E.push(k.type),E.push(k.generateMipmaps),E.push(k.premultiplyAlpha),E.push(k.flipY),E.push(k.unpackAlignment),E.push(k.colorSpace),E.join()}function F(k,E){let X=i.get(k);if(k.isVideoTexture&&_e(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&X.__version!==k.version){let K=k.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,k,E);return}}else k.isExternalTexture&&(X.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+E)}function L(k,E){let X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){Y(X,k,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+E)}function U(k,E){let X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){Y(X,k,E);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+E)}function N(k,E){let X=i.get(k);if(k.version>0&&X.__version!==k.version){j(X,k,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+E)}let G={[tc]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[nc]:n.MIRRORED_REPEAT},H={[kn]:n.NEAREST,[Id]:n.NEAREST_MIPMAP_NEAREST,[Qo]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[Nc]:n.LINEAR_MIPMAP_NEAREST,[rr]:n.LINEAR_MIPMAP_LINEAR},V={[Nd]:n.NEVER,[Vd]:n.ALWAYS,[Fd]:n.LESS,[ch]:n.LEQUAL,[Ud]:n.EQUAL,[zd]:n.GEQUAL,[Bd]:n.GREATER,[Od]:n.NOTEQUAL};function ae(k,E){if(E.type===pi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===$n||E.magFilter===Nc||E.magFilter===Qo||E.magFilter===rr||E.minFilter===$n||E.minFilter===Nc||E.minFilter===Qo||E.minFilter===rr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,G[E.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,G[E.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,G[E.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,H[E.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,H[E.minFilter]),E.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,V[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===kn||E.minFilter!==Qo&&E.minFilter!==rr||E.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ce(k,E){let X=!1;k.__webglInit===void 0&&(k.__webglInit=!0,E.addEventListener("dispose",S));let K=E.source,ue=d.get(K);ue===void 0&&(ue={},d.set(K,ue));let ee=D(E);if(ee!==k.__cacheKey){ue[ee]===void 0&&(ue[ee]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ue[ee].usedTimes++;let Re=ue[k.__cacheKey];Re!==void 0&&(ue[k.__cacheKey].usedTimes--,Re.usedTimes===0&&_(E)),k.__cacheKey=ee,k.__webglTexture=ue[ee].texture}return X}function fe(k,E,X){return Math.floor(Math.floor(k/X)/E)}function le(k,E,X,K){let ee=k.updateRanges;if(ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,X,K,E.data);else{ee.sort((de,ye)=>de.start-ye.start);let Re=0;for(let de=1;de<ee.length;de++){let ye=ee[Re],ze=ee[de],Fe=ye.start+ye.count,we=fe(ze.start,E.width,4),Xe=fe(ye.start,E.width,4);ze.start<=Fe+1&&we===Xe&&fe(ze.start+ze.count-1,E.width,4)===we?ye.count=Math.max(ye.count,ze.start+ze.count-ye.start):(++Re,ee[Re]=ze)}ee.length=Re+1;let xe=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),ke=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let de=0,ye=ee.length;de<ye;de++){let ze=ee[de],Fe=Math.floor(ze.start/4),we=Math.ceil(ze.count/4),Xe=Fe%E.width,z=Math.floor(Fe/E.width),pe=we,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,Xe,z,pe,Me,X,K,E.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,xe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function Y(k,E,X){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);let ue=ce(k,E),ee=E.source;t.bindTexture(K,k.__webglTexture,n.TEXTURE0+X);let Re=i.get(ee);if(ee.version!==Re.__version||ue===!0){t.activeTexture(n.TEXTURE0+X);let xe=st.getPrimaries(st.workingColorSpace),De=E.colorSpace===Fi?null:st.getPrimaries(E.colorSpace),ke=E.colorSpace===Fi||xe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let de=x(E.image,!1,r.maxTextureSize);de=Ze(E,de);let ye=s.convert(E.format,E.colorSpace),ze=s.convert(E.type),Fe=b(E.internalFormat,ye,ze,E.colorSpace,E.isVideoTexture);ae(K,E);let we,Xe=E.mipmaps,z=E.isVideoTexture!==!0,pe=Re.__version===void 0||ue===!0,Me=ee.dataReady,oe=T(E,de);if(E.isDepthTexture)Fe=y(E.format===Bs,E.type),pe&&(z?t.texStorage2D(n.TEXTURE_2D,1,Fe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,ye,ze,null));else if(E.isDataTexture)if(Xe.length>0){z&&pe&&t.texStorage2D(n.TEXTURE_2D,oe,Fe,Xe[0].width,Xe[0].height);for(let te=0,$=Xe.length;te<$;te++)we=Xe[te],z?Me&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,we.width,we.height,ye,ze,we.data):t.texImage2D(n.TEXTURE_2D,te,Fe,we.width,we.height,0,ye,ze,we.data);E.generateMipmaps=!1}else z?(pe&&t.texStorage2D(n.TEXTURE_2D,oe,Fe,de.width,de.height),Me&&le(E,de,ye,ze)):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,ye,ze,de.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){z&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Fe,Xe[0].width,Xe[0].height,de.depth);for(let te=0,$=Xe.length;te<$;te++)if(we=Xe[te],E.format!==Nn)if(ye!==null)if(z){if(Me)if(E.layerUpdates.size>0){let Se=gh(we.width,we.height,E.format,E.type);for(let Be of E.layerUpdates){let Ke=we.data.subarray(Be*Se/we.data.BYTES_PER_ELEMENT,(Be+1)*Se/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,Be,we.width,we.height,1,ye,Ke)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,we.width,we.height,de.depth,ye,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,te,Fe,we.width,we.height,de.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,te,0,0,0,we.width,we.height,de.depth,ye,ze,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,te,Fe,we.width,we.height,de.depth,0,ye,ze,we.data)}else{z&&pe&&t.texStorage2D(n.TEXTURE_2D,oe,Fe,Xe[0].width,Xe[0].height);for(let te=0,$=Xe.length;te<$;te++)we=Xe[te],E.format!==Nn?ye!==null?z?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,te,0,0,we.width,we.height,ye,we.data):t.compressedTexImage2D(n.TEXTURE_2D,te,Fe,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Me&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,we.width,we.height,ye,ze,we.data):t.texImage2D(n.TEXTURE_2D,te,Fe,we.width,we.height,0,ye,ze,we.data)}else if(E.isDataArrayTexture)if(z){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Fe,de.width,de.height,de.depth),Me)if(E.layerUpdates.size>0){let te=gh(de.width,de.height,E.format,E.type);for(let $ of E.layerUpdates){let Se=de.data.subarray($*te/de.data.BYTES_PER_ELEMENT,($+1)*te/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,de.width,de.height,1,ye,ze,Se)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ye,ze,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,de.width,de.height,de.depth,0,ye,ze,de.data);else if(E.isData3DTexture)z?(pe&&t.texStorage3D(n.TEXTURE_3D,oe,Fe,de.width,de.height,de.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ye,ze,de.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,de.width,de.height,de.depth,0,ye,ze,de.data);else if(E.isFramebufferTexture){if(pe)if(z)t.texStorage2D(n.TEXTURE_2D,oe,Fe,de.width,de.height);else{let te=de.width,$=de.height;for(let Se=0;Se<oe;Se++)t.texImage2D(n.TEXTURE_2D,Se,Fe,te,$,0,ye,ze,null),te>>=1,$>>=1}}else if(Xe.length>0){if(z&&pe){let te=Ge(Xe[0]);t.texStorage2D(n.TEXTURE_2D,oe,Fe,te.width,te.height)}for(let te=0,$=Xe.length;te<$;te++)we=Xe[te],z?Me&&t.texSubImage2D(n.TEXTURE_2D,te,0,0,ye,ze,we):t.texImage2D(n.TEXTURE_2D,te,Fe,ye,ze,we);E.generateMipmaps=!1}else if(z){if(pe){let te=Ge(de);t.texStorage2D(n.TEXTURE_2D,oe,Fe,te.width,te.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,ze,de)}else t.texImage2D(n.TEXTURE_2D,0,Fe,ye,ze,de);m(E)&&h(K),Re.__version=ee.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function j(k,E,X){if(E.image.length!==6)return;let K=ce(k,E),ue=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+X);let ee=i.get(ue);if(ue.version!==ee.__version||K===!0){t.activeTexture(n.TEXTURE0+X);let Re=st.getPrimaries(st.workingColorSpace),xe=E.colorSpace===Fi?null:st.getPrimaries(E.colorSpace),De=E.colorSpace===Fi||Re===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ke=E.isCompressedTexture||E.image[0].isCompressedTexture,de=E.image[0]&&E.image[0].isDataTexture,ye=[];for(let $=0;$<6;$++)!ke&&!de?ye[$]=x(E.image[$],!0,r.maxCubemapSize):ye[$]=de?E.image[$].image:E.image[$],ye[$]=Ze(E,ye[$]);let ze=ye[0],Fe=s.convert(E.format,E.colorSpace),we=s.convert(E.type),Xe=b(E.internalFormat,Fe,we,E.colorSpace),z=E.isVideoTexture!==!0,pe=ee.__version===void 0||K===!0,Me=ue.dataReady,oe=T(E,ze);ae(n.TEXTURE_CUBE_MAP,E);let te;if(ke){z&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Xe,ze.width,ze.height);for(let $=0;$<6;$++){te=ye[$].mipmaps;for(let Se=0;Se<te.length;Se++){let Be=te[Se];E.format!==Nn?Fe!==null?z?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,Be.width,Be.height,Fe,Be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,Xe,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,0,0,Be.width,Be.height,Fe,we,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se,Xe,Be.width,Be.height,0,Fe,we,Be.data)}}}else{if(te=E.mipmaps,z&&pe){te.length>0&&oe++;let $=Ge(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Xe,$.width,$.height)}for(let $=0;$<6;$++)if(de){z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ye[$].width,ye[$].height,Fe,we,ye[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,ye[$].width,ye[$].height,0,Fe,we,ye[$].data);for(let Se=0;Se<te.length;Se++){let Ke=te[Se].image[$].image;z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,Ke.width,Ke.height,Fe,we,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,Xe,Ke.width,Ke.height,0,Fe,we,Ke.data)}}else{z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Fe,we,ye[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Xe,Fe,we,ye[$]);for(let Se=0;Se<te.length;Se++){let Be=te[Se];z?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,0,0,Fe,we,Be.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Se+1,Xe,Fe,we,Be.image[$])}}}m(E)&&h(n.TEXTURE_CUBE_MAP),ee.__version=ue.version,E.onUpdate&&E.onUpdate(E)}k.__version=E.version}function ge(k,E,X,K,ue,ee){let Re=s.convert(X.format,X.colorSpace),xe=s.convert(X.type),De=b(X.internalFormat,Re,xe,X.colorSpace),ke=i.get(E),de=i.get(X);if(de.__renderTarget=E,!ke.__hasExternalTextures){let ye=Math.max(1,E.width>>ee),ze=Math.max(1,E.height>>ee);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ee,De,ye,ze,E.depth,0,Re,xe,null):t.texImage2D(ue,ee,De,ye,ze,0,Re,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ue,de.__webglTexture,0,ve(E)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ue,de.__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(k,E,X){if(n.bindRenderbuffer(n.RENDERBUFFER,k),E.depthBuffer){let K=E.depthTexture,ue=K&&K.isDepthTexture?K.type:null,ee=y(E.stencilBuffer,ue),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=ve(E);he(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xe,ee,E.width,E.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,k)}else{let K=E.textures;for(let ue=0;ue<K.length;ue++){let ee=K[ue],Re=s.convert(ee.format,ee.colorSpace),xe=s.convert(ee.type),De=b(ee.internalFormat,Re,xe,ee.colorSpace),ke=ve(E);X&&he(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,De,E.width,E.height):he(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,De,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,De,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(k,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let ue=K.__webglTexture,ee=ve(E);if(E.depthTexture.format===ws)he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(E.depthTexture.format===Bs)he(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Oe(k){let E=i.get(k),X=k.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==k.depthTexture){let K=k.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){let ue=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",ue)};K.addEventListener("dispose",ue),E.__depthDisposeCallback=ue}E.__boundDepthTexture=K}if(k.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let K=k.texture.mipmaps;K&&K.length>0?be(E.__webglFramebuffer[0],k):be(E.__webglFramebuffer,k)}else if(X){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),Ae(E.__webglDepthbuffer[K],k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ee)}}else{let K=k.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Ae(E.__webglDepthbuffer,k,!1);else{let ue=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ee)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(k,E,X){let K=i.get(k);E!==void 0&&ge(K.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Oe(k)}function B(k){let E=k.texture,X=i.get(k),K=i.get(E);k.addEventListener("dispose",w);let ue=k.textures,ee=k.isWebGLCubeRenderTarget===!0,Re=ue.length>1;if(Re||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,o.memory.textures++),ee){X.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[xe]=[];for(let De=0;De<E.mipmaps.length;De++)X.__webglFramebuffer[xe][De]=n.createFramebuffer()}else X.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)X.__webglFramebuffer[xe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Re)for(let xe=0,De=ue.length;xe<De;xe++){let ke=i.get(ue[xe]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&he(k)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xe=0;xe<ue.length;xe++){let De=ue[xe];X.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[xe]);let ke=s.convert(De.format,De.colorSpace),de=s.convert(De.type),ye=b(De.internalFormat,ke,de,De.colorSpace,k.isXRRenderTarget===!0),ze=ve(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,ye,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,X.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(X.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ae(n.TEXTURE_CUBE_MAP,E);for(let xe=0;xe<6;xe++)if(E.mipmaps&&E.mipmaps.length>0)for(let De=0;De<E.mipmaps.length;De++)ge(X.__webglFramebuffer[xe][De],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,De);else ge(X.__webglFramebuffer[xe],k,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(E)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let xe=0,De=ue.length;xe<De;xe++){let ke=ue[xe],de=i.get(ke),ye=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ye=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,de.__webglTexture),ae(ye,ke),ge(X.__webglFramebuffer,k,ke,n.COLOR_ATTACHMENT0+xe,ye,0),m(ke)&&h(ye)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(xe=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,K.__webglTexture),ae(xe,E),E.mipmaps&&E.mipmaps.length>0)for(let De=0;De<E.mipmaps.length;De++)ge(X.__webglFramebuffer[De],k,E,n.COLOR_ATTACHMENT0,xe,De);else ge(X.__webglFramebuffer,k,E,n.COLOR_ATTACHMENT0,xe,0);m(E)&&h(xe),t.unbindTexture()}k.depthBuffer&&Oe(k)}function se(k){let E=k.textures;for(let X=0,K=E.length;X<K;X++){let ue=E[X];if(m(ue)){let ee=M(k),Re=i.get(ue).__webglTexture;t.bindTexture(ee,Re),h(ee),t.unbindTexture()}}}let Q=[],re=[];function ne(k){if(k.samples>0){if(he(k)===!1){let E=k.textures,X=k.width,K=k.height,ue=n.COLOR_BUFFER_BIT,ee=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(k),xe=E.length>1;if(xe)for(let ke=0;ke<E.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let De=k.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ke=0;ke<E.length;ke++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),xe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]);let de=i.get(E[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,X,K,0,0,X,K,ue,n.NEAREST),l===!0&&(Q.length=0,re.length=0,Q.push(n.COLOR_ATTACHMENT0+ke),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Q.push(ee),re.push(ee),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let ke=0;ke<E.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]);let de=i.get(E[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let E=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ve(k){return Math.min(r.maxSamples,k.samples)}function he(k){let E=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function _e(k){let E=o.render.frame;u.get(k)!==E&&(u.set(k,E),k.update())}function Ze(k,E){let X=k.colorSpace,K=k.format,ue=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||X!==Ir&&X!==Fi&&(st.getTransfer(X)===lt?(K!==Nn||ue!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Ge(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=L,this.setTexture3D=U,this.setTextureCube=N,this.rebindTextures=rt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=he}function k_(n,e){function t(i,r=Fi){let s,o=st.getTransfer(r);if(i===di)return n.UNSIGNED_BYTE;if(i===Uc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===th)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qu)return n.BYTE;if(i===eh)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===Fs)return n.HALF_FLOAT;if(i===ih)return n.ALPHA;if(i===rh)return n.RGB;if(i===Nn)return n.RGBA;if(i===ws)return n.DEPTH_COMPONENT;if(i===Bs)return n.DEPTH_STENCIL;if(i===sh)return n.RED;if(i===Oc)return n.RED_INTEGER;if(i===oh)return n.RG;if(i===zc)return n.RG_INTEGER;if(i===Vc)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ea)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ea)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===Gc||i===Wc||i===Xc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Hc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Yc||i===Zc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===qc||i===Yc)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jc||i===jc||i===$c||i===Kc||i===Qc||i===el||i===tl||i===nl||i===il||i===rl||i===sl||i===ol||i===al||i===cl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Jc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qc)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===el)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===il)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===rl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ol)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===al)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cl)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===ul||i===hl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ll)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fl||i===dl||i===pl||i===ml)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function B_(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,fh(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,M,b,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),x(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,M,b):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===jt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===jt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let M=e.get(h),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,Vr.copy(y),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(Vr)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,M,b){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*M,m.scale.value=b*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,M){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===jt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){let M=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function O_(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;i.uniformBlockBinding(M,y)}function c(M,b){let y=r[M.id];y===void 0&&(g(M),y=u(M),r[M.id]=y,M.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(M,T);let S=e.render.frame;s[M.id]!==S&&(d(M),s[M.id]=S)}function u(M){let b=f();M.__bindingPointIndex=b;let y=n.createBuffer(),T=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=r[M.id],y=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,w=y.length;S<w;S++){let C=Array.isArray(y[S])?y[S]:[y[S]];for(let _=0,v=C.length;_<v;_++){let A=C[_];if(p(A,S,_,T)===!0){let P=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],D=0;for(let F=0;F<R.length;F++){let L=R[F],U=x(L);typeof L=="number"||typeof L=="boolean"?(A.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,P+D,A.__data)):L.isMatrix3?(A.__data[0]=L.elements[0],A.__data[1]=L.elements[1],A.__data[2]=L.elements[2],A.__data[3]=0,A.__data[4]=L.elements[3],A.__data[5]=L.elements[4],A.__data[6]=L.elements[5],A.__data[7]=0,A.__data[8]=L.elements[6],A.__data[9]=L.elements[7],A.__data[10]=L.elements[8],A.__data[11]=0):(L.toArray(A.__data,D),D+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,b,y,T){let S=M.value,w=b+"_"+y;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let C=T[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[w]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(M){let b=M.uniforms,y=0,T=16;for(let w=0,C=b.length;w<C;w++){let _=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,A=_.length;v<A;v++){let P=_[v],R=Array.isArray(P.value)?P.value:[P.value];for(let D=0,F=R.length;D<F;D++){let L=R[D],U=x(L),N=y%T,G=N%U.boundary,H=N+G;y+=G,H!==0&&T-H<U.storage&&(y+=T-H),P.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=U.storage}}}let S=y%T;return S>0&&(y+=T-S),M.__size=y,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var dg,pg,mg,gg,xg,yg,_g,bg,vg,Mg,Sg,wg,Tg,Ag,Eg,Cg,Rg,Pg,Ig,Lg,Dg,kg,Ng,Fg,Ug,Bg,Og,zg,Vg,Hg,Gg,Wg,Xg,qg,Yg,Zg,Jg,jg,$g,Kg,Qg,e2,t2,n2,i2,r2,s2,o2,a2,c2,l2,u2,h2,f2,d2,p2,m2,g2,x2,y2,_2,b2,v2,M2,S2,w2,T2,A2,E2,C2,R2,P2,I2,L2,D2,k2,N2,F2,U2,B2,O2,z2,V2,H2,G2,W2,X2,q2,Y2,Z2,J2,j2,$2,K2,Q2,ex,tx,nx,ix,rx,sx,ox,ax,cx,lx,ux,hx,fx,dx,px,mx,gx,xx,yx,_x,bx,vx,Mx,Sx,wx,Tx,Ax,Ex,Cx,Rx,Px,Ix,Lx,Dx,kx,Nx,Fx,Ux,Bx,Ox,zx,Vx,Hx,Gx,Wx,Xx,Qe,Ee,mi,gl,zr,qx,zs,$d,Gr,yh,Kd,_h,bh,vh,Mh,Hr,Os,Qd,Qx,_l,vp,ip,Mp,Sp,wp,rp,sp,op,ap,cp,wh,Th,Ah,Sh,Vs,jy,$y,hp,yl,o_,a_,l_,x_,Ch,Rh,w_,C_,R_,I_,N_,F_,Ph,Ih,Vr,U_,sa,Pt=ct(()=>{xh();xh();dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,bg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ag=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e2=`#ifdef USE_GRADIENTMAP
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
}`,t2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r2=`uniform bool receiveShadow;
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
#endif`,s2=`#ifdef USE_ENVMAP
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
#endif`,o2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u2=`PhysicalMaterial material;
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
#endif`,h2=`struct PhysicalMaterial {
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
}`,f2=`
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
#endif`,d2=`#if defined( RE_IndirectDiffuse )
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
#endif`,p2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M2=`#if defined( USE_POINTS_UV )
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
#endif`,S2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C2=`#ifdef USE_MORPHTARGETS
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
#endif`,R2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N2=`#ifdef USE_NORMALMAP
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
#endif`,F2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$2=`float getShadowMask() {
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
}`,K2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q2=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tx=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,_x=`#if DEPTH_PACKING == 3200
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
}`,bx=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define NORMAL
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
}`,kx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,zx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Hx=`#include <common>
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
}`,Gx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:dg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:xg,alphatest_pars_fragment:yg,aomap_fragment:_g,aomap_pars_fragment:bg,batching_pars_vertex:vg,batching_vertex:Mg,begin_vertex:Sg,beginnormal_vertex:wg,bsdfs:Tg,iridescence_fragment:Ag,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Cg,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Ig,color_fragment:Lg,color_pars_fragment:Dg,color_pars_vertex:kg,color_vertex:Ng,common:Fg,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Bg,displacementmap_pars_vertex:Og,displacementmap_vertex:zg,emissivemap_fragment:Vg,emissivemap_pars_fragment:Hg,colorspace_fragment:Gg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Yg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:s2,envmap_vertex:Jg,fog_vertex:jg,fog_pars_vertex:$g,fog_fragment:Kg,fog_pars_fragment:Qg,gradientmap_pars_fragment:e2,lightmap_pars_fragment:t2,lights_lambert_fragment:n2,lights_lambert_pars_fragment:i2,lights_pars_begin:r2,lights_toon_fragment:o2,lights_toon_pars_fragment:a2,lights_phong_fragment:c2,lights_phong_pars_fragment:l2,lights_physical_fragment:u2,lights_physical_pars_fragment:h2,lights_fragment_begin:f2,lights_fragment_maps:d2,lights_fragment_end:p2,logdepthbuf_fragment:m2,logdepthbuf_pars_fragment:g2,logdepthbuf_pars_vertex:x2,logdepthbuf_vertex:y2,map_fragment:_2,map_pars_fragment:b2,map_particle_fragment:v2,map_particle_pars_fragment:M2,metalnessmap_fragment:S2,metalnessmap_pars_fragment:w2,morphinstance_vertex:T2,morphcolor_vertex:A2,morphnormal_vertex:E2,morphtarget_pars_vertex:C2,morphtarget_vertex:R2,normal_fragment_begin:P2,normal_fragment_maps:I2,normal_pars_fragment:L2,normal_pars_vertex:D2,normal_vertex:k2,normalmap_pars_fragment:N2,clearcoat_normal_fragment_begin:F2,clearcoat_normal_fragment_maps:U2,clearcoat_pars_fragment:B2,iridescence_pars_fragment:O2,opaque_fragment:z2,packing:V2,premultiplied_alpha_fragment:H2,project_vertex:G2,dithering_fragment:W2,dithering_pars_fragment:X2,roughnessmap_fragment:q2,roughnessmap_pars_fragment:Y2,shadowmap_pars_fragment:Z2,shadowmap_pars_vertex:J2,shadowmap_vertex:j2,shadowmask_pars_fragment:$2,skinbase_vertex:K2,skinning_pars_vertex:Q2,skinning_vertex:ex,skinnormal_vertex:tx,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:rx,tonemapping_pars_fragment:sx,transmission_fragment:ox,transmission_pars_fragment:ax,uv_pars_fragment:cx,uv_pars_vertex:lx,uv_vertex:ux,worldpos_vertex:hx,background_vert:fx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:gx,cube_frag:xx,depth_vert:yx,depth_frag:_x,distanceRGBA_vert:bx,distanceRGBA_frag:vx,equirect_vert:Mx,equirect_frag:Sx,linedashed_vert:wx,linedashed_frag:Tx,meshbasic_vert:Ax,meshbasic_frag:Ex,meshlambert_vert:Cx,meshlambert_frag:Rx,meshmatcap_vert:Px,meshmatcap_frag:Ix,meshnormal_vert:Lx,meshnormal_frag:Dx,meshphong_vert:kx,meshphong_frag:Nx,meshphysical_vert:Fx,meshphysical_frag:Ux,meshtoon_vert:Bx,meshtoon_frag:Ox,points_vert:zx,points_frag:Vx,shadow_vert:Hx,shadow_frag:Gx,sprite_vert:Wx,sprite_frag:Xx},Ee={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},mi={basic:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ie(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Xt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Xt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ie(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Xt([Ee.points,Ee.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Xt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Xt([Ee.common,Ee.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Xt([Ee.sprite,Ee.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Xt([Ee.common,Ee.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Xt([Ee.lights,Ee.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};mi.physical={uniforms:Xt([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};gl={r:0,b:0,g:0},zr=new Kn,qx=new Rt;zs=4,$d=[.125,.215,.35,.446,.526,.582],Gr=20,yh=new Nr,Kd=new ie,_h=null,bh=0,vh=0,Mh=!1,Hr=(1+Math.sqrt(5))/2,Os=1/Hr,Qd=[new O(-Hr,Os,0),new O(Hr,Os,0),new O(-Os,0,Hr),new O(Os,0,Hr),new O(0,Hr,-Os),new O(0,Hr,Os),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Qx=new O,_l=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Qx}=s;_h=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_h,bh,vh),this._renderer.xr.enabled=Mh,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_h=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Fs,format:Nn,colorSpace:Ir,depthBuffer:!1},r=ep(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ep(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ey(s)),this._blurMaterial=ty(s,e,t)}return r}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,yh)}_sceneToCubeUV(e,t,i,r,s){let l=new cn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Kd),f.toneMapping=Ni,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Wt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),m=new Je(new Rs,x),h=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,h=!0):(x.color.copy(Kd),h=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let T=this._cubeSize;xl(r,y*T,b>2?T:0,T,T),f.setRenderTarget(r),h&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Fr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;xl(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,yh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qd[(r-s-1)%Qd.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Je(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Gr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Gr;m>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gr}`);let h=[],M=0;for(let w=0;w<Gr;++w){let C=w/x,_=Math.exp(-C*C/2);h.push(_),w===0?M+=_:w<m&&(M+=2*_)}for(let w=0;w<h.length;w++)h[w]=h[w]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let y=this._sizeLods[r],T=3*y*(r>b-zs?r-b+zs:0),S=4*(this._cubeSize-y);xl(t,T,S,3*y,2*y),l.setRenderTarget(t),l.render(f,yh)}};vp=new bn,ip=new Uo(1,1),Mp=new Po,Sp=new oc,wp=new No,rp=[],sp=[],op=new Float32Array(16),ap=new Float32Array(9),cp=new Float32Array(4);wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cy(t.type)}},Th=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zy(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Sh=/(\w+)(\])?(\[|\.)?/g;Vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Jy(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};jy=37297,$y=0;hp=new $e;yl=new O;o_=/^[ \t]*#include +<([\w\d./]+)>/gm;a_=new Map;l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;x_=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Rh(e),t.set(e,i)),i}},Rh=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};w_=0;C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;I_={[Ac]:Ec,[Cc]:Ic,[Rc]:Lc,[Pr]:Pc,[Ec]:Ac,[Ic]:Cc,[Lc]:Rc,[Pc]:Pr};N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vn({vertexShader:N_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Jo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends Li{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ph,h={},M=t.getContextAttributes(),b=null,y=null,T=[],S=[],w=new Te,C=null,_=new cn;_.viewport=new Tt;let v=new cn;v.viewport=new Tt;let A=[_,v],P=new Tc,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=T[Y];return j===void 0&&(j=new Ps,T[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=T[Y];return j===void 0&&(j=new Ps,T[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=T[Y];return j===void 0&&(j=new Ps,T[Y]=j),j.getHandSpace()};function F(Y){let j=S.indexOf(Y.inputSource);if(j===-1)return;let ge=T[j];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,c||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",U);for(let Y=0;Y<T.length;Y++){let j=S[Y];j!==null&&(S[Y]=null,T[Y].disconnect(j))}R=null,D=null,m.reset();for(let Y in h)delete h[Y];e.setRenderTarget(b),p=null,d=null,f=null,r=null,y=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",L),r.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ae=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?Bs:ws,Ae=M.stencil?Us:sr);let Oe={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new hi(d.textureWidth,d.textureHeight,{format:Nn,type:di,depthTexture:new Uo(d.textureWidth,d.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new hi(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(Y){for(let j=0;j<Y.removed.length;j++){let ge=Y.removed[j],Ae=S.indexOf(ge);Ae>=0&&(S[Ae]=null,T[Ae].disconnect(ge))}for(let j=0;j<Y.added.length;j++){let ge=Y.added[j],Ae=S.indexOf(ge);if(Ae===-1){for(let Oe=0;Oe<T.length;Oe++)if(Oe>=S.length){S.push(ge),Ae=Oe;break}else if(S[Oe]===null){S[Oe]=ge,Ae=Oe;break}if(Ae===-1)break}let be=T[Ae];be&&be.connect(ge)}}let N=new O,G=new O;function H(Y,j,ge){N.setFromMatrixPosition(j.matrixWorld),G.setFromMatrixPosition(ge.matrixWorld);let Ae=N.distanceTo(G),be=j.projectionMatrix.elements,Oe=ge.projectionMatrix.elements,rt=be[14]/(be[10]-1),B=be[14]/(be[10]+1),se=(be[9]+1)/be[5],Q=(be[9]-1)/be[5],re=(be[8]-1)/be[0],ne=(Oe[8]+1)/Oe[0],ve=rt*re,he=rt*ne,_e=Ae/(-re+ne),Ze=_e*-re;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ze),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),be[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ge=rt+_e,k=B+_e,E=ve-Ze,X=he+(Ae-Ze),K=se*B/k*Ge,ue=Q*B/k*Ge;Y.projectionMatrix.makePerspective(E,X,K,ue,Ge,k),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function V(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let j=Y.near,ge=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),P.near=v.near=_.near=j,P.far=v.far=_.far=ge,(R!==P.near||D!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,D=P.far),P.layers.mask=Y.layers.mask|6,_.layers.mask=P.layers.mask&3,v.layers.mask=P.layers.mask&5;let Ae=Y.parent,be=P.cameras;V(P,Ae);for(let Oe=0;Oe<be.length;Oe++)V(be[Oe],Ae);be.length===2?H(P,_,v):P.projectionMatrix.copy(_.projectionMatrix),ae(Y,P,Ae)};function ae(Y,j,ge){ge===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return h[Y]};let ce=null;function fe(Y,j){if(u=j.getViewerPose(c||o),g=j,u!==null){let ge=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ae=!1;ge.length!==P.cameras.length&&(P.cameras.length=0,Ae=!0);for(let B=0;B<ge.length;B++){let se=ge[B],Q=null;if(p!==null)Q=p.getViewport(se);else{let ne=f.getViewSubImage(d,se);Q=ne.viewport,B===0&&(e.setRenderTargetTextures(y,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(y))}let re=A[B];re===void 0&&(re=new cn,re.layers.enable(B),re.viewport=new Tt,A[B]=re),re.matrix.fromArray(se.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(se.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Q.x,Q.y,Q.width,Q.height),B===0&&(P.matrix.copy(re.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ae===!0&&P.cameras.push(re)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(ge[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let B=0;B<ge.length;B++){let se=ge[B].camera;if(se){let Q=h[se];Q||(Q=new Bo,h[se]=Q);let re=f.getCameraImage(se);Q.sourceTexture=re}}}}for(let ge=0;ge<T.length;ge++){let Ae=S[ge],be=T[ge];Ae!==null&&be!==void 0&&be.update(Ae,j,c||o)}ce&&ce(Y,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let le=new bp;le.setAnimationLoop(fe),this.setAnimationLoop=function(Y){ce=Y},this.dispose=function(){}}},Vr=new Kn,U_=new Rt;sa=class{constructor(e={}){let{canvas:t=Hd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,h=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=yn;let S=0,w=0,C=null,_=-1,v=null,A=new Tt,P=new Tt,R=null,D=new ie(0),F=0,L=t.width,U=t.height,N=1,G=null,H=null,V=new Tt(0,0,L,U),ae=new Tt(0,0,L,U),ce=!1,fe=new Fo,le=!1,Y=!1,j=new Rt,ge=new O,Ae=new Tt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function rt(){return C===null?N:1}let B=i;function se(I,W){return t.getContext(I,W)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",te,!1),B===null){let W="webgl2";if(B=se(W,I),B===null)throw se(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Q,re,ne,ve,he,_e,Ze,Ge,k,E,X,K,ue,ee,Re,xe,De,ke,de,ye,ze,Fe,we,Xe;function z(){Q=new iy(B),Q.init(),Fe=new k_(B,Q),re=new jx(B,Q,e,Fe),ne=new L_(B,Q),re.reversedDepthBuffer&&d&&ne.buffers.depth.setReversed(!0),ve=new oy(B),he=new __,_e=new D_(B,Q,ne,he,re,Fe,ve),Ze=new Kx(y),Ge=new ny(y),k=new fg(B),we=new Zx(B,k),E=new ry(B,k,ve,we),X=new cy(B,E,k,ve),de=new ay(B,re,_e),xe=new $x(he),K=new y_(y,Ze,Ge,Q,re,we,xe),ue=new B_(y,he),ee=new v_,Re=new E_(Q),ke=new Yx(y,Ze,Ge,ne,X,p,l),De=new P_(y,X,re),Xe=new O_(B,ve,re,ne),ye=new Jx(B,Q,ve),ze=new sy(B,Q,ve),ve.programs=K.programs,y.capabilities=re,y.extensions=Q,y.properties=he,y.renderLists=ee,y.shadowMap=De,y.state=ne,y.info=ve}z();let pe=new Ih(y,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(I){I!==void 0&&(N=I,this.setSize(L,U,!1))},this.getSize=function(I){return I.set(L,U)},this.setSize=function(I,W,Z=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=I,U=W,t.width=Math.floor(I*N),t.height=Math.floor(W*N),Z===!0&&(t.style.width=I+"px",t.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(L*N,U*N).floor()},this.setDrawingBufferSize=function(I,W,Z){L=I,U=W,N=Z,t.width=Math.floor(I*Z),t.height=Math.floor(W*Z),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(V)},this.setViewport=function(I,W,Z,J){I.isVector4?V.set(I.x,I.y,I.z,I.w):V.set(I,W,Z,J),ne.viewport(A.copy(V).multiplyScalar(N).round())},this.getScissor=function(I){return I.copy(ae)},this.setScissor=function(I,W,Z,J){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,W,Z,J),ne.scissor(P.copy(ae).multiplyScalar(N).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(I){ne.setScissorTest(ce=I)},this.setOpaqueSort=function(I){G=I},this.setTransparentSort=function(I){H=I},this.getClearColor=function(I){return I.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,Z=!0){let J=0;if(I){let q=!1;if(C!==null){let me=C.texture.format;q=me===Vc||me===zc||me===Oc}if(q){let me=C.texture.type,Ce=me===di||me===sr||me===Ns||me===Us||me===Uc||me===Bc,Ne=ke.getClearColor(),Ie=ke.getClearAlpha(),qe=Ne.r,Ye=Ne.g,Ve=Ne.b;Ce?(g[0]=qe,g[1]=Ye,g[2]=Ve,g[3]=Ie,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=qe,x[1]=Ye,x[2]=Ve,x[3]=Ie,B.clearBufferiv(B.COLOR,0,x))}else J|=B.COLOR_BUFFER_BIT}W&&(J|=B.DEPTH_BUFFER_BIT),Z&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",te,!1),ke.dispose(),ee.dispose(),Re.dispose(),he.dispose(),Ze.dispose(),Ge.dispose(),X.dispose(),we.dispose(),Xe.dispose(),K.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Vt),pe.removeEventListener("sessionend",ci),Yt.stop()};function Me(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=ve.autoReset,W=De.enabled,Z=De.autoUpdate,J=De.needsUpdate,q=De.type;z(),ve.autoReset=I,De.enabled=W,De.autoUpdate=Z,De.needsUpdate=J,De.type=q}function te(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function $(I){let W=I.target;W.removeEventListener("dispose",$),Se(W)}function Se(I){Be(I),he.remove(I)}function Be(I){let W=he.get(I).programs;W!==void 0&&(W.forEach(function(Z){K.releaseProgram(Z)}),I.isShaderMaterial&&K.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,Z,J,q,me){W===null&&(W=be);let Ce=q.isMesh&&q.matrixWorld.determinant()<0,Ne=mo(I,W,Z,J,q);ne.setMaterial(J,Ce);let Ie=Z.index,qe=1;if(J.wireframe===!0){if(Ie=E.getWireframeAttribute(Z),Ie===void 0)return;qe=2}let Ye=Z.drawRange,Ve=Z.attributes.position,nt=Ye.start*qe,ht=(Ye.start+Ye.count)*qe;me!==null&&(nt=Math.max(nt,me.start*qe),ht=Math.min(ht,(me.start+me.count)*qe)),Ie!==null?(nt=Math.max(nt,0),ht=Math.min(ht,Ie.count)):Ve!=null&&(nt=Math.max(nt,0),ht=Math.min(ht,Ve.count));let wt=ht-nt;if(wt<0||wt===1/0)return;we.setup(q,J,Ne,Z,Ie);let gt,dt=ye;if(Ie!==null&&(gt=k.get(Ie),dt=ze,dt.setIndex(gt)),q.isMesh)J.wireframe===!0?(ne.setLineWidth(J.wireframeLinewidth*rt()),dt.setMode(B.LINES)):dt.setMode(B.TRIANGLES);else if(q.isLine){let He=J.linewidth;He===void 0&&(He=1),ne.setLineWidth(He*rt()),q.isLineSegments?dt.setMode(B.LINES):q.isLineLoop?dt.setMode(B.LINE_LOOP):dt.setMode(B.LINE_STRIP)}else q.isPoints?dt.setMode(B.POINTS):q.isSprite&&dt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)As("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))dt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let He=q._multiDrawStarts,vt=q._multiDrawCounts,at=q._multiDrawCount,pn=Ie?k.get(Ie).bytesPerElement:1,ls=he.get(J).currentProgram.getUniforms();for(let mn=0;mn<at;mn++)ls.setValue(B,"_gl_DrawID",mn),dt.render(He[mn]/pn,vt[mn])}else if(q.isInstancedMesh)dt.renderInstances(nt,wt,q.count);else if(Z.isInstancedBufferGeometry){let He=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,vt=Math.min(Z.instanceCount,He);dt.renderInstances(nt,wt,vt)}else dt.render(nt,wt)};function Ke(I,W,Z){I.transparent===!0&&I.side===it&&I.forceSinglePass===!1?(I.side=jt,I.needsUpdate=!0,Et(I,W,Z),I.side=Ii,I.needsUpdate=!0,Et(I,W,Z),I.side=it):Et(I,W,Z)}this.compile=function(I,W,Z=null){Z===null&&(Z=I),h=Re.get(Z),h.init(W),b.push(h),Z.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),I!==Z&&I.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(h.pushLight(q),q.castShadow&&h.pushShadow(q))}),h.setupLights();let J=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){let Ne=me[Ce];Ke(Ne,Z,q),J.add(Ne)}else Ke(me,Z,q),J.add(me)}),h=b.pop(),J},this.compileAsync=function(I,W,Z=null){let J=this.compile(I,W,Z);return new Promise(q=>{function me(){if(J.forEach(function(Ce){he.get(Ce).currentProgram.isReady()&&J.delete(Ce)}),J.size===0){q(I);return}setTimeout(me,10)}Q.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let je=null;function qn(I){je&&je(I)}function Vt(){Yt.stop()}function ci(){Yt.start()}let Yt=new bp;Yt.setAnimationLoop(qn),typeof self<"u"&&Yt.setContext(self),this.setAnimationLoop=function(I){je=I,pe.setAnimationLoop(I),I===null?Yt.stop():Yt.start()},pe.addEventListener("sessionstart",Vt),pe.addEventListener("sessionend",ci),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(W),W=pe.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,W,C),h=Re.get(I,b.length),h.init(W),b.push(h),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),fe.setFromProjectionMatrix(j,jn,W.reversedDepth),Y=this.localClippingEnabled,le=xe.init(this.clippingPlanes,Y),m=ee.get(I,M.length),m.init(),M.push(m),pe.enabled===!0&&pe.isPresenting===!0){let me=y.xr.getDepthSensingMesh();me!==null&&Wi(me,W,-1/0,y.sortObjects)}Wi(I,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(G,H),Oe=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Oe&&ke.addToRenderList(m,I),this.info.render.frame++,le===!0&&xe.beginShadows();let Z=h.state.shadowsArray;De.render(Z,I,W),le===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,q=m.transmissive;if(h.setupLights(),W.isArrayCamera){let me=W.cameras;if(q.length>0)for(let Ce=0,Ne=me.length;Ce<Ne;Ce++){let Ie=me[Ce];li(J,q,I,Ie)}Oe&&ke.render(I);for(let Ce=0,Ne=me.length;Ce<Ne;Ce++){let Ie=me[Ce];dn(m,I,Ie,Ie.viewport)}}else q.length>0&&li(J,q,I,W),Oe&&ke.render(I),dn(m,I,W);C!==null&&w===0&&(_e.updateMultisampleRenderTarget(C),_e.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,W),we.resetDefaultState(),_=-1,v=null,b.pop(),b.length>0?(h=b[b.length-1],le===!0&&xe.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Wi(I,W,Z,J){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)Z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)h.pushLight(I),I.castShadow&&h.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||fe.intersectsSprite(I)){J&&Ae.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Ce=X.update(I),Ne=I.material;Ne.visible&&m.push(I,Ce,Ne,Z,Ae.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||fe.intersectsObject(I))){let Ce=X.update(I),Ne=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ae.copy(I.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ae.copy(Ce.boundingSphere.center)),Ae.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(Ne)){let Ie=Ce.groups;for(let qe=0,Ye=Ie.length;qe<Ye;qe++){let Ve=Ie[qe],nt=Ne[Ve.materialIndex];nt&&nt.visible&&m.push(I,Ce,nt,Z,Ae.z,Ve)}}else Ne.visible&&m.push(I,Ce,Ne,Z,Ae.z,null)}}let me=I.children;for(let Ce=0,Ne=me.length;Ce<Ne;Ce++)Wi(me[Ce],W,Z,J)}function dn(I,W,Z,J){let q=I.opaque,me=I.transmissive,Ce=I.transparent;h.setupLightsView(Z),le===!0&&xe.setGlobalState(y.clippingPlanes,Z),J&&ne.viewport(A.copy(J)),q.length>0&&cs(q,W,Z),me.length>0&&cs(me,W,Z),Ce.length>0&&cs(Ce,W,Z),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function li(I,W,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[J.id]===void 0&&(h.state.transmissionRenderTarget[J.id]=new hi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Fs:di,minFilter:rr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let me=h.state.transmissionRenderTarget[J.id],Ce=J.viewport||A;me.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Ne=y.getRenderTarget(),Ie=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(me),y.getClearColor(D),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Oe&&ke.render(Z);let Ye=y.toneMapping;y.toneMapping=Ni;let Ve=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),h.setupLightsView(J),le===!0&&xe.setGlobalState(y.clippingPlanes,J),cs(I,Z,J),_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me),Q.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let ht=0,wt=W.length;ht<wt;ht++){let gt=W[ht],dt=gt.object,He=gt.geometry,vt=gt.material,at=gt.group;if(vt.side===it&&dt.layers.test(J.layers)){let pn=vt.side;vt.side=jt,vt.needsUpdate=!0,Bt(dt,Z,J,He,vt,at),vt.side=pn,vt.needsUpdate=!0,nt=!0}}nt===!0&&(_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me))}y.setRenderTarget(Ne,Ie,qe),y.setClearColor(D,F),Ve!==void 0&&(J.viewport=Ve),y.toneMapping=Ye}function cs(I,W,Z){let J=W.isScene===!0?W.overrideMaterial:null;for(let q=0,me=I.length;q<me;q++){let Ce=I[q],Ne=Ce.object,Ie=Ce.geometry,qe=Ce.group,Ye=Ce.material;Ye.allowOverride===!0&&J!==null&&(Ye=J),Ne.layers.test(Z.layers)&&Bt(Ne,W,Z,Ie,Ye,qe)}}function Bt(I,W,Z,J,q,me){I.onBeforeRender(y,W,Z,J,q,me),I.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(y,W,Z,J,I,me),q.transparent===!0&&q.side===it&&q.forceSinglePass===!1?(q.side=jt,q.needsUpdate=!0,y.renderBufferDirect(Z,W,J,q,I,me),q.side=Ii,q.needsUpdate=!0,y.renderBufferDirect(Z,W,J,q,I,me),q.side=it):y.renderBufferDirect(Z,W,J,q,I,me),I.onAfterRender(y,W,Z,J,q,me)}function Et(I,W,Z){W.isScene!==!0&&(W=be);let J=he.get(I),q=h.state.lights,me=h.state.shadowsArray,Ce=q.state.version,Ne=K.getParameters(I,q.state,me,W,Z),Ie=K.getProgramCacheKey(Ne),qe=J.programs;J.environment=I.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(I.isMeshStandardMaterial?Ge:Ze).get(I.envMap||J.environment),J.envMapRotation=J.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,qe===void 0&&(I.addEventListener("dispose",$),qe=new Map,J.programs=qe);let Ye=qe.get(Ie);if(Ye!==void 0){if(J.currentProgram===Ye&&J.lightsStateVersion===Ce)return Pa(I,Ne),Ye}else Ne.uniforms=K.getUniforms(I),I.onBeforeCompile(Ne,y),Ye=K.acquireProgram(Ne,Ie),qe.set(Ie,Ye),J.uniforms=Ne.uniforms;let Ve=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=xe.uniform),Pa(I,Ne),J.needsLights=lu(I),J.lightsStateVersion=Ce,J.needsLights&&(Ve.ambientLightColor.value=q.state.ambient,Ve.lightProbe.value=q.state.probe,Ve.directionalLights.value=q.state.directional,Ve.directionalLightShadows.value=q.state.directionalShadow,Ve.spotLights.value=q.state.spot,Ve.spotLightShadows.value=q.state.spotShadow,Ve.rectAreaLights.value=q.state.rectArea,Ve.ltc_1.value=q.state.rectAreaLTC1,Ve.ltc_2.value=q.state.rectAreaLTC2,Ve.pointLights.value=q.state.point,Ve.pointLightShadows.value=q.state.pointShadow,Ve.hemisphereLights.value=q.state.hemi,Ve.directionalShadowMap.value=q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ve.spotShadowMap.value=q.state.spotShadowMap,Ve.spotLightMatrix.value=q.state.spotLightMatrix,Ve.spotLightMap.value=q.state.spotLightMap,Ve.pointShadowMap.value=q.state.pointShadowMap,Ve.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=Ye,J.uniformsList=null,Ye}function vr(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=Vs.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Pa(I,W){let Z=he.get(I);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function mo(I,W,Z,J,q){W.isScene!==!0&&(W=be),_e.resetTextureUnits();let me=W.fog,Ce=J.isMeshStandardMaterial?W.environment:null,Ne=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ir,Ie=(J.isMeshStandardMaterial?Ge:Ze).get(J.envMap||Ce),qe=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ye=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,ht=!!Z.morphAttributes.color,wt=Ni;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=y.toneMapping);let gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dt=gt!==void 0?gt.length:0,He=he.get(J),vt=h.state.lights;if(le===!0&&(Y===!0||I!==v)){let Zt=I===v&&J.id===_;xe.setState(J,I,Zt)}let at=!1;J.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vt.state.version||He.outputColorSpace!==Ne||q.isBatchedMesh&&He.batching===!1||!q.isBatchedMesh&&He.batching===!0||q.isBatchedMesh&&He.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&He.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&He.instancing===!1||!q.isInstancedMesh&&He.instancing===!0||q.isSkinnedMesh&&He.skinning===!1||!q.isSkinnedMesh&&He.skinning===!0||q.isInstancedMesh&&He.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&He.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&He.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&He.instancingMorph===!1&&q.morphTexture!==null||He.envMap!==Ie||J.fog===!0&&He.fog!==me||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==xe.numPlanes||He.numIntersection!==xe.numIntersection)||He.vertexAlphas!==qe||He.vertexTangents!==Ye||He.morphTargets!==Ve||He.morphNormals!==nt||He.morphColors!==ht||He.toneMapping!==wt||He.morphTargetsCount!==dt)&&(at=!0):(at=!0,He.__version=J.version);let pn=He.currentProgram;at===!0&&(pn=Et(J,W,q));let ls=!1,mn=!1,go=!1,Mt=pn.getUniforms(),In=He.uniforms;if(ne.useProgram(pn.program)&&(ls=!0,mn=!0,go=!0),J.id!==_&&(_=J.id,mn=!0),ls||v!==I){ne.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Mt.setValue(B,"projectionMatrix",I.projectionMatrix),Mt.setValue(B,"viewMatrix",I.matrixWorldInverse);let an=Mt.map.cameraPosition;an!==void 0&&an.setValue(B,ge.setFromMatrixPosition(I.matrixWorld)),re.logarithmicDepthBuffer&&Mt.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Mt.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,mn=!0,go=!0)}if(q.isSkinnedMesh){Mt.setOptional(B,q,"bindMatrix"),Mt.setOptional(B,q,"bindMatrixInverse");let Zt=q.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Mt.setValue(B,"boneTexture",Zt.boneTexture,_e))}q.isBatchedMesh&&(Mt.setOptional(B,q,"batchingTexture"),Mt.setValue(B,"batchingTexture",q._matricesTexture,_e),Mt.setOptional(B,q,"batchingIdTexture"),Mt.setValue(B,"batchingIdTexture",q._indirectTexture,_e),Mt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&Mt.setValue(B,"batchingColorTexture",q._colorsTexture,_e));let Ln=Z.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&de.update(q,Z,pn),(mn||He.receiveShadow!==q.receiveShadow)&&(He.receiveShadow=q.receiveShadow,Mt.setValue(B,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(In.envMap.value=Ie,In.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(In.envMapIntensity.value=W.environmentIntensity),mn&&(Mt.setValue(B,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&cu(In,go),me&&J.fog===!0&&ue.refreshFogUniforms(In,me),ue.refreshMaterialUniforms(In,J,N,U,h.state.transmissionRenderTarget[I.id]),Vs.upload(B,vr(He),In,_e)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Vs.upload(B,vr(He),In,_e),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Mt.setValue(B,"center",q.center),Mt.setValue(B,"modelViewMatrix",q.modelViewMatrix),Mt.setValue(B,"normalMatrix",q.normalMatrix),Mt.setValue(B,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Zt=J.uniformsGroups;for(let an=0,uu=Zt.length;an<uu;an++){let Mr=Zt[an];Xe.update(Mr,pn),Xe.bind(Mr,pn)}}return pn}function cu(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function lu(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,W,Z){let J=he.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),he.get(I.texture).__webglTexture=W,he.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let Z=he.get(I);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};let O0=B.createFramebuffer();this.setRenderTarget=function(I,W=0,Z=0){C=I,S=W,w=Z;let J=!0,q=null,me=!1,Ce=!1;if(I){let Ie=he.get(I);if(Ie.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(Ie.__webglFramebuffer===void 0)_e.setupRenderTarget(I);else if(Ie.__hasExternalTextures)_e.rebindTextures(I,he.get(I.texture).__webglTexture,he.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ve=I.depthTexture;if(Ie.__boundDepthTexture!==Ve){if(Ve!==null&&he.has(Ve)&&(I.width!==Ve.image.width||I.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(I)}}let qe=I.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let Ye=he.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?q=Ye[W][Z]:q=Ye[W],me=!0):I.samples>0&&_e.useMultisampledRTT(I)===!1?q=he.get(I).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[Z]:q=Ye,A.copy(I.viewport),P.copy(I.scissor),R=I.scissorTest}else A.copy(V).multiplyScalar(N).floor(),P.copy(ae).multiplyScalar(N).floor(),R=ce;if(Z!==0&&(q=O0),ne.bindFramebuffer(B.FRAMEBUFFER,q)&&J&&ne.drawBuffers(I,q),ne.viewport(A),ne.scissor(P),ne.setScissorTest(R),me){let Ie=he.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,Z)}else if(Ce){let Ie=W;for(let qe=0;qe<I.textures.length;qe++){let Ye=he.get(I.textures[qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,Z,Ie)}}else if(I!==null&&Z!==0){let Ie=he.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ie.__webglTexture,Z)}_=-1},this.readRenderTargetPixels=function(I,W,Z,J,q,me,Ce,Ne=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=he.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie){ne.bindFramebuffer(B.FRAMEBUFFER,Ie);try{let qe=I.textures[Ne],Ye=qe.format,Ve=qe.type;if(!re.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-J&&Z>=0&&Z<=I.height-q&&(I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ne),B.readPixels(W,Z,J,q,Fe.convert(Ye),Fe.convert(Ve),me))}finally{let qe=C!==null?he.get(C).__webglFramebuffer:null;ne.bindFramebuffer(B.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(I,W,Z,J,q,me,Ce,Ne=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=he.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie)if(W>=0&&W<=I.width-J&&Z>=0&&Z<=I.height-q){ne.bindFramebuffer(B.FRAMEBUFFER,Ie);let qe=I.textures[Ne],Ye=qe.format,Ve=qe.type;if(!re.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,nt),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),I.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ne),B.readPixels(W,Z,J,q,Fe.convert(Ye),Fe.convert(Ve),0);let ht=C!==null?he.get(C).__webglFramebuffer:null;ne.bindFramebuffer(B.FRAMEBUFFER,ht);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Gd(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,nt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.deleteBuffer(nt),B.deleteSync(wt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,Z=0){let J=Math.pow(2,-Z),q=Math.floor(I.image.width*J),me=Math.floor(I.image.height*J),Ce=W!==null?W.x:0,Ne=W!==null?W.y:0;_e.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ce,Ne,q,me),ne.unbindTexture()};let z0=B.createFramebuffer(),V0=B.createFramebuffer();this.copyTextureToTexture=function(I,W,Z=null,J=null,q=0,me=null){me===null&&(q!==0?(As("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=q,q=0):me=0);let Ce,Ne,Ie,qe,Ye,Ve,nt,ht,wt,gt=I.isCompressedTexture?I.mipmaps[me]:I.image;if(Z!==null)Ce=Z.max.x-Z.min.x,Ne=Z.max.y-Z.min.y,Ie=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,Ye=Z.min.y,Ve=Z.isBox3?Z.min.z:0;else{let Ln=Math.pow(2,-q);Ce=Math.floor(gt.width*Ln),Ne=Math.floor(gt.height*Ln),I.isDataArrayTexture?Ie=gt.depth:I.isData3DTexture?Ie=Math.floor(gt.depth*Ln):Ie=1,qe=0,Ye=0,Ve=0}J!==null?(nt=J.x,ht=J.y,wt=J.z):(nt=0,ht=0,wt=0);let dt=Fe.convert(W.format),He=Fe.convert(W.type),vt;W.isData3DTexture?(_e.setTexture3D(W,0),vt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(_e.setTexture2DArray(W,0),vt=B.TEXTURE_2D_ARRAY):(_e.setTexture2D(W,0),vt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let at=B.getParameter(B.UNPACK_ROW_LENGTH),pn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ls=B.getParameter(B.UNPACK_SKIP_PIXELS),mn=B.getParameter(B.UNPACK_SKIP_ROWS),go=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,gt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);let Mt=I.isDataArrayTexture||I.isData3DTexture,In=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let Ln=he.get(I),Zt=he.get(W),an=he.get(Ln.__renderTarget),uu=he.get(Zt.__renderTarget);ne.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,uu.__webglFramebuffer);for(let Mr=0;Mr<Ie;Mr++)Mt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.get(I).__webglTexture,q,Ve+Mr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.get(W).__webglTexture,me,wt+Mr)),B.blitFramebuffer(qe,Ye,Ce,Ne,nt,ht,Ce,Ne,B.DEPTH_BUFFER_BIT,B.NEAREST);ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||he.has(I)){let Ln=he.get(I),Zt=he.get(W);ne.bindFramebuffer(B.READ_FRAMEBUFFER,z0),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,V0);for(let an=0;an<Ie;an++)Mt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ln.__webglTexture,q,Ve+an):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ln.__webglTexture,q),In?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Zt.__webglTexture,me,wt+an):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Zt.__webglTexture,me),q!==0?B.blitFramebuffer(qe,Ye,Ce,Ne,nt,ht,Ce,Ne,B.COLOR_BUFFER_BIT,B.NEAREST):In?B.copyTexSubImage3D(vt,me,nt,ht,wt+an,qe,Ye,Ce,Ne):B.copyTexSubImage2D(vt,me,nt,ht,qe,Ye,Ce,Ne);ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else In?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(vt,me,nt,ht,wt,Ce,Ne,Ie,dt,He,gt.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(vt,me,nt,ht,wt,Ce,Ne,Ie,dt,gt.data):B.texSubImage3D(vt,me,nt,ht,wt,Ce,Ne,Ie,dt,He,gt):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,nt,ht,Ce,Ne,dt,He,gt.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,nt,ht,gt.width,gt.height,dt,gt.data):B.texSubImage2D(B.TEXTURE_2D,me,nt,ht,Ce,Ne,dt,He,gt);B.pixelStorei(B.UNPACK_ROW_LENGTH,at),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ls),B.pixelStorei(B.UNPACK_SKIP_ROWS,mn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,go),me===0&&W.generateMipmaps&&B.generateMipmap(vt),ne.unbindTexture()},this.initRenderTarget=function(I){he.get(I).__webglFramebuffer===void 0&&_e.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?_e.setTextureCube(I,0):I.isData3DTexture?_e.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?_e.setTexture2DArray(I,0):_e.setTexture2D(I,0),ne.unbindTexture()},this.resetState=function(){S=0,w=0,C=null,ne.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}});function Fn(n,e,t=[0,0,0]){let i=new ot;return i.name=e,i.position.set(...t),n.add(i),i}function z_(n){let e=new yt({roughness:.55,vertexColors:!0}),t=new yt({roughness:.18,vertexColors:!0}),i=new Wt({vertexColors:!0}),r=new Map;function s(f,d,p,g=!1){let x=g?i:f.name==="Eyes"||f.name==="Far eye"?t:e;r.has(f)||r.set(f,new Map);let m=r.get(f);m.has(x)||m.set(x,{p:[],n:[],c:[],f:[]});let{p:h,n:M,c:b,f:y}=m.get(x),T=h.length/3,{position:S,normal:w}=d.attributes,C=new ie("#"+p);for(let _=0;_<S.count;_++){h.push(S.getX(_),S.getY(_),S.getZ(_));let v=w.getY(_);M.push(w.getX(_),v,w.getZ(_));let A=g?0:Ui(0,.38-v)*.391;b.push(C.r*(1-A),C.g*(1-A),C.b*(1-A*.36)+.02*A)}for(let _ of d.index.array)y.push(_+T);d.dispose()}function o(f,d,p,g,x=0,m=0,h=12,M=!1){let b=n?Ui(6,h-4):h,y=new jo(1,b,Math.ceil(b/2));y.scale(...p).rotateZ(x).rotateY(m).translate(...d),s(f,y,g,M)}function a(f,d,p,g=10,x=!1){n&&(g=Ui(5,g-3));let m=new ft(d.map(([C,_,v])=>Ap([C,_,v])),!1,"catmullrom",.4),h=new ft(d.map(([,,,C,_])=>Ap([C,_??C,0])),!1,"catmullrom",.4),M=new O(0,0,1),b=new O,y=(d.length-1)*(n?1:2),T=[],S=[];for(let C=0;C<=y;C++){let _=C/y,v=m.getTangent(_),A=m.getPoint(_),P=h.getPoint(_);b.crossVectors(M,v).normalize(),M.crossVectors(v,b).normalize();for(let R=0;R<g;R++){let D=Gs*2*R/g,F=A.clone().addScaledVector(b,oa(D)*Ui(.002,P.x)).addScaledVector(M,Un(D)*Ui(.002,P.y));if(T.push(F.x,F.y,F.z),C){let L=(C-1)*g+R,U=(C-1)*g+(R+1)%g;S.push(L,U,L+g,L+g,U,U+g)}}}let w=new tt;w.setAttribute("position",new Ue(T,3)),w.setIndex(S),w.computeVertexNormals(),s(f,w,p,x)}function l(f){let d=[[0,.72],[1.1,.78],[1.46,.97],[1.56,1.1],[1.56,1.22],[1.49,1.3],[1.42,1.33],[1.39,1.54],[1.33,1.77],[1.23,1.98],[1.04,2.2],[.81,2.36],[.5,2.46],[.19,2.5],[0,2.51]];for(let[p,g,x]of[[0,6,"ffb539"],[6,9,"14744b"],[9,14,"2fb94f"]]){let m=d.slice(p,g+1).map(([M,b])=>new Te(M,b)),h=new Zo(m,n?14:24);h.scale(1,1,.8).translate(-.43,0,0),s(f,h,x)}}function c(f,d,p,g=0){let x=new Ds(d.map(([h,M])=>new Te(h,M))),m=new Yo(x,{depth:.078,bevelEnabled:!0,bevelThickness:.045,bevelSize:.046,bevelSegments:2});m.translate(0,0,g-.039),m.setIndex(Array.from({length:m.attributes.position.count},(h,M)=>M)),s(f,m,p)}function u(){for(let[f,d]of r)for(let[p,g]of d){let x=new tt;for(let[m,h]of[["position",g.p],["normal",g.n],["color",g.c]])x.setAttribute(m,new Ue(h,3));x.setIndex(g.f),f.add(new Je(x,p))}r.clear()}return{oval:o,sweep:a,sail:c,shell:l,finish:u}}function Ep(n,e=!1){let[t,i,r,s,o,a]=V_[n],l=n===0,c=n===1,u=n===2,f=n===3,{oval:d,sweep:p,sail:g,shell:x,finish:m}=z_(e),h=new ot;h.name=t;let M=Fn(h,"Chest"),b=u?.88:f?1.19:1.04,y=Fn(M,"Neck",[.49,b,0]),T=Fn(M,"Tail",[-.79,b,0]),S=Fn(T,"Tip",c?[-.91,-.36,.14]:[-1.21,.04,.23]),w=Fn(y,"Head",[u?.97:c?.59:.84,u?.55:c?1.56:f?.97:1.03,.09]),C=Fn(w,"Eyes",[0,.1,0]),_=Fn(C,"Far eye");_.position.set(-.069,0,.067),_.scale.set(.967,1,.967);let v=Fn(w,"Jaw",[.36,-.22,0]),A=Fn(w,"Breath",[1.04,-.24,0]),P;if(u)d(M,[-.36,1.04,0],[1.46,.81,1.02],i,0,0,16),x(M),P=Fn(M,"Sprout",[-.62,2.32,0]),p(P,[[0,0,0,.1],[-.05,.49,.04,.087],[.02,.73,.07,.05]],o),p(P,[[-.02,.46,0,.04],[-.31,.77,.13,.21,.27],[-.82,.91,.18,.26,.35],[-1.26,1,.05,0]],r),p(P,[[-.04,.51,.04,.04],[.19,.89,.05,.2,.22],[.54,1.08,.11,.22,.29],[.85,1.15,.09,0]],"a2eb30"),p(T,[[0,.04,0,.49],[-.63,-.02,.18,.47],[-1.18,-.17,.24,.31],[-1.7,.05,.21,0]],i);else{let U=f?.51:c?.63:.85;d(M,[-.08,b,0],[1.15,U,U*.94],i,.1,0,16),d(M,[.39,b-.24,.02],[.73,U*.73,U*.725],s,.22,0,14),l?(p(T,[[.36,0,0,.42],[-.28,-.03,.15,.41],[-.76,-.29,.22,.29],[-1.11,-.23,.28,.21],[-1.22,.29,.3,.08]],i,12),p(S,[[.04,-.13,0,0],[0,.12,0,.38,.31],[-.1,.52,0,.47,.34],[-.34,.93,0,.32,.25],[-.39,1.35,0,.13],[-.25,1.77,0,0]],"ff680d",12),p(S,[[.16,0,0,0],[.25,.46,0,.26,.22],[.31,.79,0,.13],[.13,1.12,0,0]],"ff7508"),p(S,[[.12,-.05,.12,0],[.065,.19,.23,.27,.18],[-.04,.5,.24,.3,.19],[-.18,.86,.21,.1],[-.28,1.17,.19,0]],"ffde38",12,!0)):c?(p(T,[[.37,.04,0,.49],[-.2,-.12,.16,.44],[-.54,-.33,.18,.29],[-.91,-.36,.14,.17],[-1.11,-.26,.14,0]],i,12),p(S,[[.16,.01,0,0],[-.19,.13,.02,.28,.2],[-.54,.48,.08,.36,.21],[-.75,.94,.08,.24,.13],[-.47,1.39,.05,0]],r,12),p(S,[[.04,.04,0,0],[-.34,-.09,.1,.23,.18],[-.7,-.08,.21,.2,.14],[-1.01,.07,.24,0]],"4edbea")):(p(T,[[.23,0,0,.3],[-.26,-.03,.07,.32],[-.84,-.27,.18,.19],[-1.31,.07,.19,.11]],i),p(S,[[.16,-.2,0,0],[.01,.02,0,.17,.12],[-.17,.37,0,.24,.19],[-.63,.7,0,0]],r))}let R=w.position.y;p(y,[[-.35,-.12,0,.34],[0,0,0,u?.62:f?.44:.52],[.41,R*.49,.03,u?.51:f?.3:.42],[w.position.x,R,.09,.4]],i,12),u||p(y,[[.17,-.38,.04,.11],[.36,.04,.08,.25,.39],[.63,R*.43,.13,.22,.32],[w.position.x+.13,R,.1,.21]],s,12),w.scale.setScalar(u?.94:f?.91:1),d(w,[0,0,0],[.84,.76,.79],i,0,0,18),d(w,[.6,-.093,0],[.51,.29,.54],i,-.035,0,16),d(w,[.71,-.265,0],[.416,.097,.485],"531e40",-.055,0,12),d(v,[.25,-.179,0],[.5,.229,.513],s,-.048,0,14),d(v,[.35,-.037,0],[.35,.086,.348],"f66975",0,0,10),c&&p(w,[[.24,.45,0,.18],[-.05,.76,.11,.26,.23],[-.52,1.05,.2,.32,.26],[-1.08,.93,.27,.28,.17],[-1.61,1.02,.44,0]],r,12);for(let U of vl){let N=V=>V*U,G=U*.74,H=U===1?C:_;d(H,[.486,.006,N(.553)],[.35,.381,.12],"231742",-.09,G,16),d(H,[.495,.012,N(.565)],[.322,.351,.121],"fffbea",-.09,G,16),d(H,[.55,.018,N(.577)],[.257,.305,.12],a,-.09,G,16),d(H,[.584,.06,N(.604)],[.205,.243,.12],"171934",-.09,G,16,!0),d(H,[.584,.183,N(.708)],[.091,.096,.049],"ffffff",0,G,10,!0),d(H,[.708,-.009,N(.63)],[.043,.046,.025],"c5fcff",0,G,8,!0),d(w,[.979,.064,N(.213)],[.072,.042,.056],o,-.5,0,8),l?p(w,[[.03,.27,N(.32),.15],[-.23,.54,N(.49),.277],[-.54,.7,N(.59),.182],[-.64,1.07,N(.68),0]],"ffc24c"):c?p(w,[[-.12,.08,N(.53),.11],[-.37,.13,N(.69),.19,.135],[-.81,.17,N(.83),.26,.124],[-1.28,.49,N(.97),0]],r):u?p(w,[[-.14,.24,N(.32),.11],[-.34,.49,N(.55),.185],[-.55,.76,N(.66),0]],s):p(w,[[.03,.31,N(.37),.16],[-.12,.53,N(.54),.223,.165],[-.38,.91,N(.72),.175,.122],[-.74,1.29,N(.79),0]],r)}let D=[];if(!u)for(let U of vl){let N=Fn(M,"Wing"+U,[U>0?.06:-.11,b+(c?.23:.32),U*(l?.64:.48)]);D.push(N),l?(p(N,[[.12,-.18,0,0],[-.12,.15,.06*U,.26,.14],[-.43,.69,.18*U,.39,.16],[-.74,1.08,.23*U,.23,.11],[-1.25,1.32,.28*U,0]],"ba212a",12),p(N,[[.02,.04,.035*U,0],[-.38,.44,.15*U,.26,.12],[-.79,.48,.22*U,.24,.1],[-1.21,.38,.31*U,0]],"cb2620"),p(N,[[0,-.04,.085*U,0],[-.22,.18,.24*U,.18,.09],[-.52,.58,.37*U,.26,.1],[-.79,.95,.41*U,.085,.06],[-1.12,1.21,.39*U,0]],r)):c?(p(N,[[.19,-.07,0,0],[-.09,.06,.11*U,.246,.19],[-.64,.37,.26*U,.38,.16],[-1.2,.55,.41*U,.263,.13],[-1.64,1,.47*U,0]],"0690d8",12),p(N,[[.16,.01,.09*U,0],[-.13,.09,.27*U,.175,.108],[-.64,.34,.43*U,.26,.127],[-1.08,.49,.56*U,.144,.07],[-1.52,.86,.55*U,0]],"75f9e3",12)):(g(N,[[.12,-.06],[-.12,1.15],[-1.6,1.98],[-1.18,1.19],[-2.04,1.41],[-1.34,.55],[-1.77,.41],[-.68,.04]],o),g(N,[[-.17,.3],[-.34,1.01],[-1.32,1.73],[-.91,1.01],[-1.168,1.075],[-.51,.51],[-.63,.79]],r,U*.11),p(N,[[-.07,.01,.14*U,.04],[-.5,.34,.14*U,.18,.09],[-1.12,.62,.14*U,.16,.08],[-1.6,.98,.14*U,0]],i))}let F=[];for(let U of[!0,!1])for(let N of vl){let G=(U?-.7:.73)-.16*N,H=Fn(h,(U?"Hind":"Front")+N,[G,0,N*(u?.71:l?.46:.36)]);F.push({node:H,x:G,s:N,back:U});let V=u?.397:f?.218:c?.238:U?.34:.414;if(c)p(H,[[.04,1.14,0,.04],[0,.74,.06*N,.24,.21],[-.28,.38,.18*N,.19,.141],[-.6,.08,.24*N,0]],i);else{let ae=U?.08:-.064;if(p(H,[[0,b+.31,0,0],[0,b,0,V],[ae,b*.64,.045*N,V*.93],[.03,.34,.079*N,V*(f?.82:1)],[.08,.178,.09*N,V*1.063],[.104,.059,.09*N,V*.83],[.11,.025,.09*N,0]],i,12),f&&d(H,[.23,.158,.09*N],[.214,.148,.21],o,-.15,0,10),l||u)for(let ce of[-1,1])d(H,[V*1.18,.141,.08*N+ce*V*.42],[V*.444,.149,V*.362],s,-.39,0,8)}}m();function L(U,N,G){let H=2*Gs*G,V=U==="flight"?1:0,ae=U==="walk"?1:0,ce=U==="strike"?Ui(0,Un(Gs*Tp(1,Ui(0,(G-.21)/.78)))):0,fe=U==="strike"?Un(Gs*Tp(1,G/.39)):0,le=Un((c?2.11:u?1.65:2.42)*N),Y=(c?.14+.09*le:.041*le)-.052*ae*oa(H*2)-.076*fe;M.position.set(ce*(u?.12:.22),Y,0),y.rotation.z=.034*le+.19*fe-ce*(u?.1:.19),w.rotation.set(-.29,-1.015+.725*ce+.042*Un(N*1.83),.144+.12*ce+.054*fe,"YXZ"),v.rotation.z=-.013-.014*le-.68*ce,C.scale.y=1-.92*Ui(0,oa(2.09*N+n*.91+1.4))**125,T.rotation.y=.159*Un(2.25*N)+.069*ae*Un(H),T.rotation.z=(c?.1:.056)*le-.074*ce,S.rotation.z=(l?.17:.068)*oa(3.2*N),S.scale.y=l?1+.057*le:1,P&&(P.rotation.z=.071*Un(N*2.2)-.17*ce);for(let[j,ge]of D.entries()){let Ae=vl[j];ge.rotation.set(Ae*((f?.09:.18)+.07*le+V*(.33+.62*Un(H))+.19*ce),Ae*(f?.17:.09),-.042-.046*le+.08*ce)}for(let{node:j,x:ge,s:Ae,back:be}of F){let Oe=H+(Ae>0?Gs:0)+(be?Gs:0),rt=ae*.19*Ui(0,oa(Oe))+V*(.2+.065*Un(H));j.position.x=ge+.22*ae*Un(Oe)+.17*ce*(be?.1:1)-V*.18,j.position.y=rt+(c?Y:0),j.rotation.z=V*-.21+.11*ae*Un(Oe)+(c?.11*le:0),j.scale.y=c?1:1+(Y-rt)*.7}}return L("idle",0,0),{root:h,pose:L,mouth:A}}var Un,oa,Gs,Tp,Ui,vl,Ap,V_,Cp=ct(()=>{Pt();({sin:Un,cos:oa,PI:Gs,min:Tp,max:Ui}=Math),vl=[-1,1],Ap=n=>new O(...n);V_=[["Embertail","fa4821","ffaf1f","ffedac","be2422","17bec1"],["Reedwing","0da6ed","46efde","e4fffa","1456bd","6b50e7"],["Mossback","99d843","daef4e","fff1b4","27874a","ff982b"],["Galespark","9750ed","ffd23c","fbe3ff","522caa","28e5ef"]]});function ca(n,e){let t=Xr(n.length-2,Math.floor(e)),i=e-t,r=n[Qt(0,t-1)],s=n[t],o=n[t+1],a=n[Xr(n.length-1,t+2)];return s.map((l,c)=>{let u=(o[c]-r[c])*.42,f=(a[c]-l)*.42,d=o[c]-l;return l+i*(u+i*(3*d-2*u-f+i*(u+f-2*d)))})}function Fh(){let n=[],e=[],t=[],i=(o,a,l,c)=>{n.push(o,a,l),e.push(c.r,c.g,c.b)};function r(o,a,l,c=!1){let u=n.length/3;a.forEach((d,p)=>{let g=u+p*o;for(let x=0;x<o;x++){if(l(d,x*Xs/o,i),!p)continue;let m=g+x,h=g+(x+1)%o;c?t.push(m-o,m,h,h,h-o,m-o):t.push(m-o,h-o,h,h,m,m-o)}});let f=n.length/3-o;for(let d=1;d<o-1;d++)c?t.push(u,u+d,u+d+1,f,f+d+1,f+d):t.push(u,u+d+1,u+d,f,f+d,f+d+1)}function s(o,a,l,c){let u=new tt;u.setAttribute("position",new Ue(n,3)),u.setAttribute("color",new Ue(e,3)),u.setIndex(t),u.translate(-l[0],-l[1],-l[2]),u.computeVertexNormals();let f=new Je(u,c);return f.name=o,f.position.set(...l),a.add(f),f}return{sweep:r,mesh:s}}function Sl(n,e){return Array.from({length:(n.length-1)*e+1},(t,i)=>i/e)}function q_(n,e,t){let i=[[-1.72,1.74,-1.72,1.7,.024,1.2],[-1.53,2.16,-1.55,1.27,.49,1.2],[-1.17,2.45,-1.25,1.1,.73,1.23],[-.74,2.61,-.81,1.03,.88,1.26],[-.27,2.58,-.36,1.07,.85,1.23],[.16,2.5,.29,1.02,.8,1.22],[.54,2.48,.87,.95,.84,1.21],[.87,2.5,1.48,1.01,.93,1.16],[1.05,2.62,2.05,1.26,.91,1.04],[1.09,2.79,2.45,1.71,.8,.95],[1.08,3.01,2.48,2.3,.68,.89],[1.04,3.32,2.2,2.84,.565,.84],[1.09,3.63,2.13,3.29,.505,.84],[1.24,3.86,2.19,3.67,.47,.84],[1.43,4.02,2.1,3.93,.35,.81],[1.79,4.12,1.84,4.12,.025,.79]],r=e?24:40,s=e?5:8,o=Sl(i,e?2:3),a=[5.2,6.62,7.96,9.13,10.18,11.11,12.01,12.84];for(let c of a)o.push(c-.038,c,c+.075);o.sort((c,u)=>c-u);let l=Fh();return l.sweep(r,o,(c,u,f)=>{let d=Math.round(u/Xs*r),p=Xr(d,r-d),g=ca(i,c)[5],x=p<=s,m=(d>r/2?-1:1)*(x?p*g/s:g+.018+(Wr-g-.018)*(p-s-1)/(r/2-s-1)),h=Bi(m),M=Kt(m),b=$t((c-3)/4)*$t((14-c)/2)*Qt(0,h),[y,T,S,w,C]=ca(i,c-.33*b),_=1,v=aa.clone().lerp(Nh,.18+.2*Qt(0,1-h)*.3);if(x){let P=a.reduce((D,F)=>Xr(D,Ws(c-F)),1),R=$t(1-P/.106)*(.22+.09*Ws(M));_-=R*.046,v.copy(W_).lerp(Ip,R+.1*M*M)}else v.lerp(kh,.17+.23*Qt(0,h)),v.multiplyScalar(1-.14*Pp(-((c-5)**2)/9)*Ws(M));let A=.5+.5*h*_;f(y+(S-y)*A,T+(w-T)*A,C*M*_,v)},!0),l.mesh("Breast and neck",n,[0,1.94,0],t)}function Rp(n,e,t,i,r){let s=t>0,o=e?1.703:-.415,a=e?2.048:1.89,l=(e?.754:.675)*t,c=e?s?1.264:1.613:s?-1.12:-.79,u=e?1.1:.936,f=(e?.969:.874)*t,d=e?s?1.494:1.91:s?-1.245:-.78,p=.327,g=(e?1.014:.963)*t,x=e?1:.92,m=(e?"Front":"Hind")+(s?" R ":" L "),h=i?1:2;function M(L,U){let N=Fh();return N.sweep(i?12:18,Sl(L,h),(G,H,V)=>{let[ae,ce,fe,le,Y,j=0]=ca(L,G),ge=Bi(H),Ae=Kt(H),be=G/(L.length-1),Oe=aa.clone().lerp(kh,.08+.12*Bi((be-.37)*Wr)),rt=U==="arm"?.08+.12*Qt(0,-Ae*t)+.35*$t((be-.62)/.38):.08+.3*$t(1-be*4)+.07*$t((be-.74)*4);Oe.lerp(Nh,rt),V(ae+ge*Qt(.003,le),ce+j*ge,fe+Ae*Qt(.003,Y),Oe)}),N}let b=M(e?[[o-.075,a+.432,l,.014,.014,0],[o-.051,a+.382,l,.21,.19,0],[o-.024,a+.29,l,.389,.349,0],[o-.008,a+.11,l,.485,.44,.024],[o,a-.11,l+t*.034,.527,.466,.044],[o+(c-o)*.247,a-.341,l+t*.081,.495,.42,.068],[o+(c-o)*.743,u+.316,f-t*.062,.397,.37,.071],[c+.016,u+.095,f,.404,.381,.038],[c,u-.061,f,.346,.353,0],[c,u-.22,f,.228,.244,0],[c,u-.299,f,.015,.015,0]]:[[o,a+.507,l,.013,.016,0],[o,a+.448,l,.29,.263,.035],[o,a+.295,l,.525,.407,.094],[o,a+.061,l,.64,.494,.15],[o-.069,a-.226,l+t*.083,.648,.528,.175],[o+(c-o)*.389,a-.52,l+t*.144,.619,.508,.158],[o+(c-o)*.594,u+.213,f+t*.048,.516,.452,.156],[c+.181,u+.042,f+t*.027,.408,.388,.104],[c+.108,u-.128,f+t*.011,.283,.284,.053],[c,u-.216,f,.013,.014,0]],"arm").mesh(m+"upper",n,[o,a,l],r),y=d-(e?.115:.089),T=M([[c,u+.32,f,.015,.013,0],[c,u+.264,f,.2*x,.2*x,0],[c,u+.156,f,.343*x,.333*x,0],[c,u-.005,f,.391*x,.391*x,0],[c+(y-c)*.265,u-.148,f+(g-f)*.32,.411*x,.407*x,0],[c+(y-c)*.706,p+.263,f+(g-f)*.712,.407*x,.395*x,0],[y,p+.091,g,.394*x,.409*x,0],[y,p-.044,g,.371*x,.372*x,0],[y,p-.162,g,.305*x,.322*x,0],[y,p-.216,g,.012,.012,0]],"shin").mesh(m+"shank",b,[c,u,f],r);T.position.sub(b.position);let S=Fh(),w=[[-.052,.603,.015,.017],[-.049,.573,.241,.294],[-.011,.508,.418,.432],[.019,.407,.501,.508],[.051,.274,.558,.596],[.074,.151,.584,.631],[.074,.061,.556,.612],[.066,.013,.506,.553],[.064,.007,.13,.133]];S.sweep(i?24:44,Sl(w,h),(L,U,N)=>{let[G,H,V,ae]=ca(w,L),ce=Kt(U),fe=Bi(U),le=Pp(-(((Ws(ce)-.351)/.111)**2))*$t(fe*2)*$t((L-1)*.71)*$t((7.9-L)/2.4),Y=aa.clone().lerp(Nh,.11+le*.84+.39*$t((L-5)/2));Y.lerp(kh,.09*(1-le)),N(d+(G+V*fe-.129*le)*x,H*x*(1-.235*le),g+ae*ce*x,Y)});let C=[[.004,.323,.01,.012],[.01,.294,.089,.086],[.022,.236,.148,.122],[.056,.163,.173,.139],[.112,.091,.165,.121],[.181,.034,.126,.076],[.237,.008,.076,.039],[.251,.005,.009,.007]];for(let L of[-1,0,1])S.sweep(i?8:12,Sl(C,h),(U,N,G)=>{let[H,V,ae,ce]=ca(C,U),fe=L?1.075:1.211,le=(H+ae*Bi(N))*fe,Y=X_.clone().lerp(Ip,.06+.38*$t(-Bi(N))+.17*$t((U-4)/2));G(d+x*((L?.348:.484)+le),V*x*fe-52e-5,g+x*(L*(.377+.206*le)+ce*Kt(N)*fe),Y)});let _=S.mesh(m+"paw",T,[d,p,g],r);_.position.sub(new O(c,u,f)),_.rotation.order="ZYX",_.rotation.y=-(e?.311:.384)*t;let v=new O(0,1,0);for(let L of[b,T,_]){let{normal:U,position:N,color:G}=L.geometry.attributes,H=new O,V=new O,ae=new O,ce=new ie,fe=L===b?[o,a,l]:L===T?[c,u,f]:[d,p,g];for(let le=0;le<N.count;le++){H.fromBufferAttribute(N,le),L===_&&H.applyAxisAngle(v,_.rotation.y);let Y=H.x+fe[0],j=H.y+fe[1],ge=H.z+fe[2];V.fromBufferAttribute(U,le),ce.fromBufferAttribute(G,le);let Ae=$t(1-Qt(0,Ws(j-u)-.11)/.28),be=$t(1-Qt(0,Ws(j-p-.054)-.068)/.195);if(Ae>0&&(ae.set(Y-c,e?-.061:-(Y-c)*.32,ge-f).normalize(),V.lerp(ae,Ae*.983).normalize(),ce.lerp(aa,Ae*.93)),be>0&&G.getY(le)<.4){let Oe=be*$t((.496-(Y-d))/.29);ae.set(Y-y,.065+Qt(0,Y-y-.14)*.55,ge-g).normalize(),L===_&&ae.applyAxisAngle(v,-_.rotation.y),V.lerp(ae,Oe*.99).normalize(),ce.lerp(aa,Oe*.934)}U.setXYZ(le,V.x,V.y,V.z),G.setXYZ(le,ce.r,ce.g,ce.b)}}let A=Dh(c-o,u-a),P=Dh(d-c,p-u),R=Ml(u-a,c-o),D=Ml(p-u,d-c);function F(L,U,N){let G=(N+(s?0:.5)+(e?0:.5))*Xs,H=Kt(G),V=0,ae=0,ce=0,fe=0;L==="walk"?(V=-.307*Bi(G),ae=.241*Qt(0,H)**1.6,ce=-.23*Qt(0,H)**2*Bi(G),fe=.027*Kt(G*2)):L==="flight"?(V=e?-.34:-.46,ae=(e?.55:.49)+.068*Kt(G),ce=-.53+.092*H):L==="strike"?(fe=-.109*Kt(Wr*N)**2,e&&s&&(ae=.23*Kt(Wr*N)**4,V=.204*Kt(Wr*N)**4)):fe=(e?.021:.009)*Kt(U*Xs/3);let le=d+V-o,Y=A+P-.006;b.position.y=Xr(a+fe,p+ae+Math.sqrt(Qt(.01,Y*Y-le*le)));let j=p+ae-b.position.y,ge=Dh(le,j),Ae=Ml(j,le)-H_(Qt(-1,Xr(1,(A**2+ge**2-P**2)/(2*A*ge)))),be=Ml(j-A*Kt(Ae),le-A*Bi(Ae));b.rotation.z=Ae-R,T.rotation.z=be-D-b.rotation.z,_.rotation.z=ce-(be-D)}return F}function Lp(n,e){let t=new yt({vertexColors:!0,roughness:.61,side:it}),i=q_(n,e,t),r=[-1,1].flatMap(o=>[Rp(n,!0,o,e,t),Rp(n,!1,o,e,t)]),s=new Nt;return s.name="Neck joint",s.position.set(1.69,3.55-1.94,0),i.add(s),{anchor:s,pose(o,a,l){let c=Kt(a*Xs/3),u=o==="strike"?Kt(Wr*l)**2:0,f=o==="idle"?c:0;i.scale.set(1+.003*f,1+.01*f-.013*u,1+.016*f),i.position.y=1.94-.057*u+(o==="walk"?.027*Kt(l*Xs*2):0);for(let d of r)d(o,a,l)}}}var Kt,Bi,Wr,Xr,Qt,Ws,Pp,Dh,Ml,H_,Xs,G_,$t,aa,kh,Nh,W_,Ip,X_,Dp=ct(()=>{Pt();({sin:Kt,cos:Bi,PI:Wr,min:Xr,max:Qt,abs:Ws,exp:Pp,hypot:Dh,atan2:Ml,acos:H_}=Math),Xs=Wr*2,G_=n=>Qt(0,Xr(1,n)),$t=n=>(n=G_(n),n*n*(3-2*n)),aa=new ie(14434352),kh=new ie(15882547),Nh=new ie(11413296),W_=new ie(16764551),Ip=new ie(14583614),X_=new ie(16770220)});function Z_(n){let e=[],t=[],i=[],r=(x,m)=>{let h=e.length/3;return e.push(x.x-Ys[0],x.y-Ys[1],x.z-Ys[2]),t.push(m.r,m.g,m.b),h};function s(x,m,h,M){i.push(x,m,h,x,h,M)}function o(x,m,h,M=!1){let b=new O(0,0,1),y=0;for(let T=0;T<x.length;T++){let S=(x[T+1]||x[T]).clone().sub(x[T-1]||x[T]).normalize(),w=new O().crossVectors(b,S).normalize();b.crossVectors(S,w).normalize();let C=m[T],_=e.length/3;for(let v=0;v<h;v++){let A=2*qs*v/h,P=w.clone().multiplyScalar(zh(A)).addScaledVector(b,xi(A)),R=x[T].clone().addScaledVector(P,C),D=Math.max(0,P.y*.78+P.z*.62),F=gi.red.clone().lerp(gi.rim,M?.04:Math.max(0,.33-P.y*.46));if(F.lerp(gi.sun,Qn(D,2)*.49),M&&F.lerp(gi.accent,.58*Qn(T/(x.length-1),1.25)),r(R,F),T){let L=(v+1)%h;s(y+v,y+L,_+L,_+v)}}if(!T||T===x.length-1){let v=r(x[T],gi.red);for(let A=0;A<h;A++){let P=_+A,R=_+(A+1)%h;T?i.push(v,P,R):i.push(v,R,P)}}y=_}}function a(x,m,h,M,b){let y=n?11:20,T=b===2?n?4:7:n?9:15,S=[];for(let _ of[1,-1]){let v=[];for(let A=0;A<=y;A++){let P=[],R=.052+.948*(A/y),D=x(R),F=m(R);for(let L=0;L<=T;L++){let U=L/T,N=4*U*(1-U),G=h*N*R*R*R,H=D.clone().lerp(F,U);H.y+=G,H.z+=M*N*R*(1.36-R)+_*(.006+.016*N*xi(qs*R));let V=b===0?1:b===1?.93:.56,ae=(1-Qn(1-U,6)*.78)*(1-Qn(U,7)*.56),ce=V*ae,fe=gi.rim.clone().lerp(gi.rose,.23+.76*ce);if(fe.lerp(gi.glow,Math.min(1,ce*Qn(R,1.12)*1.4)),fe.lerp(gi.haze,Math.min(1,V*Qn(R,4))*.92),fe.lerp(gi.gold,V*Qn(R,19)*.9),fe.multiplyScalar(1+.82*V*Qn(R,1.42)+.3*N*R),_<0&&fe.multiplyScalar(.91),P.push(r(H,fe)),A&&L){let le=v[A-1];_===1?s(le[L-1],P[L-1],P[L],le[L]):s(le[L-1],le[L],P[L],P[L-1])}}v.push(P)}S.push(v)}let[w,C]=S;for(let _=0;_<T;_++)s(w[y][_+1],w[y][_],C[y][_],C[y][_+1]),s(w[0][_],w[0][_+1],C[0][_+1],C[0][_]);for(let _=0;_<y;_++)s(w[_+1][0],w[_][0],C[_][0],C[_+1][0]),s(w[_][T],w[_+1][T],C[_+1][T],C[_][T])}a(Uh,Bh,.403,.26,0),a(Bh,kp,.297,.228,1),a(kp,Oh,.052,.144,2);let l=n?12:21,c=[],u=[];for(let x=l;x>=1;x--){let m=x/l,h=.88*m+.12;c.push(Oh(h)),u.push(.139+.066*h*h)}let f=new Lr(Oh(.12),Bn([.699,3.674,1.016]),Bn([.645,3.597,1.033]),Uh(.118)),d=n?8:14;for(let x=0;x<=d;x++)c.push(f.getPoint(x/d)),u.push(.139-.009*x/d+.004*xi(qs*x/d));for(let x=1;x<=l;x++){let m=.118+.882*x/l;c.push(Uh(m)),u.push(.008+.137*Qn(1-m,.77))}o(c,u,n?9:16);let p=Array.from({length:l+1},(x,m)=>m/l);o(p.map(Bh),p.map(x=>.01+.05*Qn(1-x,.8)),n?6:10,!0);let g=new tt;return g.setAttribute("position",new Ue(e,3)),g.setAttribute("color",new Ue(t,3)),g.setIndex(i),g.computeVertexNormals(),g}function Np(n,e=!1){let t=Z_(e),i=new yt({vertexColors:!0,side:it,roughness:.57}),r=[1,-1].map(o=>{let a=o>0?t:t.clone().scale(1,1,-1);if(o<0){let c=a.index.array;for(let u=0;u<c.length;u+=3){let f=c[u];c[u]=c[u+1],c[u+1]=f}}let l=new Je(a,i);return l.name=o>0?"Right wing":"Left wing",l.position.set(Ys[0],Ys[1],o*Ys[2]),n.add(l),l});function s(o,a,l){let c=2*qs*l,u=0,f=0,d=0;if(o==="flight")u=.82+.09*zh(c),f=.155+.655*xi(c-.3),d=-.17+.1*zh(c+.38);else if(o==="strike"){let p=Qn(xi(qs*l),2);u=.54*p,f=p*(.18+.34*xi(c-2.4)),d=-.11*p}else if(o==="walk")u=.042+.026*xi(2*c),f=.066*xi(2*c-.3),d=.035*xi(2*c);else{let p=xi(a*2*qs/3);u=.028*p,f=.041*p,d=-.022*p}r.forEach((p,g)=>{let x=g?-1:1;p.rotation.set(x*f,x*u,d,"XYZ")})}return{pose:s}}var qs,xi,zh,Qn,Bn,Vh,Ys,wl,Uh,Bh,kp,Y_,Oh,gi,Fp=ct(()=>{Pt();({PI:qs,sin:xi,cos:zh,pow:Qn}=Math),Bn=n=>new O(...n),Vh=(n,e,t,i)=>{let r=new Lr(Bn(n),Bn(e),Bn(t),Bn(i));return s=>r.getPoint(s)},Ys=[1.08,2.24,.68],wl=[.65,3.58,1.02],Uh=Vh(wl,[-.13,3.62,1.19],[-1.55,2.9,1.44],[-1.71,1.925,1.32]),Bh=Vh(wl,[.13,3.2,1.26],[-.38,2.39,1.39],[-.47,1.76,1.27]),kp=Vh(wl,[.46,3.14,1.02],[.34,2.4,1.04],[.69,2,.92]),Y_=new ft([Bn(wl),Bn([.527,3.25,1.025]),Bn([.535,2.89,1]),Bn([.622,2.73,.96]),Bn([1.075,2.45,.795]),Bn([1.236,2.085,.476])],!1,"catmullrom",.4),Oh=n=>Y_.getPoint(n),gi={red:new ie("#bd2e33"),sun:new ie("#f45d36"),rim:new ie("#851e2e"),rose:new ie("#db482b"),accent:new ie("#f57436"),glow:new ie("#ffb23e"),haze:new ie("#ffcc66"),gold:new ie("#ffdf86")}});function Hh(n,e){let t=cr(n.length-2,Math.floor(e)),i=e-t;return n[t].map((r,s)=>{let o=n[yi(0,t-1)][s],a=n[t+1][s],l=n[cr(n.length-1,t+2)][s];return r+i*.5*(a-o+i*(2*o-5*r+4*a-l+i*(3*(r-a)+l-o)))})}function Gh(n,e,t,i,r){let s=new tt,o=[],a=[],l=[];for(let u=0;u<=e;u++)for(let f=0;f<t;f++){let[d,p]=r(u/e,f);if(o.push(d.x,d.y,d.z),a.push(p.r,p.g,p.b),u){let g=(u-1)*t+f,x=(u-1)*t+(f+1)%t;l.push(g,x,g+t,x,x+t,g+t)}}for(let u of[0,e*t]){let f=o.length/3,d=new O,p=new O;for(let g=0;g<t;g++){d.add(new O().fromArray(o,(u+g)*3)),p.add(new O().fromArray(a,(u+g)*3));let x=u+g,m=u+(g+1)%t;u?l.push(f,x,m):l.push(f,m,x)}o.push(...d.divideScalar(t).toArray()),a.push(...p.divideScalar(t).toArray())}s.setAttribute("position",new Ue(o,3)),s.setAttribute("color",new Ue(a,3)),s.setIndex(l),s.computeVertexNormals();let c=new Je(s,i);return c.name=n,c}function Bp(n,e=!1){let t=new yt({vertexColors:!0,roughness:.63,side:it}),i=new Wt({vertexColors:!0,side:it,toneMapped:!1}),r=new ot;r.name="Tail swivel",r.position.set(-1.21,1.68,0),n.add(r);let s=e?16:26,o=e?5:8,a=new ft(Wh.map(y=>new O(y[0],y[1],y[2])),!1,"catmullrom",.5),l=Gh("Tapered tail",e?24:44,s,t,(y,T)=>{let S=a.getTangent(y),w=a.getPoint(y).sub(r.position),C=new O(-S.y*ei((y-.228)/.133),S.x,0).normalize(),_=S.clone().cross(C).normalize(),[,,,v,A,P]=Hh(Wh,y*(Wh.length-1)),R=yi(.04,P),D=e?.063:.029,F=T<=o,L=F?-R+2*R*T/o:R+D+(2*ar-2*(R+D))*(T-o-1)/(s-o-2);w.addScaledVector(C,la(L)*v).addScaledVector(_,ln(L)*A);let U=F?On(16764551).lerp(On(15898450),ei(y*.9)):On(14434352).lerp(On(11543345),ei((y-.38)*2.8));return F||(U.lerp(On(16535594),ei((y-.775)*5)),U.multiplyScalar(1-.16*yi(0,-la(L))*ei(1-y*2))),F&&y>.72&&U.lerp(On(12396072),ei((y-.72)*8)),[w,U]});r.add(l);let c=new ot;c.name="Wick",c.position.set(-2.488,2.806,.272).sub(r.position),r.add(c);let u=new ot;u.name="Living ember",c.add(u);let f=new Nt;f.name="Ember centre",f.position.y=.897,u.add(f);let d=e?15:26,p=e?[0,3,4,6,7,8,9,10,11,12,15]:[0,5,6,9,10,13,16,17,20,21,26],g=[16744996,16734992,16753438,16765507,16774787,16777130,16772708,16763191,16758309,16747284,16735254].map(On),x=Gh("Flame",e?25:45,d*2,i,(y,T)=>{let[S,w,C,_,v,A,P,R,D]=Hh(Up,y*(Up.length-1)),F=yi(.3,C-w),L=be=>J_(1-2*ei((be-w)/F)),U=T<=d?1:-1,N=T<=d?T:2*d-T,G=yi(.18,cr(ar-.7,L(_))),H=cr(ar-.18,yi(G+.48,L(v))),V=cr(H-.21,yi(G+.104,L(A))),ae=yi(V+.11,cr(H-.1,L(P))),ce=[0,G-.045,G,V-.04,V,(V+ae)/2,ae,ae+.04,H,H+.04,ar],fe=p.findIndex((be,Oe)=>Oe>0&&be>=N),le=(N-p[fe-1])/(p[fe]-p[fe-1]),Y=ce[fe-1]+le*(ce[fe]-ce[fe-1]),j=g[fe-1].clone().lerp(g[fe],le),ge=ei(1-cr(Y,ar-Y)/.44)**2;return j.lerp(On(16761143),ge*ei((161-S)/50)*.66),j.lerp(On(16271380),ei((S-114)/50)),j.lerp(On(16756780),.41*ei((S-133)/30)*ge),[new O((w+F*(1-la(Y))*.5)/100,S/100,(D+U*ln(Y)*yi(.2,R))/100),j]});u.add(x);function m(y,T,S,w){let C=new ot;C.position.set(S,w,0),u.add(C);let _=e?9:14,v=new ft(T.map(P=>new O(P[0],P[1],P[2])),!1,"catmullrom",.5),A=Gh(y,e?10:16,_,i,(P,R)=>{let D=v.getTangent(P),F=v.getPoint(P).multiplyScalar(.01).sub(C.position),L=new O(-D.y,D.x,0).normalize(),U=D.clone().cross(L).normalize(),N=2*ar*R/_,G=Hh(T,P*(T.length-1))[3]/100;F.addScaledVector(L,la(N)*G).addScaledVector(U,ln(N)*G*.84);let H=On(16738580).lerp(On(16748819),.5-.45*la(N));return[F,H]});return C.add(A),C}let h=m("Split flame",[[-11,84,-7,20],[-10,105,-8,17],[-19,116,-9,10],[-33,119,-10,6],[-42,114,-10,3],[-45,106,-10,.2]],-.05,.88),M=m("Ember curl",[[17,32,2,16],[37,28,4,13],[48,35,5,7],[52,40,5,3],[50,48,4,.2]],.2,.32);function b(y,T,S){let w=S*2*ar,C=y==="walk",_=y==="flight",A=y==="strike"?ln(S*ar)**2:0,P=(C?.195:_?.118:.102)*ln(w);r.rotation.set(.056*ln(w),P,-.05*ln(w)+(_?.112:0)+.094*A),c.rotation.set(-.074*ln(w),.598+.147*ln(w*2),-.081*ln(w*2)+.06*A);let R=.058*ln(w*3)+.021*ln(w*5);u.scale.set(1-R*.65+A*.12,1+R+A*.14,1+R*.4),h.rotation.z=.126*ln(w*3),M.rotation.z=.111*ln(w*2)}return b("idle",0,0),{pose:b,fire:f}}var ln,la,ar,yi,cr,J_,ei,On,Wh,Up,Op=ct(()=>{Pt();({sin:ln,cos:la,PI:ar,max:yi,min:cr,acos:J_}=Math),ei=n=>cr(1,yi(0,n)),On=n=>new ie(n);Wh=[[-.68,1.84,0,.69,.78,1.27],[-.99,1.8,0,.74,.838,1.25],[-1.25,1.698,0,.682,.754,1.205],[-1.73,1.4,0,.465,.566,1.152],[-2.13,1.304,.062,.397,.448,1.108],[-2.49,1.369,.152,.394,.413,1.02],[-2.79,1.592,.193,.354,.359,.962],[-2.973,1.938,.209,.302,.312,.86],[-3.029,2.253,.216,.231,.251,.648],[-2.99,2.459,.23,.184,.199,.455],[-2.886,2.635,.26,.145,.156,.268],[-2.689,2.819,.303,.115,.121,.102],[-2.467,2.953,.392,.072,.078,.042],[-2.347,3.135,.489,.005,.005,.042]],Up=[[2,-12,-11,-11.9,-11.3,-11.7,-11.4,.5,-3],[10,-12,15,-3,11,0,5,10,-2],[19,-14,36,-6,24,3,14,18,-3],[31,-20,49,1,29,8,22,26,-1],[44,-45,45,-13,25,-1,23,32,-4],[59,-53,42,-29,17,-8,16,39,-8],[69,-54,62,-33,26,-13,17,43,-9],[83,-50,81,-32,59,-12,30,47,-9],[99,-37,93,-26,72,-3,60,47,-5],[111,-21,95,-16,73,24,62,43,1],[120,12,93,17,69,37,55,39,6],[128,26,90,29,62,44,53,35,9],[141,21,83,29,51,43,46,30,11],[153,5,71,15,35,29,31,25,12],[164,-2,53,5,18,11,13,20,13],[175,-1,26,3,8,5,6,12,12],[187,7,15,9,12,10,11,5,9],[197,20,21,20.2,20.7,20.4,20.5,.5,6]]});function Xp(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[vi(0,t-1)],r=n[t],s=n[t+1],o=n[Wp(n.length-1,t+2)],a=s[0]-r[0],l=bi((e-r[0])/a),c=1-l;return r.map((u,f)=>u*c*c*(1+2*l)+s[f]*l*l*(3-2*l)+a*l*c*(c*(s[f]-i[f])/(s[0]-i[0])-l*(o[f]-u)/(o[0]-r[0])))}function Zs(n,e,t,i=!1,r=!1){let s=[],o=[],a=[],l=ua(t);function c(d,p,g,x=1,m=!1){let h=s.length/3,M=m?d:d+1;for(let b=0;b<=p;b++)for(let y=0;y<M;y++){let[T,S]=g(y/d,b/p);if(s.push(...T.sub(l).toArray()),o.push(...S.toArray()),b<p&&y<d){let w=h+b*M+y,C=h+b*M+(y+1)%M;x>0?a.push(w,C,w+M,C,C+M,w+M):a.push(w,w+M,C,C,w+M,C+M)}}}function u(d,p,g,x=14,m=16,h=1,M=!1){let b=new ft(d.map(([v,A,P])=>new O(v,A,P*h)),!1,"catmullrom",.45),y=new ft(d.map(([,,,v,A])=>new O(v,A??v,0)),!1,"catmullrom",.45),T=new O(0,0,1),S=new O,w,C,_;c(x,m,(v,A)=>{v||(w=b.getTangent(A),C=b.getPoint(A),_=y.getPoint(A),S.crossVectors(T,w).normalize(),T.crossVectors(w,S).normalize());let P=M?1-.018*qr(vi(0,_i((A+.03)*en*9)),12):1,R=C.clone().addScaledVector(S,vi(5e-4,_.x)*_i(v*en*2)*P).addScaledVector(T,vi(5e-4,_.y)*un(v*en*2)*P),D=ti(p).lerp(ti(g),A).multiplyScalar(P<.99?.88:1);return[R,D]},1,!0)}function f(){let d=new tt;d.setAttribute("position",new Ue(s,3)),d.setAttribute("color",new Ue(o,3)),d.setIndex(a),d.computeVertexNormals();let p=i?new Wt({vertexColors:!0,side:it}):new yt({vertexColors:!0,side:it,roughness:r?.26:.64}),g=new Je(d,p);return g.name=e,n.add(g),g}return{sweep:u,sheet:c,finish:f}}function Hp(n,e){let[,t,i,r]=Xp(qp,n),s=bi(2*(e-i)/(t-i)-1,-1,1);return r*qr(vi(0,1-qr(Gp(s),2.4)),1/2.4)}function Yp(n,e=!1){let t=new ot;t.name="Head",n.add(t);let i=[1.69,3.55,0],r=[1.91,3.685,0],s=Zs(t,"Crown and muzzle",i),o=new ot;o.name="Jaw",t.add(o),o.position.copy(ua(r).sub(ua(i)));let a=Zs(o,"Chin",r),l=Zs(t,"Mouth and teeth",i),c=Zs(t,"Crests and horns",i),u=h=>e?Math.ceil(h*.61):h;function f(h,M,b,y,T){h.sheet(u(36),u(52),(S,w)=>{let C=lr(M[0][0],M.at(-1)[0],(1-_i(w*en))*.5),[,_,v,A]=Xp(M,C),P=2*en*S,R=lr(v,_,.5+Vp(un(P),2/2.4)*.5),D=A*Vp(_i(P),2/2.4),F=ti(b).lerp(ti(y),.5+.5*un(P));if(T){let L=Math.exp(-(((C-2.48)*4.5)**2+((R-4.066)*5.6)**2));F.multiplyScalar(1-.44*L)}return[new O(C,R,D),F]},-1,!0)}f(s,qp,"c73323","ef4a2b",!0),f(a,j_,"ffcf8c","ffe2a8",!1),f(l,[[1.92,3.75,3.73,.32],[2.15,3.785,3.625,.585],[2.44,3.711,3.49,.482],[2.76,3.641,3.385,.353],[2.945,3.61,3.322,.255],[3.067,3.566,3.39,.104],[3.095,3.489,3.489,1e-5]],"8c3027","300f1c",!1);for(let h of zp){let M=(b,y,T,S,w=12,C=14,_=!1)=>b.sweep(y,T,S,u(w),u(C),h,_);M(c,[[1.898,4.27,.36,.264],[1.76,4.42,.51,.248],[1.55,4.51,.648,.195],[1.28,4.575,.793,.142],[1.068,4.759,.875,.096],[.977,4.967,.862,.024],[.976,4.995,.857,0]],"e5944b","fff2b9",19,42,!0),M(c,[[1.948,4.243,.343,.167],[1.69,4.203,.485,.252,.203],[1.384,4.231,.634,.166,.148],[1.031,4.109,.819,.02,.019],[1,4.101,.83,0]],"b8202b","f24a27"),M(c,[[2.062,4.077,.483,.171],[1.829,4.047,.61,.199,.15],[1.56,4.112,.731,.137,.1],[1.388,4.2,.844,0]],"bf2424","ff6732"),M(c,[[1.9,3.964,.399,.197],[1.66,3.907,.518,.203,.17],[1.41,3.766,.617,.133,.102],[1.267,3.544,.739,0]],"ae1724","e54425"),M(c,[[1.737,3.904,.363,.193],[1.556,3.703,.459,.172,.153],[1.506,3.477,.513,.081,.11],[1.54,3.3,.548,0]],"9e1c26","e94422"),M(c,[[2.18,4.301,.08,.084],[1.901,4.516,.171,.172,.164],[1.639,4.716,.247,.092,.095],[1.36,4.789,.285,0]],"b62224","a7202d"),M(c,[[2.695,4.042,.376,.006],[2.616,4.149,.465,.086,.082],[2.454,4.29,.568,.101,.117],[2.202,4.401,.623,.092,.073],[2.002,4.383,.662,.012]],"f47219","ffb135",16,20),M(c,[[2.51,4.267,.548,.047],[2.32,4.412,.551,.082],[2.064,4.544,.569,.001]],"f67218","fc9320"),M(l,[[2.647,3.666,.412,.046],[2.65,3.585,.423,.048],[2.68,3.486,.423,.002]],"ffdb8c","fff7cd",10,7),s.sheet(u(22),u(5),(b,y)=>{let T=3.041+.062*y*_i(2*b*en),S=3.746-.048*y*_i(2*b*en)+.032*y*un(2*b*en);return[new O(T,S,h*(Hp(T,S)+.008)),ti("481621").lerp(ti("9d3022"),y*y)]},h,!0)}c.sweep([[2.44,4.283,0,.02],[2.31,4.421,0,.152,.21],[2.08,4.603,0,.149,.177],[1.929,4.739,0,.092],[1.756,4.854,0,0]],"ca3026","b8232c",u(14),u(14)),s.finish(),a.finish(),c.finish(),l.finish();let p=Zs(o,"Tongue",r);f(p,[[1.855,3.71,3.69,.01],[2.22,3.788,3.51,.518],[2.53,3.624,3.459,.487],[2.737,3.538,3.386,.39],[2.98,3.422,3.35,.251],[3.033,3.372,3.368,.001]],"631d1b","b7332d",!1),p.finish();let g=[];for(let h of zp){let w=function(C,_,v,A,P,R,D){y.sheet(u(P>=5?13:25),u(P>=5?4:10),(F,L)=>{let U=(F-.5)*en,N=C+v*un(U),[G,H]=T(N),V=lr(G,H,.056),ae=lr(G,H,.856),ce=A*vi(.001,_i(U)),fe=lr(bi(_-ce,V,ae),bi(_+ce,V,ae),L);return[S(N,fe,P),ti(R).lerp(ti(D),bi(.5+.5*(fe-_)/A))]},h)},M=new ot;M.name=h>0?"Left eyelid":"Right eyelid";let b=[2.45,4.08,.58*h];M.position.copy(ua(b).sub(ua(i))),t.add(M),g.push(M);let y=Zs(M,"Amber iris "+h,b,!0),T=C=>{let _=bi((C-2.156)/.541),v=qr(vi(1e-5,un(en*_)),.658),A=4.213-.218*_;return[A-.218*v,A+.132*v]},S=(C,_,v)=>{let[A,P]=T(C),R=bi((_-A)/(P-A)),D=.046*qr(vi(0,un(en*(C-2.156)/.541)),.64)*un(en*R);return new O(C,_,h*(Hp(C,_)+.009+D+v*.0046))};for(let C of[0,1])y.sheet(u(30),u(8),(_,v)=>{let A=2.156+.541*lr(.078*C,1-.041*C,_),[P,R]=T(A),D=lr(P,R,lr(.044*C,1-.134*C,v));return[S(A,D,C),C?ti("fff8cd").lerp(ti("efb878"),v**3):ti("3e1014")]},h);w(2.494,4.039,.16,.196,2,"7c2c0a","4d1607"),w(2.494,4.039,.144,.177,3,"ffc434","a33a07"),w(2.505,4.065,.087,.129,4,"461304","210d0a"),w(2.483,4.109,.024,.029,5,"fffbe3","ffffff"),w(2.557,3.976,.012,.013,5,"ffdd76","ffea98"),y.finish()}t.traverse(h=>{if(!(h instanceof Je))return;let M=h.geometry.attributes.position;for(let b=0;b<M.count;b++){let y=M.getX(b),T=y+(h.parent===o?r[0]:h.parent===t?i[0]:2.45);M.setX(b,y-.145*bi((T-2.699)/.51))}h.geometry.computeVertexNormals()});let x=new Nt;x.name="Breath socket",x.position.set(3.022-i[0],3.403-i[1],0),t.add(x);function m(h,M,b){let y=en*2*b,T=un(y),S=h==="flight",w=h==="walk",C=h==="strike",_=C?un(en*bi(b/.46))**2:0,v=C?un(en*bi((b-.24)/.73))**2:0;t.rotation.set(0,-.206+.175*v+(w?.041*un(y):S?.017*un(y):.028*T),.027*T+(w?.051*un(2*y):0)+(S?.069*_i(y):0)+.18*_-.07*v,"YXZ"),o.rotation.z=-.006*(1-_i(y))-.278*v-.023*_,x.position.y=3.403-i[1]-.095*v;let A=h==="idle"?qr(vi(0,_i(y-4.72)),130):0;for(let P of g)P.scale.y=1-.99*A}return{pose:m,mouth:x}}var _i,un,en,Gp,vi,Wp,qr,ES,ti,bi,lr,ua,zp,qp,j_,Vp,Zp=ct(()=>{Pt();({cos:_i,sin:un,PI:en,abs:Gp,max:vi,min:Wp,pow:qr,sqrt:ES}=Math),ti=n=>new ie("#"+n),bi=(n,e=0,t=1)=>Wp(t,vi(e,n)),lr=(n,e,t)=>n+(e-n)*t,ua=n=>new O(...n),zp=[1,-1];qp=[[1.17,4.016,4.009,.003],[1.27,4.3,3.75,.3],[1.53,4.52,3.49,.562],[1.81,4.64,3.47,.68],[2.06,4.67,3.57,.729],[2.29,4.6,3.624,.706],[2.49,4.46,3.548,.638],[2.66,4.2,3.493,.54],[2.765,3.978,3.47,.481],[2.92,3.935,3.445,.457],[3.085,3.864,3.441,.363],[3.168,3.78,3.493,.237],[3.205,3.635,3.635,1e-5]],j_=[[1.55,3.667,3.648,.01],[1.73,3.91,3.45,.543],[1.96,3.88,3.364,.694],[2.16,3.836,3.336,.712],[2.4,3.674,3.281,.643],[2.74,3.504,3.208,.495],[2.96,3.416,3.206,.354],[3.06,3.401,3.233,.227],[3.113,3.328,3.328,1e-5]],Vp=(n,e)=>Math.sign(n)*qr(Gp(n),e)});function Jp(n=!1){let e=new ot;e.name="Embertail";let t=Lp(e,n),i=Np(e,n),r=Bp(e,n),s=new ot;s.name="Neck",e.add(s);let o=Yp(s,n);function a(l,c,u){t.pose(l,c,u),t.anchor.parent.updateMatrix(),s.position.copy(t.anchor.position).applyMatrix4(t.anchor.parent.matrix),s.rotation.set(0,0,0),o.pose(l,c,u),i.pose(l,c,u),r.pose(l,c,u)}return a("idle",0,0),{root:e,pose:a,mouth:o.mouth,fire:r.fire}}var jp=ct(()=>{Pt();Dp();Fp();Op();Zp()});function $p(n){let{trigger:e,amount:t}=qh(n).passive;return $_[e](t)}var _t,Xh,qh,$_,Yh=ct(()=>{_t=(n,e,t,i,r,s,o,a)=>({role:n,hp:e,atk:t,hpStep:i,atkStep:r,passive:{name:s,trigger:o,amount:a}}),Xh={enemy:{healthBase:120,powerBase:25,healthWeight:.68,powerWeight:.66},roles:{Bruiser:"Trade blows and stay in the fight.",Tank:"Switch in to absorb dangerous hits.",Assassin:"Pick a target and finish it before it strikes back.",Healer:"Restore injured teammates while fighting.",Mage:"Build focus for heavy elemental hits.",Controller:"Disrupt enemy attacks and limit their damage."},species:{ember:_t("Bruiser",116,24,6,1,"Last Ember","grit",22),brook:_t("Healer",104,23,5,1,"Spring Tide","aid",14),fern:_t("Tank",168,17,9,1,"Stone Shell","armor",18),kite:_t("Assassin",72,43,3,2,"Live Wire","ambush",12),cinder:_t("Tank",161,20,8,1,"Copper Guard","opening",40),opal:_t("Mage",96,31,4,2,"Moon Lens","magic",20),thicket:_t("Bruiser",146,26,7,1,"Antler Rush","heavy",18),aurora:_t("Mage",103,32,5,2,"Polar Lights","highMagic",26),star:_t("Mage",113,34,4,2,"Solar Crown","sun",18),sunroot:_t("Healer",132,22,6,1,"Bloom Chorus","chorus",8),skytide:_t("Controller",128,24,6,1,"Cloud Veil","dampen",35),jade:_t("Bruiser",149,28,7,1,"River Rush","flow",16),puff:_t("Controller",127,19,6,1,"Bubble Screen","mist",28),sprig:_t("Assassin",83,34,4,2,"Briar Ambush","prey",25),flint:_t("Bruiser",142,27,7,1,"Fault Line","breaker",18),ribbon:_t("Assassin",79,38,3,2,"Slipstream","clean",15),coral:_t("Healer",116,25,5,1,"Rescue Chime","rescue",20),acorn:_t("Tank",177,19,9,1,"Curl Up","curl",32),candle:_t("Mage",91,30,4,2,"Long Wick","evenMagic",30),squall:_t("Controller",135,25,7,1,"Wind Shear","shear",35),glacier:_t("Tank",186,20,9,1,"Ice Bastion","ice",27),orchid:_t("Healer",119,26,6,1,"Dew Mist","dew",7),comet:_t("Assassin",88,40,3,2,"Meteor Chase","finish",30),eclipse:_t("Controller",137,28,6,1,"Moonshadow","eclipse",45)}},qh=n=>Xh.species[n.split("~")[0]],$_={grit:n=>"Deal "+n+"% more damage at half health or less.",aid:n=>"Spells restore "+n+" HP to the most injured teammate.",armor:n=>"Take "+n+"% less damage from direct hits.",ambush:n=>"Deal "+n+"% more damage to a full-health foe.",opening:n=>"Take "+n+"% less damage while at full health.",magic:n=>"Spells deal "+n+"% more damage.",heavy:n=>"Deal "+n+"% more damage to a foe with higher current HP.",highMagic:n=>"Spells deal "+n+"% more damage above half health.",sun:n=>"Deal "+n+"% more damage on strong elemental hits.",chorus:n=>"Spells restore "+n+" HP to each living teammate.",dampen:n=>"Cut strong elemental hits against you by "+n+"%.",flow:n=>"Deal "+n+"% more damage while above half health.",mist:n=>"Cut incoming hits by "+n+"% while above half health.",prey:n=>"Deal "+n+"% more damage to injured foes above half health.",breaker:n=>"Deal "+n+"% more damage to foes with higher max HP.",clean:n=>"Deal "+n+"% more damage while at full health.",rescue:n=>"On hit, restore "+n+" HP to the most injured teammate at half health or less.",curl:n=>"Take "+n+"% less damage at half health or less.",evenMagic:n=>"Spells deal "+n+"% more damage in neutral matchups.",shear:n=>"Cut incoming spells by "+n+"%.",ice:n=>"Take "+n+"% less damage from foes with lower max HP.",dew:n=>"Every hit restores "+n+" HP to the most injured teammate.",finish:n=>"Deal "+n+"% more damage to foes at half health or less.",eclipse:n=>"Cut incoming hits by "+n+"% on power turns."}});var Kp,NS,FS,Qp=ct(()=>{Kp={xp:10,pools:[[{id:"guard",title:"Stand firm",description:"Use Guard and win.",moves:["guard"]},{id:"switch",title:"Fresh wings",description:"Switch dragons and win.",moves:["switch"]},{id:"tag",title:"Wingmates",description:"Use a Tag Strike and win.",moves:["tag"]}],[{id:"technique",title:"First spark",description:"Cast a technique and win.",moves:["technique"]},{id:"skill",title:"Signature style",description:"Use a signature attack and win.",moves:["skill"]},{id:"ultimate",title:"At full power",description:"Cast an ultimate and win.",moves:["ultimate"]}],[{id:"relay",title:"Pass the torch",description:"Use both a technique and a Tag Strike to win.",moves:["technique","tag"]},{id:"closing",title:"Closing flourish",description:"Make a signature or ultimate your winning move.",finish:["skill","ultimate"]},{id:"handoff",title:"Changing tides",description:"Switch dragons and use a signature attack to win.",moves:["switch","skill"]},{id:"safe",title:"Safe passage",description:"Use Guard and win with all three dragons alive.",moves:["guard"],survive:!0}]]},NS=10080*60*1e3,FS=Date.UTC(1970,0,5)});var em=ct(()=>{Zh()});var K_,bt,tm,Jh,jh=ct(()=>{K_={ember:[[71,44,48,58,23,66],[78,39,51,53,24,65],[80,36,51,52,23,64]],brook:[[76,43,59,53,33,64],[82,40,64,50,28,58],[85,41,63,54,30,57]],fern:[[77,43,53,55,30,63],[79,42,55,54,30,62],[83,42,56,53,30,60]],kite:[[79,48,63,53,35,58],[82,46,63,52,37,55],[87,47,68,50,36,54]],cinder:[[74,47,51,56,24,60],[78,48,54,55,22,60],[81,48,55,55,23,61]],opal:[[74,31,59,55,31,80],[79,36,60,56,29,77],[83,38,61,56,28,75]],thicket:[[77,43,52,55,28,69],[79,41,53,54,27,68],[80,39,54,53,27,72]],aurora:[[77,43,55,55,29,60],[80,35,57,53,27,64],[82,30,58,53,29,63]],star:[[71,41,50,54,34,74],[76,39,52,53,32,74],[77,35,54,54,33,73]],sunroot:[[72,42,52,57,24,76],[74,41,54,58,31,75],[78,40,57,58,31,76]],skytide:[[77,42,65,53,30,69],[81,42,66,51,33,73],[81,34,67,50,30,70]],jade:[[78,47,56,54,26,55],[81,44,56,54,28,55],[83,44,58,55,29,56]],puff:[[70,49,51,58,29,66],[78,44,53,56,26,64],[80,42,56,56,26,64]],sprig:[[75,43,55,56,29,49],[77,39,57,55,31,51],[80,40,58,54,30,48]],flint:[[72,43,54,54,30,54],[74,42,54,54,29,55],[78,41,56,54,29,54]],ribbon:[[80,49,64,55,33,54],[81,47,64,54,33,53],[85,46,64,53,32,56]],coral:[[75,41,57,54,30,62],[81,35,61,52,27,66],[83,38,61,52,28,63]],acorn:[[72,36,51,51,30,63],[77,36,53,52,29,65],[80,37,54,52,31,65]],candle:[[60,49,50,64,33,75],[68,44,53,60,33,73],[70,41,54,59,35,72]],squall:[[78,47,59,56,30,71],[80,44,59,55,29,73],[82,35,61,55,27,70]],glacier:[[76,46,53,55,29,66],[79,44,54,54,29,65],[84,41,55,53,29,64]],orchid:[[77,39,56,56,28,76],[81,34,58,55,28,73],[84,34,58,54,30,69]],comet:[[78,47,62,52,31,48],[80,45,62,52,29,47],[83,44,63,52,36,44]],eclipse:[[76,48,56,56,28,71],[78,44,56,55,27,70],[80,36,58,52,27,70]]},bt=(n,e)=>K_[n][e].map(t=>t/100),tm=["Common","Uncommon","Rare","Epic","Legendary"],Jh={ember:[0,"Cinder bars","Rosefire",-30,"#fff27a",...bt("ember",1),4.7],brook:[0,"Tide pearls","Deepwater",34,"#aeffff",...bt("brook",1),3.6],fern:[0,"Fern veins","Autumn",-46,"#ffef91",...bt("fern",1),3.1],kite:[1,"Thunder forks","Volt blue",-56,"#fffb98",...bt("kite",1),5.7],cinder:[1,"Forge plates","Brass",27,"#fff4b0",...bt("cinder",1),3.3],opal:[2,"Lunar crescents","Orchid ice",66,"#ffe8ff",...bt("opal",1),3.7,"Pearl orbit"],thicket:[2,"Blossom rings","Redwood",-32,"#ffadcc",...bt("thicket",1),2.8,"Petal orbit"],aurora:[3,"Peacock eyes","Borealis",-97,"#87fffd",...bt("aurora",1),4.2,"Aurora crest"],star:[4,"Solar flares","White flame",-43,"#ffffca",...bt("star",1),4.9,"Solar crown"],sunroot:[1,"Sun petals","Wild lilac",-88,"#ffeffc",...bt("sunroot",1),3.2],skytide:[3,"Cloud spirals","Dusk",53,"#fff5bb",...bt("skytide",1),3.5,"Cloud crest"],jade:[4,"Crystal facets","Royal sapphire",60,"#ffe997",...bt("jade",1),3.9,"Jade crown"],puff:[0,"Bubble rings","Raspberry mist",141,"#efffff",...bt("puff",1),3.8],sprig:[0,"Vine curls","Maple blush",-112,"#f0ff92",...bt("sprig",1),4.2],flint:[1,"Fault lines","Blue basalt",-152,"#ffca69",...bt("flint",1),2.7],ribbon:[1,"Kite knots","Seafoam",-107,"#fff5ac",...bt("ribbon",1),5.9],coral:[2,"Shell fans","Lagoon",-52,"#ffdbbe",...bt("coral",1),3.9,"Reef orbit"],acorn:[2,"Oak scales","Mulberry",-68,"#d8ff8f",...bt("acorn",1),2.6,"Amber orbit"],candle:[1,"Wax drops","Ice lantern",159,"#fff4af",...bt("candle",1),4.6],squall:[2,"Gale chevrons","Rose thunder",91,"#fff575",...bt("squall",1),3.4,"Voltage orbit"],glacier:[3,"Frost spires","Polar violet",72,"#dbffff",...bt("glacier",1),2.9,"Rime crest"],orchid:[3,"Orchid masks","Sunset garden",-83,"#ffb4ef",...bt("orchid",1),3.7,"Bloom crest"],comet:[4,"Meteor trails","Ghost fire",-153,"#ffe981",...bt("comet",1),5.1,"Meteor crown"],eclipse:[4,"Moon sigils","Crimson dusk",105,"#ffe899",...bt("eclipse",1),3.8,"Lunar crown"]}});var nm,Yr,rw,sw,ow,aw,Zh=ct(()=>{Yh();Qp();em();jh();nm=[["Nest",0,0],["Ember Den",30,0],["Tide Hall",35,1],["Root Grove",40,2],["Storm Spire",50,3],["Forge",60,4],["Watchtower",75,5]],Yr={identity:Xh,dailyTeam:{ember:[106,22],brook:[112,20],fern:[126,18]},collection:{pageSize:8,families:[{id:"first",name:"First Flight",members:["ember","brook","fern","kite"],coins:30,food:12},{id:"roots",name:"Sunlit Roots",members:["ember","fern","sunroot"],coins:30,food:14},{id:"shallows",name:"Reed Pool",members:["brook","puff","sprig"],coins:40,food:16},{id:"forge",name:"Ember Forge",members:["cinder","flint","candle"],coins:55,food:20},{id:"gale",name:"Wind Riders",members:["kite","ribbon","squall","skytide"],coins:65,food:24},{id:"reef",name:"Crystal Reef",members:["opal","coral","jade"],coins:75,food:28},{id:"bloom",name:"Old Canopy",members:["thicket","acorn","orchid"],coins:75,food:28},{id:"polar",name:"Polar Night",members:["aurora","glacier","eclipse"],coins:90,food:32},{id:"stars",name:"Star Seekers",members:["star","comet","jade","eclipse"],coins:120,food:40}]},journey:{week:Kp,levelXP:100,ranks:["Deckhand","Scout","Wayfinder","Cloud Rider","Navigator","Pathfinder","Sky Captain","Star Seeker","Windcaller","Windfarer"],chapters:[{title:"First Light",intro:"I\u2019m Mira. My compass went dark in the storm. Let\u2019s feed your crew and look for its first spark on Reed Beach.",tasks:[["beach","A spark in the sand","Win at Reed Beach.","wins",1,"map",40,20,0],["meal","A hungry friend","Feed any dragon one meal.","meals",1,"care",30,0,8],["farm","Roots in Tidehaven","Build a Farm on your island.","farms",1,"buildings",30,15,0]]},{title:"Ember Trail",intro:"That spark points inland. A warm den will keep our little ones safe while we search Ember Cave.",tasks:[["grow","Growing wings","Raise a dragon to level 2.","level",2,"care",30,0,12],["den","A roof for the crew","Build any elemental habitat.","dens",1,"buildings",30,25,0],["cave","Follow the embers","Clear the first three expeditions.","wins",3,"map",40,30,0]]},{title:"The Reef Bell",intro:"Hear that bell under the waves? Jadestream guards the second spark. Train at the Academy before taking on Mist Reef.",tasks:[["school","School on the shore","Build the Dragon Academy.","school",1,"buildings",30,20,0],["practice","A lesson in courage","Complete one Academy lesson.","lessons",1,"academy",40,0,16],["reef","Ring the bell","Defeat Jadestream at Mist Reef.","wins",4,"map",50,40,0]]},{title:"Through the Canopy",intro:"The compass points to a green flame. Claim Cinder Ridge and follow the old roots to Starflare\u2019s temple.",tasks:[["ridge","A wider horizon","Unlock Cinder Ridge.","ridge",1,"islands",40,35,0],["upgrade","Room to grow","Upgrade a building to level 2.","buildingLevel",2,"upgrade",40,0,18],["temple","The hidden flame","Defeat Starflare at Root Temple.","wins",8,"map",50,45,0]]},{title:"Northern Lights",intro:"We\u2019ve found a trail of stars above the trees. We need a strong flier to cross the clouds at Aurora Peak.",tasks:[["adult","A seasoned flier","Raise a dragon to level 12.","level",12,"care",40,0,24],["stars","Read the sky","Earn 18 campaign stars.","stars",18,"stars",50,40,0],["peak","Into Northsail","Reach and clear Aurora Peak.","wins",9,"map",50,50,0]]},{title:"The Last Beacon",intro:"One spark left. We\u2019ll need every lesson and the light from a hidden vault to guide Eclipsewing home.",tasks:[["scholar","All three arts","Clear all three Academy lessons.","lessons",3,"academy",50,0,30],["vault","Beyond the chart","Win any hidden trial.","trials",1,"trial",60,50,0],["beacon","Light the beacon","Win the Sky Guardian expedition.","wins",12,"map",70,60,0]]}],ending:"The compass shines again. Every dragon can follow its light home. Keep the helm, Keeper. The next chart is yours to draw.",side:[["pair","Two of a kind","Start a pair in the Nest.","pairs",1,"nest",30,15,0],["hatch","A little miracle","Hatch your first dragon.","hatched",1,"nest",40,0,20],["wild","Wild at heart","Hatch a Wild dragon.","wild",1,"wild",40,25,0],["friend","My favorite","Star a friend in the Sanctuary.","favorite",1,"sanctuary",20,0,8],["decor","Make it yours","Place a decoration.","decor",1,"decor",20,10,0],["twelve","A colorful crew","Discover 12 distinct species.","species",12,"book",50,35,0],["bay","The other shore","Unlock Petal Bay.","bay",1,"islands",50,45,0],["flock","Full flight","Raise three dragons to level 3.","flock",3,"care",50,0,25],["alltrials","Secrets of the isles","Win all three hidden trials.","trials",3,"trial",60,60,0]],honors:[["pilot","Reef Pilot","Win your first expedition.","wins",1,14,"#127e9b"],["bloom","Dawn Bloom","Reach Keeper level 2.","rank",2,10,"#bb4562"],["keeper","Nest Keeper","Hatch a dragon.","hatched",1,7,"#9254bc"],["sage","Academy Sage","Master all three lessons.","lessons",3,12,"#266cba"],["pioneer","Isle Pioneer","Reach Keeper level 5.","rank",5,0,"#149775"],["aurora","Aurora Rider","Reach Keeper level 7.","rank",7,2,"#ae5b2f"],["voyager","Sky Warden","Defeat Eclipsewing.","wins",12,8,"#813390"],["crown","Star Crown","Earn all 36 campaign stars.","stars",36,11,"#c98213"],["legend","Windfarer","Reach Keeper level 10.","rank",10,4,"#c43b28"],["elder","Dragon Elder","Raise a dragon to level 20.","level",20,9,"#008879"],["master","Eclipse Master","Complete all 12 Master expeditions.","master",12,3,"#534dba"],["zenith","Zenith","Earn all 36 Master stars.","masterStars",36,13,"#a95027"]]},genetics:{odds:{"00":[80,16,3,.9,.1],"01":[58,30,9,2.5,.5],"02":[30,40,25,4,1],"03":[20,35,30,12,3],"04":[10,25,35,22,8],11:[28,50,17,4,1],12:[14,40,35,9,2],13:[7,27,41,20,5],14:[3,17,37,33,10],22:[0,15,60,22,3],23:[0,9,41,42,8],24:[0,4,31,50,15],33:[0,0,20,65,15],34:[0,0,12,53,35],44:[0,0,5,35,60]},mutations:{"Alternate color":15,"Rare markings":8,"Special horns":5,"Unique wings":3,"Elemental aura":2,Albino:.5,Prismatic:.1},inheritancePoints:25,legendaryPoints:1,guaranteeAt:20,rewardStars:36,hpBonus:[0,2,4,6,8],atkBonus:[0,0,1,1,2],nicknameLimit:20},care:{beds:[1,2,3],secondHabitatWins:4,farmWins:[0,4,8],startFood:16,meals:4,serving:[4,6,8,10,12,14,16,18,21,24,27,30,34,38,42,46,50,54,60],yieldPercent:[100,125,150],crops:[{name:"Rubyberries",level:1,minutes:3,coins:0,food:8},{name:"Sungrain",level:2,minutes:10,coins:6,food:24},{name:"Moonplums",level:3,minutes:30,coins:15,food:48}]},land:{regions:[["Tidehaven",0,0,470,512],["Cinder Ridge",100,4,1250,276],["Petal Bay",180,8,1190,714]],millBonus:8,goods:[...nm.map((n,e)=>[...n,e===6?2:3,e===6?2:3,"Buildings",e]),["Market",25,0,3,2,"Buildings",9],["Windmill",55,2,3,3,"Buildings",16],["Dragon Fountain",30,1,2,2,"Decor",10],["Blossom Tree",15,0,2,2,"Decor",12],["Amethyst",20,2,2,2,"Decor",13],["Lantern",6,0,1,1,"Decor",14],["Garden Fence",8,0,2,1,"Decor",15],["Sun Guardian",120,8,3,3,"Decor",17],["Ancient Arch",45,3,3,2,"Decor",11],["Brush",10,0,2,2,"Obstacle",7],["Boulders",25,0,2,2,"Obstacle",8],["Ruins",50,0,2,2,"Obstacle",11],["Farm",25,0,3,3,"Buildings",18],["Dragon Academy",60,1,3,3,"Buildings",21]]},academy:{building:20,power:1,vitality:6,recovery:2,alternatives:{Fire:{technique:{name:"Smoke Screen",scale:1.02,weaken:.38,counters:1},skill:{name:"Phoenix Feather",scale:1.52,heal:19,expose:.18},ultimate:{name:"Forge Heart",scale:2.05,heal:26,weaken:.42,counters:2}},Water:{technique:{name:"Brine Fang",scale:1.2,expose:.12},skill:{name:"Riptide Spear",scale:1.83,expose:.27},ultimate:{name:"Tidal Lance",scale:2.49,expose:.32,refund:1}},Nature:{technique:{name:"Nectar Sip",scale:1.03,heal:12},skill:{name:"Snaring Vines",scale:1.48,freeze:!0},ultimate:{name:"Briar Storm",scale:2.36,burn:8,ticks:2,expose:.24}},Storm:{technique:{name:"Rain Charm",scale:1.04,heal:10},skill:{name:"Chain Spark",scale:1.56,burn:6,ticks:2,refund:1},ultimate:{name:"Thunder Ward",scale:2,freeze:!0,heal:19}}},student:{hp:100,atk:20},lessons:[{name:"Element Relay",objective:"Mark a rival, then trigger a combo with Tag Strike.",target:4,minTurns:4,hp:220,atk:10,focus:0},{name:"Break the Cage",objective:"Stop Briar Cage with your signature.",target:2,minTurns:2,hp:360,atk:14,focus:1},{name:"Final Blow",objective:"Knock out the rival with a direct ultimate.",target:5,minTurns:4,hp:80,atk:24,focus:0}]},phaseMs:1800*1e3,removal:{Kratt:10,Stein:25},plots:nm,buildStep:35,buildMax:3,hpBuff:6,atkBuff:2,shotMs:350,specialMs:590,powerInterval:3,powerScale:1.3,perfectFocus:2,duelHp:100,duelAtk:24,duelLimit:60,duelPoll:2200,growth:[1,5,12],evolutionMs:3e3,maxLevel:20,progression:{version:3,legacy:[1,5,8,12,15],firstFood:[8,12,20,36,42,52,66,86,88,100,116,156],replayFood:[12,14,16,20,22,24,26,30,32,36,40,48],suggested:[1,1,2,3,3,4,5,6,6,7,8,9],masterFirstCoins:120,masterReplayCoins:60,masterStarCoins:30,goals:{tag:"Use Tag Strike twice",guard:"Land a Perfect Guard",signature:"Cast two signatures",technique:"Use a technique",relay:"Switch the lead twice",ultimate:"Cast an ultimate",break:"Interrupt the guardian",survive:"Keep all three alive"}},mastery:{ranks:3,pointLevels:[2,7,12,15,20],fang:{title:"Sunfang",atk:2,threshold:.5,hunt:1.15,koFocus:1},scale:{title:"Tideguard",hp:12,bonusHeal:6,surviveHp:1},wing:{title:"Stormwing",startFocus:1,entryScale:.75,share:1}},advantageous:1.45,disadvantaged:.76,guardReduction:.42,guardHeal:8,precision:{sweepMs:1500,good:1.1,perfect:1.22,goodRadius:.17,perfectRadius:.075,centers:[.58,.71,.48,.63],feedbackMs:510},signatures:{ember:{kind:"Burning",burn:7,ticks:2},brook:{kind:"Frozen",freeze:!0},fern:{kind:"Mend",heal:20},kite:{kind:"Exposed",expose:.45},cinder:{kind:"Burning",burn:5,ticks:2,heal:7},opal:{kind:"Weakened",weaken:.3,counters:2,heal:6},thicket:{kind:"Weakened",weaken:.5,counters:2},aurora:{kind:"Exposed",expose:.25,refund:1},star:{kind:"Burning",burn:6,ticks:3},sunroot:{kind:"Mend",heal:14,refund:1},skytide:{kind:"Weakened",weaken:.35,counters:2,expose:.2},jade:{kind:"Frozen",freeze:!0,heal:6},puff:{kind:"Weakened",weaken:.65,counters:1,refund:1},sprig:{kind:"Mend",heal:12,expose:.3},flint:{kind:"Exposed",expose:.35,burn:6,ticks:1},ribbon:{kind:"Exposed",expose:.55},coral:{kind:"Mend",heal:24},acorn:{kind:"Weakened",weaken:.45,counters:1,heal:14},candle:{kind:"Burning",burn:9,ticks:1,refund:1},squall:{kind:"Weakened",weaken:.35,counters:3},glacier:{kind:"Frozen",freeze:!0,expose:.15},orchid:{kind:"Mend",heal:10,weaken:.25,counters:3},comet:{kind:"Burning",burn:12,ticks:1,expose:.25},eclipse:{kind:"Exposed",expose:.35,weaken:.5,counters:1}},abilities:{techniqueCost:1,ultimateCost:3,ultimateMs:820,techniques:{ember:{name:"Cinder Fang",scale:1.14,expose:.2},brook:{name:"Foam Guard",scale:1.06,weaken:.35,counters:1},fern:{name:"Briar Snare",scale:1.12,weaken:.25,counters:1},kite:{name:"Arc Needle",scale:1.1,burn:6,ticks:1},cinder:{name:"Copper Bash",scale:1.08,weaken:.3,counters:1},opal:{name:"Pearl Lance",scale:1.08,expose:.25},thicket:{name:"Thorn Toss",scale:1.16,expose:.15},aurora:{name:"Dawn Wind",scale:1.08,heal:9},star:{name:"Flare Lens",scale:1.04,expose:.28},sunroot:{name:"Solar Seed",scale:1.06,burn:4,ticks:2},skytide:{name:"Sail Cutter",scale:1.18,expose:.14},jade:{name:"Jade Coil",scale:1.12,weaken:.2,counters:2},puff:{name:"Dew Drop",scale:1.04,heal:12},sprig:{name:"Root Hook",scale:1.1,weaken:.3,counters:1},flint:{name:"Magma Bite",scale:1.12,burn:5,ticks:1},ribbon:{name:"Silk Current",scale:1.06,weaken:.22,counters:2},coral:{name:"Shell Echo",scale:1.1,expose:.23},acorn:{name:"Oak Spur",scale:1.08,expose:.24},candle:{name:"Lantern Kiss",scale:1.07,heal:10},squall:{name:"Wind Shear",scale:1.06,expose:.27},glacier:{name:"Ice Mirror",scale:1.1,heal:8},orchid:{name:"Petal Dart",scale:1.16,expose:.18},comet:{name:"Tail Sweep",scale:1.12,weaken:.27,counters:1},eclipse:{name:"Night Spark",scale:1.08,burn:5,ticks:2}},ultimates:{ember:{name:"Crown of Embers",scale:2.35,burn:10,ticks:2,expose:.2},brook:{name:"Winter Tide",scale:2.08,freeze:!0,heal:14},fern:{name:"Heart of the Grove",scale:2.12,heal:30,weaken:.35,counters:2},kite:{name:"Forked Horizon",scale:2.4,expose:.5,refund:1},cinder:{name:"Molten Aegis",scale:2.22,burn:8,ticks:2,weaken:.45,counters:1},opal:{name:"Moonlit Abyss",scale:2.2,weaken:.55,counters:2,heal:15},thicket:{name:"Ancient Grasp",scale:2.04,freeze:!0,expose:.38},aurora:{name:"Polar Tempest",scale:2.28,expose:.35,heal:18},star:{name:"Supernova",scale:2.48,burn:12,ticks:1,refund:1},sunroot:{name:"Solstice Bloom",scale:2.26,heal:25,refund:1},skytide:{name:"Eye of the Storm",scale:2.14,freeze:!0,expose:.28},jade:{name:"Emerald Maelstrom",scale:2.1,freeze:!0,weaken:.3,counters:2},puff:{name:"Fogbound Sea",scale:2.16,weaken:.6,counters:2,refund:1},sprig:{name:"Bramble Rush",scale:2.32,heal:16,expose:.34},flint:{name:"Caldera Crash",scale:2.36,expose:.4,burn:7,ticks:2},ribbon:{name:"Tempest Waltz",scale:2.3,expose:.6,weaken:.28,counters:1},coral:{name:"Song of the Deep",scale:2.06,heal:36,expose:.25},acorn:{name:"Ironwood Oath",scale:2.14,heal:24,weaken:.45,counters:2},candle:{name:"Everflame",scale:2.2,burn:9,ticks:3,heal:12},squall:{name:"Hurricane Fang",scale:2.34,weaken:.45,counters:2,refund:1},glacier:{name:"Absolute Zero",scale:2.02,freeze:!0,refund:1},orchid:{name:"Garden of Dreams",scale:2.08,freeze:!0,heal:15},comet:{name:"Orbital Blaze",scale:2.55,burn:10,ticks:1,expose:.16},eclipse:{name:"Total Eclipse",scale:2.24,expose:.5,weaken:.4,counters:2}},combos:{FireWater:{name:"Steam Burst",bonus:18},FireNature:{name:"Wildfire",burn:10,ticks:2},FireStorm:{name:"Thunderclap",expose:.55},NatureWater:{name:"Bloom",heal:24},StormWater:{name:"Static Surge",weaken:.5,counters:2},NatureStorm:{name:"Tailwind",refund:1,heal:8}}},tag:{bannerMs:500,cost:1,opener:.55,finisher:.85,knockoutFocus:1},focusMax:3,skillCost:2,skillMultiplier:1.72,switchReduction:.78,victoryBase:40,firstClearBonus:40,medalReward:20,scoreBase:1e3,scorePerTurn:22,scorePerHp:3,maxTurns:70,elements:["Fire","Water","Nature","Storm"],strong:{Fire:"Nature",Nature:"Storm",Storm:"Water",Water:"Fire"},dragons:[{id:"ember",name:"Embertail",element:"Fire",skill:"Solar Burst",color:"#ee8254",accent:"#ffcf6d",unlock:0,form:0},{id:"brook",name:"Reedwing",element:"Water",skill:"Tidal Wave",color:"#55beca",accent:"#a7f5e9",unlock:0,form:1},{id:"fern",name:"Mossback",element:"Nature",skill:"Primal Force",color:"#80b56a",accent:"#dbec9b",unlock:0,form:2},{id:"kite",name:"Galespark",element:"Storm",skill:"Thunder Trail",color:"#a89ce5",accent:"#ecdeff",unlock:1,form:3},{id:"cinder",name:"Copperhide",element:"Fire",skill:"Flame Crown",color:"#c56751",accent:"#ffd083",unlock:3,form:2},{id:"opal",name:"Pearlfin",element:"Water",skill:"Moon Current",color:"#668cd6",accent:"#d2f8ff",unlock:5,form:3},{id:"thicket",name:"Barkhorn",element:"Nature",skill:"Giant Root",color:"#557e62",accent:"#c8f3a1",unlock:7,form:0},{id:"aurora",name:"Northsail",element:"Storm",skill:"Sky Rift",color:"#9775c8",accent:"#ffb9ec",unlock:9,form:1},{id:"star",name:"Starflare",element:"Fire",skill:"Starfall",color:"#ef9c6a",accent:"#fff5ba",unlock:12,form:3},{id:"sunroot",name:"Sunroot",element:"Nature",skill:"Sun Bloom",color:"#dbab67",accent:"#edecaa",unlock:0,form:2,recipe:["ember","fern"]},{id:"skytide",name:"Skytide",element:"Storm",skill:"Cloudburst",color:"#78b7d6",accent:"#e0c6ff",unlock:6,form:1,recipe:["brook","kite"]},{id:"jade",name:"Jadestream",element:"Water",skill:"Jade Flood",color:"#53bca0",accent:"#d8ffbb",unlock:10,form:0,recipe:["fern","opal"]},{id:"puff",name:"Mistpuff",element:"Water",skill:"Bubble Barrage",color:"#62cdc9",accent:"#d0ffff",unlock:0,form:1,recipe:["ember","brook"],lore:"Mistpuff carries fresh rain in its cheeks and sneezes tiny clouds when startled."},{id:"sprig",name:"Sprigstep",element:"Nature",skill:"Briar Leap",color:"#70cb9a",accent:"#dcffab",unlock:1,form:2,recipe:["brook","fern"],lore:"A trail of curled ferns marks every shortcut Sprigstep takes through the woods."},{id:"flint",name:"Flintjaw",element:"Fire",skill:"Basalt Break",color:"#e57848",accent:"#ffba6a",unlock:3,form:0,recipe:["ember","cinder"],lore:"Flintjaw taps its heavy tail against the cliffs to hear where the lava runs."},{id:"ribbon",name:"Ribbonbolt",element:"Storm",skill:"Static Spiral",color:"#b98ee4",accent:"#ffe7ff",unlock:2,form:3,recipe:["ember","kite"],lore:"Sailors watch its fluttering horns to spot a change of wind before the sails turn."},{id:"coral",name:"Coralbell",element:"Water",skill:"Reef Chime",color:"#5f8cdb",accent:"#ffaea7",unlock:5,form:1,recipe:["brook","opal"],lore:"The shell on its tail rings at low tide to guide stranded reef fish home."},{id:"acorn",name:"Acornshield",element:"Nature",skill:"Oakwall Roll",color:"#ab6939",accent:"#cded75",unlock:7,form:2,recipe:["fern","thicket"],lore:"Acornshield curls around fallen seeds until their first roots take hold."},{id:"candle",name:"Candlewick",element:"Fire",skill:"Wick Flare",color:"#eaa447",accent:"#fff1bc",unlock:4,form:0,recipe:["cinder","fern"],lore:"On foggy nights Candlewick perches on the pier and lights the last boat in."},{id:"squall",name:"Squallfin",element:"Storm",skill:"Gale Sweep",color:"#6168ba",accent:"#fff382",unlock:6,form:3,recipe:["kite","cinder"],lore:"One sweep of its fins parts a rainstorm just long enough for the gulls to pass."},{id:"glacier",name:"Glacierune",element:"Water",skill:"Crystal Surge",color:"#85bde5",accent:"#e3ffff",unlock:9,form:1,recipe:["opal","aurora"],lore:"Each winter a new blue line freezes into its crest, recording the coldest night."},{id:"orchid",name:"Orchidveil",element:"Nature",skill:"Petal Veil",color:"#53b897",accent:"#ff9dde",unlock:8,form:2,recipe:["thicket","opal"],lore:"When its frill opens at dusk, moths gather to dance in the perfumed air."},{id:"comet",name:"Cometmane",element:"Fire",skill:"Meteor Pounce",color:"#ed5355",accent:"#ffe88b",unlock:12,form:0,recipe:["star","cinder"],lore:"Its fiery mane sheds gold sparks that drift over Tidehaven like a shower of stars."},{id:"eclipse",name:"Eclipsewing",element:"Storm",skill:"Midnight Arc",color:"#625faa",accent:"#ffdd76",unlock:11,form:3,recipe:["aurora","kite"],lore:"At midnight it stretches its wings across the bay and traces lost constellations."}].map(n=>({...n,...qh(n.id)})),atlas:{starsToReveal:6,trialFood:30,miniHp:12,miniAtk:2,bossHp:24,bossAtk:3,ward:.65,rootGuard:.8,stormFury:1.18},encounters:{threshold:.7,repeat:3,expose:.25,surgeMs:650,guardians:{ward:{name:"Riptide",window:1,scale:1.45,drain:1,hint:"Guard",element:"Water"},root:{name:"Briar Cage",window:2,scale:1.35,restore:10,hint:"Skill or Tag on Starflare",element:"Nature"},fury:{name:"Nightfall",window:1,scale:1.55,hint:"Switch or Tag",element:"Storm"}}},trials:[{name:"Sunken Vault",region:"Tidehaven",foes:["coral","puff","skytide"],hp:98,atk:24,target:15,boss:2,trial:0,coins:100},{name:"Thorn Maze",region:"Mosscrest",foes:["acorn","sunroot","orchid"],hp:175,atk:34,target:20,boss:2,trial:1,coins:160},{name:"Midnight Rift",region:"Northsail",foes:["glacier","squall","comet"],hp:245,atk:45,target:25,boss:2,trial:2,coins:220}],masterStages:[["Glasswater","puff sprig flint",218,43,22,10,60,156,"tag"],["Thunder Bay","aurora ribbon coral",226,45,23,10,66,182,"guard"],["Ashen Keep","candle jade cinder",231,46,25,11,72,208,"signature","mini"],["Tidal Crown","opal comet jade",250,47,24,12,80,234,"break","ward"],["Thornwatch","orchid acorn kite",256,49,25,12,86,254,"technique"],["Moon Garden","coral ember thicket",268,50,26,13,94,280,"relay"],["Blazing Grove","sunroot squall glacier",279,51,27,14,100,304,"ultimate","mini"],["Solar Thorn","ribbon opal star",290,52,27,15,108,336,"break","root"],["Frostline","glacier sprig squall",298,53,27,15,116,358,"signature"],["Falling Stars","star comet candle",300,55,26,16,124,390,"survive"],["Storm Citadel","skytide fern aurora",314,57,29,17,132,414,"tag","mini"],["Last Eclipse","jade star eclipse",326,59,30,18,148,480,"break","fury"]].map(([n,e,t,i,r,s,o,a,l,c],u)=>({name:n,foes:e.split(" "),hp:t,atk:i,target:r,level:s,food:o,firstFood:a,goal:l,master:u,region:["Tidehaven","Mosscrest","Northsail"][Math.floor(u/4)],...c?{trait:c,boss:2}:{}})),stages:[{name:"Reed Beach",region:"Tidehaven",foes:["brook","fern","ember"],hp:25,atk:15,target:7},{name:"Wind Pass",region:"Tidehaven",foes:["kite","fern","puff"],hp:53,atk:16,target:12},{name:"Ember Cave",boss:2,trait:"mini",region:"Tidehaven",foes:["ember","fern","flint"],hp:68,atk:21,target:13},{name:"Mist Reef",boss:2,trait:"ward",region:"Tidehaven",foes:["brook","kite","jade"],hp:86,atk:25,target:16},{name:"Verdant Ridge",region:"Mosscrest",foes:["fern","cinder","ribbon"],hp:102,atk:26,target:17},{name:"Pearl Strait",region:"Mosscrest",foes:["opal","kite","ember"],hp:123,atk:28,target:19},{name:"Scorched Woods",boss:2,trait:"mini",region:"Mosscrest",foes:["cinder","thicket","brook"],hp:144,atk:31,target:20},{name:"Root Temple",boss:2,trait:"root",region:"Mosscrest",foes:["thicket","fern","star"],hp:166,atk:34,target:22},{name:"Aurora Peak",region:"Northsail",foes:["aurora","kite","cinder"],hp:178,atk:36,target:22},{name:"Moon Lake",region:"Northsail",foes:["opal","aurora","thicket"],hp:197,atk:39,target:24},{name:"Stargate",boss:2,trait:"mini",region:"Northsail",foes:["star","opal","cinder"],hp:218,atk:43,target:25},{name:"Sky Guardian",boss:2,trait:"fury",region:"Northsail",foes:["thicket","aurora","eclipse"],hp:241,atk:46,target:27}]},rw=Yr.genetics,sw=Yr.mastery,ow=Yr.abilities,aw=Yr.academy});var ha,Q_,im,ur,$h,rm=ct(()=>{Zh();jh();Yh();ha=Object.freeze([...tm]),Q_={voltclaw:["Voltclaw",0,"Assassin","Forked Spark","Live Current","The first hit deals 12% more damage."],ashdrift:["Ashdrift",0,"Controller","Drifting Haze","Soft Landing","Reduce the first hit taken by 10%."],cinderwing:["Cinderwing",1,"Bruiser","Coal Fan","Afterburn","A successful spell leaves a 4 HP burn for two turns."],duskfire:["Duskfire",2,"Mage","Black Flame","Last Light","Spells deal 18% more damage against a burning target."],nightveil:["Nightveil",0,"Controller","Ghostlight","Cold Shadow","Reduce incoming spell damage by 10%."],wraith:["Wraith",3,"Controller","Veil of Mists","Fade Away","The first strike below half health deals 40% less damage."],sunburst:["Sunburst",2,"Mage","Arc Flash","Solar Flare","A full focus bar boosts spell damage by 18%."],tempest:["Tempest",2,"Controller","Charged Cloud","Static Fog","A marked rival deals 18% less damage."],nightbolt:["Nightbolt",3,"Assassin","Silent Bolt","Night Hunt","Deal 24% more damage to a rival below half health."],brine:["Brinespark",1,"Healer","Salt Surge","Conductivity","When a spell lands, restore 8 HP to the weakest ally."],briar:["Briarthorn",2,"Tank","Thorn Ward","Backlash","Reflect 8 HP on the first direct hit each turn."],umbra:["Umbracrown",4,"Mage","Total Eclipse","Crown of Dusk","Spells against marked foes deal 25% more damage and restore 12 HP."],dew:["Dewdrop",0,"Healer","Dew Kiss","First Sip","The first heal on a wounded ally restores 5 extra HP."],soot:["Sootpaw",0,"Bruiser","Cinder Swipe","Warm Pads","Striking a burning rival restores 4 HP."],thimble:["Thimblethorn",1,"Tank","Burr Wall","Snag","The first rival to strike this dragon loses 6 HP."],glass:["Glasswing",1,"Assassin","Prism Cut","Fine Edge","Strikes deal 15% more damage to rivals at full HP."],nettle:["Nettlespark",1,"Bruiser","Stinging Lash","Static Barbs","After taking a spell hit, the next strike deals 9 extra damage."],moth:["Sunmoth",2,"Mage","Lantern Dust","Sunspots","Spells against marked rivals restore 10 focus."],bell:["Bellfrost",2,"Healer","Chime of Ice","Clear Note","Healing a marked ally also removes the mark."],hook:["Galehook",2,"Assassin","Scythe Dive","Crosswind","The first strike after switching in deals 20% more damage."],fox:["Foxfire",2,"Controller","Phantom Trail","Decoy","The first time a rival marks this dragon, that rival is also marked."],amber:["Amberkeep",3,"Tank","Resin Guard","Hardening","Each hit taken reduces the next hit by 5%, up to 20%. Switching out resets the reduction."],lace:["Moonlace",3,"Healer","Silver Thread","Moon Pool","Healing another dragon also restores 12 HP to Moonlace."],rime:["Rimefang",3,"Bruiser","Hail Bite","Cold Snap","The first strike below half HP deals 24 extra damage."],dawn:["Dawnchorus",4,"Healer","Morning Song","First Light","Once per battle, when an ally falls below half HP and survives, restore 25 HP to that ally."],solstice:["Solstice",4,"Tank","Sunwheel","Longest Day","Once per battle, a hit that would knock out Solstice leaves it at 1 HP."]},im=[["ember","Fire",106,"","Banked heat","Attack","One of the two flame keepers in your first nest."],["brook","Water",103,"","River sense","HP","A spring healer in your first nest."],["fern","Nature",110,"","Thick hide","HP","A guardian from the first grove in your nest."],["voltclaw","Electric",108,"","Quick paws","Attack","The striped hunter in your first nest."],["ashdrift","Smoke",104,"ember brook","Soft wings","HP","Cool a flame with river water. Catch the smoke before it clears."],["cinderwing","Fire Smoke",133,"ember ember","Hot ash","Attack","Bring together two different Embertails. One flame smoulders inside the other."],["duskfire","Fire Dark",159,"ember cinderwing","Night sight","Attack","Return the smoky flame to a pure flame. The embers turn black."],["nightveil","Dark",111,"ashdrift duskfire","Silent flight","Attack","Let pure smoke smother the last light in a black flame."],["wraith","Smoke Dark",198,"ashdrift nightveil","Mist walker","HP","Give the drifting smoke a shadow of its own."],["sunburst","Fire Electric",163,"ember voltclaw","Superheated","Attack","Send a striped hunter\u2019s spark through a living flame."],["tempest","Smoke Electric",155,"ashdrift voltclaw","Cloud runner","Attack","Charge a cloud of pure smoke with the striped hunter."],["nightbolt","Dark Electric",202,"nightveil voltclaw","Silent strike","Attack","Send a spark through the blue ghost flame of the night."],["brine","Water Electric",129,"brook voltclaw","Salt scales","HP","A river healer and a striped hunter cross paths in the surf."],["briar","Nature Dark",166,"fern nightveil","Barbed hide","HP","Grow thorns where the forest meets the blue ghost flame."],["umbra","Dark Smoke Electric",248,"wraith nightbolt","Eclipse bearer","Attack","Bind the ghost of the mist to the lightning that hunts after dusk."],["kite","Storm",131,"brook tempest","Tailwind","Attack","Rain falls when a river meets a charged cloud. Follow the wind."],["cinder","Fire Earth",139,"ember ashdrift","Copper scales","HP","Temper glowing ash in the heat of an Embertail."],["opal","Water Light",161,"brook brine","Pearl scales","HP","Let a river healer wash the salt from a charged pearl."],["thicket","Nature Earth",165,"fern sunroot","Rooted","HP","Return the sun-warmed roots to the first grove to grow a horned oak."],["aurora","Storm Light",207,"kite opal","Polar wind","Attack","Carry the light of a pearl into a thundercloud."],["star","Fire Light",246,"sunburst aurora","Starlight","Attack","Bring the sun\u2019s electric flare to the northern lights."],["sunroot","Nature Fire",134,"ember fern","Sun fed","HP","Warm the forest guardian with a little living fire."],["skytide","Water Storm",194,"brook kite","Rain caller","HP","Lift river water on the wings of a storm."],["jade","Water Nature",242,"brook orchid","Jade scales","HP","Bathe the dusk orchid in the first river until its scales turn to jade."],["puff","Water Smoke",105,"brook ashdrift","Bubble breath","Attack","Send smoke back over the river until it becomes a fine mist."],["sprig","Nature Water",108,"brook fern","Spring step","Attack","Water the first grove to wake its smallest sprout."],["flint","Earth Fire",137,"ember cinder","Basalt hide","HP","Heat the copper guardian in a pure flame until the rocks split."],["ribbon","Storm Fire",132,"ember kite","Wind dancer","Attack","Let the storm catch a flame and pull it into a ribbon."],["coral","Water Light",158,"brook opal","Reef call","HP","A river healer can make a moon pearl ring like a bell."],["acorn","Nature Earth",164,"fern thicket","Oak plates","HP","Bring the horned oak back to its first grove for shelter."],["candle","Fire Nature",130,"cinder fern","Wax coat","HP","A copper spark and leaves can keep a tiny flame alive."],["squall","Storm Earth",168,"kite cinder","Gust rider","Attack","Let a storm catch the edge of a copper shell."],["glacier","Ice Light",199,"opal aurora","Glacial shell","HP","Chill a moon pearl under the northern lights."],["orchid","Nature Light",201,"thicket opal","Night bloom","HP","A horned tree flowers when a moon pearl opens."],["comet","Fire Earth Light",252,"star cinder","Meteor core","Attack","Wrap a burning star in copper and cast it across the sky."],["eclipse","Storm Dark Light",255,"aurora kite","Night sky","HP","Fold the northern lights back into their first storm."],["dew","Water Nature",103,"sprig puff","Morning mist","HP","Catch a bead of river mist on the smallest sprout."],["soot","Fire Smoke",110,"candle ashdrift","Coal paws","Attack","Blow a soft cloud of ash over a tiny candle flame."],["thimble","Nature Earth",135,"acorn sprig","Burr shell","HP","Tuck a sprout under the round shield of an acorn."],["glass","Ice Earth",138,"flint glacier","Obsidian edge","Attack","Strike a flint against a glacier to cut a wing of glass."],["nettle","Nature Electric",131,"briar voltclaw","Prickly vines","Attack","Send the striped hunter\u2019s spark down a thorny briar."],["moth","Light Nature",157,"dew candle","Sun dust","Attack","A dewdrop catches a candle\u2019s glow. Something stirs in the leaves."],["bell","Water Ice",160,"coral glass","Frozen chime","HP","Ring a coral bell with the edge of a glass wing."],["hook","Storm Fire",166,"ribbon squall","Hooked tail","Attack","Let a squall curl a bright ribbon into a hook."],["fox","Smoke Dark",162,"soot nightveil","False trail","HP","Follow sooty paw prints into the night veil. Three lights lead you astray."],["amber","Earth Nature Electric",204,"thimble nettle","Amber plates","HP","Seal a stinging nettle in the resin of a thimble-shaped burr."],["lace","Light Dark",196,"moth fox","Silk mantle","HP","Guide a sunlit moth towards the fox\u2019s three ghost lights."],["rime","Ice Storm",206,"bell hook","Frost bite","Attack","Swing a frozen bell from the hook of a gale. Listen for the crack of hail."],["dawn","Nature Light",244,"lace amber","Song feathers","HP","Drape moonlit lace over an amber keep. The first note wakes the forest."],["solstice","Ice Light Storm",254,"dawn rime","Sun disc","HP","Let the dawn chorus reach the fangs of winter. The sun holds still above the ice."]],ur=Object.freeze(im.map(n=>n[0])),$h=Object.freeze(Object.fromEntries(im.map(([n,e,t,i,r,s,o],a)=>{let l=Yr.dragons.find(T=>T.id===n),[c,u,f,d,p,g]=l?[l.name,Jh[n][0],l.role,l.skill,l.passive.name,$p(n)]:Q_[n],x=Object.freeze(i?i.split(" "):[]),m=Object.freeze(e.split(" ")),h={Tank:.69,Bruiser:.57,Controller:.53,Mage:.41,Healer:.54,Assassin:.35}[f],M=(u+1)*(s==="HP"?4:1),b=Math.round(2*t*h)+(s==="HP"?M:0),y=Math.round(t*(1-h)/2)+(s==="Attack"?M:0);return[n,Object.freeze({id:n,no:a+1,name:c,tier:u,rarity:ha[u],elements:m,role:f,skill:d,trait:r,traitStat:s,traitBonus:M,passive:p,effect:g,power:t,hp:b,attack:y,parents:x,hint:o})]})))});var sm=ct(()=>{rm()});function We(n,e,t,i,r,s){let[o,a,l,c,u,f,d,p,g]=s.split(" ").map(x=>"#"+x);Kh[n]=Object.freeze({element:e,secondary:r===e?void 0:r,tip:i,wing:t,mark:r,main:o,shadow:a,light:l,belly:c,horn:u,accent:f,glow:d,ink:p,membrane:g})}function Js(n){if(!Object.hasOwn(om,n))throw new RangeError("Unknown species");return om[n]}var Kh,om,Tl=ct(()=>{sm();Kh={};We("ember","fire","fire","fire","fire","dc4030 9d2330 fb6d39 ffd291 ffe3a5 ff9224 fff17b 8a1d2e ffa43b");We("nightveil","dark","dark","dark","dark","383c50 181c31 535a6c 799abe b4eaff 4fc5fa 94faff 101228 33446d");We("voltclaw","volt","volt","volt","volt","ffbf19 dd740e ffee50 fff0a2 383451 ffef3d fffdbb 19152e ffe33f");We("ashdrift","smoke","smoke","smoke","smoke","897f94 4d435d bcb0c5 ebdccd d2c2c4 f2c3ab fff4df 3e334b b7a2bb");We("cinderwing","fire","smoke","smoke","smoke","c85130 832833 ff8d3e ffc085 473549 ff9732 ffda87 46293a 92616d");We("duskfire","fire","dark","fire","dark","722039 2e1830 c9393b e58e68 efb493 ff6232 ffd074 231731 481d3a");We("wraith","smoke","smoke","dark","dark","574780 30254f 8e79ae c4c5ea e5d7ff b58df8 78fcf1 261e4a 635999");We("sunburst","fire","fire","volt","volt","ef6824 b33318 ff9e20 ffe9a3 743d30 ffc821 fff894 853025 ffac26");We("tempest","smoke","volt","smoke","volt","4b638e 29305b 8ea7bc efdfbc fcf0a7 ffd144 fff8ac 272543 929bc7");We("nightbolt","dark","dark","volt","volt","33234f 211339 6747a0 9381cc e8e3ff bb77ff ffec8c 160e2f 58309e");We("brook","smoke","water","water","smoke","27bccc 126487 62faf0 fdebc4 fff2c9 25f3e3 9bfffc 14508a 54efed");We("fern","fire","leaf","leaf","smoke","88ac30 416220 bde748 ffde91 b18550 eadc4b f7ff9c 395c21 aed32e");We("brine","volt","water","volt","volt","3988ad 1e497d 72e5ef f1dca0 404273 fbd16b fff0ab 152b5d 44bfc6");We("briar","dark","leaf","stone","dark","326853 162a36 4b9979 acbfa0 e8b684 e18083 ffade8 2d1b41 6b2673");We("umbra","dark","dark","dark","volt","251447 130c2c 572d76 8c638f c6a0ff fc56ba ffe5ab 140c33 9b307a");We("kite","volt","volt","volt","volt","7543c1 43218a ad6dee f9da9d ffee9f eaff7f fff8bf 3a1d6f b588e4");We("cinder","fire","stone","stone","fire","b95f39 622a28 df8851 f2b166 f5b95a edb051 ffef99 492332 b07034");We("opal","smoke","water","ice","dark","637ed2 2c448c 78bcfb c3f1f8 fbe8ff c89ae7 fffbf9 2d3983 d5bbf4");We("thicket","fire","leaf","stone","smoke","4d8444 234837 79bb51 e4e7a8 b7794e edbd58 f7eb94 533429 91b738");We("aurora","volt","water","ice","smoke","654ac9 302178 9e8dfe dfcaff 95efff 62ffad e7ff8c 37267a e965d7");We("star","fire","fire","fire","fire","e66331 aa3024 fda330 ffeaae fff5bb e8bd43 fffebb c74223 fcda50");We("sunroot","fire","leaf","petal","fire","78a22e 525722 b3d33f f8df99 d0882f ff8334 fff86a 782a19 ffad25");We("skytide","smoke","water","smoke","volt","5482c8 284a9d 86bbff ddeaff f3eeff ffc148 ffed91 3d346e 9bdcfb");We("jade","smoke","leaf","water","smoke","119675 0f455d 3ae4a9 e0ffbf 9af5d4 85ffb5 f6ffcb 124d51 8df590");We("puff","smoke","smoke","water","smoke","60c7ca 247389 8fe8ec fcf6d4 8c94ea f5afd7 fdeeff 3c6ea5 b7eefa");We("sprig","fire","leaf","water","dark","5fbb8d 236847 8ae655 e8f0ae c7ee86 48d7cd d3fef9 23654a 8aee95");We("flint","fire","stone","stone","dark","634647 3c252b 87605a e49d60 e3c490 ff6426 ffd657 281a27 cf4422");We("ribbon","volt","smoke","fire","volt","d04d93 782356 f784be fde6a1 fdf183 fedd37 fffba5 702879 f87072");We("coral","smoke","petal","water","fire","317cc3 253470 5bbee9 f8d6c0 ffaf90 ff836d ffe4bc 3b4173 f37d92");We("acorn","fire","stone","leaf","smoke","985a31 553123 c28941 f3d684 f3c65d 99c54c eeff83 52271e b57631");We("candle","fire","petal","fire","smoke","ef9233 ab431d f9c755 fff6be fff5ce ffda44 fff88c 6c3618 d45f23");We("squall","volt","stone","volt","volt","4e5aa2 182a4c 839be1 e8c788 e9bd69 ffdf44 fdf4a8 2c2148 b78346");We("glacier","smoke","ice","ice","dark","6babd0 355692 b6f5ff deffff f0edff 40d7ef fcffff 395b9e 99efff");We("orchid","smoke","petal","petal","smoke","33a78f 1c5766 69edb1 f8fbc1 fcc0f4 f383cb ffdfd6 76377e f389bd");We("comet","fire","stone","fire","volt","c6344c 7e1731 fd6d41 fcc584 f5d378 f58423 fff17b 501931 ea5738");We("eclipse","dark","volt","dark","dark","40408b 251849 6d59bd c0acf4 efc559 fbd160 fcfabc 1a1446 9470de");We("dew","smoke","leaf","water","smoke","66d7b5 247680 a7f6c7 fff0c5 a7e87a 26e6ff dcffff 164864 76dca4");We("soot","fire","fire","smoke","smoke","614656 301e34 99654e f0b382 ffaf56 ff7130 ffdb62 20132c c95d35");We("thimble","fire","leaf","stone","dark","b37345 6d2f32 ebaa55 ffe49a c9e092 aed858 ffe586 502332 8aae35");We("glass","dark","ice","ice","dark","234c68 122234 478aa4 ddf1fb 8afcfb 5cdaff f8ffff 12243b 47cacf");We("nettle","volt","volt","leaf","volt","6db426 187160 c3e338 f6f7a4 195443 f3ff4f fffec5 10382c 87cf23");We("moth","fire","petal","petal","fire","ef812a b7391b ffcf53 fff2cf ffe1a1 fff064 fffff0 6a2831 ffbe22");We("bell","smoke","water","petal","dark","829df2 424d95 b2edff effcff f6deff df9adc fff7f0 302858 a4b6f4");We("hook","volt","dark","stone","fire","ac2248 5d163d f35533 fbd7a7 ffd485 f69432 fff756 491b37 f4614a");We("fox","dark","smoke","petal","dark","ca482f 501838 ff8340 ffdcaf fff6d6 54e6ea bdffff 38152c 682556");We("amber","fire","stone","stone","volt","db850e 8e3016 ffc448 fff3b2 55342b 6cf29d fff876 54231e fdaa28");We("lace","dark","petal","leaf","dark","614f9c 272049 a481de ebdfff efc3fc ff9cce fffbff 23194a bd96f2");We("rime","smoke","ice","stone","volt","3d65b2 182e5a 69affc d0effa c4f8ff 45f1df edfffc 112846 769fd7");We("dawn","fire","petal","petal","smoke","ea6480 982148 ffa591 fff1b7 ffd584 ffbc27 fffbb8 702541 f99f51");We("solstice","dark","ice","ice","volt","103d67 0d163a 18679b f4edd8 d7ffff ffb326 fffca9 0d1332 26abdb");om=Object.freeze(Object.fromEntries(ur.map(n=>{if(!Kh[n])throw new Error("Missing visual recipe for "+n);let{tier:e,name:t,role:i}=$h[n];return[n,Object.freeze({...Kh[n],id:n,name:t,tier:e,role:i})]})))});function tb(n,e,t){let i=n.geometry;for(let r=0;r<t;r++){let g=function(x,m){let h=ni(x,m)*s.count+Oi(x,m);if(p.has(h))return p.get(h);let M=l.length/3,b=new O;for(let y=0;y<3;y++)l.push((l[x*3+y]+l[m*3+y])*.5),b.setComponent(y,(c[x*3+y]+c[m*3+y])*.5),u.push((u[x*3+y]+u[m*3+y])*.5);return c.push(...b.normalize().toArray()),p.set(h,M),M},{position:s,normal:o,color:a}=i.attributes,l=Array.from(s.array),c=Array.from(o.array),u=Array.from(a.array),f=i.index.array,d=[],p=new Map;for(let x=0;x<f.length;x+=3){let m=f[x],h=f[x+1],M=f[x+2];if([m,h,M].some(b=>e*l[3*b+2]>.21&&tn(l[3*b]+.186)<.52&&tn(l[3*b+1]+.198)<.44)){let b=g(m,h),y=g(h,M),T=g(M,m);d.push(m,b,T,b,h,y,T,y,M,b,y,T)}else d.push(m,h,M)}i.setIndex(d);for(let[x,m]of[["position",l],["normal",c],["color",u]])i.setAttribute(x,new Ue(m,3))}}function Al(n,e,t){let i=n.geometry,r=i.attributes,s=i.index.array,o=[],a=[],l=[],c=[],u=[],f=({p:g,n:x,c:m},h)=>(o.push(...g.toArray()),a.push(...x.toArray()),l.push(...(h?t:m).toArray()),l.length/3-1);for(let g=0;g<r.position.count;g++){let x=new O().fromBufferAttribute(r.position,g),m={p:x,n:new O().fromBufferAttribute(r.normal,g),c:new ie().fromBufferAttribute(r.color,g),d:e(g,x)};u.push(m),f(m,m.d>=0)}let d=new Map;function p(g,x){let m=ni(g,x)*u.length+Oi(g,x);if(!d.has(m)){let h=u[g],M=u[x],b=h.d/(h.d-M.d),y={p:h.p.clone().lerp(M.p,b),n:h.n.clone().lerp(M.n,b).normalize(),c:h.c.clone().lerp(M.c,b),d:0};d.set(m,[f(y,!1),f(y,!0)])}return d.get(m)}for(let g=0;g<s.length;g+=3){let x=[[],[]];for(let m=0;m<3;m++){let h=s[g+m],M=s[g+(m+1)%3],b=+(u[h].d>=0);if(x[b].push(h),b!==+(u[M].d>=0)){let y=p(h,M);x[0].push(y[0]),x[1].push(y[1])}}for(let m of x)for(let h=2;h<m.length;h++)c.push(m[0],m[h-1],m[h])}i.setAttribute("position",new Ue(o,3)),i.setAttribute("normal",new Ue(a,3)),i.setAttribute("color",new Ue(l,3)),i.setIndex(c)}function cm(n,e,t){let{root:i}=n,r=qt(e.main),s=qt(e.shadow),o=qt(e.light),a=qt(e.belly),l=qt(e.horn),c=qt(e.accent),u=qt(e.glow),f=qt(e.ink),d=e.id==="voltclaw",p=e.secondary==="volt"||d,g=e.element==="dark",x=e.element==="smoke",m=new ie,h=T=>T<.72?s.clone().lerp(r,hr((T-.36)/.36)):r.clone().lerp(o,hr((T-.72)/.29)),M=d?f:e.id==="duskfire"?qt("#ff7345"):g?qt("#60d2ff"):p?c:s;if(e.id!=="ember"&&i.traverse(T=>{if(!(T instanceof Je))return;let S=T.name,w=T.geometry,C=w.attributes.color;if(/wing|flame|mouth|tongue|wisp|ember curl/i.test(S))return;let _=S==="Crests and horns",v=S.startsWith("Amber iris"),A=S.endsWith("paw"),P=S==="Tapered tail";for(let R=0;R<C.count;R++){m.fromBufferAttribute(C,R);let{r:D,g:F,b:L}=m,U;if(v){if(D>.96&&L>.43)continue;D>.75&&F>.35&&L>.13?U=qt("#eaf7ff"):F<.04&&D<.2?U=qt("#0d1025"):D<.27?U=f:U=(d?qt("#eb6107"):c).clone().lerp(d?qt("#ffe781"):u,hr(F*1.5))}else if(S==="Chin")U=a.clone().lerp(qt("#fff3e1"),.14);else if(_&&L>.057)U=l.clone().lerp(d?f:s,.65*hr(1.16-F*1.35));else if(_&&F>.145)U=(d?f:c).clone().lerp(d?s:u,hr(F*1.8-.25)*.37);else if(S==="Crown and muzzle"&&D<.32)U=f;else if(A&&F>.21)U=(d?f:l).clone().multiplyScalar(.72+.36*F);else if(!_&&(F>.205||P&&R%(t?16:26)<=(t?5:8)))U=a.clone().multiplyScalar(.52+.76*ni(1,F/.68)),P&&F<.24&&U.lerp(s,hr(1-F*3.2));else if(U=h(D),_&&U.lerp(f,.11),P&&U.lerp(s,.42*hr((R/C.count-.52)*2.6)),S.endsWith("shank")||A){let N=A?1:hr(.6-w.attributes.position.getY(R)*1.3);d?U.lerp(f,N*N):(g||x)&&U.lerp(s,.56*N)}C.setXYZ(R,U.r,U.g,U.b)}if(P){let R=t?16:26,D=t?5:8,F=t?24:44;Al(T,(L,U)=>{let N=Math.floor(L/R)/F,G=L%R,H=tn(2*(G-D-1)/(R-D-2)-1);if(G<=D||N>.825||N<.218)return-.06;let V=N-.081*H*H;return p?Oi(...[.262,.421,.581,.731].map((ae,ce)=>.059-.008*ce-.031*H-tn(V-ae))):g||e.id==="duskfire"?Oi(...[.383,.558].map(ae=>.024-.023*H-tn(V-ae))):.055-.033*H-tn(N-.625+.069*am(H*eb*1.6))},M)}S==="Breast and neck"&&(p||g||e.id==="duskfire")&&Al(T,(R,D)=>{let F=D.x,L=D.y+1.94,U=tn(D.z),N=Oi(...[-.98,-.42,.12,.64].map(V=>.17-tn(F-V-.31*U)-.13*U));if(L<1.5)return-.2;let G=ni(N,L-1.88,1.06-F),H=ni(1.73-F,.147-tn(L-3.29+.42*(F-1.1)),.162-.2*(F-1.1));return Oi(G,H)},M)}),e.tier>=1){let T=i.getObjectByName("Tapered tail");Al(T,(S,w)=>ni(-w.x-1.04,.117-tn(w.y-.303+.32*(w.x+1.75))),u)}if(e.id==="ember"&&e.tier===0&&e.mark==="fire")return;let b={fire:"#ffae46",dark:"#67ddff",volt:"#ffe13b",smoke:"#ded3ed"}[e.mark],y=(d||e.id==="sunburst")&&e.mark==="volt"?f:qt(b).lerp(e.tier>=2?u:r,e.tier>=2?.18:.14);i.traverse(T=>{if(!(T instanceof Je)||!T.name.includes("Hind")||!T.name.endsWith("upper"))return;let S=T.name.includes(" R ")?1:-1;tb(T,S,2),Al(T,(w,C)=>{let _=C.x+.186,v=C.y+.198,A=_-.46*v,P=C.z*S-.198,R=(F,L,U)=>ni(L-tn(A-F)-.21*tn(v),U-tn(v)),D=R(0,.144,.34);return e.mark==="fire"&&(D=Oi(R(-.04,.136,.32),R(.21,.081,.19))),e.mark==="dark"&&(D=ni(.297-Math.hypot(_,v),Math.hypot(_-.136,v-.115)-.236)),e.mark==="smoke"&&(D=ni(.315-tn(_),.119-tn(v+.105*am(9*_)))),e.mark==="volt"&&(D=Oi(R(-.165,.122,.36),R(.19,.104,.28))),ni(D,P)},y)})}var ni,Oi,am,tn,eb,hr,qt,lm=ct(()=>{Pt();({min:ni,max:Oi,sin:am,abs:tn,PI:eb}=Math),hr=n=>Oi(0,ni(1,n)),qt=n=>new ie(n)});function nb(n,e,t){if(e===2)return 0;let i=(r,s,o)=>Cl(0,um((t-r)/(s-r),(o-t)/(o-s)));return n==="dark"?e?.159*i(.32,.45,.54):.25*i(.18,.33,.43)+.108*i(.46,.54,.64):n==="volt"?(e?.233:.289)*i(0,.45,.53):n==="smoke"?(.12-.018*e)*ii(nn(2*rn*t),2)*(.6+t*.42)+.032*nn(rn*2*t):n==="water"?.13*ii(nn(2*rn*t),2)*(1-.38*t):n==="leaf"?.095*ii(nn(rn*t),3)*t:n==="ice"?(e?.13:.18)*(i(0,.26,.47)+i(.47,.75,1)):n==="petal"?.088*ii(nn(rn*t),14):0}function hm(n,e,t){if(e.id==="ember"&&e.wing==="fire")return;let{wing:i,tier:r}=e,s=rb[e.id],o=new ie(e.ink),a=new ie(e.glow),l=new ie(e.shadow),c=new ie(e.membrane),u=new ie(e.light),f=new ie(e.accent),d=t?11:20,p=t?[9,9,4]:[15,15,7],[g,x,m]=ib[i],h=new ie,M=new O,b=new O;for(let y of["Right wing","Left wing"]){let S=n.root.getObjectByName(y).geometry,w=S.getAttribute("position"),C=S.getAttribute("color"),_=0;for(let[v,A]of p.entries())for(let P of[!0,!1]){for(let R=0;R<=A;R++){let D=R/A,F=4*D*(1-D),L=Cl(0,nb(i,v,D)),U=(1-.8*ii(1-D,5))*(1-.77*ii(D,5)),N=v===2?0:g-(v===1&&i==="petal"?.104:0);for(let G=d;G>=0;G--){let H=_+G*(A+1)+R,V=G/d,ae=G*(1-V*L),ce=Math.floor(ae),fe=_+ce*(A+1)+R;if(M.fromBufferAttribute(w,fe),ce<d&&M.lerp(b.fromBufferAttribute(w,fe+A+1),ae-ce),v===0&&i==="volt"&&(M.x-=.338*L*V*V),v===0&&i==="ice"&&(M.x-=.195*L*V*V),M.y-=F*N*ii(ae/d,3),v<2&&(i==="leaf"&&(M.y+=.14*nn(2*rn*D)*V*V*V,M.z+=Math.sign(M.z)*.074*F*V*V),i==="stone"&&(M.y+=.11*V*V*(Cl(0,4*El(D-.5)-1)-1)),i==="ice"&&(M.y-=.119*V*V*Cl(0,1-4*El(D-.47)))),w.setXYZ(H,M.x,M.y,M.z),h.copy(o).lerp(c,(.26+.74*U)*(.34+.66*V)),v<2){if(i==="volt")h.lerp(f,.48*U*ii(V,1.5)),h.multiplyScalar(1+.56*U*V),h.lerp(o,Ot(.72,.795,V));else{if(h.lerp(f,x*U*ii(V,2.8)),i==="leaf"){let le=1-Ot(0,.111,El(D-.56+.295*V));h.lerp(a,le*(.2+.43*V))}i==="ice"&&h.lerp(a,.39*Ot(.42,.46,D)),i==="stone"&&(h.multiplyScalar(D<.48?.86:1.18),h.lerp(o,.82*Ot(.68,.76,V)),h.lerp(f,.45*Ot(.8,.92,V))),h.lerp(a,ii(V,m)*(i==="stone"?.26:.97)),h.multiplyScalar(1+.36*U*V)}if(e.id==="moth"||e.id==="lace"){let le=Math.hypot((D-.5)*1.64,(V-.62)*2.47);if(e.id==="moth")h.lerp(o,1-Ot(.49,.62,le)),h.lerp(a,1-Ot(.32,.45,le)),h.lerp(o,1-Ot(.21,.28,le));else{let Y=El(V-.75+.104*nn(rn*D));h.lerp(a,U*(1-Ot(.012,.082,Y))),h.lerp(f,1-Ot(.13,.31,le))}}if(e.id==="solstice"||e.id==="dawn"){let le=e.id==="solstice",Y=Ot(.3,.84,V+.14*nn(3*rn*D));h.lerp(le?u:f,Y*U),h.lerp(le?f:a,Ot(.77,.91,V)),h.lerp(a,Ot(.92,.98,V))}P||h.multiplyScalar(.9)}else h.multiplyScalar(.76);C.setXYZ(H,h.r,h.g,h.b)}}_+=(d+1)*(A+1)}for(let v=_;v<w.count;v++){let A=Ot(.23,.84,C.getX(v));if(h.copy(o).lerp(l,(.16+.76*A)*(i==="volt"?.074:1)),h.lerp(u,ii(A,3)*(i==="volt"?.04:.36)),r>=3){let P=Ot(.84,1.4,w.getY(v));h.lerp(a,P*P*A*(r===4?.88:.53))}C.setXYZ(v,h.r,h.g,h.b)}for(let v=0;v<w.count;v++){let A=w.getX(v),P=w.getY(v),R=Ot(1.16,2.9,-A);if(i==="volt"&&w.setXY(v,A-.055*R,P+.42*R-.18*nn(rn*R)),i==="dark"&&w.setXY(v,A-.035*R,P+.102*R),i==="smoke"&&w.setXY(v,A+.046*R,P+.21*R+.13*nn(rn*R)),i==="water"&&w.setXY(v,A-.105*R,P+.173*R-.038*nn(2*rn*R)),i==="leaf"&&w.setXY(v,A+.026*R,P+.172*R+.155*nn(rn*R)),i==="petal"&&w.setXY(v,A+.184*R,P+.505*R+.14*nn(rn*R)),i==="stone"&&w.setXY(v,A+.211*R,P+.399*R+.132*um(R*2,2-R*2)),i==="ice"&&w.setXY(v,A-.065*R,P+.39*R-.105*nn(rn*R)),s){let D=w.getX(v),F=w.getY(v),L=Ot(.35,2.54,-D);w.setXY(v,D+s[0]*L,F+s[1]*L+s[2]*nn(rn*L))}}S.computeVertexNormals(),S.computeBoundingSphere(),w.needsUpdate=C.needsUpdate=!0}}var nn,rn,Cl,um,ii,El,Ot,ib,rb,fm=ct(()=>{Pt();({sin:nn,PI:rn,max:Cl,min:um,pow:ii,abs:El}=Math),Ot=(n,e,t)=>or.smoothstep(t,n,e);ib={fire:[0,.8,12],smoke:[.146,.42,12],dark:[.095,.24,12],volt:[.265,0,0],water:[.015,.65,7],leaf:[.443,.52,16],stone:[.375,.16,15],ice:[.39,.37,6],petal:[.642,.44,5]},rb={moth:[.52,.68,.04],lace:[.11,.29,0],hook:[.19,.58,-.38],dawn:[.64,.73,.15],glass:[.54,.735,-.04],nettle:[.44,.41,0],amber:[.21,.17,.34],thimble:[.21,.17,.34],solstice:[.43,.51,.16]}});function dm(n,e,t,i,r,s){let o=[],a=[],l=[];for(let f=0;f<=e;f++){let[d,p,g]=r(f);for(let x=0;x<t;x++){let m=ef(2*fa*x/t),h=zn(2*fa*x/t),M=d.clone().addScaledVector(p,m).addScaledVector(g,h);if(o.push(...M.toArray()),a.push(...s(f/e,m,h).toArray()),f<e){let b=f*t+x,y=f*t+(x+1)%t;l.push(b,b+t,y,y,b+t,y+t)}}if(f===0||f===e){let x=(e+1)*t+(f?1:0);for(let m=0;m<t;m++){let h=f*t+m,M=f*t+(m+1)%t;f?l.push(x,M,h):l.push(x,h,M)}}}for(let f of[0,e])o.push(...r(f)[0].toArray()),a.push(...s(f/e,0,0).toArray());let c=new tt;c.setAttribute("position",new Ue(o,3)),c.setAttribute("color",new Ue(a,3)),c.setIndex(l),c.computeVertexNormals();let u=new Je(c,i);return u.name=n,u}function Rl(n,e,t,i,r,s=!1){let o=new ft(e.map(([c,u,f])=>js(c,u,f))),a=new ft(e.map(([,,,c,u])=>js(c,u,0)),!1,"catmullrom",.35),l=(e.length-1)*(t?2:4);return dm(n,l,t?12:24,i,c=>{let u=c/l,f=o.getTangent(u),d=a.getPoint(u),p=js(f.y,-f.x,0).normalize(),g=p.clone().cross(f).normalize(),x=s?.033*wn((u-.1)*7)*wn((.76-u)*7)*(1-ef(54*u-1)):0;return d.x+=x,d.y+=x*.63,[o.getPoint(u).addScaledVector(p,x),p.multiplyScalar(Qh(.002,d.x)),g.multiplyScalar(Qh(.002,d.y))]},r)}function ab(n,e){let t=new ie(2179991).lerp(new ie(n.shadow),.2),i=new ie(3727103).lerp(new ie(n.glow),.52);n.element==="smoke"&&(t.lerp(new ie(n.shadow),.85),i.lerp(new ie(n.accent),.78));let r=new ie(16056319),s=pm(),o=(u,f)=>{let d=wn(1-Math.abs(f+.11*zn(8*u))**1.8);return t.clone().lerp(i,wn(d*1.85)).lerp(r,wn((d-.64)*4)*zn(fa*u)).lerp(i,.45*wn((u-.69)*4))},a=Rl("Ghost light",[[-.1,.02,.025,.025,.022],[.035,.21,.105,.21,.21],[.26,.44,.08,.31,.3],[.4,.72,.02,.308,.377],[.37,.97,-.09,.25,.31],[.168,1.21,-.136,.199,.233],[.065,1.472,-.079,.141,.173],[.14,1.726,.048,.092,.113],[.31,1.881,.099,.047,.05],[.51,1.969,.1,.003,.003]],e,s,o),l=Rl("Ghost ribbon",[[0,.23,.088,.096,.09],[-.235,.404,.035,.157,.159],[-.41,.677,-.035,.129,.12],[-.394,.892,-.079,.099,.131],[-.294,1.085,-.082,.065,.077],[-.248,1.305,-.087,.04,.048],[-.359,1.536,-.126,.003,.003]],e,s,o),c=Rl("Ghost curl",[[.26,.582,.014,.109,.091],[.534,.738,.044,.138,.153],[.753,.937,.085,.075,.09],[.822,1.128,.112,.044,.051],[.808,1.274,.117,.003,.003]],e,s,o);return a.add(l,c),a}function cb(n,e){let t=new ie(4602207).lerp(new ie(n.shadow),.52),i=new ie(14671861).lerp(new ie(n.glow),.23),r=new ie(9866154).lerp(new ie(n.light),.38),s=new ie(n.accent);return Rl("Billowing smoke",[[-.11,.024,.01,.04,.032],[.019,.2,.136,.204,.227],[.279,.405,.13,.183,.203],[.478,.718,.07,.209,.25],[.576,1.119,-.06,.254,.286],[.417,1.457,-.154,.257,.31],[.09,1.593,-.168,.243,.308],[-.228,1.536,-.108,.207,.245],[-.443,1.337,.018,.147,.214],[-.464,1.038,.17,.125,.179],[-.298,.839,.213,.114,.132],[-.064,.86,.191,.083,.092],[.043,1.04,.135,.051,.057],[.004,1.169,.086,.029,.037],[-.117,1.242,.068,.003,.003]],e,new yt({vertexColors:!0,side:it,roughness:.84}),(o,a)=>t.clone().lerp(r,wn(.15+o+.36*a)).lerp(i,wn(1.49*a-.45)*wn(5*o)).lerp(s,.85*wn(1-o*3.6)),!0)}function lb(n,e){let t=[[-.145,.041,-.089,.023,.043,.031],[-.213,.342,.245,.188,.106,.197],[-.057,.715,.882,1.245,-.035,.251],[-.59,.648,.213,1.145,.03,.244],[.025,1.305,.464,1.515,.149,.196],[.692,2.016,.7,2.019,.092,.003]],i=new ie(14970880).lerp(new ie(n.ink),.33),r=new ie(16759296).lerp(new ie(n.accent),.17);n.element==="dark"&&(i.lerp(new ie(n.shadow),.86),r.lerp(new ie(n.accent),.94));let s=new ie(16776148),o=new ie(16776620).lerp(new ie(n.glow),.21);return dm("Thunderbolt",t.length-1,e?16:32,pm(),a=>{let[l,c,u,f,d,p]=t[a];return[js((l+u)*.5,(c+f)*.5,d),js((u-l)*.5,(f-c)*.5,0),js(0,0,p)]},(a,l,c)=>i.clone().lerp(r,wn(c*c*2.7)).lerp(o,wn((c*c-.55)*5)).lerp(s,.42*wn(a*3-2)))}function mm(n,e,t){if(e.tip==="fire")return()=>{};let i=n.fire.parent;for(let o of[...i.children])o!==n.fire&&i.remove(o);let r=e.tip==="dark"?ab(e,t):e.tip==="volt"?lb(e,t):cb(e,t);i.add(r);function s(o,a,l){let c=2*fa*l,u=o==="strike"?zn(fa*l)**2:0,f=e.tip==="volt",d=e.tip==="dark",p=f?.042*ob(zn(3*c),8):d?.043*zn(2*c):.048*zn(c);i.scale.set(1-p*.56+u*.07,1+p+u*.092,1+p),r.rotation.set(.043*ef(c),.068*zn(c),f?.019*zn(c*4):.06*zn(c)),d&&(r.children[0].rotation.z=.095*zn(2*c),r.children[1].rotation.z=.052*zn(3*c))}return s("idle",0,0),s}var fa,zn,ef,Qh,sb,ob,wn,js,pm,gm=ct(()=>{Pt();({PI:fa,sin:zn,cos:ef,max:Qh,min:sb,pow:ob}=Math),wn=n=>sb(1,Qh(0,n)),js=(n,e,t)=>new O(n,e,t);pm=()=>new Wt({vertexColors:!0,side:it,toneMapped:!1})});function hb(n,e,t,i,r,s){let o=i==="stone"||i==="ice",a=i==="leaf",l=(e.length-1)*(o?1:t?2:4),c=o?6:t?12:20,u=new ft(e.map(([h,M,b])=>tf(h,M,b))),f=new ft(e.map(([,,,h,M])=>tf(h,M,0)),!1,"catmullrom",.34),d=[],p=[],g=[];for(let h=0;h<=l;h++){let M=h/l,b=u.getPoint(M),y=u.getTangent(M),T=tf(y.y,-y.x,0).normalize(),S=T.clone().cross(y).normalize(),w=f.getPoint(M);for(let C=0;C<c;C++){let _=pa*2*C/c+(o?.36:0),v=o?da(_):xm(da(_))*Mi(da(_))**1.35,A=xm(zi(_))*Math.sqrt(Pl(0,1-v*v)),P=a?1-.56*Mi(v)+.15*pt(1-Mi(v)*8):1,R=b.clone().addScaledVector(T,v*Pl(.002,w.x)).addScaledVector(S,A*Pl(.002,w.y)*P);d.push(...R.toArray()),p.push(...r(M,v,A).toArray());let D=h*c+C,F=h*c+(C+1)%c;h<l&&g.push(D,D+c,F,F,D+c,F+c),h===0&&g.push((l+1)*c,D,F),h===l&&g.push((l+1)*c+1,F,D)}}for(let h of[0,1])d.push(...u.getPoint(h).toArray()),p.push(...r(h,0,0).toArray());let x=new tt;x.setAttribute("position",new Ue(d,3)),x.setAttribute("color",new Ue(p,3)),x.setIndex(g),x.computeVertexNormals();let m=new Je(x,s);return m.name=n,m}function fb(n,e,t){let i=new ot;i.name="Fin cluster";let r=n==="stone",s=n==="ice",o=n==="water",a=new yt({vertexColors:!0,flatShading:r||s,roughness:r?.69:s?.26:.48,side:it}),l=Tn(e.shadow),c=Tn(e.light),u=Tn(e.main),f=Tn(e.glow),d=Tn(e.accent),p=Tn("#fffcef");function g(h,M,b,y=n){i.add(hb(h,M,t,y,b,a))}let x=(h,M,b)=>l.clone().lerp(d,pt(.1+1.24*h+.3*b*b)).lerp(f,pt(2.4*h-1.22+.27*M)),m=(h,M,b)=>d.clone().lerp(f,pt(.21+.5*b*b+.12*M)).lerp(p,pt(3*h-2.2));if(e.id==="dew"){for(let h of[-1,1])g("Cupped leaf "+h,[[-.1,.03,.05,.05,.05],[h*.18,.21,.09,.16,.15],[h*.49,.38,.11,.154,.165],[h*.71,.75,.07,.004,.004]],M=>l.clone().lerp(Tn(e.horn),M),"leaf");g("Dewdrop",[[0,.19,.08,.06,.06],[.05,.4,.11,.34,.34],[.1,.8,.08,.48,.48],[.127,1.18,0,.35,.35],[.18,1.51,-.03,.164,.164],[.33,1.89,-.04,.006,.006]],m)}else if(e.id==="thimble"){g("Burr",[[-.1,.04,.06,.06,.06],[.03,.4,.05,.46,.45],[.11,.87,.02,.57,.54],[.17,1.45,-.06,.36,.35],[.2,1.64,-.1,.05,.05]],h=>l.clone().lerp(c,h),"petal");for(let h of[-1,1])for(let M=0;M<3;M++){let b=.4+M*.35,y=.1+h*(.36-.03*M*M);g("Burr thorn "+h+" "+M,[[y,b,.04,.16,.19],[y+.17*h,b+.19,.06,.13,.16],[y+.41*h,b+.44,.035,.003,.003]],x)}}else if(e.id==="bell")g("Ice stem",[[-.09,.02,.02,.075,.06],[-.22,.54,.1,.105,.1],[-.33,1.35,.12,.09,.095],[-.1,1.78,.02,.084,.086],[.35,1.77,.02,.071,.067],[.476,1.4,0,.061,.065]],m),g("Bell cup",[[.47,1.54,0,.058,.05],[.47,1.38,.02,.28,.25],[.47,.98,.05,.307,.29],[.47,.76,.07,.489,.43],[.47,.69,.07,.46,.41]],x),g("Bell clapper",[[.47,.74,.07,.1,.1],[.47,.57,.07,.137,.125],[.47,.43,.07,.015,.015]],m);else if(e.id==="hook"||e.id==="lace"){let h=e.id==="hook";g(h?"Scythe":"Moon arc",[[-.08,.035,.04,.08,.09],[-.28,.4,.08,.214,.244],[-.46,.972,.05,.216,.213],[-.248,1.58,-.04,.197,.161],[.31,1.822,-.106,.151,.147],[.784,1.56,-.11,.088,.083],[.881,1.169,-.1,.003,.003]],x,"petal"),h?g("Hook barb",[[-.237,.423,.047,.136,.15],[.145,.503,.071,.122,.13],[.484,.752,.05,.003,.003]],m):g("Moonstone",[[.16,1.81,-.079,.03,.035],[.16,1.29,-.067,.029,.031],[.16,1.02,-.05,.246,.23],[.16,.709,.007,.003,.003]],m,"ice")}else if(e.id==="fox")for(let h of[0,-1,1]){let M=h?.73:1;g("Fox plume "+h,[[-.068,.032,.034,.054,.083],[.38*h,.52*M,.04,.17,.167],[.11+.57*h,1.07*M,.13,.23,.21],[.21+.71*h,1.47*M,.03,.126,.112],[.13+.72*h,1.89*M,-.07,.003,.003]],(b,y,T)=>l.clone().lerp(u,pt(3*b)).lerp(m(b,y,T),pt(8*b-3.15)))}else if(e.id==="amber"){g("Amber shield",[[-.11,.052,.046,.076,.067],[.01,.39,.024,.406,.267],[.08,.941,.013,.834,.41],[.13,1.561,-.073,.74,.324],[.16,1.786,-.069,.277,.138],[.176,1.883,-.081,.002,.002]],(h,M,b)=>l.clone().lerp(Tn("#ff9019"),pt(.14+h+.44*b*b)).lerp(f,pt(h*1.6-.86)));for(let h of[-1,1])g("Resin vein "+h,[[.08,.56,h*.298,.058,.067],[.08,.951,h*.359,.272,.077],[.13,1.288,h*.323,.04,.038]],x)}else if(e.id==="rime")for(let h of[-1,1]){let M=h>0?.25:0;g("Frost fang "+h,[[-.07,.04,.05,.072,.072],[h*.22,.44,.1,.274,.25],[h*.42,.9,.11,.239,.21],[h*.48,1.4+M,.01,.141,.138],[h*.28,1.78+M,-.12,.003,.003]],m)}else if(e.id==="dawn")for(let h of[0,-1,1,-2,2]){let M=Mi(h),b=1-.12*M*M;g("Sun plume "+h,[[-.06,.03,.03,.065,.061],[h*.2,.468*b,.08,.162,.14],[.045+h*.347,1.116*b,.05+M*.081,.23,.14],[.115+h*.401,1.583*b,.02,.167,.094],[.08+h*.461,2.013*b,-.08,.004,.004]],x,"leaf")}else if(e.id==="solstice"){let h=Tn("#ffad18"),M=Tn("#bbffff");for(let b=0;b<8;b++){let y=b*pa/4,T=b%2?.79:1.01,S=(w,C)=>[.05+T*w*zi(y),1.04-T*w*da(y),.028,C,C*.84];g("Ice ray "+b,b?[S(.22,.105),S(.56,.154),S(1,.004)]:[S(.22,.105),S(.56,.154),[-.081,.036,.028,.071,.061]],(w,C,_)=>c.clone().lerp(M,pt(.23+1.3*w+.17*_*_)))}g("Sun disc",[[.05,.523,.03,.063,.043],[.05,.712,.03,.39,.244],[.05,1.04,.03,.546,.319],[.05,1.37,.03,.39,.244],[.05,1.56,.03,.063,.043]],(b,y,T)=>h.clone().lerp(f,pt(1.53*T*T-.5)).multiplyScalar(1.32),"petal")}else if(r||s){let h=l.clone().lerp(u,.22),M=s?Tn("#54f1ff").lerp(f,.21):c.clone().lerp(d,.25),b=(y,T,S)=>{let w=s?pt((y-.36)*1.85):.42*y+.18;return h.clone().lerp(u,pt(y*3)).lerp(M,w).lerp(s?p:d,pt((y-.69)*4)*.75).multiplyScalar(s?1.24+.53*Mi(S)-.32*T:.78+.24*Mi(S)+.14*T)};if(s){g("Glacier peak",[[-.1,.056,.07,.074,.074],[.039,.343,.09,.218,.224],[.116,.827,.012,.277,.298],[.163,1.48,-.075,.197,.216],[.26,2.06,-.135,.004,.005]],b);for(let y of[-1,1]){let T=y>0?.17:0;g("Frost shard "+y,[[.01,.232,.073,.078,.071],[.084+y*.16,.49,.113,.181,.19],[.12+y*.5,.987+T,.128,.168,.19],[.12+y*.78,1.415+T,.053,.003,.003]],b)}g("Frost heart",[[.035,.273,.13,.1,.1],[.091,.592,.31,.19,.166],[.103,.835,.381,.126,.12],[.119,1.17,.512,.004,.004]],b)}else{g("Stone maul",[[-.117,.043,.028,.052,.057],[.024,.228,.125,.212,.207],[.113,.525,.104,.416,.391],[.145,.956,.008,.66,.517],[.169,1.336,-.046,.496,.444],[.095,1.607,-.052,.245,.214]],b);for(let y of[-1,1]){let T=y>0?.14:0;g("Basalt tooth "+y,[[.124,.422,.041,.111,.094],[.122+y*.393,.635,.085,.275,.273],[.122+y*.543,.96+T,.132,.358,.349],[.117+y*.53,1.285+T,.108,.246,.225]],b)}}}else if(o){let h=Tn("#89ffff").lerp(f,.26),M=u.clone().lerp(Tn("#05afdd"),.57),b=(y,T,S)=>l.clone().lerp(M,pt((y-.03)*2.3)).lerp(h,pt(y*.44+.28*Mi(S)+.18*T)).lerp(p,.67*pt((Mi(T)-.83)*6)*pt(y*3)).multiplyScalar(1.16+.76*y);g("Wave crest",[[-.11,.043,.04,.048,.051],[.084,.247,.111,.197,.214],[.39,.54,.113,.244,.201],[.55,.975,.068,.263,.2],[.52,1.417,-.065,.21,.135],[.66,1.745,-.136,.129,.087],[.913,1.963,-.171,.003,.003]],b),g("Wave trough",[[.029,.157,.09,.093,.077],[-.266,.39,.114,.161,.152],[-.536,.648,.076,.197,.17],[-.679,.938,-.018,.134,.107],[-.673,1.191,-.091,.004,.004]],b),g("Wave fold",[[.066,.176,.134,.065,.063],[.176,.502,.297,.166,.122],[.082,.867,.329,.204,.145],[-.148,1.23,.301,.16,.131],[-.225,1.613,.204,.003,.003]],b)}else if(n==="leaf"){let h=c.clone().lerp(d,.3),M=h.clone().lerp(p,.46),b=(y,T)=>{let S=pt(1-Mi(T)*8),w=pt(1-Mi(4*(y-.17*T*T)-Math.round(4*(y-.17*T*T)))*7);return l.clone().lerp(u,pt(.22+y*1.32)).lerp(h,pt(.91*y+.24*T)).lerp(M,(S*.78+w*.29*(1-S))*zi(pa*y)).multiplyScalar(1.18)};g("Spring leaf",[[-.11,.051,.031,.063,.056],[.056,.26,.119,.183,.208],[.208,.694,.02,.35,.23],[.304,1.107,-.102,.417,.267],[.391,1.486,-.141,.266,.17],[.471,1.796,-.135,.104,.078],[.573,1.948,-.095,.003,.003]],b),g("Left leaf",[[.004,.195,.071,.068,.064],[-.22,.439,.114,.23,.156],[-.479,.735,.122,.258,.153],[-.643,1.05,.029,.131,.091],[-.765,1.322,-.041,.003,.003]],b),g("Low leaf",[[.031,.192,.135,.09,.089],[.29,.408,.308,.186,.132],[.602,.568,.355,.212,.14],[.891,.745,.305,.092,.073],[1.068,.896,.182,.003,.003]],b)}else{let h=u.clone().lerp(d,.95),M=d.clone().lerp(f,.56),b=(y,T)=>l.clone().lerp(h,pt(2*y)).lerp(M,pt(.67*y+.18*T)).lerp(p,pt(5*(y-.78))*.83);g("Heart bud",[[-.107,.044,.041,.062,.065],[.025,.238,.118,.171,.206],[.106,.621,.063,.33,.3],[.149,1.09,.012,.36,.346],[.193,1.515,-.038,.244,.274],[.17,1.798,-.075,.006,.006]],(y,T)=>b(y,T,0).lerp(f,pt(y-.39)*.96));for(let y of[-1,1])g("High petal "+y,[[.026,.227,.088,.133,.123],[.1+y*.245,.595,.071,.285,.267],[.131+y*.44,.946,.026,.256,.291],[.141+y*.552,1.241,.02,.132,.132],[.101+y*.786,1.477,-.069,.005,.005]],b),g("Open petal "+y,[[.051,.277,.153,.036,.042],[.104+y*.17,.521,.299,.179,.161],[.11+y*.44,.619,.448,.184,.152],[.107+y*.728,.67,.461,.105,.089],[.128+y*.938,.738,.325,.004,.004]],b)}return i}function ym(n,e,t){let i=n.fire.parent;for(let a of[...i.children])a!==n.fire&&i.remove(a);let r=e.tip,s=fb(r,e,t);i.add(s);function o(a,l,c){let u=c*2*pa,f=a==="strike"?zi(c*pa)**2:0,d=r==="stone"||r==="ice"||e.id==="bell"||e.id==="lace";i.scale.set(1,1,1),s.rotation.set(.031*zi(2*u),.043*zi(u),d?.055*zi(u)+f*.094:.069*zi(u)),d||s.children.forEach((p,g)=>{let x=g%2?-1:1;p.rotation.z=(g?x:0)*(.072*zi(2*u+g*.63)-.106*f),p.rotation.x=.047*da(u+g)})}return o("idle",0,0),o}var pa,da,zi,Mi,Pl,ub,xm,pt,tf,Tn,_m=ct(()=>{Pt();({PI:pa,cos:da,sin:zi,abs:Mi,max:Pl,min:ub,sign:xm}=Math),pt=n=>ub(1,Pl(0,n)),tf=(n,e,t)=>new O(n,e,t),Tn=n=>new ie(n)});function Tm(n,e,t){let i=[],r=[],s=[];function o(l,c,u,f,d){let p=i.length/3;for(let g=0;g<=u;g++)for(let x=0;x<c;x++){let[m,h]=f(g,x*2*db/c);if(i.push(m.x-e[0],m.y-e[1],l*m.z-e[2]),r.push(h.r,h.g,h.b),!g)continue;let M=p+g*c+x,b=p+g*c+(x+1)%c;l>0?s.push(M-c,b-c,b,b,M,M-c):s.push(M-c,M,b,b,b-c,M-c)}if(d){let g=p+(d==="end"?c*u:0);for(let x=1;x<c-1;x++)d==="end"==l>0?s.push(g,g+x,g+x+1):s.push(g,g+x+1,g+x)}}function a(l){let c=new tt;c.setAttribute("position",new Ue(i,3)),c.setAttribute("color",new Ue(r,3)),c.setIndex(s),c.computeVertexNormals();let u=new Je(c,t);u.name=l,n.add(u)}return{loft:o,finish:a}}function Em(n,e,t){let i=e.tier;if(i===0)return wm;let r=n.root,s=r.getObjectByName("Head"),o=new yt({vertexColors:!0,roughness:.38,metalness:.1,side:it}),a=Tm(s,[1.69,3.55,0],o),l=i===4,c=!l&&(e.element==="smoke"||e.element==="dark"),u=C=>new ie(C),f=u(c?"#94c6de":l?"#ffba35":"#e48e47"),d=u(c?"#efffff":l?"#fff1a1":"#ffe5a7"),p=u(c?"#324868":l?"#9f4110":"#7d341b"),g=u(e.ink),x=u(e.shadow),m=u(e.glow),h=Vn(x,g,e.element==="volt"?.95:.35).multiplyScalar(.57),M=t?10:16,b=[[-.154,.192,p],[-.133,.255,p],[-.109,.263,d],[-.086,.253,f],[.096,.219,f],[.118,.222,d],[.143,.199,p],[.155,.154,p]],y=Hn(-.843,.279,.46).normalize(),T=Hn(0,0,1).cross(y).normalize(),S=y.clone().cross(T);for(let C of[-1,1])a.loft(C,M,b.length-1,(_,v)=>{let[A,P,R]=b[_],D=i===1&&(_===3||_===4)?u(e.horn).g<.1?m:h:R;return[Hn(1.543,4.51,.651).addScaledVector(y,A).addScaledVector(T,P*sn(v)).addScaledVector(S,P*Zr(v)),Il(D,.81-.19*sn(v))]});function w(C,_,v){let A=Mm(_.map(([G,H,V])=>Hn(G,H,V))),P=Mm(_.map(([,,,G,H])=>Hn(G,H??G,0))),R=t?8:14,D=(_.length-1)*(t?2:4),F=Hn(0,0,1),L=Hn(0,0,0),U,N;a.loft(C,R,D,(G,H)=>{let V=G/D;if(!H){let ae=A.getTangent(V);L.crossVectors(F,ae).normalize(),F.crossVectors(ae,L).normalize(),N=A.getPoint(V),U=P.getPoint(V)}return[N.clone().addScaledVector(L,Gn(.001,U.x)*sn(H)).addScaledVector(F,Gn(.001,U.y)*Zr(H)),v(V,H)]},"end")}if(i>=2){let C=u(e.horn),_=Vn(x,u(e.main),.47),v=Vn(u(e.accent),m,.26),A=l?[[2.335,4.397,0,.17,.26],[2.248,4.621,0,.256,.272],...Sm[e.element].crest]:[[2.284,4.366,0,.192,.212],[2.139,4.611,0,.215,.205],[1.936,4.914,0,.185,.167],[1.634,5.087,0,.119,.088],[1.455,5.335,0,.002,.002]];w(1,A,(P,R)=>{let D=sn(R),F=l?Vn(f,d,P*.8):Vn(_,v,P*1.3);return Vn(F,l?p:C,l?Ll(D*.6+.04):P*P)})}if(l){for(let P of[-1,1])w(P,[[2.421,4.372,.058,.105,.155],[2.289,4.523,.312,.176,.147],[2.035,4.686,.521,.163,.132],...Sm[e.element].guard],(R,D)=>Vn(Vn(f,d,R),p,.58*Gn(0,sn(D))));let C=Hn(.787,.617,0).normalize(),_=Hn(-C.y,C.x,0),v=u(e.element==="fire"?"#e52b24":e.element==="volt"?"#176bde":e.element==="dark"?"#10b3ee":"#9b69e0"),A=[[1,0,p],[1,.058,f],[.93,.084,d],[.76,.083,f],[.71,.071,p],[.66,.081,Il(v,.39)],[.37,.147,v],[.006,.164,Vn(v,m,.28)]];a.loft(1,8,A.length-1,(P,R)=>{let[D,F,L]=A[P],U=D*(.88+.12*sn(4*R)),N=Hn(2.456,4.548,0).addScaledVector(C,F+.115*Gn(0,sn(R))*D+.017).addScaledVector(_,.306*U*sn(R));return N.z+=.249*U*Zr(R),[N,P<5?L:Vn(L,d,Gn(0,sn(R-.53))**6*.5)]},"end")}if(a.finish("Horn bands and crest"),i>=3)for(let C of[-1,1]){let _=r.getObjectByName(C>0?"Front R upper":"Front L upper"),v=Tm(_,[0,0,0],o),A=Vn(f,p,.27),P=[[.002,1,A],[.14,1,f],[.24,1,d],[.29,1,A],[.32,.978,h],[.52,.982,Vn(h,x,e.element==="volt"?.034:.16)],[.73,1,h],[.765,.99,g],[.787,1.025,p],[.82,1.034,d],[.91,1.04,f],[.936,1.035,d],[.978,.99,p],[1,.83,p]];if(v.loft(C,t?16:28,P.length-1,(R,D)=>{let[F,L,U]=P[R],N=sn(D),G=Zr(D),H=1.46+.692*vm(Gn(0,1-bm(N)),1.3)*Gn(0,G)-.82*Gn(0,-G),V=F*H,ae=.602*N*Zr(V)*L,ce=.561*sn(V)*L,fe=.533*G*Zr(V)*L;return[Hn(ae-.038-.061*Gn(0,-sn(V)),ce+.033+ae*.075,fe+.044-.051*sn(V)),Il(U,.9+.15*sn(V)+.1*N)]},"start"),l){let R=[[0,.72,h],[.18,.97,h],[.31,1,p],[.4,1.015,f],[.7,1.02,f],[.82,1.023,d],[.91,1,p],[1,.79,h]];v.loft(C,t?20:32,R.length-1,(D,F)=>{let[L,U,N]=R[D],G=sn(F),H=Zr(F),V=vm(Gn(0,1-bm(G)),1.26)*Gn(H,0),ae=.114+.062*G-(.279+.442*V)*L,ce=Ll((-ae-.07)*2),fe=Ll(1.26+Am(0,H)*.58),le=U*fe,Y=(.549-.074*ce*ce)*G*le-(C>0?.276:.059)*ce,j=(.497-.106*ce*ce)*H*le+.027+.094*ce;return[Hn(Y,ae,j),Il(N,.75+.21*H+.13*G)]})}v.finish("Shoulder scale "+(C>0?"R":"L"))}return wm}var Zr,sn,db,bm,Gn,Am,vm,Ll,Vn,Il,Hn,Mm,Sm,wm,Cm=ct(()=>{Pt();({sin:Zr,cos:sn,PI:db,abs:bm,max:Gn,min:Am,pow:vm}=Math),Ll=n=>Am(1,Gn(0,n)),Vn=(n,e,t)=>n.clone().lerp(e,Ll(t)),Il=(n,e)=>n.clone().multiplyScalar(e),Hn=(n,e,t)=>new O(n,e,t),Mm=n=>new ft(n,!1,"catmullrom",.45),Sm={fire:{crest:[[2.038,4.977,0,.253,.187],[1.745,5.286,0,.148,.099],[1.663,5.644,0,.002]],guard:[[1.689,4.925,.729,.152,.094],[1.379,5.107,.869,.085,.056],[1.153,5.361,.96,.002]]},smoke:{crest:[[2.017,4.954,0,.248,.179],[1.918,5.305,0,.156,.107],[2.057,5.628,0,.002]],guard:[[1.661,4.866,.647,.155,.106],[1.366,5.096,.68,.094,.062],[1.29,5.387,.675,.002]]},dark:{crest:[[1.977,4.935,0,.203,.189],[1.814,5.176,0,.138,.109],[1.875,5.439,0,.002]],guard:[[1.739,4.924,.81,.173,.117],[1.607,5.254,.922,.102,.075],[1.66,5.594,.812,.002]]},volt:{crest:[[2.026,4.923,0,.219,.182],[1.69,5.193,0,.138,.101],[1.207,5.605,0,.002]],guard:[[1.667,4.96,.667,.138,.087],[1.303,5.111,.787,.081,.059],[.796,5.271,.931,.002]]}},wm=(n,e,t)=>{}});function Rm(n,e){let t=f=>n.getObjectByName(f),i=t("Head"),r=t("Jaw"),s=t("Tail swivel"),o=t("Wick"),a=t("Right wing"),l=t("Left wing"),c=[t("Left eyelid"),t("Right eyelid")],[,...u]=pb[e];return u.push(gb),(f,d)=>{if(d<=0||d>=1)return;let p=d*100,g=mb,x=0;for(;u[x][0]<p;)g=u[x++];let m=u[x],h=(p-g[0])/(m[0]-g[0]),M=h*h*(3-2*h),b=f==="idle",S=b?1:f==="strike"?.42*Math.max(0,1-d/.43):f==="flight"?.3:.24,w=A=>(g[A]+(m[A]-g[A])*M)*xb*S;if(i.rotation.z+=w(1),i.rotation.y-=w(2),i.rotation.x+=w(3),b){r.rotation.z-=w(4);let A=(g[8]??0)*(1-M)+(m[8]??0)*M;for(let P of c)P.scale.y*=1-A}let C=w(5),_=w(6);a.rotation.y+=C,l.rotation.y-=_,a.rotation.z-=C*.35,l.rotation.z-=_*.35;let v=w(7);s.rotation.y+=v,o.rotation.x+=v*.39}}var pb,mb,gb,xb,Pm=ct(()=>{pb={ember:["Lifts its chin for two little puffs of heat.",[16,-6,4,0,0,1,1,-5],[28,9,6,1,9,13,13,7],[40,0,6,1,0,5,5,4],[49,6,5,0,6,10,10,8],[70,1,2,0,0,0,0,-3]],brook:["Tests the current with one wing, then the other.",[21,-5,9,6,0,18,2,-7],[41,-8,0,0,0,6,5,1],[63,-4,-9,-6,0,2,18,9],[84,3,-3,-1,0,2,2,-2]],fern:["Bows its heavy head and closes its eyes.",[17,3,0,0,0,3,3,0],[50,-14,4,3,0,0,0,-4,.96],[65,-14,4,3,0,0,0,-2,.96],[88,-2,1,0,0,0,0,1]],voltclaw:["Spots a spark and snaps its gaze after it.",[14,-4,-12,-3,0,2,7,6],[24,-4,-12,-3,0,2,7,8,.27],[35,8,16,4,2,16,4,-10],[51,5,13,1,0,6,1,-4],[72,2,10,0,0,1,1,2]],ashdrift:["Fans a lazy curl of smoke with both wings.",[27,3,3,-3,0,17,14,-4],[43,5,9,-4,2,21,21,2],[67,-2,6,1,0,5,9,11],[87,-3,1,2,0,0,1,4]],cinderwing:["Stokes the coals with two strong wingbeats.",[17,1,3,0,0,21,21,-5],[33,-6,4,0,0,1,1,5],[48,4,3,0,3,23,23,-7],[64,-4,2,0,0,1,1,7],[80,2,0,0,0,3,3,0]],duskfire:["Raises one wing and opens its jaws for a breath of fire.",[23,-4,13,-6,0,19,3,-7],[39,-4,15,-5,0,20,2,-4,.42],[58,6,4,1,10,5,10,10],[77,-1,0,0,0,1,4,4]],nightveil:["Turns slowly toward a sound and narrows its eyes.",[29,2,14,7,0,3,0,-5],[51,3,17,8,0,2,2,-7,.52],[64,0,16,2,0,1,2,-3,.45],[83,-2,9,-2,0,0,0,2]],wraith:["Sways from horn to tail like a wisp of mist.",[22,4,-7,8,0,4,12,-9],[43,7,4,3,0,11,11,-3],[70,-4,12,-8,0,13,3,10],[87,-3,3,-3,0,5,1,6]],sunburst:["Opens its wings wide and drinks in the sun.",[18,-4,2,0,0,0,0,4],[37,9,-3,1,5,23,23,-3],[58,12,-3,1,3,21,21,-7,.89],[83,3,0,0,0,4,4,4]],tempest:["Raises one wing to feel a change in the wind.",[14,2,-4,-1,0,3,1,3],[33,4,12,-6,0,22,2,-5],[55,0,15,-5,0,18,3,-8],[74,-3,5,0,0,6,0,5]],nightbolt:["Lowers its head, then flicks its tail twice.",[23,-11,5,0,0,5,5,-6,.3],[35,-11,5,0,0,6,6,11,.35],[46,-10,6,0,0,6,6,-9,.25],[58,-9,6,0,0,5,5,10],[82,2,1,0,0,1,1,-1]],brine:["Dips its snout as if tasting the spray.",[21,-11,5,4,5,5,9,-6],[33,-9,6,4,0,5,6,-3],[54,7,10,0,1,11,9,7,.55],[74,3,4,-2,0,3,2,1]],briar:["Guards its flank with a single outstretched wing.",[21,-3,-8,2,0,12,1,4],[42,-9,-11,4,0,23,2,8,.31],[64,-7,-10,4,0,22,2,5],[85,-1,-3,1,0,7,1,-5]],umbra:["Folds both wings into a slow royal bow.",[19,6,0,0,0,22,22,-2],[32,5,1,0,0,23,23,-5],[58,-13,1,0,0,1,1,3,.8],[69,-13,1,0,0,0,0,5,.8],[86,-2,0,0,0,1,1,0]],kite:["Leans into a gust, then banks the other way.",[18,3,9,-7,0,2,17,8],[36,2,11,-6,0,3,16,4],[57,-5,-10,8,0,19,1,-11],[79,2,-3,1,0,4,5,3]],cinder:["Shows its copper plates with a deliberate turn.",[26,3,11,-2,0,8,3,-5],[48,1,16,-4,0,14,3,-8],[64,-5,14,-2,0,8,1,-4,.32],[86,0,2,1,0,2,1,2]],opal:["Traces a crescent with the tip of its nose.",[22,3,-9,-3,0,0,6,4],[48,-10,1,2,0,7,7,0],[72,6,14,5,0,9,1,-7],[88,3,7,1,0,1,0,-4]],thicket:["Dips its horns and tosses them high.",[26,-11,1,0,0,3,3,2],[39,-13,0,0,0,5,5,3,.3],[54,11,-5,-3,2,15,15,-6],[68,4,0,1,0,7,6,1]],aurora:["Unfurls its wings in a wave of northern light.",[21,3,-2,-4,0,4,18,7],[42,8,2,-1,0,18,22,2],[62,6,8,4,0,21,5,-5],[84,-3,3,2,0,5,1,-6]],star:["Tilts its face skyward and follows a falling star.",[21,10,-7,0,0,11,11,1],[38,12,-8,2,0,13,12,3],[58,1,8,4,1,9,4,-4],[74,-10,12,3,0,4,1,-6]],sunroot:["Spreads its leaf wings to catch the morning light.",[29,4,2,0,0,19,19,-5],[42,7,4,1,0,22,22,-4,.58],[61,5,8,6,0,20,18,4,.44],[86,2,1,2,0,3,2,5]],skytide:["Dips and lifts its wings like an incoming tide.",[22,-5,2,-2,0,8,8,-7],[43,4,-1,1,0,15,15,6],[58,-4,2,1,0,4,4,2],[79,6,4,-1,0,21,21,-4]],jade:["Lets its gaze flow one way and its tail the other.",[23,-3,12,2,0,5,2,-9],[44,-7,13,6,0,6,1,-12],[63,-2,-3,-3,0,0,3,5],[82,2,-6,-4,0,1,6,9]],puff:["Puffs three times, lifting its nose higher each time.",[15,3,3,2,4,2,2,-1],[25,-3,4,1,0,0,0,2],[36,5,5,0,7,5,5,-4],[48,-3,5,-1,0,0,0,4],[62,9,6,-3,11,13,13,-6],[79,2,2,0,0,2,2,3]],sprig:["Checks both sides of the path and readies a leap.",[16,-5,14,6,0,8,1,-5],[28,-4,11,3,0,5,2,1],[41,-5,-10,-4,0,1,9,8],[56,-7,0,0,0,11,11,0],[69,3,0,0,0,4,4,-6]],flint:["Tips back its head and gives one sharp snap.",[22,-7,1,0,0,2,2,3],[43,8,6,2,12,10,10,-3],[52,4,6,2,12,9,9,-5],[61,-6,6,0,0,3,3,4],[77,-2,3,0,0,1,1,6]],ribbon:["Twists its head and tail through a figure of eight.",[16,6,9,6,0,9,2,-7],[31,-5,6,-5,0,6,1,4],[46,0,0,0,0,1,1,0],[61,6,-8,-6,0,2,9,8],[77,-5,-6,5,0,1,6,-4]],coral:["Cocks its head to listen, then answers with two notes.",[24,1,11,9,0,4,1,-4],[37,1,11,8,0,5,1,-3],[49,6,4,2,6,6,6,2],[58,2,4,2,0,4,4,3],[72,9,3,0,9,9,9,5]],acorn:["Tucks its chin under the shelter of its horns.",[21,2,6,0,0,6,6,-5],[39,-12,8,-1,0,0,0,4,.5],[66,-12,7,-2,0,0,0,5,.8],[86,-3,2,0,0,1,1,0]],candle:["Watches its flame flicker with a pair of quick head tilts.",[21,3,13,7,0,7,2,6],[35,3,13,-6,0,5,1,-3],[48,4,12,5,0,6,1,4],[62,4,12,-5,0,5,1,-3],[80,-1,8,0,0,2,1,0]],squall:["Flares one wing against a sudden crosswind.",[24,-4,6,0,0,1,2,3],[34,-6,10,7,0,4,23,-9],[47,-4,7,5,0,3,17,-6],[65,2,-3,-3,0,6,3,4]],glacier:["Turns to face the cold and gives a single slow blink.",[31,4,-8,0,0,8,8,6],[47,4,-9,0,0,8,8,4,.98],[58,4,-9,0,0,8,8,2,.98],[72,4,-7,0,0,5,5,-1,.05]],orchid:["Bows to a blossom and fans it with one wing.",[27,-11,9,4,0,3,2,-4],[41,-10,10,3,0,14,2,-6],[54,-9,10,3,0,3,1,-2],[69,-7,8,2,0,17,2,4],[83,-2,4,1,0,5,1,4]],comet:["Draws back, then dives after an imaginary meteor.",[29,8,-4,0,0,4,4,-6],[48,10,-5,-3,0,7,7,-7],[61,-10,8,4,2,22,18,8],[74,-7,6,1,0,6,5,5]],eclipse:["Veils its eyes while the wings slowly meet the light.",[26,1,4,1,0,7,6,-3,.3],[47,5,6,0,0,19,19,5,.96],[67,4,4,0,0,21,21,7,.88],[87,1,1,0,0,4,4,1]],dew:["Bobs twice like a dewdrop on a leaf.",[19,-6,4,1,0,1,1,3],[32,6,5,2,2,8,8,-3],[49,-8,6,3,0,1,1,6],[66,5,6,2,1,6,6,-4],[84,-2,2,0,0,2,2,0]],soot:["Shakes the soot from its muzzle after a sneeze.",[24,7,3,0,5,6,6,-4,.5],[37,-10,2,1,1,15,15,6,.95],[47,-4,11,5,0,7,6,-4],[57,-3,-8,-6,0,5,4,4],[67,0,5,3,0,2,2,-2]],thimble:["Flashes its thorns with a quick turn and a long stare.",[20,-3,16,4,0,11,3,-7],[31,-4,15,2,0,5,2,-6,.25],[60,-4,15,2,0,5,2,-6,.25],[82,-2,3,0,0,1,0,0]],glass:["Opens one wing at a time to catch a glint of light.",[16,2,-6,-3,0,2,15,5],[31,3,-4,-1,0,1,3,1],[52,4,8,4,0,19,1,-7],[72,1,5,2,0,4,2,-3]],nettle:["Twitches both wings three times in rapid succession.",[18,1,6,1,0,13,13,-3],[27,-4,6,0,0,1,1,3],[36,1,6,1,0,16,16,-3],[45,-4,6,0,0,1,1,3],[54,2,6,1,0,18,18,-5],[69,-2,4,0,0,2,2,4]],moth:["Flutters its wings, then settles with its face to the sun.",[13,0,3,0,0,16,12,2],[24,1,3,0,0,2,5,-1],[35,4,3,0,0,14,17,2],[46,5,3,0,0,5,4,-4],[64,10,3,1,0,9,9,4,.65],[80,8,2,0,0,6,6,5,.6]],bell:["Nods with each of three soft chimes.",[14,4,2,0,4,7,7,-3],[27,-7,2,0,0,2,2,3],[39,5,3,0,4,7,7,-3],[52,-6,3,0,0,2,2,3],[64,4,4,0,4,7,7,-3],[77,-5,3,0,0,2,2,3]],hook:["Follows a tight turn with one wing still raised.",[21,5,-9,-5,0,5,13,6],[37,-5,1,1,0,3,18,0],[55,-1,14,8,0,3,19,-8],[74,5,11,4,0,4,14,-6]],fox:["Flicks its smoky tail, then peeks sideways.",[19,-2,2,-2,0,1,2,-10],[34,-4,1,0,0,2,2,-12],[46,1,17,7,0,6,2,5],[62,1,16,7,0,6,2,4,.48],[78,2,6,0,0,2,2,3]],amber:["Slowly draws its wings in around its shoulders.",[29,5,2,0,0,17,17,-7],[53,-2,1,0,0,8,8,3],[72,-8,0,0,0,0,0,6,.37],[86,-5,0,0,0,0,0,2]],lace:["Raises its wings in turn, as if weaving moonbeams.",[15,3,7,3,0,14,2,-5],[35,-2,-5,-4,0,3,16,6],[54,5,8,6,0,18,3,-8],[73,-1,-4,-3,0,4,12,4]],rime:["Bares its fangs and tosses frost from its horns.",[19,-5,8,3,8,5,5,5],[34,-7,9,3,12,8,8,7],[48,9,-8,-7,4,15,17,-7],[62,6,4,4,0,8,6,4],[76,1,0,-1,0,2,2,0]],dawn:["Sings three rising notes with wings held wide.",[15,2,3,0,5,10,10,-3],[25,-1,3,0,0,12,12,1],[38,6,2,0,8,16,16,4],[49,1,2,0,0,17,17,1],[63,11,0,0,12,22,22,-6,.66],[76,10,0,0,8,21,21,-3,.53]],solstice:["Sweeps its sun disc from side to side in a solemn salute.",[21,-4,3,0,0,7,7,10],[36,-6,4,0,0,10,10,12],[58,5,-3,0,0,15,15,-9],[72,7,-4,0,0,13,13,-11],[85,2,1,0,0,8,8,2]]},mb=[0,0,0,0,0,0,0,0],gb=[100,0,0,0,0,0,0,0],xb=Math.PI/180});function yb(n,e,t){let i=[],r=[],s=[],o=_=>new ie(_),a=o(n.main),l=o(n.shadow),c=o(n.light),u=o(n.accent),f=o(n.glow),d=o(n.horn),p=o(n.membrane),g=e?12:23,x=e?8:14;function m(_,v){i.push(_.x,_.y,_.z*t),r.push(v.r,v.g,v.b)}function h(_,v,A,P){s.push(_,v,A,_,A,P)}function M(_){let v=new tt;if(t<0)for(let A=0;A<s.length;A+=3)[s[A],s[A+1]]=[s[A+1],s[A]];return v.setAttribute("position",new Ue(i,3)),v.setAttribute("color",new Ue(r,3)),v.setIndex(s),v.translate(-_[0],-_[1],-_[2]*t),v.computeVertexNormals(),i.length=r.length=s.length=0,v}function b(_,v,A){let P=new O(0,0,1),R=new O;for(let D=0;D<=g;D++){let F=D/g,L=_.getTangent(F),U=_.getPoint(F);R.crossVectors(P,L).normalize(),P.crossVectors(L,R).normalize();let N=v(F),G=A(F),H=i.length/3;for(let V=0;V<x;V++){let ae=2*fr*V/x,ce=R.clone().multiplyScalar(nf(ae)).addScaledVector(P,ri(ae));if(m(U.clone().addScaledVector(ce,N),G.clone().multiplyScalar(.91+.18*ce.y)),D){let fe=H+V,le=H+(V+1)%x;h(fe-x,le-x,le,fe)}}if(D===0||D===g)for(let V=1;V<x-1;V++)D?s.push(H,H+V,H+V+1):s.push(H,H+V+1,H+V)}}let y=Jr([1.34,2.23,.4],ma,[.798,1.935,1.016],Dl,[.088,1.78,1.18]);b(y,_=>.012+.34*ri(fr*_)**.37*(1.22-.52*_),_=>a.clone().lerp(l,.14+.62*_*_).lerp(c,.25*ri(_*fr)));let T=M(ma),S=[Jr($s,[-.1,4.22,1.35],[-.72,4.621,1.44],[-1.38,4.733,1.51],[-1.8,4.58,1.53]),Jr($s,[-.352,3.666,1.46],[-.8,3.168,1.532],[-1.027,2.387,1.54]),Jr($s,[-.081,3.216,1.437],[-.27,2.416,1.45],[-.35,1.72,1.413]),Jr($s,[.432,3.33,1.32],[.252,2.55,1.35],[.31,1.911,1.14],Dl,[.341,1.653,1.14])],w=e?9:16;for(let _=0;_<3;_++){let v=S[_],A=S[_+1],P=i.length/3;for(let D of[1,-1])for(let F=0;F<=g;F++){let L=.03+.97*F/g,U=v.getPoint(L),N=A.getPoint(L);for(let G=0;G<=w;G++){let H=G/w,V=4*H*(1-H),ae=U.clone().lerp(N,H);ae.lerp(kl($s),[.332,.294,.192][_]*V*L**4),ae.z+=V*L*(.24-.115*L)+D*(.004+.024*ri(fr*L)*V);let ce=(1-.7*(1-H)**6)*(1-.73*H**6),fe=l.clone().lerp(p,(.2+.8*L)*ce);fe.lerp(u,(.06+.66*ce)*L*L),fe.lerp(f,.89*L**12).multiplyScalar(D>0?1.12:.91);let le=i.length/3;m(ae,fe),F&&G&&(D>0?h(le-w-2,le-1,le,le-w-1):h(le-w-2,le-w-1,le,le-1))}}let R=(g+1)*(w+1);for(let D=0;D<w;D++){let F=P+D,L=P+g*(w+1)+D;h(F,F+1,F+R+1,F+R),h(L+1,L,L+R,L+R+1)}for(let D=0;D<g;D++){let F=P+D*(w+1),L=F+w;h(F+w+1,F,F+R,F+R+w+1),h(L,L+w+1,L+R+w+1,L+R)}}S.forEach((_,v)=>{v===3?b(_,A=>.141+.102*A*A-.24*A**24+.057*Math.exp(-((A-.06)**2)*115)-.117*(1-A)**23,A=>a.clone().lerp(l,.195+.286*A)):b(_,A=>.007+(v===0?.147:.071)*(1-A)**.66,A=>l.clone().lerp(a,.15+.64*A).lerp(u,.97*A**5))}),b(Jr([.319,3.774,1.252],$s,[.415,4.127,1.237],[.392,4.35,1.23],[.298,4.491,1.227]),_=>.004+.138*(1-_)**.66,_=>u.clone().lerp(d,Im(1,_*1.67)));let C=S[3];return b(Jr(...[.119,.145,.176,.196].map(_=>C.getPoint(_).toArray())),_=>.154+.017*ri(fr*_)-.043*(2*_-1)**8,_=>l.clone().lerp(u,Im(1,_*5,(1-_)*5)).lerp(d,.69*ri(_*fr)**2)),{upper:T,forearm:M(Dl)}}function Lm(n,e,t,i){let r=m=>n.root.getObjectByName(m),s=r("Breast and neck"),o=r("Neck"),a=r("Tail swivel"),l=i===2,c=i===1,u=s.geometry,f=u.attributes.position;for(let m=0;m<f.count;m++){let h=f.getX(m),M=f.getY(m),b=or.smoothstep(h,-.54,1.85)*(1-or.smoothstep(M,.16,1.76));f.setXYZ(m,h*.85+.086,M+.31*b,f.getZ(m)*.92)}u.computeVertexNormals(),u.computeBoundingSphere();let d=[1,-1].map(m=>{let h=r(m>0?"Right wing":"Left wing"),M=m>0?"Hind R":"Hind L",b=r(M+" upper"),y=r(M+" paw");r(m>0?"Front R upper":"Front L upper").visible=!1;let{upper:T,forearm:S}=yb(e,t,m);h.geometry.dispose(),h.geometry=T,h.position.x=ma[0]*(l?1.119:c?.936:.69),h.position.z=ma[2]*m*(l?1:c?.95:.84);let w=new Je(S,h.material);return w.name=m>0?"Right forewing":"Left forewing",w.position.copy(kl(Dl).sub(kl(ma))),w.position.z*=m,h.add(w),b.position.x=l?.181:c?.132:.08,b.geometry.scale(l?1.115:c?1.27:1.36,1,1),y.scale.multiply(new O(l?1.15:c?1.32:1.45,1,1.067)),{wing:h,fore:w,hip:b,paw:y,side:m}});a.scale.y*=.706,a.scale.z*=.9,a.position.x+=.16,a.scale.x*=.982;let p=r("Wick"),g=.342,x=(m,h)=>m.position.x*(ri(h)-ri(h+g))+m.position.y*(nf(h)-nf(h+g));return(m,h,M)=>{let b=M*2*fr,y=m==="flight",T=m==="strike"?ri(fr*M)**2:0;o.position.x-=l?.162:c?.133:.095,a.rotation.z+=.19,p.rotation.z+=.132-.079*T;let S=y?1:T*.56,w=y?ri(b-.29):0;for(let{wing:C,fore:_,hip:v,paw:A,side:P}of d){let R=A.parent,D=v.rotation.z,F=R.rotation.z+D;v.position.y+=(x(R,D)+x(A,F))*v.scale.y,v.rotation.z+=g,A.rotation.z-=g,v.scale.x=v.scale.y,l&&(v.scale.z=1.07),C.rotation.x*=.36,C.rotation.y*=.27,l||(C.rotation.z+=c?.026:.103),C.rotation.z*=.64,_.rotation.set(P*(.033+.79*S+.526*w),P*.095*S,-.069*S+.033*ri(b),"XYZ")}}}var kl,fr,ri,nf,Im,ma,Dl,$s,Jr,Dm=ct(()=>{Pt();kl=n=>new O(...n),{PI:fr,sin:ri,cos:nf,min:Im}=Math,ma=[1.19,2.19,.605],Dl=[.31,1.785,1.14],$s=[.317,3.91,1.258],Jr=(...n)=>new ft(n.map(kl),!1,"catmullrom",.48)});function Fl(n,e,t,i,r,s,o,a=0){let l=t.map(([M,b,y])=>Nl(M,b,y)),c=new ft(l,!1,"catmullrom",.5),u=new ft(t.map(([,,,M,b])=>Nl(M,b??M,0)),!1,"catmullrom",.5),f=a?a*(r?8:16):(t.length-1)*(r?3:6),d=s==="fin"?r?10:16:30,p=[],g=[],x=[];for(let M=0;M<=f;M++){let b=M/f,y=c.getTangent(b),T=c.getPoint(b),S=u.getPoint(b),w=s==="coil"?Nl(-y.z,0,y.x):Nl(0,0,1),C=y.clone().cross(w).normalize();w.crossVectors(y,C).normalize();let _=b*a,v=.017+.298*pr(1-rf(_-Math.floor(_)-.5)*2.667),A=1.63,P=A-v,R=A+v,D=[0,.38,.7,.94,.982,1.017,P-.055,P-.019,P,A-.42*v,A+.42*v,R,R+.019,R+.055,2.6,Bl];for(let F=0;F<d;F++){let L=km(F,d-F),U=a?(F>d/2?-1:1)*D[L]:2*Bl*F/d,N=T.clone().addScaledVector(C,sf(.002,S.x)*Ul(U)).addScaledVector(w,sf(.002,S.y)*dr(U));if(p.push(...N.toArray()),g.push(...o(b,U,L).toArray()),M){let G=(M-1)*d+F,H=(M-1)*d+(F+1)%d;x.push(G,H,G+d,H,H+d,G+d)}}}for(let M of[0,1]){let b=M*f*d,y=p.length/3;p.push(...c.getPoint(M).toArray()),g.push(...o(M,0,0).toArray());for(let T=0;T<d;T++){let S=b+T,w=b+(T+1)%d;M?x.push(y,S,w):x.push(y,w,S)}}let m=new tt;m.setAttribute("position",new Ue(p,3)),m.setAttribute("color",new Ue(g,3)),m.setIndex(x),m.computeVertexNormals();let h=new Je(m,i);return h.name=e,n.add(h),h}function Nm(n,e,t,i){let r=n.root,s=P=>r.getObjectByName(P);for(let P of["Breast and neck","Front L upper","Front R upper","Hind L upper","Hind R upper","Right wing","Left wing","Tapered tail"])s(P).visible=!1;let o=s("Neck"),a=s("Tail swivel"),l=s("Wick"),c=new ie(e.main),u=new ie(e.shadow),f=new ie(e.light),d=new ie(e.belly),p=new ie(e.accent),g=new ie(e.glow),x=new ie(e.membrane),m=new ie(e.ink),h=new yt({vertexColors:!0,side:it,roughness:.55}),M=new yt({vertexColors:!0,side:it,roughness:.38}),b=P=>(R,D,F)=>{if(F<4)return ga(d,p,.2*(1-Ul(D)));if(F===4)return ga(u,x,.4);let L=ga(c,f,-.61*Ul(D)),U=R*P,N=pr((.377-rf(U-Math.floor(U)-.5))*22)*pr((R-.12)*40)*pr((.88-R)*40);return F===7||F===12?L.lerp(u,N*.64):F===8||F===11?L.lerp(p,N):F===9||F===10?L.lerp(g,N):L},y=new ot;y.name="Serpent spine",r.add(y);let T=[.79,.9,1][i],S=[.84,.92,1][i];y.scale.set(T,S,T),Fl(y,"Coiled body",[[.54,1.26,.22,.42],[.24,1.18,.15,.594],[-.55,1.02,.18,.63],[-1.29,.81,-.22,.61],[-1.22,.63,-1.06,.59],[-.35,.59,-1.47,.575],[.97,.58,-1.4,.56],[1.96,.55,-.73,.538],[2.19,.53,.15,.512],[1.59,.51,.99,.496],[.42,.48,1.3,.47],[-.9,.45,1.22,.43],[-1.74,.5,.94,.395],[-2.26,.76,.61,.362],[-2.4,.9,.48,.298]],h,t,"coil",b(11),11);let w=new ot;w.name="Sway",w.position.set(.25,1.18,.15),y.add(w);let C=[.53,.78,1][i],_=[.9,.955,1][i],v=[[-.28,-.037,.01,.445],[0,0,0,.596],[.704,.256,.085,.54],[1.01,.73,.073,.464],[.61,1.26,-.051,.422],[.232,1.72,-.16,.4],[.5,2.16,-.25,.45],[1.01,2.36,-.25,.483],[1.64,2.465,-.085,.39]];for(let P of v)P[1]*=C,P[3]*=_;Fl(w,"Serpentine neck",v,h,t,"neck",b(0),4),w.add(o),o.scale.set(1/T,1/S,1/T);let A=[1,-1].map(P=>{let R=new ot,D=P===1?"R":"L";w.add(R),R.name="Mantle "+D,R.position.set(.37,1.45*C,P*.27-.146);let F=[.76,.855,1][i];R.scale.set(F,F,P*F);for(let L=0;L<3;L++){let U=[[.15,.09,0,.06,.024],[-.25,.23-.26*L,.28,.21,.095],[-.61,.48-.48*L,.49,.26-.022*L,.094],[-1.07,.66-.6*L,.58,.216-.025*L,.07],[-1.3,.94-.65*L,.49,.127-.023*L,.046],[-1.56+L*.058,1.24-.76*L,.35,.004,.003]];Fl(R,L===0?"Sail "+D:"Streamer "+D+L,U,M,t,"fin",(N,G)=>{let H=Ul(G),V=ga(u,x,.2+.83*N+.25*H);return V.lerp(f,.53*pr(1-rf(H)*4)),V.lerp(m,.4*pr((-H-.58)*4)),V.lerp(ga(p,d,N),pr((H-.64)*9+N*N*N))})}return R});return y.add(a),Fl(a,"Serpentine tail",[[.23,-.14,.184,.29],[0,0,0,.362],[-.366,.42,-.26,.308],[-.48,1.04,-.35,.245],[-.34,1.56,-.28,.19],[-.15,1.87,-.093,.12],[-.055,2.02,-.045,.022]],h,t,"neck",b(0),3),l.position.set(-.095,1.83,-.09),l.scale.set(.81,.86,.81),(P,R,D)=>{let F=2*Bl*D,L=P==="flight",U=P==="walk",N=dr(F),G=dr(F-.6),H=P==="strike"?dr(Bl*D)**2:0,V=(L?.145:U?.19:.058)*N;y.rotation.y=(U?.124:L?.082:0)*G,y.rotation.z=L?.088*dr(F):0,w.rotation.set(.054*G,V,.026*N+.09*H*dr(F)-.032*H),w.scale.y=1+.018*N+(L?.035*G:0),o.position.set(1.44,2.37*C,-.13),a.position.set(-2.26,.76,.61),a.scale.set(1,i===0?.78:i===1?.9:1,1),a.rotation.set(.05*G,.18*dr(F+.41),.079*N+.023*dr(2*F)-.08*H),A.forEach((ae,ce)=>{let fe=ce?-1:1;ae.rotation.set(fe*(L?.42*N:.052*G),fe*(.07+(L?.35:.08)*G+.22*H),-.07*N-.14*H)})}}var Nl,Bl,dr,Ul,rf,km,sf,pr,ga,Fm=ct(()=>{Pt();Nl=(n,e,t)=>new O(n,e,t),{PI:Bl,sin:dr,cos:Ul,abs:rf,min:km,max:sf}=Math,pr=n=>sf(0,km(n,1)),ga=(n,e,t)=>n.clone().lerp(e,pr(t))});function Om(n){return Js(n),Object.hasOwn(Um,n)?Um[n]:"classic"}var Bm,Um,zm=ct(()=>{Tl();Dm();Fm();Bm=Object.freeze({classic:{name:"Classic",fit:null},wyvern:{name:"Wyvern",fit:Lm},serpent:{name:"Serpent",fit:Nm}}),Um=Object.freeze({hook:"wyvern",ribbon:"serpent"})});function bb(n,e,t,i){vb(n),n.clear(),n.position.set(.709,.516,e*(e>0?.627:.54));let r=i?.84:1;n.rotation.set(-e*.14,e*.41,.02,"YXZ");let s=[],o=[],a=[],l=new ie("#1b1231"),c=new ie("#100f2b"),u=new ie(t).lerp(new ie("#ffaa54"),.18),f=new ie("#fffdf1");function d(g,x,m,h,M,b){let y=s.length/3,T=32;for(let S=0;S<=6;S++)for(let w=0;w<T;w++){let C=w*2*af/T,_=g+m*of(C)*S/6,v=x+h*Ks(C)*S/6;if(s.push(r*_,r*v,e*(M-.77*_*_-.5*v*v)),o.push(...b(_,v).toArray()),S){let A=y+S*T+w,P=y+S*T+(w+1)%T;e<0?a.push(A-T,P-T,A,A,P-T,P):a.push(A-T,A,P-T,A,P,P-T)}}}d(0,0,.297,.317,.079,()=>l),d(0,-.005,.276,.288,.083,()=>f),d(.026,.009,.236,.274,.087,(g,x)=>u.clone().lerp(l,xa(.45+2.45*x))),d(.043,.035,.184,.218,.091,(g,x)=>c.clone().lerp(new ie("#4d4373"),xa(2*x))),d(-.041,.115,.071,.073,.097,()=>f),d(.119,-.073,.032,.035,.095,()=>f);let p=new tt;p.setAttribute("position",new Ue(s,3)),p.setAttribute("color",new Ue(o,3)),p.setIndex(a),n.add(new Je(p,new Wt({vertexColors:!0})))}function Vm(n,e,t){let i=t===1,r=t===2,{root:s}=n,o=m=>s.getObjectByName(m);if(r){let m=o("Right wing"),h=o("Left wing"),M=o("Head");return(b,y)=>{let T=jr(y/1.04),S=jr((y-.18)/.68);return m.rotation.y+=.46*T,h.rotation.y-=.46*T,m.rotation.z-=.19*T,h.rotation.z-=.19*T,M.rotation.z+=.08*S,s.position.y=.25*S,S}}let a=o("Breast and neck"),l=o("Neck"),c=o("Head"),u=o("Jaw"),f=o("Tail swivel"),d=[o("Right wing"),o("Left wing")],p=["Front R","Front L","Hind R","Hind L"].map((m,h)=>{let M=o(m+" upper");return o(m+" paw").scale.set(1.09,i?1.17:1.32,1.04),M.position.x*=i?.89:.78,M.position.z*=i?.94:.83,{upper:M,height:h<2?2.048:1.89}});for(let m of["Crown and muzzle","Chin","Tongue","Mouth and teeth","Crests and horns","Horn bands and crest"]){let h=o(m);if(!h)continue;let M=h.geometry,b=M.attributes.position,y=h.parent===u?u.position.x:0;for(let T=0;T<b.count;T++){let S=b.getX(T)+y,w=b.getY(T);b.setX(T,S-y-Ol(0,S-.83)*(i?.17:.35));let _=m==="Crests and horns"&&S>.35&&Math.abs(b.getZ(T))>.27?xa((S-.35)*2)*(i?.109:.195):0;b.setY(T,w-Ol(0,w-.92)*(i?.17:.36)+_)}M.computeVertexNormals()}let g=[o("Left eyelid"),o("Right eyelid")];g.forEach((m,h)=>bb(m,h?-1:1,e.accent,i)),i?c.scale.set(1.24,1.27,1.32):c.scale.set(1.55,1.57,1.79);for(let[m,h]of d.entries())i?h.scale.set(.8,.83,.85):h.scale.set(.55,.6,.7),h.position.set(i?.87:.64,1.45,(m?-1:1)*(i?.64:.56));i?f.scale.set(.95,.86,.9):f.scale.set(.84,.72,.78),f.position.set(i?-1.095:-.99,1.16,0);function x(m,h){let M=m*2*af/(i?2.93:2.65),b=Ks(M),y=.022*b,T=jr(h/.21),S=jr((h-.62)/.29),w=xa((h-.16)/.52),C=4*w*(1-w),_=.115*T+.155*S,v=jr((h-.1)/.45)+.58*jr((h-.52)/.33);s.position.y=.35*C,a.position.y=(i?1.58:1.24)+y-_,i?a.scale.set(.88+.006*b,.815+y*.22,.94+.014*b):a.scale.set(.75+.006*b,.63+y*.22,.86+.014*b);for(let{upper:P,height:R}of p){let D=(i?.78:.59)-_/R+y*.18;P.position.y=R*D+(i?.04:.058)+.06*C,P.scale.set(i?.9:.75,D,i?.91:.79),P.rotation.z+=.1*C}l.position.set(i?1.45:1.15,(i?2.84:2.06)+.064*b-_,.04),c.rotation.y=(i?-.298:-.382)-.083*Ks(.5*M)-.08*C,c.rotation.z=.012+.044*Ks(M-.3)+.105*C-.092*S,c.rotation.x=.07*of(M*.5)+.105*v,u.rotation.z=-.048-.031*b-.137*C;let A=jr((m+1.02)%3.2/.19);for(let P of g)P.scale.y=1-.96*Ol(A,.84*T,.72*S);return d.forEach((P,R)=>{let D=R?-1:1;P.position.y=(i?1.88:1.45)+y-_,P.rotation.set(D*(.04+.07*b+.11*v),D*(.17+.072*b+.48*v),(i?-.12:-.27)-.07*b-.37*v)}),f.position.y=(i?1.41:1.16)+y-.75*_,f.rotation.set(.042*b,.17*Ks(M+.55)+.11*v,.075+.072*of(M)+.1*C-.095*S),C}return x}function vb(n){let e=new Set;n.traverse(t=>{if(t instanceof Je){t.geometry.dispose();for(let i of Array.isArray(t.material)?t.material:[t.material])e.add(i)}}),e.forEach(t=>t.dispose())}var Ks,of,af,_b,Ol,xa,jr,Hm=ct(()=>{Pt();({sin:Ks,cos:of,PI:af,min:_b,max:Ol}=Math),xa=n=>_b(1,Ol(0,n)),jr=n=>Ks(af*xa(n))**2});function Gm(n,e=!1,t=2){if(!Number.isInteger(t)||t<0||t>2)throw new RangeError("Unknown growth stage");let i=Js(n),r=Jp(e);r.root.name=i.name,cm(r,i,e),hm(r,i,e);let s=(["water","leaf","petal","ice","stone"].includes(i.tip)?ym:mm)(r,i,e),o=Em(r,i,e),a=e?null:Rm(r.root,n),l=Om(n),c=Vm(r,i,t),u=Bm[l].fit?.(r,i,e,t),f=(d,p,g,x)=>{r.pose(d,p,g),s(d,p,g),o(d,p,g),a?.(d,g);let m=t===2&&x===void 0?0:c(p,x??2);return u?.(d,p,g),m};return f("idle",0,0),{...r,look:i,pose:f,family:l,stage:t}}var Wm=ct(()=>{jp();Tl();lm();fm();gm();_m();Cm();Pm();zm();Hm()});function Jm(){document.title=zt.name+" \xB7 Practice Arena \xB7 Dragon Isles",Object.assign(document.body.dataset,{species:eo,tier:zl,mark:zt.mark}),document.body.style.setProperty("--study","url("+hf+") center / contain no-repeat")}function jm(n,e){if(n!==Qs)return Ep(n,e);let t=Gm(eo,!0),i=new ot;return i.name=zt.name,i.scale.setScalar(cf),i.rotation.set(-.245,-.555,0,"XYZ"),i.add(t.root),{root:i,pose:t.pose,mouth:t.mouth}}function $m(n,e,t){let i=zl===4?.6:zl>=2?.23:0,r=6.98*cf,s=(2.5+i*.48)*cf;n.drawImage(e,-r/2,-r/2-s,r,r),n.restore();let{x:o,y:a,dir:l,tilt:c,lift:u}=t,f=1.81,d=2.31;return{x:o+l*(f*Math.cos(c)-d*Math.sin(c))*t.scale,y:a-u-(f*Math.sin(c)+d*Math.cos(c))*t.scale}}var Qs,Mb,Xm,eo,zt,zl,Sb,lf,uf,hf,qm,Ym,Zm,cf,to=ct(()=>{Pt();Cp();Wm();Tl();Qs=4,Mb=new URLSearchParams(location.search),Xm=Mb.get("species")||"",eo=ur.includes(Xm)?Xm:"nightveil",zt=Js(eo),{tier:zl}=zt,Sb=new URLSearchParams({species:eo}),lf='<a href="../bloodline/?'+Sb.toString()+'">Back to Dragon Book</a>',uf="<p><strong>"+ha[zl]+" "+zt.name+"</strong> \xB7 Cosmetic preview<br>Uses Embertail\u2019s Fire attacks and stats.</p>",hf="../bloodline/"+eo+".webp",qm="../bloodline/faces.webp?pages=50) "+100*ur.indexOf(eo)/(ur.length-1)+"% 50% / "+100*ur.length+"%",Ym="Lineage",Zm=[zt.ink,zt.shadow,zt.accent,zt.glow,"#ffffff"];cf=.742});var f0={};hu(f0,{anchors:()=>Zb});var Zb,d0=ct(()=>{Zb=[[[1.8698,1.1502],[1.7014,1.3506],[1.8575,1.4306],[2.4445,1.3501],[2.6822,1.3684],[2.7312,1.3677],[2.6309,1.3106],[2.3411,1.2203]],[[1.6198,1.7183],[1.366,1.8873],[1.5274,1.9807],[2.2305,1.9632],[2.5089,2.0041],[2.5639,2.0139],[2.445,1.9572],[2.117,1.8534]],[[1.9674,.6409],[1.8824,.8493],[2.0029,.9353],[2.4045,.892],[2.5601,.9626],[2.5872,.9932],[2.5177,.9382],[2.3087,.8215]],[[1.8212,1.2767],[1.6612,1.4662],[1.8067,1.5392],[2.3583,1.457],[2.5826,1.4691],[2.629,1.4666],[2.5339,1.4153],[2.2614,1.3357]]]});var p0={};hu(p0,{anchors:()=>Jb});var Jb,m0=ct(()=>{Jb=[[[2.1624,1.3389],[2.0565,1.5144],[2.3195,1.5973],[2.6502,1.4632],[2.7596,1.4555],[2.785,1.4557],[2.7459,1.4402],[2.623,1.4112]],[[2.0727,1.3454],[1.9254,1.6565],[2.1775,1.7476],[2.5314,1.5093],[2.6393,1.4815],[2.6657,1.4694],[2.6311,1.439],[2.5185,1.3967]],[[2.1538,.8341],[2.0665,1.0789],[2.2408,1.2136],[2.4928,1.0994],[2.5627,1.1344],[2.5762,1.1557],[2.551,1.1324],[2.4714,1.0657]],[[2.2229,1.0078],[2.1281,1.2649],[2.347,1.3144],[2.612,1.0873],[2.6921,1.0459],[2.712,1.0245],[2.6855,.9968],[2.5976,.9721]]]});function x0(n,e,t,i){let r=Math.min,s=Math.max,o=t-e,a=n/2,l=(e+t)/2,c=[[],[]],u=[],f=(p,g,x)=>({x:p,y:g,w:x}),d;if(i){let p=r(n*.192,o*.182,104);d=s(44,r(p-6,o*.138,85));for(let M=-2;M<=2;M++)u.push({x:a+p*M,y:l+(M*M-2)*d*.105});let g=(o-d*1.45)/2,x=r(n*.461,g*.84,255),m=r(n*.307,g*.64,189),h=r(n*.338,x*.89);c[0].push(f(a,t-g+x*.72-Math.max(0,9-(o-374)*.06),x)),c[1].push(f(a,e+g-x*.412-r(13,g*.065),x));for(let M of[-1,1])c[0].push(f(a+M*h,t-m*.45,m)),c[1].push(f(a+M*h,e+m*.765,m))}else{d=s(44,r(n*.09,o*.28,76));let p=d*.55,g=r((o-d)*.24,d*.76);for(let y=-2;y<=2;y++)u.push({x:a+(y%2?p:-p),y:l+g*y});let x=r(n*.5,670),m=r(x*.513,o*.69,267),h=r(x*.381,o*.419,182),M=r(x*.47,d*1.22+m*.5),b=x*.795;for(let y of[0,1]){let T=y?1:-1;c[y]=[f(a+T*M,l+m*.14,m),f(a+T*b,l-o*.237+h*.12,h),f(a+T*b,l+o*.257+h*.12,h)]}}return{teams:c,moves:u,size:d,tall:i,top:e,bottom:t,width:n,height:o}}var y0=ct(()=>{});var v0={};hu(v0,{field:()=>jb});function jb(n){let e=ai("belt"),t=ai("arc"),i=ai("tip"),r=ai("field"),s=[[],[]],o=t.querySelectorAll("path"),a=t.querySelector("circle"),l,c,u,f;function d(S){!n.ready()||u||!c.enemies[S]?.hp||n.select({...n.current(),target:S})}for(let S of[0,1])for(let w=0;w<3;w++){let C=document.createElement("button");C.className="fighter",C.dataset[S?"rival":"friend"]=w;let _=()=>{!n.ready()||u||(S?d(w):w===c.p?n.details():n.team(w))},v,A=-1/0;C.onpointerdown=P=>{P.isPrimary&&P.pointerType==="touch"&&(v={x:P.clientX,y:P.clientY,id:P.pointerId})},C.onpointercancel=()=>{v=null},C.onpointerup=P=>{if(P.pointerId!==v?.id)return;A=performance.now();let R=v;v=null,Math.hypot(P.clientX-R.x,P.clientY-R.y)<12&&_()},C.onclick=P=>{(!P.detail||performance.now()-A>600)&&_()},s[S].push(C),r.append(C)}function p(S,w,C=c){let _=S?C.enemies.findIndex(A=>A.hp>0):C.p,v=w===_?0:w<_?w+1:w;return l.teams[S][v]||l.teams[S][w]}function g(){let S=matchMedia("(orientation: portrait), (max-width:640px) and (min-height:465px)").matches,w=ai(S?"team":"hero").getBoundingClientRect().bottom+5,C=document.querySelector("footer").getBoundingClientRect().top-5;l=x0(innerWidth,w,C,S);for(let[_,v]of[...e.children].entries()){let{x:A,y:P}=l.moves[_];_0(v,A,P,l.size)}if(e.style.setProperty("--orb",l.size+"px"),c)for(let _=0;_<2;_++)s[_].forEach((v,A)=>{let P=p(_,A),R=Math.max(44,P.w*.91),D=Math.max(44,P.w*.833);_0(v,P.x,P.y-P.w*.186,R,D),v.style.setProperty("--perch",P.w+"px")});return{...l,height:innerHeight}}function x(S,w,C,_,v){c=S,f=[S.turn,S.p,S.e,S.players.map(P=>P.id),S.enemies.map(P=>P.id)].join(".");for(let P of[0,1]){let R=P?"enemies":"players";S[R].forEach((D,F)=>{let L=s[P][F],U=(P?S.e:S.p)===F;L.disabled=!D.hp||_!=="ready",L.hidden=!D.hp,L.setAttribute("aria-pressed",U),L.setAttribute("aria-label",n.dragon(D.id,P).name+" \xB7 "+D.hp+" / "+D.max+" HP \xB7 "+(P?"Target":U?"Move details":"Switch or tag"));let N=Math.round(100*D.hp/D.max),G=Math.min(N,Math.round(100*(w?.[R][F]?.hp??D.hp)/D.max));L.innerHTML='<span class="mini">'+n.sigil(n.ids.indexOf(D.id))+'<span><u style="width:'+N+'%"></u><i style="width:'+G+'%"></i></span></span>'})}let A=ai("alert");A.hidden=_!=="ready",A.classList.toggle("warn",!!C),A.textContent=C||(v==="guard"?"Guard your lead":S.turn?"Turn "+(S.turn+1):"Preview \xB7 Drag to attack"),ai("turn").hidden=!0}function m(S,w,C){let _=[w?.next&&w.p>=.5?w.next:w?.hero||S.players[S.p],w?.foe||S.enemies[S.e]],v=[],A=(P,R)=>{let F=(R?S.enemies:S.players).indexOf(P),L=p(R,F,S),U=l.tall&&L.x!==innerWidth/2?L.x>innerWidth/2?-1:1:R?-1:1;v.push({...L,id:!R&&P.id==="ember"?Qs:n.ids.indexOf(P.id),dir:U})};A(_[0],0),A(_[1],1),v[0].x!==v[1].x&&(v[0].dir=Math.sign(v[1].x-v[0].x),v[1].dir=-v[0].dir);for(let P of[0,1])for(let R of P?S.enemies:S.players)R!==_[P]&&(w?C?.get(R)??R.hp:R.hp)>0&&A(R,P);return{key:f,slots:v}}function h(S,w){let C=u.type==="guard"?0:1,_=1/0,v=-1;for(let[A,P]of s[C].entries()){if(P.disabled||!C&&A!==c.p)continue;let R=P.getBoundingClientRect(),D=(S-R.left-R.width*.5)/(R.width*.5+5),F=(w-R.top-R.height*.5)/(R.height*.5+5),L=D*D+F*F;Math.abs(D)<=1&&Math.abs(F)<=1&&L<_&&(_=L,v=A)}return v}function M(S){let w=S.clientX,C=S.clientY;if(!u.moved&&Math.hypot(w-u.x,C-u.y)<8)return;let _=u;_.moved||(_.moved=!0,_.open=n.select({type:_.type,target:_.before.target}),_.hover=-1,document.body.dataset.drag=_.type,t.removeAttribute("hidden"),i.hidden=!1);let v=_.type==="guard"?0:1,A=_.open?h(w,C):-1;A!==_.hover&&(_.hover!==-1&&s[v][_.hover].classList.remove("aimed"),_.hover=A,A!==-1&&s[v][A].classList.add("aimed"),v&&n.select({type:_.type,target:A<0?_.before.target:A}));let P=A!==-1;t.classList.toggle("valid",P);let R=l.moves[_.slot],D=l.tall?Math.min(36,innerWidth*.1):0,F="M "+R.x+" "+R.y+" Q "+((w+R.x)*.5+D)+" "+((C+R.y)*.5-20)+" "+w+" "+C;for(let L of o)L.setAttribute("d",F);a.setAttribute("cx",w),a.setAttribute("cy",C),i.textContent=_.open?P?"Release \xB7 "+n.dragon((v?c.enemies:c.players)[A].id,v).name:v?"Aim at a rival":"Aim at your lead":ai("forecast").lastElementChild.textContent,i.classList.toggle("valid",P),i.style.left=b0(w,84,innerWidth-84)+"px",i.style.top=b0(C-64,12,innerHeight-60)+"px"}function b(){let S=u;if(S)return u=null,e.hasPointerCapture(S.pointer)&&e.releasePointerCapture(S.pointer),r.querySelector(".aimed")?.classList.remove("aimed"),delete document.body.dataset.drag,i.hidden=!0,t.setAttribute("hidden",""),S}function y(){let S=b();S?.moved&&n.ready()&&n.select(S.before)}e.addEventListener("pointerdown",S=>{let w=S.target.closest("button[data-move]");!w||u||!n.ready()||S.button!==0||!S.isPrimary||(S.preventDefault(),u={pointer:S.pointerId,x:S.clientX,y:S.clientY,type:w.dataset.move,slot:[...e.children].indexOf(w),before:n.current()},e.setPointerCapture(S.pointerId))}),e.addEventListener("pointermove",S=>{S.pointerId===u?.pointer&&M(S)}),e.addEventListener("pointerup",S=>{if(S.pointerId!==u?.pointer)return;M(S);let w=b();if(n.ready()){if(!w.moved){n.select({type:w.type,target:w.before.target});return}if(!w.open||w.hover===-1){n.select(w.before);return}n.commit()}});for(let S of["lostpointercapture","pointercancel"])e.addEventListener(S,w=>{w.pointerId===u?.pointer&&y()});window.addEventListener("blur",y),window.addEventListener("pointerdown",S=>{u&&S.pointerId!==u.pointer&&y()},!0),e.addEventListener("click",S=>{S.detail&&S.stopImmediatePropagation()},!0);function T(S,w){let C=["Fire moves","Wave fins","Sprout shell","Forked wings"],_=(document.body.dataset.ember,"4.1 models");S("guide","Dragon silhouettes",'<div class="roster">'+n.ids.map((v,A)=>'<div><div class="sample" style="--row:'+A+'"></div><b>'+n.dragon(v).name+"</b><small>"+C[A]+"</small></div>").join("")+'</div><div class="row"><button id="outline" aria-pressed="false">Silhouettes</button><button id="previous" aria-pressed="false">'+_+'</button></div><button id="backMenu">Back</button>');for(let v of["outline","previous"])ai(v).onclick=()=>{let A=document.querySelector(".roster").classList.toggle(v);ai(v).setAttribute("aria-pressed",String(A)),v==="previous"&&(document.querySelector(".roster b").textContent=A?"Embertail":zt.name)};ai("backMenu").onclick=w}return{actors:m,place:g,update:x,cancel:y,guide:T,get dragging(){return!!u}}}var ai,_0,b0,M0=ct(()=>{to();y0();ai=n=>document.getElementById(n),_0=(n,e,t,i,r=i)=>{n.style.left=e+"px",n.style.top=t+"px",n.style.width=i+"px",n.style.height=r+"px"},b0=(n,e,t)=>Math.min(t,Math.max(e,n))});to();import{BALANCE as ns,dragon as S0,battleAbility as $b,multiplier as Kb,guardianState as A0,timingGrade as Qb,result as ev,combination as tv}from"../../game.mjs";import{passiveText as nv}from"../../identity.mjs";import{BALANCE as wb,act as Tb,createBattle as Ab,guardHealing as Eb}from"../../game.mjs";var ya=[{name:"Sunrise Run",hint:"Build focus with two attacks, then try an ultimate.",region:"Tidehaven",foes:["fern","kite","brook"],hp:123,atk:26,target:9},{name:"Coral Strait",hint:"Guard when Reedwing charges Riptide.",region:"Mosscrest",foes:["brook","ember","fern"],hp:151,atk:33,target:12,boss:0,trait:"ward"},{name:"Thunder Peak",hint:"Switch or tag to stop Nightfall. Guard if you are alone.",region:"Northsail",foes:["kite","fern","ember"],hp:205,atk:45,target:15,boss:0,trait:"fury"}],Cb=["ember","brook","fern","kite"];function Qm(n=0,e=["ember","brook","kite"]){if(!Number.isInteger(n)||!ya[n])throw new RangeError("Unknown arena");if(!Array.isArray(e)||e.length!==3||new Set(e).size!==3||![...e].every(r=>Cb.includes(r)))throw new RangeError("Choose three different dragons");let t=Object.fromEntries(e.map(r=>[r,wb.growth[2]])),i=Ab(structuredClone(ya[n]),e,t);i.tactical=!0;for(let r of i.players)r.focus=1;return i}var Km=n=>n.reduce((e,t)=>e+t.hp,0);function no(n,e){if(n?.status!=="active"||!e||typeof e.type!="string")return null;let{type:t,index:i,target:r,precision:s}=e;if(i!==void 0&&!Number.isInteger(i))return null;let o=structuredClone(n),a={type:t};if(i!==void 0&&(a.index=i),r!==void 0&&(a.target=r),s!==void 0&&(a.precision=s),!Tb(o,a))return null;let l=n.enemies[r??n.e],c=0,u=null,f=n.players[t==="tag"||t==="switch"?i:n.p],d=t==="guard"?Math.min(Eb(f),f.max-f.hp):0;for(let m of o.events)m.target==="enemy"&&(c=l.hp-m.hp),m.combo&&(u=m.combo.name),m.target==="player"&&m.type==="heal"&&Number.isFinite(m.hp)&&(d=Math.max(d,m.hp-f.hp));let p=o.traitEvents||[];for(let m of p)!m.rival&&m.heal&&(d+=m.heal);let g=[...new Set(p.map(m=>m.name))],x=Km(n.players)+d-Km(o.players);return{after:o,damage:c,counter:x,heal:d,combo:u,traits:g}}to();Pt();Pt();Pt();var{sin:qw,cos:Yw,PI:Rb}=Math,Zw=Rb*2;var Jw=or.smoothstep;var{PI:$w,sin:Kw,cos:Qw}=Math;to();Pt();var{PI:Pb,sin:n4,cos:i4}=Math,r4=Pb*2,e0=(n,e,t)=>new O(n,e,t),s4=e0(0,1,0),o4=e0(1,0,0);var Ib=Math.PI,h4=Ib*2,{cos:f4,sin:d4,max:p4,min:m4}=Math;var Hl={idle:3,walk:1.1,flight:1.35,strike:1.42};var t0=Math.atan2(5,11),x4=Math.cos(t0),y4=Math.sin(t0);var n0=32*Math.PI/180,io=Math.cos(n0),_a=Math.sin(n0),ff={perch:[8,4,-.25],ground:[14.4,9.2,0],building:[5.6,5.6,1.56],dragon:[6.72,5.76,1.34]},i0=[["Embertail","Fire","Bruiser","#ff842f"],["Reedwing","Water","Healer","#4be7ee"],["Mossback","Nature","Tank","#a3ed49"],["Galespark","Storm","Assassin","#cca3ff"]];var r0=48,s0=(n=!1,e=.015,t=it)=>new vn({side:t,vertexColors:!0,defines:n?{RIGGED:1}:{},uniforms:{joints:{value:new Float32Array(r0*16)},bright:{value:e}},vertexShader:`
 #ifdef RIGGED
  attribute vec2 bone;
  uniform mat4 joints[48];
 #endif
 uniform float bright;
 varying vec3 pigment;
 varying float elevation;
 void main(){
  mat4 m=modelMatrix;
  float spec=bright;
  #ifdef RIGGED
    m*=joints[int(bone.x+.5)];
    spec=bone.y;
  #endif
  vec3 p=(m*vec4(position,1.)).xyz;
  vec3 n=normalize(mat3(m)*normal);
  vec3 sun=vec3(-.486,.767,.419);
  vec3 eye=vec3(0.,.52992,.84805);
  vec3 sky=mix(vec3(.235,.267,.47),vec3(.63,.64,.645),.5+.5*n.y);
  float key=smoothstep(-.16,.89,dot(n,sun));
  float rim=max(dot(n,vec3(.455,.44,-.772)),0.);
  float gloss=pow(max(0.,dot(n,normalize(sun+eye))),26.);
  vec3 light=sky+vec3(.69,.541,.361)*key+vec3(.46,.351,.26)*rim;
  vec3 rgb=spec<0.?color:color*light+spec*gloss;
  pigment=1.055*pow(max(vec3(.0001),rgb),vec3(.416667))-.055;
  elevation=p.y;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,fragmentShader:`varying vec3 pigment; varying float elevation;
 void main(){if(elevation<-.72)discard;gl_FragColor=vec4(pigment,1.);}`});function o0(n,e){let t=jm(n,e),i=t.root.getObjectByName("Head"),r=t.root.getObjectByName("Neck"),s=[];if(t.root.traverse(d=>{d.isMesh&&s.push(d)}),s.length>r0)throw Error("Bone limit exceeded: "+s.length);let o=[],a=[],l=[],c=[],u=[];for(let[d,p]of s.entries()){let g=p.geometry,x=p.material,{position:m,normal:h,color:M}=g.attributes,b=o.length/3,y=x.isMeshBasicMaterial?-1:x.roughness<.3?.32:.024;for(let T=0;T<m.count;T++)o.push(m.getX(T),m.getY(T),m.getZ(T)),a.push(h.getX(T),h.getY(T),h.getZ(T)),l.push(M.getX(T),M.getY(T),M.getZ(T)),c.push(d,y);for(let T=0;T<(g.index?.count??m.count);T++)u.push(b+(g.index?g.index.getX(T):T))}let f=new tt;for(let[d,p]of Object.entries({position:o,normal:a,color:l,bone:c}))f.setAttribute(d,new Ue(p,d==="bone"?2:3));return f.setIndex(u),{geo:f,pose(d,p,g,x,m=0){t.pose(p,g,x),i&&r&&m&&(i.rotation.z+=.68*m,r.rotation.z+=.32*m),t.root.updateMatrixWorld(!0);for(let h=0;h<s.length;h++)s[h].matrixWorld.toArray(d.uniforms.joints.value,h*16);return t.mouth.getWorldPosition(new O)}}}function a0(n){let e=new sa({canvas:n,alpha:!0,antialias:!0,powerPreference:"low-power"}),t=new Is,i=new Nr(0,1,1,0,.1,3e4);i.position.set(0,12e3*_a,12e3*io),i.lookAt(0,0,0);let r=new Map,s=[];function o(u){let f=new Je(u,s0(!0));return t.add(f),f.frustumCulled=!1,s.push(f),f}let a=new O;function l(u,f,d,p){(n.width!==Math.round(u*d)||n.height!==Math.round(f*d))&&e.setSize(Math.round(u*d),Math.round(f*d),!1),i.top=f,i.right=u,i.updateProjectionMatrix();for(let x=p.length;x<s.length;x++)s[x].visible=!1;let g=p.map(({id:x,x:m,y:h,lift:M,tilt:b,yaw:y,dir:T,t:S,pose:w,p:C,scale:_,aim:v},A)=>{r.has(x)||r.set(x,o0(x,!1));let P=r.get(x),R=s[A]??o(P.geo);return R.visible=!0,R.geometry=P.geo,R.position.set(m,M/io+_*.37,(h+_*.37*io-f)/_a),R.rotation.set(0,T*y,T*b,"YXZ"),R.scale.set(T*_,_,_),R.updateMatrix(),a.copy(P.pose(R.material,w,S,C,v)).applyMatrix4(R.matrix),{x:a.x,y:f-a.y*io+a.z*_a}});return e.render(t,i),g}function c(){for(let u of s)u.material.dispose();for(let u of r.values())u.geo.dispose();e.dispose()}return{render:l,dispose:c}}to();var{sin:Wn,cos:xf,PI:so,min:Gl,max:yf,abs:kb}=Math,Nb=2*so,_f=n=>yf(0,Gl(1,n)),gr=n=>(n=_f(n),n*n*(3-2*n)),Ma=n=>n*137.508%360/360,df={Fire:["#ad2434","#ff4919","#ffae19","#fff592","#ffffe8"],Water:["#1550c3","#128bec","#21e2ff","#93ffff","#f5ffff"],Nature:["#076145","#079054","#78dc26","#e2ff55","#fffec9"],Storm:["#50227d","#9240ff","#da74ff","#ffc9ff","#fffaff"]};function ro(n,e,t,i,r=1){i&&(n.strokeStyle=i,n.lineWidth=r,n.stroke(e)),t&&(n.fillStyle=t,n.fill(e))}function si(n,e,t,i,r,s=0,o=0,a=Nb){n.beginPath(),n.arc(e,t,i,o,a),s?(n.lineWidth=s,n.strokeStyle=r,n.stroke()):(n.fillStyle=r,n.fill())}function Wl(n,e,t,i,r){let s=n.createRadialGradient(e,t,0,e,t,i);s.addColorStop(0,r+"e8"),s.addColorStop(.38,r+"88"),s.addColorStop(1,r+"00"),n.fillStyle=s,n.fillRect(e-i,t-i,2*i,2*i)}var An,c0,l0,Sa,pf,ba,mf;function Fb(){An=new Path2D("M0 -1 Q.07 -.09 .7 0 Q.07 .09 0 1 Q-.07 .09 -.7 0 Q-.07 -.09 0 -1"),c0=new Path2D("M-10 0 Q0 -11 12 0 Q0 11 -10 0"),l0=new Path2D("M-10 0 Q-3 -5 11 0 Q-2 -2 -10 0"),Sa=new Path2D("M-9 0 Q4 -8 6 0 Q4 8 -9 0"),pf=new Path2D("M-26 -30 Q-9 7 20 25 Q-11 15 -26 -30"),ba=new Path2D;for(let n=0;n<20;n++){let e=n*so/10,t=n%2?.36:.83+.35*Ma(n);ba.lineTo(xf(e)*t,Wn(e)*t)}ba.closePath(),mf=new Path2D("M0 -17 L15 -12 Q16 10 0 18 Q-16 10 -15 -12Z")}function At(n,e,t,i,r,s,o,a=null,l=1){r<.005||(n.save(),n.translate(t,i),n.rotate(s),n.scale(r,r),ro(n,e,o,a,l),n.restore())}function va(n,e,t,i,r,s){At(n,c0,e,t,i,r,s[2],s[0],2.2),At(n,l0,e,t,i,r,s[3])}function u0(n,e,t,i,r){i<.22||(si(n,e,t,i,r[1]+"99"),si(n,e,t,i,r[3],yf(.7,i*.21)),si(n,e-i*.25,t-i*.38,i*.24,r[4]))}function bf(n,e,t,i,r,s){n.save(),n.translate(e,t),n.rotate(r),si(n,0,0,i,"#9e4f29",3),si(n,0,0,i,"#ffed86",1.45);for(let o=0;o<8;o++)si(n,0,0,i*.83,s[3],1.8,.12,.65),At(n,An,i,0,o%2?4:7,0,s[4],s[0],.25),n.rotate(so/4);n.restore()}function Ub(n,e,t,i){let r=gr((t-.045)/.17);if(!r)return;n.save(),n.globalAlpha*=r*(1-gr((t-.28)/.14));let s=i?34:18;i&&bf(n,0,0,s,4*t,e),Wl(n,0,0,s*1.16,e[2]);for(let o=0;o<(i?12:7);o++){let a=(Ma(o)+t*3.7)%1,l=o*2.4+t*1.6;At(n,An,s*a*xf(l),s*a*Wn(l),5*Wn(a*so),l,e[4])}At(n,An,0,0,r*s*.75,.44,e[4]),n.restore()}function Bb(n,e,t,i,r){let s=Wn(i*19)*.2;for(let o=0;o<3;o++){let a=t*(1-.3*o),l=e*(1-.18*o),c=-l*.68;n.beginPath(),n.moveTo(-l,0),n.bezierCurveTo(c,-a*(1+s),-.43*l,a*.15,-l*.35,-a*.69),n.quadraticCurveTo(-.42*l,-a*(1.35+s),-.5*l,-a*1.28),n.bezierCurveTo(-.14*l,-a,-a,-a*1.17,0,0),n.bezierCurveTo(-a,a*1.4,-.25*l,a*.72,-l*.58,a*(1.15-s)),n.quadraticCurveTo(-l*.46,a*.43,-l*.28,a*.26),n.bezierCurveTo(-.46*l,a*.2,-.78*l,a*.84,-l,0),o||(n.lineWidth=2,n.strokeStyle=r[0],n.stroke());let u=n.createLinearGradient(-l,0,0,0);u.addColorStop(0,r[o+1]),u.addColorStop(.8,r[o+2]),u.addColorStop(1,r[o+1]),n.fillStyle=u,n.fill()}At(n,Sa,-.6*t,0,t*.1,0,r[4])}function Ob(n,e,t,i,r){let s=Wn(i*12)*.2;for(let o=0;o<3;o++){let a=t*(1.2-o*.35),l=Wn(i*12+o)*a*.7;n.beginPath(),n.moveTo(-e,l),n.bezierCurveTo(-e*.77,-a*1.44,-e*.69,a*1.72,-e*.44,0),n.bezierCurveTo(-e*.33,-a,-t*.4,-a*(2.2+s),0,-.41*a),n.bezierCurveTo(-t*.91,-a*1.02,-t*.82,a*.99,-e*.42,a),n.bezierCurveTo(-e*.62,a*1.65,-e*.87,-a*.55,-e,l),o||(n.lineWidth=2.3,n.strokeStyle=r[0],n.stroke());let c=n.createLinearGradient(-e,0,-t*.42,0);c.addColorStop(0,r[o+1]),c.addColorStop(1,r[o+2]),n.fillStyle=c,n.fill()}for(let o=0;o<6;o++){let a=-t*(.24+o*.23),l=-t*(.91+.57*Wn(o*.65+s));si(n,a,l,t*(o%2?.18:.24),r[4])}At(n,Sa,-t*1.65,-t*1.53,t*.061,-.75,r[4]),At(n,An,-t*.58,0,t*.65,.24,r[4])}function zb(n,e,t,i,r){for(let s=0;s<2;s++){let o=s?.74:-1,a=new Path2D;a.moveTo(-e,0),a.bezierCurveTo(-.65*e,o*t*2,-.4*e,-o*t*2,0,0),ro(n,a,null,r[0],5),ro(n,a,null,r[2+s],2.7),va(n,-e*.68,t*o*.68,t/20,.66*o,r),va(n,-e*.35,-t*o*.84,t/23,-.54*o,r)}va(n,-.8*t,0,t/12,.16*Wn(i*11),r),At(n,An,-t*.54,0,t*.81,.55,r[4])}function Vb(n,e,t,i,r){let s=yf(3,Math.round(e/14)),o=new Path2D;o.moveTo(-e,0);for(let a=1;a<s;a++){let l=e*(a/s-1),c=(a%2?1:-1)*t*(.22+.33*Wn(a*1.3+i*8));a%3===1&&(o.lineTo(l,c),o.lineTo(l-t*.42,c*2),o.lineTo(l+t*.36,c+t*(c>0?1:-1)),o.moveTo(l,c)),o.lineTo(l,c)}o.lineTo(0,0);for(let a=0;a<4;a++)ro(n,o,null,r[[0,1,2,4][a]],t*[.61,.48,.32,.14][a]);At(n,An,0,0,t*.96,.71,r[4],r[1],.18)}function Hb(n,e,t,i,r,s,o){let a=i*r,l=Gl(a,(o?172:132)*s),c=Gl(17*s*Gl(1,.25+r*3),l*.29);if(!(l<1)){n.save(),n.translate(a,0),Wl(n,-c*.8,0,c*2.1,e[2]),t==="Nature"?zb(n,l,c,r,e):t==="Water"?Ob(n,l,c,r,e):t==="Storm"?Vb(n,l,c,r,e):Bb(n,l,c,r,e);for(let u=0;u<(o?26:13);u++){let f=(Ma(u)+r*.64)%1,d=u%2?1:-1,p=Wn(f*so),g=-l*f,x=d*c*(.45+p*Ma(u*4)*1.44);u%3===1?At(n,An,g,x,c*.43*p,r+u,e[4]):t==="Water"?u0(n,g,x,c*.27*p,e):t==="Nature"?va(n,g,x,c*.032*p,u+r*6,e):t==="Storm"?At(n,An,g,x,c*.39*p,.75,e[2],e[0],.15):At(n,Sa,g,x,c*.042*p,-d*.35,e[u%2+2],e[1],1)}n.restore()}}function Gb(n,e,t){n.save();let i=_f((t-.47)/.26);n.globalAlpha*=Wn(i*so)**.54,n.translate(19*i-17,17*i-8);for(let r=-1;r<=1;r++)At(n,pf,r*11,-r*6,r?1:1.25,.24,e[3],e[0],4),At(n,pf,r*11,-r*6,r?1:1.25,.24,e[4],e[1],2);n.restore()}function Wb(n,e,t,i,r,s){let o=r?46:34;if(n.globalAlpha*=1-gr((i-.22)/.78),!s){let l=1-(1-i)**3;si(n,0,0,o*(.52+l*.92),e[3],3.8*(1-i)),r&&bf(n,0,0,o*(.46+l),i*.75,e);for(let c=0;c<(r?24:15);c++){let u=c*2.399,f=o*(.35+l*(.75+Ma(c*7))),d=1.05-i*.87,p=xf(u)*f,g=Wn(u)*f+i*i*22;c%3===0?At(n,An,p,g,d*10,u+i,e[4],e[1],.17):t==="Nature"?va(n,p,g,d*.88,u+i*5,e):t==="Water"?u0(n,p,g,d*6.8,e):At(n,Sa,p,g,d,u,e[3],e[1],2.2)}}let a=s?.52:1-gr(i*1.7);a>.005&&(Wl(n,0,0,o*a*1.5,e[2]),At(n,ba,0,0,o*a,.28,e[2],e[1],.11),At(n,ba,0,0,o*a*.71,.25,e[4]),At(n,An,0,0,o*a*1.16,.51,e[4]))}function Xb(n,e,t){let i=df.Water;n.globalAlpha*=gr(e/.18)*(1-gr((e-.67)/.32)),n.scale(1,.82);let r=67*(t?1:.92+.08*gr(e/.23)),s=n.createRadialGradient(0,0,0,0,0,r);s.addColorStop(0,"#53eaff00"),s.addColorStop(.79,"#44f6ff38"),s.addColorStop(1,"#41faffbf"),si(n,0,0,r,s),si(n,0,0,r,"#1a7b9d",4),si(n,0,0,r,"#c2ffff",2.5),t||bf(n,0,0,r+4,e*.8,i),n.scale(1,1/.82),n.translate(r*.87,0),Wl(n,0,0,27,i[2]),ro(n,mf,"#087fa6","#74431d",6),ro(n,mf,"#087fa6","#ffe882",3.6),At(n,An,0,0,11,0,i[4])}function h0(n,{element:e,kind:t,p:i,from:r,to:s,size:o,reduced:a=!1}){if(!(i>0&&i<1&&o>0))return;An||Fb();let l=n,c=e==="Lineage"?Zm:df[e]||df.Fire,u=o/180;e==="Lineage"&&(e=zt.tip==="volt"?"Storm":"Fire");let f=s.x-r.x,d=s.y-r.y,p=Math.hypot(f,d)/u,g=t==="ultimate",x=t==="power",m=g?1.55:x?1.29:t==="skill"?1.13:t==="technique"?.9:.76;l.save(),l.lineJoin=l.lineCap="round",l.translate(r.x,r.y),l.scale(f<0?-u:u,u),t==="guard"?Xb(l,i,a):(l.rotate(Math.atan2(d,kb(f))),a||(t==="attack"?i>.47&&i<.73&&(l.save(),l.translate(p,0),Gb(l,c,i),l.restore()):(i<.42&&Ub(l,c,i,g||x),i>.27&&i<.76&&(l.save(),l.globalAlpha*=1-gr((i-.62)/.14),Hb(l,c,e,p,_f((i-.27)/.35),m,g),l.restore()))),i>=.62&&(l.translate(p,0),Wb(l,c,e,(i-.62)/.38,g||x,a))),l.restore()}var on,mr,gf;function qb(){let n=globalThis.AudioContext||globalThis.webkitAudioContext;if(n){if(!on||on.state==="closed"){on=new n,gf=on.createBuffer(1,Math.ceil(on.sampleRate*.76),on.sampleRate);let e=gf.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=2*Math.random()-1;mr=null}return mr||(mr=on.createGain(),mr.gain.value=.5,mr.connect(on.destination)),on.state!=="running"&&on.resume().catch(()=>{}),!0}}function Ft(n,e,t,i,r,s=0,o=.008){let a=on.currentTime+s,l=on.createGain(),c,u;if(n==="noise"){c=on.createBufferSource(),c.buffer=gf;let f=on.createBiquadFilter();f.type="bandpass",f.Q.value=.75,c.connect(f),f.connect(l),u=f.frequency}else c=on.createOscillator(),c.type=n,c.connect(l),u=c.frequency;u.setValueAtTime(e,a),u.exponentialRampToValueAtTime(t,a+i),l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(r,a+o),l.gain.exponentialRampToValueAtTime(1e-4,a+i),l.connect(mr),c.start(a),c.stop(a+i+.01)}function $r(n,e=0,t=.19){Ft("sine",n,n,.32,t,e),Ft("sine",n*2.005,n*2,.16,t*.36,e)}function Yb(n,e){let t=n==="hit";t?(Ft("triangle",196,42,.27,.46),Ft("noise",2750,280,.14,.43)):(Ft("noise",340,1800,.38,.24,0,.17),(n==="ultimate"||n==="power")&&(Ft("triangle",74,148,.6,.24),[294,440,587,880].forEach((r,s)=>$r(r,.067*s,.13))));let i=t?.015:.08;if(e==="Water")[298,440,590].forEach((r,s)=>Ft("sine",r*.72,r*1.48,.155,.18,i+s*.057)),Ft("noise",1800,530,.32,.23,i);else if(e==="Nature")[740,550,370].forEach((r,s)=>Ft("triangle",r,r*.53,.16,.2,i+s*.053)),Ft("noise",680,280,.24,.27,i);else if(e==="Storm")for(let r=0;r<3;r++)Ft("sawtooth",862-128*r,118,.102,.08,i+r*.062),Ft("noise",4100,670,.104,.18,i+r*.062);else Ft("triangle",t?138:105,t?51:238,.38,.22,i),Ft("noise",t?930:480,t?195:2200,.45,.47,i,t?.008:.1)}function Xl(n,e="Fire"){try{if(n==="mute"){mr?.disconnect(),mr=null;return}if(!qb())return;switch(n){case"unlock":break;case"tap":Ft("sine",660,930,.079,.16);break;case"switch":Ft("noise",330,1490,.24,.38,0,.07),$r(523,.06,.12);break;case"guard":Ft("triangle",284,174,.25,.27),$r(587),$r(880,.055,.14);break;case"perfect":$r(880),$r(1318,.082);break;case"win":[392,494,587,784,988,1175].forEach((t,i)=>$r(t,.088*i));break;case"lose":[392,330,294,196].forEach((t,i)=>Ft("triangle",t,t*.98,.4,.24,i*.14));break;case"cast":case"hit":case"ultimate":case"power":Yb(n,e)}}catch{}}var Kr=["ember","brook","fern","kite"],ql=n=>document.getElementById(n),{sin:En,cos:vf,PI:xr,min:Vi,max:yr}=Math,Yl=n=>Vi(1,yr(0,n)),Zl=n=>Yl(n)**2*(3-2*Yl(n)),oi=(n,e,t,i)=>Zl((n-e)/(t-e))*(1-Zl((n-t)/(i-t))),oo=(n,e,t)=>n+(e-n)*t,ao={};async function g0(n,e=!1,t=!1){let{anchors:i}=await(e?Promise.resolve().then(()=>(d0(),f0)):Promise.resolve().then(()=>(m0(),p0))),r=ql("floor"),s=ql("gpu"),o=ql("fx"),a=ql("air"),l=r.getContext("2d"),c=o.getContext("2d"),u=null,f=!1,d=!1,p="",g,x,m,h=!1;function M(){d=!0,f=!1,s.hidden=!0,u?.dispose(),u=null,p="",n()}s.addEventListener("webglcontextlost",M);async function b(R){if(R&&!d&&!u)try{u=a0(s)}catch{M()}f=!!(R&&u&&!d),s.hidden=!f,p=""}async function y(R,D){let F=new Image;F.src=D,await F.decode(),ao[R]=F}let T=[y("ring","../combat/ring.webp"),y("study",hf)];for(let R of Object.keys(Hl)){let D="crew-"+R+".webp";T.push(y(R,"../formation/"+D))}await Promise.all(T);let S=document.createElement("canvas");S.width=ao.ring.width,S.height=ao.ring.height;let w=S.getContext("2d");"filter"in w&&(w.filter="saturate(74%) brightness(95%)"),w.drawImage(ao.ring,0,0),w.globalCompositeOperation="source-atop",w.fillStyle="#2430681c",w.fillRect(0,0,S.width,S.height);let C=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;await b(!(C&&performance.getEntriesByType("navigation")[0]?.type==="reload"));function _(){g=a.clientWidth,x=a.clientHeight,m=Vi(devicePixelRatio||1,1.8,Math.sqrt(21e5/(g*x)));for(let R of[r,o])R.width=Math.round(g*m),R.height=Math.round(x*m),R.getContext("2d").setTransform(m,0,0,m,0,0);p=""}_();let v=(R,D)=>({x:R.x,y:R.y-R.lift-D*R.scale});function A(R){let{pose:D,p:F,id:L,dir:U,x:N,y:G,lift:H,scale:V,tilt:ae}=R,ce=Math.min(7,Math.floor(F*8)),[fe,le,Y]=ff.dragon;if(l.save(),l.translate(N,G-H),l.scale(U*V,V),l.rotate(-ae),L===Qs)return $m(l,ao.study,R);l.drawImage(ao[D],ce*224,L*192,224,192,-fe/2,-Y-le/2,fe,le),l.restore();let[j,ge]=i[L][ce];return{x:N+U*(j*vf(ae)-ge*En(ae))*V,y:G-H-(j*En(ae)+ge*vf(ae))*V}}function P({hero:R,foe:D,clock:F,action:L,reduced:U,area:N,arena:G,formation:H}){if(h)return;let V=[R,D,g,x,N.top,N.bottom,f,U,G,H?.key].join();if(V===p&&!L&&U)return;p=L?"":V;let ce=U?0:F,{top:fe,bottom:le}=N,Y=le-fe,j=e?N.tall:Y/g>.71,ge=e?H.slots[0].w:j?Vi(g*.604,Y*.58):Vi(g*.424,Y*.923),Ae=j?g*.31:g/2-Vi(g*.265,ge*.668),be=g-Ae,Oe=fe+Y*.526,rt=j?[Oe+Y*.194,Oe-Y*.194]:[Oe+Y*.034,Oe-Y*.034],{kind:B,side:se=0,p:Q=0,damage:re=0,heal:ne=0,ko:ve=!1}=L||{},he=B==="ultimate",_e=["skill","technique","power","ultimate","tag","counter"].includes(B),Ze=B==="attack",Ge=B==="guard",k=B==="switch",E=U?0:1,X=L&&!U&&!k&&!Ge?oi(Q,.61,.676,.99):0,K=e?H.slots[se].x:se?be:Ae,ue=e?H.slots[1-se].x:se?Ae:be,ee=_e?oi(Q,0,.23,.65):0,Re=1+E*(ee*(he?.205:.065)+X*(he?.14:.048)),xe=oo(K,ue,Zl((Q-.31)/.31)),De=(he?6:2.8)*X,ke=g/2-Re*oo(g/2,xe,(Re-1)*1.8)+De*En(107*Q),de=Oe-Re*Oe+De*vf(89*Q),ye=e?H.slots.map(oe=>({...oe,x:oe.x*Re+ke,y:oe.y*Re+de,w:oe.w*Re})):[Ae,be].map((oe,te)=>{let $=(j&&te?.87:1)*ge*Re;return{x:oe*Re+ke,y:rt[te]*Re+de+En(ce*.94+te*3)*$*.008,w:$}}),ze=ye.map(({x:oe,y:te,w:$},Se)=>{let Be=e?ye[Se].id:Kr.indexOf(Se?D:R),Ke=e?ye[Se].dir:Se?-1:1,je=ye[1-Se],qn=se===Se,Vt=e?$*.183:$*(Be===2?.143:.138)*(j?1.04:1.116),ci=0,Yt=0,Wi=0,dn="idle",li=(ce+.6*Se+.21*Be)%3/3;if(Se>1)return{x:oe,y:te,id:Be,dir:Ke,tilt:ci,lift:Yt,yaw:Wi,aim:0,scale:Vt,pose:dn,p:li,t:ce+.45*Se};if(L&&qn){let Bt=E*Q;if(k){dn="flight",li=U?.25:Q;let Et=E*En(xr*Q)**2;oe+=(Q<.5?1:-1)*Ke*Et*$*.33,Yt=Et*$*.18,Vt*=1-.94*Et}else if(Ze){let Et=oi(Bt,.21,.59,.99);if(e){let vr=j?Vi(.3,yr(.06,1-je.w/$)*.91):.07;Vt*=1-Et*vr;let Pa=j&&oe!==je.x,mo=$*(1-vr),cu=je.x-Ke*mo*(j?.35:.56),lu=je.y+(j?.28*mo:0);oe=oo(oe,cu,Et)-Ke*$*.053*oi(Bt,0,.22,.39),Pa&&(oe+=Ke*En(xr*Et)*mo*.36),te=oo(te,lu,Et)}else{let vr=Et*Vi(.85,yr(.25,1-$*(j?.47:.535)/Math.abs(oe-je.x)));oe=oo(oe,je.x,vr)-Ke*$*.053*oi(Bt,0,.22,.39),te=oo(te,je.y,Et*(j?.84:1))}Yt=En(xr*Et)*$*.17+Et*$*.022,dn=Q<.22?"walk":Q>.79?"flight":"strike",li=dn==="strike"?Q:Q*2%1,Wi=.2*En(Bt*xr),ci=.15*En(2*xr*Bt)}else if(_e){dn=he&&(Q<.23||Q>.82)?"flight":"strike",li=dn==="flight"?Q*2%1:Q;let Et=oi(Bt,0,.34,1);Yt=$*Et*(he?.135:B==="power"?.076:.023),oe+=Ke*$*(.085*oi(Bt,.24,.48,1)-.055*oi(Bt,0,.2,.4)),ci=.13*oi(Bt,0,.22,.44)-.06*oi(Bt,.29,.53,.91),Wi=-Et*.12}else Ge&&(ci=.09*E*En(xr*Q));U&&(li=.56,!Ge&&!k&&(dn="strike"))}else if(L&&(oe-=Ke*$*.075*X,Yt=X*$*.041,ci=X*.23,ve&&E)){let Bt=Zl((Q-.71)/.29);ci+=.49*Bt,Vt*=1-.99*Bt,Yt+=$*.135*Bt}let cs=Math.atan2(te-je.y,Math.abs(oe-je.x))*(e?.23:.38);return{x:oe,y:te,id:Be,dir:Ke,tilt:ci,lift:Yt,yaw:Wi,aim:cs,scale:Vt,pose:dn,p:li,t:dn==="idle"?ce+.45*Se:li*Hl[dn]}});l.clearRect(0,0,g,x);let Fe=e?ye.map((oe,te)=>te).sort((oe,te)=>ye[oe].y-ye[te].y):[1,0];for(let oe of Fe){let te=ye[oe],$=ze[oe];if(l.save(),l.translate(te.x,te.y),$.dir<0&&l.scale(-1,1),l.drawImage(S,-te.w*.5,-te.w*300/1120,te.w,te.w*.75),e&&oe<2){let Ke=oe?"#ff8352":"#ffeb70";l.lineWidth=yr(2,te.w*.022),l.strokeStyle=Ke,l.shadowColor=Ke,l.shadowBlur=5,l.beginPath(),l.ellipse(0,0,te.w*.439,te.w*.225,0,0,xr*2),l.stroke(),l.strokeStyle="#fff9bc",l.lineWidth=1.5,l.stroke()}l.restore(),l.save(),l.translate(te.x,te.y+te.w*.018);let Se=yr(1,$.scale*2.55-$.lift*.62);l.scale(Se,Se*.35);let Be=l.createRadialGradient(0,0,0,0,0,1);Be.addColorStop(0,"#092342ae"),Be.addColorStop(.58,"#19345970"),Be.addColorStop(1,"#0a345100"),l.fillStyle=Be,l.fillRect(-1,-1,2,2),l.restore()}let we;if(f)try{we=u.render(g,x,m,ze)}catch{M()}if(!we){we=[];for(let oe of e?Fe:[0,1])we[oe]=A(ze[oe])}if(c.clearRect(0,0,g,x),!U)for(let oe=0;oe<24;oe++){let te=(oe*71.169+ce*8)%x,$=(oe*134.183+En(ce*.6+oe)*19+g)%g,Se=(.5+.5*En(oe+2*ce))*(1.3+oe%4*.55);c.fillStyle=oe%3?"#fffdd7aa":"#ffef93de",c.beginPath(),c.ellipse($,x-te,Se,Se*.48,-.7,0,7),c.fill()}if(!L)return;let Xe=ze[se],z=ze[1-se],pe={x:z.x,y:z.y-z.scale*1.32};if(he&&E){let oe=c.createRadialGradient(Xe.x,Xe.y,0,Xe.x,Xe.y,g*.87);oe.addColorStop(0,"#14124800"),oe.addColorStop(1,"#07194fd9"),c.globalAlpha=oi(Q,0,.25,.83),c.fillStyle=oe,c.fillRect(0,0,g,x),c.globalAlpha=1}k||h0(c,{element:Xe.id===Qs?Ym:i0[Xe.id][1],kind:B,p:Q,from:Ge?v(Xe,1.28):we[se],to:pe,size:ye[se].w*.76,reduced:U});function Me(oe,te,$){let Se=Yl((Q-.6)/.4);if(!Se)return;let Be=Vi(55,yr(24,ge*.137))*(1+E*.22*En(xr*Yl(Se*2))),Ke=Vi(g-Be*1.35,yr(Be*1.35,ye[te].x-ye[te].w*(te?-.19:.19))),je=yr(fe+Be*.5,ye[te].y-ye[te].w*(.22+E*.15*Se));c.save(),c.translate(Ke,je),c.font="1000 "+Be+"px system-ui",c.textAlign="center",c.strokeStyle="#13213c",c.lineWidth=Be*.16,c.lineJoin="round",c.strokeText(oe,0,0),c.fillStyle=$,c.fillText(oe,0,0),c.restore()}re&&Me("\u2212"+re,1-se,se?"#ff9985":he?"#ffe254":"#fff7cd"),ne&&Me("+"+ne,se,"#95ffab")}return{draw:P,use3D:b,resize:_,get live(){return f},get lost(){return d},dispose(){h=!0,u?.dispose()}}}var Pe=n=>document.getElementById(n),Kl=n=>[...document.querySelectorAll(n)],Ql=document.body.dataset,wi=Pe("sheet"),iv=Pe("inside"),Aa="formation"in Ql;Jm();var E0=!1,fn,wf={attack:"Attack",guard:"Guard",technique:"Mark",skill:"Skill",ultimate:"Ultimate",tag:"Tag Strike",switch:"Switch"},Tf=Object.keys(wf).slice(0,5),Af=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>',es=(n,e=0,t=!1)=>'<i class="'+(t?"spell":"sigil")+'" style="--x:'+n+";--y:"+e+'" aria-hidden="true"></i>',w0='<u class="diamond"></u>',iu=(n,e=!1)=>n==="ember"&&!e?{...S0(n),name:zt.name,color:zt.main}:S0(n),C0=n=>n.rival||Le?.enemies.includes(n),Xn=n=>iu(n.id,C0(n)),_r=n=>Xn(n).element,ru=(n,e)=>Kb(_r(n),_r(e)),su=n=>n>1?"Strong \xD7"+n:n<1?"Weak \xD7"+n:"Even",rv=(n,e)=>e==="guard"?es(2,1):e==="attack"?es(0,1):es(Kr.indexOf(n),Tf.indexOf(e)-2,!0);function ou(n,e=!1){let t=Kr.indexOf(n.id),i=t===0&&!C0(n)?qm:E0&&t===0?"../ember/crew-idle.webp) 6.79% 14.75% / 2560%":Aa?"../formation/crew-idle.webp) "+[6.52,6.05,6.81,6.58][t]+"% "+[6.03,30.89,63.79,88.51][t]+"% / 2489%":"../cove/crew-idle.webp) 7.55% "+[7.3,34.27,64.05,89.89][t]+"% / 3200%";return'<span class="portrait'+(n.hp===0?" retired":"")+'" style="--color:'+Xn(n).color+";--crop:url("+i+' auto" aria-hidden="true">'+(e?es(t):"")+"</span>"}var Le,Gi=0,jl=["ember","brook","kite"],Ut,Cn,ut="loading",Rn,hn="",Si,Ef=0,br=0,wa={},Cf=[],eu=null,mt=null,Hi=0,Mf=0,lo=0,Ea=[],Qr,Pn=matchMedia("(prefers-reduced-motion: reduce)").matches,uo=!1,Ta=!1,$l=!1,ss=()=>Le.players[Le.p],fo=()=>Le.enemies[Le.e],Ca=()=>(Le.turn+1)%ns.powerInterval===0,tu=n=>$b(ss(),n),ts=n=>tu(n)?.name||wf[n],ho=(n,e)=>{uo||Xl(n,e)},sv=n=>({attack:"Deal direct damage and gain one focus.",guard:"Recover up to "+ns.guardHeal+" HP and cut the counter by "+Math.round((1-ns.guardReduction)*100)+"%. A perfect guard on a power turn grants two focus.",switch:"Send a teammate in to take a reduced counter.",tag:"Spend one focus to strike with two dragons. Your partner stays in and takes the counter."})[n]||tu(n)?.description||"";function nu(n){return[n.mark&&n.mark+" mark",n.burning&&"Burn "+n.burning.damage+" \xD7 "+n.burning.turns,n.weakened&&"Weakened \xD7 "+n.weakened.turns,n.exposed&&"Exposed +"+Math.round(100*n.exposed)+"%"].filter(Boolean).join(" \xB7 ")}function os(){Object.assign(Ql,{mode:Rn?.live?"live":"sprites",phase:hn||ut,turn:Le.turn,status:Le.status,player:Le.p,enemy:Le.e,choice:Ut.type,arena:Gi}),Pe("dock").hidden=ut!=="ready",Pe("timing").hidden=ut!=="timing",Pe("playing").hidden=ut!=="acting",Pe("pause").disabled=ut==="result"}function Rf(){if(!Rn||(Rn.resize(),ut!=="ready"&&wa.width===innerWidth&&wa.height===innerHeight))return;if(fn){wa=fn.place();return}let n=Pe("hero").getBoundingClientRect().bottom,e=document.querySelector("footer").getBoundingClientRect().top;wa={top:n+(innerHeight<500?14:32),bottom:Math.max(n+56,e-3),width:innerWidth,height:innerHeight}}function Sf(n,e=n,t=!1){let i=Xn(n),r=Kr.indexOf(n.id),s=Math.round(1e3*n.hp/n.max)/10,o=Math.round(1e3*Math.min(n.hp,e.hp)/n.max)/10;return ou(n,!0)+'<div class="hp"><div class="name"><span aria-label="'+i.role+'" role="img">'+Af(i.role)+"</span>"+i.name+es(r)+"<small>"+i.element+(n.boss?" \xB7 Boss":"")+'</small></div><div class="bar"><u style="width:'+s+'%"></u><i style="width:'+o+'%"></i>'+(t&&n.boss?'<mark style="right:'+ns.encounters.threshold*100+'%"></mark>':"")+"<b>"+n.hp+" / "+n.max+"</b></div></div>"}function T0(n=!1){let e=n?Le.enemies:Le.players;return Af(n?"aim":"shuffle")+(n?"Target":"Team")+'<span class="reserves">'+e.filter((t,i)=>i!==(n?Le.e:Le.p)).map(t=>ou(t)).join("")+"</span>"}function Pf(){let n=ss(),e=fo(),t=Cn?.after;Pe("hero").innerHTML=Sf(n,t?.players[Le.p]),Pe("foe").innerHTML=Sf(e,t?.enemies[Le.e],!0),Pe("team").innerHTML=T0(),Pe("target").innerHTML=T0(!0),Pe("turn").textContent="Turn "+(Le.turn+(Le.status==="active"?1:0)),Pe("team").disabled=Pe("target").disabled=ut!=="ready";let i=A0(Le),r=i?.charging?i.name+" \xB7 "+i.hint+" to break":Ca()?"Power turn \xB7 Guard +2":nu(e);Pe("alert").hidden=!r||ut!=="ready",Pe("alert").textContent=r,Pe("feedback").hidden=!0,fn?.update(Le,t,r,ut,Ut.type)}function as(n="attack",e){if(ut!=="ready")return;let t=n==="tag"||n==="switch";Ut={type:n,...t?{index:e}:{}},Cn=no(Le,Ut);let i=ss(),r=fo(),s=ru(i,r),o=tu(n);Pe("belt").innerHTML=Tf.map(u=>{let f=tu(u)?.cost,d=u==="ultimate"&&i.ultimateUsed;return'<button data-move="'+u+'" class="'+(d?"used":f>i.focus?"short":"")+'" aria-pressed="'+(u===n)+'" aria-label="'+ts(u)+(d?", already used":f?", costs "+f+" focus":", gain focus")+'">'+rv(i.id,u)+wf[u]+'<span class="cost '+(f?"":"earn")+'">'+(d?"\u2713":f?w0+f:"+"+(u==="guard"&&Ca()?2:1))+"</span></button>"}).join(""),Pe("info").innerHTML="<span>i</span><i>"+w0+i.focus+"/3</i>";let a=ts(n),l="",c=n==="attack"?"Strike":n==="guard"?"Guard":t?n==="tag"?"Tag":"Switch":"Cast";if(Cn){let{damage:u,counter:f,heal:d,combo:p}=Cn;t&&(a=(n==="tag"?"Tag":"Send")+" \xB7 "+Xn(Le.players[e]).name),p?a=p:n==="attack"?a=s===1?"Normal hit":su(s)+" hit":n==="guard"&&(a=Ca()?"Perfect Guard":"Guard");let g=Cn.after.enemies[Le.e].hp===0,x=Cn.after.players[e??Le.p].hp===0;l=(u?"<span>"+(g?"KO ":"Deal ")+u+"</span>":"")+(d?"<em>+"+d+" HP</em>":"")+(f?'<span class="danger">'+(x?"KO risk ":"Take ")+f+"</span>":"<em>No counter</em>")}else{let u=n==="ultimate"&&i.ultimateUsed;l=u?"Once per dragon":"Need "+o.cost+" focus",c=u?"Used":"Locked"}Pe("forecast").innerHTML="<b>"+a+"</b><div>"+l+"</div>",Pe("commit").innerHTML=c+(Cn?Af("play"):""),Pe("commit").disabled=!Cn,Pe("commit").setAttribute("aria-label",c+" \xB7 "+ts(n)),os(),Pf(),Rf()}function Ra(n=Gi,e=jl){fn?.cancel(),po(),Gi=n,jl=[...e],Le=Qm(Gi,jl),ut="ready",eu=mt=null,Cf=[],Ea=[],Ef=Hi=0,br=0,Pe("read").textContent="",as()}function is(n,e,t,i=!0){fn?.cancel(),hn=n,os(),Pe("heading").textContent=e,Pe("close").hidden=!i,iv.innerHTML=t,wi.open||wi.showModal(),wi.scrollTop=0,(!wi.contains(document.activeElement)||document.activeElement.hidden)&&wi.querySelector("button:not([hidden]):not(:disabled)")?.focus({preventScroll:!0})}function po(){hn="",wi.open&&wi.close(),br=0,Le&&os()}function R0(){if(hn!=="result"){if(hn==="guide"){rs();return}if(hn==="setup"){ut==="result"?D0():rs();return}po()}}Pe("close").onclick=R0;wi.oncancel=n=>{n.preventDefault(),R0()};function Jl(n,e,t){return'<button id="'+n+'" aria-pressed="'+t+'">'+e+" "+(t?"on":"off")+"</button>"}function rs(){ut!=="result"&&(Xl("mute"),is("paused","Sparring \xB7 "+zt.name,"<p><strong>"+Le.stage.name+" \xB7 Turn "+(Le.turn+1)+"</strong><br>"+Le.stage.hint+'</p><div class="row"><button class="gold" id="resume">Resume</button><button id="restart">Restart</button></div>'+uf+lf+'<button id="setup">Choose arena &amp; team</button><hr>'+(Aa?'<button id="guide">Dragon silhouettes</button>':"")+'<div class="row">'+Jl("sound","Sound",!uo)+Jl("motion","Reduce motion",Pn)+'</div><div class="row"><button id="renderer" '+(Rn.lost?"disabled":"")+">"+(Rn.live?"Live 3D":Rn.lost?"Sprites only":"Sprites")+"</button>"+Jl("speed","Fast play",$l)+"</div>"+(navigator.vibrate?Jl("vibration","Vibration",Ta):"")+(Aa?'<p>Drag a move to a rival and release to attack. Drop Guard on your lead dragon. Or tap a move and a target, then confirm. Tap a teammate to switch or tag.</p><a href="../combat/">Duel view \xB7 4.0</a>':'<a href="../formation/">Play 3 vs 3 \xB7 4.1</a>')+'<p>Win by defeating all three rivals. This practice arena uses no saved progress.</p><a href="../cove/">Graphics Lab</a>'),Pe("resume").onclick=po,Pe("restart").onclick=()=>Ra(),Pe("setup").onclick=P0,fn&&(Pe("guide").onclick=()=>fn.guide(is,rs)),Pe("sound").onclick=()=>{uo=!uo,uo?Xl("mute"):ho("tap"),co()},Pe("motion").onclick=()=>{Pn=!Pn,co()},Pe("speed").onclick=()=>{$l=!$l,co()},Pe("vibration")&&(Pe("vibration").onclick=()=>{Ta=!Ta,Ta&&navigator.vibrate(22),co()}),Pe("renderer").onclick=async n=>{let e=n.currentTarget;e.disabled=!0,await Rn.use3D(!Rn.live),os(),hn==="paused"&&co()})}function co(){let n=wi.scrollTop,e=document.activeElement?.id;ut==="timing"&&(Pe("timingHint").textContent=Pn?"Tap for a steady cast or wait for auto":"Tap in the gold for a perfect cast",Pe("track").hidden=Pn),rs(),wi.scrollTop=n,e&&Pe(e)?.focus({preventScroll:!0})}function P0(){let n=Gi,e=[...jl];function t(){is("setup","Pick your flight",'<p>Tap a dragon to remove it. Pick three in order, starting with your leader.</p><div class="row">'+Kr.map(i=>{let r=e.indexOf(i);return'<button class="picker" aria-pressed="'+(r>=0)+'" data-id="'+i+'">'+ou({id:i})+iu(i).name+"<span>"+(r<0?"Add":r===0?"Lead":"#"+(r+1))+"</span></button>"}).join("")+"</div>"+ya.map((i,r)=>'<button class="arena" data-stage="'+r+'" aria-pressed="'+(r===n)+'"><b>'+i.name+" <span>"+["Practice","Veteran","Expert"][r]+"</span></b><small>"+i.hint+"</small></button>").join("")+'<button class="gold" id="start" '+(e.length!==3?"disabled":"")+">"+(e.length===3?"Start battle":"Pick "+(3-e.length)+" more")+"</button>"),Kl("[data-id]").forEach(i=>i.onclick=()=>{let r=i.dataset.id;e.includes(r)?e=e.filter(s=>s!==r):(e.length===3&&e.pop(),e.push(r)),t()}),Kl("[data-stage]").forEach(i=>i.onclick=()=>{n=+i.dataset.stage,t()}),Pe("start").onclick=()=>Ra(n,e)}t()}function I0(n,e,t){return"<button "+e+' class="unit" '+(n.hp?"":"disabled")+">"+ou(n,!0)+"<span>"+Xn(n).name+" \xB7 "+n.hp+" HP<small>"+t+"</small></span></button>"}function If(){let n=Le.players;(!n[Si]?.hp||Si===Le.p)&&(Si=n.findIndex((r,s)=>r.hp&&s!==Le.p));let e=no(Le,{type:"tag",index:Si}),t=no(Le,{type:"switch",index:Si}),i=(r,s)=>"<strong>"+r+"</strong> \xB7 "+(s?["Deal "+s.damage,"take "+s.counter,s.combo].filter(Boolean).join(" \xB7 "):"Needs 1 focus");if(is("team","Choose a teammate",n.map((r,s)=>s===Le.p?"":I0(r,'data-ally="'+s+'" aria-pressed="'+(s===Si)+'"',Xn(r).role+" \xB7 "+r.focus+" focus \xB7 "+su(ru(r,fo())))).join("")+(t?'<div class="inset"><p>'+i("Switch",t)+"</p><p>"+i("Tag Strike",e)+'</p></div><p>Switch to take a lighter hit or spend 1 focus to attack together. Confirm on the field.</p><div class="row"><button id="switch">Switch</button><button class="gold" id="tag" '+(e?"":"disabled")+">Tag Strike</button></div>":"<p>Your last dragon is on the field.</p>")),Kl("button[data-ally]").forEach(r=>r.onclick=()=>{Si=+r.dataset.ally,If()}),t)for(let r of["switch","tag"])Pe(r).onclick=()=>{po(),as(r,Si)}}function ov(){is("target","Choose a rival",Le.enemies.map((n,e)=>{let t=n.hp&&no(Le,{type:"attack",target:e});return I0(n,'data-enemy="'+e+'" aria-pressed="'+(e===Le.e)+'"',t?[n.boss?"Guardian":Xn(n).role,su(ru(ss(),n)),"Deal "+t.damage,"take "+t.counter,nu(n)].filter(Boolean).join(" \xB7 "):"Defeated")}).join("")+"<p>Numbers show a basic attack. Changing targets costs no turn.</p>"),Kl("button[data-enemy]").forEach(n=>n.onclick=()=>{Le.e=+n.dataset.enemy,po(),as(Ut.type,Ut.index)})}function L0(){let n=ss(),e=fo(),t=ru(n,e),i=o=>"<p><strong>"+Xn(o).name+" \xB7 "+Xn(o).passive.name+"</strong><br>"+nv(o.id)+"</p>",r=Le.players.filter(o=>o.hp&&o!==n).map(o=>[o,tv(e.mark||_r(n),_r(o))]).filter(o=>o[1]),s=A0(Le);is("info",ts(Ut.type),uf+"<p>"+sv(Ut.type)+(Ut.type==="technique"?" Leave a "+_r(n)+" mark on this rival.":"")+"</p>"+(Ut.type==="ultimate"||Ut.type==="skill"?"<p>The preview shows base damage. "+(Pn?"Precision timing is off with reduced motion.":"Tap in the gold for a 22% timing boost.")+(Ut.type==="ultimate"?" Once per dragon.":"")+"</p>":"")+'<div class="inset"><h2>'+_r(n)+" vs "+_r(e)+" \xB7 "+su(t)+"</h2><p>Focus "+n.focus+"/3 \xB7 Attack and Guard build focus. Each third exchange is a power turn.</p>"+(nu(e)?"<p>"+nu(e)+"</p>":"")+(s?"<p>"+s.name+" \xB7 Phase "+s.phase+" \xB7 "+s.hint+" to break the charge.</p>":"")+"</div>"+i(n)+i(e)+"<hr><h2>Elemental combos</h2><p>Use Mark, then hit that rival with a different element. Try Team \u2192 Tag Strike.</p>"+r.map(([o,a])=>"<p><strong>"+Xn(o).name+" \xB7 "+a.name+"</strong><br>"+a.description+"</p>").join("")+(Ea.length?"<hr><h2>Recent exchanges</h2>"+Ea.slice(-4).reverse().map(o=>"<p>"+o+"</p>").join(""):"")+'<button id="ok">Back to battle</button>'),Pe("ok").onclick=po}function D0(){ut="result",os();let n=Le.status==="won",e=ev(Le),t=Le.players.filter(i=>i.hp).length;is("result",n?"Victory!":"Defeat",(n?'<div class="stats">'+[1,2,3].map(i=>'<span class="'+(e.medals<i?"off":"")+'">'+es(0,3)+"</span>").join("")+"</div>":"")+"<p><strong>"+Le.stage.name+" \xB7 "+Le.turn+" turns \xB7 "+t+"/3 standing</strong></p><p>"+(n?"Bonus medals for winning in "+Le.stage.target+" turns and keeping your full team.":Le.stage.hint)+'</p><div class="row"><button id="again" class="gold">Play again</button><button id="newTeam">Arena &amp; team</button></div>'+(n&&Gi<2?'<button id="next">Next \xB7 '+ya[Gi+1].name+"</button>":"")+lf,!1),Pe("again").onclick=()=>Ra(),Pe("newTeam").onclick=P0,Pe("next")&&(Pe("next").onclick=()=>Ra(Gi+1))}function k0(){ut!=="ready"||hn||!Cn||fn?.dragging||(["skill","ultimate"].includes(Ut.type)?(ut="timing",lo=0,br=0,Mf=ns.precision.centers[Le.turn%ns.precision.centers.length],Pe("timingName").textContent=ts(Ut.type),Pe("timingHint").textContent=Pn?"Tap for a steady cast or wait for auto":"Tap in the gold for a perfect cast",Pe("track").style.setProperty("--center",Mf*100+"%"),Pe("track").hidden=Pn,Pe("track").querySelector("strong").style.left="0",os(),au()):N0())}function Lf(n=!1){if(ut!=="timing"||hn)return;let e=n||Pn?null:Qb(lo,Mf);e&&(Ut.precision=e,Cn=no(Le,Ut),ho("perfect")),N0()}function N0(){let{type:n,index:e,precision:t}=Ut,i=eu=Cn,r=i.after,s=r.events;Qr=new Map([...Le.players,...Le.enemies].map(b=>[b,b.hp]));let o=ss(),a=e===void 0?o:Le.players[e],l=fo(),c=s.filter(b=>b.target==="enemy"&&b.type!=="burn"),u=s.find(b=>b.target==="player"&&b.type==="hit"),f=s.some(b=>b.text==="BREAK"),d=(r.traitEvents||[]).filter(b=>b.heal&&!b.rival),p=i.heal-d.reduce((b,y)=>b+y.heal,0),g=[t&&t.toUpperCase(),i.combo,...i.traits,...d.map(b=>iu(b.recipient).name+" +"+b.heal),f&&"BREAK"].filter(Boolean).join(" \xB7 "),x=(b,y,T=o,S={})=>Cf.push({kind:b,name:y,detail:g,hero:T,foe:l,side:0,...S}),m=!r.enemies[Le.e].hp,h=Xn(a).name,M=n==="tag"&&c.length>1?l.hp-c[0].hp:i.damage;if(n!=="switch"&&x(n,ts(n),o,{damage:M,ko:m&&M===i.damage,heal:n==="tag"?0:p}),(n==="tag"||n==="switch")&&(x("switch",h+" joins",o,{next:a,damage:n==="switch"?i.damage:0,ko:n==="switch"&&m}),c.length>1&&x("tag",h+" \xB7 Tag Strike",a,{damage:i.damage-M,ko:m,heal:p})),u){let b=Le.enemies[u.caster??Le.e];x(u.guardian||Ca()?"power":"counter",u.guardian||(Ca()?"Power strike":"Counter"),a,{side:1,foe:b,damage:i.counter,ko:!r.players[e??Le.p].hp,heal:u.restored||0,detail:[Xn(b).name,...i.traits].join(" \xB7 ")})}Ea.push([ts(n),"Deal "+i.damage,"take "+i.counter,g].filter(Boolean).join(" \xB7 ")),Pe("read").textContent=Ea.at(-1),ut="acting",os(),Pf(),br=0,U0()}function F0(n){[n.next&&n.p>=.5?n.next:n.hero,n.foe].forEach((t,i)=>{let r={...t,rival:!!i,hp:Qr.get(t)};Pe(i?"foe":"hero").innerHTML=Sf(r,r,!!i)})}function U0(){if(mt=Cf.shift(),!mt){Le=eu.after,eu=null,Cn=null,Le.status!=="active"?(Pf(),ho(Le.status==="won"?"win":"lose"),D0()):(ut="ready",as());return}Hi=0,mt.duration=Pn?470:{ultimate:1600,skill:1140,switch:540,tag:750,guard:670,counter:720,power:990,technique:970,attack:830}[mt.kind],mt.delay=Pn?0:mt.kind==="ultimate"?125:mt.kind==="switch"?0:52,Pe("playing").innerHTML="<b>"+mt.name+"</b><small>"+(mt.detail||(mt.side?"Rival turn":"Your turn"))+"</small>";let{kind:n,hero:e,foe:t}=mt;mt.element=_r(mt.side?t:e),ho(["ultimate","guard","power","switch"].includes(n)?n:"cast",mt.element),mt.p=0,F0(mt)}function av(n){let e=mt;Hi+=n*($l?1.65:1);let t=.62*e.duration;if(Hi>=t&&!e.fired){e.fired=!0,Hi=t,e.kind!=="switch"&&e.kind!=="guard"&&(ho("hit",e.element),Ta&&!Pn&&navigator.vibrate?.(e.kind==="ultimate"?55:18));let i=e.side?e.hero:e.foe,r=e.side?e.foe:e.hero;e.damage&&Qr.set(i,Math.max(0,Qr.get(i)-e.damage)),e.heal&&Qr.set(r,Math.min(r.max,Qr.get(r)+e.heal)),e.p=.62,F0(e)}if(Hi>=e.duration+e.delay){U0();return}e.p=Hi<t?Hi/e.duration:Math.max(.62,(Hi-e.delay)/e.duration)}function au(){let n=mt?mt.next&&mt.p>=.5?mt.next:mt.hero:ss();Rn.draw({hero:n.id,foe:(mt?.foe||fo()).id,clock:Ef,action:mt,reduced:Pn,area:wa,arena:Gi,formation:fn?.actors(Le,mt,Qr)})}function B0(n){let e=br?Math.max(0,n-br):0;br=n,!hn&&!document.hidden&&(Ef+=Math.min(150,e)/1e3,ut==="timing"?(lo=Math.min(1,lo+Math.min(e,65)/ns.precision.sweepMs),Pe("track").querySelector("strong").style.left="calc("+lo*100+"% - 2px)",lo>=1&&Lf(!0)):ut==="acting"&&av(Math.min(160,e)),ut!=="timing"&&au()),requestAnimationFrame(B0)}Pe("belt").onclick=n=>{let e=n.target.closest("[data-move]");e&&as(e.dataset.move)};Pe("team").onclick=()=>{Si=-1,If()};Pe("target").onclick=ov;Pe("info").onclick=L0;Pe("commit").onclick=k0;Pe("strikeNow").onclick=()=>Lf(!1);Pe("pause").onclick=rs;document.addEventListener("click",n=>{n.target.closest("button")&&!uo&&ho("tap")},!0);document.addEventListener("keydown",n=>{if(!(n.repeat||hn||ut==="loading")){if(fn?.dragging){n.key==="Escape"&&fn.cancel();return}n.key==="Escape"?rs():ut==="ready"&&/^[1-5]$/.test(n.key)?as(Tf[+n.key-1]):n.code==="Space"&&ut==="timing"&&(n.preventDefault(),Lf())}});document.addEventListener("visibilitychange",()=>{br=0,document.hidden&&fn?.cancel(),document.hidden&&!hn&&["timing","acting"].includes(ut)&&rs()});window.addEventListener("pagehide",n=>{n.persisted||Rn?.dispose()});window.addEventListener("resize",()=>{Rn&&(fn?.cancel(),Rf(),au())});async function cv(){if(Aa){let{field:n}=await Promise.resolve().then(()=>(M0(),v0));fn=n({ready:()=>ut==="ready"&&!hn,current:()=>({...Ut,target:Le.e}),select:({type:e,index:t,target:i})=>(Le.e=i,as(e,t),!!Cn),team:e=>{Si=e,If()},details:L0,commit:k0,dragon:iu,sigil:es,ids:Kr})}Rn=await g0(()=>{Ql.mode="sprites",Rn&&Le&&(Pe("read").textContent="3D unavailable. Switched to sprites.",hn==="paused"&&co())},Aa,E0),Ra(),new ResizeObserver(()=>{ut==="ready"&&Rf()}).observe(Pe("dock")),au(),Pe("loading").hidden=!0,document.querySelector("main").inert=!1,Ql.ready="true",requestAnimationFrame(B0)}cv().catch(n=>{console.error(n),Pe("loading").innerHTML="<button>Retry loading the arena</button>",Pe("loading").onclick=()=>location.reload()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
