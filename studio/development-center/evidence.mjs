// Runs the automatic test on every built-in version and writes what happened.
// This is evidence, never an approval. Usage: npm run devcenter:evidence -- Claude
import {readFileSync,writeFileSync} from 'node:fs'
import {builtIn} from '../../docs/development-center/labs/versions.mjs'
import {labs} from '../../docs/development-center/labs/registry.mjs'
import {contentHash} from '../../docs/development-center/approval.mjs'
const who=process.argv[2]
if(!['Claude','ChatGPT','GitHub'].includes(who))throw Error('Say who ran it: Claude, ChatGPT or GitHub')
const file=new URL('evidence.json',import.meta.url),d=JSON.parse(readFileSync(file,'utf8')),tests={combat:(await import('../../docs/development-center/combat/selftest.mjs')).selfTest}
d.evidence=d.evidence.filter(e=>e.kind!=='auto')
for(const lab of labs)if(tests[lab.id])for(const v of builtIn(lab)){
  const r=await tests[lab.id](v);d.evidence.push({version:v.id,lab:lab.id,kind:'auto',result:r.ok?'pass':'fail',by:who,at:new Date().toISOString(),engine:lab.rules.engineId,content:await contentHash(v),text:r.text});console.log(v.id,r.ok?'pass':'FAIL',r.text)
}
writeFileSync(file,JSON.stringify(d,null,1)+'\n')
