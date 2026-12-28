import { Color, DoubleSide, ShaderMaterial } from 'three'
export const slots = Object.freeze(['scarf', 'cape', 'chest', 'legs'])
export function dye(material, slot, colors) {
  if (
    !Array.isArray(colors) ||
    colors.length !== 3 ||
    !Array.from(colors).every((x) => typeof x === 'string' && /^#[\da-f]{6}$/i.test(x))
  )
    throw new RangeError('Expected three hex colors')
  for (const [i, hex] of colors.entries())
    material.uniforms.threads.value[slots.indexOf(slot) * 3 + i].set(hex)
}

export function fabric() {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { threads: { value: Array.from({ length: 12 }, () => new Color()) } },
    vertexShader: `
  attribute vec2 cloth;
  uniform vec3 threads[12];
  varying vec3 N,E,base,trim,ink;
  varying vec4 pattern;
  void main(){
   int k=int(cloth.x)*3;
   base=threads[k];trim=threads[k+1];ink=threads[k+2];
   pattern=vec4(uv,cloth);
   vec4 p=modelViewMatrix*vec4(position,1.);
   N=normalMatrix*normal;E=-p.xyz;
   gl_Position=projectionMatrix*p;
  }`,
    fragmentShader: `
  varying vec3 N,E,base,trim,ink;
  varying vec4 pattern;
  float line(float dist,float halfWidth) {
    float aa=max(.0007,fwidth(dist)*.53);
    return 1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(dist));
  }
  float fill(float d){
    float w=max(.001,fwidth(d)*.58);
    return 1.-smoothstep(-w,w,d);
  }
  float jewel(vec2 p){return abs(p.x)+abs(p.y);}
  float repeat1(float x){return abs(fract(x+.5)-.5);}
  float symbol(vec2 p,float kind){
    float r=length(p);
    float a=atan(p.x,p.y+.00001);
    if(kind<.5){
      float sun=max(line(r-.44,.068),fill(r-.30));
      vec2 q=vec2(repeat1(a*1.90986)*2.5,(r-.77)*3.55);
      return max(sun,fill(jewel(q)-.81));
    }
    if(kind<1.5){
      float t=repeat1(a*.9549297)*1.04719755;
      vec2 q=r*vec2(sin(t),cos(t));
      float branch=max(line(q.x,.048)*fill(q.y-.97),
        line(q.y-.53-q.x,.055)*fill(q.x-.20));
      return max(branch,line(q.y+.53*q.x-.34,.039));
    }
    float stem=line(p.x,.043)*fill(abs(p.y)-1.);
    vec2 q=vec2(abs(p.x),p.y);
    q.y+=.45;
    float i=floor(q.y*2.);
    q.y=fract(q.y*2.)-.49;
    float leaf=abs(q.y+.43-1.23*q.x)+pow(2.*(q.x-.34),2.);
    return max(stem,max(fill(leaf-.40)*step(0.,i)*step(i,1.),fill(jewel(vec2(p.x*3.8,(p.y-.62)*2.5))-1.)));
  }
  void main(){
   float u=pattern.x,v=pattern.y,slot=pattern.z,s=pattern.w;
   vec3 n=normalize(N);
   vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(E);
   if(dot(n,eye)<0.) n=-n;
   bool longPanel=slot>.5&&slot<2.5;
   float end=min(v,1.-v),ed=longPanel?min(end,min(u,1.-u)):end;
   float edge=longPanel?.045:.093;
   float border=fill(ed-edge);
   float piping=line(ed-edge,.009)+line(ed-edge*1.65,.006);
   float mark=0.,thread=0.,shadow=1.;
   if(s>2.5){
     border=fill(min(u,1.-u)-.19);
     thread=.8*line(u-.5,.037);
     piping=line(min(u,1.-u)-.19,.031);
   }else if(longPanel){
     bool cape=slot<1.5;
     vec2 p=vec2(u-.5,.48-v);
     float b=abs(2.*u-1.);
     p.y+=s<.5?.31*b:s<1.5?.27*b*b:.21*b;
     if(cape)p=vec2(u-.599+.26*(v-.612),.612-v);
     p*=cape?vec2(4.45,4.84):vec2(5.4,3.95);
     float radius=length(p);
     mark=symbol(p,s);
     float band=abs(p.x)-.29*p.y;
     thread=max(line(band-1.47,.054),line(band-1.62,.023));
     if(s<.5){
       thread=max(thread,fill(radius-.59));
       mark=max(mark,fill(jewel(vec2((abs(u-.5)-.276)*27.,(v-.72)*19.))-.93));
     } else if(s<1.5){
       float wave=v+.053*sin(12.56*u+.2);
       thread=max(line(wave-.841,.012),line(wave-.879,.008));
       mark=max(mark,fill(jewel(vec2((abs(u-.5)-.258)*31.,(v-.27)*18.))-.84));
       mark=max(mark,fill(jewel(vec2((abs(u-.5)-.32)*28.,(v-.55)*18.))-.9));
     }else{
       thread=max(line(abs(p.x)-.88+.28*p.y,.058)*fill(abs(p.y)-1.),
        line(v+.085*abs(sin(u*12.56637))-.88,.014));
     }
     float stitches=min(1.,line(ed-.024,.004)*step(.48,fract(62.*(u+v))));
     piping=max(piping,stitches);
     shadow+=.047*sin(31.4*u+.7*v);
   }else if(slot<.5){
    float d=u-.5;
    float twist=v+.13*sin(6.283185*d+.4);
    if(s<.5){
      thread=max(line(twist-.32,.046),line(twist-.73,.013));
      mark=fill(jewel(vec2(repeat1(12.*d)*2.95,(twist-.54)*5.))-.78);
    }else if(s<1.5){
      vec2 p=vec2((fract(8.*d+.5)-.5)*2.55,(v-.5)*3.33);
      mark=symbol(p,1.);
      thread=line(v-.49+.22*repeat1(8.*d),.015);
    }else{
      vec2 p=vec2((fract(9.*d+.5)-.5)*2.2,(.5-v)*3.8);
      mark=fill(abs(p.x-.39*p.y)+.8*p.y*p.y-.49);
      thread=line(p.x-.39*p.y,.043)*fill(abs(p.y)-.75);mark*=1.-.87*thread;
    }
    shadow+=.1*cos(twist*12.56637);
   }else{
    float rep=repeat1(u*4.);
    if(s<.5){
      float crossBand=abs(v-.5)-.63*rep;
      thread=line(crossBand,.064);
      mark=fill(jewel(vec2(rep*5.7,(v-.5)*4.))-.61);
    }else if(s<1.5){
      border=max(border,fill(v-.26-.07*rep));
      mark=fill(jewel(vec2(repeat1(u*8.)*2.5,(v-.57)*3.7))-.91);
      thread=line(v-.81,.035);
    }else{
      thread=max(line(v-.23,.046),line(v-.76,.045));
      mark=fill(jewel(vec2(repeat1(10.*u+v*.63)*3.1,(v-.5)*3.8))-.83);
    }
   }
   float metallic=max(border,thread*step(edge*1.6,ed));
   vec3 dye=mix(base,trim,metallic);
   dye=mix(dye,ink,max(min(piping,1.),mark*step(edge*1.56,ed)));
   vec2 grid=pattern.xy*(longPanel?vec2(162.,196.):vec2(250.,38.));
   float weave=.045*cos(grid.x*6.283)*sin(grid.y*6.283)*(1.-smoothstep(.2,.7,length(fwidth(grid))));
   vec3 key=normalize(vec3(-.52,.71,.66));
   float diffuse=.55+.53*max(dot(n,key),0.)+.23*n.y;
   float rim=pow(1.-clamp(dot(eye,n),0.,1.),3.);
   float gloss=pow(max(dot(n,normalize(eye+key)),0.),18.);
   float seam=.20*line(ed-edge*1.27,.012)+.18*line(ed,.008);
   vec3 col=dye*(shadow+weave-seam)*diffuse+rim*(.077+.21*dye)+gloss*(.028+metallic*.32);
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`,
  })
}
