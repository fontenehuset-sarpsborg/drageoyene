import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import m from '../docs/development-center/evening/avl/engine.js';

const rules=Object.keys(m.rules);
const solve=settings=>{const e=m.experiment({...m.config,players:15,...settings});e.step();return e.result();};

test('1 000 faste og unikt navngitte genkombinasjoner',()=>{
  assert.equal(new Set(m.catalog.map(s=>s.name)).size,1000);
  for(const s of m.catalog) assert.equal(m.id(s.element,s.line,s.trait),s.index);
  assert.deepEqual([0,1,2,3].map(stage=>m.catalog.filter(s=>s.stage===stage).length),[10,90,90,810]);
});
test('Paret gir element fra A, linje fra B og høyst to ulike trekk',()=>{
  assert.deepEqual(m.offspring(123,456,'choice'),[153,156]);
  assert.deepEqual(m.offspring(456,123,'choice'),[426,423]);
  assert.deepEqual(m.offspring(123,453,'choice'),[153]);
  assert.deepEqual(m.offspring(123,456,'cycle',1),[156,153]);
  assert.deepEqual(m.offspring(123,456,'locked',1),[153]);
  assert.throws(()=>m.offspring(111,111,'choice'));
});
test('Uavhengig søk med alle par når nøyaktig samme arter som planen',()=>{
  for(const rule of rules) {
    const d=m.closure(rule);
    for(const s of m.catalog) {
      const depth=rule==='locked' && s.stage>1 ? -1 : s.stage===3 ? 2 : Math.min(1,s.stage);
      assert.equal(d[s.index],depth);
      assert.equal(!!m.recipe(s.index,rule),depth>0);
    }
  }
});
test('Spill gjennom alle oppskrifter, kontroller parhistorikk, dobbeltbruk og dubletter',()=>{
  for(const rule of rules) for(let nests=1;nests<=5;nests++){
    const p=m.plan(rule,nests), seen=new Set(Array.from({length:10},(_,i)=>m.starter(i)));
    const turns=new Map();
    let eggs=0;
    p.rounds.forEach(({group,duplicate},i)=>{
      assert.ok(group.length>0 && group.length<=nests);
      const parents=group.flatMap(({a,b})=>[a,b]);
      assert.equal(new Set(parents).size,parents.length);
      for(const parent of parents) assert.ok(seen.has(parent));
      for(const {index,a,b} of group){
        const pair=a*1000+b,turn=turns.get(pair)||0;
        const options=m.offspring(a,b,rule,turn);
        const actual=rule==='choice' ? options.find(n=>n===index) : options[0];
        if(!duplicate) assert.equal(actual,index);
        assert.equal(seen.has(actual),duplicate);
        seen.add(actual);turns.set(pair,turn+1);eggs++;
      }
      assert.equal(seen.size,p.counts[i+1]);
      assert.equal(eggs,p.eggs[i+1]);
    });
    assert.equal(seen.size,rule==='locked'?100:1000);
    assert.equal(eggs,rule==='cycle'?1800:rule==='locked'?90:990);
  }
});
test('Helgen starter lørdag og søndag, daglig starter neste dag, alle har felles oppstart',()=>{
  const c={...m.config,miss:0,days:14};
  const v=new Uint32Array(40);
  const hours=profile=>[...v.slice(0,m.visits(c,profile,0,v))];
  assert.deepEqual(hours('weekend'),[0,120,144,288,312]);
  assert.equal(hours('daily').length,15);assert.equal(hours('twice').length,29);
  assert.equal(hours('twice')[1],12);
});
test('Vekst, klekking og besøk respekteres for hvert eneste par',()=>{
  for(const rule of rules) for(const profile of Object.keys(m.profiles)) {
    const c={...m.config,days:3650,hatch:9,growth:320}, p=m.plan(rule,c.nests);
    const v=new Uint32Array(7500),times=new Uint32Array(2000);
    const end=m.runPlayer(c,p,v,m.visits(c,profile,10,v),times);
    const adults=new Map(m.catalog.filter(s=>!s.stage).map(s=>[s.index,0]));
    assert.equal(end,p.rounds.length);
    for(let i=0;i<end;i++) {
      assert.ok(times[i+1]-times[i]>=c.hatch);
      for(const {a,b,index} of p.rounds[i].group) {
        assert.ok(Math.max(adults.get(a),adults.get(b))+c.hatch<=times[i+1]);
        if(!p.rounds[i].duplicate) adults.set(index,times[i+1]+c.growth);
      }
    }
  }
});
test('Fasit uten fravær, ett reir og døgnlange egg',()=>{
  const rows=solve({players:1,nests:1,miss:0,hatch:24,growth:72}).rows.filter(r=>r.profile==='daily');
  assert.deepEqual(rows.map(r=>r.medianDay),[990,1800,993,null]);
  assert.deepEqual(rows.map(r=>r.medianCount),[1000,1000,1000,100]);
});
test('Mål som ikke nås har ingen oppdiktet sluttid',()=>{
  for(const r of solve({miss:100}).rows) {
    assert.equal(r.medianCount,10);assert.equal(r.success,0);
    assert.deepEqual(r.milestones.at(-1).days,[null,null,null]);
  }
  assert.equal(m.quantile([0,4,1],10,.5),2);
  assert.equal(m.quantile([0,4,1],10,.9),null);
  assert.deepEqual(m.interval(0,50)[0],0);
  assert.deepEqual(m.interval(50,50)[1],1);
});
test('Samme frø gir samme resultat også i små blokker, ulikt frø endrer forløpene',()=>{
  const e=m.experiment({...m.config,players:15});
  assert.throws(()=>e.result());
  while(e.step(4)<1) {}
  assert.deepEqual(e.result(),solve({}));
  assert.notDeepEqual(e.result().rows,solve({seed:11}).rows);
});
test('Ugyldige parametre stoppes, alle fordelinger er ordnet og monotone',()=>{
  for(const bad of [{days:0},{nests:0},{hatch:0},{miss:-1},{seed:1.5},{players:0}]) assert.throws(()=>solve(bad));
  for(const r of solve({}).rows) {
    let before=[-1,0,0,0];
    for(const row of r.series) {
      assert.ok(row.every((x,i)=>x>=before[i]));
      assert.ok(row[1]<=row[2] && row[2]<=row[3] && row[3]<=r.reachable);
      before=row;
    }
    assert.equal(before[0],m.config.days);
  }
});

test('Alle standardtall kan gjenskapes fra 105 000 syntetiske spillere', () => {
  const sim = m.experiment();
  sim.step();
  const batch = sim.result();
  assert.equal(batch.total, 105000);
  assert.equal(batch.rows.length, 12);
  const source = new URL('../docs/development-center/evening/avl/results.js', import.meta.url);
  assert.equal(readFileSync(source, 'utf8').trim(), 'window.AvlBatch = ' + JSON.stringify(batch) + ';');
});
