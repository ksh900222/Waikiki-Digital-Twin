import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { contains, makeMap } from '../public/map.js'
import { major, minor, centre, rim, poolUV, ropeX, ropeHalf } from '../public/island/pool.js'
import { controller } from '../public/island/routes.js'
import { occluders, hidden } from '../public/island/culling.js'

const read = (path) => readFileSync(new URL('../public/' + path, import.meta.url))
test('Every light page is paired with features in the correct 80 m cell', () => {
  const base = gunzipSync(read('island/base.bin'))
  const { keys, barriers } = JSON.parse(base.subarray(512 * 512))
  assert.ok(barriers.length > 3000)
  const actual = readdirSync(new URL('../public/island/tiles/', import.meta.url))
  assert.deepEqual(actual.sort(), keys.map((k) => k + '.bin').sort())
  const groups = new Set(),
    styles = new Set()
  for (const key of keys) {
    const [i, j] = key.split('_').map(Number)
    const body = gunzipSync(read('island/tiles/' + key + '.bin'))
    for (let y = 0; y < 32; y++)
      for (let x = 0; x < 32; x++) {
        let sum = 0
        for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) sum += body[(4 * y + v) * 128 + 4 * x + u]
        assert.equal(Math.round(sum / 16), base[((j + 8) * 32 + y) * 512 + (i + 8) * 32 + x])
      }
    for (const [type, x, z, ...detail] of JSON.parse(body.subarray(16384))) {
      groups.add(type)
      if (type === 'wall') {
        assert.equal(detail.length, 8)
        styles.add(detail.at(-1))
      }
      assert.ok(Math.abs(x - 80 * i - 40) <= 40.001 && Math.abs(z - 80 * j - 40) <= 40.001)
      assert.ok(detail.every((v) => Number.isFinite(v) || typeof v === 'boolean'))
    }
  }
  assert.equal(groups.size, 7)
  assert.deepEqual([...styles].sort(), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
})
test('Occlusion excludes objects behind complete walls and preserves silhouettes, nearby props and upper floors', () => {
  for (const [a, b] of [
    [-10, 10],
    [10, -10],
  ]) {
    const walls = occluders([[a, 5, b, 5, 23]], 0, 0, 3.85)
    assert.ok(hidden(walls, 0, 20, 1, 8))
    assert.ok(!hidden(walls, 0, 20, 1, 30))
    assert.ok(!hidden(walls, 0, 3, 1, 8))
    assert.ok(!hidden(walls, 0, -20, 1, 8))
    assert.ok(!hidden(walls, 19, 10, 2, 8))
  }
})
for (const [file, total] of [
  ['furniture', 4],
  ['parasol', 1],
])
  test(file + ' Blender meshes are complete with unit normals', () => {
    const data = read('island/' + file + '.bin')
    let i = 0
    for (let g = 0; g < total; g++) {
      const count = data.readUInt32LE(i)
      assert.ok(count > 100 && count % 3 === 0)
      i += 4
      for (let n = 0; n < count; n++, i += 24) {
        const v = Array.from({ length: 6 }, (_, k) => data.readFloatLE(i + k * 4))
        assert.ok(v.every(Number.isFinite))
        assert.ok(Math.abs(Math.hypot(...v.slice(3)) - 1) < 0.005)
      }
    }
    assert.equal(i, data.byteLength)
  })
test('Princess waterline matches the elongated NW-SE outline and the shallow-end divider', () => {
  const map = makeMap(JSON.parse(read('assets/waikiki.json')))
  const ring = map.pools.find((p) => contains(p, ...centre))
  assert.ok(ring)
  const [x, z] = rim(0)
  assert.ok(x > centre[0] && z > centre[1] && Math.abs(x - centre[0] - (z - centre[1])) < 0.01)
  const width = Math.hypot(...poolUV(...rim(Math.PI / 2)))
  const length = Math.hypot(...poolUV(...rim(0)))
  assert.ok(Math.abs(length / width - 1.68) < 0.02)
  assert.ok(Math.abs((ropeX / major) ** 2 + (ropeHalf / minor) ** 2 - 1) < 1e-6)
  for (let j = 0; j < 160; j++) {
    const a = (j * Math.PI) / 80
    const [u, v] = poolUV(...rim(a))
    assert.ok(Math.abs((u / major) ** 2 + (v / minor) ** 2 - 1) < 1e-6)
    const [dx, dz] = rim(a, 0.22).map((t, i) => t - rim(a)[i])
    assert.ok(Math.abs(Math.hypot(dx, dz) - 0.22) < 1e-6)
  }
  const nav = controller(map, () => {})
  nav.go('pool-plan')
  assert.ok(nav.s.air && nav.s.pitch < -1.55 && Math.hypot(nav.s.x - centre[0], nav.s.z - centre[1]) < 0.5)
})
for (const [key, minLength] of [
  ['pool', 60],
  ['princess', 49],
  ['canal', 520],
  ['kuhio-ave', 311],
]) {
  test(key + ' stays on its own route and resumes after manual input', () => {
    const map = makeMap(JSON.parse(read('assets/waikiki.json')))
    const nav = controller(map, () => {})
    nav.go(key)
    nav.tour()
    const s = nav.s
    let length = 0
    for (let k = 0; k < 8000 && s.tour; k++) {
      if (k === 150) {
        s.keys.add('ArrowLeft')
        nav.tick(0.05)
        assert.ok(!s.tour)
        s.keys.clear()
        nav.tour()
      }
      const { x, z } = s
      nav.tick(0.05)
      const d = Math.hypot(x - s.x, z - s.z)
      assert.ok(d < 0.4)
      length += d
      if (key === 'pool') {
        const [u, v] = poolUV(s.x, s.z)
        assert.ok(Math.hypot(u / major, v / minor) > 1.1)
      }
      assert.ok(!map.blocked(s.x, s.z) && !contains(map.canal, s.x, s.z))
    }
    assert.ok(!s.tour && length > minLength)
  })
}

test('District stops have clear ground and usable original tour destinations', async () => {
  const { comparison, destinations } = await import('../public/island/stops.js')
  const { places } = await import('../public/navigation.js')
  const map = makeMap(JSON.parse(read('assets/waikiki.json')))
  assert.equal(new Set(places.map(([id]) => id)).size, places.length)
  for (const [id, , x, z, y, u, v] of destinations) {
    assert.equal(y, 0)
    assert.ok(!map.blocked(x, z), id)
    assert.ok(Math.hypot(u - x, v - z) > 2, id)
    assert.ok(
      places.some(([key]) => key === comparison(id) && key !== id),
      id,
    )
  }
})
