import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import {
  arcViews,
  arcFront,
  upstairsWalk,
  poke,
  hoku,
  art,
  lovely,
  koa,
  kaiwa,
} from '../public/island/beachArc.js'
test('Beach Walk separates historic upstairs suites and keeps both gallery doors clear', (t) => {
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

  for (const name of [poke, hoku, art]) arcFront(f, name)
  assert.deepEqual(
    rooms.map((r) => r.name),
    [poke, lovely, hoku, koa, art, kaiwa],
  )
  for (const room of rooms) {
    assert.equal(room.y - room.h / 2 > 5, upstairsWalk(room.name))
    for (const [x, y, , w, h] of room.panels) {
      assert.ok(Math.abs(x) + w / 2 <= room.w / 2 && Math.abs(y) + h / 2 <= room.h / 2)
    }
    if (upstairsWalk(room.name)) continue
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      if (room.name === art) {
        assert.ok(!clearFloor(room, 0, -0.32))
        for (const x of [-4.17, 4.17]) {
          assert.ok(clearFloor(room, x, -0.51))
          assert.ok(!room.panels.some(([u, y, , w, h]) => Math.abs(x - u) < w / 2 && Math.abs(y) < h / 2))
        }
      }
      for (const mesh of space.scene.children)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), room.name)
      for (const [label, x, z] of Object.values(arcViews[room.name])) {
        assert.ok(Math.abs(x) < room.spec.width / 2 - 0.23 && z < -0.21 && z > -room.spec.depth + 0.29, label)
        assert.ok(clearFloor(room, x, z), room.name + ' ' + label)
      }
    } finally {
      space.dispose()
    }
  }
})
