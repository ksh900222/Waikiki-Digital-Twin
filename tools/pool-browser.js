// Verify the mobile scene and actual render targets without patching the app.
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { chromium, webkit, devices } from 'playwright-core'
const base = process.env.SIMULATOR_URL || 'http://127.0.0.1:5117/'
const wk = !!process.env.WK
const browser = wk ? await webkit.launch() : await chromium.launch({ channel: 'chrome' })
const out =
  'previews/poolnight/' + (base.startsWith('https') ? 'live' : 'local') + (wk ? '-webkit' : '-chrome')
mkdirSync(out, { recursive: true })
try {
  const p = await browser.newPage(devices['iPhone 14'])
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 800))
  })
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  const shot = async (name) => {
    await p.waitForTimeout(350)
    await p.screenshot({ path: out + '/' + name + '.jpg', quality: 95 })
  }
  const go = async (key) => {
    await p.tap('#jump')
    await p.tap('#choices [data-key="' + key + '"]')
  }
  // Start at the public repository link, including a saved pool view.
  const entry = new URL('?place=pool&time=23:15&speed=0&metrics=1', base)
  await p.goto(entry.href, { timeout: 60000, waitUntil: 'commit' })
  await p.waitForURL(new URL('island.html' + entry.search, base).href, { timeout: 60000 })
  await p.waitForFunction(
    () =>
      window.islandStats?.resident &&
      !window.islandStats.pending &&
      document.querySelector('#loading').hidden,
    null,
    { timeout: 60000 },
  )
  assert.equal(await p.locator('body').getAttribute('data-profile'), 'phone')
  assert.equal(await p.locator('#choices .selected').getAttribute('data-key'), 'pool')
  assert.equal(await p.locator('#time span').innerText(), '23:15')
  assert.ok(await p.locator('#pace').isVisible())
  const original = new URL(await p.locator('#original').getAttribute('href'), p.url())
  assert.equal(original.searchParams.get('classic'), '1')
  assert.equal(original.searchParams.get('returnPlace'), 'pool')
  await p.evaluate(async () => {
    const { Scene } = await import('./three.module.min.js')
    const original = Scene.prototype.onBeforeRender
    window.passes = { pool: 0, sea: 0, main: 0 }
    Scene.prototype.onBeforeRender = function (renderer, scene, camera, ...args) {
      const water = scene.getObjectByName('Princess pool')
      if (water) {
        const target = renderer.getRenderTarget()
        const stats = window.passes
        // The main image may pass through the depth-based contact shader.
        if (!target || target.texture.name === 'Contact color') {
          stats.main++
          if (!stats.furniture) {
            stats.furniture = ['Lounger cushion', 'Pool parasol'].map((name) =>
              scene.children.some(
                (o) => o.name === name && o.visible && o.count > 0 && o.layers.test(camera.layers),
              ),
            )
          }
          stats.lamps = scene.getObjectByName('Splash Bar lights').material.uniforms.power.value
        } else if (camera.userData.shopReflection) {
          stats.windows = (stats.windows || 0) + 1
        } else if (camera.layers.mask === 2) {
          const doors = scene.getObjectByName('Kaiulani sliding doors')
          stats.doorMirror = doors.visible && doors.layers.test(camera.layers)
          stats.doorPower = doors.material.uniforms.lights.value
          stats.pool++
          stats.size = [target.width, target.height]
        } else stats.sea++
      }
      return original.call(this, renderer, scene, camera, ...args)
    }
  })
  const read = () => p.evaluate(() => window.passes)
  await p.waitForFunction(() => window.passes.pool > 0)
  assert.deepEqual((await read()).size, [256, 448])
  assert.equal((await read()).lamps, 1)
  assert.equal((await read()).doorMirror, true)
  assert.equal((await read()).doorPower, 1)
  assert.deepEqual((await read()).furniture, [true, true])
  await shot('portrait')
  await p.setViewportSize({ width: 844, height: 390 })
  await p.waitForFunction(() => window.passes.size[0] === 448)
  await shot('landscape')
  const idle = await read()
  await p.waitForTimeout(850)
  const after = await read()
  assert.ok(after.main > idle.main && after.pool - idle.pool <= 1)
  assert.equal(after.sea, 0)
  await p.tap('#time')
  await p.locator('#minute').evaluate((el) => {
    el.value = 760
    el.dispatchEvent(new Event('input'))
  })
  await p.tap('#time')
  await p.waitForFunction((n) => window.passes.lamps === 0 && window.passes.pool > n, after.pool)
  await p.waitForFunction(() => window.passes.doorPower === 0)
  await shot('day')
  await p.tap('#time')
  await p.tap('[data-time=night]')
  await p.tap('#time')
  await p.waitForFunction(() => window.passes.lamps === 1)
  await go('garden')
  await p.waitForSelector('#status', { state: 'hidden' })
  await shot('garden')
  await go('walk')
  await p.waitForTimeout(300)
  const town = await read()
  await p.waitForTimeout(1850)
  assert.equal((await read()).pool, town.pool)
  assert.equal((await read()).sea, 0)
  await go('wash')
  await p.waitForFunction(() => window.passes.sea > 0)
  await p.waitForSelector('#status', { state: 'hidden' })
  await shot('shore')
  assert.equal((await read()).pool, town.pool)
  await p.tap('#time')
  await p.tap('#findStar')
  await shot('stars')
  const shore = await read()
  await p.goto(new URL('island.html?place=pool&time=21:00&speed=0&hud=0', base).href)
  await p.waitForSelector('#loading', { state: 'hidden', timeout: 60000 })
  assert.equal(await p.locator('#hud').isVisible(), false)
  await shot('clean')
  await p.touchscreen.tap(495, 150)
  await p.waitForSelector('#jump')
  await p.goto(original.href)
  await p.waitForSelector('#loading', { state: 'hidden', timeout: 60000 })
  assert.equal(await p.locator('#pace').count(), 0)
  await p.tap('#latest')
  await p.waitForSelector('#pace')
  await p.waitForSelector('#loading', { state: 'hidden', timeout: 60000 })
  assert.equal(await p.locator('#choices .selected').getAttribute('data-key'), 'pool')
  assert.equal(await p.locator('#time span').innerText(), '23:15')
  assert.deepEqual(errors, [])
  console.log({ out, idle, after, town, shore })
} finally {
  await browser.close()
}
