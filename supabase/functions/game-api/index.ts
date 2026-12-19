import {createClient} from 'npm:@supabase/supabase-js@2.120.1';
import webpush from 'npm:web-push@3.6.7';
import {dayKey,dailyStage,DAILY_TEAM,createBattle,act,result,BALANCE} from './game.mjs';
const url=Deno.env.get('SUPABASE_URL')!;
const serverKey=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const admin=createClient(url,serverKey,{auth:{autoRefreshToken:false,persistSession:false}});
const allowedOrigins=new Set(['https://fontenehuset-sarpsborg.github.io','http://localhost:8080','http://127.0.0.1:8080']);
async function delivery(){
 const config=()=>admin.from('island_delivery').select('vapid,token').eq('id',true).single();
 let {data}=await config();
 if(!data)throw Error('No delivery settings');
 if(!data.vapid){
  await admin.from('island_delivery').update({vapid:webpush.generateVAPIDKeys()}).eq('id',true).is('vapid',null);
  data=(await config()).data;
 }
 webpush.setVapidDetails('https://fontenehuset-sarpsborg.github.io/drageoyene/',data.vapid.publicKey,data.vapid.privateKey);
 return data;
}
function safePush(sub:any){
 if(!sub||typeof sub.endpoint!=='string'||sub.endpoint.length>2048||typeof sub.keys?.p256dh!=='string'||typeof sub.keys?.auth!=='string')return false;
 try{let u=new URL(sub.endpoint);return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com','wns.windows.com','notify.windows.com'].some(h=>u.hostname===h||u.hostname.endsWith('.'+h))}catch{return false}
}
Deno.serve(async(req:Request)=>{
 const origin=req.headers.get('origin')||'';
 const headers={'Access-Control-Allow-Origin':allowedOrigins.has(origin)?origin:'https://fontenehuset-sarpsborg.github.io','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Vary':'Origin','Content-Type':'application/json','Cache-Control':'no-store'};
 const send=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers});
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(origin&&!allowedOrigins.has(origin))return send(403,{error:'Ugyldig origin'});
 const path=new URL(req.url).pathname.split('/').filter(Boolean).at(-1);
 try{
  if(path==='send-daily'&&req.method==='POST'){
   // Cron uses its own random secret; user session tokens cannot invoke broadcasts.
   const secret=(await delivery()).token;
   if(!secret||req.headers.get('authorization')!=='Bearer '+secret)return send(401,{error:'Ikke autorisert'});
   
   const today=dayKey();
   let {data,error}=await admin.from('push_subscriptions').select('endpoint,subscription').or('last_sent.is.null,last_sent.lt.'+today).limit(100);
   if(error)throw error;
   let delivered=0;
   for(const row of data||[]){try{
    await webpush.sendNotification(row.subscription,JSON.stringify({title:'Ny ekspedisjon i Drageøyene',body:'Dagens fellesarena er klar. Spill når du vil.'}),{TTL:3600,timeout:5000});
    await admin.from('push_subscriptions').update({last_sent:today}).eq('endpoint',row.endpoint);delivered++;
   }catch(e:any){if([404,410].includes(e.statusCode))await admin.from('push_subscriptions').delete().eq('endpoint',row.endpoint)}}
   return send(200,{delivered});
  }
  const token=req.headers.get('authorization')?.replace(/^Bearer\s+/i,'');
  if(!token)return send(401,{error:'Logg inn først'});
  const {data:{user},error:authError}=await admin.auth.getUser(token);
  if(authError||!user)return send(401,{error:'Ugyldig økt'});
  if(path==='push-key'&&req.method==='GET')return send(200,{key:(await delivery()).vapid.publicKey});
  if(req.method!=='POST')return send(404,{error:'Ikke funnet'});
  const raw=await req.text();if(raw.length>20000)return send(413,{error:'For stor forespørsel'});
  const input=JSON.parse(raw);
  if(path==='score'){
    let {name,moves,date}=input;
    if(typeof name!=='string'||!name.trim()||name.trim().length>24||date!==dayKey()||!Array.isArray(moves)||moves.length>BALANCE.maxTurns)return send(400,{error:'Ugyldig resultat eller dato'});
    let b=createBattle(dailyStage(date),DAILY_TEAM);
    for(let m of moves){if(!m||typeof m!=='object'||!act(b,m))return send(400,{error:'Ugyldig trekk'})}
    if(b.status!=='won')return send(400,{error:'Kampen er ikke vunnet'});
    let {data,error}=await admin.rpc('submit_daily_score',{p_date:date,p_user:user.id,p_name:name.trim(),p_score:result(b).score});if(error)throw error;
    return send(200,{score:data});
  }
  if(path==='subscribe'){
    await delivery();
    if(!safePush(input))return send(400,{error:'Ugyldig pushabonnement'});
    const {error}=await admin.from('push_subscriptions').upsert({user_id:user.id,endpoint:input.endpoint,subscription:input,last_sent:dayKey()});if(error)throw error;
    return send(200,{ok:true});
  }
  if(path==='unsubscribe'){
    if(typeof input.endpoint!=='string')return send(400,{error:'Ugyldig abonnement'});
    const {error}=await admin.from('push_subscriptions').delete().eq('endpoint',input.endpoint).eq('user_id',user.id);if(error)throw error;
    return send(200,{ok:true});
  }
  return send(404,{error:'Ikke funnet'});
 }catch(e){console.error('request failed',e instanceof Error?e.name:'error');return send(500,{error:'Serveren kunne ikke behandle forespørselen'});}
});
