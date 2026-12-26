import { board } from './models.js'
import { PI } from '../geometry.js'
import * as T from '../three.module.min.js'
const white = 0xfff6e9,
  wood = 0x74402b,
  metal = 0x483d35
// The sequence follows the ground-floor directory, west to east. Frontage
// lengths are estimates fitted to the two OSM retail footprints.
const tenants = [
  ['HI PARADISE', 4, 4, 0x225953],
  ['Häagen-Dazs', 3, 5.5, 0x722337, 'ice'],
  ['AKELA JEWELRY', 1, 4, 0x2f292a, 'jewels'],
  ['Angels by the Sea', 0, 5, 0xbca790, 'dress'],
  ['Kawaii Kawaii', 2, 4.5, 0xc86577, 'toy'],
  ['O’NEILL', 4, 6.5, 0x262c2e, 'surf'],
  ['JUST FUN SOCKS', 2, 4.5, 0x165983, 'socks'],
  ['CHAPEL HATS', 0, 5, 0x523324, 'hats'],
  ['crocs', 2, 10, 0x477424, 'shoes'],
  ['Hawaii’s Gold & Gems', 1, 7, 0x54322c, 'jewels'],
]
const disc = new T.CylinderGeometry(0.5, 0.5, 1, 24)
const goods = [
  0xd48949, 0x4395a6, 0xffebe5, 0x66956d, 0xf3c548, 0xc65a54, 0x6aabc0, 0x344862, 0xedd1ab, 0x866272,
]
function stock(f, w, type) {
  const width = (w - 2.56) * 0.5
  for (const side of [-1, 1]) {
    const g = f.sub(side * (1.11 + width * 0.5), 0.86)
    const size = width - 0.07
    if (type === 'surf' || type === 'dress') {
      for (let k = -1; k <= 1; k++) {
        const x = size * 0.302 * k
        if (type === 'surf') {
          g.solid(board, x, 3.63, 0, 0.508, 2.54, 0.129, goods[4 + k], -0.077, 0.063 * k)
          g.box(x, 3.63, 0.059, 0.035, 2.28, 0.018, white, -0.077, 0.063 * k)
        } else {
          g.pole(x, 2.875, 0, 0.033, 1.25, metal)
          g.solid('ball', x, 3.969, 0, 0.368, 0.83, 0.198, goods[k + 3])
          g.solid('pole', x, 3.34, 0, 0.416, 0.74, 0.28, goods[k + 3])
          g.solid('ball', x, 4.43, 0, 0.19, 0.245, 0.19, 0xc09672)
        }
      }
      continue
    }
    const count = Math.max(2, Math.floor(size / 0.43))
    g.solid('koa', 0, 2.577, 0, size, 0.627, 0.478, type === 'jewels' ? 0x693929 : 0xce9661)
    const rows = type === 'ice' || type === 'jewels' ? 1 : 4
    for (let j = 0; j < rows; j++) {
      const y = 2.94 + j * 0.438
      g.box(0, y, 0, size, 0.051, 0.48, 0xdcb47a)
      g.solid('glow', 0, y - 0.03, 0.203, size - 0.025, 0.021, 0.034, 0xffdaa1)
      for (let i = 0; i < count; i++) {
        const x = ((i + 0.5) / count - 0.5) * size,
          c = goods[(i + 3 * j + (side === 1 ? 4 : 1)) % 10]
        if (type === 'ice') {
          g.solid('ball', x, y + 0.135, 0, 0.373, 0.219, 0.381, [0xe89fa8, 0xfff2be, 0x754335][i % 3])
          g.sign(x, y + 0.154, 0.216, 0.329, 0.098, ['STRAWBERRY', 'VANILLA', 'CHOCOLATE'][i % 3], '#722337')
        } else if (type === 'jewels') {
          g.solid('ball', x, y + 0.259, 0, 0.313, 0.467, 0.239, i % 2 ? 0x202126 : white)
          for (let k = -4; k < 5; k++)
            g.solid(
              'ball',
              x + 0.027 * k,
              y + 0.218 + 0.009 * k * k,
              0.117 - 0.003 * k * k,
              0.03,
              0.033,
              0.026,
              0xf6c361,
            )
        } else if (type === 'hats') {
          g.solid(disc, x, y + 0.048, 0, 0.432, 0.034, 0.378, c)
          g.solid(disc, x, y + 0.127, 0, 0.286, 0.151, 0.243, c)
          g.solid(disc, x, y + 0.087, 0, 0.29, 0.04, 0.247, metal)
        } else if (type === 'shoes') {
          g.solid('ball', x, y + 0.092, 0, 0.351, 0.14, 0.178, c, 0, 0.11, 0.52)
          g.solid('ball', x - 0.067, y + 0.15, 0.031, 0.193, 0.075, 0.13, 0x2d3638)
        } else if (type === 'toy') {
          g.solid('ball', x, y + 0.194, 0, 0.341, 0.304, 0.23, c)
          for (const s of [-1, 1]) {
            g.solid('ball', x + 0.116 * s, y + 0.314, 0, 0.091, 0.129, 0.097, c)
            g.solid('ball', x + 0.065 * s, y + 0.223, 0.112, 0.031, 0.038, 0.021, metal)
          }
        } else {
          g.box(x, y + 0.197, 0, 0.198, 0.317, 0.17, c)
          for (let k = 0; k < 3; k++) g.box(x, y + 0.235 + k * 0.034, 0.088, 0.2, 0.014, 0.011, white)
        }
      }
    }
    if (rows === 1) g.pane(0, 3.26, 0.273, size, 0.69)
  }
}
function bay(work, f, name, tile, width, color, type) {
  work.shop(f, width, '', tile, 3.95)
  const bg = '#' + color.toString(16).padStart(6, '0')
  f.solid('koa', 0, 5.564, 0.652, width - 0.12, 0.754, 0.21, color)
  f.sign(
    0,
    5.566,
    0.761,
    Math.min(width - 0.21, name.length * 0.335 + 1.23),
    0.667,
    name,
    bg,
    '#fff6db',
    tile === 3 || tile === 1 ? 'italic bold SIZE Georgia' : 'bold SIZE Arial',
  )
  f.solid('glow', 0, 5.17, 0.691, width - 0.33, 0.026, 0.068, 0xffdc9a)
  for (const side of [-1, 1]) {
    const x = (width / 2 - 0.134) * side
    f.solid('shell', x, 4, 0.423, 0.237, 3.5, 0.528, 0xddc7a6)
    f.solid('koa', x, 2.47, 0.458, 0.271, 0.49, 0.546, wood)
    f.solid('brass', 1.06 * side, 3.76, 0.623, 0.055, 3, 0.064, 0xe3b777)
  }
  stock(f, width, type)
  const blade = f.sub(width * 0.5 - 0.45, 2.07, PI / 2)
  blade.box(0, 5.67, 0, 1.51, 0.066, 0.072, metal)
  blade.box(0, 5.279, 0, 1.26, 0.556, 0.087, color)
  for (const a of [0, PI]) blade.sub(0, 0, a).sign(0, 5.28, 0.051, 1.24, 0.5, name, bg)
  f.lamp(0, 5.1, 1.06, 5)
}
function roof(g, w, d) {
  const rise = 3.93,
    face = d * 0.5 + 2.43
  g.box(0, 4.15, 0, w, 3.96, d, 0x5e493d)
  g.solid('koa', 0, 6.081, 0, w + 0.97, 0.268, face * 2, wood)
  for (const side of [-1, 1]) {
    const h = g.sub(0, 0, side === 1 ? 0 : PI)
    for (let i = 0; i < 29; i++) {
      const u = (i + 0.5) / 29
      const depth = Math.hypot(rise, face) / 29
      h.solid(
        'koa',
        0,
        6.22 + rise * (1 - u),
        face * u,
        w + 0.92,
        0.187,
        depth + 0.059,
        [0x794937, 0x794a36, 0x714131, 0x824b35][i % 4],
        Math.atan2(rise, face) - 0.12,
      )
    }
    for (let j = 0; j <= Math.round(w / 3.9); j++) {
      const x = (j / Math.round(w / 3.9) - 0.5) * (w - 0.16)
      h.solid('plaster', x, 4.139, face - 0.31, 0.31, 3.93, 0.31, white)
      h.solid('shell', x, 2.663, face - 0.31, 0.452, 1, 0.462, 0xba9f86)
      h.solid('koa', x, 5.806, face - 1.54, 0.166, 0.27, 3.11, wood)
      h.solid('glow', x, 5.556, face - 0.064, 0.162, 0.31, 0.168, 0xffcb86)
      h.block(x, face - 0.31, 0.28)
    }
    h.solid('koa', 0, 6.13, face, w + 1.07, 0.353, 0.188, bronze)
  }
  for (const s of [-1, 1]) {
    const side = g.sub(s * w * 0.5, 0, (s * PI) / 2)
    for (let i = 0; i < 26; i++)
      side.solid('koa', 0, 6.27 + i * 0.149, 0, face * 2 * (1 - i / 26), 0.156, 0.176, wood)
    if ((w === 56 && s === 1) || (w === 28 && s === -1)) continue
    for (let i = 0; i < 3; i++)
      side.display(((i - 1) * d) / 3, 4, 0.037, d / 3 - 0.13, 3.36, s > 0 ? i : 5 - i)
  }
  g.box(0, 10.17, 0, w + 1, 0.22, 0.296, bronze)
}
const bronze = 0x472b24
export function retail(work) {
  const { strip } = work
  roof(strip(52, -22.47), 56, 11.08)
  roof(strip(103, -23.52), 28, 13.2)
  roof(strip(114.54, -34.46).sub(0, 0, PI / 2), 11.08, 9.6)
  let u = 24
  for (const [name, tile, w, c, type] of tenants) {
    bay(work, strip(u + w / 2, -16.93), name, tile, w, c, type)
    u += w
  }
  bay(work, strip(92.2, -16.92), 'Kai Fresh', 3, 6.4, 0x33604a, 'ice')
  bay(work, strip(101.1, -16.92), 'Hawaiian Casuals', 4, 11.4, 0x20618c, 'surf')
  bay(work, strip(111.9, -16.92), 'A B C   STORES', 5, 10.2, 0x244d7b)
  for (const [x, v, w] of [
    [52, -28.03, 56],
    [99, -30.19, 20],
    [114.4, -39.32, 10],
  ]) {
    const f = strip(x, v, true)
    for (let k = 0; k < Math.floor(w / 4); k++) {
      const p = w / Math.floor(w / 4),
        u = -w / 2 + p * (k + 0.5)
      f.display(u, 4.05, 0.049, p - 0.13, 3.32, k % 6)
      f.solid('koa', u - p * 0.5, 4, 0.114, 0.133, 3.66, 0.167, wood)
      f.box(u, 4.99, 0.121, p, 0.081, 0.11, bronze)
    }
  }
}
