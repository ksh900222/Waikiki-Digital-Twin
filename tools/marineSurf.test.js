import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import { marineFront, terraceBlocked, butcher, aloha, marineViews } from '../public/island/marineSurf.js'
test('Marine Surf has two distinct walkable dining rooms with open doors and a folding bar frontage', (t) => {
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
        rooms.push({ name, w, h, panels, spec: fit(name, tile, w) }),
    },
    { get: (o, k) => o[k] ?? (() => {}) },
  )
  marineFront(f)
  assert.deepEqual(
    rooms.map((r) => r.name),
    [butcher, aloha],
  )
  for (const room of rooms) {
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      for (const mesh of space.scene.children)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), room.name)
      for (const [label, x, z] of Object.values(marineViews[room.name])) {
        assert.ok(Math.abs(x) < room.w / 2 - 0.23 && z < -0.21 && z > -room.spec.depth + 0.29, label)
        assert.ok(clearFloor(room, x, z), room.name + ' ' + label)
      }
      assert.equal(room.panels.length, room.name === butcher ? 6 : 7)
      for (const [x, , offset, w] of room.panels) {
        assert.equal(offset, 0.06)
        assert.ok(Math.abs(x) - w / 2 >= 1)
        if (room.name === aloha && x < 0) assert.ok(x + w / 2 < -5.8)
      }
      for (let i = 3; i < 55; i++) assert.ok(clearFloor(room, 0, -i / 10))
    } finally {
      space.dispose()
    }
  }
})

test('Seaside lanai leaves a straight entrance and a through aisle behind the chairs', () => {
  const c = Math.cos(0.8124), s = Math.sin(0.8124)
  const hit = (u, v) => terraceBlocked(-50.05 + (13.74 + u)*c + (v+.55)*s, -328.07 - (13.74 + u)*s + (v+.55)*c)
  for (let x=-9; x<9; x+=.1) assert.ok(!hit(x, 1))
  for (let z=0; z<5; z+=.1) assert.ok(!hit(0, z))
  for (const x of [-6,-2,2,6]) assert.ok(hit(x,2.43))
})
