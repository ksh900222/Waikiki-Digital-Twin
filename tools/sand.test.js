import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Scene, Mesh, BoxGeometry, Vector3 } from '../public/three.module.min.js'
import { env } from '../public/environment.js'
import { along, across, makeMap, toWorld } from '../public/map.js'
import { sandContacts } from '../public/sand.js'

const map = makeMap(JSON.parse(readFileSync('public/assets/waikiki.json')))
for (const step of [2, 3, 4]) {
  test(`Walkers and moving shadows follow the rendered ${step} m beach strips`, () => {
    const scene = new Scene()
    const contacts = sandContacts(scene, map, step, 1)
    const [shadow] = scene.children
    const body = new Mesh(new BoxGeometry(0.5, 3.5, 0.3))
    body.geometry.computeBoundingBox()
    const floor = (x, z) => {
      const u = along(x, z)
      const a = step * Math.floor(u / step)
      const t = (u - a) / step
      return 0.122 * ((1 - t) * map.beach(a) + t * map.beach(a + step) - across(x, z))
    }
    for (let u = -184.5; u <= 228; u += 1) {
      const [x, z] = toWorld(u, map.beach(u) - 3)
      body.position.set(x, 0, z)
      body.rotation.y = u
      env.sunDir.value.set(Math.cos(u), 0.28, Math.sin(u)).normalize()
      contacts.place(body, true, 7)
      contacts.flush()
      for (const side of [-1, 1]) {
        const p = new Vector3(0.13 * side, 0, 0.31 * side).applyMatrix4(body.matrix)
        assert.ok(Math.abs(p.y - floor(p.x, p.z) + 0.009) < 1e-6)
      }
      const pos = shadow.geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        assert.ok(Math.abs(pos.getY(i) - floor(pos.getX(i), pos.getZ(i)) - 0.002) < 0.00001)
      }
      assert.ok(shadow.visible)
    }
    contacts.place(body, false, 55)
    contacts.flush()
    assert.equal(shadow.visible, false)
    env.sunDir.value.set(0, -1, 0)
    contacts.place(body, false, 2)
    contacts.flush()
    assert.equal(shadow.geometry.drawRange.count, 0)
  })
}
