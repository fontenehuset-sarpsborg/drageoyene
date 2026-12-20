// Recompute the production snapshot from reachable adult pages and hatchlings.
// Never count an egg, a duplicate sibling or a render-only stage as a new form.
import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
import {book,ids} from '../docs/species.mjs'
import {newNest,guide,hatch} from '../docs/pairings.mjs'
import {growth} from '../docs/nursery.mjs'
import {trails} from '../docs/trails.mjs'
import {residents} from '../docs/starfall.mjs'
import assert from 'node:assert/strict'

const code=await build({entryPoints:['src/lab/bloodline/anatomy.ts'],platform:'node',bundle:true,write:false,format:'cjs'})
const mod={exports:{}}
new Function('module',code.outputFiles[0].text)(mod)
const {bodyPlanFor,bodyPlans}=mod.exports
let nest=newNest()
const offspring=ids.filter(id=>book[id].parents.length)
for(let i=0;i<offspring.length;i++){
  const step=guide(nest)
  assert.ok(step,'An entry is unreachable in the family guide')
  nest=hatch(nest,...step.parents)
  const child={...nest.roster.at(-1),born:0,lessons:0}
  const {duration}=growth(child,0)
  assert.ok(Number.isFinite(duration),child.species+' needs a growth schedule')
  assert.deepEqual([0,duration/2,duration].map(t=>growth(child,t).age),[0,1,2],child.species)
}
const species=new Set(nest.roster.map(d=>d.species))
assert.deepEqual(species,new Set(ids),'Missing species in the nursery')
const counts=new Map()
for(const id of ids){
  const name=bodyPlans[bodyPlanFor(id)].name
  counts.set(name,(counts.get(name)||0)+1)
}
const forms=species.size+2*offspring.length
const summary=[
  '| Former i Starfall Nursery | **'+forms+' av ca. 300** · '+Math.round(forms/3)+' % | '+offspring.length+' babyer, '+offspring.length+' ungdrager og '+species.size+' voksne. '+(ids.length-offspring.length)+' startarter begynner som voksne. |',
  '| Navngitte arter | '+species.size+' | [Drageboka](docs/species.mjs) har én side per art. De to Embertail-individene deler én side. |',
  '| 3D-kroppstyper | '+counts.size+' | '+[...counts].map(([name,n])=>name+' × '+n).join(' · ')+' |',
  '| Avl | '+offspring.length+' oppskrifter, '+Math.max(...nest.roster.map(d=>d.generation))+' generasjoner | [Foreldrepar](docs/pairings.mjs) og [vekst](docs/nursery.mjs). Fullført rede har '+nest.roster.length+' individer. |',
  '| Starfall Cay | '+residents.length+' beboere og '+Object.keys(trails).length+' gjester | '+residents.length+' minner og ['+Object.values(trails).flat().length+' spor](docs/trails.mjs). |'
].join('\n')
const file=new URL('../PROJECT-STATUS.md',import.meta.url)
const current=readFileSync(file,'utf8')
const rows=/^\| Former i Starfall Nursery [\s\S]*?\| Starfall Cay [^\n]*/m
assert.match(current,rows,'Project status table missing')
const updated=current.replace(rows,summary)
if(process.argv.includes('--write'))writeFileSync(file,updated)
else assert.ok(current===updated,'Stale PROJECT-STATUS.md. Run npm run foundation:status.')
console.log(summary)
