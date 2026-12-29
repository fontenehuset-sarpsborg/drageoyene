// Sprite Adult B only. Local frame from the bind pose, so morphs and skinning
// carry the eyelids with the cheek. No extra geometry or render passes.
export const SPRITE_EYE_HASH = '4105b67fab28602aaedcd183a4fb3168b8b45bf7a2a2d5dca68b3d0155176f5c'
const header = 'varying vec4 vFlitEye;\n'
const vertex = `
  vec3 fle = vec3(position.x - 2.49, position.y - 3.86, abs(position.z) - .33);
  vFlitEye = vec4(-.615661*fle.x+.788011*fle.z, fle.y,
                    .788011*fle.x+.615661*fle.z, sign(position.z));
`
const lib = `
  uniform float flitClose;
  uniform vec2 flitLook;
`
const map = `
#ifdef USE_MAP
  vec2 fuv = vMapUv;
  vec2 fpt = vFlitEye.xy;
  float fk = clamp((fpt.x+.0125)/.2625,-1.,1.);
  float ftop = .20638+fk*(.05192+fk*(-.15116+fk*(-.00145+fk*(.00527+.09116*fk))));
  float fbot = -.09517+fk*(.11090+fk*(.04868+fk*(-.00667+fk*(.06321+.03005*fk))));
  float fwide = vFlitEye.w > 0. ? .258 : .291;
  fbot -= .019*smoothstep(.04,.17,fpt.x);
  float distF = max(max(fpt.y-ftop,fbot-fpt.y),max(fpt.x-.259,-fpt.x-fwide));
  float gateF = smoothstep(-.065,-.019,vFlitEye.z)*(1.-smoothstep(.124,.182,vFlitEye.z));
  float maskF = (1.-smoothstep(.006,.039,distF))*gateF;
  // Separate UV charts on the two sides. Only the iris moves.
  float irisF = (1.-smoothstep(.118,.167,length((fpt-vec2(-.079,.024))*vec2(.98,1.08))))
    *smoothstep(.025,.073,-distF)*gateF;
  vec2 rayF = vec2(vFlitEye.w*flitLook.x,flitLook.y)*irisF;
  fuv -= vFlitEye.w>0. ? mat2(.078,-.034,.023,.092)*rayF : mat2(-.095,.023,.026,.083)*rayF;
  #define vMapUv fuv
  #include <map_fragment>
  #undef vMapUv
  if(maskF>0. && flitClose>0.) {
    float meetF = -.031 + fk*(.101 + fk*(.068 + .014*fk));
    float upperF = mix(ftop-.033,meetF,flitClose);
    float lowerF = mix(fbot+.008,meetF,flitClose);
    float lidF = max(smoothstep(-.006,.006,fpt.y-upperF), smoothstep(-.005,.006,lowerF-fpt.y));
    lidF = mix(lidF,1.,smoothstep(.95,1.,flitClose));
    float lightF = clamp((fpt.y-meetF)/max(.06,ftop-meetF),0.,1.);
    vec3 roseF = mix(vec3(.86,.071,.213),vec3(.52,.018,.115),lightF*lightF);
    roseF = mix(vec3(.98,.36,.37),roseF,smoothstep(-.073,.026,fpt.y-meetF));
    float lashF = (1.-smoothstep(.007,.018,abs(fpt.y-upperF)))*
                  (1.-smoothstep(.75,.985,abs(fk)));
    vec3 toneF=mix(diffuseColor.rgb,roseF,lidF);
    toneF=mix(toneF,vec3(.05,.003,.012),lashF);
    diffuseColor.rgb=mix(diffuseColor.rgb,toneF,maskF*smoothstep(0.,.14,flitClose));
  }
#endif
`
const bound=x=>Math.max(0,Math.min(1,x))
const ease=x=>{const a=bound(x); return a*a*(3-2*a)}
const cues = {
  idle:[1.78,.35,1.56,.85,.15], walk:[null,.22,.72,.2,.06],
  bite:[.595,.04,.56,0,-.47], startle:[.038,.13,.55,-.72,.7],
  takeoff:[.108,.08,.88,0,.9], hover:[null,.14,1.08,-.56,-.36],
  landing:[.79,.04,.84,0,-.75], tail:[.86,.16,.92,.74,.1],
  flight:[null,.1,.87,.15,.36], glide:[.88,.22,.84,-.32,.13],
}
export function spriteGaze(name,t) {
  if (!Object.hasOwn(cues,name) || !Number.isFinite(t)) return [0,0,0]
  const [blink,a,b,x,y]=cues[name]
  const f=ease((t-a)/.105)*ease((b-t)/.136)
  return [x*f,y*f,blink===null?0:ease((t-blink)/.078)*ease((blink+.26-t)/.137)]
}
const active=new WeakMap()
export function spriteEyes(T, mesh, hash) {
  const m=mesh?.material??mesh
  if(hash!==SPRITE_EYE_HASH || !m?.isMaterial || !m.map) return null
  if(active.has(m))return active.get(m)
  const before=m.onBeforeCompile,key=m.customProgramCacheKey
  const cache=key.call(m)+':sprite-4105b67f-1'
  const u={flitClose:{value:0},flitLook:{value:new T.Vector2()}}
  m.onBeforeCompile=function(s,r) {
    before.call(this,s,r)
    Object.assign(s.uniforms,u)
    s.vertexShader=header+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n'+vertex)
    s.fragmentShader=header+lib+s.fragmentShader.replace('#include <map_fragment>',map)
  }
  m.customProgramCacheKey=()=>cache
  m.needsUpdate=true
  const result={
    seek(name,t,manual,pose) {
      const [x,y,b]=pose??spriteGaze(name,t)
      u.flitLook.value.set(.024*x,.013*y)
      return u.flitClose.value=Number.isFinite(manual)?bound(manual):b
    },
    dispose() {
      if(active.get(m)!==result)return
      active.delete(m)
      m.onBeforeCompile=before
      m.customProgramCacheKey=key
      m.needsUpdate=true
    }
  }
  active.set(m,result)
  return result
}
