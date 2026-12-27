import { chromium, webkit, devices } from 'playwright-core'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { places } from '../public/navigation.js'
const url = process.env.SIMULATOR_URL || 'http://127.0.0.1:5010/'
const ipad = process.env.WK === 'ipad'
const wk = !!process.env.WK
const browser = wk
  ? await webkit.launch()
  : await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
mkdirSync('previews', { recursive: true })
try {
  const page = await browser.newPage(
    wk ? devices[ipad ? 'iPad Pro 11 landscape' : 'iPhone 14'] : { viewport: { width: 1280, height: 760 } },
  )
  const errors = []
  const capture = (key) =>
    page.screenshot({
      path:
        'previews/' +
        (url.startsWith('https') ? 'live-' : 'local-') +
        (ipad ? 'ipad-' : wk ? 'phone-' : '') +
        key +
        '.jpg',
      quality: 90,
    })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 600))
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.status() + ' ' + r.url())
  })
  page.setDefaultTimeout(20000)
  const classic = new URL(url)
  classic.searchParams.set('classic', '1')
  await page.goto(classic.href)
  await page.waitForSelector('#loading', { state: 'hidden' })
  await page.waitForTimeout(400)
  await capture('overview')
  assert.equal(await page.getAttribute('body', 'data-profile'), ipad ? 'ipad' : wk ? 'phone' : 'desktop')
  const click = (selector) => (wk ? page.tap(selector) : page.click(selector))
  const active = async (id) => assert.equal(await page.getAttribute('#' + id, 'aria-pressed'), 'true', id)
  await active('walk')
  await click('#air')
  await active('air')
  await click('#mapButton')
  await page.waitForSelector('#mapButton.large')
  await click('#mapButton')
  for (const [id, , , , air] of places) {
    if (wk && !['market', 'beach', 'bay', 'canal', 'panorama', 'west'].includes(id)) continue
    await click('#jump')
    await click('[data-key="' + id + '"]')
    await active(air ? 'air' : 'walk')
    if (id === 'bay') assert.equal(await page.textContent('#walk span'), '수영')
    if (['beach', 'canal', 'market'].includes(id)) await capture(id)
  }
  await click('#tour')
  await active('tour')
  await page.waitForTimeout(400)
  await click('#tour')
  await click('#time')
  await page.selectOption('#speed', '0')
  await click('[data-time="sunset"]')
  await click('#time')
  await page.waitForFunction(() => document.querySelector('#time span').textContent === '18:32')
  await capture('sunset')
  await click('#walk')
  await active('walk')
  await page.keyboard.down('w')
  await page.waitForTimeout(320)
  await page.keyboard.up('w')
  await click('#air')
  await active('air')
  await click('#settings')
  await click('#mini')
  assert.equal(await page.isVisible('#mapButton'), false)
  await click('#settings')
  assert.ok(
    await page.evaluate(
      () =>
        document.querySelector('#world').getContext('webgl2') &&
        !document.querySelector('#world').getContext('webgl2').isContextLost(),
    ),
  )
  assert.deepEqual(errors, [])
  console.log(
    url,
    ipad ? 'WebKit iPad' : wk ? 'WebKit iPhone' : 'Chrome',
    'render, navigation, tour, clock, controls passed',
  )
} finally {
  await browser.close()
}
