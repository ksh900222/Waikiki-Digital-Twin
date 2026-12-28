import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { avenue, local } from '../public/avenue.js'
import { makeMap, contains } from '../public/map.js'
import { patio } from '../public/island/dukesPlan.js'
import {
  beachBeds,
  deckTables,
  resortPalms,
  blueRows,
  pinkRows,
  outriggerDeck,
  royalDeck,
  passage,
  managedCoast,
} from '../public/island/resortPlan.js'

const map = makeMap(JSON.parse(readFileSync(new URL('../public/assets/waikiki.json', import.meta.url))))
const pools = [
  [-35, 119],
  [-60, 127],
].map((pt) => map.pools.find((p) => contains(p, ...avenue(...pt))))
test('Both resort pools fit the decks and stay clear of palms, chairs and the public path', () => {
  for (const [i, deck] of [outriggerDeck, royalDeck].entries()) {
    const pool = pools[i]
    for (const p of pool) {
      const uv = local(...p)
      assert.ok(contains(deck, ...uv))
      assert.ok(managedCoast(...uv))
    }
    for (const [x, z] of resortPalms) assert.ok(!contains(pool, ...avenue(x, z)))
    for (const [x, z, a, n, d = 3.14] of [blueRows, pinkRows][i]) {
      for (let k = 0; k < n; k++) {
        const u = x + Math.cos(a) * k * d,
          v = z - Math.sin(a) * k * d
        assert.ok(contains(deck, u, v), [u, v].join(','))
        assert.ok(!contains(pool, ...avenue(u, v)))
      }
    }
  }
  for (let z = 90; z < 136; z++) for (const u of [-46.6, -45.6, -44.9]) assert.ok(contains(passage, u, z))
})
test('Seaward tables stay on the patio with chair clearance and a landscaped edge', () => {
  for (const [i, [x, z]] of deckTables.entries()) {
    assert.ok(contains(patio, x, z))
    for (const [u, v] of deckTables.slice(0, i)) assert.ok(Math.hypot(u - x, v - z) > 2.42)
  }
  for (const [x, z] of deckTables.slice(-3)) {
    const distances = beachBeds.flat().map(([u, v]) => Math.hypot(u - x, v - z))
    assert.ok(Math.min(...distances) < 3)
    assert.ok(Math.min(...distances) > 1.45)
  }
})
