import test from 'node:test'
import assert from 'node:assert/strict'
import {date,timestamp,kinds} from '../docs/development-center/ui.mjs'
import {productionOf} from '../docs/development-center/approval.mjs'
import {production,statusKind,statusName,reviewLabels,referenceStatuses,modelCategory,referenceName} from '../docs/development-center/status.mjs'
import {categories as models} from '../docs/development-center/pipeline/categories.mjs'
import {categories as references} from '../docs/development-center/brief.mjs'

test('owner action and AI checks have distinct badges, while stored status values stay stable',()=>{
  assert.deepEqual(reviewLabels.pending,['review','AI-kontroll'])
  assert.deepEqual(reviewLabels.ownerwait,['ownerwait','Venter på deg'])
  assert.notEqual(kinds[reviewLabels.pending[0]],kinds[reviewLabels.ownerwait[0]])
  assert.deepEqual(production.filter(([id])=>statusKind(id)==='ownerwait').map(([id])=>id),['awaiting-review'])
  for(const [id] of production)assert.ok(kinds[statusKind(id)])
  assert.equal(statusName(productionOf({status:'approved'})),'Godkjent av deg')
  assert.equal(statusName(productionOf({status:'approved',moved:true})),'Klar for visuell vurdering')
  assert.equal(statusName('technically-validated'),'Teknisk kontroll bestått')
  assert.equal(statusKind('unknown'),'unverified')
  assert.deepEqual(referenceStatuses.map(([key])=>key),['New','Reviewed','Used','Archived'])
})

test('library labels are Norwegian without renaming categories in saved briefs',()=>{
  for(const row of models)assert.notEqual(modelCategory(row),row.name)
  for(const [key] of references)assert.notEqual(referenceName(key),key)
  assert.equal(modelCategory(models.find(c=>c.name==='Dragon Species')),'Drageart')
  assert.equal(referenceName('Visual Design'),'Visuell stil')
  assert.equal(referenceName('Custom category'),'Custom category')
})

test('all user-facing dates use a full Norwegian date even when adding a time',()=>{
  assert.equal(date('2026-12-30'),'30. desember 2026')
  assert.equal(timestamp(new Date(2026,11,30,13,7)),date('2026-12-30')+' kl. 13:07')
  assert.equal(date('not a date'),'')
  assert.equal(timestamp(null),'')
})
