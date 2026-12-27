import test from 'node:test'
import assert from 'node:assert/strict'
import { portalClearance } from '../public/island/elevations.js'
import { fronts, shopFront } from '../public/island/central.js'
import { panes } from '../public/island/glazing.js'
import { readFileSync } from 'node:fs'

test('A ground-floor pier cannot cross a named shop window, including at Holoholo', () => {
  const data = JSON.parse(readFileSync(new URL('../public/assets/streets.json', import.meta.url)))
  const row = data.fronts.find((r) => r[4] === 'Holoholo Café & Market')
  assert.ok(portalClearance([row])(153.33846, -225.11539, row[2]))
  for (const a of [0, 0.745, Math.PI / 2]) {
    const check = portalClearance([[0, 0, a, 6, 'A', 3, 4.1]])
    const at = (x, z) => check(Math.cos(a) * x + Math.sin(a) * z, -Math.sin(a) * x + Math.cos(a) * z, a)
    assert.equal(at(0, 0.31), true)
    assert.equal(at(0, -0.11), false)
    assert.equal(at(3.13, 0.31), false)
    assert.equal(at(2.9, 0.31), true)
  }
  assert.equal(portalClearance([[0, 0, 0, 6, '', 3, 4.1]])(0, 0.31, 0), false)
})

test('Only fixed glass panels reflect, including on the offset Beach Walk entrance', () => {
  for (const [name, [width, x, r]] of Object.entries(fronts)) {
    let count = 0
    const noop = () => {}
    shopFront(
      {
        box: noop,
        solid: noop,
        sign: noop,
        room(_u, _y, _z, w, h, title, _tile, glass, trim) {
          count++
          assert.equal(name, title)
          assert.equal(w, width)
          assert.deepEqual(trim.slice(0, 2), [x, r])
          let area = 0
          for (const [u, v, , dx, dy] of panes(glass, w, h)) {
            assert.ok(dx > 0 && dy > 0)
            assert.ok(Math.abs(u) + dx / 2 <= w / 2 + 1e-6)
            assert.ok(Math.abs(u - x) >= dx / 2 + r - 1e-6 || v - dy / 2 + h / 2 >= 2.39999)
            area += dx * dy
          }
          assert.ok(Math.abs(area - (w * h - 2 * r * 2.4)) < 1e-5)
        },
      },
      name,
      9.67,
      3.79,
      3.11,
      6.1,
    )
    assert.equal(count, 1)
  }
})

test('Beach Walk tower fin overlaps the right shop window and needs the full fin depth', () => {
  const row = [-409.55, -227.8, -2.3023, 9.19, 'Honolulu Cookie Company', 0, 4.1]
  const fin = portalClearance([row], 0.58, 1.23)
  assert.ok(fin(-410.94546, -226.24545, row[2]))
  const near = portalClearance([[0, 0, 0, 6, 'shop', 0, 4.1]], 0.58, 1.23)
  assert.ok(near(0, 0.89, 0))
  assert.ok(!near(0, 0.99, 0))
})
