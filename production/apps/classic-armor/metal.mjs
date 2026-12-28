import { Color, DoubleSide, ShaderMaterial } from 'three'
import { slots } from './pieces.mjs'

export function dye(material, slot, colors) {
  if (
    !slots.includes(slot) ||
    !Array.isArray(colors) ||
    colors.length !== 3 ||
    !Array.from(colors).every((x) => typeof x === 'string' && /^#[\da-f]{6}$/i.test(x))
  )
    throw new RangeError('Expected metal, edge and gem colors')
  for (const [i, c] of colors.entries()) material.uniforms.swatches.value[slots.indexOf(slot) * 3 + i].set(c)
}

// View-space sky, warm ground and two soft lights. No cube map or texture.
export function alloy() {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { swatches: { value: Array.from({ length: 12 }, () => new Color()) } },
    vertexShader: `
 uniform vec3 swatches[12];
 attribute vec3 plate;
 varying vec3 N,E,metal,trim,gem,code;
 varying vec2 xy;
 void main(){
   int k=int(plate.x)*3;
   metal=swatches[k];trim=swatches[k+1];gem=swatches[k+2];
   code=plate;xy=uv;
   vec4 p=modelViewMatrix*vec4(position,1.);
   N=normalMatrix*normal;E=-p.xyz;
   gl_Position=projectionMatrix*p;
 }`,
    fragmentShader: `
 varying vec3 N,E,metal,trim,gem,code;
 varying vec2 xy;
 float line(float d,float w){float b=max(fwidth(d)*.56,.0008);return 1.-smoothstep(w-b,w+b,abs(d));}
 float fill(float d){float b=max(fwidth(d)*.55,.0008);return 1.-smoothstep(-b,b,d);}
 float arc(vec2 p,float r){return length(p)-r;}
 void main(){
   vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(E);
   vec3 flatN=normalize(cross(dFdx(E),dFdy(E)));
   float kind=code.z;
   vec3 n=kind>=2.99?flatN:normalize(N);
   if(dot(eye,n)<0.)n=-n;
   float a=abs(xy.x-.5)*2.,v=xy.y;
   bool helm=code.x<.5,arm=code.x>.5&&code.x<1.5,leg=code.x>2.5;
   float style=code.y;
   vec2 p=vec2(a*(helm?1.93:leg?1.77:arm?.90:1.23),(v-.42)*2.);
   float ed=min((1.-a)*(helm||leg?1.16:.54),min(v,1.-v));
   float band=helm?.081:leg?.12:.063;
   float edge=fill(ed-band);
   float gold=edge,glaze=0.,shade=1.,engrave=0.;
   if(style<.5){
     float g=abs(p.y)+.76*p.x;
     float vane=v+.42*a;
     gold=max(gold,line(g-.529,.049));
     gold=max(gold,line(vane-.48,.026)*step(.23,p.x));
     float flare=abs(vane-.75)+.37*abs(a-.49);
     gold=max(gold,fill(flare-.131)*step(.1,p.x));
     shade+=.21*fill(g-.68);
     engrave=line(vane-.886,.014);
     glaze=fill(abs(p.y-.435)*2.4+p.x-.139);
   }else if(style<1.5){
     float shard=p.x-.04-.32*abs(p.y+.06);
     gold=max(gold,line(shard-.27,.039));
     gold=max(gold,line(abs(v-.61)-.61*a,.027));
     glaze=fill(abs((p.x-.408)*1.82)+.80*abs(p.y-.047)-.18);
     engrave=line(shard-.37,.012);
     shade+=.27*step(.15,shard)+.16*step(.5,shard);
   }else{
     float moon=arc(vec2(p.x-.53,p.y+.27),.531);
     float cut=arc(vec2(p.x-.67,p.y+.39),.584);
     gold=max(gold,fill(moon)*fill(-cut));
     gold=max(gold,line(length(vec2(p.x*.86,p.y+.71))-.941,.039));
     glaze=fill(abs(p.x-.464)*1.7+abs(p.y-.043)-.126);
     engrave=line(moon-.074,.012);
     shade+=.21*fill(moon);
   }
   if(arm||leg){
      float overlap=v-.625-.078*(1.-a);
      shade*=1.-.29*fill(-overlap)*exp(-32.*abs(overlap));
      gold=max(gold,line(overlap,.023));
   }
   float rivet=length(vec2((a-.735)*(leg||helm?1.89:.65),abs(v-.5)-.32));
   gold=max(gold,fill(rivet-.033));
   gold=max(gold,line(ed-band-.047,.009));
   shade*=1.-.45*line(ed-band-.017,.012)-.44*engrave;
   if(kind>.9){gold=1.;glaze=0.;shade=kind<2.1?.34:.97;}
   if(kind>3.1){glaze=1.;shade=1.;}
   float bevel=line(ed-.031,.021)*step(kind,.4);
   vec3 c=mix(mix(metal,trim,gold),gem,glaze);
   vec3 key=normalize(vec3(-.51,.75,.61));
   vec3 r=reflect(-eye,n);
   float horizon=smoothstep(-.13,.52,r.y);
   float light=.28+.57*horizon+.54*max(dot(n,key),0.)+.215*smoothstep(.1,.8,-r.y);
   float rim=pow(1.-clamp(dot(n,eye),0.,1.),2.8);
   float strip=pow(max(0.,1.-abs(dot(r,vec3(.44,.83,.27))-.59)),16.);
   float gleam=pow(max(dot(r,key),0.),34.)+.66*pow(max(0.,dot(r,normalize(vec3(.87,.22,.46)))),23.);
   vec3 shine=mix(c,vec3(1.),.34);
   vec3 outColor=c*(light+bevel*.52+glaze*.13)*shade;
   outColor+=shine*(.14*horizon+.33*rim+.44*strip)*shade;
   outColor+=vec3(1.,.94,.86)*gleam*.61*shade;
   if(kind>3.4)outColor+=c*(.56*abs(r.x)+.16)+.135*max(r.y,0.);
   // Soft shoulder on bright silver and polished edges.
   outColor=outColor/(1.+.50*max(vec3(0.),outColor-vec3(.4)));
   gl_FragColor=vec4(outColor,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`,
  })
}
