import test from 'node:test'
import assert from 'node:assert'
import { Serious } from '../src'

test('Serious preset', () => {
  console.log(Serious.generate())
  console.log(Serious.generate())
  console.log(Serious.generate())
  console.log(Serious.generate())
  console.log(Serious.generate())
  console.log(Serious.generate())
  const id = Serious.generate()
  assert.strictEqual(id.toString().length, 16)
  assert.strictEqual(/^\d{16}$/.test(id.toString()), true)
  assert.strictEqual(id <= Number.MAX_SAFE_INTEGER, true)
})

test('Generate 1000 monotonic serious IDs and ensure they are sorted', () => {
  const ids = []
  for (let i = 0; i < 1000; i++) {
    ids.push(Serious.generate())
  }
  const sortedIds = [...ids].sort((a, b) => a - b)
  assert.deepStrictEqual(ids, sortedIds)
})

// Test how many serious IDs can be generated in 1 second
test('Generate as many serious IDs as possible within 1 second to test performance', () => {
  const endTime = Date.now() + 1000
  let count = 0
  while (Date.now() < endTime) {
    Serious.generate()
    count++
  }
  console.log(`Generated ${count} serious IDs in 1 second`)

  // Do the math to log how many per ms
  console.log(`Generated ${count / 1000} serious IDs per ms`)

  assert.ok(count > 10000) // Expect at least 10,000 serious IDs generated in 1 second
})
