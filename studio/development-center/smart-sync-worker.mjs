// A deliberately read-only bridge for a locally mirrored Google Drive folder
// or the private GitHub files folder. No OAuth tokens, remote shell or job execution.
import {createHash,randomUUID} from 'node:crypto'
import {createReadStream,constants} from 'node:fs'
import {copyFile,link,lstat,readFile,realpath,unlink} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve,relative,isAbsolute,sep,dirname,join} from 'node:path'
import {parseArgs} from 'node:util'
import {catalogue} from '../../docs/development-center/production/registry.mjs'
import {delivered} from '../../docs/development-center/pipeline/deliveries.mjs'
import {planDownloads} from '../../docs/development-center/smart-sync.mjs'

const inside=(root,target)=>{const r=relative(root,target);return r===''||(!isAbsolute(r)&&r!=='..'&&!r.startsWith('..'+sep))}
const exists=async path=>{try{return await lstat(path)}catch(e){if(e.code==='ENOENT')return null;throw e}}
async function validFile(path,m){
  const stat=await exists(path)
  if(!stat?.isFile()||stat.isSymbolicLink()||stat.size!==m.file.bytes)return false
  const h=createHash('sha256')
  for await(const block of createReadStream(path))h.update(block)
  return h.digest('hex')===m.file.sha256
}
export async function mirrorModels(models,source,cache){
  const src=await realpath(source),dst=await realpath(cache)
  if(inside(src,dst)||inside(dst,src))throw Error('Source and cache must be separate folders.')
  if(!(await lstat(src)).isDirectory()||!(await lstat(dst)).isDirectory())throw Error('Both must be directories.')
  const result={ready:0,copied:0,missing:0,invalid:0,conflicts:0}
  for(const m of models){
    const hash=m?.file?.sha256
    if(!/^[a-f0-9]{64}$/.test(hash||'')||!Number.isSafeInteger(m.file.bytes)||m.file.bytes<=0||m.file.bytes>95000000){result.invalid++;continue}
    const name=hash+'.glb',from=join(src,name),to=join(dst,name)
    if(await exists(to)){if(await validFile(to,m))result.ready++;else result.conflicts++;continue}
    if(!await exists(from)){result.missing++;continue}
    if(!await validFile(from,m)){result.invalid++;continue}
    const temp=join(dst,'.sync-'+randomUUID()+'.tmp')
    let created=false
    try{
      await copyFile(from,temp,constants.COPYFILE_EXCL);created=true
      // The Drive mirror can change while copying. Hash the actual copied bytes.
      if(!await validFile(temp,m)){result.invalid++;continue}
      try{await link(temp,to);result.copied++;result.ready++}
      catch(e){if(e.code!=='EEXIST')throw e;if(await validFile(to,m))result.ready++;else result.conflicts++}
    }finally{if(created)await unlink(temp)}
  }
  return result
}
async function main(){
  const {values:v}=parseArgs({options:{manifest:{type:'string'},source:{type:'string'},cache:{type:'string'},mode:{type:'string',default:'full'}}})
  if(!v.source||!v.cache||!['full','smart','minimal'].includes(v.mode))throw Error('Use --source <files folder> --cache <separate existing cache> [--manifest <assets.json>] [--mode full|smart|minimal].')
  const manifest=resolve(v.manifest||fileURLToPath(new URL('../../production/data/assets.json',import.meta.url)))
  const data=dirname(manifest),read=path=>readFile(path,'utf8')
  const c=catalogue(JSON.parse(await read(manifest)),JSON.parse(await read(join(data,'architectures.json'))),await read(join(data,'..','NOW.md')))
  const result=await mirrorModels(planDownloads(delivered(c),v.mode),resolve(v.source),resolve(v.cache))
  console.log(JSON.stringify(result))
  if(result.invalid||result.conflicts||result.missing)process.exitCode=1
}
if(process.argv[1]===fileURLToPath(import.meta.url))main().catch(e=>{console.error('Smart Sync stopped:',e.code||e.message.replace(/['"].*?['"]/g,'[path]'));process.exitCode=1})
