import { Batch, paint } from '../geometry.js'
import { avenue, local } from '../avenue.js'
import { basalt } from './models.js'
import { courtyardFinish } from './courtyard.js'
const { sin, cos, PI } = Math
const stone = 0xe6c79a,
  ivory = 0xfff9ee,
  shutter = 0x497672,
  charcoal = 0x302d29
const mapPoint = (x, y, z) => {
  const [u, v] = avenue(x, z)
  return [u, y, v]
}
// In the view from the Princess Wing the near hips sit in front of the
// transverse ridge. The two return wings have different setbacks.
export function roofscape(scene, assets) {
  const b = new Batch()
  function hip(x, z, y, w, d, rise, col) {
    const roof = (a, c, h) => mapPoint(x + a * w * 0.5, y + h, z + c * d * 0.5)
    const apex = (a, c) => roof(a * Math.max(0, 1 - d / w), c * Math.max(0, 1 - w / d), rise)
    for (const s of [-1, 1]) {
      b.quad(roof(-1, s, 0), roof(1, s, 0), apex(1, s), apex(-1, s), col, w / 3, d / 6)
      b.quad(roof(s, -1, 0), roof(s, 1, 0), apex(s, 1), apex(s, -1), col, d / 3, w / 6)
    }
  }
  for (const [x, z] of [
    [57.7, 16.9],
    [120.54, 16.24],
  ]) {
    hip(x, z + 5.29, 24.81, 15.67, 13.53, 4.04, 0x807269)
    hip(x, z + 1.19, 21.55, 7.43, 6.75, 2.12, 0x827568)
  }
  hip(86.28, 19.2, 27.1, 11.5, 10.66, 3.018, 0x71665d)
  hip(86.28, 11.79, 19.793, 10.63, 7.19, 2.846, 0x817469)
  hip(86.22, 31.32, 25.05, 52, 12.96, 4.62, 0x796c61)
  for (const x of [69.43, 76.19, 97.1, 104.44, 111.78]) hip(x, 26.2, 26.36, 4.532, 3.28, 1.19, 0x7b7069)
  const tiles = b.add(scene, { map: assets.wood })
  tiles.material.color.setScalar(2.76)
}
function banyan(f, map) {
  const m = f.sub(86.28, 16.1, PI)
  for (const [x, z] of [
    [57.7, 16.9],
    [120.54, 16.24],
  ]) {
    const g = f.sub(x, z, PI)
    for (const side of [-1, 1]) {
      g.solid('glow', 2.65 * side, 20.748, 1.269, 0.179, 0.217, 0.173, 0xffe3a5)
      g.solid('glow', 2.65 * side, 13.033, 1.269, 0.179, 0.217, 0.173, 0xffe3a5)
    }
    g.box(0, 24.13, -4.97, 14.01, 1.29, 11.38, ivory)
    g.box(0, 24.82, -5.29, 15.86, 0.196, 13.68, ivory)
    g.box(0, 24.55, -5.29, 15.54, 0.19, 13.217, 0xd6caba)
    for (const side of [-1, 1]) {
      const end = g.sub(5.97 * side, 0.55)
      end.box(0, 14.02, 0, 1.19, 21.13, 1.3, ivory)
      for (const h of [5.64, 11.52, 18.91, 23.68, 25.14]) end.box(0, h, 0, 1.52, 0.31, 1.57, ivory)
      end.pole(0, 25.81, 0, 0.23, 1.289, ivory)
      end.solid('ball', 0, 26.46, 0, 0.474, 0.566, 0.474, ivory)
      for (let j = 0; j < 5; j++) {
        const h = 6.78 + 3.146 * j
        g.box(4.29 * side, h + 1.01, 0.15, 1.807, 1.958, 0.228, 0x374f53)
        for (let k = -2; k <= 2; k++)
          g.box(4.29 * side + k * 0.31, h + 0.98, 0.283, 0.034, 2.023, 0.056, 0xe5dccf)
        g.box(4.29 * side, h, 0.362, 2, 0.213, 0.746, ivory)
      }
    }
    for (const y of [9.53, 13.42, 17.31, 21.31]) {
      g.box(0, y, -0.74, 6.75, 0.383, 4.473, ivory)
      g.box(0, y + 0.206, 1.59, 7.046, 0.115, 0.32, 0xdfd7c9)
      for (const side of [-1, 1]) {
        g.pole(2.95 * side, y - 1.93, 1.158, 0.342, 3.884, ivory)
        g.pole(2.95 * side, y - 0.422, 1.158, 0.683, 0.289, ivory)
      }
      for (let k = -10; k <= 10; k++) g.pole(k * 0.278, y + 0.704, 1.311, 0.068, 0.907, ivory)
      g.box(0, y + 1.145, 1.311, 5.94, 0.122, 0.164, ivory)
    }
  }
  m.pole(0, 35, -3.11, 0.104, 10.303, ivory)
  m.solid('ball', 0, 40.223, -3.11, 0.259, 0.258, 0.259, 0xd6b476)
  m.box(0, 15.604, 4.088, 9.221, 8.33, 6.211, ivory)
  m.box(0, 19.727, 4.31, 10.81, 0.185, 7.38, ivory)
  for (const k of [-1, 0, 1]) {
    m.box(k * 2.52, 15.952, 7.25, 1.845, 3.831, 0.14, 0x33414a)
    m.solid('pole', k * 2.52, 17.824, 7.253, 1.846, 0.146, 1.846, 0x33414a, PI / 2)
    for (const s of [-1, 1]) m.solid('glow', k * 2.52 + s * 0.37, 16.79, 7.336, 0.592, 1.279, 0.026, 0xffe0ad)
    m.box(k * 2.52, 16.27, 7.36, 0.088, 4.617, 0.089, ivory)
    for (let j = 0; j < 3; j++) m.box(k * 2.52, 14.646 + j * 1.275, 7.357, 1.882, 0.08, 0.079, ivory)
  }
  for (const x of [69.43, 76.19, 97.1, 104.44, 111.78]) {
    const g = f.sub(x, 26.2, PI)
    g.box(0, 25.023, 0, 4.02, 2.67, 3, ivory)
    for (const j of [-1, 0, 1]) {
      g.box(j, 25.282, 1.547, 0.807, 1.426, 0.138, 0x394145)
      if (j !== 0 || x < 80) g.solid('glow', j, 25.37, 1.629, 0.594, 0.987, 0.027, 0xffdaad)
    }
  }
  for (const x of [48.9, 53.92, 64.92, 70.07, 103.5, 109.35, 116.29, 128.79, 131.37, 142.83, 160.6, 177.39]) {
    map.streetTrees.push([...avenue(x, 13.98), true, 13.52 + 3.64 * sin(x * 3.52)])
    f.block(x, 13.98, 0.315)
  }
  const annex = f.sub(156.66, 27.41, PI - 0.006)
  for (let i = -5; i <= 5; i++) {
    const g = annex.sub(i * 4.46, 0)
    g.box(2.19, 18.52, 0.55, 0.41, 27.253, 1.26, ivory)
    for (let k = 0; k < 7; k++) {
      const h = 6.671 + k * 3.502
      g.box(0, h, 0.784, 4.477, 0.236, 1.63, ivory)
      g.box(0, h + 0.943, 1.26, 4.31, 0.062, 0.072, 0xe8ddc9)
      for (const j of [-1, 0, 1]) g.box(j * 1.212, h + 0.46, 1.261, 0.067, 0.94, 0.065, ivory)
    }
    g.solid('plaster', 0, 5.834, 6.28, 4.356, 0.116, 2.08, shutter, 0.32)
    g.box(0, 5.427, 7.264, 4.356, 0.246, 0.061, shutter)
    g.solid('glow', 0, 5.278, 6.26, 2.81, 0.055, 0.085, 0xffda9d)
  }
}
function center(f) {
  const t = f.sub(-72.25, 12.96, PI)
  for (const [x, w, h] of [
    [-12.47, 9.56, 13.2],
    [-4.2, 6.97, 11.3],
    [3.18, 7.78, 12.6],
    [12.13, 10.07, 14.74],
  ]) {
    t.solid('shell', x, (h + 8.76) * 0.5, 0.114, w, h - 8.76, 0.693, stone)
    for (let k = 0; k < 3; k++)
      t.box(x, h + 0.147 * k, 0.394, w + 0.255 * k, 0.158, 0.62 + 0.31 * k, k === 1 ? 0xd0aa76 : 0xffdfad)
    for (const s of [-1, 1]) {
      const u = x + s * (w * 0.5 - 0.273)
      t.box(u, (h + 8.6) * 0.5, 0.562, 0.58, h - 8.62, 0.511, 0xf9dbb2)
      t.box(u, h - 0.14, 0.584, 0.892, 0.291, 0.824, 0xffe7c7)
    }
    for (let j = -1; j <= 1; j++) {
      const g = t.sub(x + j * w * 0.245, 0.538)
      const y = (h + 8.77) * 0.5
      g.box(0, y, 0, 1.495, 1.498, 0.138, 0x397579)
      for (let k = 0; k < 8; k++) {
        const a = (PI * k) / 4
        g.beam([0, y, 0.123], [sin(a) * 0.642, y + cos(a) * 0.642, 0.121], 0.062, 0xa4d9c3, 'box')
      }
      for (const s of [-1, 1]) {
        g.box(0.747 * s, y, 0.103, 0.089, 1.647, 0.085, ivory)
        g.box(0, y + s * 0.748, 0.103, 1.56, 0.092, 0.085, ivory)
      }
    }
  }
  // The glazed corner and the upper sun screen sit behind the café awning.
  const shop = f.sub(-116.41, 12.83, PI)
  for (let j = -1; j <= 1; j++) {
    const x = j * 4.33
    shop.pane(x, 9.68, 0.46, 4.25, 6.439)
    shop.box(x + 2.12, 9.68, 0.52, 0.158, 6.439, 0.34, charcoal)
    for (const y of [6.64, 12.56]) {
      shop.box(x, y, 0.394, 4.389, 0.167, 1.926, charcoal)
      for (let k = -5; k <= 5; k++) shop.box(x + k * 0.387, y + 0.142, 0.823, 0.076, 0.134, 1.822, charcoal)
    }
  }
  for (let j = -29; j <= 29; j++)
    shop.box(j * 0.222, 13.854, 0.39, 0.098, 2.476, 0.537, 0xbc9a76, 0, 0, 0.324)
  const mall = f.sub(-79.55, -14.12, -0.035)
  for (let j = -2; j <= 2; j++) {
    const g = mall.sub(j * 5.39, 0)
    g.box(0, 11.252, 0.591, 5.36, 0.36, 1.23, ivory)
    for (let k = -8; k <= 8; k++) g.box(k * 0.289, 10.155, 0.48, 0.101, 1.896, 0.33, 0xc2af95, 0, 0, 0.513)
    g.solid('glow', 0, 8.983, 0.479, 4.53, 0.047, 0.139, 0xffd49d)
  }
}
function hyatt(f, map) {
  // Preserve the unequal facets of the two OSM octagons. Add balcony
  // fascias between the ribs instead of wrapping each tower in a cylinder.
  for (const { id, h, p } of map.buildings) {
    if (id !== 49289160 || h < 70) continue
    for (let k = 0; k < p.length; k++) {
      const [x, z] = p[k],
        [a, b] = p[(k + 1) % p.length]
      const w = Math.hypot(a - x, b - z)
      const [u, v] = local(x, z),
        [tu, tv] = local(a, b)
      const side = f.sub((u + tu) * 0.5, (v + tv) * 0.5, Math.atan2(v - tv, tu - u))
      for (const end of [-1, 1]) {
        const u = (w * 0.5 - 0.54) * end
        side.box(u, h / 2 + 8.45, 1.07, 0.368, h - 12.36, 1.364, 0xf0dfc5)
        side.box(u, h + 2.671, 0.393, 0.654, 2.393, 1.34, ivory)
      }
      side.box(0, h + 1.87, 0.31, w + 0.09, 0.584, 2.894, ivory)
      for (let j = 0; j < 29; j++) {
        const y = 16.01 + (j * (h - 14)) / 29
        side.box(0, y, 1.325, w - 0.61, 0.156, 0.469, 0xdfc9ac)
        side.box(0, y + 0.951, 1.41, w - 0.97, 0.062, 0.121, 0xb7a58c)
      }
    }
  }
}
export function streetscape({ strip }, map) {
  const f = strip(0, 0)
  banyan(f, map)
  center(f)
  hyatt(f, map)
}

// Clipped foliage fills the space between palms at the bike racks. Leave
// gaps for the arcade, hotel passage, driveways and pedestrian crossings.
const beds = [
  [27.93, 35.62, -13.24],
  [38.66, 45.82, -13.14],
  [49.39, 56.36, -13.27],
  [59.51, 66.95, -13.19],
  [70.3, 78.13, -13.13],
  [91.17, 97.36, -13.16],
  [100.02, 106.1, -13.11],
  [109.6, 115.08, -13.28],
]
export function borders(f) {
  for (const [a, b, z] of beds) {
    for (let i = 0; i < Math.ceil((b - a) * 2); i++) {
      const x = a + 0.243 + i * 0.5
      f.solid(basalt, x, 2.309, z + 0.21, 0.612, 0.427, 0.561, 0x897860, 0.06 * cos(i), 0.04, 0.13 * sin(i))
      f.plant(x, 2.496, z + 0.32, 0.544 + 0.165 * cos(i), x, true)
      f.block(x, z, 0.51)
    }
    for (const x of [a + 0.6, b - 0.6]) f.lamp(x, 2.74, z + 0.36, 2.95)
  }
}
export function hedges(scene) {
  // A persistent, tightly clipped canopy keeps its silhouette when the
  // separate calathea leaves on the edge of a bed move out of detail range.
  const b = new Batch()
  const leafMap = paint(384, 384, (g) => {
    let s = 251
    const random = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296
    g.fillStyle = '#31421a'
    g.fillRect(0, 0, 384, 384)
    for (let i = 0; i < 3800; i++) {
      const x = random() * 384,
        y = random() * 384,
        r = 4 + random() * 6,
        a = random() * PI
      const light = 14 + random() ** 2 * 38
      for (const dx of [0, x < 12 ? 384 : -384])
        for (const dy of [0, y < 12 ? 384 : -384]) {
          if (x + dx < -12 || x + dx > 396 || y + dy < -12 || y + dy > 396) continue
          g.beginPath()
          g.ellipse(x + dx, y + dy, r, r * 0.53, a, 0, 2 * PI)
          g.fillStyle = 'hsl(' + (64 + 25 * random()) + ',52%,' + light + '%)'
          g.fill()
        }
    }
  })
  function row(x, z, dx, dz, y, h, w) {
    const n = Math.ceil(Math.hypot(dx, dz) * 2.53),
      len = Math.hypot(dx, dz)
    const p = (i, r, t) =>
      mapPoint(
        x + (dx * i) / n + (r * dz * w) / len,
        y + t * (h + 0.034 * cos(i * 18)),
        z + (dz * i) / n - (r * dx * w) / len,
      )
    for (let k = 0; k < n; k++) {
      const a = p(k, -1, 1),
        c = p(k, 1, 1),
        d = p(k + 1, 1, 1),
        e = p(k + 1, -1, 1)
      b.quad(a, c, d, e, 0xe2ffad, 0.41, 0.27)
      for (const s of [-1, 1]) {
        const mid = p(k, s * 1.13, 0.81),
          next = p(k + 1, s * 1.13, 0.81)
        b.quad(p(k, s * 0.85, 0), p(k + 1, s * 0.85, 0), next, mid, 0xa4bf73, 0.32, 0.55)
        b.quad(mid, next, p(k + 1, s, 1), p(k, s, 1), 0xc7e795, 0.32, 0.17)
      }
    }
    for (const i of [0, n]) b.quad(p(i, -1, 0), p(i, 1, 0), p(i, 1, 1), p(i, -1, 1), 0xacc075, 0.44, 0.74)
  }
  for (const [a, c, z] of beds) row(a, z, c - a, 0, 2.43, 0.963, 0.393)
  row(69.18, -39.61, 0, -20.15, 2.33, 1.213, 0.366)
  const leaf = b.add(scene, { map: leafMap })
  leaf.userData.poolMirror = true
  courtyardFinish(leaf.material)
}
