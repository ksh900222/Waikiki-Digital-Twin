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
        body: js.replace('frame(last)', 'window.inspect={renderer,scene,nav,camera,map};frame(last)'),
      })
    })
    await p.goto(url + '?classic=1&place=overlook')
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
    for (const key of [
      'beach',
      'bay',
      'panorama',
      'west',
      'block',
      'outrigger',
      'walk',
      'portico',
      'market',
      'terrace',
      'gallery',
      'showroom',
      'arcade',
      'dukes',
      'stalls',
      'udon',
      'kuhio-ave',
    ]) {
      await p.evaluate((id) => window.inspect.nav.go(id), key)
      const s = await stats()
      assert.equal(s.fov, (key === 'panorama' ? 43 : 60) + (mode === 'phone' ? 11 : 0))
      if (key === 'showroom') {
        const detail = await p.evaluate(() => {
          const { scene } = window.inspect
          const cars = scene.children.find((o) => o.isInstancedMesh && o.name === 'Electric sedan')
          const glass = scene.children.find((o) => o.name === 'Showroom glass')
          return [
            cars?.count,
            glass?.material.transparent,
            scene.children.some((o) => o.visible && o.name === 'Shopper'),
          ]
        })
        assert.deepEqual(detail, [2, true, true])
      }
      if (mode === 'desktop' || ['beach', 'walk', 'market'].includes(key)) await capture(key)
    }
    const walk = await p.evaluate(async () => {
      const { nav, scene } = window.inspect
      const { places } = await import('./navigation.js')
      const { map } = window.inspect
      const blocked = places
        .filter(([key, label, x, z, air]) => !air && map.blocked(x, z))
        .map((row) => row[0])
      for (const start of ['block', 'center', 'walk', 'dukes', 'stalls', 'udon']) {
        nav.go(start)
        nav.tour()
        for (let i = 0; nav.s.tour && i < 5000; i++) {
          nav.tick(0.04)
          if (map.blocked(nav.s.x, nav.s.z)) blocked.push('promenade')
        }
        if (nav.s.tour) blocked.push(start)
      }
      const finished = !nav.s.tour
      nav.go('market')
      nav.s.keys.add('KeyW')
      const { x, z } = nav.s
      for (let i = 0; i < 240; i++) nav.tick(0.1)
      nav.s.keys.clear()
      const distance = Math.hypot(nav.s.x - x, nav.s.z - z)
      nav.go('walk')
      for (let n = 0; n < 5; n++) await new Promise(requestAnimationFrame)
      const cars = scene.children.filter(
        (o) => o.visible && o.name === 'Street traffic' && o.geometry.name !== '',
      )
      const start = cars.map((o) => o.position.clone())
      for (let n = 0; n < 4; n++) await new Promise(requestAnimationFrame)
      return {
        blocked,
        finished,
        distance,
        moving: cars.some((o, i) => o.position.distanceTo(start[i]) > 0.01),
      }
    })
    console.log('Street checks', walk)
    assert.deepEqual(walk.blocked, [])
    assert.ok(walk.finished && walk.distance > 44 && walk.moving)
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
    // Exercise the very first animation frame with a tour selected by URL.
    await p.goto(url + '?classic=1&place=dukes&auto=1')
    await p.waitForSelector('#loading', { state: 'hidden' })
    await p.waitForFunction(
      () => {
        const { s } = window.inspect.nav
        return s.tour && s.x > -86 && s.z < -137 && Math.cos(s.yaw) > 0.56
      },
      null,
      { timeout: 9000 },
    )
    await capture('dukes-tour')
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
