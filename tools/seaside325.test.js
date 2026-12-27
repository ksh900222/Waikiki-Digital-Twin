import test from 'node:test'
import assert from 'node:assert/strict'
import { furnish } from '../public/island/furnish.js'
import { clearFloor } from '../public/island/galleryLevels.js'
import { fit } from '../public/island/tenants.js'
import {
  passageFront,
  passageWidth,
  passageViews,
  passageKeys,
  boothPane,
} from '../public/island/seaside325.js'

test('Both Seaside shortcuts enter the same arcade on opposite sides of the curb', (t) => {
  let portal
  const frame = new Proxy(
    {
      sub: () => frame,
      room: (...args) => {
        portal = args
      },
    },
    {
      get: (o, k) => o[k] ?? (() => {}),
    },
  )
  passageFront(frame)
  const [, , , w, h, { variants, pick }] = portal
  assert.equal(w, passageWidth)
  assert.equal(passageKeys[variants[pick(3)]], 'activity-hut')
  assert.equal(passageKeys[variants[pick(-3)]], 'fun-in-the-sun')
  const old = globalThis.document
  t.after(() => {
    if (old) globalThis.document = old
    else delete globalThis.document
  })
  const ctx = new Proxy({}, { get: (o, k) => o[k] ?? (() => {}) })
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) }
  let obstacles
  for (const name of variants) {
    const room = { name, w, h, spec: fit(name, 0, w) }
    const space = furnish(room, { showrooms: { controls: { glass: { value: 1 } } } })
    try {
      if (obstacles) assert.deepEqual(room.obstacles, obstacles)
      obstacles = room.obstacles
      assert.ok(!clearFloor(room, boothPane.x, -boothPane.door))
      for (const [label, x, z] of Object.values(passageViews[name])) assert.ok(clearFloor(room, x, z), label)
      for (let i = 1; i < 380; i++) assert.ok(clearFloor(room, 3.58, -i / 10), 'market walkway ' + i)
      for (const mesh of space.scene.children) assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
    } finally {
      space.dispose()
    }
  }
})
