// Historic 358 Royal Hawaiian Ave, OSM building 436080000.
// The last two 8.1 m street modules meet the first Kuhio module.
// Left window, white pier, paired doors, long right window and corner
// column follow the Malia hotel photo and the July 2022 vacancy photo.
// Return depth and racks beyond the photographed displays are estimates.
export const loco = 'Loco Boutique',
  sliceWindow = 'Slice of Waikiki Pizza'
export const maliaCornerViews = {
  [loco]: {
    entry: ['옛 로코 부티크 입구', -1.63, -0.54, 0.224, -0.097],
    case: ['수영복과 액세서리', -1.62, -2.76, 1.114, -0.175],
    salon: ['안쪽 진열대', 1.642, -5.293, -0.862, -0.107],
    glass: ['로열 하와이안 애비뉴', -1.235, -3.145, 2.471, 0.04],
    side: ['쿠히오 애비뉴', 5.861, -1.928, 1.969, 0.048],
  },
}
const W = 8.24,
  D = 8.65,
  H = 2.954,
  Y = 2.235,
  R = Math.PI / 2
const shell = 0xebe0c9,
  sand = 0xd8bf9d,
  cream = 0xfff4de,
  iron = 0x29292d,
  steel = 0xbab9b6,
  wood = 0xa86a3d
const sides = [-1, 1]
export const maliaBay = (x, z) =>
  Math.hypot(x + 101.42, z + 425.67) < 0.1 || Math.hypot(x + 107.66, z + 431.22) < 0.1
function balcony(g, w, n) {
  g.box(0, 5.624, 0.036, w, 0.881, 0.465, shell)
  for (let i = 0; i < n; i++) {
    const u = w * ((i + 0.5) / n - 0.5)
    g.box(u, 5.693, 0.283, 0.225, 0.281, 0.109, sand)
    g.solid('glow', u, 5.669, 0.346, 0.162, 0.172, 0.039, 0xffedac)
    if (i % 2 === 0) g.lamp(u, 5.207, 0.429, 4.31)
  }
  for (let level = 0; level < 3; level++) {
    const y = 6.031 + level * 3.098
    g.box(0, y, 0.614, w, 0.207, 1.922, shell)
    g.box(0, y + 1.122, 1.505, w, 0.047, 0.073, cream)
    for (let j = 0; j < n * 3; j++) {
      const x = w * ((j + 0.5) / (n * 3) - 0.5)
      g.box(x, y + 0.52, 1.489, w / (n * 3) - 0.022, 0.929, 0.109, j % 3 === 0 ? 0xd9bc99 : 0xe3c6a1)
      g.pole(x - w / (n * 6), y + 0.613, 1.505, 0.036, 1.071, cream)
    }
    for (let j = 1; j < n; j++) g.box(w * (j / n - 0.5), y + 1.538, 0.526, 0.136, 2.94, 1.705, shell)
  }
}
function facade(g, name, cuts, front) {
  const panels = [],
    w = cuts.at(-1) - cuts[0]
  for (let j = 1; j < cuts.length; j++) {
    const lo = cuts[j - 1],
      hi = cuts[j],
      mid = (lo + hi) / 2
    const door = front && (j === 4 || j === 5)
    panels.push([mid, 0, 0.069, hi - lo - 0.042, H - 0.095])
    if (door) g.pole(j === 4 ? -1.737 : -1.531, 3.49, 0.196, 0.041, 0.453, steel)
  }
  for (const x of cuts) g.box(x, Y + H / 2, 0.092, 0.032, H, 0.053, steel)
  for (const y of [Y + 0.042, Y + H - 0.052]) g.box(0, y, 0.108, w, 0.092, 0.136, steel)
  g.room(0, Y + H / 2, 0, w, H, name, 2, panels)
  balcony(g, w, front ? 4 : 2)
}
export function maliaShop(f, map) {
  const g = f.sub(4.214, 0.409)
  facade(g, loco, [-W, -6.396, -4.589, -2.628, -1.634, -0.64, 1.585, 3.712, 5.86, W], true)
  const k = g.sub(W, -D / 2, R)
  facade(k, { main: loco, returnOrigin: { x: W, z: -D / 2 } }, [-D / 2, -2.198, 0, 2.198, D / 2], false)
  // Both openings share this pier. Trim columns wrap the glass on the inside too.
  for (const x of [-W, -2.819, W]) g.box(x, 3.781, 0.029, 0.395, 3.164, 0.453, shell)
  k.box(D / 2, 3.775, 0.058, 0.341, 3.137, 0.428, shell)
  for (let j = 0; j < 3; j++) {
    const y = 6.031 + j * 3.098
    g.box(W + 0.782, y, 0.777, 1.57, 0.207, 1.59, shell)
    for (const a of [g.sub(W + 0.751, 0), k.sub(-D / 2 - 0.751, 0)]) {
      a.box(0, y + 0.52, 1.489, 1.508, 0.929, 0.111, sand)
      a.box(0, y + 1.122, 1.505, 1.508, 0.047, 0.073, cream)
      a.pole(0.733, y + 0.616, 1.505, 0.047, 1.063, cream)
    }
  }
  g.sign(
    -1.546,
    5.669,
    0.405,
    2.053,
    0.646,
    'LOCO BOUTIQUE',
    '#f8efda',
    '#9f1941',
    'italic bold SIZE Georgia',
  )
  g.box(-1.545, 5.319, 0.423, 2.064, 0.063, 0.056, 0x971b39)
  g.box(0, 2.188, 1.974, 16.64, 0.082, 4.027, 0x9e9482)
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 18; i++)
      g.box(
        (i - 8.5) * 0.923,
        2.234,
        0.354 + j * 0.666,
        0.916,
        0.021,
        0.659,
        [0xd1c5b3, 0xcabfaf, 0xc4b8a9][(i * 7 + j * 5 + i * j) % 3],
      )
  // Insert after the seeded vegetation pass, so existing crowns stay fixed.
  const at = g.at(0.639, 3.487)
  if (map.clearOfRoad(...at)) {
    map.maliaPalm = [...at, true, 12.1]
    g.box(0.639, 2.257, 3.487, 2.296, 0.063, 0.927, 0x677740)
    g.block(0.639, 3.487, 0.26)
  }
  // Paved strip outside the Kuhio glazing, clear of the service hatch.
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 19; i++) {
      k.box(
        -3.875 + i * 0.87,
        2.236,
        0.358 + j * 0.648,
        0.862,
        0.025,
        0.641,
        [0xc9baa4, 0xcdbea8, 0xb8aa97][(i + 2 * j) % 3],
      )
    }
  for (let i = 0; i < 6; i++)
    k.plant(3.219 - i * 0.373, 2.244, 0.41, 0.61 + 0.093 * Math.sin(i * 3), 211 + i, true)
}
const dyes = [0xa82041, 0xdf566a, 0x2f567b, 0x236565, 0xf1ac46, 0xf0e0c9, 0x304567, 0xb24068, 0x795185]
function suit(g, x, y, z, i) {
  const c = dyes[i % dyes.length]
  g.put('ring', x, y + 0.169, z, 0.083, 0.114, 0.087, steel)
  g.box(x, y + 0.106, z, 0.425, 0.024, 0.031, wood)
  for (const s of sides) {
    g.put('fabric', x + s * 0.118, y + 0.018, z, 0.024, 0.178, 0.027, c, -s * 0.214)
    g.put('oval', x + s * 0.091, y - 0.092, z, 0.19, 0.153, 0.095, c, s * 0.244)
    g.put('fabric', x + s * 0.088, y - 0.155, z + 0.026, 0.169, 0.016, 0.029, dyes[(i + 4) % 9], s * 0.083)
  }
  g.put('fabric', x, y - 0.292, z, 0.297, 0.085, 0.062, c)
  g.put('oval', x, y - 0.332, z, 0.178, 0.111, 0.072, c)
  g.box(x, y - 0.252, z + 0.026, 0.311, 0.022, 0.021, dyes[(i + 4) % 9])
}
function coverup(g, x, y, z, i) {
  const c = dyes[i % 9]
  g.put('ring', x, y + 0.161, z, 0.083, 0.116, 0.089, steel)
  for (const s of sides) {
    g.box(x + s * 0.087, y + 0.075, z, 0.202, 0.019, 0.024, wood, -s * 0.425)
    g.put('fabric', x + s * 0.074, y + 0.004, z, 0.024, 0.139, 0.037, c)
  }
  g.put('aloha', x, y - 0.144, z, 0.252, 0.241, 0.098, c)
  g.put('printSkirt', x, y - 0.452, z, 0.388, 0.394, 0.161, c)
}
function rail(g, n, wall, seed) {
  const width = 0.488 * n
  g.foot(width, 0.526)
  g.put('board', 0, 0.108, 0, width, 0.182, 0.497, wood)
  for (const s of sides)
    g.put('metal', s * (width / 2 - 0.028), wall ? 1.148 : 0.86, 0, 0.036, wall ? 2.285 : 1.71, 0.046, steel)
  if (wall)
    for (let j = 0; j < 22; j++)
      g.box(0, 0.211 + j * 0.101, -0.251, width, 0.086, 0.037, j % 4 === 1 ? 0xe2ccad : cream)
  for (let j = 0; j < (wall ? 3 : 2); j++) {
    const y = 0.615 + j * 0.68
    g.put('metal', 0, y + 0.218, 0, width, 0.036, 0.041, steel)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * 0.484,
        v = seed + Math.floor(i / 2) + j * 4
      if (j > 0 && (i + seed) % 5 < 2) coverup(g, x, y, 0.052, v)
      else suit(g, x, y, 0.02, v)
    }
  }
}
function spinner(g, seed) {
  g.foot(1.07, 1.07)
  g.put('tube', 0, 0.864, 0, 0.061, 1.73, 0.061, steel)
  for (let j = 0; j < 4; j++) {
    const y = 0.207 + j * 0.371
    g.put('tube', 0, y, 0, 1.072, 0.058, 1.072, wood)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6,
        x = 0.414 * Math.sin(a),
        z = 0.414 * Math.cos(a)
      const color = dyes[(seed + Math.floor(i / 3) + j) % 9]
      if ((j + seed) % 3 === 0) {
        g.put('panama', x, y + 0.091, z, 0.218, 0.106, 0.201, 0xdbb478)
        g.put('tube', x, y + 0.079, z, 0.143, 0.039, 0.136, color)
        continue
      }
      g.put(j % 2 ? 'braid' : 'quilt', x, y + 0.146, z, 0.176, 0.217, 0.131, color, 0, 0, a)
      g.put('metal', x * 1.163, y + 0.211, z * 1.163, 0.044, 0.029, 0.014, 0xd3b062, 0, 0, a)
      g.put('loop', x, y + 0.257, z, 0.128, 0.116, 0.12, cream, 0, 0, a)
    }
  }
  g.put('tube', 0, 1.652, 0, 0.397, 0.033, 0.397, wood)
  g.put('panama', 0, 1.767, 0, 0.457, 0.207, 0.453, 0xe4bd89)
}
export function maliaSales({ frame, put, box, bounce, till }) {
  for (const x of [-W, -2.819, W]) {
    box(x, H / 2, -0.129, 0.394, H, 0.285, shell)
    frame(x, -0.129).foot(0.397, 0.283)
  }
  for (const x of [-6.396, -4.589, -2.628, -1.634, -0.64, 1.585, 3.712, 5.86])
    box(x, H / 2, -0.014, 0.033, H, 0.036, steel)
  for (const z of [-2.127, -D / 2, -6.523]) box(W - 0.028, H / 2, z, 0.059, H, 0.034, steel)
  for (const s of sides) put('metal', -1.634 + s * 0.103, 1.243, -0.074, 0.036, 0.448, 0.035, steel)
  // Sales fixtures are independent of both glass walls.
  rail(frame(-7.824, -3.754, R), 13, true, 3)
  rail(frame(-4.611, -8.232), 12, true, 0)
  rail(frame(4.856, -8.232), 11, true, 4)
  rail(frame(-5.312, -0.708, Math.PI), 8, false, 6)
  rail(frame(3.994, -0.651, Math.PI), 8, false, 3)
  rail(frame(7.518, -4.57, -R), 9, false, 0)
  rail(frame(-4.573, -4.167, 0.058), 9, false, 2)
  rail(frame(3.953, -4.182, -0.138), 7, false, 4)
  for (const [x, z, i] of [
    [0.381, -2.496, 0],
    [0.571, -4.19, 4],
    [-3.711, -6.43, 7],
    [6.651, -1.022, 2],
  ])
    spinner(frame(x, z), i)
  for (const s of sides) {
    const x = 1.865 + s * 0.578
    frame(x, -6.537).foot(1.154, 0.927)
    put('board', x, 0.503, -6.537, 1.156, 1.006, 0.91, wood)
    box(x, 1.032, -6.537, 1.156, 0.058, 0.942, cream)
  }
  till(1.47, -6.519, 1.065)
  for (const [x, z] of [
    [-0.86, -6.621],
    [-2.55, -1.21],
  ]) {
    const g = frame(x, z)
    g.foot(0.554, 0.562)
    g.put('cone', 0, 0.232, 0, 0.422, 0.457, 0.418, 0xa86746, 0, Math.PI)
    for (let k = 0; k < 13; k++) {
      const a = 2.4 * k,
        h = 0.58 + 0.045 * k
      g.put(
        'tube',
        0.105 * Math.cos(a),
        0.38 + h * 0.26,
        0.105 * Math.sin(a),
        0.011,
        h * 0.71,
        0.011,
        0x547642,
        0.213,
        0,
        -a,
      )
      g.put(
        'oval',
        0.248 * Math.cos(a),
        0.389 + h * 0.594,
        0.248 * Math.sin(a),
        0.162,
        0.713,
        0.044,
        [0x2e613a, 0x577740, 0x698447][k % 3],
        0.681,
        0,
        -a,
      )
    }
  }
  for (const x of [2.913, 4.454]) {
    const g = frame(x, -2.199)
    g.foot(1.51, 0.851)
    g.put('board', 0, 0.832, 0, 1.529, 0.078, 0.824, wood)
    for (const s of sides) for (const t of sides) g.box(0.68 * s, 0.389, 0.327 * t, 0.058, 0.787, 0.058, iron)
    for (let m = 0; m < 3; m++)
      for (let n = 0; n < 5; n++) {
        g.put(
          n === 4 ? 'aloha' : 'fabric',
          m * 0.449 - 0.454,
          0.906 + n * 0.064,
          0.024 * Math.sin(n * 4),
          0.393,
          0.066,
          0.549,
          dyes[(n + 4 * m) % 9],
        )
      }
  }
  box(0.161, 1.198, -8.559, 3.115, 2.392, 0.098, 0xe5dbc5)
  for (let j = 0; j < 14; j++)
    box(-1.24 + j * 0.214, 1.074, -8.485, 0.202, 2.041, 0.067, j % 2 ? 0xe7d9c8 : 0xf4e7d8)
  put('logo', 0.146, 2.28, -8.417, 2.62, 0.457, 0.071, cream)
  for (let j = 0; j < 3; j++)
    for (const x of [-5.629, -1.612, 2.302, 6.216]) {
      const z = -1.89 - j * 2.677
      box(x, H - 0.052, z, 1.571, 0.082, 0.407, steel)
      put('light', x, H - 0.102, z, 1.503, 0.019, 0.338, 0xfff1dc)
    }
  for (const x of [-4.14, 3.147]) for (const z of [-2.432, -6.817]) bounce(x, 2.665, z, 0.872)
}
