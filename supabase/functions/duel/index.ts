import {createClient} from 'npm:@supabase/supabase-js@2.120.1';
import {BALANCE as B,dragon,multiplier} from './game.mjs';
const db=createClient(Deno.env.get('SUPABASE_URL')!,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const rooms=()=>db.from('island_duels');
const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'apikey,content-type,authorization','Access-Control-Allow-Methods':'POST,OPTIONS','Cache-Control':'no-store'};
const send=(body:any,status=200)=>Response.json(body,{headers,status});
const fail=(error:string)=>send({error},400);
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{headers});
 try{
 const {key,code,op,team,rev,move}=await req.json();
 if(typeof key!=='string'||! /^[a-f0-9-]{36}$/.test(key))return fail('Ugyldig spiller');
 if(['new','join'].includes(op)&&(!Array.isArray(team)||team.length!==3||new Set(team).size!==3||team.some(id=>!dragon(id))))return fail('Velg tre drager');
 const squad=()=>team.map((id:string)=>({id,hp:B.duelHp,max:B.duelHp,focus:0,shield:false}));
 if(op==='new'){
 await rooms().delete().lt('expires',new Date().toISOString());
 const code=crypto.randomUUID().slice(0,8).toUpperCase(),state={teams:[squad()],active:[0,0],turn:0,winner:null,last:null};
 const {error}=await rooms().insert({code,host:key,state});if(error)return fail('Kunne ikke lage rom');
 return send({code,state,rev:0,me:0});
 }
 if(!/^[A-F0-9]{8}$/.test(code))return fail('Sjekk romkoden');
 const {data:r}=await rooms().select('*').eq('code',code).gt('expires',new Date().toISOString()).maybeSingle();
 if(!r)return fail('Rommet finnes ikke eller har utløpt');
 const s=r.state;
 let me=key===r.host?0:key===r.guest?1:-1;
 if(op==='join'&&me<0&&!r.guest){r.guest=key;me=1;s.teams.push(squad())}
 else if(me<0)return fail('Rommet er opptatt');
 else if(op==='read'||op==='join')return send({code,state:s,rev:r.rev,me});
 else if(op==='leave'&&s.winner===null)s.winner=1-me;
 else {
 if(op!=='play'||rev!==r.rev||s.winner!==null||s.teams.length!==2||s.turn%2!==me)return fail('Vent på din tur');
 const other=1-me,a=s.teams[me][s.active[me]],b=s.teams[other][s.active[other]];
 let hit=0;a.shield=false;
 if(move.type==='switch'&&Number.isInteger(move.index)&&move.index!==s.active[me]&&s.teams[me][move.index]?.hp>0)s.active[me]=move.index;
 else if(move.type==='guard'){a.shield=true;a.focus=Math.min(B.focusMax,a.focus+1)}
 else if(move.type==='attack'||(move.type==='skill'&&a.focus>=B.skillCost)){
 const power=move.type==='skill';a.focus=power?a.focus-B.skillCost:Math.min(B.focusMax,a.focus+1);
 hit=Math.round(B.duelAtk*multiplier(dragon(a.id).element,dragon(b.id).element)*(power?B.skillMultiplier:1)*(b.shield?B.guardReduction:1));
 b.hp=Math.max(0,b.hp-hit);
 if(!b.hp){let i=s.teams[other].findIndex((x:any)=>x.hp>0);if(i<0)s.winner=me;else s.active[other]=i}
 }else return fail('Ugyldig trekk');
 s.last={me,hit,type:move.type};s.turn++;
 if(s.turn>=B.duelLimit&&s.winner===null){const totals=s.teams.map((t:any[])=>t.reduce((a,x)=>a+x.hp,0));s.winner=totals[0]===totals[1]?2:Number(totals[1]>totals[0])}
 }
 const {data}=await rooms().update({state:s,guest:r.guest,rev:r.rev+1}).eq('code',code).eq('rev',r.rev).select('rev').maybeSingle();
 if(!data)return fail('Rommet ble oppdatert. Prøv igjen');
 return send({code,state:s,rev:data.rev,me});
 }catch{return fail('Ugyldig forespørsel')}
});
