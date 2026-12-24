// Turn the game's own combat resolver into a factory with adjustable numbers.
// The sources in docs/lab/arena stay untouched: each seam below replaces one
// exact expression while bundling. If the game changes a seam, the build stops
// here instead of quietly testing different rules.
const fs=require('node:fs'),path=require('node:path')
const {build}=require('esbuild')
const seams={
  'rules.mjs':[
    ['export const criticalMultiplier=1.25','export const criticalMultiplier=LAB.rules.critical'],
    ["value*=beat.combo==='Steam Burst'?1.5:1.2","value*=beat.combo==='Steam Burst'?LAB.rules.steam:LAB.rules.mark"],
    ['value*=1.4\n','value*=LAB.rules.shatter\n'],
    ['if(impaired)value*=.5','if(impaired)value*=LAB.rules.haze'],
    ['const MAX_TURNS=30','const MAX_TURNS=LAB.rules.maxTurns'],
    ["(move==='attack'?1:move==='mark'?2:-action.cost)","(move==='attack'?LAB.rules.strikeFocus:move==='mark'?LAB.rules.markFocus:-action.cost)"],
    ['attack,focus:1,mark:null','attack,focus:LAB.rules.startFocus,mark:null'],
    ['function unit(id){\n const {hp,attack}=profile(id)','function unit(id,side,slot){\n const {hp,attack}=LAB.stats(profile(id),side,slot)'],
    ['return {teams:[team.map(unit),foes.map(unit)],arena,','return LAB.opening({teams:[team.map((id,i)=>unit(id,0,i)),foes.map((id,i)=>unit(id,1,i))],arena:LAB.pattern,'],
    ['turn:0,winner:null}\n}','turn:0,winner:null})\n}'],
    [' return [id,Object.freeze({hp,attack,moves:Object.freeze(unitMoves)})]',' return [id,Object.freeze(LAB.species(id,{hp,attack,moves:unitMoves}))]'],
    ['export function intent(s){\n','export function intent(s){\n const own=LAB.think(s,{cast,allowed})\n if(own!==undefined)return own\n']
  ],
  'matchups.mjs':[['export const strong=1.45, resisted=.76','export const strong=LAB.rules.strong, resisted=LAB.rules.resisted']]
}
async function engine(root){
  const arena=path.join(root,'docs/lab/arena'),seen=new Set()
  const out=await build({absWorkingDir:root,bundle:true,write:false,minify:true,format:'iife',globalName:'E',target:'es2020',
    stdin:{resolveDir:arena,contents:"export * from './rules.mjs'\nexport * from './matchups.mjs'\nexport * from './aim.mjs'\nexport * from './honors.mjs'\nexport {signatures} from './signatures.mjs'\nexport {book,ids as library} from '../bloodline/book.mjs'"},
    plugins:[{name:'lab-seams',setup(b){
      b.onLoad({filter:/docs[\\/]lab[\\/]arena[\\/](rules|matchups)\.mjs$/},a=>{
        const name=path.basename(a.path);let code=fs.readFileSync(a.path,'utf8');seen.add(name)
        for(const [from,to] of seams[name]){
          if(code.split(from).length!==2)throw Error('Combat seam moved in '+name+': '+from)
          code=code.replace(from,()=>to)
        }
        return {contents:code,loader:'js'}
      })
      b.onResolve({filter:/bloodline\/book\.mjs$/},a=>a.pluginData==='real'?undefined:{path:'book',namespace:'lab'})
      b.onLoad({filter:/.*/,namespace:'lab'},()=>({resolveDir:arena,contents:"import * as real from 'real-book'\nexport const ids=real.ids\nexport const book=LAB.book(real.book)"}))
      b.onResolve({filter:/^real-book$/},()=>({path:path.join(root,'docs/lab/bloodline/book.mjs')}))
    }}]})
  if(seen.size!==2)throw Error('Combat sources were not found')
  return '// Built by studio/development-center/combat-engine.cjs from docs/lab/arena.\nexport function createRules(LAB){\n'+out.outputFiles[0].text+'return E\n}\n'
}
// The fight screen itself: the arena app, with its rules, storage, clock and
// camera handed over to src/devcenter/combat. The page is the arena's own HTML.
const appSeams=[
  ['lastRival=stormOpener()?1:0','lastRival=stormOpener()?1:Math.max(0,battle.teams[1].findIndex(u=>u.hp))'],
  ["pick={actor:0,target:lastRival,move:'attack'}","pick={actor:Math.max(0,battle.teams[0].findIndex(u=>u.hp)),target:lastRival,move:'attack'}"],
  ["if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})",''],
  ["named(0,reply.target)+' <b>−'+counter+","named(reply.targetSide,reply.target)+' <b>'+(reply.targetSide?effect(reply).name||'Support':'−'+counter)+"],
  ["'Next hit +40%'","LAB_SAY('Next hit +40%')"],
  ["+' mark · +2 focus'","+' mark · +'+LAB_GAINS[1]+' focus'"],
  ["a.cost||('+'+(i+1))","a.cost||LAB_FREE(i)"],
  ["kit.hp+' HP · '+kit.attack+' ATK'","(u?.max??kit.hp)+' HP · '+(u?.attack??kit.attack)+' ATK'"],
  ["'2 turns to recharge'","kit.moves[m].cooldown+' turns to recharge'"],
  ["It costs one focus and rests for two turns, including","It costs focus and needs rest, including"],
  ["Mark a rival to gain 2 focus.","Mark a rival to gain '+LAB_GAINS[1]+' focus."],
  ["pairs get 20% more","pairs get '+LAB_MARK+' more"],
  ["Marks still add 20% damage","Marks still add '+LAB_MARK+' damage"],
  ['area.tall&&!s&&!j?area.belt[2].y+area.size/2+18:area.top+15','area.tall&&!s&&!j?area.clear??area.belt[2].y+area.size/2+18:area.top+15']
]
// Files both fights may share as they are. None of them holds rules.
const shared=['arena/layout.mjs','arena/icons.mjs','arena/poses.mjs','bloodline/nest.mjs','bloodline/book.mjs'].map(f=>'docs/lab/'+f)
async function fight(root){
  const own=path.join(root,'src/devcenter/combat'),swap={rules:'lab',matchups:'lab',aim:'lab',honors:'lab',book:'book',layout:'layout',motion:'motion',feel:'feel',podium:'podium'}
  let patched=false;const swapped=new Set()
  const out=await build({absWorkingDir:root,entryPoints:['src/lab/arena/app.ts'],bundle:true,write:false,metafile:true,minify:true,format:'esm',target:'es2020',legalComments:'none',
    external:['*/build/rules.mjs'],define:{localStorage:'labStorage'},inject:[path.join(own,'storage.ts')],
    plugins:[{name:'lab-fight',setup(b){
      b.onResolve({filter:/.*/},a=>{
        if(!/src[\\/]lab[\\/]arena[\\/]/.test(a.importer))return
        const name=path.basename(a.path).replace(/\.mjs$/,'')
        // docs/lab/motion.mjs holds clip lengths; only the arena's camera is ours.
        if(name==='motion'&&a.path!=='./motion')return
        if(!Object.hasOwn(swap,name))return
        swapped.add(name);return {path:path.join(own,swap[name]+'.ts')}
      })
      b.onResolve({filter:/build\/rules\.mjs$/},()=>({path:'../build/rules.mjs',external:true}))
      b.onLoad({filter:/src[\\/]lab[\\/]arena[\\/]app\.ts$/},a=>{
        let code=fs.readFileSync(a.path,'utf8')
        for(const [from,to] of appSeams){if(code.split(from).length!==2)throw Error('Arena seam moved: '+from);code=code.replace(from,()=>to)}
        if((code.match(/25%/g)||[]).length!==4)throw Error('Arena critical labels changed')
        code="import {crit as LAB_CRIT,say as LAB_SAY,gains as LAB_GAINS,free as LAB_FREE,markShare as LAB_MARK} from '../../devcenter/combat/lab'\n"+code.replace(/25%/g,"'+LAB_CRIT+'%")
        patched=true
        return {contents:code,loader:'ts'}
      })
    }}]})
  if(!patched)throw Error('Arena app was not found')
  for(const name of Object.keys(swap))if(!swapped.has(name))throw Error('Arena no longer imports '+name)
  // A rules file under a new name would slip past the swaps.
  for(const f of Object.keys(out.metafile.inputs))if(/^docs\/lab\/(arena|bloodline)\//.test(f)&&!shared.includes(f))throw Error('Arena imports an unknown game file: '+f)
  let html=fs.readFileSync(path.join(root,'docs/lab/arena/index.html'),'utf8')
  for(const [from,to] of [
    ['<meta charset="utf-8">','<meta charset="utf-8">\n <meta name="robots" content="noindex">\n <base href="../../lab/arena/">'],
    ['<title>Combat Lab 7.0 · Dragon Isles</title>','<title>Combat Lab · Development Center</title>'],
    ['<link rel="stylesheet" href="arena.css">','<link rel="stylesheet" href="arena.css">\n <link rel="stylesheet" href="../../development-center/combat/skins.css">'],
    ['<script type="module" src="arena.mjs"></script>','<script type="module" src="../../development-center/combat/fight.mjs"></script>']
  ]){if(html.split(from).length!==2)throw Error('Arena page changed: '+from);html=html.replace(from,()=>to)}
  return {code:'// Built by studio/development-center/combat-engine.cjs from src/lab/arena.\n'+out.outputFiles[0].text,html}
}
module.exports={engine,fight}
