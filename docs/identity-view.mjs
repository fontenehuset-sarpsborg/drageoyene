import {IDENTITY,identity,passiveText} from './identity.mjs'

// The shape always carries the meaning, including in monochrome.
const seals={
  Tank:'M12 1 22 5v6q0 8-10 12Q2 19 2 11V5zm0 4v13q6-3 6-8V8z',
  Bruiser:'M1 8 5 5v5h1V3h4v7h1V2h4v8h1V4h4v9l-6 6H6l-5-6zm5 12h10v3H6z',
  Healer:'M12 22 2 12C-3 4 6-2 12 5c6-7 15-1 10 7zm-2-15v3H7v3h3v3h4v-3h3v-3h-3V7z',
  Assassin:'M23 1 21 9l-9 8-4-4 9-9zM2 21l5-5 2 2-5 5zM1 1l6 3 4 4-4 4-5-4zm13 15 3-3 6 7-3 3z',
  Mage:'M12 0l3 8 9 4-9 3-3 9-3-9-9-3 9-4zm0 8-3 4 3 4 3-4zM19 1h3v3h-3zM2 19h3v3H2z',
  Controller:'M0 12Q12-5 24 12 12 29 0 12zm6 0a6 6 0 1 0 12 0 6 6 0 0 0-12 0zm3 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0z'
}
function seal(role,decorative=false){
  return '<svg class="roleGlyph '+role+'" viewBox="0 0 24 24" '+(decorative?'aria-hidden="true"':'role="img" aria-label="'+role+'"')+'><path fill="currentColor" fill-rule="evenodd" d="'+seals[role]+'"/></svg>'
}
export const roleGlyph=id=>seal(identity(id).role)
export const roleLabel=role=>seal(role,true)+role
export function roleBadge(id){
  const {role}=identity(id)
  return '<span class="roleBadge '+role+'">'+roleLabel(role)+'</span>'
}
const cap=stat=>Math.max(...Object.values(IDENTITY.species).map(d=>d[stat]))
const top={hp:cap('hp'),atk:cap('atk')}
function gift(id){
  return '<div class="identityGift"><strong class="passiveName">'+identity(id).passive.name+'</strong> · '+passiveText(id)+'</div>'
}
export function identityPanel(id){
  const d=identity(id)
  const meter=stat=>'<div class="nativeBar stat-'+stat+'"><b>'+d[stat]+' '+stat.toUpperCase()+'</b><i><i style="width:'+100*d[stat]/top[stat]+'%"></i></i><b>+'+d[stat+'Step']+'</b></div>'
  return '<div class="identityPanel"><div class="identityTitle">'+roleBadge(id)+'<span>'+IDENTITY.roles[d.role]+'</span></div>'+
    '<div class="identityGrowth"><div><span>Base · Lv. 1</span><span>Per level</span></div>'+meter('hp')+meter('atk')+'</div>'+
    gift(id)+'</div>'
}
export function identityDuel(actor,target){
  if(!actor.identity||!target.identity)return ''
  return '<div class="identityDuel">'+[actor,target].map((unit,i)=>'<div><div class="identityTitle"><b>'+(i?'Target':'Lead')+'</b>'+roleBadge(unit.id)+'</div>'+gift(unit.id)+'</div>').join('')+'</div>'
}
