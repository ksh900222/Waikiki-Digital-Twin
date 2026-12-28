import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeMap, contains } from '../public/map.js'
import {
  bridges,
  deckPalms,
  spanHeight,
  poolDeck,
  spaRings,
  westBeach,
  sandHeight,
  slidePath,
} from '../public/island/helumoaPlan.js'
const map = makeMap(JSON.parse(readFileSync(new URL('../public/assets/waikiki.json', import.meta.url))))
const ring = map.pools.find((p) => contains(p, -300, 14))
test('Helumoa keeps palms and both spas clear of the mapped pool', () => {
  for (const p of ring) assert.ok(contains(poolDeck, ...p) && westBeach(...p))
  for (const [x, z] of [...deckPalms, ...spaRings.flat()]) {
    assert.ok(!contains(ring, x, z))
    assert.ok(contains(poolDeck, x, z))
  }
  const [x, , z] = slidePath.at(-1)
  assert.ok(contains(ring, x, z))
})
test('Both bridge decks rise above the lagoon and end on dry ground', () => {
  for (const [x, z, a, l] of bridges) {
    assert.ok(contains(ring, x, z))
    assert.equal(spanHeight(x, z), 0.46)
    for (const s of [-1, 1]) {
      const u = x + s * l * Math.cos(a),
        v = z - s * l * Math.sin(a)
      assert.ok(!contains(ring, u, v))
      assert.ok((spanHeight(u, v) ?? 0) < 0.001)
    }
  }
  assert.equal(spanHeight(-300, 14), null)
})
test('The dry sand meets the opening at the end of the promenade', () => {
  assert.equal(sandHeight(-281, 41), 2)
  assert.equal(sandHeight(-275, 44), 2)
  assert.ok(sandHeight(-275, 54) < 0)
})
