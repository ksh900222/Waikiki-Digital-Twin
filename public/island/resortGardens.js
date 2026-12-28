import { Batch, lambert } from '../geometry.js'
import { DoubleSide } from '../three.module.min.js'
import { span, length } from './shoreline.js'
import { beachBeds, poolEdge, blueRows, pinkRows, cabanas, resortPalms } from './resortPlan.js'
const { sin, cos, PI } = Math
const ivory = 0xfff5e2,
  iron = 0x372f2d,
  rose = 0xefaaa3
function cloth(batch, name) {
  const g = batch.geometry()
  g.material = lambert({ vertexColors: true, side: DoubleSide })
  g.name = name
  return g
}
// One instanced spray per clump. Dark lower leaves stay visible through the crown.
function spray(colors) {
  const b = new Batch()
  for (let i = 0; i < 66; i++) {
    const a = i * 2.4,
      t = i / 66,
      r = 0.43 * Math.sqrt(1 - t),
      h = 0.12 + 0.78 * t
    const tip = (d, y, w) => [cos(a) * d - sin(a) * w, y, sin(a) * d + cos(a) * w]
    b.quad(
      tip(r * 0.23, 0, 0),
      tip(r + 0.045, h, -0.098),
      tip(r + 0.19, h + 0.13 + 0.12 * sin(i * 3), 0),
      tip(r + 0.045, h, 0.098),
      colors[Math.floor(i / 22) * 2 + (i % 2)],
    )
  }
  return cloth(b, 'coastal-foliage')
}
export const hedge = spray([0x394922, 0x556825, 0x719534, 0xa0af3b, 0xbdd34d, 0xd6db65])
export const ti = spray([0x502b31, 0x742038, 0x912239, 0xb43252, 0xd54560, 0xe46c67])
export function planter(f, path, high = false) {
  for (let j = 1; j < path.length; j++) {
    const a = path[j - 1],
      b = path[j],
      g = span(f, a, b),
      w = length(a, b),
      n = Math.ceil(w / 0.48)
    g.box(0, 2.24, 0, w + 0.07, 0.61, 0.62, 0xe2d4be)
    g.box(0, 2.55, 0, w + 0.09, 0.095, 0.677, ivory)
    g.box(0, 2.607, 0, w, 0.036, 0.53, 0x42352a)
    for (let i = 0; i < n; i++) {
      const x = w * ((i + 0.5) / n - 0.5)
      g.solid(
        hedge,
        x,
        2.59,
        0.039 * cos(x),
        0.73,
        (high ? 1.04 : 0.49) + 0.15 * sin(3 * x),
        0.68,
        high ? 0x8ac384 : 0xffffff,
        0,
        0,
        i * 1.62,
        95,
      )
      if ((i + j * 3) % (high ? 21 : 10) === 0)
        g.solid(ti, x, 2.59, 0.073, 0.84, high ? 1.36 : 0.88, 0.83, 0xffffff, 0, 0, i, 95)
      if (high && i % 5 === 2) g.plant(x, 2.62, 0, 1.36, i + j, true)
      g.block(x, 0, 0.39)
    }
  }
}
export function rail(f, w, y) {
  for (const h of [0.12, 0.93, 1.02]) f.box(0, y + h, 0, w, 0.045, 0.047, iron)
  const n = Math.ceil(w / 0.185)
  for (let i = 0; i <= n; i++) f.box(w * (i / n - 0.5), y + 0.52, 0, 0.021, 0.94, 0.021, iron, 0, 0, 0, 70)
}
export function lantern(f, x, z) {
  f.pole(x, 3.21, z, 0.078, 2.28, iron)
  f.pole(x, 4.25, z, 0.199, 0.22, iron)
  f.solid('glow', x, 4.51, z, 0.143, 0.324, 0.143, 0xffbd67)
  f.box(x, 4.69, z, 0.225, 0.048, 0.225, iron)
  f.lamp(x, 4.52, z, 5)
}
function curtain() {
  const b = new Batch()
  for (let i = 0; i < 16; i++) {
    const edge = (k, j) => [
      (k / 16 - 0.5) * [0.61, 0.19, 0.85][j],
      [0, 1.14, 2.35][j],
      sin(k * 2.3) * [0.067, 0.027, 0.079][j],
    ]
    for (let j = 0; j < 2; j++) b.quad(edge(i, j), edge(i + 1, j), edge(i + 1, j + 1), edge(i, j + 1), ivory)
  }
  return cloth(b, 'tied-linen')
}
export const linen = curtain()
function pavilion(g, lounger) {
  g.box(0, 4.62, 0, 3.57, 0.17, 3.25, ivory)
  g.box(0, 4.48, 0, 3.52, 0.15, 3.21, 0xe9ddca)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      const x = 1.49 * s,
        z = 1.39 * t
      g.box(x, 3.39, z, 0.093, 2.4, 0.093, iron)
      g.solid(linen, x, 2.2, z + t * 0.057, 1, 1, 1, 0xffffff, 0, 0, 0, 98)
      g.box(x, 3.34, z, 0.22, 0.107, 0.29, iron)
    }
    lounger(g.sub(s * 0.58, 0.18), 2.2, ivory, iron)
  }
  g.solid('glow', 0, 4.46, 0, 0.35, 0.08, 0.35, 0xffda9b)
  g.lamp(0, 4.36, 0, 4)
}
// A thin upright reads as a flat strip from the sand. Share the rail infill
// across every balcony and keep the handrails in silhouette at long range.
function balusters() {
  const b = new Batch()
  for (let i = 0; i < 13; i++) {
    const x = (i + 0.5) / 13 - 0.5
    b.quad([x, 0, 0], [x + 0.009, 0, 0], [x + 0.009, 0.83, 0], [x, 0.83, 0], iron)
  }
  return cloth(b, 'mailani-balusters')
}
const bars = balusters()
function mailani(f) {
  const face = [
    [-94.9, 124.9],
    [-86.9, 118.2],
    [-76.3, 112.8],
    [-66.5, 111.2],
    [-52.1, 113.2],
  ]
  for (let i = 1; i < face.length; i++) {
    const a = face[i - 1],
      b = face[i],
      w = length(a, b),
      g = span(f, a, b),
      n = Math.round(w / 3.5)
    for (let k = 0; k <= 15; k++) {
      const y = 6.1 + (50.9 * k) / 15
      g.box(0, y, 1, w + 0.75, 0.415, 2.11, rose)
      g.box(0, y - 0.194, 1, w + 0.74, 0.093, 2.135, 0xf9d2be)
      if (k === 15) break
      g.box(0, y + 1.74, 0.79, w, 3.08, 0.16, 0x35424a)
      for (const h of [0.35, 1.18]) g.box(0, y + h, 1.92, w + 0.25, 0.057, 0.066, iron)
      for (let l = 0; l < n; l++)
        g.solid(bars, w * ((l + 0.5) / n - 0.5), y + 0.35, 1.92, w / n, 1, 1, 0xffffff, 0, 0, 0, 92)
      if (i === face.length - 1) g.pole(w / 2 + 0.18, y, 1.01, 2.08, 0.413, rose)
    }
    for (let j = 0; j < n; j++) {
      const x = w * (j / n - 0.5)
      g.box(x, 31.44, 1.47, 0.215, 51, 1.46, ivory)
      g.box(x + (w / n) * 0.5, 31.44, 0.93, 0.086, 50.7, 0.14, 0xc6b8ab)
      g.box(x, 4, 1.73, 0.48, 4.11, 0.58, rose)
      g.box(x + (w / n) * 0.5, 5.78, 1.24, 0.34, 0.19, 0.32, 0xffecb3)
      g.lamp(x + (w / n) * 0.5, 5.55, 1.37, 4)
    }
  }
}
function beachBalconies(f) {
  const g = f.sub(-17.91, 106.58, 0.011)
  for (let i = 0; i < 12; i++) {
    const y = 9.47 + i * 3.4
    g.box(0, y, 1.18, 27.68, 0.28, 2.48, 0xf6e5cf)
    g.box(0, y - 0.118, 2.41, 27.68, 0.086, 0.144, 0xb59972)
    g.box(0, y + 1.12, 2.26, 27.54, 0.061, 0.055, iron)
    g.box(0, y + 0.22, 2.26, 27.54, 0.075, 0.055, iron)
    for (let j = 0; j < 8; j++) {
      const x = (j - 3.5) * 3.431
      g.solid(bars, x, y + 0.24, 2.26, 3.431, 1.06, 1, 0xffffff, 0, 0, 0, 90)
      if (i < 11) g.box(x + 1.67, y + 1.69, 1.18, 0.126, 3.22, 2.21, ivory)
    }
  }
}
function handrails(g) {
  for (const s of [-1, 1]) {
    const x = s * 0.35
    const path = [
      [x, 2.19, 0.49],
      [x, 2.73, 0.37],
      [x, 2.82, 0.2],
      [x, 2.82, -0.2],
      [x, 2.7, -0.37],
      [x, 2.17, -0.37],
    ]
    for (let i = 1; i < path.length; i++) g.beam(path[i - 1], path[i], 0.053, 0xbfc7ce)
    g.pole(x, 2.245, 0.49, 0.152, 0.065, 0x9aa5ad)
    g.block(x, 0.45, 0.14)
  }
}
function upperDining(f) {
  for (const [x, z, w] of [
    [-37.12, 106.7, 10.9],
    [5.65, 106.5, 18.74],
  ]) {
    const g = f.sub(x, z, 0.011)
    g.box(0, 6.23, 1.46, w, 0.34, 3.2, 0xb18153)
    g.box(0, 9.38, 1.69, w, 0.26, 3.67, ivory)
    g.box(0, 9.21, 3.46, w, 0.18, 0.17, iron)
    rail(g.sub(0, 3), w, 6.38)
    const n = Math.round(w / 2.82)
    for (let i = 0; i < n; i++) {
      const bay = g.sub(w * ((i + 0.5) / n - 0.5), 1.85)
      bay.box(-w / n / 2, 7.81, 0.81, 0.11, 3.12, 0.116, iron)
      bay.box(0, 7.15, 0, 1.28, 0.08, 0.76, 0x996240)
      bay.pole(0, 6.77, 0, 0.11, 0.79, iron)
      bay.pole(0, 8.93, 0, 0.03, 0.67, iron)
      bay.solid('glow', 0, 8.56, 0, 0.32, 0.34, 0.32, 0xffbc68)
      bay.lamp(0, 8.42, 0, 4)
      for (const s of [-1, 1]) {
        bay.box(s * 0.8, 6.67, 0, 0.38, 0.55, 0.42, 0x624532)
        bay.box(s * 0.99, 7.09, 0, 0.07, 0.5, 0.43, 0x875533)
      }
    }
  }
}
export function resortGardens(f, map, canopy, lounger) {
  for (const bed of beachBeds) planter(f, bed)
  planter(f, poolEdge, true)
  planter(
    f,
    [
      [-43.85, 106],
      [-43.69, 125],
      [-43.65, 134],
      [-42.5, 136],
    ],
    true,
  )
  planter(
    f,
    [
      [-47.64, 105],
      [-47.59, 130],
      [-47.17, 137],
      [-48.92, 138.82],
      [-53.4, 142.31],
    ],
    true,
  )
  rail(f.sub(-47.17, 119, -PI / 2), 33, 2.19)
  for (const [x, z] of [
    [-19.86, 125.83],
    [-11.08, 121.52],
    [-3.82, 117.64],
    [-30.18, 119.25],
    [-43.7, 133],
    [-43.74, 124],
    [-43.81, 115],
    [-43.83, 107],
  ])
    lantern(f, x, z)
  for (const [x, z, h] of resortPalms) {
    map.streetTrees.push([...f.at(x, z), true, h])
    f.block(x, z, 0.26)
  }
  for (const [x, z, a, count, stride] of blueRows) {
    const row = f.sub(x, z, a)
    for (let i = 0; i < count; i++) lounger(row.sub(i * stride, 0), 2.2, 0x30578b)
  }
  for (const [x, z, a, count] of pinkRows) {
    const row = f.sub(x, z, a)
    for (let i = 0; i < count; i++) {
      const g = row.sub(i * 3.14, 0)
      canopy(g, 2.2, i % 3 === 0 ? 0xf59ba9 : 0xed8190, 0.813, iron)
      for (const s of [-1, 1]) lounger(g.sub(s * 0.68, 0.39), 2.2, i % 2 ? 0xffede3 : 0x493c38, iron)
    }
  }
  for (const p of cabanas) pavilion(f.sub(...p), lounger)
  mailani(f)
  upperDining(f)
  beachBalconies(f)
  handrails(f.sub(-31.62, 124.47, 0.041))
  handrails(f.sub(-57.26, 130.48, 0.649))
  planter(
    f,
    [
      [-77, 116.8],
      [-67, 114.39],
      [-59, 115.11],
    ],
    true,
  )
  planter(
    f,
    [
      [-49.63, 118.62],
      [-49.58, 125.61],
      [-50.31, 133.46],
    ],
    true,
  )
}
