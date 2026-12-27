import test from 'node:test'
import assert from 'node:assert/strict'
import { cafeInterior, isCafePlan } from '../public/island/cafes.js'
import { fit } from '../public/island/tenants.js'

const locations = {
  'Cafe Nene': 10.51,
  'Halekulani Bakery': 8.28,
  Banán: 9.07,
  'Honolulu Coffee': 8.19,
  'Hala Tree Cafe': 8.76,
  'Kai Coffee': 8.38,
  'Hawaiian Aroma Caffe': 8.75,
  'KONA Coffee Purveyors': 8.44,
}
function plan(name) {
  const spec = fit(name, 0, locations[name]),
    solids = [],
    pieces = []
  const frame = (x = 0, z = 0, angle = 0) => {
    const put = (kind, u, v, t, w, h, d) => {
      assert.ok([u, v, t, w, h, d].every(Number.isFinite) && Math.min(w, h, d) > 0, kind)
      pieces.push({ kind, x, z, angle, w, h, d })
    }
    const foot = (w, d) => {
      const c = Math.abs(Math.cos(angle)),
        s = Math.abs(Math.sin(angle))
      solids.push({ x, z, dx: (w * c + d * s) / 2, dz: (d * c + w * s) / 2 })
    }
    return { put, foot, box: (...args) => put('box', ...args) }
  }
  const noop = () => {}
  cafeInterior(
    { name, spec, h: 3.11 },
    { frame, till: noop, cafe: noop, seat: noop, pendant: noop, rack: noop },
  )
  return { solids, pieces }
}
test('Branch-specific service counters leave a clear arrival area', () => {
  for (const name of Object.keys(locations)) {
    assert.ok(isCafePlan(name))
    const { solids } = plan(name)
    assert.ok(solids.length > 0)
    for (const { x, z, dx, dz } of solids)
      assert.ok(Math.abs(x) > dx + 0.2 || Math.abs(z + 0.37) > dz + 0.2, name)
  }
})
test('Bakery cases turn a corner, Hala Tree has side glazing, Banán has a continuous service ledge', () => {
  const glass = (name) => plan(name).pieces.filter((p) => p.kind === 'glass')
  assert.ok(glass('Halekulani Bakery').some((p) => p.angle === -Math.PI / 2))
  assert.ok(glass('Halekulani Bakery').some((p) => p.angle === 0))
  assert.equal(glass('Hala Tree Cafe')[0].angle, Math.PI / 2)
  assert.ok(plan('Banán').solids.some((s) => s.dx === locations.Banán / 2 && s.z < -2))
})
