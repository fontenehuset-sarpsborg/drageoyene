// A private three-age sheet can be reviewed without presenting it as a 3D
// model or as four different camera views. A comment is never an approval.
import {validHash,validId} from '../workspace.mjs'
import {canonical,content,verdict} from '../approval.mjs'
import {families} from './milestones.mjs'
import {ids} from '../production/element-balance.mjs'

export const sheetKind='concept-sheet'
export function versionForSheet(r){
  const f=r?.file
  if(r?.type!=='config'||r.kind!=='studio-concept-v1'||r.deleted||!validId(r.id)||!validId('version-'+r.id)||
    r.age!=='all'||!families.some(p=>p.id===r.arch&&p.stages.length===3)||!['base',...ids].includes(r.model)||
    r.target!=='plan-'+r.arch+'-'+r.model+'-all'||!r.title?.trim?.()||!r.name?.trim?.()||typeof r.text!=='string'||
    !Number.isFinite(Date.parse(r.updated))||!validHash(f?.hash)||f.ext!=='png'||typeof f.name!=='string'||
    !Number.isSafeInteger(f.bytes)||f.bytes<1||f.bytes>10*1024*1024)return
  return {type:'version',id:'version-'+r.id,lab:'assets',kind:sheetKind,stage:'testing',letter:'',by:'Codex',
    name:r.name+' · '+r.title,note:r.text,proposal:r.id,proposalUpdated:r.updated,arch:r.arch,model:r.model,
    ages:['baby','young','adult'],purpose:'four-views-only',files:[{role:'concept',name:f.name,hash:f.hash,bytes:f.bytes,ext:f.ext}]}
}
export function matchSheet(ws,r){
  const expected=versionForSheet(r)
  if(!expected||r.sheetVersion!==expected.id)return
  const version=ws.get(expected.id)
  if(!version||version.type!=='version'||version.deleted||version.builtIn||canonical(content(version))!==canonical(content(expected)))return
  const live=ws.get(r.id)
  if(live?.sheetVersion!==expected.id||canonical(versionForSheet(live))!==canonical(expected))return
  return version
}
export async function sheetDecision(ws,r){
  const v=matchSheet(ws,r)
  if(!v)return
  const read=()=>ws.all('approval',a=>a.lab==='assets'&&a.version===v.id)
  const records=read(),before=canonical(records)
  const decision=await verdict(v,records)
  // The content check is asynchronous. A withdrawal can arrive in that gap.
  // A changed snapshot must never grant permission, even for the same PNG.
  if(!matchSheet(ws,r)||before!==canonical(read()))return
  return decision
}
