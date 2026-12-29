// Read-only snapshot for docs/development-center. Facts come from the game's
// own modules and project notes; opinions and assignments from records.json.
// node studio/development-center/build.mjs [--check]
import {createRequire} from 'node:module'
import {build} from 'esbuild'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {mkdirSync,readFileSync,readdirSync,statSync,unlinkSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {book,ids} from '../../docs/species.mjs'
import * as Arena from '../../docs/lab/arena/rules.mjs'

const root=new URL('../../',import.meta.url)
const read=path=>readFileSync(new URL(path,root),'utf8')
export const target='docs/development-center/data.json'
const sources=['PROJECT-STATUS.md','ROADMAP.md','KNOWN-ISSUES.md','DECISIONS.md','design/ART-DIRECTION.md','design/PRODUCTION-ARCHITECTURE-2.md','docs/species.mjs','src/lab/bloodline/anatomy.ts','package.json','.github/workflows/studio-qa.yml','studio/development-center/records.json','studio/development-center/tokens.json']

const months=['januar','februar','mars','april','mai','juni','juli','august','september','oktober','november','desember']
export function norwegianDate(text){
  const m=text.match(/(\d{1,2})\. ([a-z]+) (\d{4})/i)
  const month=m?months.indexOf(m[2].toLowerCase())+1:0
  assert.ok(month,'No date found in project notes')
  return [m[3],String(month).padStart(2,'0'),m[1].padStart(2,'0')].join('-')
}
export const section=(text,title)=>{
  const start=text.indexOf('## '+title)
  assert.ok(start>=0,'Missing section: '+title)
  const end=text.indexOf('\n## ',start+3)
  return text.slice(start,end<0?undefined:end)
}
export const rows=text=>text.split('\n').filter(l=>/^\| (?!---)/.test(l)).slice(1).map(l=>l.replace(/^\|\s*|\s*\|\s*$/g,'').split(/\s+\|\s+/))

async function load(entry){
  const out=await build({absWorkingDir:fileURLToPath(root),entryPoints:[entry],platform:'node',bundle:true,write:false,format:'cjs'})
  const mod={exports:{}}
  new Function('module',out.outputFiles[0].text)(mod)
  return mod.exports
}
function glbs(dir='docs'){
  return readdirSync(new URL(dir+'/',root),{withFileTypes:true}).flatMap(f=>{
    const path=dir+'/'+f.name
    return f.isDirectory()?glbs(path):f.name.endsWith('.glb')?[{path,bytes:statSync(new URL(path,root)).size}]:[]
  }).sort((a,b)=>a.path<b.path?-1:1)
}

// Project notes are read inside the portal, from the same commit as the data.
export const notes=['PROJECT-STATUS.md','ROADMAP.md','KNOWN-ISSUES.md','DECISIONS.md','GAME-DESIGN.md','AGENTS.md','CLAUDE.md','design/PROTOTYPE-WORK.md','design/ART-DIRECTION.md','design/PRODUCTION-ARCHITECTURE-2.md','design/DEVELOPMENT-CENTER.md','studio/README.md','design/FUNCTIONS-LAB.md']
export const documents=()=>Object.fromEntries(notes.map(path=>[path,read(path)]))

// Values an owner can compare with the game. Each token must still occur in the
// file it names, so the design system cannot drift away from Dragon Isles.
const tokens=()=>JSON.parse(read('studio/development-center/tokens.json'))
export function design(){
  const {groups}=tokens()
  const book=read('src/lab/bloodline/scene.ts')
  const lights=[['HemisphereLight','Himmel'],['key=new T.DirectionalLight','Sol'],['kick=new T.DirectionalLight','Kantlys']].map(([name,use])=>{
    const m=book.slice(book.indexOf(name)).match(/\('(#[0-9a-f]{6})'(?:,'#[0-9a-f]{6}')?,([\d.]+)\)/i)
    assert.ok(m,'Light moved: '+name)
    return {use,color:m[1],power:m[2]}
  })
  return {groups,lights}
}
export const tokenCSS=()=>'/* Built from studio/development-center/tokens.json. */\n:root{\n'+tokens().groups.flatMap(g=>g.tokens).map(t=>'  --ds-'+t.id+':'+t.value+';').join('\n')+'\n}\n'

// Which edition of the combat rules the lab plays: the built rules and the lab's
// engine around them. A version names it, so a later change cannot pass unseen.
// Comments and unrelated files do not change it.
export async function engineId(){
  const {engine}=createRequire(import.meta.url)('./combat-engine.cjs'),h=createHash('sha256').update(await engine(fileURLToPath(root).replace(/\/$/,''))).update(read('docs/development-center/combat/engine.mjs'))
  return "// Built by npm run devcenter from the combat rules the lab plays.\nexport const engineId='"+h.digest('hex').slice(0,16)+"'\n"
}
// The page asks for every module at once instead of finding them one by one.
export function preloads(html){
  const dir='docs/development-center/',seen=new Set(),visit=f=>{if(seen.has(f))return;seen.add(f);for(const m of read(f).matchAll(/^(?:import|export)[^;'"]*?from\s*'(\.[^']+)'/gm))visit(new URL(m[1],'http://x/'+f).pathname.slice(1))}
  visit(dir+'app.mjs')
  const near=f=>f.startsWith(dir)?f.slice(dir.length):'../'+f.slice(5)
  return html.replace(/<!-- modules -->[^]*?<!-- \/modules -->/,()=>'<!-- modules -->\n'+[...seen].slice(1).filter(f=>!f.endsWith('.json')).map(f=>'<link rel="modulepreload" href="'+near(f)+'">').join('\n')+'\n<!-- /modules -->')
}
// Names and rules of the architectures in the game come from the game itself.
export function architectures(families){
  const list=JSON.parse(read('studio/development-center/architectures.json')).list
  for(const f of families)assert.ok(list.some(a=>a.id===f.id&&a.status==='game'),'Architecture missing from architectures.json: '+f.id)
  return list.map(a=>{const f=families.find(x=>x.id===a.id);assert.equal(a.status==='game',!!f,'Architecture status: '+a.id);return {name:a.name??f?.name,...a,...(f?{name:f.name,rule:f.rule,reference:f.reference,species:f.species}:{})}})
}
const page='docs/development-center/index.html'
const engineFile='docs/development-center/combat/engine-id.mjs'
export async function snapshot(){
  const records=JSON.parse(read('studio/development-center/records.json'))
  const {bodyPlanFor,bodyPlans}=await load('src/lab/bloodline/anatomy.ts')
  const {models:rigs,parts,clips,buildings}=(await load('src/devcenter/catalogue.ts')).catalogue()
  const models=glbs()
  const species=ids.map((id,index)=>{
    const d=book[id]
    return {id,no:d.no,index,name:d.name,rarity:d.rarity,elements:[...d.elements],role:d.role,parents:[...d.parents],
      body:bodyPlanFor(id),model:rigs[id],skill:d.skill,trait:d.trait,passive:d.passive,effect:d.effect,hp:d.hp,attack:d.attack,
      ages:d.parents.length?['baby','young','adult']:['adult'],
      files:models.filter(m=>m.path.endsWith('/'+d.name+'.glb')).map(m=>m.path)}
  })
  const count=age=>species.filter(s=>s.ages.includes(age)).length
  const forms={baby:count('baby'),young:count('young'),adult:count('adult')}
  forms.total=forms.baby+forms.young+forms.adult

  const status=read('PROJECT-STATUS.md')
  const documented=Number(status.match(/^\| Former i Starfall Nursery \| \*\*(\d+)/m)?.[1])
  assert.equal(documented,forms.total,'PROJECT-STATUS.md disagrees with the species book')
  const evidence=norwegianDate(status)
  const verification=section(status,'Verifisering og neste mål')

  const milestones=rows(read('ROADMAP.md')).map(([title,goal])=>{
    const [,no,name]=title.match(/^\*\*(\d+)\. (.+)\*\*$/)||assert.fail('Unexpected milestone row: '+title)
    assert.ok(records.milestones[no],'Missing record for milestone '+no)
    return {no,name,goal,...records.milestones[no]}
  })
  const known=read('KNOWN-ISSUES.md')
  const issues=[
    ...rows(known).map(([title,risk,check])=>{const [id,name]=title.split(' · ');return {id,name,risk,check}}),
    ...[...known.matchAll(/^- \*\*(K\d+) · (.+?)\.\*\* (.+)$/gm)].map(([,id,name,risk])=>({id,name,risk,check:null}))
  ]
  assert.equal(issues.length,new Set(known.match(/\bK\d{2}\b/g)).size,'An issue could not be read')
  for(const m of milestones)for(const id of m.issues)assert.ok(issues.some(i=>i.id===id),'Unknown issue '+id)

  const art=section(read('design/ART-DIRECTION.md'),'Production Foundation')
  const rules=[...art.matchAll(/^- \*\*(.+?)\.\*\* (.+)$/gm)].map(([,name,text])=>({name,text}))
  const families=Object.entries(bodyPlans).map(([id,{name}])=>({id,name,species:species.filter(s=>s.body===id).length,rule:rules.find(r=>r.name.startsWith(name+' '))?.text??null,...(records.families[id]??assert.fail('Missing family record: '+id))}))

  const pkg=JSON.parse(read('package.json')),workflow=read('.github/workflows/studio-qa.yml')
  const dependencies=[
    ...Object.entries(pkg.dependencies).map(([name,version])=>({name,version,source:'package.json'})),
    ...Object.entries(pkg.devDependencies).map(([name,version])=>({name,version,source:'package.json'})),
    {name:'node',version:workflow.match(/node-version: (\S+)/)[1],source:'.github/workflows/studio-qa.yml'},
    {name:'playwright',version:workflow.match(/playwright@([\d.]+)/)[1],source:'.github/workflows/studio-qa.yml'}
  ]
  for(const p of parts){
    const key=[p.kind,p.ids[0],p.variant].filter(Boolean).join('/')
    p.name=records.partNames[key]??'Ny variant fra '+book[p.ids[0]].name
  }
  const effects=Arena.ids.map(id=>({id,moves:Arena.allMoves.map(move=>{const m=Arena.profile(id).moves[move];return {move,name:m.name,element:m.element,desc:m.desc,ally:!!m.ally,spread:!!(m.spread||m.splashHeal)}})}))
  return {
    schema:3,design:design(),notes,parts,clips,buildings,effects,references:records.references,evidence,recordsUpdated:records.updated,goal:300,forms,species,families,candidates:records.candidates,architectures:architectures(families),
    rules:rules.filter(r=>!families.some(f=>f.rule===r.text)),models,
    tests:rows(verification).map(([area,result])=>({area,result})),
    next:verification.match(/^Neste mål er (.+)$/m)?.[1]??null,
    milestones,tasks:records.tasks,issues,versionEvidence:JSON.parse(read('studio/development-center/evidence.json')).evidence,agents:records.agents,
    tools:{dependencies,...records.tools},ledgers:records.ledgers,
    sources:sources.map(path=>({path,sha256:createHash('sha256').update(read(path)).digest('hex').slice(0,12)}))
  }
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const edition=await engineId()
  if(process.argv.includes('--check'))assert.equal(read(engineFile),edition,'Stale rules edition. Run npm run devcenter.')
  else writeFileSync(new URL(engineFile,root),edition)
  const data=await snapshot(),folder='docs/development-center/ai/'
  // Loaded late: it reads the rules edition written above.
  const ai=await (await import('./ai.mjs')).aiFiles(JSON.parse(JSON.stringify(data)),read)
  if(process.argv.includes('--check')){
    const {generated,...current}=JSON.parse(read(target))
    assert.deepEqual(JSON.parse(read('docs/development-center/docs.json')),documents(),'Stale notes. Run npm run devcenter.')
    assert.equal(read(page),preloads(read(page)),'Stale module list. Run npm run devcenter.')
    assert.equal(read('docs/development-center/system/tokens.css'),tokenCSS(),'Stale tokens. Run npm run devcenter.')
    assert.deepEqual(readdirSync(new URL(folder,root)).sort(),Object.keys(ai).sort(),'Stale AI files. Run npm run devcenter.')
    for(const [f,text] of Object.entries(ai))assert.equal(read(folder+f),text,'Stale '+f+'. Run npm run devcenter.')
    assert.deepEqual(current,JSON.parse(JSON.stringify(data)),'Stale snapshot. Run npm run devcenter.')
  }else{
    let commit=null
    try{commit=execFileSync('git',['rev-parse','--short=7','HEAD'],{cwd:fileURLToPath(root),encoding:'utf8'}).trim()}catch{}
    writeFileSync(new URL(target,root),JSON.stringify({generated:{at:new Date().toISOString(),parentCommit:commit},...data},null,1)+'\n')
    writeFileSync(new URL(page,root),preloads(read(page)))
    writeFileSync(new URL('docs/development-center/system/tokens.css',root),tokenCSS())
    mkdirSync(new URL(folder,root),{recursive:true})
    for(const f of readdirSync(new URL(folder,root)))if(!(f in ai))unlinkSync(new URL(folder+f,root))
    for(const [f,text] of Object.entries(ai))writeFileSync(new URL(folder+f,root),text)
    writeFileSync(new URL('docs/development-center/docs.json',root),JSON.stringify(documents())+'\n')
  }
  console.log(data.species.length+' species, '+data.forms.total+' forms, '+data.milestones.length+' milestones, '+data.issues.length+' issues, evidence '+data.evidence)
}
