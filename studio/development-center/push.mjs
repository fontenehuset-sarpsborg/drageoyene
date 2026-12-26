// Local single-user sender. No server, AI calls, GitHub token or plaintext subscription on disk.
import {createECDH,createCipheriv,createDecipheriv,generateKeyPairSync,hkdfSync,privateDecrypt,randomBytes,sign} from 'node:crypto'
import {readFileSync,writeFileSync,mkdirSync,existsSync,renameSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {homedir} from 'node:os'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {setTimeout as sleep} from 'node:timers/promises'

const decode=x=>Buffer.from(x,'base64')
const json=x=>Buffer.from(JSON.stringify(x)).toString('base64url')
const pem=k=>k.export({format:'pem',type:'pkcs8'})
export function setup(){
  const signing=generateKeyPairSync('ec',{namedCurve:'prime256v1'})
  const {x,y}=signing.publicKey.export({format:'jwk'})
  const wrap=generateKeyPairSync('rsa',{modulusLength:3072})
  const vapid=Buffer.concat([Buffer.from([4]),decode(x),decode(y)]).toString('base64')
  return {vapid,sign:pem(signing.privateKey),decrypt:pem(wrap.privateKey),
    encryption:wrap.publicKey.export({format:'der',type:'spki'}).toString('base64')}
}
export function unseal(sealed,key){
  const secret=privateDecrypt({key,oaepHash:'sha256'},decode(sealed.wrapped))
  const aes=createDecipheriv('aes-256-gcm',secret,decode(sealed.iv)),box=decode(sealed.box)
  aes.setAuthTag(box.subarray(-16))
  return JSON.parse(Buffer.concat([aes.update(box.subarray(0,-16)),aes.final()]).toString())
}

// RFC 8291 single aes128gcm record. Only a fixed event category leaves the sender.
export function payload(keys,kind){
  const ua=decode(keys.p256dh),auth=decode(keys.auth)
  if(ua.length!==65||ua[0]!==4||auth.length!==16||!['ideas','done','failed','test'].includes(kind))throw Error('invalid input')
  const ecdh=createECDH('prime256v1'),pub=ecdh.generateKeys(),salt=randomBytes(16)
  const ikm=hkdfSync('sha256',ecdh.computeSecret(ua),auth,Buffer.concat([Buffer.from('WebPush: info\0'),ua,pub]),32)
  const derive=(name,n)=>hkdfSync('sha256',ikm,salt,'Content-Encoding: '+name+'\0',n)
  const aes=createCipheriv('aes-128-gcm',derive('aes128gcm',16),derive('nonce',12))
  return Buffer.concat([salt,Buffer.from([0,0,16,0,65]),pub,aes.update(kind+'\x02'),aes.final(),aes.getAuthTag()])
}
export async function deliver(sub,key,kind,request=fetch){
  const url=new URL(sub.endpoint)
  if(url.protocol!=='https:'||url.port||url.username||url.password||
     !/^(?:fcm\.googleapis\.com|(?:[a-z0-9-]+\.)*push\.apple\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.notify\.windows\.com)$/.test(url.hostname))throw Error('unknown push provider')
  const claims={aud:url.origin,exp:Math.floor(Date.now()/1000)+3600,sub:'https://github.com/fontenehuset-sarpsborg/drageoyene'}
  const token=json({typ:'JWT',alg:'ES256'})+'.'+json(claims)
  const sig=sign('sha256',Buffer.from(token),{key:key.sign,dsaEncoding:'ieee-p1363'}).toString('base64url')
  const response=await request(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),
    headers:{Authorization:'vapid t='+token+'.'+sig+', k='+decode(key.vapid).toString('base64url'),
      TTL:'3600','Content-Encoding':'aes128gcm','Content-Type':'application/octet-stream'},body:payload(sub.keys,kind)})
  if(!response.ok)throw Error('push rejected')
}
export function category(row,device){
  if(row.deleted)return
  if(row.type==='thought')return device.ideas&&['review','question'].includes(row.state)?'ideas':null
  if(device.jobs&&['done','failed'].includes(row.state))return row.state
}
const dir=join(homedir(),'.dragon-isles-push'),secret=join(dir,'keys.json'),last=join(dir,'seen.json')
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe'],timeout:45000}).trim()
const config='workspace/pushdevice/push-config.json'
function init(){
  if(existsSync(config))throw Error('already initialized')
  mkdirSync(dir,{recursive:true,mode:0o700})
  if(!existsSync(secret))writeFileSync(secret,JSON.stringify(setup()),{flag:'wx',mode:0o600})
  const {vapid,encryption}=JSON.parse(readFileSync(secret)),updated=new Date().toISOString()
  mkdirSync('workspace/pushdevice',{recursive:true})
  writeFileSync(config,JSON.stringify({id:'push-config',type:'pushdevice',schema:1,vapid,encryption,added:updated,updated},null,1)+'\n',{flag:'wx'})
  console.log('Offentlige nøkler klare. Del bare '+config+' i den private mappen.')
}
async function check(test){
  const key=JSON.parse(readFileSync(secret))
  git('fetch','--quiet','--no-write-fetch-head','origin','main:refs/studio/push-main')
  const head=git('rev-parse','refs/studio/push-main')
  const logs=git('ls-tree','-r',head,'--','agents','workspace/thought','workspace/pushdevice').split('\n')
  const files=new Map()
  for(const line of logs){
    const m=/^100644 blob ([a-f0-9]+)\t((?:agents|workspace\/(?:thought|pushdevice))\/[a-z0-9-]+\.json)$/.exec(line)
    if(m)files.set(m[2],m[1])
  }
  const read=path=>JSON.parse(git('cat-file','blob',files.get(path)))
  if(read(config).vapid!==key.vapid)throw Error('different sender')
  const seen=existsSync(last)?JSON.parse(readFileSync(last)):{}
  let count=0,errors=0
  const active=new Set()
  for(const [path,hash] of files){
    if(!path.startsWith('workspace/pushdevice/')||path===config)continue
    try{
      const device=read(path)
      if(device.deleted||device.vapid!==key.vapid||!device.sealed)continue
      active.add(hash)
      const sub=unseal(device.sealed,key.decrypt)
      if(test){await deliver(sub,key,'test');count++;continue}
      const previous=seen[hash],next={},pending=new Map()
      for(const [p,sha] of files){
        if(p.startsWith('workspace/pushdevice/'))continue
        next[p]=sha
        if(!previous||previous[p]===sha)continue
        const row=read(p)
        if(p.startsWith('workspace/thought/')&&row.type!=='thought')continue
        const kind=category(row,device)
        if(kind){
          if(!pending.has(kind))pending.set(kind,[])
          pending.get(kind).push(p)
        }
      }
      for(const [kind,paths] of pending){
        try{await deliver(sub,key,kind);count++}
        catch{errors++;for(const path of paths)next[path]=previous[path]}
      }
      seen[hash]=next
    }catch{errors++}
  }
  if(!test){
    for(const hash of Object.keys(seen))if(!active.has(hash))delete seen[hash]
    writeFileSync(last+'.tmp',JSON.stringify(seen),{mode:0o600});renameSync(last+'.tmp',last)
  }
  if(errors)console.error('Kunne ikke levere til alle enheter. Kontroller aktive abonnementer.')
  if(test&&errors)process.exitCode=1
  if(test||count)console.log('Varsler levert til push-tjenesten:',count)
}
async function main([command,folder]){
  if(!folder||!['init','watch','test'].includes(command))throw Error('usage')
  process.chdir(folder)
  if(!/[:/]fontenehuset-sarpsborg\/dragon-isles-references(?:\.git)?$/i.test(git('remote','get-url','origin'))||git('rev-parse','--show-prefix'))throw Error('wrong repo')
  if(command==='init')return init()
  if(command==='test')return check(true)
  for(;;){
    try{await check(false)}catch{console.error('Ingen bekreftelse. Sjekk oppsett, tilkobling og aktive abonnementer.')}
    await sleep(60000)
  }
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  main(process.argv.slice(2)).catch(()=>{console.error('Sjekk kommando, privat Git-mappe og nøkkeloppsett i STUDIO_PUSH.md.');process.exitCode=1})
}
