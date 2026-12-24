// Reads a public pull request and says exactly what it would change in the game.
// The same rules and the same code are used by the control on GitHub.
import {guarded,changeHash,isGame} from './approval.mjs'
const repo='https://api.github.com/repos/fontenehuset-sarpsborg/drageoyene'
export async function readChange(number,request=(...a)=>fetch(...a)){
  const get=async path=>{
    const r=await request(repo+path,{cache:'no-store',headers:{Accept:'application/vnd.github+json'}}).catch(()=>{throw Error('Fikk ikke kontakt med GitHub. Sjekk nettet.')})
    if(!r.ok)throw Error(r.status===404?'Fant ikke endringen. Sjekk nummeret.':r.status===403||r.status===429?'GitHub ber oss vente. Prøv igjen om en stund.':'GitHub svarte med feil '+r.status+'.')
    return r.json()
  }
  const pr=await get('/pulls/'+number)
  if(pr.merged)throw Error('Endringen er allerede flettet inn.')
  if(pr.base.ref!=='main')throw Error('Endringen går ikke til hovedspillet.')
  if(!pr.mergeable||!pr.merge_commit_sha)throw Error(pr.mergeable===false?'Endringen er i konflikt med hovedspillet og må oppdateres først.':'GitHub regner fortsatt på endringen. Prøv igjen om noen sekunder.')
  const side=async ref=>{const c=await get('/git/commits/'+ref),t=await get('/git/trees/'+c.tree.sha+'?recursive=1');if(t.truncated)throw Error('Prosjektet er for stort til å kontrolleres her.');return new Map(t.tree.filter(x=>x.type!=='tree').map(x=>[x.path,x.mode+' '+x.sha]))}
  const main=(await get('/git/ref/heads/main')).object.sha,[a,b]=await Promise.all([side(main),side(pr.merge_commit_sha)]),files=[]
  for(const path of new Set([...a.keys(),...b.keys()]))if(a.get(path)!==b.get(path))files.push({path,from:a.get(path)||'',to:b.get(path)||''})
  const list=guarded(files)
  return {number,title:pr.title,by:pr.user?.login,head:pr.head.sha,list,game:list.filter(f=>isGame(f.path)).length,total:files.length,code:await changeHash(files)}
}
