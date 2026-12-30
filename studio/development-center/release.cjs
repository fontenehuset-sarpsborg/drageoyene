// Final integration only, after npm run devcenter. Ordinary builds never stamp
// the shared marker. Pages serves docs/ directly, so the stamp travels with it.
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path')
const {createHash}=require('node:crypto')
const root=path.resolve(__dirname,'../../docs/development-center')
const stamp=/<meta name="studio-release" content="([a-f0-9]{16})">/
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const inside=name=>/^(?:[\w-]+\/)*[\w.-]+\.(?:m?js|css|json|webmanifest|html|png|webp)$/.test(name)
// Walk only statically imported modules. Lazy viewers and downloaded private
// media are not part of the shell.
function startup(read,entries=['app.mjs']){
  const seen=new Set(entries)
  for(const name of seen){
    assert.ok(inside(name)||name==='../lab/arena/icons.mjs','Unexpected static import '+name)
    if(name.endsWith('.json'))continue
    for(const [,src] of read(name).toString().matchAll(/^(?:(?:import|export)[^;'"]*?from\s*|import\s*)['"](\.\.?\/[^'"]+)['"]/gm)){
      seen.add(path.posix.join(path.posix.dirname(name),src))
    }
  }
  return [...seen]
}
function publication(dir=root){
  const read=name=>fs.readFileSync(path.join(dir,name))
  const html=read('index.html').toString()
  assert.ok(stamp.test(html),'Missing studio release meta')
  // Only public shell files. No automatic directory crawling for offline data.
  // The project and Pipeline can be opened directly from a saved deep link.
  const shell=new Set(['index.html','data.json',...startup(read,['app.mjs','pipeline/pages.mjs'])])
  for(const [,name] of html.matchAll(/<(?:link|script)\b[^>]*?\b(?:src|href)="([^"]+)"/g)){
    assert.ok(inside(name)||name==='../lab/arena/icons.mjs','Unexpected shell link '+name)
    shell.add(name)
  }
  for(const file of fs.readdirSync(path.join(dir,'production/families'))){
    if(/^[a-z-]+\.webp$/.test(file))shell.add('production/families/'+file)
  }
  // Normalize Windows directory separators before sorting, and exclude the
  // marker and its value in index.html to avoid a recursive fingerprint.
  const files=fs.readdirSync(dir,{recursive:true}).map(f=>f.split(path.sep).join('/'))
    .filter(f=>inside(f)&&f!=='release.json'&&fs.statSync(path.join(dir,f)).isFile())
  const hash=createHash('sha256')
  for(const f of [...new Set([...files,...shell])].sort()){
    hash.update(f+'\0').update(f==='index.html'?html.replace(stamp,''):read(f)).update('\0')
  }
  const release=hash.digest('hex').slice(0,16)
  const index=html.replace(stamp,'<meta name="studio-release" content="'+release+'">')
  const assets=Object.fromEntries([...shell].sort().map(f=>[f,digest(f==='index.html'?index:read(f))]))
  return {index,marker:JSON.stringify({release,assets},null,1)+'\n',release}
}
function release(mode,dir=root){
  const page=path.join(dir,'index.html'),marker=path.join(dir,'release.json')
  const {index,marker:next,release:version}=publication(dir)
  if(mode==='--write'){
    fs.writeFileSync(page,index)
    fs.writeFileSync(marker,next)
  }else{
    const html=fs.readFileSync(page,'utf8'),existing=fs.readFileSync(marker,'utf8')
    assert.equal(JSON.parse(existing).release,html.match(stamp)[1],'Out of sync release and shell')
    if(next!==existing||index!==html){
      const need='Integration step pending: node studio/development-center/release.cjs --write'
      if(mode==='--check')throw Error(need)
      console.log(need)
    }
  }
  return version
}
module.exports={publication,release,startup}
if(require.main===module)console.log(release(process.argv[2]||'--check'))
