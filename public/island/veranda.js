import { Batch, paint } from '../geometry.js'
import { avenue } from '../avenue.js'
import { basalt, pad } from './models.js'
import { courtyardFinish } from './courtyard.js'
const { cos, sin, PI } = Math
const linen = 0xfff8e5,
  koa = 0x77442a,
  espresso = 0x4f3626
const stage = (a) => [70.98 + 4.52 * cos(a), -34.62 - 4.91 * sin(a)]
export function stageFloor(scene) {
  const b = new Batch()
  const ring = Array.from({ length: 33 }, (_, i) => avenue(...stage((i * PI) / 32)))
  b.flat(ring, 2.876, 0x68804b)
  ring.forEach(([x, z], k) => {
    const [a, c] = ring[(k + 1) % ring.length]
    b.quad([x, 2.309, z], [a, 2.309, c], [a, 2.874, c], [x, 2.874, z], 0x635748)
  })
  const turf = paint(256, 256, (g) => {
    g.fillStyle = '#bfc1ab'
    g.fillRect(0, 0, 256, 256)
    for (let k = 0; k < 23000; k++) {
      g.fillStyle = k % 3 ? '#edefce' : '#858778'
      g.fillRect(128 + 127 * sin(k * 5.48), 128 + 127 * cos(k * 3.61), 1.2, 2.4)
    }
  })
  const floor = b.add(scene, { map: turf })
  floor.userData.poolMirror = true
  courtyardFinish(floor.material)
}
function lavaWall(f) {
  // A chord against the shopping arcade and a curved lawn facing the pool.
  for (let i = 0; i <= 32; i++) {
    const a = (i * PI) / 32,
      [x, z] = stage(a)
    f.solid(basalt, x, 2.567, z, 0.57, 0.587, 0.395, i % 2 ? 0x625648 : 0x83796c, 0.04, 0, a + PI / 2)
    f.block(x, z, 0.292)
    if (i % 6 === 1)
      f.solid(
        'glow',
        x + 0.21 * cos(a),
        2.65,
        z - 0.21 * sin(a),
        0.159,
        0.05,
        0.079,
        0xffe2a6,
        0,
        0,
        a + PI / 2,
      )
  }
  for (let i = -10; i <= 10; i++) {
    const x = 71 + i * 0.449
    const h = 1.54 + 0.256 * cos(i * 4)
    for (let j = 0; j < 4; j++)
      f.solid(
        basalt,
        x + 0.05 * sin(j * 4),
        2.876 + (h * (j + 0.5)) / 4,
        -34.52 + 0.073 * cos(i * 5 + j),
        0.65,
        h * 0.32,
        0.66,
        j % 2 ? 0x544d40 : 0x6a6357,
        0.082,
        j * 0.064,
        1.14 * i,
      )
    f.plant(x, 2.73 + h, -34.5, 0.734 + 0.34 * sin(i), i, true)
    for (let k = 1; k <= 4; k++) f.plant(x, 2.72 + h - k * 0.185, -34.88, 0.276, i + 5 * k)
    f.block(x, -34.54, 0.46)
  }
  for (const x of [66.15, 75.81]) {
    f.solid('shell', x, 3.592, -34.63, 0.62, 2.51, 0.624, linen)
    f.box(x, 4.89, -34.63, 0.762, 0.156, 0.75, linen)
    f.solid('glow', x, 4.28, -35, 0.128, 0.28, 0.122, 0xffc779)
  }
}
function table(g, id) {
  // Woven café chairs around a central pedestal, with two place settings.
  g.pole(0, 2.365, 0, 0.51, 0.058, espresso)
  g.pole(0, 2.74, 0, 0.095, 0.733, espresso)
  g.solid('koa', 0, 3.079, 0, 1.026, 0.075, 1.036, koa)
  for (let k = 0; k < 4; k++) {
    if (k === 3 && id % 2) continue
    const s = g.sub(0, 0, (k * PI) / 2 + 0.058 * sin(id * 6 + k)).sub(0, -0.759 - 0.051 * cos(id + k))
    for (const side of [-1, 1]) {
      s.box(0.213 * side, 2.548, 0.172, 0.038, 0.471, 0.037, espresso, 0.056)
      s.box(0.213 * side, 2.767, -0.192, 0.038, 0.891, 0.037, espresso, -0.09)
      s.box(0.215 * side, 2.997, -0.01, 0.038, 0.042, 0.454, koa)
    }
    s.solid(pad, 0, 2.795, 0, 0.484, 0.067, 0.453, 0xbca585)
    s.box(0, 3.028, -0.221, 0.448, 0.343, 0.039, 0x70553c, -0.092)
    for (let n = -2; n <= 2; n++) s.box(n * 0.074, 3.04, -0.196, 0.015, 0.311, 0.016, 0xb09168, -0.092)
    if (k % 2 === 0) {
      s.pole(0, 3.13, 0.438, 0.279, 0.028, linen)
      s.pole(0.185, 3.203, 0.558, 0.074, 0.17, id % 2 ? 0xee9834 : 0xd4d9d4)
      s.box(-0.19, 3.137, 0.443, 0.084, 0.016, 0.216, linen)
    }
  }
  g.pole(0, 3.193, 0, 0.101, 0.158, 0x85bab5)
  g.plant(0, 3.27, 0, 0.171, id, true)
  g.block(0, 0, 1.08)
}
function dining(f) {
  for (const x of [63.165, 66.77])
    for (let j = 0; j < 4; j++) {
      const z = -42.15 - j * 4.024
      const g = f.sub(x, z)
      // Vented pyramidal awnings face out from the bar. Keep the pole
      // behind the chairs rather than running it through the tabletop.
      for (const side of [-1, 1]) {
        const row = g.sub(0, 0, side === 1 ? 0 : PI)
        row.solid('plaster', 0, 5.007, 0.982, 3.594, 0.066, 2.039, linen, 0.256)
        row.box(0, 4.697, 1.95, 3.59, 0.17, 0.052, 0xe1d6bc)
        for (const s of [-1, 1]) row.beam([0, 5.199, 0], [s * 1.73, 4.705, 1.919], 0.037, koa)
      }
      g.pole(1.565, 3.554, 0, 0.069, 2.455, koa)
      g.beam([1.565, 4.687, 0], [0, 5.238, 0], 0.072, koa)
      g.solid('glow', 0, 5.028, 0, 0.159, 0.126, 0.162, 0xffdc98)
      table(g, j + Math.floor(x))
    }
}
export function veranda(f) {
  dining(f)
  lavaWall(f)
  for (let k = 0; k < 35; k++) {
    const a = -0.16 + k * 0.052
    const x = 89.3 + 13.78 * sin(a),
      z = -39.13 + 4.67 * (1 - cos(a))
    const h = 0.297 + 0.094 * sin(a * 17)
    const g = f.sub(x, z, -Math.atan2(4.67 * sin(a), 13.78 * cos(a)))
    g.solid('shell', 0, 2.475, 0, 0.78, 0.31, 0.35, 0xbc9e7c)
    g.box(0, 2.649, 0, 0.79, 0.058, 0.389, 0xe2cfae)
    g.plant(0, 2.34, 0.455, h + 0.57, k, true)
    g.plant(0.176, 2.34, 0.847, h + 0.98, k + 2, true)
    g.block(0, 0.28, 0.459)
  }
  // Low clipped hedge between the chairs and the restaurant.
  for (let i = 0; i < 47; i++) {
    const z = -39.76 - i * 0.428
    f.plant(69.16, 3.436, z, 0.352 + sin(i) * 0.054, i, true)
    f.plant(69.518, 2.578, z, 0.741, i, true)
    f.block(69.18, z, 0.59)
  }
}
