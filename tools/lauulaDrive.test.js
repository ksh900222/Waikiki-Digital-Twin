import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import {
  centerFront,
  rampFront,
  rampLevel,
  ramp,
  lobby,
  desk,
  wind,
  lauViews,
  payPane,
} from '../public/island/lauulaDrive.js'

test('Lauula entrances, sloping garage and the 334 lobby have clear sightline stops', (t) => {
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
  rampFront(f)
  centerFront(f)
  assert.deepEqual(
    rooms.map((r) => r.name),
    [ramp, desk, wind, lobby],
  )
  for (const room of rooms) {
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      for (const mesh of space.scene.children)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), room.name)
      for (const [label, x, z] of Object.values(lauViews[room.name])) {
        assert.ok(Math.abs(x) < room.w / 2 - 0.23 && z < -0.21 && z > -room.spec.depth + 0.29, label)
        assert.ok(clearFloor(room, x, z), room.name + ' ' + label)
      }
      if (room.name === ramp) {
        assert.equal(room.panels, 0)
        for (let i = 1; i < 244; i++) assert.ok(clearFloor(room, -1.14, -i / 10))
        assert.equal(clearFloor(room, payPane.door, payPane.x), false)
        assert.equal(rampLevel(-9), 0)
        assert.ok(Math.abs(rampLevel(-23) - 1.498) < 1e-6)
        assert.equal(rampLevel(-24), rampLevel(-23))
      } else {
        assert.equal(room.panels.length, 4)
        assert.ok(room.panels.every(([x, , , width]) => Math.abs(x) - width / 2 > 0.88))
        for (let i = 3; i < 54; i++) assert.ok(clearFloor(room, 0, -i / 10), room.name)
      }
    } finally {
      space.dispose()
    }
  }
})
