// Check the real render loop at both sides of the former distance cutoffs.
import assert from 'node:assert/strict'
import { chromium, devices } from 'playwright-core'
const base = process.env.SIMULATOR_URL || 'http://127.0.0.1:5117/'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const mobile of [true, false]) {
    const p = await browser.newPage(
      mobile ? devices['iPhone 14'] : { viewport: { width: 1000, height: 604 } },
    )
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text().slice(0, 500))
    })
    await p.route('**/main.js', async (r) => {
      const res = await r.fetch()
      await r.fulfill({
        response: res,
        body: (await res.text()).replace('frame(last)', 'window.inspect={nav,scene,map,profile};frame(last)'),
      })
    })
    await p.goto(new URL('island.html?place=passage&time=14:00&speed=0', base).href)
    await p.waitForSelector('#loading', { state: 'hidden', timeout: 50000 })
    const results = await p.evaluate(async () => {
      const { nav, scene, map, profile } = window.inspect
      const out = { profile: profile.name }
      const tick = () => new Promise(requestAnimationFrame)
      for (const key of ['kai-shops', 'moana-deck', 'beach-bar', 'beachside', 'lookout']) {
        nav.go(key)
        if (map.blocked(nav.s.x, nav.s.z)) throw Error('Blocked ' + key)
      }
      nav.go('to-sea')
      nav.s.pace = 8
      nav.tour()
      for (let i = 0; i < 170 && nav.s.tour; i++) nav.tick(0.1)
      out.end = [nav.s.x * 0.723 + (nav.s.z + 41) * 0.691, -nav.s.x * 0.691 + (nav.s.z + 41) * 0.723]
      out.sand = map.distance(nav.s.x, nav.s.z)
      nav.go('passage')
      await tick()
      for (const name of ['Walker', 'Shopper', 'Street traffic', 'City bus', 'Parked car']) {
        nav.go('passage')
        await tick()
        const candidates = scene.children.filter(
          (o) =>
            o.name === name &&
            (o.visible || name === 'Parked car') &&
            (name !== 'Walker' || o.children.length),
        )
        const o = candidates.find((o) => o.material.opacity === 1) || candidates[0]
        if (!o) throw Error('Missing ' + name)
        const at = o.geometry.attributes
        const paint = o.material.map
        const indexCounts = new Set()
        const alpha = []
        const distances =
          name === 'Walker'
            ? [7, 18, 28, 39, 64, 68, 76, 81, 84, 39, 7]
            : name === 'Shopper'
              ? [6, 17, 26, 31, 35, profile.name === 'phone' ? 41 : 54, 21, 6]
              : [9, 29, 34, 40, 52, 76, 80, 95, 126, 54, 9]
        for (const distance of distances) {
          Object.assign(nav.s, { x: o.position.x - distance, z: o.position.z, y: 3.85, air: true })
          await tick()
          if (
            !o.visible ||
            o.material.map !== paint ||
            Object.entries(at).some(([k, v]) => o.geometry.attributes[k] !== v)
          )
            throw Error(name + ' switched at ' + distance + 'm')
          alpha.push(+o.material.opacity.toFixed(3))
          indexCounts.add(o.geometry.index.count)
        }
        out[name] = { indices: [...indexCounts], alpha }
      }
      return out
    })
    console.log(JSON.stringify(results))
    assert.ok(results.sand < 0 && results.sand > -6, 'Resort walk ended too early')
    for (const key of ['Walker', 'Shopper', 'Street traffic', 'Parked car'])
      assert.equal(results[key].indices.length, 2, key)
    for (const key of ['Walker', 'Shopper', 'Parked car'])
      assert.ok(results[key].alpha.some((a) => a > 0 && a < 1))
    assert.deepEqual(errors, [])
    await p.close()
  }
} finally {
  await browser.close()
}
