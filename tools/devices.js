// Inspect the live scene in the test context only. The published application
// exposes no debug hooks, and the renderer and shaders run unmodified.
import { chromium, webkit, devices } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { selectProfile } from '../public/profile.js'
const url = process.env.SIMULATOR_URL || 'http://127.0.0.1:5010/'
mkdirSync('previews', { recursive: true })
for (const [mode, config] of [
  ['phone', devices['iPhone 14']],
  ['ipad', devices['iPad Pro 11 landscape']],
  ['desktop', { viewport: { width: 1200, height: 800 } }],
]) {
  const browser =
    mode === 'desktop'
      ? await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
      : await webkit.launch()
  try {
    const p = await browser.newPage(config)
    const errors = [],
      requests = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 550))
    })
    p.on('response', (r) => {
      requests.push(r.url().split('/').pop())
      if (r.status() >= 400) errors.push(r.url())
    })
    await p.route('**/main.js', async (route) => {
      const response = await route.fetch()
      const js = await response.text()
      assert.ok(js.includes('frame(last)'))
      await route.fulfill({
        response,
        body: js.replace('frame(last)', 'window.inspect={renderer,scene,nav,camera};frame(last)'),
      })
    })
    await p.goto(url)
    await p.waitForSelector('#loading', { state: 'hidden' })
    const profile = selectProfile({}, new URLSearchParams('profile=' + mode))
    assert.equal(await p.getAttribute('body', 'data-profile'), mode)
    assert.equal(await p.textContent('#device'), profile.label)
    for (const [small, file] of [
      [profile.compactSky, 'kloofendal_48d_partly_cloudy_puresky.jpg'],
      [profile.compactSky, 'qwantani_sunset_puresky.jpg'],
      [profile.compactWater, 'waternormals.jpg'],
    ]) {
      assert.ok(requests.includes((small ? 'm-' : '') + file))
      assert.ok(!requests.includes((small ? '' : 'm-') + file))
    }
    const stats = async () =>
      p.evaluate(async () => {
        for (let i = 0; i < 8; i++) await new Promise((r) => requestAnimationFrame(r))
        const { renderer, scene, camera } = window.inspect
        const sea = scene.children.find((o) => o.material?.uniforms?.mirrorMatrix)
        return {
          triangles: renderer.info.render.triangles,
          shadow: scene.children.find((o) => o.isDirectionalLight).shadow.map.width,
          reflection: sea.material.uniforms.mirrorMap.value?.image.width || 0,
          bytes: performance.getEntriesByType('resource').reduce((n, e) => n + e.encodedBodySize, 0),
          pixels: renderer.domElement.width * renderer.domElement.height,
          fov: camera.fov,
        }
      })
    const metrics = await stats()
    console.log(mode, metrics)
    assert.equal(metrics.shadow, profile.shadow)
    assert.equal(metrics.reflection, profile.reflection)
    assert.ok(
      metrics.triangles > 100000 &&
        metrics.triangles < { phone: 460000, ipad: 630000, desktop: 900000 }[mode],
    )
    assert.ok(metrics.pixels <= profile.pixels)
    await p.evaluate(() => (document.getElementById('hud').hidden = true))
    const capture = async (key) => {
      await p.screenshot({
        path:
          'previews/' + (url.startsWith('https') ? 'deployed' : 'updated') + '-' + mode + '-' + key + '.jpg',
        quality: 94,
        scale: 'css',
      })
    }
    await capture('overlook')
    for (const key of ['beach', 'bay', 'panorama', 'west']) {
      await p.evaluate((id) => window.inspect.nav.go(id), key)
      const s = await stats()
      assert.equal(s.fov, (key === 'panorama' ? 43 : 60) + (mode === 'phone' ? 11 : 0))
      if (mode === 'desktop' || key === 'beach') await capture(key)
    }
    const before = requests.length
    for (const [width, height] of [
      [420, 780],
      [820, 390],
      [1380, 850],
    ]) {
      await p.setViewportSize({ width, height })
      const s = await stats()
      assert.equal(s.shadow, profile.shadow)
      assert.ok(s.pixels <= profile.pixels)
      assert.equal(await p.getAttribute('body', 'data-profile'), mode)
    }
    assert.deepEqual(
      requests.slice(before).filter((x) => x.endsWith('.jpg')),
      [],
    )
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
