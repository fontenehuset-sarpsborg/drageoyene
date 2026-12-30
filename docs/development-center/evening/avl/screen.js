(() => {
'use strict';
const M=window.Avl, $=id=>document.getElementById(id);
const fmt=n=>new Intl.NumberFormat('nb-NO',{useGrouping:'always'}).format(n);
const pct=(p,precision=1)=>new Intl.NumberFormat('nb-NO',{style:'percent',maximumFractionDigits:precision}).format(p);
const asDay=d=>d===null?'–':fmt(d);
const label=n=>'#'+String(n+1).padStart(4,'0');
const name=n=>M.catalog[n].name;
const full=n=>name(n)+' '+label(n);
const entries=Object.entries;
const colors={daily:'#79dfc0',weekend:'#ffbc70',twice:'#b9a6f7'};
const mechanics={
  choice:'Du velger ett av foreldrenes trekk før hvert egg. Samme par kan gi opptil to arter.',
  cycle:'Hvert par gir først A sitt trekk, så B sitt. I siste gruppe må vi ofte vente på B sitt trekk.',
  planned:'Samme veksling. Velg i stedet foreldre som gir ønsket trekk fra A i siste gruppe.',
  locked:'Kontrollforsøk med ett utfall. A gir alltid både element og trekk, så mange arter blir umulige.'
};
const sliders=[
  ['nests','Reir',1,5,1,''],
  ['hatch','Klekketid',1,72,1,' t'],
  ['growth','Vekst til voksen',0,504,12,' t'],
  ['miss','Tapte besøk',0,90,5,' %']
];
let batch=window.AvlBatch,profile='daily',rule='choice',cursorDay=365,serial=0;
const defaultTarget=256;
let target=defaultTarget, turn=0;

function el(tag,attrs={},...children) {
  const node=document.createElement(tag);
  for(const [key,value] of entries(attrs)) node.setAttribute(key,value);
  node.append(...children);
  return node;
}
const bold=text=>el('strong',{},text);
const hint=text=>el('p',{class:'hint'},text);
const button=(title,attrs)=>el('button',{type:'button',...attrs},title);
function options(id,data) {
  for(const [value,title] of entries(data)) $(id).append(el('option',{value},title));
}
for(const id of ['rule','routeRule']) options(id,M.rules);
for(const key of ['element','line','trait']){
  options(key,M[key+'s']);
  $(key).value=String(M.catalog[target][key]);
}
for(const [profile,title] of entries(M.profiles)){
  const tab=button(title,{'data-profile':profile});
  tab.style.setProperty('--profile',colors[profile]);
  $('profiles').append(tab);
}
for(const [id,title,min,max,step] of sliders){
  $('sliders').append(el('div',{class:'range'},
    el('div',{},el('label',{for:id},title),el('output',{for:id,id:'o'+id})),
    el('input',{id,type:'range',min,max,step})));
}
function setControls(c) {
  for(const [id] of sliders) $(id).value=c[id];
  $('years').value=c.days/365;
  $('players').value=c.players;
  $('seed').value=c.seed;
  reflect();
}
function reflect(){
  for(const [key,,,,,unit] of sliders) $('o'+key).textContent=$(key).value+unit;
}
function getConfig(){
  const c={...M.config,players:+$('players').value,days:365*$('years').value,seed:+$('seed').value};
  for(const [id] of sliders)c[id]=+$(id).value;
  return c;
}
function note(msg='',changed=false){
  $('status').textContent=msg || fmt(batch.total)+' simulerte spillere · '+batch.config.days/365+' år · frø '+batch.config.seed;
  $('status').classList.toggle('changed',changed);
}
function cancel(){
  serial++;
  $('run').disabled=false;
  $('run').textContent='Kjør forsøk';
}
$('settings').addEventListener('input',()=>{
  cancel();
  reflect();
  if(JSON.stringify(getConfig())!==JSON.stringify(batch.config) || !$('seed').validity.valid)
    note('Endret oppsett. Kjør forsøket for å oppdatere tallene.',true);
  else note();
});
$('seed').addEventListener('keydown',event=>{
  if(event.key==='Enter') $('run').click();
});
$('run').addEventListener('click',()=>{
  if(!$('seed').validity.valid) {
    $('seed').closest('details').open=true;
    $('seed').reportValidity();
    return;
  }
  cancel();
  const task=serial;
  const c=getConfig();
  const sim=M.experiment(c);
  $('run').disabled=true;
  note('Regner på alle avlsplanene …');
  function advance() {
    if(task!==serial)return;
    // Yield to taps and repaint even on a slow phone.
    const until=performance.now()+12;
    let progress;
    do progress=sim.step(100); while(progress<1 && performance.now()<until);
    $('run').textContent=pct(progress,0);
    if(progress<1) setTimeout(advance,0);
    else{
      batch=sim.result();cancel();note();render();
    }
  }
  setTimeout(advance,0);
});
$('reset').onclick=()=>{
  cancel();
  batch=window.AvlBatch;
  profile='daily';rule='choice';cursorDay=365;
  for(const key of ['element','line','trait'])$(key).value=M.catalog[defaultTarget][key];
  setControls(batch.config);note();render();route();loadPair();
};
$('save').onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(batch,null,2)],{type:'application/json'}));
  const link=document.createElement('a');
  link.href=url;link.download='avlsforsok-'+batch.config.seed+'.json';document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),3000);
};
const row=(r=rule,p=profile)=>batch.rows.find(item=>item.rule===r && item.profile===p);
function setRule(value) {
  rule=value;
  render();route();loadPair();
}
$('rule').onchange=e=>setRule(e.target.value);
$('routeRule').onchange=e=>setRule(e.target.value);
$('profiles').onclick=e=>{
  const button=e.target.closest('button[data-profile]');
  if(button){profile=button.dataset.profile;render();}
};
$('comparisons').onclick=e=>{
  const button=e.target.closest('button[data-rule]');
  if(button){
    setRule(button.dataset.rule);
    $('comparisons').querySelector('[aria-pressed=true]').focus({preventScroll:true});
  }
};

function vector(tag,attrs={},text) {
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of entries(attrs)) node.setAttribute(key,value);
  if(text!==undefined) node.textContent=text;
  return node;
}
let axes;
function plot(){
  const width=Math.max(250,$('plot').clientWidth),height=width<420?208:228;
  const start=42,end=width-22,top=12,bottom=height-28;
  const max=batch.config.days,x=d=>start+(end-start)*d/max, y=n=>bottom-(bottom-top)*n/1000;
  axes={x,y,start,end,top,bottom,max};
  const txt=(x,y,words,anchor='middle')=>vector('text',{
    x,y,'font-size':12,fill:'#b2c4ce','text-anchor':anchor
  },words);
  const svg=vector('svg',{role:'img',viewBox:'0 0 '+width+' '+height,
    'aria-label':'Median antall arter over tid for de tre besøksrytmene. Se tall i tabellen under.'});
  for(let n=0;n<=1000;n+=250) {
    svg.append(txt(start-8,y(n)+4,fmt(n),'end'),
      vector('line',{x1:start,x2:end,y1:y(n),y2:y(n),stroke:'#38536a'}));
  }
  const divisions=max===365 ? 4 : Math.min(max/365,5);
  for(let i=0;i<=divisions;i++) {
    const day=max*i/divisions;
    svg.append(txt(x(day),height-6,i===0?'Start':max===365?i*3+' md.':day/365+' år'));
  }
  const points=(series,col)=>series.map(p=>x(p[0])+','+y(p[col])).join(' ');
  const s=row().series;
  svg.append(vector('polygon',{points:points(s,1)+' '+points(s.slice().reverse(),3),fill:colors[profile],opacity:.25}));
  for(const p of [...Object.keys(M.profiles).filter(p=>p!==profile),profile]){
    const dashes=p===profile?'none':p==='weekend'?'8 5':'3 5';
    svg.append(vector('polyline',{
      points:points(row(rule,p).series,2),fill:'none',stroke:colors[p],
      'stroke-width':p===profile?3:2,'stroke-dasharray':dashes,'stroke-linejoin':'round','stroke-linecap':'round'
    }));
  }
  svg.append(vector('g',{id:'marker'}));
  $('plot').replaceChildren(svg);
  $('cursor').max=s.length-1;
  showDay(cursorDay);
}
function showDay(day){
  const s=row().series;
  const pos=s.reduce((best,p,i)=>Math.abs(p[0]-day)<Math.abs(s[best][0]-day)?i:best,0);
  const [d,lo,median,hi]=s[pos];
  cursorDay=d;$('cursor').value=pos;
  $('day').textContent='Dag '+fmt(d);
  $('sample').textContent=fmt(median)+' arter'+(lo===hi?'':' · '+fmt(lo)+'–'+fmt(hi));
  $('cursor').setAttribute('aria-valuetext',$('day').textContent+', '+$('sample').textContent);
  const {x,y,top,bottom}=axes;
  $('marker').replaceChildren(
    vector('line',{x1:x(d),x2:x(d),y1:top,y2:bottom,stroke:'#91a7b6','stroke-dasharray':'3 4'}),
    vector('circle',{cx:x(d),cy:y(median),r:5,fill:colors[profile],stroke:'#0b1520','stroke-width':2})
  );
}
$('cursor').oninput=e=>showDay(row().series[e.target.value][0]);
function track(event) {
  const {start,end,max}=axes;
  const bounds=$('plot').getBoundingClientRect();
  const local=(event.clientX-bounds.left)*$('plot').firstChild.viewBox.baseVal.width/bounds.width;
  showDay((local-start)/(end-start)*max);
}
$('plot').onclick=track;
$('plot').onpointermove=track;
window.addEventListener('resize',plot);
function table(headers,rows){
  const head=el('tr',{},...headers.map(text=>el('th',{scope:'col'},text)));
  return el('table',{},el('thead',{},head),el('tbody',{},...rows));
}
function comparisons(){
  const c=batch.config, selected=row(), simple=row('cycle'), planned=row('planned');
  const gain=simple.medianDay-planned.medianDay;
  const finding=$('finding');
  finding.replaceChildren(bold(M.profiles[profile]),' · ');
  if(simple.medianDay!==null && planned.medianDay!==null && gain>0) {
    finding.append('Med trekk på omgang forkorter planlagt foreldrevalg medianen med ',bold(fmt(gain)+' dager'),'.');
  } else {
    finding.append('Med trekk på omgang er medianen etter '+c.days/365+' år ',bold(fmt(simple.medianCount)+' arter'),
      ' med vanlig plan og ',bold(fmt(planned.medianCount)),' med planlagt foreldrevalg.');
  }
  finding.append(' Samme arveregel, '+fmt(simple.duplicates-planned.duplicates)+' færre dubletter i hele planen.');
  $('conditions').textContent=fmt(c.players)+' spillere per gruppe · '+c.nests+' reir · '+c.hatch+' t klekking · '+c.growth+' t vekst · '+c.miss+' % forventet fravær';
  const headers=['Avlsplan','Nåbare','Dubletter','Helg','Daglig','To om dagen','Ved slutt'];
  const groups=Object.keys(M.profiles);
  $('comparisons').replaceChildren(table(headers,entries(M.rules).map(([key,title])=>{
    const r=row(key);
    const values=[fmt(r.reachable),fmt(r.duplicates),...groups.map(p=>asDay(row(key,p).medianDay)),fmt(r.medianCount)];
    return el('tr',{class:key===rule?'selected':''},
      el('th',{scope:'row'},button(title,{'aria-pressed':key===rule,'data-rule':key})),
      ...values.map((v,i)=>el('td',{'data-label':headers[i+1],class:i===2+groups.indexOf(profile)?'selected':v==='–'?'muted':''},v)));
  })));
  $('tableHelp').textContent='Velg en rad. Besøkskolonnene viser median i dager til 1 000 arter. Strek betyr at under halvparten kom i mål. «Ved slutt» viser median antall arter for valgt gruppe etter '+c.days/365+' år. Dubletter gjelder hele planen, også egg etter fristen.';
  $('advance').textContent='Delmål og usikkerhet · '+M.profiles[profile]+' · '+M.rules[rule];
  const milestones=['Arter','P10, dag','Median','P90, dag','Nådde målet','95 % intervall'];
  $('milestones').replaceChildren(table(milestones,selected.milestones.map(m=>{
    const values=[...m.days.map(asDay),fmt(m.hits)+' · '+pct(m.hits/c.players,2),m.interval.map(x=>pct(x,3)).join(' – ')];
    return el('tr',{},el('th',{scope:'row'},fmt(m.goal)),
      ...values.map((v,i)=>el('td',{'data-label':milestones[i+1]},v)));
  })));
}
function render(){
  const r=row(), c=batch.config;
  document.documentElement.style.setProperty('--active',colors[profile]);
  $('activeRule').textContent=M.rules[rule];
  $('mechanic').textContent=mechanics[rule];
  $('rule').value=$('routeRule').value=rule;
  for(const b of $('profiles').children)b.setAttribute('aria-pressed',b.dataset.profile===profile);
  if(r.medianDay===null) {
    $('headline').replaceChildren(bold(fmt(r.medianCount)+' arter'),' etter '+c.days/365+' år i median');
  } else {
    $('headline').replaceChildren('Halvparten har alle etter ',bold(fmt(r.medianDay)+' dager'));
  }
  const [lo,,hi]=r.milestones.at(-1).days;
  $('spread').textContent=(r.reachable<1000?'900 arter er låst.':hi===null?
    'Færre enn 90 % ble ferdige.':'De midterste 80 % bruker '+fmt(lo)+'–'+fmt(hi)+' dager.')+
    ' '+pct(r.success,2)+' nådde alle på '+c.days/365+' år.';
  plot();comparisons();
}

function route(){
  target=M.id(+$('element').value,+$('line').value,+$('trait').value);
  $('target').textContent=label(target);
  const r=M.recipe(target,rule);
  $('loadPair').hidden=!r;
  $('route').replaceChildren(bold(name(target)));
  if(!r){
    $('route').append(M.catalog[target].stage===0?
      ' er en av de ti voksne ved start.':' er sperret. Med låst arv kan element og trekk aldri få ulike sifre.');
  } else {
    const steps=el('ol');
    function add(index) {
      const s=M.catalog[index];
      if(!s.stage) return;
      const item=M.recipe(index,rule);
      add(item.a);add(item.b);
      const count=s.stage===2 && rule!=='choice' ? 2 : item.attempts;
      const prior=count===2 ? 'Først '+name(M.offspring(item.a,item.b,rule)[0])+', så ' : '';
      steps.append(el('li',{},full(item.a)+' × '+full(item.b),el('br'),prior,bold(full(index))));
    }
    add(target);
    $('route').append(' fra startartenes gener',steps,
      hint((steps.childElementCount>1?'Den første nye arten må bli voksen før neste par. ':'')+
      (rule==='choice'?'Velg trekket i navnet på ønsket art.':'Begynn med de oppgitte parene uten tidligere egg.')));
  }
  const depths=M.closure(rule);
  const counts=[0,1,2,-1].map(d=>depths.filter(v=>v===d).length);
  $('reachable').textContent=fmt(1000-counts[3])+' av 1 000';
  $('depth').replaceChildren();
  counts.forEach((n,i)=>{
    if(!n) return;
    const part=el('span');
    part.style.flex=String(n);
    part.style.background=['#f6f3e8','#b9a6f7','#79dfc0','#ffbc70'][i];
    $('depth').append(part);
  });
  $('proofText').replaceChildren(bold(counts[0]+' ved start'),' · '+counts[1]+' fra startpar · '+counts[2]+' med én ny forelder · '+counts[3]+' sperret. '+
    'Et eget søk prøver alle ordnede par til ingen ny art dukker opp. '+
    (counts[3]?'Med låst arv følger trekket alltid elementet.':'Ingen oppskrift krever flaks. Noen par trenger to egg i riktig rekkefølge.')+
    ' Dette måler slektsledd, uavhengig av ventetid.');
}
function loadPair(){
  const r=M.recipe(target,rule);
  $('left').value=(r?r.a:0)+1;$('right').value=(r?r.b:111)+1;
  preview();
}
function preview(reset=true){
  if(reset)turn=0;
  const a=+$('left').value-1,b=+$('right').value-1;
  $('egg').replaceChildren();
  if(!$('left').validity.valid || !$('right').validity.valid || a===b){
    $('preview').replaceChildren(el('p',{class:'warn'},'Velg to ulike artsnumre fra 1 til 1 000.'));
    return;
  }
  const A=M.catalog[a],B=M.catalog[b];
  if(rule==='locked' && (A.element!==A.trait || B.element!==B.trait)){
    $('preview').replaceChildren(el('p',{class:'warn'},'En av foreldrene er selv sperret med låst arv. Prøv nr. 1 og 112.'));
    return;
  }
  const outcomes=M.offspring(a,b,rule,turn), isChoice=rule==='choice';
  const choices=isChoice ? outcomes : outcomes.slice(0,1);
  $('preview').replaceChildren(el('p',{},bold('A'),' · '+name(a),el('br'),bold('B'),' · '+name(b)),
    hint(M.rules[rule]+' · '+(isChoice?'Velg utfall før egget legges.':outcomes.length>1?
      'Neste blir '+name(outcomes[0])+', deretter '+name(outcomes[1])+'.':'Ett mulig utfall.')));
  for(const n of choices){
    const lay=button(isChoice?'Velg '+name(n):'Legg egg '+(turn+1),{class:'secondary','data-outcome':n});
    $('preview').append(lay);
    lay.onclick=()=>{
      for(const b of $('preview').querySelectorAll('button')) b.disabled=true;
      const hatch=button('Klekk egget',{class:'primary'});
      $('egg').replaceChildren(
        el('p',{},'Egg · '+M.elements[A.element]+' · '+(outcomes.length===1?'én mulig art':'to mulige arter')+' for paret'),hatch);
      hatch.onclick=()=>{
        turn++;
        preview(false);
        $('egg').replaceChildren(el('p',{},bold(full(n))),hint('Egg '+turn+(n===target?' · målet ditt':'')+' · trekk fra '+
          (A.trait===B.trait?'begge':A.trait===M.catalog[n].trait?'A':'B')));
      };
      hatch.focus({preventScroll:true});
      hatch.scrollIntoView({block:'nearest'});
    };
  }
  $('preview').append(hint('Bytter du par, mål eller plan, starter prøven fra første egg igjen. Her hopper vi over ventetiden.'));
}
for(const key of ['element','line','trait'])$(key).onchange=()=>{route();loadPair();};
for(const key of ['left','right']) $(key).oninput=()=>preview();
$('swap').onclick=()=>{
  [$('left').value,$('right').value]=[$('right').value,$('left').value];
  preview();
};
$('loadPair').onclick=()=>{
  loadPair();
  $('left').closest('article').scrollIntoView({block:'start'});
};
setControls(batch.config);
note();render();route();loadPair();
})();
