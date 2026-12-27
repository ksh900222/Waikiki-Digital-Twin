import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import { kuhioFront, macFront, kuhioViews, ice, mac, inkShop } from '../public/island/kuhio2229.js'
import { floorAt } from '../public/island/laylow.js'
test('Kuhio ground floor, stair landings and corner shop have accessible viewpoints', (t) => {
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
  kuhioFront(f)
  macFront(f)
  const stores = rooms.filter((r) => typeof r.name === 'string')
  assert.deepEqual(stores.map((r) => r.name).sort(), Object.keys(kuhioViews).sort())
  for (const room of stores) {
    if (room.name === ice) assert.ok(room.spec.width > room.w)
    if ([mac, inkShop].includes(room.name)) {
      const stairs = room.spec.stairs
      assert.ok(Math.abs(floorAt(stairs, -stairs.door) - stairs.rise) < 0.001)
    }
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      for (const mesh of space.scene.children)
        assert.ok(mesh.instanceMatrix.array.every(Number.isFinite), room.name)
      for (const [label, x, z] of Object.values(kuhioViews[room.name])) {
        assert.ok(Math.abs(x) < room.spec.width / 2 - 0.23 && z < -0.21 && z > -room.spec.depth + 0.29, label)
        assert.ok(clearFloor(room, x, z), room.name + ' ' + label)
      }
    } finally {
      space.dispose()
    }
  }
})
