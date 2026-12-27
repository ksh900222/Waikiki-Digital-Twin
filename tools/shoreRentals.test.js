import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { avenue } from '../public/avenue.js'
import { makeMap } from '../public/map.js'
import { boats, desk, hut, rescue } from '../public/island/rentalPlan.js'

test('Outrigger canoe exports three finite Blender meshes with continuous normals and raised ends', () => {
  const file = readFileSync(new URL('../public/island/canoe.bin', import.meta.url))
  let offset = 0
  for (const length of [10.42, 10.59, 6.42]) {
    const count = file.readUInt32LE(offset)
    offset += 4
    assert.equal(count % 3, 0)
    let end = 0,
      keel = Infinity,
      peak = 0
    for (let i = 0; i < count; i++, offset += 24) {
      const [x, y, z, a, b, c] = Array.from({ length: 6 }, (_, k) => file.readFloatLE(offset + k * 4))
      assert.ok(Number.isFinite(x + y + z))
      assert.ok(Math.abs(Math.hypot(a, b, c) - 1) < 0.002)
      end = Math.max(end, Math.abs(x))
      if (Math.abs(x) < 0.1) keel = Math.min(keel, y)
      if (Math.abs(x) > length * 0.46) peak = Math.max(peak, y)
    }
    assert.ok(Math.abs(end * 2 - length) < 0.04)
    assert.ok(peak > keel + 0.26)
  }
  assert.equal(offset, file.length)
})

test('The desk, hut, tower and both ends of each canoe sit on dry beach outside the hotels', () => {
  const map = makeMap(JSON.parse(readFileSync(new URL('../public/assets/waikiki.json', import.meta.url))))
  for (const [u, v, a] of [desk, hut, rescue, ...boats]) {
    for (const t of [0, ...(boats.some((p) => p[0] === u) ? [-5.21, 5.21] : [])]) {
      const pt = avenue(u + t * Math.cos(a), v - t * Math.sin(a))
      assert.equal(map.floor(...pt), 2)
      assert.equal(map.blocked(...pt), false)
    }
  }
})
