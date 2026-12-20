// Run from any directory. Keep the portable file independent of the web cache.
const fs=require('node:fs')
const path=require('node:path')
const {createHash}=require('node:crypto')
const output=path.resolve(__dirname,'../../docs/frostspire')
const check=process.argv.includes('--check')
const read=(p,format='utf8')=>fs.readFileSync(path.resolve(__dirname,p),format)
function emit(name,content){
 const file=path.join(output,name)
 if(check){
  if(fs.readFileSync(file,'utf8')!==content)throw Error('Stale Frostspire file '+name)
 }else{
  fs.mkdirSync(output,{recursive:true})
  fs.writeFileSync(file,content)
 }
}
let html=read('base.html')
const files={lake:'lake.webp',dragon:'../../docs/lab/bloodline/aurora.webp',style:'game.css',ice:'ice.js',game:'game.js',daily:'daily.json'}
for(const [name,file] of Object.entries(files)){
 const content=file.endsWith('.webp')?'data:image/webp;base64,'+read(file,'base64'):read(file)
 html=html.replaceAll('{!'+name+'!}',()=>content)
}
if(html.includes('{!'))throw Error('Incomplete Frostspire build')
const portable=path.resolve(__dirname,'../../proof/Dragon-Isles-Frostspire.html')
if(!check){
 fs.mkdirSync(path.dirname(portable),{recursive:true})
 fs.writeFileSync(portable,html)
}
html=html.replace('</body>',`<script>
if('serviceWorker' in navigator&&location.protocol!=='file:'){
 navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{})
}
</script>
</body>`)
const version=createHash('sha256').update(html).digest('hex').slice(0,16)
emit('index.html',html)
emit('sw.js',`// Built by studio/frostspire/build.cjs. Never claim the campaign or world map.
const prefix='windfarers-frostspire-lake-',name=prefix+'${version}'
const folder=new URL('./',self.registration.scope),file=new URL('index.html',folder)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.add(new Request(file.href,{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==folder.origin||![folder.pathname,file.pathname].includes(url.pathname))return
 event.respondWith(caches.open(name).then(cache=>cache.match(file.href)).then(hit=>hit||fetch(event.request)))
})
`)
console.log('Frostspire · 7 bells · '+JSON.parse(read('daily.json')).length+' daily lakes · '+version)
