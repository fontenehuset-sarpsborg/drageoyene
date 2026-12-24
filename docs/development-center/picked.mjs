// References marked for the next brief, per lab, for this visit.
const key='dragon-isles-picked'
let all={}
try{all=JSON.parse(sessionStorage.getItem(key))||{}}catch{}
export const picked={for:lab=>Array.isArray(all[lab||'all'])?all[lab||'all']:[],set(lab,ids){all[lab||'all']=[...ids];try{sessionStorage.setItem(key,JSON.stringify(all))}catch{}}}
