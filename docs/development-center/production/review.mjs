// Shared by the review command and the portal. A decision belongs to one
// revision and file. It is never copied into the owner's private history.
const text=(s,max)=>typeof s==='string'&&s.trim().length>0&&s.length<=max
const name=s=>s.trim().normalize('NFKC').toLowerCase()
const allowed=new Set(['key','sha256','author','reviewer','status','attempts','technical','visual','reason','evidence'])
export function validReview(m){
  const r=m?.review
  if(!r||!text(m.id,160)||!Number.isSafeInteger(m.version)||m.version<1||r.key!==m.id+'@'+m.version)return false
  if(Object.keys(r).some(key=>!allowed.has(key)))return false
  if(typeof r.sha256!=='string'||!/^[0-9a-f]{64}$/.test(r.sha256)||r.sha256!==m.file?.sha256)return false
  if(!text(r.author,60)||!text(r.reviewer,60)||name(r.author)===name(r.reviewer))return false
  if(!text(r.reason,300)||!text(r.evidence,300)||!Number.isInteger(r.attempts)||r.attempts<1||r.attempts>3)return false
  if(typeof r.technical!=='boolean'||typeof r.visual!=='boolean')return false
  return r.technical&&r.visual?r.status==='approved':r.status==='parked'&&r.attempts===3
}
