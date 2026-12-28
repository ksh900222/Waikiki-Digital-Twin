import test from 'node:test'
import assert from 'node:assert/strict'
import {
  drive,
  approach,
  connection,
  sidePath,
  parking,
  trees,
  palms,
  pathDistance,
  courtGround,
} from '../public/island/royalCourtPlan.js'
import { Batch } from '../public/geometry.js'
test('Royal Hawaiian west court keeps the entrance, Sheraton path and Helumoa link clear', () => {
  for (const p of [...trees, ...palms]) {
    for (const path of [approach, connection, sidePath]) assert.ok(pathDistance(p, path) > 1.66)
    assert.ok(pathDistance(p, drive) > 2.95)
  }
  for (const p of parking)
    for (const path of [approach, connection, sidePath]) assert.ok(pathDistance(p, path) > 3)
})
test('The drop-off and footpaths have upwards-facing paving through every bend', () => {
  const grass = new Batch(),
    pavers = new Batch(),
    stone = new Batch()
  courtGround({}, grass, pavers, stone)
  for (const batch of [grass, pavers, stone]) {
    const mesh = batch.geometry()
    assert.ok(mesh.index.count > 0)
    for (const coord of mesh.attributes.position.array) assert.ok(Number.isFinite(coord))
    for (let i = 0; i < mesh.attributes.normal.count; i++) assert.ok(mesh.attributes.normal.getY(i) > 0.99)
  }
})
