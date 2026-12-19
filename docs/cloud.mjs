import {createClient} from './supabase-client.mjs';
import {SUPABASE_URL,PUBLISHABLE_KEY} from './cloud-config.mjs';
export const sb=createClient(SUPABASE_URL,PUBLISHABLE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'vindfarerne-auth'}});
export async function api(path,options={}){
  const {data:{session}}=await sb.auth.getSession();
  if(!session)throw new Error('Logg inn for å bruke denne funksjonen.');
  const res=await fetch(SUPABASE_URL+'/functions/v1/game-api/'+path,{...options,headers:{apikey:PUBLISHABLE_KEY,Authorization:'Bearer '+session.access_token,'Content-Type':'application/json',...options.headers}});
  const j=await res.json().catch(()=>({}));if(!res.ok)throw Error(j.error||j.message||'Serverfeil '+res.status);return j;
}
export async function leaderboard(date){
 const {data,error}=await sb.from('daily_scores').select('display_name,score').eq('challenge_date',date).order('score',{ascending:false}).limit(50);
 if(error)throw Error(error.message);return data.map(x=>({name:x.display_name,score:x.score}));
}
export async function loadProgress(userId){
 const {data,error}=await sb.from('player_progress').select('save,revision').eq('user_id',userId).maybeSingle();
 if(error)throw Error(error.message);return data;
}
export async function writeProgress(userId,save,revision){
 if(revision===null){
   const {data,error}=await sb.from('player_progress').insert({user_id:userId,save,revision:1}).select('revision').single();
   if(error?.code==='23505')return null;if(error)throw Error(error.message);return data.revision;
 }
 const {data,error}=await sb.from('player_progress').update({save,revision:revision+1,updated_at:new Date().toISOString()}).eq('user_id',userId).eq('revision',revision).select('revision').maybeSingle();
 if(error)throw Error(error.message);return data?.revision??null;
}
