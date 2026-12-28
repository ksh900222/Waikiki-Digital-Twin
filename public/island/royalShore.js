import { board } from './models.js'
import { Batch, lambert } from '../geometry.js'
import { DoubleSide } from '../three.module.min.js'
import { span, length } from './shoreline.js'
import { planter, linen, rail, lantern } from './resortGardens.js'
import { pinkWall, wallZ, pinkGates, seats, tables, coconutGrove } from './royalShorePlan.js'
const { cos, sin, PI } = Math
const cream = 0xfff5dd,
  rose = 0xf4ada4,
  metal = 0x382b28,
  oak = 0x92563b,
  berry = 0xbb4e6e
// Pleats alternate in depth along the folded umbrella. One mesh for the row.
function pleats() {
  const b = new Batch()
  for (let i = 0; i < 24; i++) {
    const point = (j, y, r) => [cos((j * PI) / 12) * r, y, sin((j * PI) / 12) * r]
    const hem = (j) => point(j, 0.065 * (j % 2), j % 2 ? 0.208 : 0.338)
    b.quad(hem(i), hem(i + 1), point(i + 1, 1.65, 0.042), point(i, 1.65, 0.042), i % 2 ? 0xffa6b1 : 0xe67286)
  }
  const g = b.geometry()
  g.material = lambert({ vertexColors: true, side: DoubleSide })
  g.name = 'Folded parasol'
  return g
}
export const folded = pleats()
function sandRow(f, canopy, lounger) {
  seats.forEach((x, i) => {
    const g = f.sub(x, wallZ(x) + 2.18, x < -187 ? 0.094 : -0.009)
    if (i % 5 === 1 || i % 7 === 4) canopy(g, 2, 0xe8788a, 0.86, metal)
    else {
      g.pole(0, 3.31, 0, 0.043, 2.64, oak)
      g.solid(folded, 0, 3.01, 0, 1, 1, 1, 0xffffff, 0, 0, i, 107)
      g.block(0, 0, 0.19)
    }
    for (const s of [-1, 1]) lounger(g.sub(s * 0.69, 0.35, 0.034 * cos(i)), 2, 0xd7cdbb, metal)
    g.pole(0, 2.44, 0.436, 0.44, 0.064, metal)
    g.pole(0, 2.21, 0.436, 0.123, 0.42, metal)
  })
}
function boundary(f) {
  for (let i = 1; i < pinkWall.length; i++) {
    const a = pinkWall[i - 1][0],
      b = pinkWall[i][0]
    const cuts = [a, b, ...pinkGates.flat().filter((x) => x > a && x < b)].sort((x, y) => x - y)
    for (let j = 1; j < cuts.length; j++) {
      const x = cuts[j - 1],
        u = cuts[j]
      if (pinkGates.some(([l, r]) => x >= l && u <= r)) continue
      const p = [x, wallZ(x)],
        q = [u, wallZ(u)],
        g = span(f, p, q),
        w = length(p, q)
      g.box(0, 2.249, 0, w + 0.018, 0.65, 0.372, rose)
      g.box(0, 2.59, 0, w + 0.02, 0.08, 0.419, 0xffcbc0)
      if (x >= -201 && u <= -160) rail(g, w, 2.59)
      for (let k = 0.21; k < w; k += 0.5) g.block(k - w / 2, 0, 0.34)
    }
  }
  for (const [a, b] of pinkGates) {
    for (const x of [a, b]) {
      const z = wallZ(x)
      f.box(x, 2.53, z, 0.281, 1.08, 0.41, rose)
      f.box(x, 3.11, z, 0.326, 0.106, 0.45, cream)
      f.block(x, z, 0.23)
    }
    f.box((a + b) / 2, 2.051, wallZ((a + b) / 2) + 0.21, b - a, 0.102, 0.48, 0xeec8aa, 0, 0, 0.059)
  }
}
function dining(g, tone, canopy, shade) {
  g.box(0, 2.979, 0, 1.42, 0.074, 0.862, cream)
  g.box(0, 2.905, 0, 1.32, 0.092, 0.79, oak)
  g.pole(0, 2.57, 0, 0.123, 0.74, metal)
  g.block(0, 0, 0.75)
  g.shade(0, 0, 1.25, 0.27)
  if (shade) canopy(g, 2.2, tone, 0.926, metal)
  for (const s of [-1, 1]) {
    const t = g.sub(0, 0, s === 1 ? 0 : PI)
    for (const x of [-0.382, 0.382]) {
      t.box(x, 2.662, 0.691, 0.45, 0.064, 0.464, tone === cream ? 0xcabd9f : berry)
      t.box(x, 2.978, 0.919, 0.46, 0.373, 0.041, tone === cream ? 0xd7ccb4 : berry, -0.13)
      for (const side of [-1, 1]) {
        t.box(x + 0.23 * side, 2.665, 0.935, 0.026, 0.96, 0.035, metal, -0.066)
        t.box(x + 0.23 * side, 2.45, 0.506, 0.03, 0.49, 0.03, metal, 0.1)
        t.box(x + 0.23 * side, 2.802, 0.72, 0.029, 0.037, 0.5, metal)
      }
      t.box(x, 3.026, 0.284, 0.31, 0.018, 0.147, 0xf5e8d0, 0, 0, 0.11)
    }
    t.block(0, 0.76, 0.603)
  }
  g.pole(-0.34, 3.108, 0, 0.091, 0.176, metal)
  g.solid('glow', -0.34, 3.192, 0, 0.081, 0.09, 0.081, 0xffb14d)
}
function pavilionRoof() {
  const b = new Batch()
  const p = (k, r, h) => [sin((k * PI) / 4 - PI / 8) * r, h, cos((k * PI) / 4 - PI / 8) * r]
  for (let k = 0; k < 8; k++) {
    for (let j = 0; j < 10; j++) {
      const r = 3.61 - 0.32 * j,
        h = 5.14 + 0.101 * j
      b.quad(
        p(k, r, h),
        p(k + 1, r, h),
        p(k + 1, r - 0.346, h + 0.111),
        p(k, r - 0.346, h + 0.111),
        [0x81523a, 0x885940, 0x794b37][(k + j) % 3],
      )
    }
    b.quad(p(k, 0.43, 6.14), p(k + 1, 0.43, 6.14), p(k + 1, 0.01, 6.235), p(k, 0.01, 6.235), oak)
  }
  const mesh = b.geometry()
  mesh.material = lambert({ vertexColors: true, side: DoubleSide })
  mesh.name = 'Octagonal roof'
  return mesh
}
const roof = pavilionRoof()
function bar(g) {
  // Clipped corners follow the octagonal pavilion visible in the aerial.
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4,
      t = g.sub(0, 0, a)
    t.solid('koa', 0, 2.71, 2.65, 2.23, 1.08, 0.23, oak)
    t.solid('koa', 0, 3.276, 2.72, 2.31, 0.112, 0.68, 0x5e3020)
    t.box(1.04, 4.012, 2.52, 0.15, 2.1, 0.15, metal)
    t.box(0, 5.046, 3.124, 2.673, 0.272, 0.19, metal)
    t.solid('glow', 0, 3.188, 2.89, 2.26, 0.036, 0.064, 0xffbb62)
    t.box(0, 2.383, 2.894, 2.4, 0.052, 0.068, 0xc39b57)
    for (let j = -4; j <= 4; j++) t.box(j * 0.237, 2.733, 2.781, 0.021, 0.82, 0.045, metal, 0, 0, 0, 45)
    t.solid('glow', 0, 4.789, 2.72, 0.17, 0.31, 0.17, 0xffbe67)
    for (let j = -1; j <= 1; j++) t.block(j, 2.71, 0.564)
    if (i !== 1 && i !== 5)
      for (const x of [-0.57, 0.57]) {
        t.pole(x, 2.602, 3.47, 0.076, 0.812, metal)
        t.pole(x, 3.024, 3.47, 0.452, 0.092, berry)
        t.block(x, 3.47, 0.255)
      }
  }
  g.solid(roof, 0, 0, 0, 1, 1, 1, 0xffffff, 0, 0, 0, 148)
  g.pole(0, 3.49, 0, 0.34, 2.73, metal)
  for (const h of [3.14, 3.65]) {
    g.pole(0, h, 0, 2.63, 0.066, oak)
    for (let j = 0; j < 18; j++) {
      const x = cos(j * 0.349),
        z = sin(j * 0.349)
      g.pole(x, h + 0.19, z, 0.105, 0.332, [0x305c46, 0xc88843, 0x5d3430][j % 3])
      g.pole(x, h + 0.39, z, 0.054, 0.108, 0xd5b378)
    }
  }
  g.box(0, 4.951, 3.316, 2.42, 0.551, 0.124, metal)
  g.sign(0, 4.951, 3.389, 2.27, 0.437, 'MAI TAI BAR', '#503125', '#ffe6c0', 'bold SIZE Georgia')
  for (const s of [-1, 1]) {
    g.lamp(s * 2.42, 4.48, 2.36, 5)
    g.lamp(s * 2.42, 4.48, -2.36, 5)
  }
}
function veranda(f, canopy) {
  const g = f.sub(-171.52, 19.53, 0.162)
  g.box(0, 5.84, 3.82, 16.78, 0.43, 8.09, rose)
  g.box(0, 6.49, 3.37, 16.18, 1.16, 7.36, 0xd99982)
  g.box(0, 7.14, 3.51, 16.69, 0.19, 7.74, 0xffc5a9)
  for (let i = -2; i <= 2; i++) {
    const bay = g.sub(i * 3.15, 0)
    bay.box(0, 5.58, 3.72, 3.16, 0.084, 7.74, cream)
    for (const x of [-1.48, 1.48]) bay.box(x, 5.462, 3.7, 0.079, 0.141, 7.6, oak)
    bay.box(0, 4.05, 0.49, 3.1, 3.53, 0.112, 0x433531)
    for (let k = -4; k <= 4; k++) {
      bay.box(k * 0.309, 4.02, 0.605, 0.227, 3.39, 0.081, 0x614638, 0, 0, -0.28, 64)
    }
    bay.box(0, 5.3, 0.733, 2.87, 0.053, 0.14, 0xffedc6)
    bay.box(0, 5.5, 7.65, 3.153, 0.293, 0.354, cream)
    bay.box(0, 6.47, 7.09, 3.03, 0.95, 0.17, 0xabb4b0)
    for (const z of [2.18, 5.87]) dining(bay.sub(0, z), cream, canopy, false)
    bay.solid('glow', 0, 5.491, 5.27, 0.326, 0.31, 0.326, 0xffd090)
    bay.lamp(0, 5.25, 5.27, 4)
  }
  for (let j = -2.5; j <= 2.5; j++) {
    const x = j * 3.15
    g.box(x, 3.9, 7.48, 0.198, 3.45, 0.198, metal)
    g.solid(linen, x, 2.2, 7.648, 1.22, 1.34, 1, 0xffffff, 0, 0, 0, 108)
    g.box(x, 3.73, 7.66, 0.284, 0.096, 0.23, oak)
    g.block(x, 7.48, 0.26)
  }
  // Pink pierced balcony fronts and tiled window hoods on the historic wing.
  for (let j = 0; j < 3; j++) {
    const y = 8.1 + j * 3.23
    for (let i = -2; i <= 2; i++) {
      const x = i * 3.15
      g.box(x, y + 1.08, 0.82, 2.47, 2.08, 0.166, 0x514948)
      g.box(x, y + 1.08, 0.94, 0.064, 2.14, 0.11, cream)
      g.box(x, y + 2.191, 1.05, 2.79, 0.115, 0.83, 0xa26945, 0.21)
      if (Math.abs(i) === 2) {
        g.box(x, y, 1.32, 2.7, 0.176, 1.23, rose)
        g.box(x, y + 0.76, 1.84, 2.66, 0.148, 0.147, rose)
        for (let k = -7; k <= 7; k++)
          g.box(x + k * 0.17, y + 0.38, 1.84, 0.069, 0.71, 0.08, rose, 0, 0, 0, 77)
      }
    }
  }
}
function service(g) {
  // Beach towel counter between the veranda and the pool walk.
  g.box(0, 2.745, 0, 3.71, 1.12, 1.1, cream)
  g.solid('koa', 0, 3.344, 0.097, 3.86, 0.122, 1.47, oak)
  for (let i = -2; i <= 2; i++) {
    g.box(i * 0.726, 2.741, 0.56, 0.667, 0.94, 0.055, 0xefd8bc)
    g.block(i * 0.726, 0, 0.68)
  }
  for (const x of [-1.75, 1.75]) g.box(x, 3.756, -0.37, 0.117, 3.18, 0.115, cream)
  g.box(0, 5.129, -0.11, 4.005, 0.136, 2.16, cream, 0.081)
  g.box(0, 4.89, 0.943, 4.01, 0.37, 0.074, rose)
  g.sign(0, 4.9, 0.991, 3.82, 0.29, 'WAIKIKI BEACH SERVICES', '#973346', '#fff1df')
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 3; i++)
      g.box(
        0.818,
        0.3 * i + 3.51,
        j * 0.2 - 0.34,
        0.64,
        0.258,
        0.185,
        i % 2 ? cream : 0xf9c3cf,
        0,
        0,
        0.015 * j,
      )
  g.solid(board, -2.29, 3.52, 0.18, 0.64, 2.81, 0.19, 0xe88495, -0.21, -0.175, 0.13)
  g.solid('glow', 0, 4.97, 0.23, 1.719, 0.061, 0.084, 0xffe4ad)
  g.lamp(0, 4.78, 0.51, 4)
}
export function royalShore(work, map, canopy, lounger) {
  const f = work.frame(0, 0, 0)
  boundary(f)
  service(f.sub(-155.53, 26.57, -0.079))
  sandRow(f, canopy, lounger)
  veranda(f, canopy)
  bar(f.sub(-185.56, 20.74, 0.13))
  tables.forEach(([x, z], i) =>
    dining(f.sub(x, z, 0.079 + 0.04 * sin(i)), i < 8 ? 0xe24e79 : 0xfff0cb, canopy, true),
  )
  planter(
    f,
    [
      [-200, 31.9],
      [-201, 21.4],
      [-201.72, 16.49],
    ],
    false,
  )
  planter(
    f,
    [
      [-199.8, 13.64],
      [-193, 12.83],
      [-190.83, 10.49],
      [-186.52, 8.6],
    ],
    true,
  )
  planter(
    f,
    [
      [-159.54, 24.43],
      [-155.14, 24.89],
      [-148.8, 25.63],
    ],
    false,
  )
  for (const [x, z, h] of coconutGrove) {
    map.streetTrees.push([x, z, true, h])
    f.block(x, z, 0.259)
  }
  for (const [x, z] of [
    [-200, 31.8],
    [-200.76, 23.5],
    [-186.32, 31.97],
    [-176.3, 31.7],
    [-161, 31.6],
    [-149.24, 31.9],
  ])
    lantern(f, x, z)
}
