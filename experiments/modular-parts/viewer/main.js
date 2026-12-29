import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import data from './data.json'

const $ = (id) => document.getElementById(id)
const NAMES = { fire: 'Ild', water: 'Vann', nature: 'Natur', electric: 'Lyn', smoke: 'Røyk', dark: 'Mørke', earth: 'Jord', light: 'Lys', ice: 'Is', wind: 'Vind', steam: 'Damp', rock: 'Stein', metal: 'Metall', sand: 'Sand', lava: 'Lava', poison: 'Gift', psychic: 'Psyke', chaos: 'Kaos' }
const ZONES = { tail: 'Hale', wing: 'Vinge', ridge: 'Nakke og rygg', horn: 'Horn', leg: 'Bein og klør', fold: 'Vingefolding' }
const LEGS = { classic: 'Classic', titan: 'Titan', strider: 'Strider' }
const TEXT = { tail: 'tail', wing: 'wing', ridge: 'back', horn: 'head' }
const SURFACE = { matte: ['Matt', { roughness: 0.75 }], gloss: ['Blank', { roughness: 0.18, clearcoat: 0.8 }], metal: ['Metall', { roughness: 0.28, metalness: 1 }], crystal: ['Krystall', { roughness: 0.08, opacity: 0.78, transparent: true, clearcoat: 1 }], glow: ['Glød', { roughness: 0.6 }] }
const PATTERN = { none: 'Ingen', bands: 'Striper', spots: 'Flekker', veins: 'Årer' }
const MOVE = { still: 'I ro', sway: 'Svaier', flutter: 'Blafrer', pulse: 'Puster', twitch: 'Rykker' }
const DUST = { none: 'Ingen', rise: 'Glør', bubble: 'Bobler', fall: 'Drys', orbit: 'Kretser', spark: 'Gnister' }
const EASE = { fire: ['matte', 'none', 'flutter', 'rise'], water: ['gloss', 'bands', 'sway', 'bubble'], nature: ['matte', 'veins', 'sway', 'fall'], electric: ['glow', 'none', 'twitch', 'spark'], smoke: ['matte', 'none', 'sway', 'bubble'], dark: ['matte', 'spots', 'sway', 'none'], earth: ['matte', 'bands', 'still', 'fall'], light: ['glow', 'none', 'pulse', 'orbit'], ice: ['crystal', 'none', 'still', 'fall'], wind: ['matte', 'bands', 'flutter', 'none'], steam: ['gloss', 'none', 'pulse', 'bubble'], rock: ['matte', 'veins', 'still', 'fall'], metal: ['metal', 'none', 'still', 'spark'], sand: ['matte', 'bands', 'sway', 'fall'], lava: ['glow', 'veins', 'pulse', 'rise'], poison: ['gloss', 'spots', 'sway', 'bubble'], psychic: ['gloss', 'none', 'pulse', 'orbit'], chaos: ['matte', 'veins', 'twitch', 'spark'] }
const now = { zone: 'tail', form: 'water', leg: 'classic', color: 'water', surface: 'gloss', pattern: 'bands', move: 'sway', dust: 'bubble', fold: 0, plain: false }

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer
const place = (s) => Float32Array.from(new Int16Array(bytes(s)), (x) => x / data.scale)
function shape(p) {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(place(p.v), 3))
  g.setAttribute('normal', new T.BufferAttribute(Float32Array.from(new Int8Array(bytes(p.n)), (x) => x / 120), 3))
  g.setAttribute('along', new T.BufferAttribute(Float32Array.from(new Uint8Array(bytes(p.t)), (x) => x / 250), 1)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(p.f)), 1)); return g
}
const renderer = new T.WebGLRenderer({ canvas: $('view'), antialias: true }), scene = new T.Scene(), camera = new T.PerspectiveCamera(30, 1, 0.1, 80), controls = new OrbitControls(camera, $('view'))
renderer.toneMapping = T.NeutralToneMapping; scene.background = new T.Color('#dfeaf3'); controls.enablePan = false; controls.enableDamping = true
scene.environment = new T.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.45
const key = new T.DirectionalLight('#fff0da', 2.4); key.position.set(-2, 5, 5); scene.add(key); const rim = new T.DirectionalLight('#ffd9b0', 1.4); rim.position.set(4, 2, -4); scene.add(rim)

// Colour, pattern, glow and movement all live in one small addition to the standard material.
const U = { uTime: { value: 0 }, uMove: { value: 0 }, uPattern: { value: 0 }, uGlow: { value: 0 }, uA: { value: new T.Color() }, uB: { value: new T.Color() }, uC: { value: new T.Color() }, uSize: { value: 1 } }
function dress(m) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float along;uniform float uTime,uSize;uniform int uMove;varying float vT;varying vec3 vP;')
      .replace('#include <begin_vertex>', `vec3 transformed=position;vT=along;vP=position;float k=along*along*uSize;
        if(uMove==1){transformed.z+=k*.16*sin(uTime*1.7+position.y*1.4);transformed.x+=k*.08*sin(uTime*1.1+1.);}
        if(uMove==2){transformed.z+=k*.10*sin(uTime*7.-position.y*4.);transformed.x+=k*.10*sin(uTime*5.3-position.y*3.);transformed.y+=k*.06*sin(uTime*9.);}
        if(uMove==3){transformed*=1.+.045*sin(uTime*2.2)*along;}
        if(uMove==4){float j=step(.82,fract(uTime*.7))*sin(uTime*60.);transformed.x+=k*.06*j;}`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      uniform vec3 uA,uB,uC;uniform int uPattern;uniform float uGlow,uTime;varying float vT;varying vec3 vP;
      vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
      vec2 cell(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z);float d=length(g+h3(i+g)*.8-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(a,b);}`)
      .replace('#include <color_fragment>', `vec3 col=mix(mix(uA,uB,smoothstep(.1,.7,vT)),uC,smoothstep(.72,.98,vT));float mark=0.;
        if(uPattern==1)mark=smoothstep(.35,.5,abs(fract(vT*6.)-.5)*2.-.25);
        if(uPattern==2)mark=1.-smoothstep(.24,.30,cell(vP*4.).x);
        if(uPattern==3){vec2 c=cell(vP*3.2);mark=1.-smoothstep(.03,.09,c.y-c.x);}
        col=mix(col,uC,mark*.8);diffuseColor.rgb=col;`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=col*uGlow*(.35+.65*max(vT,mark))*(.85+.15*sin(uTime*3.));')
  }
  m.customProgramCacheKey = () => 'part'; return m
}
const clay = new T.MeshStandardMaterial({ color: '#9aa6b8', roughness: 0.85 }), bone = new T.MeshStandardMaterial({ color: '#f6ead2', roughness: 0.6 }), grey = new T.MeshStandardMaterial({ color: '#b9b5ad', roughness: 0.8 })
const root = new T.Group(); scene.add(root); let skin, foldMeshes = []

// Particles: one draw call. Every type is only a different path for the same points.
const N = 70, seed = Float32Array.from({ length: N * 4 }, (_, i) => (Math.sin(i * 91.7) * 43758.5) % 1).map(Math.abs), pts = new T.BufferGeometry(); pts.setAttribute('position', new T.BufferAttribute(new Float32Array(N * 3), 3))
const spot = document.createElement('canvas'); spot.width = spot.height = 32; { const c = spot.getContext('2d'), r = c.createRadialGradient(16, 16, 2, 16, 16, 15); r.addColorStop(0, '#fff'); r.addColorStop(0.6, '#fffc'); r.addColorStop(1, '#fff0'); c.fillStyle = r; c.fillRect(0, 0, 32, 32) }
const dustLook = new T.PointsMaterial({ size: 0.09, map: new T.CanvasTexture(spot), transparent: true, depthWrite: false }), dust = new T.Points(pts, dustLook); dust.frustumCulled = false; scene.add(dust)
let box = new T.Box3(), mid = new T.Vector3(), size = new T.Vector3()
function drift(t) {
  const p = pts.attributes.position, kind = now.dust; dust.visible = kind !== 'none' && now.zone !== 'fold' && now.zone !== 'leg'; if (!dust.visible) return
  for (let i = 0; i < N; i++) {
    const [a, b, c, d] = seed.subarray(i * 4, i * 4 + 4), u = (t * (0.18 + d * 0.2) + a) % 1, w = b * 6.283
    let x = (b - 0.5) * size.x * 0.8, y = 0, z = (c - 0.5) * Math.max(size.z, 0.3)
    if (kind === 'rise') { x = x * (1 - u * 0.5) + Math.sin(t * 3 + w) * 0.05; y = size.y * (-0.1 + u * 1.0) }
    if (kind === 'bubble') { x += Math.sin(t * 1.4 + w) * 0.12; y = size.y * (-0.3 + u * 1.1) }
    if (kind === 'fall') { x += u * 0.15; y = size.y * (0.3 - u * 1.0) }
    if (kind === 'orbit') { const r = Math.max(size.x, 0.8) * (0.5 + c * 0.12); x = Math.cos(w + t) * r; z = Math.sin(w + t) * r; y = (a - 0.5) * size.y * 0.5 + Math.sin(t + w) * 0.06 }
    if (kind === 'spark') { const e = (t * 1.7 + a * 7) % 1, r = e * 0.7; if ((i + Math.floor(t * 1.7 + a * 7)) % 4) { p.setXYZ(i, 0, -99, 0); continue } x = x * 0.5 + Math.cos(w) * r; y = size.y * 0.2 + Math.sin(w) * r - e * e * 0.4; z = (c - 0.5) * r }
    p.setXYZ(i, mid.x + x, mid.y + y, mid.z + z)
  }
  p.needsUpdate = true
}

function look() {
  const p = data.types[now.color].palette; U.uA.value.set(p[0]); U.uB.value.set(p[1]); U.uC.value.set(p[2]); dustLook.color.set(p[2])
  U.uPattern.value = Object.keys(PATTERN).indexOf(now.pattern); U.uMove.value = Object.keys(MOVE).indexOf(now.move); U.uGlow.value = now.surface === 'glow' ? 1.1 : 0; U.uSize.value = now.zone === 'ridge' ? 0.5 : now.zone === 'leg' || now.zone === 'fold' ? 0 : 1
}
function rebuild(aim) {
  root.traverse((o) => o.geometry?.dispose()); root.clear(); foldMeshes = []
  skin = now.plain ? grey : dress(new T.MeshPhysicalMaterial({ ...SURFACE[now.surface][1] })); let tri = 0
  if (now.zone === 'leg') { const [a, b] = data.legs[now.leg]; root.add(new T.Mesh(shape(a), skin), new T.Mesh(shape(b), bone)); tri = a.tri + b.tri }
  else if (now.zone === 'fold') data.fold.forEach((f, i) => {
    const g = new T.BufferGeometry(), poses = f.v.map(place); g.setAttribute('position', new T.BufferAttribute(poses[0].slice(), 3)); g.setAttribute('along', new T.BufferAttribute(Float32Array.from(new Uint8Array(bytes(f.t)), (x) => i ? 0 : x / 250), 1)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(f.f)), 1)); g.computeVertexNormals()
    root.add(new T.Mesh(g, skin)); foldMeshes.push([g, poses]); tri += g.index.count / 3 })
  else { const p = data.parts[now.zone][now.form]; root.add(new T.Mesh(shape(p), skin)); tri = p.tri; if (now.zone === 'ridge') root.add(new T.Mesh(shape(data.torso), now.plain ? grey : clay)) }
  bend(); look(); box.setFromObject(root); if (now.zone === 'fold') box.set(new T.Vector3(-2.9, -1.2, -0.6), new T.Vector3(0.3, 2.4, 0.6)); box.getCenter(mid); box.getSize(size)
  if (aim) { const r = Math.max(size.y, size.x, 1) * 2.25 / Math.min(1, $('view').clientWidth / $('view').clientHeight * 1.05); controls.target.copy(mid); camera.position.copy(mid).add(new T.Vector3(0.42, 0.2, 0.9).normalize().multiplyScalar(r)); controls.minDistance = r * 0.4; controls.maxDistance = r * 2 }
  $('fact').textContent = `${Math.round(tri).toLocaleString('nb')} trekanter. Farge, overflate, bevegelse og partikler endrer ikke modellen.`
  const isForm = now.zone in TEXT; $('about').textContent = isForm ? data.types[now.form][TEXT[now.zone]] : now.zone === 'leg' ? 'Kode kan lage bein som virker, men de mangler muskler, hælputer og varme linjer.' : 'Duken legger seg i bretter når fingrene lukkes.'
  $('forms').parentElement.hidden = now.zone === 'fold'; $('foldbox').hidden = now.zone !== 'fold'; $('live').hidden = !isForm
}
function bend() {
  for (const [g, poses] of foldMeshes) { const q = now.fold * 10, i = Math.min(9, Math.floor(q)), k = q - i, a = g.attributes.position.array; for (let j = 0; j < a.length; j++) a[j] = poses[i][j] * (1 - k) + poses[i + 1][j] * k; g.attributes.position.needsUpdate = true; g.computeVertexNormals() }
}
function chips(id, items, name, set) {
  $(id).replaceChildren(...Object.entries(items).map(([k, n]) => { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: Array.isArray(n) ? n[0] : n }); b.setAttribute('aria-pressed', k === now[name]); b.onclick = () => { now[name] = k; (set ?? (() => rebuild()))(); all() }; return b }))
}
function all() {
  chips('zones', ZONES, 'zone', () => rebuild(true)); if (now.zone === 'leg') chips('forms', LEGS, 'leg', () => rebuild(true)); else chips('forms', NAMES, 'form', () => { now.color = now.form; [now.surface, now.pattern, now.move, now.dust] = EASE[now.form]; rebuild(true) })
  chips('colors', NAMES, 'color', look); chips('surfaces', SURFACE, 'surface'); chips('patterns', PATTERN, 'pattern', look); chips('moves', MOVE, 'move', look); chips('dusts', DUST, 'dust', look)
}
$('fold').oninput = () => { now.fold = Number($('fold').value); bend() }
$('plain').onchange = () => { now.plain = $('plain').checked; rebuild() }
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; if (calm) { now.move = 'still'; now.dust = 'none' }
let was = 0
function frame(ms) {
  requestAnimationFrame(frame); const w = $('view').clientWidth, h = $('view').clientHeight, r = Math.min(devicePixelRatio, 2)
  if (was !== w * 1e4 + h + r) { was = w * 1e4 + h + r; renderer.setPixelRatio(r); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix() }
  U.uTime.value = ms / 1000; drift(ms / 1000); controls.update(); renderer.render(scene, camera)
}
all(); rebuild(true); requestAnimationFrame(frame); window.lab = { now, rebuild, all, renderer }
