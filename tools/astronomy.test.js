import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../public/three.module.min.js'
import { skyFrame, directions, hawaiiClock, hstStamp, brightTarget } from '../public/astronomy.js'
import { atmosphere, env } from '../public/environment.js'
import { brightStars } from '../public/bright-stars.js'

const clock = (q) => hawaiiClock(new URLSearchParams(q))

test('Hawaii midnight, leap day and pause do not reset the sky to a fixed date', () => {
  const timer = clock('time=23:59&date=2028-02-28')
  assert.equal(timer.speed, 60)
  const state = timer.tick(0)
  assert.equal(state.instant, Date.UTC(2028, 1, 29, 9, 59))
  timer.tick(1)
  assert.equal(hstStamp(state.instant), '2028-02-29T00:00')
  timer.setSpeed(1440)
  timer.tick(0)
  timer.tick(60)
  assert.equal(hstStamp(state.instant), '2028-03-01T00:00')
  timer.setSpeed(0)
  timer.setMinute(732)
  timer.tick(60)
  timer.tick(120)
  assert.equal(hstStamp(state.instant), '2028-03-01T12:12')
  timer.setDate('2026-02-29')
  assert.equal(hstStamp(timer.tick(0).instant), '2028-03-01T12:12')
  timer.setDate('2027-11-27')
  assert.equal(hstStamp(timer.tick(0).instant), '2027-11-27T12:12')
})

test('current HST follows the device instant until the user changes time or speed', () => {
  let t = Date.UTC(2026, 11, 31, 9, 54)
  const timer = hawaiiClock(new URLSearchParams('time=now&speed=360'), () => t)
  assert.equal(timer.speed, 1)
  assert.equal(hstStamp(timer.tick(0).instant), '2026-12-30T23:54')
  t += 420000
  assert.equal(hstStamp(timer.tick(0).instant), '2026-12-31T00:01')
  timer.setMinute(0)
  assert.equal(timer.live, false)
  assert.equal(timer.tick(0).instant, t - 60000)
  timer.sync()
  assert.equal(timer.tick(0).instant, t)
})

test('seasonal presets face the right horizons, with altitude above the skyline', () => {
  for (const date of ['2026-06-21', '2026-12-21']) {
    const sunrise = clock('date=' + date + '&time=dawn').tick(0)
    const sunset = clock('date=' + date + '&time=sunset').tick(0)
    assert.ok(sunrise.sun.x > 0.8 && sunset.sun.x < -0.8)
    for (const sky of [sunrise, sunset]) assert.ok(sky.sun.y > 0 && sky.sun.y < 0.06)
  }
  assert.ok(
    clock('date=2026-06-21&time=sunset').tick(0).minute > clock('date=2026-12-21&time=sunset').tick(0).minute,
  )
})

test('the BSC stars rotate together through a sidereal day above Waikiki', () => {
  assert.equal(new Set(brightStars.map((row) => row[0])).size, 903)
  const instant = Date.UTC(2026, 2, 22, 7)
  const pos = (star, t) => star.clone().applyMatrix4(skyFrame(t))
  const pole = pos(new T.Vector3(0, 0, 1), Date.UTC(2000, 0, 1, 12))
  assert.ok(pole.z < 0 && Math.abs(pole.y - Math.sin((21.277 * Math.PI) / 180)) < 1e-7)
  const later = instant + 3600000
  const sirius = pos(directions[0], instant)
  assert.ok(sirius.x > pos(directions[0], later).x)
  for (const star of directions) {
    const start = pos(star, instant)
    assert.ok(start.distanceTo(pos(star, instant + 86164091)) < 0.00001)
    assert.ok(Math.abs(start.dot(sirius) - pos(star, later).dot(pos(directions[0], later))) < 1e-10)
  }
  assert.ok(brightTarget(clock('time=night').tick(0)).distanceTo(sirius) < 1e-7)
  assert.equal(brightTarget(clock('time=12:00').tick(0)), null)
})

test('one clock drives shadows, starlight, dusk lamps and the full moon over the water', () => {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(),
    renderer = { shadowMap: {} }
  const render = atmosphere(scene, renderer, {}, { name: 'phone', shadow: 1024 })
  const key = scene.children.find((o) => o.isDirectionalLight)
  const stars = scene.getObjectByName('Bright stars')
  const point = (query) => {
    const state = clock(query).tick(0)
    renderer.shadowMap.needsUpdate = false
    render(0, state, camera)
    assert.ok(renderer.shadowMap.needsUpdate)
    return key.position.clone().sub(key.target.position).normalize()
  }
  assert.ok(point('time=09:00').x > 0)
  assert.equal(stars.visible, false)
  assert.equal(env.lamps.value, 0)
  assert.ok(point('time=16:00').x < 0)
  point('time=18:50')
  assert.ok(env.lamps.value > 0 && env.lamps.value < 1)
  const moon = point('time=05:00&date=2026-04-02')
  assert.ok(moon.distanceTo(env.moonDir.value) < 1e-8)
  assert.equal(stars.visible, true)
  assert.equal(env.lamps.value, 1)
  assert.ok(env.moonLight.value > 0.95 && key.intensity > 0.28)
  point('time=01:00&date=2026-03-19')
  assert.equal(env.moonLight.value, 0)
  assert.equal(key.intensity, 0)
})

test('the rotated street preview aligns the same sky with Kalākaua Avenue', async () => {
  const { avenue, angle } = await import('../public/avenue.js')
  const params = new URLSearchParams('time=night')
  const map = hawaiiClock(params).tick(0)
  const block = hawaiiClock(params, Date.now, -angle).tick(0)
  for (const get of [(s) => s.sun, (s) => s.moon, brightTarget]) {
    const { x, z } = get(block)
    const [east, south] = avenue(x, z)
    assert.ok(Math.abs(east - get(map).x) < 1e-8 && Math.abs(south + 41 - get(map).z) < 1e-8)
  }
})
