import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import data from './data.json'
import { build, forAge } from './horn.js'

const $ = (id) => document.getElementById(id)
const SLIDERS = [['length', 'Lengde', 0.3, 3.2, 0.01], ['radius', 'Tykkelse', 0.07, 0.34, 0.005], ['taper', 'Avsmalning', 0.5, 2.6, 0.05], ['tip', 'Rund spiss', 0.03, 0.5, 0.01], ['bend', 'Krumning', -60, 230, 1], ['hook', 'Tuppen opp eller ned', -120, 120, 1], ['splay', 'Ut til siden', -40, 90, 1], ['turns', 'Spiral, omganger', 0, 2.6, 0.02], ['pitch', 'Spiralens stigning', 8, 80, 1], ['twist', 'Vridning', -2, 2, 0.05], ['aspect', 'Flat eller rund', 0.35, 1.5, 0.01], ['ridges', 'Riller, antall', 0, 18, 1], ['ridge', 'Riller, dybde', 0, 0.3, 0.01], ['step', 'Myke riller til segmenter', 0, 1, 0.05]]
const RINGS = [['at', 'Plassering', 0.05, 0.88, 0.01], ['width', 'Bredde', 0.1, 0.9, 0.01], ['height', 'Tykkelse', 0.04, 0.35, 0.01]]
const COATS = { ivory: 'Elfenben', sand: 'Sand', night: 'Mørke', storm: 'Lyn', grove: 'Natur', tide: 'Vann', frost: 'Is', iron: 'Metall', ember: 'Ild' }
const AGE = { baby: 'Baby', young: 'Ungdrage', adult: 'Voksen' }
let state, age = 'adult', plain = false

const renderer = new T.WebGLRenderer({ canvas: $('view'), antialias: true })
const scene = new T.Scene(), camera = new T.PerspectiveCamera(28, 1, 0.1, 60), controls = new OrbitControls(camera, $('view'))
scene.background = new T.Color('#a9d3f2')
camera.position.set(3.6, 1.7, 6.4); controls.target.set(-0.15, 0.45, 0); controls.enablePan = false; controls.minDistance = 3; controls.maxDistance = 14
scene.add(new T.HemisphereLight('#eaf6ff', '#8b7f78', 1.7))
const key = new T.DirectionalLight('#fff0da', 2.6); key.position.set(2, 5, 5); scene.add(key)
const rim = new T.DirectionalLight('#ffd9b0', 1.6); rim.position.set(-4, 2, -4); scene.add(rim)

const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer
const head = new T.Group(); scene.add(head)
const headLooks = data.head.map((h) => {
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(new Float32Array(new Int16Array(bytes(h.v))).map((x) => x / 16000), 3)); g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(h.f)), 1)); g.computeVertexNormals()
  const m = new T.MeshStandardMaterial({ color: h.color, roughness: 0.75 }); head.add(new T.Mesh(g, m)); return m
})
const looks = {}, loader = new T.TextureLoader()
for (const [k, src] of Object.entries(data.coats)) { const map = loader.load(src, draw); map.colorSpace = T.SRGBColorSpace; map.wrapS = T.RepeatWrapping; map.flipY = false; map.anisotropy = 4; looks[k] = new T.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.6 }) }
const clay = new T.MeshStandardMaterial({ color: '#c9c4bb', roughness: 0.8 }), black = new T.MeshBasicMaterial({ color: '#101018' })

const socket = data.socket, up = new T.Vector3(...socket.out).normalize(), x = new T.Vector3(1, 0, 0).addScaledVector(up, -up.x).normalize()
const right = new T.Group(), left = new T.Group(), both = new T.Group(); both.add(right, left); scene.add(both); left.scale.z = -1
const seat = new T.Matrix4().makeBasis(x, up, new T.Vector3().crossVectors(x, up)).setPosition(...socket.position)

function rebuild() {
  const t0 = performance.now(), made = build(forAge(state, age), 'game'), ms = performance.now() - t0
  for (const m of right.children) m.geometry.dispose()
  right.clear(); left.clear()
  for (const p of made.parts) {
    const g = new T.BufferGeometry(), flat = (a) => new Float32Array(a.flat())
    g.setAttribute('position', new T.BufferAttribute(flat(p.v), 3)); g.setAttribute('normal', new T.BufferAttribute(flat(p.n), 3)); g.setAttribute('uv', new T.BufferAttribute(flat(p.uv), 2))
    g.setAttribute('color', new T.BufferAttribute(flat(p.shade.map((s) => [s, s, s])), 3)); g.setIndex(p.f.flat()); g.applyMatrix4(seat)
    for (const side of [right, left]) side.add(new T.Mesh(g, plain ? clay : looks[p.coat]))
  }
  $('fact').textContent = `${made.triangles * 2} trekanter for begge hornene, laget på ${ms < 1 ? 'under 1' : Math.round(ms)} ms.${made.fold > 1 ? ' Hornet er for tykt for denne krumningen og går gjennom seg selv.' : ''}`
  $('fact').classList.toggle('warn', made.fold > 1)
  draw()
}

// The outline at phone size, drawn with the same scene in black.
const small = new T.OrthographicCamera(-2.3, 2.3, 2.3, -2.3, 0.1, 40), target = new T.WebGLRenderTarget(65, 65), px = new Uint8Array(65 * 65 * 4)
small.position.set(4, 0.6, 9); small.lookAt(-0.3, 0.45, 0)
let waiting = 0
function draw() { waiting ||= requestAnimationFrame(() => { waiting = 0; paint() }) }
function paint() {
  const w = $('view').clientWidth, h = $('view').clientHeight
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); camera.aspect = w / h
  camera.fov = w < h ? 34 : 28; camera.updateProjectionMatrix()
  const sky = scene.background; scene.background = new T.Color('#ffffff'); scene.overrideMaterial = black
  renderer.setRenderTarget(target); renderer.render(scene, small); renderer.readRenderTargetPixels(target, 0, 0, 65, 65, px); renderer.setRenderTarget(null)
  scene.background = sky; scene.overrideMaterial = null
  const c = $('tiny').getContext('2d'), img = c.createImageData(65, 65)
  for (let y = 0; y < 65; y++) for (let i = 0; i < 260; i++) img.data[y * 260 + i] = i % 4 === 3 ? 255 : px[(64 - y) * 260 + i] > 128 ? 255 : 16
  c.putImageData(img, 0, 0)
  renderer.render(scene, camera)
}
controls.update(); controls.addEventListener('change', draw); new ResizeObserver(draw).observe($('view'))

function slider(box, [k, name, lo, hi, step], get, set) {
  const row = document.createElement('label'), out = document.createElement('output'), input = Object.assign(document.createElement('input'), { type: 'range', min: lo, max: hi, step, value: get(k) ?? lo })
  const show = () => { out.textContent = Number(input.value).toLocaleString('nb', { maximumFractionDigits: 2 }) }
  row.append(Object.assign(document.createElement('span'), { textContent: name }), out, input); show()
  input.oninput = () => { set(k, Number(input.value)); show(); rebuild() }
  box.append(row)
}
function chips(box, items, now, pick) {
  box.replaceChildren(...Object.entries(items).map(([k, name]) => { const b = Object.assign(document.createElement('button'), { type: 'button', textContent: name }); b.setAttribute('aria-pressed', k === now()); b.onclick = () => { pick(k); for (const o of box.children) o.setAttribute('aria-pressed', o === b) }; return b }))
}
function choose(id) {
  state = structuredClone(data.recipes.find((r) => r.id === id))
  state = { taper: 1, tip: 0.1, bend: 0, hook: 0, splay: 0, turns: 0, pitch: 30, twist: 0, aspect: 1, ridges: 0, ridge: 0.1, step: 0, rings: [], ...state }
  $('about').textContent = state.about
  $('sliders').replaceChildren(); for (const s of SLIDERS) slider($('sliders'), s, (k) => state[k], (k, v) => { state[k] = v })
  $('ring').checked = false; rings(); chips($('coats'), COATS, () => state.coat, (k) => { state.coat = k; rebuild() }); rebuild()
}
function rings() {
  $('rings').replaceChildren(); state.rings = $('ring').checked ? [{ at: 0.3, width: 0.34, height: 0.14, round: 0.5, coat: 'brass' }] : []
  if (state.rings.length) for (const s of RINGS) slider($('rings'), s, (k) => state.rings[0][k], (k, v) => { state.rings[0][k] = v })
}
$('ring').onchange = () => { rings(); rebuild() }
$('plain').onchange = () => { plain = $('plain').checked; headLooks.forEach((m, i) => m.color.set(plain && !i ? '#a39f98' : data.head[i].color)); rebuild() }
$('reset').onclick = () => choose(state.id)
chips($('horns'), Object.fromEntries(data.recipes.map((r) => [r.id, r.name])), () => data.recipes[0].id, choose)
chips($('ages'), AGE, () => age, (k) => { age = k; rebuild() })
choose(data.recipes[0].id)
window.lab = { choose, paint, get state() { return state } }
