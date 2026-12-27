// Use the production controls on either a local server or GitHub Pages.
import assert from 'node:assert/strict'
import { chromium, webkit, devices } from 'playwright-core'
import { mkdirSync } from 'node:fs'
const base = process.env.SIMULATOR_URL || 'http://127.0.0.1:5117/'
const wk = !!process.env.WK
const all = process.argv.includes('--all')
const browser = wk ? await webkit.launch() : await chromium.launch({ channel: 'chrome' })
const folder =
  'previews/retail/' + (base.startsWith('https') ? 'live' : 'local') + (wk ? '-webkit' : '-chrome')
mkdirSync(folder, { recursive: true })
try {
  const p = await browser.newPage({
    ...devices['iPhone 14'],
    viewport: { width: 392, height: 664 },
    deviceScaleFactor: 1.5,
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 500))
  })
  p.setDefaultTimeout(45000)
  const load = async (q) => {
    await p.goto(new URL('?' + q, base).href)
    await p.locator('#loading').waitFor({ state: 'hidden' })
    assert.equal(new URL(p.url()).pathname.split('/').at(-1), 'island.html')
  }
  const shot = async (name) => {
    await p.waitForTimeout(430)
    return p.screenshot({ path: folder + '/' + name + '.jpg', quality: 94 })
  }
  await load('shop=crocs&time=15:30&speed=0')
  const enter = p.locator('#enterShop')
  await enter.waitFor()
  assert.match(await enter.textContent(), /crocs · 들어가기/)
  const count = (await p.locator('#shopList option').count()) - 1
  console.log('shop choices', count)
  assert.ok(count > 210)
  const reflected = await shot('glass')
  assert.ok(
    await p.evaluate(() => {
      const shop = document.querySelector('#enterShop').getBoundingClientRect()
      const link = document.querySelector('#original').getBoundingClientRect()
      return shop.right <= link.left || shop.top >= link.bottom || shop.bottom <= link.top
    }),
  )
  await p.tap('#settings')
  await p.locator('#shopGlass').uncheck()
  await p.tap('#settings')
  const clear = await shot('clear')
  assert.ok(!reflected.equals(clear))
  await p.tap('#settings')
  await p.locator('#shopGlass').check()
  await p.tap('#settings')
  await p.tap('#time')
  await p.tap('[data-time=night]')
  await p.tap('#time')
  await shot('night')
  await enter.tap()
  await p.waitForSelector('body.visiting', { state: 'attached' })
  await shot('inside')
  await p.keyboard.down('w')
  await p.waitForTimeout(380)
  await p.keyboard.up('w')
  await shot('closer')
  await enter.tap()
  assert.equal(await p.locator('body.visiting').count(), 0)
  await p.tap('#jump')
  await p.selectOption('#shopList', 'just-fun-socks')
  await p.waitForFunction(() => document.querySelector('#enterShop').textContent.includes('JUST FUN SOCKS'))
  await enter.tap()
  await shot('socks')
  await enter.tap()
  if (all) {
    const mismatches = await p.evaluate(async () => {
      const select = document.querySelector('#shopList')
      const btn = document.querySelector('#enterShop')
      const errors = []
      for (const o of [...select.options].slice(1)) {
        document.querySelector('#jump').click()
        select.value = o.value
        select.dispatchEvent(new Event('change'))
        await new Promise(requestAnimationFrame)
        await new Promise(requestAnimationFrame)
        if (btn.hidden || !btn.textContent.startsWith(o.text + ' ·'))
          errors.push([o.value, btn.hidden ? 'none' : btn.textContent])
        else {
          btn.click()
          await new Promise(requestAnimationFrame)
          if (!document.body.classList.contains('visiting')) errors.push([o.value, 'entry'])
          btn.click()
        }
      }
      return errors
    })
    console.log('mismatches', JSON.stringify(mismatches))
    assert.deepEqual(mismatches, [])
  }
  // Enter from a fresh URL so the facade has no cached render target.
  // Overlapping bays can hide the street; an untextured portal can turn white on exit.
  await load('shop=reyn-spooner&inside=1&look=street&time=21:00&speed=0')
  await p.waitForSelector('body.visiting', { state: 'attached' })
  for (const side of ['inside', 'outside']) {
    if (side === 'outside') {
      await enter.click()
      await p.waitForSelector('body.visiting', { state: 'detached' })
    }
    const jpg = await shot('hyatt-' + side)
    const visible = await p.evaluate(async (source) => {
      const image = new Image()
      image.src = source
      await image.decode()
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 64
      const ctx = canvas.getContext('2d')
      ctx.drawImage(image, 0, 0, 64, 64)
      const { data } = ctx.getImageData(6, 17, 52, 26)
      let count = 0
      for (let i = 0; i < data.length; i += 4) {
        const sum = data[i] + data[i + 1] + data[i + 2]
        if (sum > 48 && sum < 708) count++
      }
      return count / (52 * 26)
    }, 'data:image/jpeg;base64,' + jpg.toString('base64'))
    console.log('Hyatt', side, visible)
    assert.ok(visible > 0.25, 'Blocked or blank Hyatt glazing ' + side)
  }
  await load('shop=haagen-dazs&inside=1&time=13:30&speed=0')
  await p.waitForSelector('body.visiting', { state: 'attached' })
  assert.match(await enter.textContent(), /Häagen-Dazs/)
  await shot('gelato')
  await p.tap('#jump')
  await p.tap('#choices [data-key="pool"]')
  await p.waitForSelector('body.visiting', { state: 'detached' })
  await shot('pool')
  assert.deepEqual(errors, [])
  console.log(folder, 'ok')
} finally {
  await browser.close()
}
