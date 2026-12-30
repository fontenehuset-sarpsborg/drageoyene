// The owner's real job: many pictures in, sorted into groups, some chosen for an
// assignment. Makes its own photos. Usage: node qa/inspiration-scale.cjs [count]
const assert=require('node:assert/strict'),{createServer}=require('node:http'),{readFile}=require('node:fs/promises'),path=require('node:path'),playwright=require('playwright')
const root=path.resolve(__dirname,'..'),count=Number(process.argv[2])||100,types={'.html':'text/html','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webp':'image/webp','.png':'image/png'}
const server=createServer(async(q,r)=>{const f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));try{if(!f.startsWith(root+path.sep))throw 0;const b=await readFile(f);r.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});r.end(b)}catch{r.writeHead(404);r.end()}})
;(async()=>{
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const url='http://127.0.0.1:'+server.address().port+'/docs/development-center/',kind=process.env.QA_BROWSER||'chromium'
  const browser=await playwright[kind].launch({executablePath:kind==='chromium'?process.env.CHROMIUM_PATH||undefined:undefined}),context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,acceptDownloads:true}),page=await context.newPage(),errors=[],time={}
  await require('./portal-stage.cjs').quiet(context)
  page.on('pageerror',e=>errors.push(e.message))
  const clock=async(name,work)=>{const t=Date.now(),r=await work();time[name]=Date.now()-t;return r}
  try{
    // Phone photos: 12 megapixels with real detail, 2 to 4 MB each.
    const base=await page.evaluate(async()=>{const c=document.createElement('canvas');c.width=4032;c.height=3024;const g=c.getContext('2d'),d=g.createImageData(504,378),out=[];for(let k=0;k<4;k++){for(let i=0;i<d.data.length;i++)d.data[i]=i%4===3?255:Math.random()*160+k*20;const s=document.createElement('canvas');s.width=504;s.height=378;s.getContext('2d').putImageData(d,0,0);g.imageSmoothingEnabled=false;g.drawImage(s,0,0,4032,3024);out.push(c.toDataURL('image/jpeg',.9).split(',')[1])}return out}).then(a=>a.map(b=>Buffer.from(b,'base64')))
    const files=Array.from({length:count},(_,i)=>({name:(i%3?'IMG_':'Skjermbilde ')+(1200+i)+'.jpg',mimeType:'image/jpeg',buffer:Buffer.concat([base[i%4],Buffer.from('nr '+i)])}))
    // Hand over in portions: the test tool allows 50 MB at a time.
    await page.goto(url+'#lab/combat/inspiration');await page.waitForSelector('#nyefiler',{state:'attached'})
    await page.evaluate(()=>{window.long=0;new PerformanceObserver(l=>{for(const e of l.getEntries())window.long=Math.max(window.long,e.duration)}).observe({entryTypes:['longtask']});window.hand=[]})
    for(const f of files.slice(0,4))await page.evaluate(b=>{window.hand.push(b)},f.buffer.toString('base64'))
    await clock('upload',async()=>{await page.evaluate(({names})=>{const raw=window.hand.map(b=>Uint8Array.from(atob(b),c=>c.charCodeAt(0))),dt=new DataTransfer();names.forEach((n,i)=>dt.items.add(new File([raw[i%4],'nr '+i],n,{type:'image/jpeg'})));const input=document.querySelector('#nyefiler');input.files=dt.files;input.dispatchEvent(new Event('change'))},{names:files.map(f=>f.name)});await page.getByText('Merk '+count+' referanser').waitFor({timeout:300000})})
    time.longestBlock=Math.round(await page.evaluate(()=>window.long))
    // Sort in groups: find, take all, tag, and the pile gets smaller.
    await page.getByRole('button',{name:'Sorter i grupper'}).click();const total=()=>page.locator('.filtered').innerText()
    const shots=Math.ceil(count/3),group=async(word,cats,tag)=>{const box=page.locator('input[type=search]');await box.fill(word);await page.waitForTimeout(250);await page.getByRole('button',{name:/^Velg alle/}).click();await page.getByRole('button',{name:'Merk',exact:true}).click();const s=page.locator('.sheetbox');for(const c of cats)await s.getByRole('checkbox',{name:c,exact:true}).evaluate(e=>e.click());await s.getByLabel('Ny tag',{exact:true}).fill(tag);await s.locator('button[type=submit]').click();await page.waitForSelector('.sheetbox',{state:'detached',timeout:60000})}
    await clock('tagFirstGroup',()=>group('skjermbilde',['Visuell stil','Skjermoppsett'],'hud'));await page.waitForFunction(t=>document.querySelector('.filtered').textContent.includes(t),(count-shots)+' av '+count);await page.getByText('Velg neste gruppe, '+(count-shots)+' igjen').waitFor()
    await group('img',['Fargepalett'],'feil');await page.getByText('Alle har fått kategori.').waitFor()
    // A wrong tag comes off many at once.
    await page.getByRole('button',{name:'Fjern filteret'}).click();await page.locator('input[type=search]').fill('feil');await page.waitForTimeout(250);await page.getByRole('button',{name:'Velg flere'}).click();await page.getByRole('button',{name:/^Velg alle/}).click();await page.getByRole('button',{name:'Merk',exact:true}).click()
    await page.getByText('Fjern noe fra de valgte').click();await page.locator('.sheetbox').getByRole('checkbox',{name:/^feil \(/}).evaluate(e=>e.click());await page.locator('.sheetbox button[type=submit]').click();await page.waitForSelector('.sheetbox',{state:'detached',timeout:60000});assert.match(await total(),/^Viser 0 av/)
    await page.getByRole('button',{name:'Fjern filteret'}).click()
    // A collection: in, and out again.
    await page.getByRole('button',{name:'Velg flere'}).click();for(let i=0;i<8;i++)await page.locator('.tile').nth(i).click();await page.getByRole('button',{name:'I samling'}).click();await page.locator('.sheetbox').getByRole('button',{name:'Boss Battles'}).click();await page.getByRole('button',{name:'Boss Battles (8)'}).click();assert.equal(await page.locator('.tile').count(),8)
    await page.getByRole('button',{name:'Velg flere'}).click();await page.locator('.tile').nth(0).click();await page.getByRole('button',{name:'Ta ut av samlingen'}).click();await page.getByRole('button',{name:'Boss Battles (7)'}).waitFor();await page.getByRole('button',{name:'Alle',exact:true}).click()
    // Deep in the list, into a picture, on to the next, and back to the same place.
    if(count>60){await page.evaluate(()=>scrollTo(0,document.body.scrollHeight));await page.waitForFunction(n=>document.querySelectorAll('.tile').length===n,count)}
    const nr=Math.min(count-1,70);await page.locator('.tile').nth(nr).scrollIntoViewIfNeeded();const at=await page.evaluate(()=>scrollY);await clock('openPicture',async()=>{await page.locator('.tile').nth(nr).click();await page.waitForSelector('.pinframe img')});await page.getByRole('link',{name:'Forrige bilde'}).click();await page.getByText(nr+' av '+count).waitFor();await page.goBack();await page.waitForSelector('.tile');await page.waitForTimeout(300);assert.ok(Math.abs(await page.evaluate(()=>scrollY)-at)<80,'lost the place')
    // Full size: whole picture first, and Back closes only that.
    await page.locator('.tile').nth(3).click();await page.waitForSelector('.pinframe img');await page.locator('.pinframe').click();const wide=await page.locator('.zoom img').boundingBox();assert.ok(wide.width<=391);await page.goBack();await page.waitForSelector('.zoom',{state:'detached'});assert.match(page.url(),/#ref\//);await page.goBack();await page.waitForSelector('.tile')
    // Six for an assignment.
    await page.getByRole('button',{name:'Velg flere'}).click();for(let i=0;i<6;i++)await page.locator('.tile').nth(i).click();await page.getByRole('button',{name:'Lag oppdrag'}).click();await page.getByLabel('Hva skal lages eller forbedres?').fill('Ny livsmåler');await page.getByRole('button',{name:'Lag oppdrag',exact:true}).click();await page.waitForSelector('.brief:visible');const brief=await page.locator('.brief').inputValue();assert.equal((brief.match(/`ref-/g)||[]).length,6);assert.ok(brief.length<12000);assert.match(brief,/Visual Design sier ingenting om spillmekanikken/)
    // Everything is there next time, and a copy can be read on a new phone.
    await clock('reopen',async()=>{await page.goto(url+'#lab/combat/inspiration');await page.reload();await page.waitForSelector('.tile')})
    const [file]=await clock('backup',()=>Promise.all([page.waitForEvent('download',{timeout:120000}),page.getByRole('button',{name:'Last ned sikkerhetskopi'}).click()])),kept=await file.path(),bytes=(await require('node:fs/promises').stat(kept)).size
    const second=await (await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true})).newPage();await second.goto(url+'#inspirasjon');await second.waitForSelector('#kopi',{state:'attached'});await clock('restore',async()=>{await second.setInputFiles('#kopi',kept);await second.waitForSelector('.tile',{timeout:120000});await second.getByText('Kopien er hentet inn').waitFor({timeout:120000})})
    assert.equal(await second.evaluate(async()=>(await(await import('./studio.mjs')).studio()).all('ref').length),count)
    assert.deepEqual(errors,[]);console.log('PASS '+kind+' '+count+' pictures, backup '+Math.round(bytes/1048576)+' MB',JSON.stringify(time))
  }catch(e){await page.screenshot({path:path.join(root,'qa-results/scale-fail.png')}).catch(()=>{});throw e}finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
