import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {verdict,journey,contentHash,canonical} from '../docs/development-center/approval.mjs'
import {summary,fromGitHub,fromWorkspace} from '../docs/development-center/log.mjs'
import {openWorkspace,memoryDriver} from '../docs/development-center/workspace.mjs'
const v={id:'combat-b',lab:'combat',letter:'B',name:'B',note:'x',scope:'both',mechanic:{a:1},design:{b:2},stage:'prototype'}
const now=await contentHash(v),yes=(to,id,more={})=>({type:'approval',id,lab:'combat',version:v.id,to,verdict:to,content:now,clears:[],...more}),stop=(id,verdict='withdrawn',more={})=>({type:'approval',id,lab:'combat',version:v.id,to:verdict==='rejected'?'rejected':'iteration',verdict,...more})
const status=async(...r)=>(await verdict(v,r)).status

test('One tap approves exactly the version the owner saw',async()=>{
  const a=yes('approved','approval-1'),r=yes('ready','approval-2'),z=yes('integrated','approval-3')
  assert.equal(await status(),'none');assert.equal(await status(a),'approved');assert.equal(await status(r,a),'ready');assert.equal(await status(z,a,r),'integrated')
  assert.equal(await status(r),'none','a step was jumped');assert.equal(await status(a,z),'approved')
  const changed=await verdict({...v,mechanic:{a:2}},[a,r]);assert.deepEqual([changed.status,changed.problem],['none','changed'])
  assert.equal((await verdict({...v,files:[{hash:'f'.repeat(64),ext:'glb'}]},[a])).status,'none')
  assert.equal(await status({...a,lab:'ui'}),'none');assert.equal(await status({...a,content:undefined}),'none','a claim about nothing in particular counted')
  const e={...v,engine:'old'},ea={...a,content:await contentHash(e)};assert.equal((await verdict(e,[ea],'new')).problem,'engine');assert.equal((await verdict(e,[ea],'old')).problem,null)
  assert.equal(canonical({b:1,a:{d:1,c:undefined}}),canonical({a:{d:1},b:1}))
})
test('A no stands until a later yes names it, whatever the clocks say',async()=>{
  const a=yes('approved','approval-1'),s=stop('approval-2');assert.equal(await status(a,s),'none');assert.deepEqual((await verdict(v,[a,s])).stops,['approval-2'])
  const again=yes('approved','approval-3',{clears:['approval-2']});assert.equal(await status(a,s,again),'approved');assert.equal(await status(a,s,again,stop('approval-4')),'none')
  const no=stop('approval-5','rejected'),open=stop('approval-6','reopened',{clears:['approval-5']});assert.equal(await status(no),'rejected');assert.equal(await status(no,open),'none');assert.equal(await status(a,no,open),'none','reopening revived an old approval')
})
test('Decisions signed before the change still count',async()=>{
  const old={type:'approval',id:'approval-1',lab:'combat',version:v.id,to:'approved',verdict:'signed',statement:{action:'approve',content:now,clears:['approval-0']},proof:{}}
  assert.equal(await status(stop('approval-0'),old),'approved')
})
test('Tests and reviews never decide for the owner',async()=>{
  const e=(kind,more={})=>({version:v.id,kind,by:'Claude',at:'2026-12-25',result:'pass',content:now,...more})
  const j=await journey({...v,stage:'integrated'},{evidence:[e('auto'),e('technical'),e('approved')]}),done=j.steps.filter(s=>s.state==='done').map(s=>s.id)
  assert.deepEqual(done,['idea','prototype','auto','technical','manual']);assert.equal(j.steps[2].who,'Claude')
  const old=await journey(v,{evidence:[e('auto',{content:'0'.repeat(64)}),e('technical',{result:'fail'})]});assert.deepEqual(old.steps.slice(2,4).map(s=>s.state),['todo','fail'])
  for(const x of JSON.parse(readFileSync(new URL('../studio/development-center/evidence.json',import.meta.url),'utf8')).evidence)assert.ok(['auto','technical'].includes(x.kind)&&x.by&&!/eier/i.test(x.by))
})
test('The log reads what GitHub remembers, and leaves out what was dropped',()=>{
  const p=(number,more)=>({number,title:'T'+number,body:'# Tittel\n\nKort **om** [dette](http://x).\n\n- a',state:'closed',created_at:'2026-12-25T08:00:00Z',merged_at:null,head:{ref:'claude/x'},...more})
  const l=fromGitHub([p(1,{merged_at:'2026-12-25T09:00:00Z'}),p(2),p(3,{state:'open',head:{ref:'x'},body:null})]);assert.deepEqual(l.map(x=>[x.title,x.open,x.by]),[['T1',false,'Claude'],['T3',true,'']]);assert.equal(l[0].text,'Kort om dette.');assert.equal(l[0].at,'2026-12-25T09:00:00Z')
  assert.equal(summary(null),'');assert.equal(summary('<!-- a -->\n\n| a |'),'')
})
test('The log tells what happened to a model',async()=>{
  const ws=await openWorkspace(memoryDriver());await ws.save('asset',{id:'asset-one',title:'Titan',category:'architecture'});await ws.save('version',{id:'version-one',lab:'assets',asset:'asset-one',letter:'A',name:'Titan',by:'Eieren',files:[]})
  await ws.save('approval',{lab:'assets',version:'version-one',versionName:'A · Titan',to:'rejected',verdict:'rejected',comment:'Tynnere bein'});await ws.save('approval',{lab:'game',version:'pr-7',versionName:'Endring 7',to:'release',verdict:'signed'});await ws.save('version',{id:'combat-b',lab:'combat',stage:'testing'})
  const l=fromWorkspace(ws),t=l.map(x=>x.title);assert.ok(t.includes('Titan · Versjon A lagt til'));assert.ok(t.includes('Titan · Versjon A: Endringer ønsket'));assert.ok(t.includes('Endring 7 signert'));assert.equal(l.length,3);assert.equal(l.find(x=>x.text==='Tynnere bein').link,'#modell/asset-one?v=version-one')
})
