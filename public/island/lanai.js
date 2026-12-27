import { balconyShade } from './balconyShade.js'
import { slidingDoors } from './lanaiGlass.js'
import { avenue } from '../avenue.js'
import { Batch } from '../geometry.js'
import { courtyardFinish } from './courtyard.js'
import { tower, princess, rooms } from './balconies.js'
import { pad } from './models.js'

const chalk = 0xf8faf8,
  mint = 0x97c6be,
  metal = 0x564f44
const up = ([x, z], h) => [x, h, z]
function face(b, a, c, y, h, col) {
  b.quad(up(a, y), up(c, y), up(c, y + h), up(a, y + h), col)
}

// Curved slab ends and open pickets. Build one indexed mesh per elevation
// rather than streaming railings as the camera crosses a cell boundary.
function facade(scene, wing) {
  const b = new Batch(),
    half = wing.width / 2
  const top = wing.floor(wing.levels)
  const at = (i, x, d) => avenue(...wing.point(i, x, d))
  for (let i = 0; i < wing.bays; i++) {
    const pt = (x, d) => at(i, x, d)
    const front = (x) => pt(x, wing.edge(x))
    const arc = Array.from({ length: 11 }, (_, k) => front(half * (k / 5 - 1)))
    const slab = [pt(-half, -0.04), ...arc, pt(half, -0.04)]
    for (let j = wing.first; j <= wing.levels; j++) {
      const y = wing.floor(j)
      b.flat(slab, y, 0xe1d7c9)
      b.flat(slab, y - 0.195, 0xf1f4f3)
      for (let k = 1; k < slab.length; k++) face(b, slab[k - 1], slab[k], y - 0.195, 0.195, chalk)
      if (j === wing.levels) continue
      const visit = rooms.some((r) => r.wing === wing && r.i === i && r.j === j)
      if (visit) continue
      for (let k = 1; k < arc.length; k++) {
        const a = arc[k - 1],
          c = arc[k]
        face(b, a, c, y + 1.044, 0.071, 0xd0e4db)
        face(b, a, c, y + 0.078, 0.044, mint)
      }
      for (let k = 0; k < 22; k++) {
        const x = -half + (wing.width * (k + 0.5)) / 22
        face(b, front(x - 0.017), front(x + 0.017), y + 0.114, 0.941, mint)
      }
      // Folded sling, seat and paired supports in the existing elevation batch.
      const dx = 0.53 * Math.cos(i * 17 + j * 49)
      for (const side of [-1, 1]) {
        const x = side * 0.92 + dx
        const atSeat = (w, d, h) => up(pt(x + w - side * (d - 0.78) * 0.26, d), y + h)
        const canvas = (i + j) % 4 ? 0x83796c : 0xc2b5a2
        for (const [back, low, front, high] of [[0.41, 0.86, 0.52, 0.402], [0.52, 0.402, 1.03, 0.435]]) {
          b.quad(atSeat(-0.25, back, low), atSeat(0.25, back, low), atSeat(0.25, front, high), atSeat(-0.25, front, high), canvas)
        }
        for (const leg of [-0.229, 0.229]) {
          for (const foot of [0.52, 0.99]) {
            const h = foot < 0.6 ? 0.402 : 0.435
            const ground = foot < 0.6 ? 0.45 : 1.08
            b.quad(atSeat(leg-.018, ground, 0), atSeat(leg+.018, ground, 0), atSeat(leg+.018, foot, h), atSeat(leg-.018, foot, h), metal)
          }
        }
      }
    }
    for (const side of [-1, 1]) {
      if (i && side === -1) continue
      const x = side * half,
        base = wing.floor(wing.first) - 0.24
      for (const k of [-1, 1])
        face(b, pt(x + k * 0.071, 0), pt(x + k * 0.071, 1.68), base, top - base, 0xf5f1e7)
      face(b, pt(x - 0.071, 1.68), pt(x + 0.071, 1.68), base, top - base, chalk)
    }
    const cap = [pt(-half, 0), pt(-half, 2.62), pt(half, 2.62), pt(half, 0)]
    b.flat(cap, top + 0.14, chalk)
    b.flat(cap, top - 0.39, 0xe1d5bf)
    for (let k = 1; k < cap.length; k++) face(b, cap[k - 1], cap[k], top - 0.39, 0.53, chalk)
  }
  const mesh = b.add(scene)
  mesh.userData.poolMirror = true
  balconyShade(mesh.material, wing)
  courtyardFinish(mesh.material)
}
export function hotel(scene) {
  facade(scene, princess)
  facade(scene, tower)
  slidingDoors(scene, [princess, tower])
}
function seat(g, h) {
  for (const s of [-1, 1]) {
    g.beam([s * 0.271, h, 0.28], [s * 0.271, h + 0.586, 0.194], 0.033, metal)
    g.beam([s * 0.271, h, -0.29], [s * 0.271, h + 0.889, -0.338], 0.033, metal)
    g.beam([s * 0.271, h + 0.576, 0.223], [s * 0.271, h + 0.595, -0.34], 0.045, metal)
  }
  g.solid(pad, 0, h + 0.425, 0, 0.57, 0.074, 0.546, 0xa59277)
  g.solid(pad, 0, h + 0.659, -0.274, 0.553, 0.47, 0.052, 0x8a7a66, -0.16)
  for (let i = -7; i <= 7; i++) g.box(i * 0.033, h + 0.667, -0.242, 0.012, 0.421, 0.012, 0xbaa58b, -0.16)
}
export function fittings(f) {
  const done = new Set()
  for (const { wing, i, j } of rooms) {
    const y = wing.floor(j)
    const key = [wing.turn, i, j].join(',')
    if (done.has(key)) continue
    done.add(key)
    const g = f.sub(...wing.point(i, 0, 0), wing.turn)
    const edge = (x) => wing.edge(x) - 0.045
    for (let n = 0; n < 36; n++) {
      const x = wing.width * (n / 36 - 0.5),
        next = x + wing.width / 36
      g.pole(x, y + 0.58, edge(x), 0.021, 1.015, mint)
      for (const h of [0.088, 1.079])
        g.beam([x, y + h, edge(x)], [next, y + h, edge(next)], h < 1 ? 0.029 : 0.056, mint)
    }
    for (const s of [-1, 1]) {
      const x = s * 1.985
      g.box(x, y + 1.29, 0.76, 0.05, 2.54, 1.51, chalk)
      g.box(x * 0.87, y + 1.24, 0.094, 0.079, 2.48, 0.12, metal)
      for (let k = 0; k < 7; k++)
        g.box(
          s * (1.58 - 0.04 * k),
          y + 1.24,
          0.078 + 0.021 * (k % 2),
          0.048,
          2.48,
          0.066,
          k % 2 ? 0xd2c9bb : chalk,
        )
    }
    for (const h of [0.053, 2.513]) g.box(0, y + h, 0.069, 3.6, 0.091, 0.111, metal)
    for (const k of [-0.57, 0.56]) g.box(k, y + 1.28, 0.084, 0.047, 2.46, 0.052, metal)
    seat(g.sub(-1.25, 0.785, 0.63), y)
    seat(g.sub(1.31, 0.76, -0.81), y)
    g.pole(0.798, y + 0.267, 1.172, 0.062, 0.528, metal)
    g.pole(0.798, y + 0.04, 1.172, 0.335, 0.043, metal)
    g.pole(0.798, y + 0.546, 1.172, 0.525, 0.052, 0xe6d6c1)
    g.solid('glow', 1.87, y + 1.86, 0.137, 0.175, 0.241, 0.098, 0xffdeae)
  }
}
