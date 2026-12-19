// Run the real Edge handler with a transient room store. No secrets or network.
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {BALANCE as server} from '../supabase/functions/duel/game.mjs'
import {BALANCE as client, DAILY_TEAM} from '../docs/game.mjs'

const source=await build({
  entryPoints:['supabase/functions/duel/index.ts'],bundle:true,write:false,format:'cjs',platform:'node',
  plugins:[{name:'local-store',setup(b){
    b.onResolve({filter:/^npm:@supabase\/supabase-js/},()=>({path:'sdk',namespace:'memory'}))
    b.onLoad({filter:/.*/,namespace:'memory'},()=>({contents:'export const createClient = () => db'}))
  }}]
})
function localDuel(){
  const rooms=new Map()
  const db={from(){
    const filters={}
    let patch
    return {
      delete(){return this},lt(){return this},gt(){return this},select(){return this},
      eq(k,v){filters[k]=v;return this},
      insert(row){rooms.set(row.code,structuredClone({...row,rev:0}));return {}},
      update(change){patch=change;return this},
      maybeSingle(){
        const row=rooms.get(filters.code)
        if(!row||('rev' in filters && row.rev!==filters.rev))return {data:null}
        if(patch)Object.assign(row,patch)
        return {data:structuredClone(row)}
      }
    }
  }}
  let handler
  const Deno={env:{get:()=>''},serve:fn=>{handler=fn}}
  new Function('Deno','db',source.outputFiles[0].text)(Deno,db)
  return async (op,key,details={},status=200)=>{
    const reply=await handler(new Request('http://localhost/duel',{method:'POST',
      body:JSON.stringify({op,key,team:DAILY_TEAM,...details})}))
    const payload=await reply.json()
    assert.equal(reply.status,status,op+' '+JSON.stringify(payload.error))
    return payload
  }
}

test('Duel keeps the same rules for a host and guest and rejects stale moves',async()=>{
  const duel=localDuel(),host=crypto.randomUUID(),guest=crypto.randomUUID()
  const {code,state}=await duel('new',host)
  assert.match(code,/^[A-F0-9]{8}$/)
  assert.equal(state.teams.length,1)
  const joined=await duel('join',guest,{code,team:['star','jade','sunroot']})
  assert.equal(joined.me,1)
  assert.ok(joined.state.teams.flat().every(d=>d.hp===server.duelHp))
  const move={type:'attack'}
  await duel('play',guest,{code,rev:joined.rev,move},400)
  const turn=await duel('play',host,{code,rev:joined.rev,move})
  assert.ok(turn.state.teams[1][0].hp<server.duelHp)
  await duel('play',guest,{code,rev:joined.rev,move},400)
  const guard=await duel('play',guest,{code,rev:turn.rev,move:{type:'guard'}})
  assert.equal(guard.state.turn,2)
  assert.ok(guard.state.teams[1][0].shield)
  await duel('leave',guest,{code})
  const read=await duel('read',host,{code})
  assert.equal(read.state.winner,0)
  await duel('play',host,{code,rev:read.rev,move},400)
})

test('Duel reaches a draw at the published turn limit when both players shield',async()=>{
  assert.equal(server.duelLimit,client.duelLimit)
  const duel=localDuel(),keys=[crypto.randomUUID(),crypto.randomUUID()]
  const {code}=await duel('new',keys[0])
  let room=await duel('join',keys[1],{code})
  for(let i=0;i<client.duelLimit;i++){
    assert.equal(room.state.winner,null)
    room=await duel('play',keys[i%2],{code,rev:room.rev,move:{type:'guard'}})
  }
  assert.equal(room.state.winner,2)
})
