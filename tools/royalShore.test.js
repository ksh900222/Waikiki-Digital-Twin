import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeMap, contains } from '../public/map.js'
import {
  pinkTerrace,
  lawnEdge,
  pinkGates,
  seats,
  tables,
  coconutGrove,
  wallZ,
  onRoyalBeach,
} from '../public/island/royalShorePlan.js'

const map = makeMap(JSON.parse(readFileSync(new URL('../public/assets/waikiki.json', import.meta.url))))
test('Royal Hawaiian terrace wraps the lawn and keeps the outdoor dining room off the sand', () => {
  for (const p of lawnEdge) assert.ok(contains(pinkTerrace, ...p))
  for (const [i, [x, z]] of tables.entries()) {
    assert.ok(!map.blocked(x, z))
    assert.ok(contains(pinkTerrace, x, z) && !contains(lawnEdge, x, z))
    assert.ok(wallZ(x) - z > 1.35)
    for (const [a, b] of tables.slice(0, i)) assert.ok(Math.hypot(a - x, b - z) > 2.95)
    for (const [a, b] of coconutGrove) assert.ok(Math.hypot(a - x, b - z) > 1.5)
  }
})
test('Lounger pairs stand on dry level sand and leave each beach access clear', () => {
  for (const x of seats) {
    const z = wallZ(x) + 2.18
    assert.ok(onRoyalBeach(x, z) && !contains(pinkTerrace, x, z))
    assert.equal(map.floor(x, z + 1.4), 2)
    for (const [a, b] of pinkGates) assert.ok(x < a - 1.2 || x > b + 1.2)
  }
})
