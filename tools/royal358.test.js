import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3 } from '../public/three.module.min.js'
import { panes, reflectedView } from '../public/island/glazing.js'
import { projection } from '../public/island/showrooms.js'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import { loco, maliaShop, maliaCornerViews } from '../public/island/royal358.js'

test('Royal Hawaiian and Kuhio views share one sales floor, with the far wall visible in the side reflection', (t) => {
  const rooms = []
  function frame(x = 0, z = 0, a = 0) {
    return new Proxy(
      {
        at: (u, v) => [x + u, z + v],
        sub: (u, v, r = 0) =>
          frame(x + Math.cos(a) * u + Math.sin(a) * v, z + Math.cos(a) * v - Math.sin(a) * u, a + r),
        room: (u, y, v, w, h, name, tile, glass) =>
          rooms.push({
            x: x + u,
            z: z + v,
            a,
            w,
            h,
            name,
            panels: panes(glass, w, h),
            spec: fit(loco, tile, w),
          }),
      },
      { get: (obj, key) => obj[key] ?? (() => {}) },
    )
  }

  const map = { clearOfRoad: () => true }
  maliaShop(frame(), map)
  const [front, side] = rooms
  assert.equal(front.name, loco)
  assert.equal(side.name.main, loco)
  assert.equal(side.a, Math.PI / 2)
  assert.equal(side.w, front.spec.depth)
  assert.equal(front.w, front.spec.width)
  side.spec = front.spec
  side.returnOrigin = side.name.returnOrigin
  assert.deepEqual(side.returnOrigin, { x: front.w / 2, z: -side.w / 2 })
  assert.ok(Math.abs(side.x - front.x - front.w / 2) < 1e-6)
  assert.ok(Math.abs(side.z - front.z + side.w / 2) < 1e-6)
  const lens = new PerspectiveCamera()
  const eye = new Vector3(0, 1.55, -2.5)
  reflectedView(projection, lens, side, eye, 0, side.w, 0, side.h)
  const opposite = new Vector3(-front.w / 2 + 0.12, 1.55, -side.w / 2).project(lens)
  assert.ok(Math.abs(opposite.z) < 1)
  for (const r of rooms)
    for (const [u, y, , w, h] of r.panels) {
      assert.ok(Math.abs(u) + w / 2 <= r.w / 2 && Math.abs(y) + h / 2 <= r.h / 2)
    }
  const was = globalThis.document
  t.after(() => {
    if (was) globalThis.document = was
    else delete globalThis.document
  })
  const context = new Proxy({}, { get: (o, k) => o[k] ?? (() => {}) })
  globalThis.document = { createElement: () => ({ getContext: () => context }) }

  const space = furnish(front, { showrooms: { controls: { glass: { value: 1 } } } })
  try {
    for (const mesh of space.scene.children) assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
    for (const [label, x, z] of Object.values(maliaCornerViews[loco]))
      assert.ok(clearFloor(front, x, z), label)
    assert.ok(!clearFloor(front, -2.819, -0.26))
  } finally {
    space.dispose()
  }
})
