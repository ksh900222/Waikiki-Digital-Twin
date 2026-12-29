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
  ['marine', 3],
  ['carving', 1],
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
  ['passage', 29],
  ['garden', 58],
  ['tiki', 63],
  ['arrival', 17],
  ['surf', 120],
  ['wash', 120],
  ['to-sea', 212],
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
  map.streets = JSON.parse(read('assets/streets.json'))
  const { sheratonFootprint } = await import('../public/island/sheratonPlan.js')
  sheratonFootprint(map)
  // shoreline() opens the ground-floor dining room on the island route.
  map.openGround = (await import('../public/island/dukesPlan.js')).diningRoom
  const { openLobby } = await import('../public/island/sheratonLobbyPlan.js')
  openLobby(map)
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

test('Speed control accelerates travel, preserves yaw rate and stops at a thin obstacle', () => {
  const map = makeMap(JSON.parse(read('assets/waikiki.json')))
  const nav = controller(map, () => {})
  const { s } = nav
  nav.go('passage')
  assert.deepEqual(
    Array.from({ length: 4 }, () => nav.cyclePace()),
    [2, 4, 8, 1],
  )
  const { x, z } = s
  const walk = () => {
    nav.go('passage')
    s.keys.add('KeyW')
    nav.tick(0.12)
    return Math.hypot(s.x - x, s.z - z)
  }
  const distance = walk()
  for (let i = 0; i < 3; i++) nav.cyclePace()
  assert.ok(Math.abs(walk() - 8 * distance) < 0.001)
  s.keys.add('ShiftLeft')
  assert.ok(Math.abs(walk() - 8 * distance) < 0.001)
  s.keys.clear()
  s.keys.add('ArrowRight')
  const yaw = s.yaw
  nav.tick(0.12)
  assert.ok(Math.abs(s.yaw - yaw - 0.168) < 1e-5)
  nav.go('passage')
  map.blocked = (u) => u > x + 0.51 && u < x + 0.63
  s.keys.clear()
  s.keys.add('KeyW')
  s.yaw = Math.PI / 2
  for (let i = 0; i < 10; i++) nav.tick(0.12)
  assert.ok(s.x > x + 0.38 && s.x <= x + 0.51)
})

test('The 8x resort walk reaches the swash in under 16 seconds and stops on dry sand', () => {
  const map = makeMap(JSON.parse(read('assets/waikiki.json')))
  const nav = controller(map, () => {})
  nav.go('to-sea')
  nav.s.pace = 8
  nav.tour()
  for (let i = 0; i < 160 && nav.s.tour; i++) nav.tick(0.1)
  const { x, z, tour } = nav.s
  assert.ok(!tour && map.distance(x, z) > -6 && map.distance(x, z) < 0)
})

test('Sheraton cutback clears the lily pond and retains one outward-facing Kahala entrance', async () => {
  const { sheratonFootprint, lilyPond, plaza, landingRise } = await import('../public/island/sheratonPlan.js')
  const map = makeMap(JSON.parse(read('assets/waikiki.json')))
  map.streets = JSON.parse(read('assets/streets.json'))
  sheratonFootprint(map)
  for (const [x, z] of lilyPond) {
    assert.ok(contains(plaza, x, z))
    assert.equal(map.roof(x, z), 0)
  }
  const stores = map.streets.fronts.filter((row) => row[4] === 'Kahala')
  assert.equal(stores.length, 1)
  const [[x, z, a]] = stores
  assert.ok(map.roof(x - Math.sin(a), z - Math.cos(a)) > 0)
  assert.equal(map.roof(x + Math.sin(a), z + Math.cos(a)), 0)
  assert.equal(landingRise(-312, -17), 0.42)
  assert.equal(landingRise(-312, -13), 0)
})

test('Sheraton lobby connects the pool steps to Don Ho Lane in both directions', async () => {
  const { openLobby, lobbyWalk } = await import('../public/island/sheratonLobbyPlan.js')
  const { sheratonFootprint } = await import('../public/island/sheratonPlan.js')
  const map = makeMap(JSON.parse(read('assets/waikiki.json')))
  map.streets = JSON.parse(read('assets/streets.json'))
  sheratonFootprint(map)
  openLobby(map)
  assert.ok(map.blocked(-330, -40), 'tower outside the lobby stays solid')
  const nav = controller(map, () => {})
  for (const [id, [x, z]] of [
    ['sheraton-steps', lobbyWalk.at(-1)],
    ['sheraton-drive', lobbyWalk[0]],
    ['sheraton-lobby', lobbyWalk.at(-1)],
    ['sheraton-exit', lobbyWalk.at(-1)],
  ]) {
    nav.go(id)
    nav.tour()
    nav.s.pace = 8
    let passedScreen = false
    for (let i = 0; i < 400 && nav.s.tour; i++) {
      if (nav.s.z < -130 && nav.s.z > -143) {
        assert.ok(nav.s.x < -300, 'walk behind the valet piers')
        passedScreen = true
      }
      nav.tick(0.05)
      assert.ok(!map.blocked(nav.s.x, nav.s.z))
    }
    assert.ok(passedScreen && !nav.s.tour && Math.hypot(nav.s.x - x, nav.s.z - z) <= 0.5, id)
  }
})

test('Royal Hawaiian Center walks cross the open gallery or Grove and reach both sidewalks', async () => {
  const { openLobby } = await import('../public/island/sheratonLobbyPlan.js')
  const { sheratonFootprint } = await import('../public/island/sheratonPlan.js')
  const { openCenter, centerRoutes } = await import('../public/island/centerPlan.js')
  const { avenue } = await import('../public/avenue.js')
  const map = makeMap(JSON.parse(read('assets/waikiki.json')))
  map.streets = JSON.parse(read('assets/streets.json'))
  sheratonFootprint(map)
  openLobby(map)
  openCenter(map)
  assert.ok(map.blocked(...avenue(-290, 72)), 'retail unit stays solid')
  assert.ok(map.blocked(...avenue(-218, 68)), 'stream bank stays solid')
  assert.ok(!map.blocked(...avenue(-226, 46)), 'footbridge is open below')
  const nav = controller(map, () => {})
  for (const [id, points] of Object.entries(centerRoutes)) {
    const [x, z] = points.at(-1)
    nav.go(id)
    nav.tour()
    nav.s.pace = 8
    let crossing = false
    const [u, v] = avenue(...(id === 'center-grove' ? [-225, 49] : [-272, 45]))
    for (let i = 0; i < 640 && nav.s.tour; i++) {
      nav.tick(0.045)
      if (Math.hypot(nav.s.x - u, nav.s.z - v) < 2) crossing = true
      assert.ok(!map.blocked(nav.s.x, nav.s.z), id)
    }
    assert.ok(crossing && !nav.s.tour && Math.hypot(nav.s.x - x, nav.s.z - z) < 0.51, id)
  }
})
