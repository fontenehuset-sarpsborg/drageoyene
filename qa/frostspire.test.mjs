// Keep the lake generator and its two independent route checks in Studio QA.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import test from 'node:test'
import '../studio/frostspire/ice.test.cjs'
import '../studio/frostspire/daily.test.cjs'

test('Frostspire web game and offline cache match the tested source',()=>{
  execFileSync(process.execPath,[fileURLToPath(new URL('../studio/frostspire/build.cjs',import.meta.url)),'--check'])
})
