// Exercise the real clock, comparison link and render uniforms on both sites.
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { chromium, webkit, devices } from 'playwright-core'
const base = process.env.SIMULATOR_URL || 'http://127.0.0.1:5010/'
const wk = !!process.env.WK
const out = 'previews/solar/' + (base.startsWith('https') ? 'live' : 'local') + (wk ? '-phone' : '')
mkdirSync(out, { recursive: true })
const browser = wk ? await webkit.launch() : await chromium.launch({ channel: 'chrome' })
try {
  const p = await browser.newPage(wk ? devices['iPhone 14'] : { viewport: { width: 1280, height: 720 } })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 1400))
  })
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  const click = (sel) => (wk ? p.tap(sel) : p.click(sel))
  const shot = async (name) => {
    await p.waitForTimeout(250)
    await p.screenshot({ path: out + '/' + name + '.jpg', quality: 95 })
  }
  const read = () =>
    p.evaluate(async () => {
      const { env } = await import('./environment.js')
      return {
        sun: env.sunDir.value.toArray(),
        lamps: env.lamps.value,
        moon: env.moonLight.value,
        day: env.light.value,
      }
    })
  const until = (stamp) =>
    p.waitForFunction((t) => document.querySelector('#time span').textContent === t, stamp)
  await p.goto(new URL('island.html?place=wash&time=18:14&speed=0&look=sun', base).href)
  await p.waitForSelector('#loading', { state: 'hidden', timeout: 60000 })
  await until('18:14')
  assert.ok((await read()).sun[0] < -0.95)
  await shot('sun')
  await click('#time')
  await p.selectOption('#speed', '1440')
  await p.waitForFunction(() => +document.querySelector('#minute').value >= 1170)
  await p.selectOption('#speed', '0')
  const night = await read()
  assert.equal(night.lamps, 1)
  assert.equal(night.day, 0)
  await click('[data-time=night]')
  await until('21:00')
  await click('#findStar')
  await shot('stars')
  const paused = await read()
  await p.waitForTimeout(200)
  assert.deepEqual(await read(), paused)
  await click('#time')
  await p.selectOption('#speed', '600')
  await p.waitForFunction(() => +document.querySelector('#minute').value >= 1290)
  await p.selectOption('#speed', '0')
  await click('#time')
  await shot('later')
  assert.notDeepEqual((await read()).sun, paused.sun)
  await click('#time')
  await p.fill('#date', '2026-04-02')
  await p.locator('#minute').evaluate((el) => {
    el.value = 300
    el.dispatchEvent(new Event('input'))
  })
  await until('05:00')
  assert.ok((await read()).moon > 0.95)
  await shot('controls')
  const href = new URL(await p.locator('#original').getAttribute('href'), base)
  assert.equal(href.searchParams.get('date'), '2026-04-02')
  assert.equal(href.searchParams.get('speed'), '0')
  await click('#findMoon')
  await shot('moon')
  await click('#time')
  await click('#now')
  await p.waitForFunction(
    () =>
      document.querySelector('#date').value === new Date(Date.now() - 36000000).toISOString().slice(0, 10),
  )
  assert.equal(await p.inputValue('#speed'), '1')
  await p.goto(href.href)
  await p.waitForSelector('#loading', { state: 'hidden', timeout: 60000 })
  await until('05:00')
  assert.ok((await read()).moon > 0.95)
  await click('#time')
  await click('[data-time=day]')
  await until('14:30')
  assert.equal((await read()).lamps, 0)
  assert.deepEqual(errors, [])
  console.log(
    wk ? 'WebKit phone' : 'Chrome',
    base,
    'sunset, lamps, stars, pause, moonlight, HST and comparison passed',
  )
} finally {
  await browser.close()
}
