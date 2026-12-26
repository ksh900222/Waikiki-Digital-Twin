// Measure the existing public walk without modifying the site or source code.
import { chromium } from 'playwright-core'
import { writeFileSync, mkdirSync } from 'node:fs'
const out = new URL('../../previews/ue/', import.meta.url)
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
  const errs = []
  p.on('pageerror', (e) => errs.push(String(e)))
  p.on('console', (m) => {
    if (m.type() === 'error') errs.push(m.text().slice(0, 250))
  })
  await p.goto('https://ksh900222.github.io/Waikiki-Digital-Twin/?place=block&time=16:40&quality=high')
  await p.waitForSelector('#loading', { state: 'hidden', timeout: 60000 })
  await p.waitForTimeout(12000)
  const result = await p.evaluate(async () => {
    const surface = document.querySelector('#world'),
      gl = surface.getContext('webgl2')
    const ext = gl.getExtension('WEBGL_debug_renderer_info')
    const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'Unknown'
    const go = document.querySelector('#tour')
    if (
      surface.width !== 1920 ||
      surface.height !== 1080 ||
      !document.querySelector('[data-key="block"].selected')
    )
      throw Error('incorrect scene or buffer size')
    const next = () => new Promise((resolve) => requestAnimationFrame(resolve))
    let prev = await next()
    go.click()
    const frames = []
    while (go.ariaPressed === 'true') {
      const now = await next()
      frames.push(now - prev)
      prev = now
      if (gl.isContextLost() || surface.width !== 1920 || surface.height !== 1080 || frames.length > 20000)
        throw Error('invalid measurement')
    }
    return { gpu, frames }
  })
  if (errs.length || result.frames.length < 60) throw Error('Invalid web baseline ' + errs)
  const sorted = [...result.frames].sort((a, b) => a - b)
  const seconds = sorted.reduce((a, b) => a + b, 0) / 1000
  const count = Math.ceil(sorted.length * 0.01)
  const stats = {
    name: 'WebGL2 / Chrome ' + browser.version(),
    gpu: result.gpu,
    buffer: '1920x1080',
    seconds,
    fps: sorted.length / seconds,
    p95ms: sorted[Math.ceil(0.95 * sorted.length) - 1],
    slowestOnePercentFPS: (1000 * count) / sorted.slice(-count).reduce((a, b) => a + b, 0),
  }
  console.log(stats)
  writeFileSync(new URL('web.json', out), JSON.stringify({ stats, frames: result.frames }))
} finally {
  await browser.close()
}
