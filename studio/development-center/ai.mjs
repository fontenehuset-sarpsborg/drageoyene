// The short way in for Claude and ChatGPT: docs/development-center/ai/. Small
// JSON files made from the project's own sources. Everything here is public, so
// nothing from the owner's private workspace may enter.
import {createHash} from 'node:crypto'
import {labs} from '../../docs/development-center/labs/registry.mjs'
import {builtIn} from '../../docs/development-center/labs/versions.mjs'
import {contract,forbidden,statuses,versionData,evidenceData} from '../../docs/development-center/brief.mjs'
import {journey,contentHash} from '../../docs/development-center/approval.mjs'

export function decisions(text){
  const months=['januar','februar','mars','april','mai','juni','juli','august','september','oktober','november','desember'],count={}
  return [...text.matchAll(/^## (\d+)\. (\S+) (\d{4}) · (.+)$/gm)].map(([,d,m,y,title])=>{const day=y+String(months.indexOf(m)+1).padStart(2,'0')+d.padStart(2,'0');count[day]=(count[day]||0)+1;return {id:'D-'+day+'-'+count[day],title}})
}
export async function aiFiles(data,read){
  const sha=p=>createHash('sha256').update(read(p)).digest('hex').slice(0,12),out={},plain=s=>String(s).replace(/\[([^\]]+)\]\([^)]+\)/g,'$1').replace(/\*\*|`/g,'')
  const deliver={as:'A new version beside the old ones, in its own branch and pull request',report:['reference ids used','tests actually run','what was not tested'],rebuild:'npm run devcenter',check:'npm run devcenter:check',ifNoShell:'Write in the pull request that the rebuild remains. Claude runs it.'}
  const owner=JSON.parse(read('docs/development-center/owner-keys.json')),all=decisions(read('DECISIONS.md'))
  for(const lab of labs){
    const versions=builtIn(lab),facts=[]
    for(const v of versions)facts.push({...versionData(v,versions[0],lab,await journey(v,{records:[],evidence:data.versionEvidence,owner})),content:await contentHash(v)})
    const sources=[...new Set([...Object.values(lab.code||{}).flat(),...lab.sources])]
    out[lab.id+'.json']={contract,kind:'dragon-isles-lab',lab:lab.id,name:lab.name,playable:!!lab.module,today:lab.today,...(lab.questions?{questions:lab.questions}:{}),
      versions:facts,evidence:data.versionEvidence.filter(e=>versions.some(v=>v.id===e.version)).map(evidenceData),
      issues:data.issues.filter(i=>lab.issues?.includes(i.id)).map(i=>({id:i.id,name:i.name,risk:plain(i.risk)})),
      code:lab.code||{},gameSources:lab.sources,...(lab.addVersion?{addVersion:lab.addVersion}:{}),style:lab.style||['design/ART-DIRECTION.md#shared-design-system'],
      private:{repo:data.references.repo,read:'labs/'+lab.id+'.json',holds:'references, comments, feedback, decisions, versions made in the portal',ifNoAccess:'Work from the brief the owner pasted, and ask for the pictures.'},
      forbidden,deliver,sources:Object.fromEntries(sources.filter(p=>/\.\w+$/.test(p)).map(p=>[p,sha(p)]))}
  }
  out['index.json']={contract,kind:'dragon-isles-studio',about:'Start here. Then open one lab file. Sources win over this file if their hash differs.',language:{owner:'Norwegian',game:'English'},
    status:{now:data.milestones.find(m=>m.no==='0')?.goal,next:plain(data.next),gameFrozen:true},
    labs:labs.map(l=>({id:l.id,name:l.name,playable:!!l.module,read:'docs/development-center/ai/'+l.id+'.json'})),
    assignments:[...data.agents.map(a=>({who:a.name,what:a.assignment,status:a.label,branch:a.branch,handoff:a.handoff})),...data.tasks.filter(t=>t.status!=='actual').map(t=>({who:t.owner,what:t.title,status:t.label}))],
    issues:data.issues.map(i=>({id:i.id,name:i.name})),
    tests:{latest:data.agents.flatMap(a=>a.tests.map(t=>({by:a.name,text:t}))),game:data.tests.map(t=>({area:t.area,read:'PROJECT-STATUS.md'}))},
    decisions:all,read:{rules:'AGENTS.md',style:'design/ART-DIRECTION.md#shared-design-system',tokens:'studio/development-center/tokens.json',approvals:'design/APPROVALS.md',labs:'design/FUNCTIONS-LAB.md',decisions:'DECISIONS.md',issues:'KNOWN-ISSUES.md'},
    statuses,forbidden,deliver,private:{repo:data.references.repo,read:'INDEX.json'},
    sources:Object.fromEntries(['PROJECT-STATUS.md','ROADMAP.md','DECISIONS.md','KNOWN-ISSUES.md','studio/development-center/records.json'].map(p=>[p,sha(p)]))}
  return Object.fromEntries(Object.entries(out).map(([k,v])=>[k,JSON.stringify(v,null,1)+'\n']))
}
