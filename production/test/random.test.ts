import assert from 'node:assert/strict'
import test from 'node:test'
import { dice } from '../src/core/random.ts'

test('the same seed always gives the same throws, and a saved state goes on from there', () => {
  const a = dice(42)
  const first = Array.from({ length: 5 }, () => a.next())
  const b = dice(42)
  assert.deepEqual(
    Array.from({ length: 5 }, () => b.next()),
    first,
  )
  assert.equal(dice(a.state()).next(), a.next())
  assert.ok(first.every((n) => n >= 0 && n < 1))
  assert.notEqual(dice(43).next(), first[0])
})
