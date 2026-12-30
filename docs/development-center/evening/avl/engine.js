// The same deterministic model runs in the browser and in the Node batch.
(function (root) {
  'use strict';
  const config = Object.freeze({players:35000, days:1825, hatch:18, growth:72, nests:3, miss:15, seed:20261230});
  const profiles = {
    weekend: 'Helg', daily: 'Daglig', twice: 'Morgen og kveld'
  };
  const rules = {
    choice: 'Velg trekk', cycle: 'På omgang', planned: 'På omgang · planlagt', locked: 'Låst arv'
  };
  const elements = 'Ember Tide Stone Gale Frost Bloom Storm Glow Shade Mist'.split(' ');
  const lines = 'wing crest fin scale fang stride claw horn tail back'.split(' ');
  const traits = 'Dapple Ring Stripe Star Speckle Swirl Spot Blaze Freckle Ripple'.split(' ');
  const id = (element,line,trait) => element*100 + line*10 + trait;
  const catalog = Array.from({length:1000},(_,index)=>{
    const element = Math.floor(index/100), line = Math.floor(index/10)%10, trait = index%10;
    const stage = element===line && line===trait ? 0 : trait===element ? 1 : trait===line ? 2 : 3;
    return {index, element, line, trait, stage, name:elements[element]+lines[line]+' '+traits[trait]};
  });
  const starter = n => id(n,n,n);
  // Ordered parental roles. A contributes element, B body line, either contributes a marking.
  function offspring(a,b,rule,turn=0) {
    const A=catalog[a], B=catalog[b];
    if(!A || !B || a===b || !Object.hasOwn(rules,rule)) throw Error('Velg to ulike foreldre og en regel.');
    const fromA=id(A.element,B.line,A.trait), fromB=id(A.element,B.line,B.trait);
    if (rule==='locked' || fromA===fromB) return [fromA];
    if(rule==='choice') return [fromA,fromB];
    return turn%2===0 ? [fromA,fromB] : [fromB,fromA];
  }
  function recipe(index,rule) {
    const {element:e,line:l,trait:t,stage}=catalog[index];
    if (stage===0 || rule==='locked' && stage>1) return null;
    let a=starter(e), b=starter(l);
    if(stage===3) {
      if (rule==='planned') a=id(e,t,t);
      else b=id(t,l,t);
    }
    const options=offspring(a,b,rule,stage===2 ? 1 : 0);
    return {index, a,b, options, attempts: rule==='cycle' && stage===3 ? 2 : 1};
  }
  // Least fixed point of all matings. Independent of the collection plan.
  function closure(rule) {
    if(!Object.hasOwn(rules,rule)) throw Error('Ukjent regel');
    const depth=catalog.map(s=>s.stage===0 ? 0 : -1);
    let frontier=0;
    while(true) {
      let changes=0;
      const known=catalog.filter(s=>depth[s.index]>=0);
      for(const a of known) for(const b of known) {
        if(a===b || Math.max(depth[a.index],depth[b.index])!==frontier) continue;
        const adopt=trait=>{
          const child=id(a.element,b.line,trait);
          if(depth[child]===-1) {depth[child]=frontier+1;changes++;}
        };
        adopt(a.trait);
        if(rule!=='locked') adopt(b.trait);
      }
      if(!changes || !depth.includes(-1)) break;
      frontier++;
    }
    return depth;
  }
  // Each batch is a matching, so a parent can only occupy one nest at a time.
  // Cyclic ordering spreads the requests across families.
  function batches(items,nests) {
    const remaining=items.slice(), groups=[];
    while(remaining.length) {
      const busy=new Set(), group=[];
      for(let i=0;i<remaining.length && group.length<nests;) {
        const item=remaining[i];
        if(busy.has(item.a) || busy.has(item.b)) {i++;continue;}
        group.push(item);busy.add(item.a);busy.add(item.b);remaining.splice(i,1);
      }
      groups.push(group);
    }
    return groups;
  }
  function plan(rule,nests) {
    if(!Number.isInteger(nests)||nests<1||nests>5) throw Error('Antall reir må være 1–5.');
    const stages=[[],[],[],[]], rounds=[], ends=[0], counts=[10], eggs=[0];
    for(let t=0;t<10;t++) for(let offset=0;offset<10;offset++) for(let e=0;e<10;e++) {
      const n=id(e,(e+offset)%10,t), r=recipe(n,rule);
      if(r) stages[catalog[n].stage].push(r);
    }
    function add(group,duplicate) {
      rounds.push({group,duplicate});
      counts.push(counts.at(-1)+(duplicate ? 0 : group.length));
      eggs.push(eggs.at(-1)+group.length);
    }
    for(let i=1;i<=3;i++){
      for(const group of batches(stages[i],nests)){
        if(group[0].attempts===2) add(group,true);
        add(group,false);
      }
      ends.push(rounds.length);
    }
    return {rule, rounds, ends, counts, eggs, gate:ends[rule==='planned'?2:1]};
  }
  function validate(c) {
    for(const [key,lo,hi] of [['players',1,100000],['days',1,3650],['hatch',1,504],['growth',0,504],
      ['nests',1,5],['miss',0,100],['seed',0,4294967295]]) {
      if(!Number.isInteger(c[key]) || c[key]<lo || c[key]>hi) throw Error('Ugyldig verdi for '+key);
    }
  }
  function random(seed) {
    return () => {
      seed=(seed+0x6D2B79F5)>>>0;
      let t=Math.imul(seed^seed>>>15,1|seed);
      t^=t+Math.imul(t^t>>>7,61|t);
      return ((t^t>>>14)>>>0)/4294967296;
    };
  }
  // Hour zero is onboarding on Monday. Each possible subsequent visit can be missed.
  function visits(c,profile,player,buffer) {
    const rand=random((c.seed+Math.imul(0x9e3779b9,player+1)+Math.imul(0x85ebca6b,
      Object.keys(profiles).indexOf(profile)))>>>0);
    const weekend=profile==='weekend', step=profile==='twice'?12:24;
    let size=1;
    buffer[0]=0;
    for(let h=weekend ? 120:step;h<=24*c.days;h+=weekend && h%168===144 ? 144:step) {
      if(rand()*100>=c.miss) buffer[size++]=h;
    }
    return size;
  }
  function runPlayer(c,p,visits,size,times) {
    let round=0,ready=c.hatch,grown=0;
    times[0]=0;
    for(let i=1;i<size && round<p.rounds.length;i++) {
      const hour=visits[i];
      if(hour<ready) continue;
      if(round===p.ends[2] && hour<grown) continue;
      if(round===p.ends[2] && ready===0) {
        ready=hour+c.hatch;
        continue;
      }
      times[++round]=hour;
      if(round===p.gate) grown=hour+c.growth;
      ready=round===p.ends[2] && hour<grown ? 0 : hour+c.hatch;
    }
    return round;
  }
  const goals=[25,100,190,250,500,750,900,1000];
  function quantile(hist,n,q) {
    let remaining=Math.ceil(n*q);
    for(let i=0;i<hist.length;i++) if((remaining-=hist[i])<=0) return i;
    return null; // Does not impute a day beyond the observation window.
  }
  function interval(k,n) {
    const z=1.959963984540054, p=k/n, factor=1+z*z/n;
    const center=(p+z*z/(2*n))/factor, span=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/factor;
    return [k===0?0:center-span,k===n?1:center+span];
  }
  function accumulator(c,p,profile) {
    const milestones=goals.map(goal=>({goal,round:p.counts.findIndex(n=>n>=goal), hits:0, hist:new Uint32Array(c.days+1)}));
    const days=[0,7,14];
    for(let day=30;day<c.days;day+=30)days.push(day);
    for(let year=1;year*365<c.days;year++) days.push(year*365);
    const points=[...new Set([...days.filter(d=>d<c.days),c.days])].sort((a,b)=>a-b)
      .map(day=>({day,hist:new Uint32Array(1001)}));
    const times=new Uint32Array(p.counts.length);
    function sample(visits,size) {
      const last=runPlayer(c,p,visits,size,times);
      for(let i=0;i<milestones.length;i++) {
        const m=milestones[i];
        if(m.round<0 || m.round>last) break;
        m.hist[Math.ceil(times[m.round]/24)]++;
        m.hits++;
      }
      let round=0;
      for(let i=0;i<points.length;i++) {
        const point=points[i];
        while(round<last && times[round+1]<=point.day*24) round++;
        point.hist[p.counts[round]]++;
      }
    }
    function finish(){
      const summary=hist=>[.1,.5,.9].map(q=>quantile(hist,c.players,q));
      const milestonesOut=milestones.map(({goal,hist,hits})=>({
        goal,hits,days:summary(hist),interval:interval(hits,c.players)
      }));
      const series=points.map(({day,hist})=>[day,...summary(hist)]);
      const reachable=p.counts.at(-1), eggs=p.eggs.at(-1);
      return {profile,rule:p.rule,reachable,eggs,duplicates:eggs-reachable+10,rounds:p.rounds.length,
        medianDay:milestonesOut.at(-1).days[1],success:milestonesOut.at(-1).hits/c.players,
        medianCount:series.at(-1)[2],series,milestones:milestonesOut};
    }
    return {sample,finish};
  }
  // Blocks allow the browser UI to run on file:// without workers or requests.
  function experiment(settings=config) {
    const c={...settings};
    validate(c);
    const plans=Object.keys(rules).map(rule=>plan(rule,c.nests));
    const buffer=new Uint32Array(c.days*2+2);
    const groups=Object.keys(profiles).map(profile=>({profile,stats:plans.map(p=>accumulator(c,p,profile))}));
    const total=c.players*groups.length;
    let done=0;
    return {
      step(limit=total) {
        const end=Math.min(total,done+limit);
        for(;done<end;done++) {
          const {profile,stats}=groups[Math.floor(done/c.players)];
          const size=visits(c,profile,done%c.players,buffer);
          for(let i=0;i<stats.length;i++) stats[i].sample(buffer,size);
        }
        return done/total;
      },
      result(){
        if(done!==total) throw Error('Kjør hele forsøket først.');
        return {version:1,config:c,total,rows:groups.flatMap(group=>group.stats.map(s=>s.finish()))};
      }
    };
  }
  const model={config,profiles,rules,catalog,starter,id,elements,lines,traits,offspring,recipe,closure,plan,
    experiment,validate,visits,runPlayer,quantile,interval,goals};
  if(typeof module!=='undefined') module.exports=model;
  else root.Avl=model;
})(globalThis);
