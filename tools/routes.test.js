import { laneView } from '../public/inland.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { makeMap, toWorld, along, across } from '../public/map.js'
import { places, controller } from '../public/navigation.js'
const map = makeMap(JSON.parse(readFileSync('public/assets/waikiki.json')))
const create = () => controller(map, () => {})
test('geometry and metre projection', () => {
  assert.equal(readFileSync('public/assets/oahu.bin').length, 641 * 449 * 2)
  assert.ok(map.buildings.length > 1000)
  assert.equal(map.buildings.filter((b) => b.id === 49289160 && b.h > 100).length, 2)
  for (let u = -200; u <= 400; u += 5) {
    const p = toWorld(u, map.beach(u))
    assert.ok(Math.abs(along(...p) - u) < 1e-6)
    assert.ok(Math.abs(across(...p) - map.beach(u)) < 1e-6)
    assert.ok(Math.abs(map.floor(...p)) < 1e-6)
  }
})
test('presets start outside walls and above water', () => {
  const { go, s } = create()
  for (const [key] of places) {
    go(key)
    assert.equal(s.swim, key === 'bay')
    assert.ok(s.y > 0)
    if (s.air) assert.ok(s.y > map.roof(s.x, s.z), key)
    else assert.equal(map.blocked(s.x, s.z), false, key)
  }
})
for (const key of ['overlook', 'bay', 'beach'])
  test('tour completes without a wall or mode change: ' + key, () => {
    const { go, s, tour, tick } = create()
    go(key)
    tour()
    let n = 0
    while (s.tour && n++ < 5000) {
      tick(0.04)
      assert.equal(s.swim, key === 'bay')
      assert.equal(s.air, key === 'overlook')
      assert.ok(s.air ? s.y > map.roof(s.x, s.z) : !map.blocked(s.x, s.z))
    }
    assert.ok(n > 1000 && n < 5000)
  })
test('walk into ocean, swim back, switch to air and restore original position', () => {
  const { go, s, tick, mode } = create()
  go('beach')
  s.yaw = Math.PI
  s.keys.add('KeyW')
  for (let i = 0; i < 100; i++) tick(0.1)
  assert.ok(s.swim)
  const pos = [s.x, s.y, s.z]
  mode(true)
  mode(false)
  assert.deepEqual([s.x, s.y, s.z], pos)
  s.yaw = 0
  for (let i = 0; i < 100; i++) tick(0.1)
  assert.ok(!s.swim)
  assert.ok(!map.blocked(s.x, s.z))
  assert.ok(map.blocked(155, 56))
  assert.ok(map.blocked(100, -590))
})

test('promenade follows the avenue on foot and can be interrupted', () => {
  const { go, tour, tick, s } = create()
  go('center')
  tour()
  const start = [s.x, s.z]
  let steps = 0
  while (s.tour && steps++ < 5000) {
    tick(0.04)
    assert.ok(!s.air && !s.swim && !map.blocked(s.x, s.z))
  }
  assert.ok(steps < 5000 && Math.hypot(s.x - start[0], s.z - start[1]) > 390)
  go('walk')
  tour()
  tick(0.1)
  s.keys.add('KeyW')
  tick(0.1)
  assert.equal(s.tour, false)
})

test('the covered market arcade is open at eye level while the roof remains solid', () => {
  const { go, s, tick } = create()
  go('market')
  s.keys.add('KeyW')
  const start = [s.x, s.z]
  let covered = false
  for (let i = 0; i < 240; i++) {
    tick(0.1)
    if (map.roof(s.x, s.z) > 6) covered = true
  }
  assert.ok(covered && !map.roof(s.x, s.z))
  assert.ok(Math.hypot(s.x - start[0], s.z - start[1]) > 44)
})

test('Duke’s Lane tour reaches the Kūhiō storefronts via the mapped crossing without jumping', () => {
  const { go, tick, s, tour } = create()
  go('dukes')
  let x = s.x,
    z = s.z,
    length = 0,
    crossed = false
  tour()
  for (let i = 0; s.tour && i < 4000; i++) {
    tick(0.04)
    const step = Math.hypot(s.x - x, s.z - z)
    assert.ok(step < 0.08)
    assert.ok(!map.blocked(s.x, s.z))
    length += step
    x = s.x
    z = s.z
    if (Math.hypot(x - 71.35, z + 288.95) < 0.25) crossed = true
  }
  assert.ok(crossed && !s.tour && length > 265 && length < 267)
  assert.ok(Math.hypot(x - 102.81, z + 267.67) < 0.03)
  go('stalls')
  tour()
  tick(0.04)
  s.keys.add('KeyW')
  tick(0.1)
  s.keys.clear()
  assert.equal(s.tour, false)
  const pos = [s.x, s.z]
  tour()
  assert.ok(Math.hypot(s.x - pos[0], s.z - pos[1]) < 0.22)
})

test('roadside clearance excludes trees in roads and parked vehicles on crossings', () => {
  assert.equal(map.clearOfRoad(64.7, -293.5), false)
  assert.equal(map.clearOfRoad(71.35, -288.95, true), false)
  assert.equal(map.clearOfRoad(80, -274, true), true)
})

test('the first market frame clamps a negative timestamp to the start', () => {
  assert.deepEqual(laneView(-0.12), laneView(0))
})

test('market camera follows the heading of the path and turns toward the stalls', () => {
  for (const d of [0, 10, 17, 32, 40, 71, 112, 151, 205, 232, 244, 258]) {
    const a = laneView(d),
      b = laneView(d + 0.5)
    const forward = (b.x - a.x) * Math.sin(a.yaw) - (b.z - a.z) * Math.cos(a.yaw)
    assert.ok(forward > 0.38, 'direction at ' + d)
  }
  assert.ok(laneView(40).yaw > 1.1)
  assert.ok(laneView(258).yaw < 1.9)
})

test('the one-block walking tour covers 100 m and stops', () => {
  const { go, tour, tick, s } = create()
  go('block')
  const start = [s.x, s.z]
  tour()
  for (let i = 0; s.tour && i < 1750; i++) {
    tick(0.04)
    assert.ok(!map.blocked(s.x, s.z))
  }
  assert.equal(s.tour, false)
  assert.ok(Math.abs(Math.hypot(s.x - start[0], s.z - start[1]) - 100) < 0.01)
})

test('hotel arch admits a pedestrian and the reception desk stops them', () => {
  const { go, tick, s } = create()
  go('outrigger')
  const start = [s.x, s.z]
  s.keys.add('KeyW')
  for (let i = 0; i < 160; i++) tick(0.05)
  const distance = Math.hypot(s.x - start[0], s.z - start[1])
  assert.ok(distance > 12 && distance < 13)
})
