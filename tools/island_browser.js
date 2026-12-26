import { comparison, stops } from '../public/island/stops.js'
import assert from 'node:assert/strict'
import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright-core'

const base = process.env.SIMULATOR_URL || 'http://127.0.0.1:5010/'
const url = new URL('island.html?quality=high&place=block&metrics=1&time=16:40', base)
const out = 'previews/island/' + (url.hostname === '127.0.0.1' ? 'local' : 'live')
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-gpu', '--enable-precise-memory-info'],
})
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
  const errors = []
  p.on('pageerror', (e) => errors.push(String(e)))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  await p.goto(url.href, { timeout: 60000 })
  await p.waitForFunction(
    () =>
      window.islandStats &&
      !window.islandStats.pending &&
      window.islandStats.resident &&
      !document.querySelector('#loading').offsetHeight,
    null,
    { timeout: 60000 },
  )
  const info = await p.evaluate(() => {
    const surface = document.getElementById('world')
    const gl = surface.getContext('webgl2'),
      ext = gl.getExtension('WEBGL_debug_renderer_info')
    return {
      gpu: ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
      version: navigator.userAgent,
      width: surface.width,
      height: surface.height,
    }
  })
  console.log(info)
  assert.equal(info.width, 1920)
  assert.equal(info.height, 1080)
  // Exercise keyboard and pointer input and time an entire fast resort tour.
  const pace = p.locator('#pace')
  assert.match(await pace.textContent(), /1×/)
  await pace.click()
  assert.match(await pace.textContent(), /2×/)
  await p.keyboard.press('r')
  assert.match(await pace.textContent(), /4×/)
  await p.keyboard.press('r')
  assert.match(await pace.textContent(), /8×/)
  const runs = [],
    checks = []
  const visit = async (key) => {
    await p.locator('#jump').click()
    await p.locator('[data-key="' + key + '"]').click()
    await p.waitForFunction(
      ([key, original]) =>
        document.querySelector('[data-key="' + key + '"]').classList.contains('selected') &&
        new URL(document.querySelector('#original').href).searchParams.get('place') === original &&
        window.islandStats.pending === 0,
      [key, comparison(key)],
    )
  }
  await visit('passage')
  await p.locator('#tour').click()
  await p.waitForSelector('#tour[aria-pressed="false"]', { timeout: 15000 })
  await pace.click()
  assert.match(await pace.textContent(), /1×/)
  await visit('block')
  if (process.argv.includes('--measure')) {
    for (const [key, seconds] of [
      ['block', 70],
      ['kuhio-ave', 32],
      ['canal', 32],
      ['beach', 32],
    ]) {
      if (key !== 'block') await visit(key)
      await p.waitForTimeout(key === 'block' ? 12000 : 3000)
      const run = await p.evaluate(async (seconds) => {
        const stats = window.islandStats,
          go = document.getElementById('tour')
        const next = () => new Promise(requestAnimationFrame)
        let last = await next(),
          start = last,
          peakJS = 0,
          peakInstances = 0
        const before = stats.loaded
        go.click()
        const frame = []
        while (go.ariaPressed === 'true' && last - start < 1000 * seconds) {
          const now = await next()
          if (document.hidden || document.getElementById('world').width !== 1920)
            throw Error('Hidden or resized viewport')
          frame.push(now - last)
          peakJS = Math.max(peakJS, performance.memory.usedJSHeapSize)
          peakInstances = Math.max(peakInstances, stats.bytes)
          last = now
        }
        if (go.ariaPressed === 'true') go.click()
        frame.sort((a, b) => a - b)
        const fps = (t) => (1000 * t.length) / t.reduce((a, b) => a + b, 0)
        const round = (n) => +n.toFixed(2)
        return {
          seconds: round((last - start) / 1000),
          frames: frame.length,
          average: round(fps(frame)),
          low: round(fps(frame.slice(-Math.ceil(0.01 * frame.length)))),
          p95: round(frame[Math.floor(frame.length * 0.95)]),
          maxMs: round(frame.at(-1)),
          over50: frame.filter((t) => t > 50).length,
          heapMiB: round(peakJS / 2 ** 20),
          tileBuffersMiB: round(peakInstances / 2 ** 20),
          loads: stats.loaded - before,
        }
      }, seconds)
      assert.ok(run.seconds > seconds - 9)
      runs.push({ key, ...run })
      console.log(key, run)
      writeFileSync(out + '/performance.json', JSON.stringify({ info, runs }, null, 2))
    }
  }
  const keys = await p.locator('#choices button').evaluateAll((list) => list.map((o) => o.dataset.key))
  for (const key of [...keys, 'town', 'canal', 'beach', 'walk']) {
    await visit(key)
    const stats = await p.evaluate(() => ({ ...window.islandStats }))
    assert.equal(stats.errors, 0)
    assert.ok(stats.resident < 35)
    if (key === 'town') assert.equal(stats.resident, 0)
    if (
      [
        ...stops.map(([key]) => key),
        'pool',
        'pool-plan',
        'pool-view',
        'pool-corner',
        'lanai',
        'lanai-seat',
        'princess',
        'walk',
        'dukes',
        'beach',
        'canal',
        'kuhio-ave',
        'portico',
        'panorama',
        'arcade',
        'market',
      ].includes(key)
    ) {
      assert.ok(stats.instances > 0, key)
      await p.screenshot({ path: out + '/' + key + '.jpg', quality: 94 })
    }
    checks.push({ key, ...stats })
  }
  const last = checks.at(-1)
  assert.ok(last.disposed > 25)
  assert.equal(last.loaded - last.disposed, last.resident)
  assert.equal(
    new URL(await p.locator('#original').getAttribute('href'), url).pathname,
    new URL(base).pathname,
  )
  assert.deepEqual(errors, [])
  console.log(
    'Checked',
    keys.length,
    'locations, loaded',
    last.loaded,
    'released',
    last.disposed,
    'peak resident',
    Math.max(...checks.map((c) => c.resident)),
  )
  writeFileSync(out + '/coverage.json', JSON.stringify({ info, checks }, null, 2))
} finally {
  await browser.close()
}
