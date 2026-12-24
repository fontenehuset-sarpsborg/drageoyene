// A quick machine check of one version. It says whether the fight works, not
// whether it is good. Runs in the portal and in Node.
import {measure} from './engine.mjs'
import {readConfig} from './config.mjs'
const percent=n=>Math.round(n*100)+' %'
export async function selfTest(v){
  const r=await measure(v.mechanic,60),limit=readConfig(v.mechanic).rules.maxTurns,ok=r.long<=limit&&r.wins+r.losses+r.draws===60&&r.wins+r.losses>0
  return {ok,text:'120 automatiske kamper. '+(ok?'Alle ble ferdige.':'Noen ble ikke ferdige slik de skal.')+' Vant '+percent(r.wins/60)+' med eget lag, '+percent(r.anyWins/60)+' med tilfeldige lag.'}
}
