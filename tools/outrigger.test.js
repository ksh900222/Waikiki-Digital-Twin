import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeMap } from '../public/map.js'
import { local, avenue, inPassage } from '../public/avenue.js'
import { controller } from '../public/navigation.js'
import { retailRow, entranceU, previousRow, podiumU } from '../public/island/outriggerPlan.js'

test('Outrigger retail bays flank one unobstructed hotel entrance', () => {
  const gaps = retailRow.slice(1).map(([a], i) => a - retailRow[i][1])
  assert.deepEqual(gaps.map((n) => +n.toFixed(2)), [0, 0, 0, 0, 4.96])
  for (const q of ['shop=quiksilver', 'shop=beach-cafe', 'frontage=legacy'])
    assert.ok(previousRow(new URLSearchParams(q)))
  assert.equal(previousRow(new URLSearchParams('shop=kai-aloha-supply')), false)
  assert.equal(inPassage(...avenue(podiumU, 20), entranceU), false)
  assert.equal(inPassage(...avenue(podiumU, 20)), true)
})

test('walking straight from the restored hotel preset reaches the vestibule', () => {
  const map = makeMap(JSON.parse(readFileSync('public/assets/waikiki.json')))
  map.hotelU = entranceU
  const { go, s, tick } = controller(map, () => {})
  go('outrigger')
  s.keys.add('KeyW')
  for (let i = 0; i < 160; i++) tick(0.05)
  const [u, v] = local(s.x, s.z)
  assert.ok(Math.abs(u - entranceU) < 0.2 && v > 22 && v < 23.2, [u, v].join(','))
})
