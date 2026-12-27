import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { avenue } from '../public/avenue.js'
import { makeMap, contains } from '../public/map.js'
import { diningRoom, diningFloor, entry, patio, veranda, tread, upper } from '../public/island/dukesPlan.js'

test('Outrigger beach doorway only opens the dining room and keeps furniture collisions', () => {
  const map = makeMap(JSON.parse(readFileSync(new URL('../public/assets/waikiki.json', import.meta.url))))
  const pt = avenue(entry, 101)
  assert.ok(map.blocked(...pt))
  map.openGround = diningRoom
  assert.equal(map.blocked(...pt), false)
  assert.ok(map.roof(...pt) > 40)
  for (const [u, v] of [
    [entry, 94],
    [-32, 101],
    [-3, 101],
  ])
    assert.ok(map.blocked(...avenue(u, v)))
  map.obstruct(...pt, 0.32)
  assert.ok(map.blocked(...pt))
})
test('Six risers meet the dining floor and avoid the pool cutout', () => {
  assert.ok(contains(patio, entry, 121))
  assert.ok(!contains(patio, -33, 118))
  assert.equal(diningFloor(entry, veranda), upper)
  let last = upper
  for (let i = 1; i <= 60; i++) {
    const y = diningFloor(entry, veranda + (tread * i) / 10)
    assert.ok(y < last && last - y < 0.015)
    last = y
  }
  assert.ok(Math.abs(last - 2.2) < 0.001)
  assert.equal(diningFloor(entry + 2, veranda + tread), 0)
})
