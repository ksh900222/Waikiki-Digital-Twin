import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3 } from '../public/three.module.min.js'
import { projection } from '../public/island/showrooms.js'
import { entries, floorAt } from '../public/island/laylow.js'
import { landingLens } from '../public/island/landingGlass.js'

test('Approaches rise continuously and reach a level landing before the door', () => {
  assert.equal(floorAt(undefined, -5), 0)
  for (const entry of Object.values(entries)) {
    let height = 0
    for (let i = 0; i < 800; i++) {
      const next = floorAt(entry, -i / 100)
      assert.ok(next >= height && next - height < 0.006)
      height = next
    }
    assert.equal(floorAt(entry, -0.8), 0)
    assert.equal(floorAt(entry, 1 - entry.door), entry.rise)
    assert.equal(height, entry.rise)
  }
  for (const z of [-2.4, -2.9, -3.2]) assert.equal(floorAt(entries['Seoul Tofu House'], z), 0.765)
})

test('Landing reflection maps the full door from either side and skips a coplanar eye', () => {
  const lens = new PerspectiveCamera()
  for (const e of Object.values(entries)) {
    assert.equal(landingLens(lens, e, new Vector3(0, 1.6, -e.door), projection), false)
    for (const d of [-2, -0.08, 0.5, 4]) {
      const eye = new Vector3(0.72, 1.58 + floorAt(e, d - e.door), d - e.door)
      assert.ok(landingLens(lens, e, eye, projection))
      assert.ok(Math.abs(lens.position.z + e.door + d) < 1e-6)
      for (const side of [-1, 1])
        for (const top of [0, 1]) {
          const p = new Vector3((side * e.width) / 2, e.rise + 2.18 * top, -e.door).project(lens)
          assert.ok(Math.abs(p.x + Math.sign(d) * side) < 1e-6)
          assert.ok(Math.abs(p.y - (2 * top - 1)) < 1e-6)
          assert.ok(Math.abs(p.z + 1) < 1e-6)
        }
    }
  }
})

test('Earls street entrance rises continuously to the dining landing with a clear stair axis', async () => {
  const { earls, earlViews, earlFront, approach } = await import('../public/island/earls.js')
  const { fit } = await import('../public/island/tenants.js')
  let opening
  const facade = new Proxy({
    sub: () => facade,
    room(...args) { opening = args },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  earlFront(facade)
  const [, , , width, , name, tile, panels] = opening
  assert.deepEqual(panels, [])
  assert.equal(name, earls)
  assert.equal(fit(name, tile, width).stairs, approach)
  let last = 0
  for (let i = 0; i < 1200; i++) {
    const elevation = floorAt(approach, -i / 100)
    assert.ok(elevation >= last && elevation - last < 0.006)
    last = elevation
  }
  assert.equal(floorAt(approach, earlViews.entry[2]), 0)
  assert.equal(floorAt(approach, earlViews.landing[2]), approach.rise)
  assert.equal(last, approach.rise)
})
