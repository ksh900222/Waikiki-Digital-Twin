import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Scene } from '../public/three.module.min.js'
import { env } from '../public/environment.js'
import { local } from '../public/avenue.js'
import { princess, tower } from '../public/island/balconies.js'
import { slidingDoors } from '../public/island/lanaiGlass.js'

test('Kaiulani sliding doors face the balcony and preserve each bay across lighting changes', () => {
  const wings = [princess, tower]
  const build = () => slidingDoors(new Scene(), wings)
  const doors = build()
  const { position, bay, normal, opening } = doors.geometry.attributes
  assert.ok(doors.userData.poolMirror)
  assert.equal(doors.material.uniforms.lights, env.lamps)
  assert.equal(doors.material.uniforms.day, env.light)
  assert.equal(doors.material.uniforms.daylight, env.sunDir)
  assert.deepEqual(bay.array, build().geometry.attributes.bay.array)
  let n = 0
  const variations = new Set()
  for (const wing of wings) {
    for (let i = 0; i < wing.bays; i++) {
      for (let j = wing.first; j < wing.levels; j++) {
        variations.add(bay.getX(n))
        for (let vertex = 0; vertex < 4; vertex++) {
          const k = n + vertex
          const x = position.getX(k), z = position.getZ(k)
          const [along, depth] = wing.offset(i, ...local(x, z))
          assert.ok(Math.abs(along) < wing.width / 2)
          assert.ok(Math.abs(depth - 0.046) < 0.0001)
          assert.ok(wing.offset(i, ...local(x + normal.getX(k), z + normal.getZ(k)))[1] > 1)
          assert.ok(position.getY(k) >= wing.floor(j) - 0.0001 && position.getY(k) < wing.floor(j + 1))
          assert.ok(Math.abs(opening.getX(k) - Math.abs(along)) < 0.0001)
          assert.ok(Math.abs(opening.getY(k) + 0.195 - (wing.floor(j + 1) - wing.floor(j))) < 0.0001)
          assert.ok(Math.abs(opening.getZ(k) + wing.edge(wing.width / 2) - wing.edge(0)) < 0.0001)
          assert.equal(bay.getW(k), bay.getW(n))
        }
        n += 4
      }
    }
  }
  assert.equal(n, position.count)
  assert.equal(n / 4, 500)
  assert.ok(variations.size > 490)
})
