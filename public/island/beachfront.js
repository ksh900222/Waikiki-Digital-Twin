import { parasol, board, pad, pillow, basalt } from './models.js'
import { span, length } from './shoreline.js'
import { towerEnd, station, concession, palms, lookouts, stands, wall, diamond, stones } from './site.js'
import { interior } from './shops.js'
const { PI, sin, cos } = Math
const white = 0xfffcf1,
  oak = 0x865539,
  teak = 0x573429,
  metal = 0x454443,
  blue = 0x1858b6

function canopy(g, y, color = white, size = 0.9) {
  g.solid(parasol, 0, y + 2.746, 0, size, 1, size, color, 0, 0, 0, 148)
  g.solid('pole', 0, y + 1.37, 0, 0.064, 2.75, 0.064, oak, 0, 0, 0, 148)
  g.pole(0, y + 0.07, 0, 0.459, 0.161, white)
  g.shade(0, 0, 2.45 * size, 0.34)
  g.block(0, 0, 0.263)
}
function lounger(g, y, c = white) {
  for (const x of [-0.333, 0.333]) {
    g.box(x, y + 0.255, 0, 0.057, 0.062, 1.87, white)
    for (const z of [-0.69, 0.69]) g.box(x, y + 0.122, z, 0.051, 0.248, 0.051, white)
    g.beam([x, y + 0.25, -0.3], [x, y + 0.736, -0.885], 0.053, white, 'box')
  }
  g.solid(pad, 0, y + 0.332, 0.346, 0.68, 0.088, 1.243, c)
  g.solid(pad, 0, y + 0.553, -0.589, 0.68, 0.094, 0.789, c, 0.69)
  g.solid(pillow, 0, y + 0.73, -0.728, 0.55, 0.128, 0.268, white, 0.69)
  for (const z of [-0.54, 0.44]) g.block(0, z, 0.542)
  g.shade(0, 0, 1.31, 0.45)
}
function lamp(f, x, z, y = 2.2) {
  f.pole(x, y + 1.55, z, 0.093, 3.1, metal)
  f.pole(x, y + 0.288, z, 0.209, 0.59, metal)
  f.solid('glow', x, y + 3.226, z, 0.285, 0.414, 0.285, 0xffdc89)
  f.box(x, y + 3.48, z, 0.427, 0.093, 0.427, metal)
  f.pole(x, y + 3.57, z, 0.117, 0.138, metal)
  f.lamp(x, y + 3.26, z, 8)
  f.block(x, z, 0.24)
}
// Follow changes of bearing along the shore. Leave breaks for beach access.
function fence(f, points, y, garden = false) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i],
      d = length(a, b)
    const g = span(f, a, b)
    g.solid('shell', 0, y - 0.256, 0, d + 0.048, 0.779, 0.456, 0xc5b29b)
    const n = Math.ceil(d / 2.38),
      w = d / n
    for (let j = 0; j < n; j++) {
      const t = g.sub((j + 0.5) * w - d / 2, 0)
      t.box(-w * 0.5, y + 0.614, 0, 0.095, 1.227, 0.109, white)
      for (const h of [0.305, 1.124]) t.box(0, y + h, 0, w + 0.03, 0.069, 0.091, white)
      for (let k = 0; k < 13; k++) t.box(((k + 0.5) / 13 - 0.5) * w, y + 0.712, 0, 0.032, 0.821, 0.037, white)
      for (const x of [-0.32, 0, 0.32]) t.block(x * w, 0, 0.477)
      if (garden || j % 2 === 0) {
        t.solid('shell', 0, y + 0.219, -0.536, w, 0.46, 0.785, 0xd3c2a7)
        for (let k = -1; k <= 1; k++)
          t.plant(w * 0.303 * k, y + 0.458, -0.551, 0.84 + 0.298 * sin(k + i + j), k + 4 * j + 7 * i, true)
      }
    }
  }
}
function counter(g, width, stools = true) {
  g.solid('koa', 0, 2.737, 0, width, 1.09, 0.648, oak)
  g.solid('koa', 0, 3.311, 0, width + 0.08, 0.107, 0.926, teak)
  g.box(0, 2.369, 0.341, width, 0.161, 0.057, teak)
  g.solid('brass', 0, 2.529, 0.499, width, 0.046, 0.057, 0x967958)
  const n = Math.floor(width / 0.94)
  for (let k = 0; k < n; k++) {
    const x = ((k + 0.5) / n - 0.5) * width
    g.solid('koa', x - 0.435, 2.802, 0.343, 0.047, 0.901, 0.052, teak)
    if (stools) {
      g.pole(x, 2.89, 0.868, 0.381, 0.111, 0x93532c)
      for (const s of [-1, 1])
        for (const h of [0.71, 1.017]) g.box(x + 0.15 * s, 2.513, h, 0.052, 0.68, 0.058, teak)
    }
    if (k % 3 !== 1) {
      g.pole(x, 3.467, 0.105, 0.084, 0.211, white)
      g.pole(x + 0.02, 3.629, 0.109, 0.015, 0.14, 0xc5562c)
    }
    g.block(x, stools ? 0.539 : 0, stools ? 0.77 : 0.61)
  }
  g.solid('glow', 0, 3.244, 0.374, width, 0.021, 0.036, 0xffc979)
  g.shade(0, 0.13, width * 0.422, 0.52)
}
function beachBar(f) {
  const bar = f.sub(82.53, 82.714, 0.132)
  const rim = [
    [-5.32, -0.93],
    [-3.93, -2.167],
    [3.864, -2.167],
    [5.419, -0.89],
    [5.419, 1.609],
    [3.796, 2.19],
    [-4.985, 2.19],
  ]
  for (let j = 1; j < rim.length; j++) {
    const a = rim[j - 1],
      b = rim[j]
    counter(span(bar, b, a), length(a, b))
  }
  for (const x of [-3.548, 0, 3.548])
    for (const z of [-1.825, 1.87]) canopy(bar.sub(x, z), 2.36, white, 1.093)
  bar.solid('koa', 0, 3.04, 0, 5.737, 1.644, 0.757, teak)
  for (const y of [3.259, 3.813]) {
    bar.box(0, y, 0, 5.977, 0.088, 1.102, oak)
    for (let i = -13; i <= 13; i++) {
      const c = [0x395c3b, 0xbd7138, 0x6b9292, 0xb29a6f][(i + 17) % 4]
      bar.pole(i * 0.2, y + 0.181, 0, 0.123, 0.306, c)
      bar.pole(i * 0.2, y + 0.367, 0, 0.063, 0.103, c)
    }
  }
  for (const s of [-1, 1]) {
    const g = bar.sub(0, 0, s > 0 ? 0 : PI)
    g.sign(0, 3.581, 0.383, 3.121, 0.462, 'THE BEACH BAR', '#563831')
    g.lamp(0, 4.521, 1.95, 5)
  }
  for (const x of [-0.412, 0.412]) f.box(84.38 + x, 2.73, 58.51, 0.069, 1.105, 0.088, oak)
  f.box(84.38, 3.227, 58.51, 1.52, 0.365, 0.087, white)
  f.sub(84.38, 58.51, PI).sign(0, 3.227, 0.046, 1.506, 0.354, 'BEACH BAR   →', '#e0d6b8', '#342b25')
  // Pool deck as seen from the veranda, loungers angled toward the water.
  for (const [u, v, a, n] of [
    [59.02, 69, PI / 2, 5],
    [69.685, 78.792, -PI / 2, 5],
    [60.45, 82.197, PI, 6],
    [53.2, 87.2, 0.04, 8],
  ]) {
    const row = f.sub(u, v, a)
    for (let k = 0; k < n; k++) {
      const g = row.sub(a === PI ? -k * 1.257 : a > 0 ? -k * 1.833 : a < 0 ? -k * 1.85 : k * 1.836, 0)
      lounger(g, 2.213, k % 4 === 0 ? 0xebe4d7 : white)
      if (k % 2 === 0) canopy(g.sub(a === PI || a < 0 ? -0.618 : 0.684, -0.32), 2.21, white, 0.838)
    }
  }
  for (const x of [60.05, 60.56]) {
    f.beam([x, 2.179, 77.971], [x, 2.919, 77.971], 0.052, metal)
    f.beam([x, 2.919, 77.971], [x - 0.779, 2.744, 77.971], 0.052, metal)
    f.pole(x - 0.779, 2.466, 77.971, 0.052, 0.56, metal)
  }
  for (const [x, z] of [
    [72.76, 84.36],
    [95.96, 81.832],
    [99.94, 80.73],
    [47.2, 88.1],
    [44.8, 90.1],
  ]) {
    const g = f.sub(x, z)
    canopy(g, 2.224)
    g.pole(0, 2.944, 0, 1.194, 0.064, oak)
    for (const s of [-1, 1]) {
      g.box(s, 2.64, 0, 0.53, 0.129, 0.501, teak)
      g.box(s * 1.24, 2.88, 0, 0.071, 0.565, 0.489, oak)
      for (const k of [-1, 1]) g.box(s, 2.437, 0.202 * k, 0.433, 0.424, 0.041, teak)
    }
  }
  fence(f, [wall[0], ...wall.slice(1, 3), [70.7, 90.91]], 2.201)
  fence(f, [[73.27, 90.73], ...wall.slice(3)], 2.201)
  for (const p of [
    [54, 90.4],
    [70.16, 89.24],
    [93.22, 86.452],
    [107.19, 81.12],
  ])
    lamp(f, ...p)
}
function publicBuildings(f) {
  for (const ring of [station, concession]) {
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i],
        b = ring[(i + 1) % ring.length]
      const w = length(a, b),
        g = span(f, b, a),
        police = ring === station
      g.solid('shell', 0, 2.57, 0.026, w, 0.651, 0.15, 0x987d68)
      g.box(0, 5.61, 0.666, w + 1.727, 0.268, 1.498, teak)
      g.box(0, 5.546, 1.343, w + 1.5, 0.179, 0.13, 0xb96c4d)
      g.solid('glow', 0, 5.459, 0.733, 0.761, 0.027, 0.11, 0xffe6bb)
      const n = Math.ceil(w / 3.965)
      for (let j = 0; j < n; j++) {
        const x = ((j + 0.5) / n - 0.5) * w
        const bay = g.sub(x, 0)
        bay.solid('shell', -w / n / 2, 3.886, 0.104, 0.178, 3.287, 0.216, white)
        bay.beam([-w / n / 2, 4.786, 0.16], [-w / n / 2, 5.464, 1.179], 0.128, teak, 'box')
        if (!police && i === 1 && j >= 2) continue
        const door = (police && i === 0 && j === 1) || (!police && i === 2 && j === 0)
        const width = w / n - 0.521
        bay.box(0, door ? 3.586 : 4.111, 0.089, width, door ? 2.627 : 1.722, 0.12, teak)
        if (!police && i === 3) {
          for (let k = 0; k < 12; k++)
            bay.box(0, 3.382 + 0.133 * k, 0.185, width - 0.17, 0.102, 0.126, 0x87634b, 0.52)
        } else {
          bay.pane(0, 4.095, 0.18, width - 0.193, 1.52)
          bay.box(0, 4.089, 0.162, width - 0.186, 1.506, 0.03, 0x253039)
          for (const s of [-1, 1]) bay.box(s * width * 0.167, 4.09, 0.196, 0.048, 1.571, 0.049, metal)
        }
        bay.box(0, 4.691, 0.206, width, 0.058, 0.083, teak)
        if (!door) bay.solid('shell', 0, 3.214, 0.171, width + 0.152, 0.116, 0.32, white)
        if (j % 2 === 0) bay.lamp(0, 5.328, 0.77, 4.69)
      }
      if (police && i === 0)
        g.sign(0, 5.201, 0.175, 6.406, 0.479, 'HONOLULU  POLICE  DEPARTMENT', '#f7ead4', '#283349')
      if (!police && i === 1) {
        const bistro = g.sub(-3.46, 0)
        bistro.box(0, 3.983, 0.112, 10.69, 2.215, 0.284, teak)
        for (const j of [-1, 0, 1]) {
          const cafe = bistro.sub(j * 3.441, 0.25)
          interior(cafe, 3, 0, 4.085, 0.045, 3.218, 1.694)
          counter(cafe.sub(0, 0.464), 3.391, false)
          cafe.box(-1.67, 4.112, 0.469, 0.146, 1.936, 0.216, oak)
          cafe.solid('glow', 0, 4.932, 0.414, 3.166, 0.047, 0.064, 0xffd182)
          cafe.lamp(0, 4.881, 0.696, 6)
          if (j) {
            cafe.box(0.97, 4.106, 0.37, 1.24, 1.278, 0.127, metal)
            for (const [k, t] of ['GARLIC SHRIMP', 'ISLAND PLATES', 'PINEAPPLE', 'BEACH BURGER'].entries())
              cafe.sign(0.97, 4.544 - k * 0.292, 0.446, 1.149, 0.26, t, '#213837', '#f1ddae')
          }
        }
        bistro.box(0, 5.368, 1.417, 11.593, 0.108, 2.307, teak, 0.105)
        bistro.box(0, 5.038, 2.693, 11.622, 0.332, 0.088, teak)
        bistro.sign(0, 5.017, 2.751, 5.936, 0.428, 'WAIKIKI  BEACHSIDE  BISTRO', '#523824', '#ffedc2')
        for (const s of [-1, 1]) {
          const x = s * 5.623
          bistro.pole(x, 3.708, 2.472, 0.135, 3.01, teak)
          bistro.block(x, 2.472, 0.246)
          bistro.plant(x, 2.43, 2.727, 1.608, 4 + s, true)
        }
      }
    }
  }
  // Coral wall on the Diamond Head end of the lawn, ending at the beach lane.
  const end = span(f, diamond[1], diamond[2])
  end.solid('shell', 0, 2.636, 0, 15.16, 1.092, 0.581, 0xd8bca2)
  end.box(0, 3.211, 0, 15.276, 0.116, 0.712, white)
  for (let j = -9; j <= 9; j++) {
    end.block(0.791 * j, 0, 0.51)
    end.plant(0.791 * j, 3.161, 0.11, 1 + 0.215 * sin(j), j, true)
  }
  for (const p of [
    [187.527, 46.334],
    [189.471, 57.048],
    [214.37, 42.16],
    [225.19, 38.422],
    [241.1, 28.96],
  ])
    lamp(f, ...p)
}
// Lifeguard tower on crossed trestles with a fabric shade and seaward lookout.
function watch(g, y) {
  for (const s of [-1, 1]) {
    const leg = g.sub(s * 1.203, 0)
    for (const d of [-1, 1]) {
      leg.beam([0, y - 0.287, d * 1.593], [0, y + 2.267, d * 1.16], 0.158, white, 'box')
      leg.beam([0, y + 0.208, d * 1.482], [0, y + 2.236, -d * 1.16], 0.088, white, 'box')
      leg.block(0, 1.28 * d, 0.307)
    }
    g.beam([1.23 * s, y + 0.104, 1.277], [-1.23 * s, y + 2.236, 1.277], 0.113, white, 'box')
    g.beam([s * 0.554, y - 0.12, -2.934], [s * 0.554, y + 2.296, -1.487], 0.11, white, 'box')
    g.beam([s * 0.554, y + 0.922, -2.934], [s * 0.554, y + 3.298, -1.487], 0.048, white)
  }
  for (let k = 1; k <= 9; k++) g.box(0, y + 0.236 * k, -2.952 + 0.152 * k, 1.171, 0.063, 0.243, white)
  g.solid('koa', 0, y + 2.245, 0, 3.894, 0.222, 3.242, white)
  g.box(0, y + 2.933, -0.365, 2.524, 1.32, 2.179, 0xf8ecd0)
  g.box(0, y + 3.907, -0.365, 2.515, 0.784, 2.124, 0x2a4a5d)
  g.box(0, y + 4.582, -0.178, 3.793, 0.125, 3.167, blue)
  for (let j = 0; j < 4; j++) {
    const edge = g.sub(0, 0, j * PI * 0.5)
    const w = j % 2 ? 3.242 : 3.894,
      d = j % 2 ? 1.875 : 1.55
    edge.box(0, y + 4.417, d - 0.171, w, 0.37, 0.101, blue)
    edge.box(0, y + 3.244, d, w, 0.067, 0.076, white)
    for (let k = -2; k <= 2; k++) edge.pole(w * k * 0.235, y + 2.802, d, 0.06, 0.922, white)
    if (j !== 2) edge.sign(0, y + 2.893, d + 0.051, 1.755, 0.451, 'LIFEGUARD', '#fffde9', '#bd312d')
    for (let k = -1; k <= 1; k++) edge.pole(w * k * 0.317, y + 3.896, d - 0.564, 0.079, 1.36, white)
  }
  g.solid(board, 1.543, y + 1.494, 0.142, 0.636, 3.498, 0.18, 0xf4a135, 0, -0.238, 0.476)
  g.block(0, 0, 1.595)
  g.shade(0, 0, 3.532, 0.64)
}
function outfitter(g, y) {
  g.solid('koa', 0, y + 0.487, 0, 3.345, 1.048, 1.79, oak)
  g.box(0, y + 1.052, 0, 3.514, 0.131, 2.059, 0xf6e6cc)
  for (const s of [-1, 1]) {
    g.box(0, y + 2.601, s * 0.771, 4.463, 0.117, 1.656, blue, s * 0.37)
    g.box(0, y + 2.147, 1.529 * s, 4.454, 0.359, 0.065, blue)
    for (const x of [-1.62, 1.62]) g.pole(x, y + 1.702, s * 0.83, 0.086, 2.079, white)
  }
  g.sign(0, y + 2.139, 1.571, 3.291, 0.359, 'SURF LESSONS   •   RENTALS', '#16478b')
  g.shade(0, 0, 3.35, 0.61)
  g.block(0, 0, 1.87)
  for (let i = 0; i < 9; i++) {
    const rack = g.sub(2.59 + 0.412 * i, 0)
    rack.solid(
      board,
      0,
      y + 1.433,
      0,
      0.636,
      3 + 0.28 * cos(3 * i),
      0.19,
      [white, 0xffae48, 0xd44937, 0x3580ac][i % 4],
      -0.15,
      0.051,
      1.163,
    )
    rack.block(0, 0, 0.428)
  }
  g.box(4.185, y + 1.194, 0.281, 4.014, 0.088, 0.074, oak)
  for (const x of [2.21, 6.21]) g.pole(x, y + 0.644, 0.303, 0.114, 1.506, teak)
}
function hotelFronts(f) {
  // Two broken faces of the tower, over the beach-level dining rooms.
  const edge = towerEnd
  for (let j = 1; j < edge.length; j++) {
    const a = edge[j - 1],
      b = edge[j],
      w = length(a, b),
      face = span(f, a, b)
    face.solid('shell', 0, 7.428, 1.026, w + 0.861, 1.327, 2.692, 0xf1e6d3)
    for (const x of [-w * 0.346, 0, w * 0.346]) {
      face.solid('plaster', x, 4.499, 1.21, 0.513, 5.422, 0.563, white)
      face.block(x, 1.21, 0.463)
    }
  }
  const fronts = [
    [-42, 107],
    [-31.9, 106.8],
    [-4, 106.26],
    [16.9, 106],
    [41, 92],
    [54.8, 76.5],
  ]
  for (const i of [1, 2, 3, 5]) {
    const a = fronts[i - 1],
      b = fronts[i],
      w = length(a, b),
      count = Math.round(w / 5.07),
      face = span(f, a, b)
    for (let j = 0; j < count; j++) {
      const g = face.sub(((j - (count - 1) / 2) * w) / count, 0.252)
      interior(g, [3, 7, 5, 3][j % 4], 0, 3.946, 0.19, w / count, 3.643)
      g.solid('koa', 0, 5.795, 1.64, w / count + 0.08, 0.274, 3.961, oak)
      g.solid('koa', -w / count / 2, 3.931, 3.238, 0.213, 3.802, 0.238, teak)
      g.solid('glow', 0, 5.548, 2.316, 2.991, 0.073, 0.062, 0xffdc99)
      g.lamp(0, 5.496, 2.251, 4.425)
      g.block(-w / count / 2, 3.238, 0.34)
      g.shade(0, 2.41, 3.714, 0.516)
      for (const k of [-1, 0, 1]) g.box(((k * w) / count) * 0.318, 3.959, 0.522, 0.089, 3.443, 0.092, teak)
      if (i === 2 || i === 5) counter(g.sub(0, 1.588), w / count - 0.13)
      if (i === 2 && j === 2) g.sign(0, 5.671, 3.678, 4.991, 0.756, 'Duke’s Waikiki', '#5a3421')
      g.plant(-w / count / 2, 2.175, 3.79, 1.384, j, true)
    }
  }
  const hedge = span(f, [18.06, 109.347], [41.344, 107.384])
  for (let i = -13; i <= 13; i++) {
    const x = 0.848 * i
    hedge.solid('shell', x, 2.364, 0, 0.858, 0.551, 1.026, 0xe2c59d)
    hedge.plant(x, 2.582, 0, 0.939 + 0.214 * sin(i), i * 3, true)
    hedge.block(x, 0, 0.508)
  }
  for (let i = 0; i < 10; i++) {
    const g = f.sub(-35.22 + 4.285 * i, 113.369 + sin(4 * i) * 0.713)
    canopy(g, 2.12, i % 3 ? 0x455d49 : 0xa1593e)
    g.pole(0, 2.819, 0, 1.24, 0.108, teak)
    for (const s of [-1, 1]) {
      g.pole(0.916 * s, 2.518, 0, 0.46, 0.116, oak)
      g.pole(0.916 * s, 2.289, 0, 0.172, 0.448, teak)
    }
  }
}
export function beachfront(work, map) {
  const f = work.strip(0, 0)
  // Retain each visitor's appearance as the camera crosses the deck.
  for (const [x, z, heading] of [
    [89.6, -10.78, 2.21],
    [89.02, -10.266, 2.84],
    [93.1, 71.9, -0.73],
    [80.24, 78.6, -0.51],
    [74.76, 79.36, 0.224],
    [70.8, 72.9, 1.36],
    [100.22, 77.79, 1.77],
    [206.69, 46.22, -1.85],
    [207.55, 46.82, -1.63],
    [209.16, 48.639, 0.07],
    [202, 56.88, -1.65],
    [180.36, 55.26, 2.75],
    [187.3, 35.77, 1.44],
    [72.68, 86.46, 0.47],
    [-15.64, 111.165, -2.46],
    [-16.38, 110.79, 1.61],
  ]) {
    const p = f.at(x, z)
    if (!map.blocked(...p)) map.streetPeople.push([...p, heading])
  }
  for (const [x, z, h] of palms) map.streetTrees.push([...f.at(x, z), true, h])
  beachBar(f)
  hotelFronts(f)
  fence(
    f,
    [
      [126.6, 80.3],
      [138.2, 76.62],
      [141.865, 75.004],
    ],
    2.186,
    true,
  )
  fence(f, [[144.56, 73.825], ...diamond.slice(2, 6).reverse()], 2.186, true)
  publicBuildings(f)
  plaza(f, map)
  pergola(f)
  arcade(f)
  for (const [u, v, a] of lookouts) watch(f.sub(u, v, a), map.floor(...f.at(u, v)))
  for (const [u, v, a] of stands) outfitter(f.sub(u, v, a), map.floor(...f.at(u, v)))
  for (const [u, v, n] of [
    [136.9, 80.14, 2],
    [151, 76.8, 3],
    [173, 71.25, 2],
    [209.65, 61.813, 4],
    [229.96, 57.83, 6],
    [255.596, 56.626, 3],
  ]) {
    for (let i = 0; i < n; i++) {
      const x = u + 3.983 * i,
        z = v - i * 0.802 + 0.451 * cos(i * 4)
      const g = f.sub(x, z, 0.208 + 0.046 * sin(i))
      const y = map.floor(...f.at(x, z))
      canopy(g, y, blue, 0.825)
      for (const s of [-1, 1]) lounger(g.sub(s * 0.728, 0.287), y, 0xebe8d7)
    }
  }
}

// The four Kapaemahu stones are between the substation and the beach
// promenade. Keep the gate and path on the north side of the enclosure.
function plaza(f, map) {
  const enclosure = f.sub(...stones, 0.079)
  enclosure.pole(0, 2.343, 0, 9.213, 0.229, 0x83735c)
  for (const [x, z, w, h, a] of [
    [-2.032, -0.25, 2.602, 3.247, 0.043],
    [-0.666, 1.489, 2.578, 2.412, 0.534],
    [0.6, -0.764, 2.383, 3.573, -0.612],
    [2.332, 0.566, 2.431, 2.279, 0.622],
  ]) {
    enclosure.solid(basalt, x, 2.28 + h * 0.491, z, w, h, w, 0x868581, 0.084, a * 0.233, a)
  }
  for (let j = 0; j < 32; j++) {
    const g = enclosure.sub(0, 0, (j * PI) / 16)
    g.solid(
      basalt,
      0,
      2.547,
      3.581,
      0.956,
      0.669 + 0.157 * cos(j * 2),
      0.936,
      0x9c8876,
      0,
      0.159 * sin(j),
      j * 4.7,
    )
    g.box(0, 3.423, 4.498, 0.914, 0.048, 0.057, metal)
    g.box(0, 2.646, 4.498, 0.914, 0.057, 0.054, metal)
    for (let k = -2; k <= 2; k++) g.pole(0.175 * k, 3.061, 4.499, 0.031, 0.946, metal)
    if (j % 2 === 0) g.plant(0, 2.445, 3.928, 0.693 + 0.26 * cos(j), j, true)
    g.block(0, 4.296, 0.606)
  }
  enclosure.block(0, 0, 4.238)
  enclosure.sub(0, -4.517, PI).sign(0, 3.019, 0.016, 2.114, 0.416, 'KAPAEMĀHŪ', '#664832')
  for (const [u, v, h] of [
    [210.17, 50.583, 12.728],
    [225.57, 25.196, 10.34],
    [231.14, 41.92, 11.92],
    [263.06, 39.86, 12.51],
    [184.96, 16.103, 10.71],
  ])
    map.streetTrees.push([...f.at(u, v), false, h])
  for (const [x, z, a, n] of [
    [221.23, 23.39, -0.271, 14],
    [232.23, 41.483, 0.435, 12],
    [208.973, 54.388, 0.117, 13],
    [214.49, 49.678, -0.15, 8],
    [183.32, 17.876, 0.43, 6],
    [162.77, 54.15, 0, 17],
    [134.27, 59.737, 1.47, 11],
  ]) {
    const row = f.sub(x, z, a)
    for (let k = 0; k < n; k++) {
      const p = k - (n - 1) * 0.5
      const g = row.sub(p * 0.833, 0.026 * p * p, 0.06 * p)
      g.solid('shell', 0, 2.464, 0, 0.874, 0.543, 1.055, 0xbfa184)
      g.plant(0, 2.707, 0, 0.915 + 0.371 * cos(k), k * 4, true)
      g.block(0, 0, 0.646)
      if (k === 2 || k === n - 2) g.lamp(0, 2.73, 0, 3.712)
    }
  }
  // Rough low retaining wall ending at the accessible apron.
  const retaining = span(f, [189.549, 60.53], [198.11, 59.13])
  for (let j = -6; j <= 6; j++) {
    const g = retaining.sub(j * 0.659, 0.069 * sin(j))
    g.solid(
      basalt,
      0,
      2.419,
      0,
      0.898,
      0.677 + 0.141 * cos(j),
      0.739,
      0xb69f89,
      0.186,
      0.154 * sin(j),
      j * 2.41,
    )
    g.block(0, 0, 0.419)
  }
  for (let j = 0; j < 8; j++) {
    const row = f.sub(188.832 + 0.108 * j, 20.61 + j * 0.94)
    row.solid(basalt, 0, 2.772, 0, 1.51, 1.121 + 0.949 * sin(0.43 * j), 1.42, 0x796f67, 0, 0.135, j)
    row.plant(-0.624, 2.449, 0, 0.791 + 0.307 * sin(j), j, true)
  }
}
function arcade(f) {
  const entrance = span(f, [185.8, -7.8], [264.1, -2.1])
  for (let i = -6; i <= 6; i++) {
    const g = entrance.sub(i * 6.025, 0)
    if (Math.abs(i) > 1) interior(g, [3, 7, 0, 5, 4, 1, 7][Math.abs(i)], 0, 4.037, 0.527, 5.893, 3.723)
    else interior(g, 7, 0, 4.23, 0.739, 6.03, 4.238)
    g.solid('shell', 0, 6.698, 1.181, 6.084, 1.181, 2.958, 0xefcea1)
    g.solid('koa', 0, 6.093, 1.243, 6.063, 0.139, 2.972, teak)
    g.solid('glow', 0, 5.995, 2.384, 5.617, 0.054, 0.081, 0xffdfa2)
    g.lamp(0, 5.619, 1.923, 6.778)
    g.solid('shell', -3.014, 4.127, 2.253, 0.476, 4.109, 0.789, 0xf5dfb5)
    g.block(-3.014, 2.253, 0.453)
    for (let k = -2; k <= 2; k++) g.box(k * 1.356, 4.135, 1.067, 0.06, 3.871, 0.089, teak)
    for (const s of [-1, 1]) g.beam([s * 2.9, 4.84, 2.426], [s * 1.763, 6.098, 2.426], 0.279, 0xf5dfb5, 'box')
    g.box(0, 7.465, 2.6, 6.034, 0.179, 0.432, white)
    if (Math.abs(i) >= 2) {
      g.box(0, 8.337, 2.465, 6.054, 0.103, 0.092, metal)
      for (let k = -4; k <= 4; k++) g.pole(k * 0.68, 7.938, 2.462, 0.043, 0.8, metal)
      for (let k = -2; k <= 2; k++) g.plant(1.188 * k, 7.54, 2.686, 0.796 + 0.286 * sin(i + k), i + k, true)
    }
  }
  for (const s of [-1, 1]) {
    entrance.solid('shell', s * 9, 11.584, 1.449, 1.18, 8.759, 1.528, 0xe6c698)
    for (let j = 0; j < 6; j++)
      entrance.box(s * 9, 15.12 + 0.152 * j, 1.449, 1.371 + 0.083 * j, 0.083, 1.8, white)
    for (let i = 0; i < 16; i++) {
      const h = entrance.sub(s * i * 0.535, 1.639)
      h.box(0, 15.617 - 0.274 * i + 0.005 * i * i, 0, 0.576, 0.172, 0.297, white, 0, -s * (0.493 - 0.009 * i))
      h.box(0, 14.726 - 0.274 * i + 0.005 * i * i, 0, 0.576, 0.172, 0.297, white, 0, -s * (0.493 - 0.009 * i))
      h.box(0, 15.141 - 0.274 * i + 0.005 * i * i, 0, 0.097, 0.994, 0.118, white, 0, i % 2 ? 0.591 : -0.591)
    }
  }
  entrance.sign(0, 6.785, 2.672, 8.447, 0.803, 'PUALEILANI ATRIUM SHOPS', '#56382a', '#ffefd5')
}

// Align the open timber pergola with the concession, not the street.
// The blades run toward the water and cast stripes across the walkway.
function pergola(f) {
  const run = f.sub(209.74, 22.19, -0.096)
  const interval = 3.444
  for (let j = 0; j < 10; j++) {
    const g = run.sub(0, interval * j)
    for (const s of [-1, 1]) {
      g.solid('plaster', s * 2.154, 3.633, 0, 0.503, 2.774, 0.532, 0xf0d9ac)
      g.block(s * 2.154, 0, 0.394)
      g.solid('koa', s * 2.151, 5.119, 1.358, 0.255, 0.345, interval + 0.951, 0x422b24)
    }
    g.solid('koa', 0, 5.332, 0, 6.419, 0.251, 0.261, 0x4d2f24)
    for (let k = -7; k <= 7; k++)
      g.solid('koa', k * 0.429, 5.564, 1.316, 0.095, 0.224, interval + 0.964, 0x412a25)
    if (j > 5) g.solid('koa', 0, 5.691, 0.942, 6.236, 0.073, interval + 0.836, teak)
    if (j % 2 === 1) {
      g.solid('glow', 0, 5.174, 0, 0.239, 0.103, 0.237, 0xffdb94)
      g.lamp(0, 5.174, 0, 4)
    }
    if (j >= 1 && j <= 5) {
      g.box(2.145, 3.612, -0.311, 0.462, 2.526, 0.112, 0xf3b62f)
      for (const k of [-1, 0, 1])
        g.solid(
          'ball',
          2.143,
          3.641 + 0.498 * k,
          -0.378,
          0.28,
          0.369,
          0.049,
          [0xd2771d, 0xf2cc42, 0x60823b][1 + k],
        )
    }
  }
  const gate = run.sub(0, 0, PI)
  gate.solid('koa', 0, 5.779, 1.021, 2.808, 0.735, 0.189, teak)
  gate.solid('ball', 0, 5.788, 1.115, 3.267, 0.921, 0.212, 0x80512e)
  gate.sign(
    0,
    5.792,
    1.244,
    2.865,
    0.453,
    'Waikiki Beachside Bistro',
    '#eba931',
    '#38201b',
    'bold SIZE Arial',
  )
  for (let i = 0; i < 4; i++) {
    gate.sign(
      0,
      5.24,
      1.125 - interval * i,
      2.797,
      0.318,
      ['A storied place in Waikiki', 'Hawaiian History', 'The Stones of Life', 'KAPAEMĀHŪ'][i],
      '#a6461d',
      '#ffdf9c',
    )
  }
  for (const s of [-1, 1]) {
    gate.box(2.154 * s, 4.593, 0.296, 0.606, 0.784, 0.077, 0x1a3973)
    for (const [j, t] of (s < 0
      ? ['PUBLIC PARK', 'CLOSED', '12 AM TO 5 AM']
      : ['NO', 'SMOKING', 'BY LAW']
    ).entries())
      gate.sign(2.154 * s, 4.792 - 0.187 * j, 0.347, 0.543, 0.177, t, '#1a3973', '#ffffff')
  }
  for (const sign of [-1, 1]) {
    const g = gate.sub(-1.51, 0, sign > 0 ? 0 : PI)
    g.box(0, 2.938, 0.141, 0.731, 1.156, 0.067, 0xd6a345, 0.127)
    for (const [i, t] of ['BEACHSIDE', 'BISTRO', 'Garlic Shrimp', 'Island Plates', 'Pineapple'].entries())
      g.sign(0, 3.317 - 0.191 * i, 0.259, 0.693, 0.159, t, '#e7b956', '#512915')
  }
}
