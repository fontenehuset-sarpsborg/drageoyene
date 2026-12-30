// Add one public bullet in production/deliveries/YYYY-MM-DD-description.md.
// Keep links relative to production/docs/DELIVERIES.md. Never touch history below.
import assert from 'node:assert/strict'
import {readFileSync, readdirSync, writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const production=new URL('../../production/',import.meta.url)
const summary=new URL('docs/DELIVERIES.md',production)
const folder=new URL('deliveries/',production)
const begin='<!-- deliveries:start -->',end='<!-- deliveries:end -->'
export function collect(history,fragments){
  const heading='## Levert\n'
  assert.equal(history.split(heading).length,2,'Missing or ambiguous delivery heading')
  const place=history.indexOf(heading)+heading.length
  const start=history.indexOf(begin),stop=history.indexOf(end)
  assert.ok((start===-1&&stop===-1)||(start===place+1&&stop>start&&
    start===history.lastIndexOf(begin)&&stop===history.lastIndexOf(end)),'Check delivery markers before collecting')
  const entries=Object.keys(fragments).sort().reverse().map(name=>{
    const date=name.slice(0,10)
    assert.ok(/^\d{4}-\d\d-\d\d-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(name)&&
      Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date,'Use YYYY-MM-DD-name.md for '+name)
    const line=fragments[name].trim()
    assert.ok(/^- \S[^\n\r]{1,600}$/.test(line)&&!line.includes('<!--'),'One short entry starting with "- " per file: '+name)
    return line
  })
  assert.equal(new Set(entries).size,entries.length,'Duplicate delivery entry')
  const keepFrom=stop===-1?place:stop+end.length+1
  if(stop!==-1)assert.equal(history[keepFrom-1],'\n','Unexpected text after delivery marker')
  return history.slice(0,place)+'\n'+[begin,...entries,end].join('\n')+'\n'+history.slice(keepFrom)
}
export function deliveries(check){
  const history=readFileSync(summary,'utf8').replaceAll('\r\n','\n')
  const fragments=Object.fromEntries(readdirSync(folder).filter(f=>f.endsWith('.md')).map(f=>[f,readFileSync(new URL(f,folder),'utf8')]))
  const out=collect(history,fragments)
  if(check)assert.ok(out===history,'Run node studio/development-center/deliveries.mjs --write')
  else if(out!==history)writeFileSync(summary,out)
}
if(process.argv[1]===fileURLToPath(import.meta.url))deliveries(!process.argv.includes('--write'))
