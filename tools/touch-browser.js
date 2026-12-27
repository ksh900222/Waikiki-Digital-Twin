// Run against a local server or the published site. Observe map rendering so
// these checks use the deployed controls without modifying the application.
import assert from 'node:assert/strict'
import { chromium, devices } from 'playwright-core'
import { mkdirSync } from 'node:fs'
const base = process.env.SIMULATOR_URL || 'http://127.0.0.1:5117/'
const browser = await chromium.launch({ channel: 'chrome' })
const out = 'previews/thumb/' + (base.startsWith('https') ? 'live' : 'local')
mkdirSync(out, { recursive: true })
try {
  const p = await browser.newPage({ ...devices['iPhone 14'], deviceScaleFactor: 1 })
  const c = await p.context().newCDPSession(p)
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  await p.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype,
      draw = proto.drawImage,
      rotate = proto.rotate
    proto.drawImage = function (...args) {
      if (this.canvas.id === 'map') window.position = args.slice(1, 3)
      return draw.apply(this, args)
    }
    proto.rotate = function (a) {
      if (this.canvas.id === 'map') window.heading = a
      return rotate.call(this, a)
    }
  })
  const touch = (type, ...touchPoints) =>
    c.send('Input.dispatchTouchEvent', { type: 'touch' + type, touchPoints })
  const read = () => p.evaluate(() => [...window.position, window.heading])
  for (const path of ['island.html?place=passage', '?classic=1&place=walk']) {
    await p.goto(new URL(path, base).href)
    await p.waitForSelector('#loading', { state: 'hidden', timeout: 60000 })
    await p.waitForSelector('#stick')
    // Phones draw one crown per palm. A far-only batch leaves bare trunks near the camera.
    const crowns = await p.evaluate(async () => {
      const { Scene } = await import('./three.module.min.js')
      return new Promise((resolve) => {
        const original = Scene.prototype.onBeforeRender
        Scene.prototype.onBeforeRender = function (...args) {
          const palms = this.children.filter((o) => o.name === 'Coconut palms')
          if (palms.length) {
            Scene.prototype.onBeforeRender = original
            resolve(palms.map((o) => o.geometry.userData.palmLOD || 'all'))
          }
          return original.apply(this, args)
        }
        setTimeout(() => resolve([]), 5000)
      })
    })
    assert.deepEqual(crowns, ['all'], 'mobile palms need foliage at every distance')
    for (const [width, height] of [
      [390, 844],
      [844, 390],
    ]) {
      await p.setViewportSize({ width, height })
      await p.waitForTimeout(550)
      const rect = await p.locator('#stick').boundingBox()
      const left = { id: 1, x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
      const right = { id: 2, x: width * 0.69, y: height * 0.58 }
      const forward = { ...left, y: left.y - 48 }
      const turn = { ...right, x: right.x + 52 }
      await p.screenshot({ path: out + '/' + path.split('?')[0] + width + '.jpg' })
      const before = await read()
      const first = width < height ? right : left
      await touch('Start', first)
      await touch('Start', left, right)
      await touch('Move', forward, turn)
      await p.waitForTimeout(480)
      const during = await read()
      assert.ok(Math.hypot(during[0] - before[0], during[1] - before[1]) > 0.2, 'movement')
      assert.ok(Math.abs(during[2] - before[2]) > 0.1, 'look')
      assert.ok(await p.locator('#stick.active').count())
      await touch('Cancel')
      await p.waitForTimeout(400)
      const end = await read()
      await p.waitForTimeout(320)
      assert.deepEqual(await read(), end)
      assert.equal(await p.locator('#stick.active').count(), 0)
      await touch('Start', left)
      await touch('Move', forward)
      await touch('End')
      await p.waitForTimeout(200)
      assert.equal(await p.locator('#stick.active').count(), 0)
      await touch('Start', left)
      await touch('Move', forward)
      await p.waitForSelector('#stick.active')
      await p.setViewportSize({ width: width - 12, height })
      await p.waitForSelector('#stick.active', { state: 'hidden' })
      await touch('End')
      console.log(path, width, 'move + turn, cancel, release and resize OK')
    }
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
