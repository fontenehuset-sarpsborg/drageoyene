// One real model through the whole Asset Pipeline, the way the owner would do
// it on a phone: the Wyvern from the game, a lighter second version, comparison,
// reference, assignment, sharing, backup and restore. Then files that are wrong.
// The approval here is made on test data only.
const assert=require('node:assert/strict')
const {mkdir}=require('node:fs/promises')
const {createHash}=require('node:crypto')
const path=require('node:path')
// Mocked API tests bypass service workers; the real scoped worker is tested in dev-studio-live-mobile.
const playwright=require('playwright')
const {root,server,hub,quiet}=require('./portal-stage.cjs')
const out=path.join(root,'qa-results'),sha=b=>createHash('sha256').update(b).digest('hex')
const chunks=b=>{const n=b.readUInt32LE(12);return {json:JSON.parse(b.subarray(20,20+n)),bin:b.subarray(28+n)}}
function glb(json,bin){
  let j=Buffer.from(JSON.stringify(json));j=Buffer.concat([j,Buffer.alloc((4-j.length%4)%4,32)]);const top=Buffer.alloc(20),mid=Buffer.alloc(8)
  top.write('glTF');top.writeUInt32LE(2,4);top.writeUInt32LE(28+j.length+bin.length,8);top.writeUInt32LE(j.length,12);top.write('JSON',16);mid.writeUInt32LE(bin.length,0);mid.write('BIN\0',4)
  return Buffer.concat([top,j,mid,bin])
}
// Half the triangles, as a stand-in for a version made lighter in Blender.
function lighter(b){const {json,bin}=chunks(b),seen=new Set();for(const m of json.meshes)for(const p of m.primitives)if(p.indices!=null&&!seen.has(p.indices)){seen.add(p.indices);const a=json.accessors[p.indices];a.count=Math.floor(a.count/6)*3;delete a.min;delete a.max}return glb(json,bin)}
const triangle=(material={})=>{const bin=Buffer.alloc(60);[0,0,0,1,0,0,0,1,0].forEach((x,i)=>bin.writeFloatLE(x,i*4));[0,0,1,0,0,1].forEach((x,i)=>bin.writeFloatLE(x,36+i*4))
  return {json:{asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,TEXCOORD_0:1},...material}]}],accessors:[{bufferView:0,componentType:5126,count:3,type:'VEC3',min:[0,0,0],max:[1,1,0]},{bufferView:1,componentType:5126,count:3,type:'VEC2'}],bufferViews:[{buffer:0,byteLength:36},{buffer:0,byteOffset:36,byteLength:24}],buffers:[{byteLength:60}]},bin}}
const textured=()=>{const t=triangle({material:0});Object.assign(t.json,{materials:[{pbrMetallicRoughness:{baseColorTexture:{index:0}}}],textures:[{source:0}],images:[{uri:'skin.png'}]});t.json.buffers[0].uri='data:application/octet-stream;base64,'+t.bin.toString('base64');return Buffer.from(JSON.stringify(t.json))}
;(async()=>{
  await mkdir(out,{recursive:true});await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
  const origin='http://127.0.0.1:'+server.address().port,url=origin+'/docs/development-center/'
  const browser=await playwright[process.env.QA_BROWSER||'chromium'].launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.QA_BROWSER?[]:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
  // Where the test was when something went wrong in the page.
  const errors=[];let last,closing=false,step='start';const say=console.log;console.log=(...x)=>{step='after '+x.join(' ').slice(0,60);say(...x)}
  async function open(width,height,git){
    const context=await browser.newContext({serviceWorkers:'block',viewport:{width,height},hasTouch:width<900,acceptDownloads:true}),page=await context.newPage()
    if(git)await context.route('https://api.github.com/**',git.serve)
    await quiet(context)
    last=page;page.setDefaultTimeout(process.env.CI?120000:60000);page.on('pageerror',e=>closing&&/access control checks/.test(e.message)||errors.push(e.message+' | '+String(e.stack).slice(0,300)+' | '+page.url().split('#')[1]+' | '+step));page.on('console',m=>m.type()==='error'&&!/api\.github\.com|status of 409/.test(m.text())&&errors.push(m.text()));page.on('response',r=>r.status()>=400&&r.url().startsWith(origin)&&errors.push(r.status()+' '+r.url()))
    return {context,page}
  }
  const shot=(page,name,fullPage=false)=>page.screenshot({path:path.join(out,'assets-'+name+'.png'),fullPage})
  const file=(name,buffer)=>({name,mimeType:'application/octet-stream',buffer}),pick=(page,files)=>page.setInputFiles('#modellfiler',files)
  const viewed=page=>page.locator('.inspector').waitFor()
  // A shape is on screen when the canvas has many different colours in it.
  const drawn=async page=>{const b=await page.locator('.inspector canvas').screenshot();return page.evaluate(async d=>{const i=new Image();i.src='data:image/png;base64,'+d;await i.decode();const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.drawImage(i,0,0,64,64);const s=new Set(),p=g.getImageData(0,0,64,64).data;for(let k=0;k<p.length;k+=4)s.add(p[k]>>4<<8|p[k+1]>>4<<4|p[k+2]>>4);return s.size},b.toString('base64'))}
  const tick=(page,name)=>page.locator('.choices label').filter({has:page.getByText(name,{exact:true})}).locator('input').first().click()
  const wide=async page=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'sideways scroll '+page.url())
  const download=async(page,click)=>{const [d]=await Promise.all([page.waitForEvent('download'),click()]);const s=await d.createReadStream(),b=[];for await(const c of s)b.push(c);return {name:d.suggestedFilename(),bytes:Buffer.concat(b)}}
  const wyvern=async page=>{await page.goto(url+'#pipeline');await page.getByRole('button',{name:'Hent en drage fra spillet'}).first().click();await page.getByRole('button',{name:'Hent dragen'}).click();await page.getByRole('button',{name:'Importer',exact:true}).click();await page.waitForURL(/#modell\//);await viewed(page)}
  try{
    const git=hub(),{context,page}=await open(390,844,git)
    await page.goto(url);await page.locator('nav a[href="#pipeline"]').click();await page.getByRole('heading',{name:'Asset Pipeline'}).waitFor();await page.getByText('Ingen modeller ennå').waitFor();await shot(page,'empty');await wide(page)
    // A picture to link to first.
    await page.goto(url+'#inspirasjon');const png=Buffer.from(await page.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=300;const g=c.getContext('2d');g.fillStyle='#396';g.fillRect(0,0,300,300);return c.toDataURL('image/png').split(',')[1]}),'base64')
    await page.setInputFiles('#nyefiler',{name:'vinger.png',mimeType:'image/png',buffer:png});await page.locator('.sheetbox button.gold').click();await page.waitForSelector('.sheetbox',{state:'detached'})
    // 1. The Wyvern goes in.
    await wyvern(page);await page.getByText('Teknisk kontroll bestått').first().waitFor();await page.waitForTimeout(900);assert.ok(await drawn(page)>12,'nothing drawn');await wide(page);await shot(page,'model');await shot(page,'model-full',true)
    const first=await download(page,async()=>{await page.getByText(/^Filer i versjon A/).click();await page.getByRole('button',{name:'Last ned',exact:true}).first().click()})
    assert.equal(await page.locator('details[open] code').last().innerText(),sha(first.bytes).slice(0,16));console.log('PASS import, control and unchanged original',(first.bytes.length/1048576).toFixed(1)+' MB')
    // 2. Every control on the screen.
    await page.getByText('Visning, kamera og lys').click()
    for(const a of ['Forfra','Side','Bakfra','Ovenfra','Skrått']){await page.getByRole('button',{name:a,exact:true}).click();await page.waitForTimeout(120);assert.ok(await drawn(page)>8,a)}
    for(const t of ['Trådmodell','Uten teksturer','Ytre mål','Skjelett'])await tick(page,t)
    await page.waitForTimeout(300);await shot(page,'inspect');for(const t of ['Trådmodell','Uten teksturer','Ytre mål','Skjelett'])await tick(page,t)
    await tick(page,'Fly');await page.locator('.player').waitFor();const t0=await page.locator('.clock').innerText();await page.waitForTimeout(700);assert.notEqual(await page.locator('.clock').innerText(),t0,'the clip stands still')
    for(const t of ['Uten perspektiv','Mørk','Fra siden'])await tick(page,t);await page.waitForTimeout(200);assert.ok(await drawn(page)>8);console.log('PASS angles, layers, light, animation')
    // 3. Architecture is linked, and a reference and a tag are added.
    await page.getByRole('button',{name:'Endre opplysninger'}).click();await page.getByLabel('Ny tag').fill('testmodell');await page.locator('.sheetbox').getByText('Inspirasjon',{exact:true}).click();await page.locator('.sheetbox .pickgrid button').first().click();await page.locator('.sheetbox button.gold').click();await page.waitForSelector('.sheetbox',{state:'detached'})
    await page.getByText('Opplysninger',{exact:true}).click();await page.locator('dd').getByRole('link',{name:'Wyvern'}).waitFor();await page.locator('.pickgrid').getByText('vinger').first().waitFor()
    // 4. A lighter version of the same model.
    await pick(page,file('wyvern-lett.glb',lighter(first.bytes)));await page.getByLabel('Hva er endret?').fill('Halvparten av trekantene');await page.getByRole('button',{name:'Lagre som ny versjon'}).click();await page.getByText('Versjon B er lagret og vises nå.').waitFor();assert.equal(await page.locator('.choices input:checked').first().evaluate(i=>i.parentNode.innerText),'B')
    await pick(page,file('igjen.glb',lighter(first.bytes)));await page.getByRole('button',{name:'Lagre som ny versjon'}).click();await page.getByText('Denne filen er allerede versjon B.').waitFor();console.log('PASS second version, and the same file is not stored twice')
    // 5. Side by side.
    await page.getByRole('link',{name:'Sammenlign med A'}).click();await page.locator('.diffrow').nth(3).waitFor();const row=await page.locator('.diffrow').filter({hasText:'Trekanter'}).innerText();assert.match(row,/−50 %/);await page.waitForTimeout(900);assert.ok(await drawn(page)>12);await wide(page);await shot(page,'compare');await shot(page,'compare-full',true)
    await page.goto(url+'#sammenlign');await page.locator('.diffrow').nth(3).waitFor();await page.getByRole('button',{name:'Baby og voksen'}).click();await page.locator('.diffrow b').filter({hasText:'baby'}).waitFor();await page.waitForTimeout(600);await tick(page,'Virkelig størrelse');await page.waitForTimeout(300);await shot(page,'baby')
    const mem=await page.evaluate(async()=>{const m=await import(new URL('pipeline/intake.mjs',document.baseURI));return m.viewer().stats()});assert.equal(mem.panes,2)
    await page.goto(url+'#ressurser');let left=9;for(let i=0;i<40&&left;i++){await page.waitForTimeout(250);left=await page.evaluate(async()=>{const m=await import(new URL('pipeline/intake.mjs',document.baseURI));return m.viewer().stats().panes})}assert.equal(left,0,'models are kept after leaving');console.log('PASS comparison, ages, and models are let go')
    // 6. Comment, technical status and assignment.
    await page.goto(url+'#pipeline');await page.locator('.tile').first().click();await viewed(page)
    await page.getByRole('button',{name:'Kommenter',exact:true}).click();await page.getByLabel(/Hva vil du endre på versjon B/).fill('Vingene er for tykke');await page.getByRole('button',{name:'Kjør kontrollen på nytt'}).click();await page.getByRole('button',{name:'Kjør kontrollen på nytt',disabled:false}).waitFor();await page.getByRole('link',{name:'Sammenlign med A'}).click();await page.locator('.diffrow').nth(3).waitFor();await page.goBack();await viewed(page);assert.equal(await page.getByLabel(/Hva vil du endre på versjon B/).inputValue(),'Vingene er for tykke')
    await page.getByRole('button',{name:'Lagre kommentar'}).click();await page.getByText('Vingene er for tykke').first().waitFor()
    await page.getByRole('button',{name:'Klar for manuell testing'}).click();await page.getByText('Klar for visuell vurdering').first().waitFor()
    await page.locator('#vurdering').getByRole('button',{name:'Ja, jobb videre',exact:true}).click();await page.getByText('Godkjent av deg').first().waitFor();await shot(page,'approved');await page.locator('#vurdering').getByRole('button',{name:'Angre'}).click();await page.locator('.sheetbox button.gold').click();await page.waitForSelector('.sheetbox',{state:'detached'});await page.getByText('Godkjent av deg').waitFor({state:'detached'})
    await page.getByRole('button',{name:'Endre noe'}).click();await page.getByLabel('Kommentar (må fylles ut)').fill('Tynnere vinger');await page.locator('.sheetbox button.gold').click();await page.waitForSelector('.sheetbox',{state:'detached'});await page.getByText('Endring ønsket').first().waitFor()
    await page.getByRole('button',{name:'Ja, jobb videre',exact:true}).waitFor({state:'detached'});assert.equal(await page.getByText('Godkjent av deg').count(),0)
    await page.locator('#vurdering').getByRole('button',{name:'Lag oppdrag',exact:true}).click();assert.equal(await page.getByLabel('Hva skal lages eller forbedres?').inputValue(),'Tynnere vinger');await shot(page,'changes');await page.getByLabel('Hva skal lages eller forbedres?').fill('Gjør vingene tynnere.');await page.locator('#oppdrag').getByRole('button',{name:'Lag oppdrag',exact:true}).click();const brief=await page.getByLabel('Ferdig oppdrag').inputValue()
    for(const w of ['Modellen','files/','wyvern','Vingene er for tykke','vinger','trekanter','Ikke flett'])assert.ok(brief.includes(w),'brief: '+w)
    await page.getByText(/^Klargjør for Blender/).click();await tick(page,'Lettere modell for mobil');await page.getByLabel('Beskrivelse').fill('Behold ansiktet.');await page.getByRole('button',{name:'Lagre oppdraget'}).click()
    const job=JSON.parse((await download(page,()=>page.getByRole('button',{name:'Last ned JSON'}).click())).bytes);assert.equal(job.state,'draft');assert.equal(job.permissions.runs,false);assert.equal(job.source.original.sha256,sha(lighter(first.bytes)));assert.deepEqual(job.order.outcome,['mesh']);console.log('PASS comment, status, assignment and production order')
    // 7. Shared, and opened on another device.
    const connect=async p=>{await p.goto(url+'#lagring');await p.getByText('Del med Claude, ChatGPT og andre enheter').click();await p.getByLabel('Navn på mappen').fill('test/refs');await p.getByLabel('Nøkkel',{exact:true}).fill('prøve');await p.getByRole('button',{name:'Koble til',exact:true}).click();await p.getByRole('button',{name:'Synkroniser nå'}).click();await p.getByText(/^Synkronisert\./).waitFor()}
    await connect(page);const shared=[...git.files().keys()],index=JSON.parse(git.blobs.get(git.files().get('assets/INDEX.json'))),one=git.blobs.get(git.files().get(index.assets[0].read)),data=JSON.parse(one)
    assert.ok(shared.includes('files/'+sha(first.bytes)+'.glb'));assert.equal(index.assets[0].status,'changes-requested');assert.equal(data.versions.length,2);assert.equal(data.feedback[0].ownerText,'Vingene er for tykke');assert.ok(one.length<9000,'too long for an AI: '+one.length)
    const two=await open(390,844,git);await connect(two.page);await two.page.goto(url+'#pipeline');await two.page.locator('.tile').first().click();await viewed(two.page);await two.page.waitForTimeout(600);assert.ok(await drawn(two.page)>12);await two.context.close();last=page;console.log('PASS shared and opened on a second device,',one.length,'characters for an AI')
    // 8. Backup and restore on an empty device.
    await page.goto(url+'#lagring');const copy=await download(page,()=>page.getByRole('button',{name:'Last ned sikkerhetskopi'}).click()),three=await open(1280,800)
    await three.page.goto(url+'#lagring');await three.page.setInputFiles('#kopi',{name:'kopi.dragonbackup',mimeType:'application/octet-stream',buffer:copy.bytes});await three.page.getByText(/er hentet inn/).first().waitFor();await three.page.goto(url+'#pipeline');await three.page.locator('.tile').first().click();await viewed(three.page);await three.page.waitForTimeout(900);assert.ok(await drawn(three.page)>12);await shot(three.page,'desktop')
    const again=await download(three.page,async()=>{await three.page.getByText(/^Filer i versjon B/).click();await three.page.getByRole('button',{name:'Last ned',exact:true}).first().click()});assert.equal(sha(again.bytes),sha(lighter(first.bytes)));await three.page.goto(url+'#sammenlign');await three.page.locator('.diffrow').nth(3).waitFor();await three.page.waitForTimeout(700);await shot(three.page,'desktop-compare');await three.context.close();last=page;console.log('PASS backup and restore with the exact files')
    // 9. Architectures and limits.
    await page.goto(url+'#arkitektur/wyvern');await viewed(page);await page.waitForTimeout(700);assert.ok(await drawn(page)>12);await page.getByText('Two hind feet').waitFor();await wide(page);await shot(page,'architecture',true)
    await page.goto(url+'#arkitekturer');await page.getByRole('button',{name:'Ny arkitektur'}).click();await page.getByLabel('Navn').fill('Lindorm');await page.getByLabel('Antall lemmer, uten vinger').fill('2');await page.locator('.sheetbox button.gold').click();await page.waitForURL(/arkitektur\/lindorm/);await page.getByText('Lagt til av deg').waitFor()
    await page.goto(url+'#kvalitet');await page.getByText('Drage',{exact:true}).click();await page.getByLabel('Trekanter').first().fill('10000');await page.getByRole('button',{name:'Lagre'}).first().click();await page.getByText('er vurdert på nytt').waitFor();await shot(page,'limits')
    await page.goto(url+'#pipeline');await page.locator('.tile').first().click();await page.getByText(/Målet er høyst 10\s000/).waitFor();console.log('PASS architectures and own limits')
    // 10. Files that are wrong.
    await page.goto(url+'#pipeline')
    const submit=async(files,button)=>{
      await page.locator('#modellfiler').waitFor({state:'attached'})
      await pick(page,files)
      await page.getByRole('button',{name:button,exact:true}).click()
    }
    const add=async files=>{await submit(files,'Importer');await page.waitForSelector('.sheetbox',{state:'detached'})}
    await add(file('avkuttet.glb',first.bytes.subarray(0,400000)));await page.waitForURL(/#modell/);await page.getByText('Teknisk kontroll feilet').first().waitFor();await shot(page,'broken',true)
    await page.goto(url+'#pipeline');await add(file('hud.gltf',textured()));await page.waitForURL(/#modell/);await page.getByText('Teknisk kontroll feilet').first().waitFor();await page.getByText(/skin\.png/).first().waitFor()
    await page.goto(url+'#pipeline');step='picture beside';await add([file('hud.gltf',textured()),{name:'skin.png',mimeType:'image/png',buffer:png}]);await page.waitForURL(/#modell/);await page.getByText('Teknisk kontroll bestått').first().waitFor()
    // Pictures beside an OBJ arrive later than the shape. The control must wait.
    await page.goto(url+'#pipeline');step='obj with picture';await add([file('plate.obj',Buffer.from('mtllib plate.mtl\nv 0 0 0\nv 4 0 0\nv 4 4 1\nv 0 4 1\nvt 0 0\nvt 1 0\nvt 1 1\nvt 0 1\nusemtl a\nf 1/1 2/2 3/3 4/4\n')),file('plate.mtl',Buffer.from('newmtl a\nKd 1 1 1\nmap_Kd vinger.png\n')),{name:'vinger.png',mimeType:'image/png',buffer:png}]);await page.waitForURL(/#modell/);await page.getByText('Teknisk kontroll bestått').first().waitFor();await viewed(page);await page.waitForTimeout(400);await shot(page,'obj')
    // A picture too large for a phone is stored whole and shown smaller.
    const wide4=Buffer.from(await page.evaluate(()=>{const c=document.createElement('canvas');c.width=4096;c.height=2048;const g=c.getContext('2d');g.fillStyle='#c62';g.fillRect(0,0,4096,2048);return c.toDataURL('image/png').split(',')[1]}),'base64');await page.goto(url+'#pipeline');step='large picture';await add([file('stor.gltf',Buffer.from(textured().toString().replace('skin.png','stor.png'))),{name:'stor.png',mimeType:'image/png',buffer:wide4}]);await page.waitForURL(/#modell/);await page.getByText('Teksturene vises i 2048 px').waitFor();await page.getByRole('button',{name:/^Se \d+ funn/}).click();await page.getByText(/^4\s096 px\. Målet/).waitFor()
    // Whole on paper, but nothing can open it.
    await page.goto(url+'#pipeline');const bent=chunks(first.bytes);bent.json.meshes[0].primitives[0].attributes.TEXCOORD_0=bent.json.accessors.push({bufferView:0,componentType:5126,count:9e6,type:'VEC2'})-1;step='cannot open';await add(file('utenfor.glb',glb(bent.json,bent.bin)));await page.waitForURL(/#modell/);await page.getByText('Teknisk kontroll feilet').first().waitFor()
    await page.goto(url+'#pipeline');await add(file('arbeid.blend',Buffer.from('BLENDER-v400')));await page.waitForURL(/#modell/);await page.getByText(/er en arbeidsfil/).waitFor();await page.getByText('Importert',{exact:true}).first().waitFor()
    await page.goto(url+'#pipeline');await page.locator('#modellfiler').waitFor({state:'attached'});assert.equal(await page.locator('#modellfiler').getAttribute('accept'),null,'an iPhone must be able to choose FBX');await pick(page,file('alt.zip',Buffer.from('PK')));await page.getByText('Pakk ut ZIP-filen først').waitFor();await page.keyboard.press('Escape')
    // A partial import replaces the form with an error summary. Waiting for
    // every dialog to disappear can consume the entire two-minute timeout.
    step='several'
    await submit([file('boks.obj',Buffer.from('o boks\nv 0 0 0\nv 1 0 0\nv 0 1 0\nv 0 0 1\nf 1 2 3\nf 1 3 4\nf 1 2 4\nf 2 3 4\n')),file('tull.glb',Buffer.from('ikke en modell')),file('tom.glb',Buffer.alloc(0))],'Importer alle')
    await page.getByRole('dialog',{name:'Ikke alt gikk bra'}).getByText(/tom\.glb/).first().waitFor()
    await page.keyboard.press('Escape')
    await page.locator('.tile').filter({hasText:'boks'}).click();await page.getByText('Må konverteres').first().waitFor();await page.waitForTimeout(500);assert.ok(await drawn(page)>4);console.log('PASS broken, incomplete, foreign and empty files')
    // 11. The page closes in the middle of an import.
    await page.goto(url+'#pipeline');await page.locator('#modellfiler').waitFor({state:'attached'});const big=chunks(first.bytes);big.json.asset.extras={n:2};await pick(page,file('avbrutt.glb',glb(big.json,big.bin)));page.on('dialog',d=>d.accept())
    await page.getByRole('button',{name:'Importer',exact:true}).click();await page.getByText(/Kontrollerer|Lager bilde/).waitFor();closing=true/* a file being read when the page closes is an error in WebKit */;await page.reload();await page.locator('.tile').first().waitFor();closing=false;await page.locator('.tile').filter({hasText:'avbrutt'}).click();const st=await page.locator('.about .tag').first().innerText();if(st==='Venter på teknisk kontroll')await page.getByRole('button',{name:'Kjør kontrollen'}).click();await page.getByText('Teknisk kontroll bestått').first().waitFor();console.log('PASS interrupted import can be finished ('+st+')')
    // 12. Small, sideways and wide screens.
    for(const [w,h] of [[320,568],[568,320],[1280,800]]){await page.setViewportSize({width:w,height:h});for(const r of ['#pipeline','#sammenlign','#arkitekturer','#arkitektur/wyvern','#kvalitet']){await page.goto(url+r);await page.locator('h1').first().waitFor();await page.waitForTimeout(500);await wide(page);if(r==='#sammenlign')await shot(page,'compare-'+w)}}
    await context.close()
    // 13. Four angles per age. Generated pixels and owner replies stay in an isolated test browser.
    const {context:refContext,page:refs}=await open(320,568)
    await refs.goto(url+'#pipeline')
    await refs.locator('#modellfiler').waitFor({state:'attached'})
    assert.equal(await refs.getByText('Modellreferanser',{exact:true}).count(),0)
    await refs.evaluate(async()=>{
      const ws=await (await import('./studio.mjs')).studio()
      for(const age of ['baby','young']){
        const files=[]
        for(const view of ['front','left','back','right']){
          const c=document.createElement('canvas');c.width=256;c.height=view==='front'||view==='back'?256:192
          const g=c.getContext('2d');g.fillStyle=age==='baby'?'#FA9':'#FD6';g.fillRect(0,0,c.width,c.height)
          g.fillStyle='#163042';g.font='24px sans-serif';g.fillText(view,20,80)
          const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'))
          files.push({role:'view',view,name:view+'.png',ext:'png',bytes:blob.size,hash:await ws.addFile(blob)})
        }
        await ws.save('version',{id:'version-classic-'+age+'-turn-a',lab:'assets',kind:'turnaround',arch:'classic',age,
          name:'Classic · '+(age==='baby'?'Baby':'Juvenile'),letter:'A',stage:'testing',by:'QA',files})
      }
    })
    const openSet=age=>refs.locator('a[href="#pipeline?views=version-classic-'+age+'-turn-a"]').click()
    const approve=refs.getByRole('button',{name:'Godkjenn',exact:true}),undo=refs.getByRole('button',{name:'Angre',exact:true})
    await openSet('baby');await approve.waitFor()
    const angles=refs.locator('button.tile')
    assert.deepEqual(await angles.locator('strong').allTextContents(),['Forfra','Venstre side','Bakfra','Høyre side'])
    for(const [width,height] of [[320,568],[568,320],[390,844]]){
      await refs.setViewportSize({width,height})
      await refs.evaluate(async()=>{await document.fonts.ready;await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))})
      await wide(refs)
      await shot(refs,'turnaround-'+width,true)
      assert.ok(await angles.evaluateAll(nodes=>nodes.length===4&&nodes.every(n=>n.offsetHeight>=44&&n.querySelector('img').naturalWidth===256)))
      assert.ok(await angles.evaluateAll(nodes=>nodes.every(n=>{
        const label=n.querySelector('strong').getBoundingClientRect()
        return label.height>0&&label.top>=n.querySelector('img').getBoundingClientRect().bottom-1&&label.bottom<=n.getBoundingClientRect().bottom-2
      })),'all four captions fit below the images and inside their buttons')
    }
    await angles.first().click();await refs.getByRole('dialog').getByRole('img').waitFor();await wide(refs)
    await refs.getByRole('dialog').getByRole('button',{name:'Lukk'}).click()
    await approve.click();await undo.waitFor()
    await refs.goto(url+'#pipeline');await openSet('young');await approve.waitFor()
    await refs.getByRole('heading',{name:'Classic · Juvenile · A',exact:true}).waitFor()
    await refs.goto(url+'#pipeline');await openSet('baby');await undo.click()
    await refs.getByRole('dialog').getByRole('button',{name:'Angre'}).click();await approve.waitFor()
    // Closing the sheet calls history.back asynchronously in WebKit.
    // Finish that traversal before following a different version's deep link.
    await refs.waitForFunction(()=>!document.querySelector('dialog.sheetbox')&&!history.state?.sheet)
    // A deep link can arrive before the set. A mismatched size prevents approval.
    await refs.goto(url+'#pipeline?views=version-classic-baby-turn-b')
    await refs.getByText(/Denne versjonen finnes ikke/).waitFor()
    await refs.evaluate(async()=>{
      const ws=await (await import('./studio.mjs')).studio(),v=ws.get('version-classic-baby-turn-a')
      const files=v.files.map((f,i)=>i?f:{...f,bytes:f.bytes+1})
      await ws.save('version',{...v,id:'version-classic-baby-turn-b',letter:'B',files})
    })
    await refs.getByText(/Kunne ikke hente og kontrollere/).waitFor()
    assert.equal(await approve.count(),0)
    await refs.evaluate(async()=>{
      const ws=await (await import('./studio.mjs')).studio(),v=ws.get('version-classic-baby-turn-a')
      const broken=new Blob(['unreadable']),hash=await ws.addFile(broken)
      for(const [letter,files] of [['A',v.files],['B',v.files.slice(1)],['C',v.files.toReversed()],
        ['D',[{...v.files[0],hash,bytes:broken.size},...v.files.slice(1)]]]){
        await ws.save('version',{...v,id:'version-serpent-adult-turn-'+letter.toLowerCase(),letter,
          arch:'serpent',age:'adult',name:'Serpent · Adult',files})
      }
    })
    const goSet=x=>refs.goto(url+'#pipeline?views=version-serpent-adult-turn-'+x)
    await goSet('a');await approve.waitFor()
    await refs.getByText(/Ingen bestilling sendes/).waitFor()
    for(const key of ['b','c','d']){
      await goSet(key)
      await refs.locator('#main [role=alert]').filter({hasText:/ufullstendig|Kunne ikke hente/}).waitFor()
      assert.equal(await approve.count(),0)
    }
    await refContext.close();console.log('PASS four private angles, isolated ages, owner approval, withdrawal and blocked invalid bytes')
    assert.deepEqual(errors,[]);console.log('PASS all screens, no page errors')
  }catch(e){console.log('Page errors:',errors.slice(0,5),'Said:',await last?.locator('.said').allInnerTexts().catch(()=>[]),last?.url());await last?.screenshot({path:path.join(out,'failed.png')}).catch(()=>{});throw e}finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)})
