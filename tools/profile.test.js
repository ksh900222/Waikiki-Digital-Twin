import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { deviceType, selectProfile, resolutionController, pixelRatio } from '../public/profile.js'
const setup = (name) => selectProfile({}, new URLSearchParams('profile=' + name))
test('explicit and desktop-mode iPads, touch laptops and phones', () => {
  for (const [userAgent, maxTouchPoints, name] of [
    ['iPhone; CPU iPhone OS 18 like Mac OS X', 5, 'phone'],
    ['Android 15 Pixel Mobile', 5, 'phone'],
    ['iPad; CPU OS 18', 0, 'ipad'],
    ['Macintosh; Intel Mac OS X', 5, 'ipad'],
    ['Android 14 SM-X', 5, 'ipad'],
    ['Macintosh; Intel Mac OS X', 0, 'desktop'],
    ['Windows NT 10.0; Win64', 10, 'desktop'],
  ])
    assert.equal(deviceType({ userAgent, maxTouchPoints }), name)
  assert.equal(deviceType({ userAgentData: { mobile: true } }), 'phone')
})
test('profile overrides and legacy links', () => {
  const choose = (q) => selectProfile({ userAgent: 'iPhone' }, new URLSearchParams(q)).name
  assert.equal(choose('profile=ipad&lite=1'), 'ipad')
  assert.equal(choose('lite=0'), 'desktop')
  assert.equal(choose('lite=1'), 'phone')
  assert.equal(choose('profile=constructor&lite=xyz'), 'phone')
})
test('pixel budgets bound landscape, portrait and high-density screens', () => {
  for (const profile of ['phone', 'ipad', 'desktop'].map(setup)) {
    for (const [x, y] of [
      [390, 844],
      [844, 390],
      [1194, 834],
      [3840, 2160],
    ]) {
      const ratio = pixelRatio(profile, x, y, 3, 1, 1)
      assert.ok(ratio <= profile.ratio)
      assert.ok(x * y * ratio * ratio <= profile.pixels + 1)
      assert.equal(pixelRatio(profile, x, y, 3, 1, 0.7), ratio * 0.7)
    }
  }
})
test('adaptive quality filters pauses, lowers density and recovers gradually', () => {
  for (const name of ['phone', 'ipad', 'desktop']) {
    const controller = resolutionController(setup(name))
    for (let i = 0; i < 20; i++) controller.sample(2)
    assert.equal(controller.scale, 1)
    for (let i = 0; i < 400; i++) controller.sample(0.065)
    assert.equal(controller.scale, 0.7)
    for (let i = 0; i < 100; i++) controller.sample(1 / 60)
    assert.equal(controller.scale, 0.7)
    for (let i = 0; i < 2100; i++) controller.sample(1 / 60)
    assert.equal(controller.scale, 1)
  }
})
test('Diamond Head heights and peak location', () => {
  const dem = readFileSync('public/assets/diamond-head.bin')
  assert.equal(dem.length, 321 * 257 * 2)
  let peak = 0,
    index = 0
  for (let i = 0; i < 321 * 257; i++) {
    const h = dem.readInt16LE(i * 2)
    if (h > peak) {
      peak = h
      index = i
    }
  }
  assert.ok(peak > 2250 && peak < 2400)
  assert.ok(Math.abs(800 + 8 * (index % 321) - 1584) < 45)
  assert.ok(Math.abs(760 + 8 * Math.floor(index / 321) - 1912) < 45)
})

test('desktop high quality keeps supersampling up to the UHD pixel budget', () => {
  const profile = setup('desktop')
  assert.equal(pixelRatio(profile, 1440, 900, 1, 1.5, 0.7), 1.5)
  assert.equal(pixelRatio(profile, 3840, 2160, 2, 1.5, 0.8), 1)
})
