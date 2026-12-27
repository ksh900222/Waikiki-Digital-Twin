import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import { kaioluViews, streetFront, mahina, alle, whalers, subway } from '../public/island/kaiolu.js'
import { courtFront, nalu } from '../public/island/lewersCourt.js'
test('Beach Walk L130 shares one frontage across eras and all four interiors have clear viewpoints', (t) => {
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
  for (const name of [mahina, alle, whalers]) streetFront(f, name)
  courtFront(f, nalu)
  const bay = rooms.at(-1)
  assert.deepEqual(bay.name.variants, [nalu, subway])
  bay.name = subway
  bay.spec = fit(subway, 3, bay.w)
  for (const room of rooms) {
    assert.ok(room.panels.length)
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      if (room.name === mahina) {
        assert.ok(!clearFloor(room, -5.98, -13.17))
        assert.ok(clearFloor(room, 1.7, -13.17))
      }
      for (const mesh of space.scene.children)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), room.name)
      for (const [label, x, z] of Object.values(kaioluViews[room.name])) {
        assert.ok(Math.abs(x) < room.spec.width / 2 - 0.23 && z < -0.21 && z > -room.spec.depth + 0.29, label)
        assert.ok(clearFloor(room, x, z), room.name + ' ' + label)
      }
    } finally {
      space.dispose()
    }
  }
})
