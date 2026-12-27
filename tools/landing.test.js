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

test('Beachcomber keeps the lobby landing level and a second short climb to the cafe and pool', async () => {
  const { aroma, aromaViews, cafeRoute, beachPortal } = await import('../public/island/beachcomber.js')
  const { fit } = await import('../public/island/tenants.js')
  let opening
  const facade = new Proxy({
    sub: () => facade,
    room(...args) { opening = args },
  }, { get: (obj, key) => obj[key] ?? (() => {}) })
  beachPortal(facade)
  const [, , , width, , name, tile, panels] = opening
  const spec = fit(name, tile, width)
  assert.equal(name, aroma)
  assert.equal(spec.stairs, cafeRoute)
  assert.deepEqual(panels, [])
  const at = key => floorAt(spec.stairs, aromaViews[key][2])
  assert.equal(at('entry'), 0)
  assert.ok(at('case') > 0 && at('case') < at('lobby'))
  assert.equal(at('lobby'), at('salon'))
  assert.ok(at('counter') > at('lobby'))
  assert.equal(at('counter'), at('deck'))
  assert.equal(at('deck'), cafeRoute.rise)
  assert.ok(aromaViews.glass[2] > -cafeRoute.door && aromaViews.deck[2] < -cafeRoute.door)
  const lens = new PerspectiveCamera()
  for (const key of ['glass', 'deck']) {
    const [, x, z] = aromaViews[key]
    assert.ok(landingLens(lens, cafeRoute, new Vector3(x, at(key) + 1.57, z), projection))
    assert.ok(Math.abs(lens.position.z + z + 2 * cafeRoute.door) < 1e-6)
  }
})

test('Banyan Court keeps the ground floor clear and the historical store above the bridge', async () => {
  const { courtViews, courtPortal, courtRoute, honolua } = await import('../public/island/banyanCourt.js')
  const { fit } = await import('../public/island/tenants.js')
  let opening
  courtPortal({ solid() {}, box() {}, lamp() {}, sign() {}, room(...args) { opening = args } })
  const [, , , width, , name, tile, panels] = opening
  assert.equal(name, honolua)
  assert.equal(fit(name, tile, width).stairs, courtRoute)
  assert.deepEqual(panels, [])
  const at = key => floorAt(courtRoute, courtViews[key][2])
  assert.equal(at('entry'), 0)
  assert.ok(at('case') > 0 && at('case') < at('bridge'))
  for (const key of ['bridge', 'glass', 'salon', 'shirts', 'deck']) assert.equal(at(key), courtRoute.rise)
  const [, x, z, yaw] = courtViews.glass
  const hit = x + Math.tan(yaw) * (z + courtRoute.door)
  assert.ok(hit > courtRoute.gap && hit < courtRoute.width / 2)
  assert.ok(courtViews.deck[2] < -courtRoute.door)
})

test('Royal Hawaiian counter and terrace reflections crop to their own offsets and heights', async () => {
  const { royalPanes } = await import('../public/island/royal353.js')
  for (const pane of Object.values(royalPanes)) {
    const lens = new PerspectiveCamera()
    for (const sign of [-1, 1]) {
      assert.ok(landingLens(lens, pane, new Vector3(-0.81, 1.57, sign - pane.door), projection))
      for (const side of [-1, 1]) for (const top of [0, 1]) {
        const corner = new Vector3(pane.x + side * pane.width / 2, pane.rise + top * pane.height, -pane.door)
        corner.project(lens)
        assert.ok(Math.abs(corner.x + sign * side) < 1e-6)
        assert.ok(Math.abs(corner.y - (2 * top - 1)) < 1e-6)
      }
    }
  }
})

test('Waikolu service windows share one right-wall reflection with a clear pickup gap', async () => {
  const { plazaPane: pane } = await import('../public/island/seasideFood.js')
  const lens = new PerspectiveCamera()
  for (const z of [-16.212, -12.45, -17.64]) {
    const eye = new Vector3(0.83, 1.62, z)
    assert.ok(landingLens(lens, pane, eye, projection))
    assert.ok(Math.abs(lens.position.x - (2 * pane.door - eye.x)) < 1e-6)
    for (const s of [-1, 1]) {
      for (const edge of [pane.gap, pane.width / 2]) {
        const point = new Vector3(pane.door, pane.rise, pane.x + s * edge).project(lens)
        assert.ok(Math.abs(point.x + 2 * s * edge / pane.width) < 1e-6)
        assert.ok(Math.abs(point.y + 1) < 1e-6)
      }
    }
  }
})
