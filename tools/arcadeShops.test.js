import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import { kioskViews, kioskFronts, cafeBlocked } from '../public/island/arcadeShops.js'
test('Three street units have unobstructed doors, two reflective panes and walkable viewpoints', (t) => {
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
        rooms.push({ name, w, h, panels, spec: typeof name === 'string' ? fit(name, tile, w) : null }),
    },
    { get: (o, k) => o[k] ?? (() => {}) },
  )
  for (const build of Object.values(kioskFronts)) build(f)
  assert.deepEqual(rooms.map((r) => r.name).sort(), Object.keys(kioskViews).sort())
  for (const room of rooms) {
    assert.equal(room.panels.length, 2)
    for (const [x, , , w] of room.panels) assert.ok(Math.abs(x) - w / 2 > 0.61)
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      for (let i = 3; i < 60; i++) assert.ok(clearFloor(room, 0, -i / 10), room.name)
      for (const mesh of space.scene.children)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), room.name)
      for (const [label, x, z] of Object.values(kioskViews[room.name])) {
        assert.ok(Math.abs(x) < room.spec.width / 2 - 0.23 && z < -0.21 && z > -room.spec.depth + 0.29, label)
        assert.ok(clearFloor(room, x, z), room.name + ' ' + label)
      }
    } finally {
      space.dispose()
    }
  }
})
test('DFS window and terrace do not obstruct the entrance', () => {
  const c = Math.cos(0.7939),
    s = Math.sin(0.7939)
  const hit = (x, z) => cafeBlocked(-135.73 + c * x + s * (z + 0.307), -383.82 - s * x + c * (z + 0.307))
  for (let i = 0; i < 50; i++) assert.ok(!hit(0, i / 10))
  assert.ok(hit(-2.5, 0.76))
  assert.ok(hit(2.75, 1.87))
})
