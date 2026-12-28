// Offline. The two private inputs stay outside the repository.
import assert from 'node:assert/strict'
import { execFileSync as exec } from 'node:child_process'
import { createHash } from 'node:crypto'
import * as fs from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import expected from './inputs.json' with { type: 'json' }

const [, , materials, glb, output, ...selected] = process.argv
const ids = ['02', '07', '08', '09', '10']
if (!selected.length) selected.push(...ids)
assert(
  materials && glb && output && selected.every((id) => ids.includes(id)),
  'Expected Materials 1.0 directory, adult-parts GLB, new output directory, optional 02 07 08 09 10',
)
const dest = resolve(output)
assert(!fs.existsSync(dest), 'Use a new output directory')
const source = resolve(materials)
const tools = dirname(fileURLToPath(import.meta.url))
const env = { ...process.env, MAGICK_THREAD_LIMIT: '1' }
delete env.MODEL
delete env.RANGES
const scratch = fs.mkdtempSync(join(tmpdir(), 'classic-fit-'))
const work = join(scratch, 'paint')
function run(cmd, args, cwd = work, extra = {}) {
  exec(cmd, args, { cwd, env: { ...env, ...extra }, stdio: 'inherit' })
}
function change(name, replacements) {
  const path = join(work, name)
  let text = fs.readFileSync(path, 'utf8')
  for (const [before, after] of replacements) {
    assert.equal(text.split(before).length, 2, 'Unexpected painter variant in ' + name)
    text = text.replace(before, () => after)
  }
  fs.writeFileSync(path, text)
}
function adapt() {
  change('tones.h', [['#include "patterns.h"', '#include "fit.h"\n#include "patterns.h"']])
  change('paint.cpp', [
    ['init(argc,argv);generate();', 'init(argc,argv);fit::load(getenv("FIT"));generate();'],
    [
      'out[id]=quant(paint(',
      'fit::sample(i,s,t,r,p,m(&Vert::wing),m(&Vert::head),m(&Vert::tail));\n   out[id]=quant(paint(',
    ],
  ])
  change('patterns.h', [
    [
      'if(abs(X)>r*1.18||abs(Y)>r*1.18||k<=0)return;',
      'if(!sail && fit::influence>0 && k>0){\n      auto p=fit::fitted(fit::side,x-X,y-Y,X,Y,r*1.12f);\n      X=p.x;Y=p.y;\n      r*=1+.06f*fit::influence;\n   }\n   if(abs(X)>r*1.18||abs(Y)>r*1.18||k<=0)return;',
    ],
    [
      'glow(dist(repeat(X,.241),Y),.082,k);\n   glow(dist(repeat(X+.115,.24),Y+.153),.042,k);\n   glow(dist(repeat(X-.1,.274),Y-.311),.031,k);',
      'auto spot=[&](float off,float sep,float y0,float r){\n     float a=repeat(X+off,sep),b=Y-y0;\n     float d=dist(a,b);\n     if(fit::influence>0 && d<r*3){\n       auto p=fit::fitted(fit::current,X-a,y0,a,b,r*1.17f);\n       d=dist(p.x,p.y);\n     }\n     glow(d,r,k);\n   };\n   spot(0,.241,0,.082);\n   spot(.115,.24,-.153,.042);\n   spot(-.1,.274,.311,.031);',
    ],
    [
      'float d=abs(repeat(X+.4464,.89286))+abs(Y-.057);',
      'float a=repeat(X+.4464,.89286),b=Y-.057f;\n   if(!sail && fit::influence>0 && k>0){\n     auto p=fit::fitted(fit::jewel,X-a,.057f,a,b,.245f);\n     a=p.x; b=p.y;\n   }\n   float d=abs(a)+abs(b);',
    ],
    [
      'float d1=99,d2=99,seed=0;',
      'if(!sail && fit::influence>0){\n    float front=sm(1.14f,1.90f,x)*sm(.37f,.71f,z);\n    float shift=(fit::here.x-x)*.78f+front*(.28f*(x-1.56f)+.64f*(.94f-z));\n    X+=1.96f*fit::influence*shift;\n    Y+=2.65f*fit::influence*((fit::here.y-y)*.84f-.12f*shift);\n  }\n  float d1=99,d2=99,seed=0;',
    ],

    [
      'if(seed<.22)put(accent,k*shape(dist(qx,qy)-.158));',
      `if(seed<.22 && !(round(2*(X-qx))==12 && round((Y-qy)*1.1547)==4)){
       auto dotUV=fit::fitted(fit::honey,X-qx,Y-qy,qx/2.21f,qy/2.21f,.081f);
       if(round(2*(X-qx))==10 && round((Y-qy)*1.1547)==2){dotUV.x*=1.04f;dotUV.y*=.96f;}
       float d0=dist(qx,qy)-.158f;
       put(accent,k*shape(fit::influence>0?(dist(dotUV.x,dotUV.y)-(.158f/2.21f+.0065f*fit::influence))*2.21f:d0));
    }`,
    ],
  ])
}
function paint(form, id, colors) {
  run('./paint', [id, ...colors], work, { FIT: join(scratch, 'forms', form + '.f32') })
  run('magick', [id + '-uv.ppm', '-define', 'png:compression-level=1', 'PNG24:base.png'])
  run('magick', [
    '../parts/' + id + '.png',
    '(',
    'base.png',
    '-filter',
    'Lanczos',
    '-resize',
    '1792x1792!',
    ')',
    '-gravity',
    'northwest',
    '-geometry',
    '+0+0',
    '-compose',
    'Over',
    '-composite',
    '-alpha',
    'off',
    '-colorspace',
    'sRGB',
    '-depth',
    '8',
    '-strip',
    'atlas.miff',
  ])
  run('magick', [
    'atlas.miff',
    '-filter',
    'Lanczos',
    '-resize',
    '1024x1024!',
    '-sampling-factor',
    '4:4:4',
    '-quality',
    '92',
    'tile.jpg',
  ])
  return fs.readFileSync(join(work, 'tile.jpg'))
}
try {
  for (const [local, sha] of Object.entries(expected)) {
    const data = fs.readFileSync(join(source, local))
    assert.equal(createHash('sha256').update(data).digest('hex'), sha, 'Unexpected source ' + local)
    const target = join(scratch, local)
    fs.mkdirSync(dirname(target), { recursive: true })
    fs.writeFileSync(target, data, { flag: 'wx' })
  }
  run(process.execPath, [join(tools, 'shapes.mjs'), resolve(glb), join(scratch, 'forms')])
  fs.copyFileSync(join(tools, 'fit.h'), join(work, 'fit.h'))
  adapt()
  run(process.execPath, ['parts/build.mjs', ...selected], scratch)
  run(process.execPath, ['prep.mjs'])
  run('magick', ['../qa/source.jpg', '-depth', '8', 'rgb:source.raw'])
  run('bash', ['compile.sh'])
  const palette = JSON.parse(fs.readFileSync(join(scratch, 'palettes.json'), 'utf8'))
  const keys = 'skin shade belly wing accent mark hair tip horn gem tail eye'.split(' ')
  const results = []
  for (const form of ['agile', 'balanced', 'heavy']) {
    for (const row of palette.filter((p) => selected.includes(p.id))) {
      const bytes = paint(
        form,
        row.id,
        keys.map((key) => row[key]),
      )
      results.push({ form, id: row.id, bytes })
      console.log(form, row.id, bytes.length)
    }
  }
  fs.mkdirSync(dest)
  for (const { form, id, bytes } of results) {
    fs.mkdirSync(join(dest, form), { recursive: true })
    fs.writeFileSync(join(dest, form, id + '.jpg'), bytes, { flag: 'wx' })
  }
} finally {
  fs.rmSync(scratch, { recursive: true, force: true })
}
