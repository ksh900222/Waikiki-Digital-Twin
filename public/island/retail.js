import { PI } from '../geometry.js'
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
const goods = [
  0xd48949, 0x4395a6, 0xffebe5, 0x66956d, 0xf3c548, 0xc65a54, 0x6aabc0, 0x344862, 0xedd1ab, 0x866272,
]
function bay(work, f, name, tile, width, color, type) {
  const crocs = name === 'crocs'
  const open = type === 'ice' || type === 'jewels' || type === 'surf' || type === 'socks' || type === 'hats'
  const aperture = crocs ? width * 0.54 : width - 0.28
  const offset = crocs ? 0.87 : 0
  const g = f.sub(offset, 0)
  f.box(0, 3.992, 0.153, width, 3.56, 0.31, 0x38322a)
  const span = type === 'jewels' ? aperture * 0.22 : aperture * 0.134
  const sides = [-1, 1].map((s) => [s * (aperture - span) * 0.5, -0.013, 0.085, span, 2.89])
  g.room(0, 3.721, 0.415, aperture, 2.967, name, tile, open ? sides : 0.075, [
    0,
    open ? aperture * 0.5 - span : Math.min(aperture * 0.236, 1.2),
    open ? 0.02 : 0.023,
    0,
  ])
  const trim = type === 'surf' ? 0x312f2e : crocs ? 0x817e74 : 0xc6a476
  for (const s of [-1, 1]) {
    const edge = (s * aperture) / 2
    g.box(edge, 3.713, 0.503, 0.096, 2.988, 0.12, trim)
    if (crocs) {
      const size = width / 2 - s * offset - aperture / 2
      const mid = offset + edge + (s * size) / 2
      f.solid('shell', mid, 3.713, 0.426, size, 3.01, 0.261, 0xe4ded0)
      for (let j = 0; j < 30; j++) f.box(mid, 2.26 + 0.1 * j, 0.561, size, 0.009, 0.013, 0x9e9385)
    }
    if (!open) g.box(s * Math.min(aperture * 0.236, 1.2), 3.713, 0.507, 0.046, 2.983, 0.075, trim)
  }
  g.box(0, 5.142, 0.51, aperture, 0.083, 0.142, trim)
  if (open)
    for (const s of [-1, 1]) {
      const x = s * (aperture - span) * 0.5
      g.box(x - s * span * 0.5, 3.708, 0.51, 0.04, 2.89, 0.051, trim)
      if (name === 'AKELA JEWELRY') {
        g.box(x, 2.595, 0.625, span - 0.056, 0.711, 0.4, wood)
        for (const y of [2.986, 3.768, 4.527]) {
          g.solid('brass', x, y, 0.64, span - 0.049, 0.034, 0.388, 0xdac082)
          g.solid('glow', x, y + 0.02, 0.754, span - 0.063, 0.018, 0.039, white)
          if (y < 4.5)
            for (const s of [-1, 1]) {
              g.solid('ball', x + s * 0.162, y + 0.236, 0.648, 0.225, 0.367, 0.154, s === 1 ? white : metal)
              for (let j = -3; j <= 3; j++)
                g.solid(
                  'ball',
                  x + s * 0.162 + 0.022 * j,
                  y + 0.181 + 0.012 * j * j,
                  0.726,
                  0.029,
                  0.029,
                  0.029,
                  0xecc869,
                )
            }
        }
        g.pane(x, 3.762, 0.861, span - 0.053, 1.626)
      }
    }
  else if (!crocs) g.box(0, 2.286, 0.512, aperture, 0.089, 0.135, trim)
  f.shade(0, 0.34, width * 0.6, 0.37)
  const signTone =
    {
      'JUST FUN SOCKS': 0xa42925,
      crocs: 0x887e71,
      'AKELA JEWELRY': 0xd1b888,
      'Häagen-Dazs': 0xece4da,
      'Angels by the Sea': 0x65b099,
    }[name] || color
  const bg = '#' + signTone.toString(16).padStart(6, '0')
  f.solid('koa', 0, 5.564, 0.652, width - 0.12, 0.754, 0.21, signTone)
  f.sign(
    0,
    5.566,
    0.761,
    Math.min(width - 0.21, name.length * 0.335 + 1.23),
    0.667,
    name,
    bg,
    name === 'Häagen-Dazs' ? '#611628' : name === 'AKELA JEWELRY' ? '#3a2a24' : '#fff6db',
    tile === 3 || tile === 1 ? 'italic bold SIZE Georgia' : 'bold SIZE Arial',
  )
  f.solid('glow', 0, 5.17, 0.691, width - 0.33, 0.026, 0.068, 0xffdc9a)
  for (const side of [-1, 1]) {
    const x = (width / 2 - 0.134) * side
    f.solid('shell', x, 4, 0.423, 0.237, 3.5, 0.528, 0xddc7a6)
    f.solid('koa', x, 2.47, 0.458, 0.271, 0.49, 0.546, wood)
  }
  const blade = f.sub(width * 0.5 - 0.45, 2.07, PI / 2)
  blade.box(0, 5.67, 0, 1.51, 0.066, 0.072, metal)
  blade.box(0, 5.279, 0, 1.26, 0.556, 0.087, color)
  for (const a of [0, PI]) blade.sub(0, 0, a).sign(0, 5.28, 0.051, 1.24, 0.5, name, bg)
  f.lamp(0, 5.1, 1.06, 5)
}
function roof(g, w, d) {
  const face = d * 0.5 + 2.43
  g.box(0, 4.15, 0, w, 3.96, d, 0x5e493d)
  g.solid('koa', 0, 6.081, 0, w + 0.97, 0.268, face * 2, wood)
  for (const side of [-1, 1]) {
    const h = g.sub(0, 0, side === 1 ? 0 : PI)
    // Keep the supports on the jambs at the jewellery and sock shops.
    const count = Math.round(w / 3.9)
    const supports =
      side === 1 && w === 56
        ? [-27.92, -24, -18.5, -14.5, -9.5, -5, 1.5, 6, 11, 16, 21, 27.92]
        : Array.from({ length: count + 1 }, (_, i) => (i / count - 0.5) * (w - 0.16))
    for (const x of supports) {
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
    if ((w === 56 && s === 1) || (w === 28 && s === -1)) continue
    for (let i = 0; i < 3; i++) side.display(((i - 1) * d) / 3, 4, 0.037, d / 3 - 0.13, 3.36, s > 0 ? i : 5 - i)
  }
}
const bronze = 0x472b24
export function retail(work, map) {
  const { strip } = work
  roof(strip(52, -22.47), 56, 11.08)
  roof(strip(103, -23.52), 28, 13.2)
  roof(strip(114.54, -34.46).sub(0, 0, PI / 2), 11.08, 9.6)
  let u = 24
  for (const [name, tile, w, c, type] of tenants) {
    bay(work, strip(u + w / 2, -16.93), name, tile, w, c, type)
    u += w
  }
  // The directory places ABC (41) west of HI Paradise. Unit 25
  // continues around the corner, past the ATM at the garden entrance.
  const front = strip(103, -16.92)
  const windows = []
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++)
      if (i !== 0 || Math.abs(j) >= 2) windows.push([i * 5.56 + j * 1.04, -0.025, 0.098, 1.04, 3.02])
  front.room(0, 3.76, 0.415, 27.82, 3.04, 'Hawaiian Casuals', 5, windows, [0, 2.38, 0.0255, 0])
  for (let i = -2; i <= 2; i++) {
    const g = front.sub(i * 5.56, 0)
    for (let j = -2; j <= 2; j++) {
      if (i !== 0 || Math.abs(j) >= 2) g.box(j * 1.19, 3.764, 0.534, 0.051, 3.04, 0.087, 0xd4c4a2)
    }
    g.box(0, 4.802, 0.549, 5.5, 0.065, 0.113, 0xc2ae8a)
    g.solid('koa', 0, 5.572, 0.521, 5.57, 0.587, 0.318, wood)
    const edge = g.sub(-2.78, 0)
    edge.solid('shell', 0, 3.85, 0.506, 0.678, 3.29, 0.428, 0xd4d0bf)
    for (let j = 0; j < 29; j++) edge.box(0, 2.27 + j * 0.11, 0.724, 0.672, 0.008, 0.018, 0x908972)
    edge.box(0, 4.83, 0.921, 0.074, 0.092, 0.634, metal)
    edge.solid('glow', 0, 4.691, 1.196, 0.115, 0.201, 0.117, 0xffe0ae)
    edge.lamp(0, 4.627, 1.277, 4.75)
  }
  front.sign(0, 5.527, 0.692, 4.825, 0.511, 'HAWAIIAN CASUALS', '#3b3429', '#ffba66')
  corner(work, map)
  for (const [x, v, w] of [
    [52, -28.03, 56],
    [99, -30.19, 20],
    [114.4, -39.32, 10],
  ]) {
    const f = strip(x, v, true)
    for (let k = 0; k < Math.floor(w / 4); k++) {
      const p = w / Math.floor(w / 4),
        u = -w / 2 + p * (k + 0.5)
      if (x === 99 && k === 0) {
        // Unit 23, silver double doors and stacked stone below a dark fascia.
        const g = f.sub(u, 0)
        g.room(0, 3.68, 0.086, p - 0.13, 2.58, '123 Body & Feet Relaxation', 0, 0.061, [0, 0.92, 0.035, 0.037])
        for (const side of [-1, 1]) {
          for (const t of [0.037, 0.92, 1.864]) g.box(t * side, 3.68, 0.178, 0.068, 2.58, 0.093, 0xcdc9bc)
          g.box(side * 0.92, 2.448, 0.182, 1.84, 0.124, 0.091, 0xc7c7c3)
          g.solid('brass', side * 0.147, 3.491, 0.261, 0.043, 0.42, 0.049, 0xc9c9bb)
          for (let j = 0; j < 26; j++)
            g.box(
              side * 1.907,
              2.386 + j * 0.131,
              0.222,
              0.181,
              0.125,
              0.177 + 0.038 * Math.sin(j * 3.42),
              0xbfae98,
            )
        }
        g.box(0, 5.328, 0.173, 3.69, 0.742, 0.177, 0x332d29)
        g.sign(0, 5.324, 0.275, 3.48, 0.419, '123 Body&Feet Relaxation', '#332d29', '#eac37a')
        g.solid('glow', 0, 4.986, 0.277, 3.624, 0.033, 0.054, 0xffecbd)
      } else f.display(u, 4.05, 0.049, p - 0.13, 3.32, k % 6)
      f.solid('koa', u - p * 0.5, 4, 0.114, 0.133, 3.66, 0.167, wood)
      f.box(u, 4.99, 0.121, p, 0.081, 0.11, bronze)
    }
  }
}

// The Hawaiian Casuals return runs back at an angle to the porte-cochere. Keep the
// sidewalk edge clear between the vendors and the entrance to the pool.
function corner(work, map) {
  const { strip } = work
  const front = strip(120, -28.5).sub(0, 0, Math.atan2(23, 6))
  const length = Math.hypot(23, 6)
  front.room(0, 3.76, 0.135, length - 0.045, 3.04, { main: 'Hawaiian Casuals' }, 5, 0)
  for (let i = 0; i < 6; i++) {
    const g = front.sub(((i - 2.5) * length) / 6, 0)
    g.solid('koa', 0, 4.14, -1.72, 4, 3.9, 3.51, wood)
    g.pane(0, 3.825, 0.201, 3.83, 2.96)
    for (const x of [-1.91, -0.62, 0.62]) g.solid('brass', x, 3.799, 0.21, 0.059, 3.075, 0.083, bronze)
    g.solid('koa', 0, 5.53, 0.14, 3.978, 0.68, 0.23, 0x503328)
    if (i === 1) g.sign(0, 5.55, 0.26, 3.663, 0.608, 'HAWAIIAN CASUALS', '#3b3429')
    g.solid('koa', 0, 6.103, 0.071, 4, 0.205, 4.48, wood)
    g.solid('koa', 0, 6.102, 2.211, 3.98, 0.341, 0.191, bronze)
    g.solid('shell', -1.934, 4.109, 1.986, 0.188, 3.92, 0.207, white)
    g.block(-1.934, 1.986, 0.245)
    g.solid('glow', 0, 5.916, 1.197, 3.305, 0.036, 0.076, 0xffe0a0)
    g.lamp(0, 5.87, 1.1, 4)
    g.shade(0, 1.14, 3, 0.37)
    for (let k = -1; k <= 1; k++) g.block(k * 1.26, -0.39, 0.746)
  }
  const planter = strip(123.71, -23.046).sub(0, 0, 1.31)
  for (let k = -5; k <= 5; k++) {
    const x = k * 0.788
    planter.solid('shell', x, 2.369, 0, 0.791, 0.372, 0.866, 0xd8c5aa)
    planter.plant(x, 2.51, 0, 0.982 + 0.224 * Math.cos(k), k * 3, true)
    planter.block(x, 0, 0.442)
  }
  const g = strip(88.12, -12.17).sub(0, 0, -0.259)
  for (const s of [-1, 1]) {
    g.box(0, 4.651, 0.718 * s, 3.69, 0.066, 1.56, white, s * 0.32)
    g.box(0, 4.324, 1.431 * s, 3.701, 0.223, 0.052, 0xeee3cf)
    for (const x of [-1.66, 1.66]) g.pole(x, 3.306, 1.226 * s, 0.043, 2.41, metal)
    g.box(0, 4.059, s, 3.33, 0.043, 0.05, metal)
    for (let i = -6; i <= 6; i++) {
      const x = i * 0.248,
        h = 1.015 + 0.264 * Math.cos(i * 7.42)
      const c = goods[(i + 7 + (s + 1) * 2) % 10]
      g.pole(x, 3.935, s, 0.024, 0.25, metal)
      g.solid('ball', x, 3.714, s, 0.335, 0.47, 0.16, c, 0, 0, 0.55)
      g.solid('pole', x, 3.54 - h / 2, s, 0.357, h, 0.211, c, 0, 0.038 * i, 0.55)
      for (const y of [3.5, 3.62 - h]) g.solid('pole', x, y, s, 0.387, 0.052, 0.221, white, 0, 0, 0.55)
    }
  }
  g.solid('koa', 0, 2.454, 0, 3.21, 0.67, 1.32, 0x694638)
  for (const x of [-1.22, 0, 1.22]) g.block(x, 0, 1.11)
  g.shade(0, 0, 3, 0.55)
  map.streetTrees.push([...strip(90.8, -11.77).at(0, 0), false, 15.96])
  for (let i = 0; i < 9; i++)
    strip(91.54 + i * 0.68, -12.039).plant(0, 2.24, 0, 1.149 + 0.11 * Math.sin(i), 7 * i, true)
}
