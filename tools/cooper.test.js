import test from 'node:test'
import assert from 'node:assert/strict'
import {
  cooperFront,
  cafeFront,
  shuttered,
  cooperRoofs,
  zigu,
  nature,
  aloh,
  tapas,
  upperTenant,
} from '../public/island/cooper.js'
import { Scene } from '../public/three.module.min.js'

test('413 and 407 keep the first-floor courtyard and cafe doors clear and both bars above street level', () => {
  const rooms = []
  const f = new Proxy(
    {
      sub: () => f,
      room: (x, y, z, w, h, name, tile, panes) => rooms.push({ w, h, y: y - h / 2, name, panes }),
    },
    { get: (o, k) => o[k] ?? (() => {}) },
  )
  shuttered(f)
  assert.equal(rooms.length, 0)
  cooperFront(f)
  cafeFront(f)
  assert.deepEqual(
    rooms.map((r) => r.name),
    [zigu, nature, aloh, tapas],
  )
  for (const { name, w, panes, y } of rooms) {
    assert.ok(panes.length > 2)
    assert.equal(upperTenant(name), y > 5)
    if (!upperTenant(name)) assert.ok(Math.abs(y - 2.235) < 1e-5)
    for (const [u, , z, width] of panes) {
      assert.equal(z, 0.051)
      assert.ok(Math.abs(u) + width / 2 < w / 2)
      if (!upperTenant(name)) assert.ok(Math.abs(u) - width / 2 > 1)
      if (name === zigu) assert.ok(u - width / 2 > 1.1)
    }
  }
})
test('Stepped roof mesh leaves the uncovered part of the Cooper courtyard open', () => {
  const scene = new Scene()
  cooperRoofs(scene)
  const g = scene.children[0].geometry
  const pos = g.getAttribute('position')
  const c = Math.cos(-2.2974),
    s = Math.sin(-2.2974)
  let left = false,
    back = false
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) - 32,
      z = pos.getZ(i) + 387.85
    const u = x * c - z * s,
      v = x * s + z * c
    assert.ok(Number.isFinite(u + v + pos.getY(i)))
    assert.ok(!(u < -5 && v > -14))
    if (u < -6) left = true
    if (v < -20) back = true
  }
  assert.ok(left && back)
  g.dispose()
})
