import { Batch, lambert } from '../geometry.js'
import { DoubleSide } from '../three.module.min.js'
import { trees, palms, parking } from './royalCourtPlan.js'
import { hedge, ti } from './resortGardens.js'
import { length, span } from './shoreline.js'
const { PI, sin, cos } = Math
const blush = 0xf4ac98,
  trim = 0xffddbe,
  bronze = 0x50352b,
  wood = 0x75432a
function arch() {
  const b = new Batch()
  for (let i = 0; i < 24; i++) {
    const pos = (j, r, d) => [r * cos((j * PI) / 24), r * sin((j * PI) / 24) * 0.846, d]
    const a = pos(i, 2.19, 0.23),
      c = pos(i + 1, 2.19, 0.23)
    b.quad(a, c, [c[0], 2.69, 0.23], [a[0], 2.69, 0.23], blush)
    b.quad(pos(i, 2.19, -0.23), pos(i + 1, 2.19, -0.23), c, a, trim)
    b.quad(pos(i, 2.19, 0.25), pos(i + 1, 2.19, 0.25), pos(i + 1, 2.31, 0.25), pos(i, 2.31, 0.25), 0xfec6ae)
  }
  const g = b.geometry()
  g.name = 'Historic Wing arcade'
  g.material = lambert({ side: DoubleSide, vertexColors: true })
  return g
}
const voussoirs = arch()
function arcade(g, count) {
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * 5.04
    g.solid(voussoirs, x, 5.59, 0, 1, 1, 1, 0xffffff, 0, 0, 0, 162)
  }
  for (let i = 0; i <= count; i++) {
    const x = (i - count / 2) * 5.04
    g.box(x, 6.93, 0, 0.676, 2.69, 0.456, blush)
    g.pole(x, 3.931, 0, 0.732, 3.34, blush)
    for (const [y, r, h] of [
      [2.41, 0.9, 0.24],
      [2.62, 0.786, 0.197],
      [5.38, 0.794, 0.105],
      [5.53, 0.92, 0.148],
    ])
      g.pole(x, y, 0, r, h, trim)
    g.box(x, 5.67, 0, 0.95, 0.163, 0.939, trim)
    g.block(x, 0, 0.46)
  }
}
function arrival(g) {
  arcade(g.sub(0, 9.78), 3)
  // Broad lateral openings let the driveway pass between corner columns.
  for (const s of [-1, 1]) {
    const end = g.sub(s * 7.56, 4.74, (s * PI) / 2)
    end.solid(voussoirs, 0, 5.59, 0, 2.1, 1, 1, 0xffffff, 0, 0, 0, 162)
    end.box(s * 4.78, 6.93, 0, 0.8, 2.69, 0.456, blush)
    end.box(s * 4.78, 3.93, 0, 0.8, 3.34, 0.63, blush)
  }
  g.box(0, 8.32, 4.77, 16.28, 0.29, 10.77, 0x47655d)
  g.box(0, 8.56, 4.77, 15.82, 0.21, 10.38, 0x618079)
  g.box(0, 8.709, 4.77, 8.16, 0.147, 4.36, 0x35423d)
  g.box(0, 7.87, 4.8, 15.33, 0.224, 9.44, 0x879f8b)
  for (let i = -8; i <= 8; i++) g.box(i * 0.88, 7.684, 4.8, 0.142, 0.183, 9.5, 0x537166)
  for (const x of [-5.04, 0, 5.04]) {
    for (const z of [2.41, 7.37]) {
      g.pole(x, 7.42, z, 0.041, 0.82, bronze)
      g.solid('glow', x, 6.88, z, 0.38, 0.546, 0.38, 0xffdc91)
      for (const y of [6.55, 7.21]) g.pole(x, y, z, 0.621, 0.11, bronze)
      g.lamp(x, 6.35, z, 6)
    }
    g.box(x, 4.59, 0.52, 4.97, 4.65, 0.48, 0x2d302c)
    for (let k = -2; k <= 2; k++) {
      const u = x + k * 0.626
      g.box(u, 4.27, 0.784, 0.052, 3.91, 0.077, wood)
      g.box(u, 5.98, 0.849, 0.562, 0.48, 0.068, 0x937552)
      g.box(u, 4.27, 0.793, 0.546, 2.67, 0.032, x === 0 ? 0x38504f : 0x755441)
      if (x !== 0)
        for (let b = 0; b < 3; b++)
          g.box(u - 0.19 + b * 0.19, 4.27, 0.819, 0.043, 2.67, 0.027, 0x8b704e, 0, 0, 0.32, 42)
    }
    for (const y of [2.51, 4.15, 5.68]) g.box(x, y, 0.848, 3.16, 0.066, 0.076, wood)
    g.solid('glow', x, 6.263, 1.027, 3.29, 0.039, 0.11, 0xffd491)
    g.lamp(x, 4.97, 1.33, 5)
    g.box(x, 6.55, 0.85, 5.04, 0.436, 0.39, bronze)
    for (const s of [-1, 1]) {
      g.solid('koa', x + s * 2.07, 4.26, 0.89, 0.69, 4.04, 0.48, wood)
      g.box(x + s * 1.62, 4.26, 1.03, 0.1, 4.03, 0.13, trim)
    }
  }
  for (const s of [-1, 1]) {
    const f = g.sub(s * 5.1, 1.94)
    f.solid('koa', 0, 2.894, 0, 2.98, 1.16, 1.06, wood)
    f.box(0, 3.504, 0, 3.08, 0.105, 1.161, trim)
    f.sign(0, 3, 0.553, 2.45, 0.286, s < 0 ? 'BELL & VALET' : 'FRONT DESK', '#614131', '#ffe3a1')
    f.box(0.67, 3.74, -0.05, 0.54, 0.36, 0.128, bronze)
    f.plant(-1.03, 3.56, 0, 0.59, s, true)
    for (let k = -1; k <= 1; k++) f.block(k, 0, 0.64)
  }
  for (const side of [-1, 1]) {
    const x = side * 1.41
    g.box(x, 4.129, 0.997, 0.063, 0.69, 0.093, 0xd3a54c)
    const pot = g.sub(side * 2.57, 2.31)
    pot.pole(0, 2.66, 0, 0.67, 0.79, 0xb46645)
    pot.pole(0, 3.032, 0, 0.768, 0.112, 0xb77658)
    pot.plant(0, 3.04, 0, 1.48, side, true)
    pot.block(0, 0, 0.39)
  }
  for (const s of [-1, 1]) {
    const x = s * 1.68
    g.box(x, 3.97, 1.221, 0.18, 3.34, 0.17, wood)
    g.solid('glow', x, 4.65, 1.423, 0.091, 0.694, 0.108, 0xffcc83)
  }
  g.sign(0, 6.569, 1.066, 4.09, 0.362, 'THE ROYAL HAWAIIAN', '#4e3027', '#ffdc91', 'bold SIZE Georgia')
}
function bed(f, path) {
  for (let j = 1; j < path.length; j++) {
    const a = path[j - 1],
      b = path[j],
      w = length(a, b),
      g = span(f, a, b),
      n = Math.ceil(w / 0.67)
    g.box(0, 2.267, 0, w + 0.03, 0.075, 1.24, 0x594332)
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * w
      g.solid(hedge, x, 2.28, 0.15 * sin(i), 1.13, 0.62 + 0.19 * cos(i), 1.18, 0x67a477, 0, 0, i, 98)
      if (i % 5 === 1) g.solid(ti, x, 2.31, 0.18, 0.839, 1.26, 0.84, 0xffffff, 0, 0, i, 74)
      if (i % 3 === 0) g.plant(x, 2.275, -0.23, 1.09 + 0.38 * cos(i), j + i, true)
      g.block(x, 0, 0.55)
    }
  }
}
function trolley(g) {
  const brass = 0xd3a253
  g.solid('koa', 0, 2.534, 0, 1.392, 0.124, 0.751, 0x873628)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) g.pole(s * 0.516, 2.422, t * 0.297, 0.187, 0.108, bronze)
    for (const t of [-1, 1]) {
      const x = s * 0.608,
        z = t * 0.306
      g.pole(x, 3.247, z, 0.044, 1.433, brass)
      g.beam([x, 3.934, z], [x * 0.68, 4.188, z * 0.62], 0.049, brass)
      g.beam([x * 0.68, 4.188, z * 0.62], [0, 4.254, 0], 0.049, brass)
    }
    g.box(s * 0.606, 3.126, 0, 0.04, 0.039, 0.631, brass)
  }
  g.pole(0, 4.3, 0, 0.118, 0.138, brass)
  for (const [x, h, c] of [
    [-0.347, 0.714, 0x374d5a],
    [0.057, 0.82, 0x946041],
    [0.394, 0.565, 0x753b32],
  ]) {
    g.box(x, 2.602 + h * 0.5, 0, 0.302, h, 0.517, c)
    for (const s of [-1, 1]) g.box(x, 2.602 + h * 0.5, s * 0.262, 0.033, h, 0.02, 0xd4b585)
    g.box(x, 2.636 + h, 0, 0.055, 0.057, 0.24, bronze)
  }
  g.block(0, 0, 0.71)
}
function light(g, x, z, h) {
  g.pole(x, 2.3 + h / 2, z, 0.066, h, bronze)
  g.solid('glow', x, 2.3 + h, z, 0.164, 0.152, 0.164, 0xffdd8c)
  g.pole(x, 2.41 + h, z, 0.284, 0.078, bronze)
  g.lamp(x, 2.48 + h, z, 4)
}
export function royalCourt(work, map) {
  const f = work.frame(0, 0, 0)
  arrival(f.sub(-236.36, -46.65, -1.43))
  trolley(f.sub(-239.57, -56.39, 0.125))
  trolley(f.sub(-239.86, -58.15, 0.17))
  // Lower arcade facing the drive, beneath the historic bedroom windows.
  for (const [x, z, a] of [
    [-253.8, -67.73, 0.145],
    [-254.81, -13.06, PI + 0.142],
  ]) {
    const wing = f.sub(x, z, a)
    arcade(wing.sub(0, 2.21), 4)
    wing.box(0, 8.36, 1.08, 21.1, 0.264, 3.07, trim)
    wing.box(0, 7.925, 1.08, 20.66, 0.27, 2.86, blush)
    for (let j = -1.5; j < 2; j++) {
      wing.box(j * 5.04, 4.49, 0.72, 4.44, 4.95, 0.125, 0x523938)
      for (let k = -3; k <= 3; k++) wing.box(j * 5.04 + k * 0.615, 4.48, 0.816, 0.059, 4.509, 0.101, wood)
      wing.solid('glow', j * 5.04, 6.93, 1.66, 0.251, 0.451, 0.25, 0xffd590)
      wing.lamp(j * 5.04, 6.64, 1.66, 4)
    }
  }
  for (const path of [
    [
      [-246.52, -42.51],
      [-251.9, -42.38],
      [-255.6, -41.63],
      [-259.4, -42.55],
      [-262.71, -41.73],
    ],
    [
      [-247.83, -48.83],
      [-252.76, -49.68],
      [-257.83, -50.33],
      [-261.13, -51.49],
    ],
    [
      [-263.89, -57.16],
      [-262.66, -59.84],
      [-254.95, -59.78],
      [-250.54, -58.6],
    ],
    [
      [-278.8, -42.37],
      [-277.13, -39.23],
      [-275.5, -35.43],
    ],
    [
      [-285.48, -58.29],
      [-285.17, -49.38],
    ],
    [
      [-269.3, -23.37],
      [-263, -20.87],
      [-254, -21.46],
      [-245, -23.4],
      [-241.08, -24.84],
    ],
    [
      [-285.74, -38],
      [-284.44, -32.12],
      [-288.52, -28.87],
    ],
  ])
    bed(f, path)
  for (const [x, z, h] of palms) {
    map.streetTrees.push([x, z, true, h])
    f.block(x, z, 0.27)
  }
  for (const [i, [x, z, h]] of trees.entries()) {
    map.streetTrees.push([x, z, false, h])
    f.block(x, z, 0.62)
    for (let j = 0; j < 5; j++) {
      const a = i + 1.257 * j
      f.beam([x + cos(a) * 0.81, 2.21, z + sin(a) * 0.81], [x, 3.92, z], 0.33, 0x705143)
      const b = a + 0.27 * sin(i + j),
        r = 1.72 + j * 0.19
      const elbow = [x + cos(a) * r * 0.54, 5.87 + 0.31 * j, z + sin(a) * r * 0.54]
      f.beam([x, 3.52 + 0.34 * j, z], elbow, 0.45, 0x69523f)
      f.beam(elbow, [x + cos(b) * r, 9.41 + 0.275 * j, z + sin(b) * r], 0.304, 0x64503b)
    }
  }
  for (const [x, z, a] of parking)
    for (let i = -2; i <= 2; i++) f.block(x + sin(a) * i * 0.84, z + cos(a) * i * 0.84, 1.02)
  for (const [x, z] of [
    [-248, -43.79],
    [-252, -48.46],
    [-258, -44.86],
    [-264, -49.83],
    [-274, -46.91],
    [-278.76, -49.45],
    [-283.25, -41.87],
    [-279.4, -30.47],
    [-281.08, -21.11],
    [-285.6, -17.1],
  ])
    light(f, x, z, 0.42)
}
