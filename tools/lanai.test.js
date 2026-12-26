import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { local } from '../public/avenue.js'
import { makeMap } from '../public/map.js'
import { controller } from '../public/island/routes.js'
import { rooms, tower, princess } from '../public/island/balconies.js'
import { comparison } from '../public/island/stops.js'
const data = JSON.parse(readFileSync(new URL('../public/assets/waikiki.json', import.meta.url)))

test('Adjacent scalloped balconies meet and follow their own wall', () => {
  for (const wing of [tower, princess]) {
    const w = wing.width / 2
    assert.ok(wing.edge(0) > wing.edge(w))
    for (let i = 1; i < wing.bays; i++) {
      const a = wing.point(i - 1, w, wing.edge(w)),
        b = wing.point(i, -w, wing.edge(-w))
      assert.ok(Math.hypot(...a.map((x, k) => x - b[k])) < 1e-8)
    }
  }
})

for (const { id, wing, i, j, eye = 1.58, depth, pitch } of rooms) {
  test(id + ' stays between the door and curved rail when panning, walking and using touch', () => {
    const nav = controller(makeMap(data), () => {})
    const { s } = nav
    nav.go(id)
    assert.equal(comparison(id), 'biki')
    assert.ok(s.air && Math.abs(s.pitch - pitch) < 1e-6)
    const point = () => wing.offset(i, ...local(s.x, s.z))
    const [x, z] = point()
    assert.ok(Math.abs(x) < 1e-6 && Math.abs(z - depth) < 1e-6)
    const initial = s.yaw
    nav.tour()
    nav.tick(0.19)
    assert.ok(s.tour && s.yaw !== initial)
    assert.ok(Math.abs(point()[1] - z) < 1e-6)
    s.pace = 8
    s.keys.add('ShiftLeft')
    for (const [strafe, forward] of [
      [1, 1],
      [0, -1],
      [-1, 1],
      [1, -1],
      [0, 1],
    ]) {
      s.joy = [strafe, forward]
      for (let n = 0; n < 48; n++) {
        nav.tick(0.12)
        const [dx, d] = point()
        assert.ok(!s.tour && Math.abs(dx) < wing.width / 2 && d > 0.29 && d < wing.edge(dx) - 0.1)
        assert.equal(s.y, wing.floor(j) + eye)
      }
    }
    s.keys.clear()
    s.joy = [0, 0]
    nav.elevate(70)
    assert.equal(s.y, wing.floor(j) + eye)
    nav.mode(false)
    assert.equal(s.place, 'garden')
    assert.ok(!s.air && s.y < 5)
    nav.go(id)
    nav.mode(true)
    assert.equal(s.place, 'overlook')
  })
}
