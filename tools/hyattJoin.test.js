import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeMap, contains } from '../public/map.js'
import { galleryAxis, galleryApron, hyattBay } from '../public/island/hyattCorner.js'

test('Kaiulani gallery follows the Hyatt podium from ABC to the beach corner', () => {
  const map = makeMap(JSON.parse(readFileSync(new URL('../public/assets/waikiki.json', import.meta.url))))
  const [x, z, a] = galleryAxis
  const at = (u, v) => [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)]
  const wall = map.buildings.find((b) => b.id === 49289160 && contains(b.p, ...at(0, -1)) && b.h === 6.2)
  assert.ok(wall)
  for (let i = -18; i <= 18; i++) {
    assert.ok(contains(wall.p, ...at(i, -0.05)))
    assert.ok(!contains(wall.p, ...at(i, 0.05)))
    assert.ok(contains(galleryApron, ...at(i, 3)))
  }
  assert.ok(hyattBay(151.43, 24.99))
  assert.ok(!hyattBay(145.09, 29.97))
})
