import test from 'node:test'
import assert from 'node:assert/strict'
import { fit } from '../public/island/tenants.js'
import { furnish } from '../public/island/furnish.js'
import { clearFloor, flight, galleryViews, levelAt } from '../public/island/galleryLevels.js'
import { mirrorLens } from '../public/island/wallMirror.js'
import { Vector3, PerspectiveCamera } from '../public/three.module.min.js'
import { projection } from '../public/island/showrooms.js'

test('All boutique viewpoints connect to the ground floor and the staircase works in both directions', (t) => {
  const previous = globalThis.document
  t.after(() => {
    if (previous) globalThis.document = previous
    else delete globalThis.document
  })
  const ctx = { fillRect() {}, fillText() {}, save() {}, beginPath() {}, rect() {}, clip() {}, restore() {} }
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) }
  for (const [name, spots] of Object.entries(galleryViews)) {
    const w = name === 'H&M' ? 9.61 : name === 'BALENCIAGA' ? 11.75 : 10.86,
      spec = fit(name, 0, w),
      room = { name, w, h: name === 'BALENCIAGA' ? 3.54 : 3.11, spec }
    const glass = { value: 1 }
    const space = furnish(room, { showrooms: { controls: { glass } } })
    try {
      space.scene.traverse((batch) => {
        if (!batch.isInstancedMesh) return
        assert.ok(batch.instanceMatrix.array.every(Number.isFinite))
        assert.equal(batch.material.uniforms.reflections, glass)
      })
      const pending = new Set(Object.values(spots)),
        visited = new Set(),
        queue = [[0, 0, 0]]
      for (let i = 0; i < queue.length; i++) {
        const [u, v, from] = queue[i],
          x = u * 0.12,
          z = -0.37 - v * 0.12
        if (Math.abs(x) > w / 2 - 0.23 || v < 0 || z < -spec.depth + 0.29 || !clearFloor(room, x, z, from))
          continue
        const level = levelAt(room, x, z, from)
        assert.ok(Math.abs(level - from) < 0.021, 'Cannot jump between floors')
        const key = [u, v, level > 0.5].join(',')
        if (visited.has(key)) continue
        visited.add(key)
        for (const spot of pending) {
          const [label, a, b, , , storey = 0] = spot
          assert.ok(clearFloor(room, a, b, storey), name + ' ' + label)
          if (Math.hypot(a - x, b - z) < 0.11 && Math.abs(level - storey) < 0.012) pending.delete(spot)
        }
        queue.push([u + 1, v, level], [u - 1, v, level], [u, v + 1, level], [u, v - 1, level])
      }
      assert.deepEqual([...pending], [], name)
      if (name === 'H&M') {
        for (const side of [-1, 1]) {
          let level = 0
          function walk(x, z) {
            assert.ok(clearFloor(room, x, z, level))
            const next = levelAt(room, x, z, level)
            assert.ok(Math.abs(next - level) < 0.017)
            level = next
          }
          for (let i = 0; i <= 90; i++) walk(0, -4.9 - i * 0.05)
          for (let i = 0; i <= 80; i++) walk(side * i * 0.05, -9.4)
          assert.equal(level, 1)
          for (let i = 80; i >= 0; i--) walk(side * i * 0.05, -9.4)
          for (let i = 90; i >= 0; i--) walk(0, -4.9 - i * 0.05)
          assert.equal(level, 0)
          assert.equal(levelAt(room, 0, -4.97, 0.012), 0)
          assert.equal(levelAt(room, 0, -4.97, 1), 1)
          assert.equal(clearFloor(room, side * 3.6, -9.4, 0), false)
          assert.equal(clearFloor(room, side * 0.96, -6.4, 0.21), false)
          assert.equal(clearFloor(room, side * 3.6, -6.4, 1), false)
        }
        continue
      }
      if (!spec.split) continue
      let level = 0
      const x = w / 2 - flight.width * 0.5
      for (const dir of [1, -1]) {
        for (let i = 0; i <= 84; i++) {
          const z = -3 - (dir === 1 ? i : 84 - i) * 0.1
          assert.ok(clearFloor(room, x, z, level))
          const next = levelAt(room, x, z, level)
          assert.ok(Math.abs(next - level) < 0.017)
          level = next
        }
        assert.equal(level, dir === 1 ? 1 : 0)
      }
      for (const y of [0, 1]) assert.equal(clearFloor(room, w / 2 - flight.width, -6, y), false)
    } finally {
      space.dispose()
    }
  }
})
test('Both Moncler mirrors share a continuous off-axis reflection', () => {
  const lens = new PerspectiveCamera(),
    center = new Vector3(-4.835, 1.425, -4.35)
  assert.ok(mirrorLens(lens, center, 6.55, new Vector3(-1, 1.57, -3.12), projection, 2.51))
  for (const dz of [-3.275, -1.725, 1.725, 3.275])
    for (const y of [-1, 1]) {
      const p = center
        .clone()
        .add(new Vector3(0, y * 1.255, dz))
        .project(lens)
      assert.ok(Math.abs(p.x - dz / 3.275) < 1e-8 && Math.abs(p.y - y) < 1e-8)
    }
})
