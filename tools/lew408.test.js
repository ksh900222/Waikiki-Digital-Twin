import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import {
  districtViews,
  outletFront,
  pantryFront,
  lewersCorner,
  upper408,
  outlet,
  outletEntry,
} from '../public/island/lew408.js'
import { floorAt } from '../public/island/laylow.js'
import { landingGlass } from '../public/island/landingGlass.js'
import { retailEnvelope } from '../public/island/design.js'
test('Lewers places two balcony rooms over street level and leaves five accessible interiors', (t) => {
  const was = globalThis.document
  t.after(() => {
    if (was) globalThis.document = was
    else delete globalThis.document
  })
  const context = new Proxy({}, { get: (o, k) => o[k] ?? (() => {}) })
  globalThis.document = { createElement: () => ({ getContext: () => context }) }
  const rooms = []
  const f = new Proxy(
    {
      sub: () => f,
      room: (x, y, z, w, h, name, tile, panels) =>
        rooms.push({ name, w, h, y, panels, spec: typeof name === 'string' ? fit(name, tile, w) : null }),
    },
    { get: (o, k) => o[k] ?? (() => {}) },
  )
  for (const build of [outletFront, pantryFront, lewersCorner]) build(f)
  assert.deepEqual(rooms.map((r) => r.name).sort(), Object.keys(districtViews).sort())
  for (const room of rooms) {
    assert.equal(room.y - room.h / 2 > 5, upper408(room.name))
    assert.ok(room.panels.length || room.spec.stairs?.glassWidth)
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      if (room.name === outlet) {
        for (let i = 3; i < 36; i++) assert.ok(clearFloor(room, outletEntry.gapCenter, -i / 10))
        assert.ok(!clearFloor(room, 0, -outletEntry.door))
        assert.ok(Math.abs(floorAt(outletEntry, -outletEntry.door) - outletEntry.rise) < 0.0001)
      }
      for (const mesh of space.scene.children)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), room.name)
      for (const [label, x, z] of Object.values(districtViews[room.name])) {
        assert.ok(Math.abs(x) < room.spec.width / 2 - 0.23 && z < -0.21 && z > -room.spec.depth + 0.29, label)
        assert.ok(clearFloor(room, x, z), room.name + ' ' + label)
      }
    } finally {
      space.dispose()
    }
  }
})

test('The outlet landing leaves the three-step opening to the right of the display glass', () => {
  let pane
  const scene = {
    add(p) {
      pane = p
    },
    remove() {},
  }
  const e = { ...outletEntry, width: outletEntry.glassWidth }
  const mirror = landingGlass(e, { scene }, true, () => {})
  try {
    const a = pane.geometry.attributes
    for (let i = 0; i < 8; i++) {
      const x = [-e.width / 2, e.gapCenter - e.gap, e.gapCenter + e.gap, e.width / 2][i % 4]
      assert.ok(Math.abs(a.position.getX(i) - x) < 1e-5)
      assert.ok(Math.abs(a.uv.getX(i) - (0.5 + x / e.width)) < 1e-5)
    }
  } finally {
    mirror.dispose()
  }
})
test('Both render paths see the two-storey Lewers envelope without changing the source survey', () => {
  const b = { id: 435773742, n: 3, h: 10.2 }
  assert.deepEqual(retailEnvelope(b), { id: b.id, n: 2, h: 6.98 })
  assert.equal(b.n, 3)
  const other = { id: 501698003, n: 6, h: 18 }
  assert.equal(retailEnvelope(other), other)
})
