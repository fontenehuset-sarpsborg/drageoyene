// Bind after fitting the lip seam. Pattern coordinates follow unposed skin.

import {
  Color,
  DataTexture,
  Float32BufferAttribute,
  LinearFilter,
  LinearMipmapLinearFilter,
  RepeatWrapping,
  RGBAFormat,
  UnsignedByteType,
  Vector4,
} from 'three'
import { finishes as palette } from '../classic-horn-finish/catalogue.mjs'
export const finishes = Object.freeze([
  'Original',
  'Havstrøm',
  'Solbrudd',
  'Nordlys',
  'Rimfrost',
  'Tareskog',
  'Gullrand',
  'Korallrev',
  'Månesigd',
  'Tordenvær',
  'Sanddyner',
])
const heights = { Baby: 3.03347468376, Young: 4.249136925, Adult: 5.6806640625 }
const ease = (a, b, x) => {
  const k = Math.max(0, Math.min(1, (x - a) / (b - a)))
  return k * k * (3 - 2 * k)
}
const fract = (v) => v - Math.floor(v)
let shared = null,
  users = 0
function scalesMap() {
  if (shared) return shared
  const n = 128,
    raw = new Uint8Array(n * n * 4)
  // One wrapped relief tile. Its lip, bevel and shadow share mip levels.
  const form = (u, v) => {
    let tone = 0,
      h = 0
    for (let i = 0; i < 2; i++) {
      const x = fract(u + 0.5 * i) - 0.5
      const y = (fract(v + 0.5 * i + 0.5) - 0.5) * 2
      const d = y + 0.41 - 1.53 * x * x - 0.135 * Math.abs(x)
      const gate = 1 - ease(0.426, 0.513, Math.abs(x))
      const rim = Math.exp(-((d - 0.103) ** 2) * 105) * gate
      const shadow = Math.exp(-d * d * 158) * gate
      const dome = Math.exp(-((d - 0.27) ** 2) * 12) * (1 - 3.9 * x * x)
      h += rim * 0.28 + dome * 0.32 - shadow * 0.35
      tone += 0.187 * rim + 0.069 * dome - 0.46 * shadow
    }
    return [tone, h]
  }
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const at = 4 * (j * n + i),
        [a, b] = form((i + 0.5) / n, (j + 0.5) / n)
      raw[at] = Math.max(0, Math.min(255, Math.round(128 + 255 * a)))
      raw[at + 1] = Math.round(105 + 220 * b)
      raw[at + 2] = 128
      raw[at + 3] = 255
    }
  shared = new DataTexture(raw, n, n, RGBAFormat, UnsignedByteType)
  shared.name = 'Havbris shell relief'
  shared.wrapS = shared.wrapT = RepeatWrapping
  shared.minFilter = LinearMipmapLinearFilter
  shared.magFilter = LinearFilter
  shared.generateMipmaps = true
  shared.needsUpdate = true
  return shared
}
const props = `
varying vec4 hvRest;
uniform vec4 hvLook;
uniform vec4 nail;
uniform sampler2D hvTile;
float hvBand(float a,float b,float halfWidth,float feather){
 return 1.-smoothstep(halfWidth,halfWidth+feather,abs(a-b));
}
float hvSpot(vec2 v,vec2 r){
 return 1.-smoothstep(.84,1.03,length(v/r));
}
float hvStar(vec2 p,float size){
 vec2 t=sqrt(abs(p)/size);
 return 1.-smoothstep(1.04,1.22,t.x+t.y);
}
// Two nested rows of scales wrap across the breast. Coordinates live in
// unposed space. Reduce definition smoothly on deliberately long folds.
vec2 hvScales(vec3 p,float level,float front,float young){
 float z=abs(p.z);
 float side=smoothstep(.026,.16,z);
 float u=z*(1.-.33*side)+max(0.,front-p.x)*(.67+.29*side);
 float v=p.y+.27*z+.048*max(0.,.28-p.x);
 float f=level<.5?19.:level<1.5?23.:25.;
 vec2 q=vec2(u*f,v*f*.795);
 vec2 flank=vec2((p.x-.23*p.y)*f,(p.y+.12*z)*f*.795);
 float dorsal=(1.-smoothstep(.025,.105,z))*smoothstep(.095,.28,front-p.x);
 float tail=1.-smoothstep(-.145,.008,p.x);
 vec2 mapXY=vec2((z-.05*p.x)*f,(p.y-.37*p.x)*f*.8);
 vec2 shell=texture2D(hvTile,q).rg;
 vec2 rim=texture2D(hvTile,flank).rg;
 vec2 keel=texture2D(hvTile,mapXY).rg;
 shell=mix(shell,rim,smoothstep(.14,.25,z));
 shell=mix(shell,keel,max(dorsal,tail));
 float safety=1.-.65*young*hvBand(p.y,.536,.027,.076)*hvBand(p.x,.224,.061,.085);
 return (shell-vec2(.50196,.412))*safety;
}
`
const coatCode = `
 vec3 hvSource=diffuseColor.rgb;
 vec3 p=hvRest.xyz;
 float hvAge=hvLook.z,kind=hvLook.x;
 float z=abs(p.z);
 float young=1.-step(.5,abs(hvAge-1.));
 float baby=1.-step(.5,hvAge);
 float wing=smoothstep(.18,.88,hvRest.w);
 float face=smoothstep(hvLook.w-.043,hvLook.w+.014,p.y)*smoothstep(-.025,.128,p.x);
 float hvY=dot(hvSource,vec3(.2126,.7152,.0722));
 float blue=smoothstep(.007,.105,hvSource.b-hvSource.r)*smoothstep(.002,.039,hvSource.b+hvSource.g);
 float gold=smoothstep(.085,.34,hvSource.r-hvSource.b)*smoothstep(.11,.47,hvSource.r);
 float skin=clamp(blue+.78*smoothstep(.017,.145,hvSource.g-hvSource.r),0.,1.);
 // The painted membrane continues onto vertices weighted to the ribs. Its
 // saturation separates it from both the pale belly and the ivory claws.
 float panel=(1.-smoothstep(.097,.195,hvSource.b/max(hvSource.r,.013)))*
  smoothstep(.018,.112,hvSource.r)*smoothstep(.038,.089,z)*
  (1.-smoothstep(.178+.035*baby,.259+.035*baby,p.x));
 float skinWing=max(wing*gold,panel)*(1.-face)*smoothstep(.075,.13,p.y);
 float belly=smoothstep(.255,.63,hvSource.r)*smoothstep(.10,.32,hvSource.g)*(1.-skin)*(1.-wing)*(1.-face)*(1.-panel);
 float trunk=smoothstep(.095,.18,p.y)*(1.-face)*(1.-wing);
 float markMask=trunk*smoothstep(-.17,.074,p.x)*(1.-panel);
 float chestH=hvAge<.5?.293:hvAge<1.5?.423:.394;
 float front=hvAge<.5?.4:hvAge<1.5?.434:.477;
 float v=p.y-chestH;
 float flank=front-p.x;
 float arc=z+.76*max(0.,flank-.008);
 float span=z+.21*(.09-p.x);
 float hvEdge=0.;
 float hvQuiet=smoothstep(-.134,.078,p.x);
 float fineDetail=1.-smoothstep(.007,.018,fwidth(p.x)+fwidth(p.y));
 vec3 litAccent=vec3(0.);
 float aa=clamp(.53*fwidth(v+z*.42+p.x*.2),.0016,.011);
 if(kind>.5){
  vec3 body,membrane,pearl,accent,shadow;
  float onSkin=0.,onWing=0.,outline=0.,core=0.;
  if(kind<1.5){
   // Rolling tides, a double line of sea foam on each sail.
   body=mix(vec3(.012,.048,.215),vec3(.009,.35,.46),smoothstep(-.085,.14,v+.075*sin(18.*p.x)));
   pearl=vec3(.76,.955,.84);accent=vec3(.14,1.,.87);shadow=vec3(.008,.077,.19);
   membrane=mix(vec3(.015,.165,.35),vec3(.03,.69,.72),smoothstep(.02,.28,p.y+.08*p.x));
   float wave=v+.042*sin(19.*arc+.22)+.17*arc;
   float wake=p.y+.055*sin(p.x*15.+z*9.)-.31*span;
   float a=hvBand(wave,.042,.010,aa)+hvBand(wave,.013,.0035,aa);
   float b=hvBand(wake,.159,.017,aa)+hvBand(wake,.107,.005,aa);
   float dots=hvSpot(vec2(fract((p.x+.25*z)*13.)-.5,wake-.065),vec2(.116,.01));
   onWing=clamp(b+dots*hvQuiet*fineDetail,0.,1.);onSkin=0.;
   outline=0.;
   core=0.;
  }else if(kind<2.5){
   // Basalt and copper with angular chevrons and a gilded collar.
   body=mix(vec3(.08,.029,.061),vec3(.57,.071,.012),smoothstep(-.18,.09,v+.067*cos(p.x*16.)));
   pearl=vec3(1.,.683,.29);accent=vec3(1.,.66,.075);shadow=vec3(.085,.021,.031);
   membrane=mix(vec3(.23,.012,.015),vec3(1.,.28,.023),smoothstep(.05,.38,p.y+.18*p.x));
   float edge=abs(fract((p.x-z*.45)*6.)-.5);
   float angle=p.y-.66*span-edge*.13;
   float blaze=abs(v-.009)+.748*z;
   float plating=v+.64*arc-.055*abs(fract(arc*6.)-.5);
   onSkin=max(hvBand(plating,.124,.012,aa),hvBand(plating,.082,.004,aa));
   onWing=max(hvBand(angle,.004,.015,aa),hvBand(angle,-.046,.006,aa));
   float chevron=hvBand(plating,.087,.043,aa);
   outline=chevron*.83;
   core=hvBand(blaze,.046,.006,aa)*(1.-smoothstep(.063,.122,flank));
   onSkin*=smoothstep(.052,.104,arc);
   core+=hvBand(plating,.075,.006,aa)*.7*smoothstep(.072,.115,arc);
   membrane=mix(membrane,shadow,hvBand(angle,-.019,.023,aa));
  }else{
   // Indigo night, drifting lights and four-point stars.
   body=mix(vec3(.038,.018,.15),vec3(.315,.057,.50),smoothstep(-.034,.16,v+.058*cos(p.x*14.)));
   pearl=vec3(.80,.68,1.);accent=vec3(.42,1.,.92);shadow=vec3(.031,.012,.094);
   float aurora=p.y+.084*sin(13.*p.x+z*4.)-.53*span;
   membrane=mix(vec3(.105,.026,.28),vec3(.012,.59,.57),smoothstep(-.05,.125,aurora));
   vec2 cell=vec2((p.x-.34*span)*6.,(p.y+.25*span)*6.);
   vec2 dots=(fract(cell)-.5)/6.;
   float star=hvStar(dots,.029);
   float spark=hvSpot((fract(cell+.34)-.5)/6.,vec2(.006));
   onWing=max(star*mix(.54,1.,hvQuiet),spark*hvQuiet*fineDetail);
   float band=v+.094*cos(arc*11.)+.29*arc;
   onSkin=max(hvStar(vec2(arc-.135,v-.044),.036),hvSpot(vec2(fract(arc*12.)-.5,band-.06),vec2(.105,.009)));
   outline=.56*hvBand(band,.061,.026,aa);
   core=hvStar(vec2(z,v-.005),.049);
  }
  if(kind>3.5){
   // Three-dimensional, age-relative masks remain anchored across UV seams.
   float waveU=p.x*3.7+z*.64, waveV=p.y*3.9+.45*z;
   float bladeCos=.5+.5*cos(6.283185*(waveU+.32*waveV));
   float rings=length(vec2(1.4*(p.x-.036),p.y-.27))+.09*z;
   float tide=abs(fract((p.y-.23*z)*9.+.32*sin(19.*p.x)+.31)-.5);
   float flankMask=smoothstep(.03,.18,arc);
   if(kind<4.5){
    // Surface ice and long splinters.
    body=mix(vec3(.023,.109,.257),vec3(.29,.74,.79),smoothstep(-.16,.18,v));
    shadow=vec3(.008,.058,.18);accent=vec3(.81,1.,1.);pearl=vec3(.68,.94,1.);
    float ice=p.y+abs(fract(waveU*2.2)-.5)*.16-.21*z;
    membrane=mix(vec3(.024,.18,.46),vec3(.49,.94,.94),smoothstep(-.04,.29,ice));
    onWing=max(hvBand(ice,.188,.012,aa),hvBand(ice,.24,.004,aa));
    onSkin=flankMask*hvBand(v+.18*z-.084*bladeCos,.053,.012,aa);
    core=0.;outline=0.;
   }else if(kind<5.5){
    // Leaf veins.
    body=mix(vec3(.018,.074,.072),vec3(.19,.55,.24),smoothstep(-.18,.2,v));
    pearl=vec3(1.,.95,.57);accent=vec3(.88,1.,.31);shadow=vec3(.015,.074,.039);
    float veins=abs(fract(11.*p.x-2.*p.y+2.3*z)-.5);
    membrane=mix(vec3(.036,.28,.185),vec3(.38,.71,.066),bladeCos);
    onWing=(1.-smoothstep(.008,.069+aa,veins))*.87;
    onSkin=hvBand(v+.29*arc+.014*sin(31.*arc),.08,.008,aa)*flankMask;
    outline=0.;core=0.;
   }else if(kind<6.5){
    // Ink and bands of gold.
    body=mix(vec3(.021,.014,.042),vec3(.095,.049,.157),smoothstep(-.17,.22,v));
    accent=vec3(1.,.68,.18);pearl=vec3(1.,.82,.6);shadow=vec3(.012,.008,.024);
    membrane=mix(shadow,vec3(.28,.12,.27),smoothstep(.02,.31,p.y));
    onWing=hvBand(rings,.3,.021,aa)+hvBand(rings,.36,.004,aa);
    onSkin=max(hvBand(v+.21*z,.096,.011,aa),hvBand(v+.21*z,.13,.005,aa));
    core=hvBand(abs(v-.05)+z,.05,.008,aa);outline=0.;
   }else if(kind<7.5){
    // Spotted reef.
    body=mix(vec3(.187,.018,.037),vec3(.88,.164,.104),smoothstep(-.11,.17,v));
    pearl=vec3(1.,.869,.77);accent=vec3(1.,.89,.51);shadow=vec3(.18,.024,.043);
    membrane=mix(vec3(.68,.076,.094),vec3(1.,.35,.168),smoothstep(.06,.38,p.y));
    vec2 cell=fract(vec2((p.x-z*.48)*8.,(p.y+z*.13)*8.)+.04)-.5;
    onWing=hvSpot(cell,vec2(.26,.16));
    onSkin=flankMask*hvSpot(fract(vec2(arc*9.,v*8.))-.5,vec2(.25,.18));
    core=0.;outline=0.;
   }else if(kind<8.5){
    // Wing crescents.
    body=mix(vec3(.112,.035,.106),vec3(.413,.189,.42),smoothstep(-.14,.18,v));
    accent=vec3(.99,.91,.8);pearl=vec3(.95,.89,.95);shadow=vec3(.047,.022,.106);
    membrane=mix(vec3(.065,.04,.2),vec3(.7,.29,.47),tide);
    onWing=hvBand(rings,.192,.022,aa)*smoothstep(.07,.3,p.y);
    onSkin=hvBand(arc+.13*v,.18,.006,aa);outline=.22*flankMask;core=0.;
   }else if(kind<9.5){
    // Storm front.
    body=mix(vec3(.024,.026,.116),vec3(.074,.116,.314),smoothstep(-.17,.13,v));
    accent=vec3(.61,.91,1.);shadow=vec3(.013,.019,.055);pearl=vec3(.68,.81,.94);
    float fork=abs(fract(7.*p.x+z*3.7)-.5)*.161+abs(fract(p.x*17.-.14)-.5)*.039;
    membrane=mix(vec3(.039,.071,.245),vec3(.13,.37,.65),smoothstep(0.,.3,p.y));
    onWing=hvBand(p.y-.16*z+fork,.237,.009,aa);
    onSkin=flankMask*hvBand(v+.25*arc+.056*abs(fract(arc*14.)-.5),.064,.009,aa);
    outline=0.;core=0.;
   }else{
    // Copper-edged dunes.
    body=mix(vec3(.13,.055,.02),vec3(.58,.244,.08),smoothstep(-.19,.18,v));
    accent=vec3(1.,.73,.32);pearl=vec3(1.,.91,.7);shadow=vec3(.098,.039,.024);
    membrane=mix(vec3(.475,.104,.027),vec3(.94,.5,.098),smoothstep(.04,.32,p.y));
    onWing=hvBand(tide,.2,.065,.045);onSkin=flankMask*hvBand(tide,.285,.065,.06);
    outline=0.;core=0.;
   }
  }
  float wingMark=onWing*skinWing;
  vec3 pigment=body*(.25+2.14*sqrt(hvY));
  // Keep the eyes, teeth, pale jaw and crest shading of the approved texture.
  float originalEye=face*hvBand(p.y,hvLook.w+(baby>.5?.18:.146),.059,.035)
     *hvBand(p.x,baby>.5?.306:.405,.08,.046)*(1.-smoothstep(.009,.055,hvSource.b-hvSource.r));
  skin*=1.-originalEye;
  pigment=mix(pigment,shadow,outline*(1.-face));
  vec3 sail=membrane*(.57+.62*hvY);
  sail=mix(sail,mix(vec3(1.),accent,.43),onWing);
  vec3 painted=mix(hvSource,pigment,skin*.94);
  painted=mix(painted,sail,skinWing);
  painted=mix(painted,hvSource*pearl,belly*.85);
  float stripe=markMask*onSkin*clamp(skin+belly*.5,0.,1.);
  painted=mix(painted,accent,stripe);
  painted=mix(painted,shadow,core*belly*markMask*smoothstep(.085,.21,p.x)*.77);
  diffuseColor.rgb=painted;
  litAccent=accent*(wingMark+stripe)*.115;
 }
 if(nail.a>.5 && p.y<.18){
  float keratin=smoothstep(.08,.36,hvSource.r)*smoothstep(.004,.11,hvSource.r-hvSource.b);
  float toe=(1.-smoothstep(.081,.16,p.y))*(1.-smoothstep(.228,.29,p.x))*smoothstep(.02,.088,z);
  diffuseColor.rgb=mix(diffuseColor.rgb,nail.rgb*(.27+1.04*hvY),toe*keratin);
 }
 float hvBump=0.;
 if(hvLook.y>.5){
   float hvMask=(1.-face)*smoothstep(.068,.149,p.y)*clamp(skin*(1.-.92*wing)+belly*.81,0.,1.);
   hvMask*=1.-.73*young*hvBand(p.x,.19,.035,.077)*hvBand(z,.15,.031,.05)*hvBand(p.y,.546,.034,.05);
   vec2 relief=hvScales(p,hvAge,front,young);
   hvBump=relief.y*hvMask;
   diffuseColor.rgb*=clamp(1.+1.22*relief.x*hvMask,.38,1.44);
   hvEdge=max(0.,relief.x)*hvMask;
 }
`
const normalCode = `
 if(hvLook.y>.5){
  vec3 dpv=dFdx(-vViewPosition),dpu=dFdy(-vViewPosition);
  vec3 t=cross(dpu,normal),s=cross(normal,dpv);
  float area=dot(dpv,t);
  float amplitude=.0025*length(vec3(dFdx(vViewPosition.x),dFdy(vViewPosition.y),0.))/max(.00001,length(fwidth(hvRest.xyz)));
  vec3 slope=sign(area)*(dFdx(hvBump)*t+dFdy(hvBump)*s);
  normal=normalize(max(abs(area),1.e-10)*normal-amplitude*slope);
 }
`
const busy = new WeakSet()
export function attachFinish(scene, age) {
  const h = heights[age],
    root = scene.getObjectByName('Wyvern'),
    index = Object.keys(heights).indexOf(age)
  if (
    index < 0 ||
    !root?.isSkinnedMesh ||
    root.geometry.attributes.position.count !== [15794, 16158, 11475][index] ||
    !scene.getObjectByName('WyvernBite') ||
    busy.has(root)
  )
    throw Error('Unknown or attached body')
  const meshes = [root, ...(index === 2 ? [scene.getObjectByName('Fitted')] : [])]
  if (
    (index === 2 && meshes[1]?.geometry?.attributes.position.count !== 3690) ||
    meshes.some(
      (m) =>
        !m?.isSkinnedMesh || !m.material.isMeshStandardMaterial || m.geometry.hasAttribute('havbrisRest'),
    )
  )
    throw Error('Incompatible surface')
  const nail = { value: new Vector4(1, 1, 1, 0) }
  const settings = { value: new Vector4(0, 0, index, [0.498, 0.649, 0.631][index]) }
  const relief = { value: scalesMap() }

  const restore = meshes.map((mesh) => {
    const geo = mesh.geometry,
      base = mesh.material,
      mat = base.clone()
    const { position: p, skinIndex: si, skinWeight: sw } = geo.attributes
    const arm = mesh.skeleton.bones.map((b) => (/^(wing|leading|web|wrist)/.test(b.name) ? 1 : 0))
    const attr = new Float32BufferAttribute(new Float32Array(4 * p.count), 4)
    for (let i = 0; i < p.count; i++) {
      let a = 0
      for (let k = 0; k < 4; k++) a += arm[si.getComponent(i, k)] * sw.getComponent(i, k)
      // Close the underarm gap between Baby's load-bearing arm and its web.
      const xx = p.getX(i) / h,
        yy = p.getY(i) / h,
        zz = Math.abs(p.getZ(i) / h)
      if (age === 'Baby')
        a = Math.max(a, ease(0.168, 0.222, zz) * ease(0.226, 0.11, xx) * ease(0.404, 0.3, yy))
      attr.setXYZW(i, p.getX(i) / h, p.getY(i) / h, p.getZ(i) / h, a)
    }

    geo.setAttribute('havbrisRest', attr)
    mat.customProgramCacheKey = () => 'havbris-coat-v1'
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.nail = nail
      shader.uniforms.hvLook = settings
      shader.uniforms.hvTile = relief
      shader.vertexShader =
        'attribute vec4 havbrisRest; varying vec4 hvRest;\n' +
        shader.vertexShader.replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\n hvRest=havbrisRest;',
        )
      shader.fragmentShader =
        props +
        shader.fragmentShader
          .replace('#include <color_fragment>', '#include <color_fragment>\n' + coatCode)
          .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + normalCode)
          .replace(
            '#include <opaque_fragment>',
            'outgoingLight+=litAccent+vec3(.58,.7,.86)*hvEdge*.16;\n#include <opaque_fragment>',
          )
    }
    mesh.material = mat
    return () => {
      mesh.material = base
      geo.deleteAttribute('havbrisRest')
      mat.dispose()
    }
  })
  users++
  busy.add(root)
  let disposed = false
  return {
    set(pattern = 0, scales = false, claws = 0) {
      const c = new Color(claws ? palette[claws - 1].colors[2] : '#ffffff')
      nail.value.set(c.r, c.g, c.b, claws ? 1 : 0)
      if (
        disposed ||
        !Number.isInteger(pattern) ||
        pattern < 0 ||
        pattern >= finishes.length ||
        typeof scales !== 'boolean'
      )
        throw Error('Invalid skin selection')

      settings.value.x = pattern
      settings.value.y = Number(scales)
    },
    dispose() {
      if (!disposed) {
        disposed = true
        for (const reset of restore) reset()
        busy.delete(root)
        if (--users === 0) {
          shared.dispose()
          shared = null
        }
      }
    },
  }
}
