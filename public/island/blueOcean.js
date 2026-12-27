// 2449 Kuhio. The long edge follows the court boundary of OSM 502084749.
// The 2023 overhead and 2025–26 window photos fix the orientation and
// service side. Depth, work aisle and equipment spacing are estimates.
export const ocean = 'Blue Ocean Seafood & Steak'
export const oceanSite = { x: 390.015, z: 102.172, a: -2.4279, width: 9.6, depth: 3.36 }
const ink = 0x202329,
  blue = 0x163f91,
  light = 0x2855ab,
  steel = 0x979997,
  white = 0xfff5df
const specials = [
  'PINEAPPLE SHRIMP & STEAK',
  'LOCO MOCO WITH BACON',
  'LOBSTER & LAMB SHANK',
  'CHICKEN & WAFFLES',
]
const windows = [-2.51, -0.58, 1.35, 3.28]
export const oceanViews = {
  entry: ['주문 창구 안쪽', -2.7, -1.41, 2.94, -0.142],
  order: ['포장대와 보냉통', -1.16, -1.63, -2.774, -0.303],
  kitchen: ['철판과 배기 후드', 2.49, -1.19, -0.693, -0.178],
  glass: ['수령창 유리', 2.42, -1.442, -2.196, -0.067],
  case: ['음료 냉장고', 1.82, -1.699, 1.182, -0.164],
  patio: ['파라솔과 마당', 0.57, -1.135, 2.65, -0.05],
}
// Draw three bands of illustrated plates once into the existing sign atlas.
function dishes(ctx, w, h) {
  const names = ['GARLIC SHRIMP', 'STEAK', 'FISH', 'POKE', 'RIBS', 'CHICKEN', 'LOBSTER', 'SEAFOOD']
  for (let i = 0; i < 8; i++) {
    ctx.save()
    ctx.translate(((i + 0.5) * w) / 8, h * 0.46)
    ctx.fillStyle = i % 3 === 0 ? '#00877a' : '#ad2921'
    ctx.fillRect(-20, -22, 40, 48)
    ctx.fillStyle = '#fff1d9'
    ctx.fillRect(-19, -21, 38, 35)
    for (let j = 0; j < 39; j++) {
      ctx.fillStyle = j < 9 ? '#789335' : ['#94361c', '#ef9642', '#703829', '#e9bf83'][(i + (j % 3)) % 4]
      ctx.beginPath()
      ctx.arc(
        j < 9 ? -11 + (j % 3) * 3 : 4 + Math.cos(j * 2.17) * Math.sqrt(j) * 1.96,
        j < 9 ? -13 + Math.floor(j / 3) * 3 : -4 + Math.sin(j * 2.17) * Math.sqrt(j) * 1.95,
        3,
        0,
        2 * Math.PI,
      )
      ctx.fill()
    }
    ctx.font = 'bold 7px Arial'
    ctx.fillStyle = '#fff'
    ctx.fillText(names[i], 0, 19, 37)
    ctx.restore()
  }
}
// Short parking row beyond the umbrellas. Keep a lane open to Kuhio.
const stalls = [
  [-5.4, 10.24, 0],
  [-2.7, 10.24, Math.PI],
  [2.7, 10.24, 0],
]
export function oceanParking() {
  const { x, z, a } = oceanSite,
    c = Math.cos(a),
    s = Math.sin(a)
  return stalls.map(([u, v, r]) => [x + u * c + v * s, z - u * s + v * c, a + r])
}
function lot(f) {
  f.box(-1.34, 2.224, 13.65, 19.88, 0.032, 12.76, 0x595856)
  f.box(-8.507, 2.225, 1.978, 5.51, 0.032, 10.57, 0x908e88)
  for (let j = -3; j <= 2; j++) f.box((j + 0.5) * 2.7, 2.243, 10.032, 0.075, 0.008, 5.312, 0xece4cc)
  for (let j = -2; j <= 2; j++) f.box(j * 2.7, 2.298, 8.256, 1.661, 0.107, 0.156, 0xc5b998)
  for (const [u, v] of stalls) {
    f.shade(u, v, 2.23, 0.58)
    for (const dz of [-1.38, 0, 1.38]) f.block(u, v + dz, 1.117)
  }
  for (let j = -1; j <= 1; j++) {
    const x = 7.425
    f.box(x, 2.536, 4.48 + j * 2.26, 0.86, 0.599, 2.18, 0x887461)
    for (const dz of [-0.651, 0, 0.651]) f.plant(x, 2.831, 4.48 + j * 2.26 + dz, 1.38, j + 4, true)
    for (const dz of [-0.635, 0.635]) f.block(x, 4.48 + j * 2.26 + dz, 0.719)
  }
}
function table(f, shade, tone) {
  f.pole(0, 3.56, 0, 0.054, 2.86, ink)
  f.solid(shade, 0, 4.99, 0, 0.716, 0.78, 0.716, tone)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      r = i % 2 ? 1.55 : 1.098
    f.beam([0, 4.95, 0], [r * Math.cos(a), 4.54, r * Math.sin(a)], 0.019, steel)
  }
  for (let j = -2; j <= 2; j++) f.box(0, 3.008, j * 0.149, 1.934, 0.067, 0.139, 0x533835)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      f.beam([s * 0.722, 2.258, t * 0.836], [s * 0.722, 2.984, t * 0.208], 0.065, ink)
      f.box(s * 0.722, 2.638, t * 0.539, 0.066, 0.063, 0.72, ink)
      f.box(0, 2.699, s * 0.686 + t * 0.084, 1.934, 0.064, 0.157, 0x573937)
    }
    for (const x of [-0.61, 0, 0.61]) f.block(x, s * 0.51, 0.441)
  }
  f.shade(0, 0, 1.53, 0.47)
}
export function oceanFront(work, shade) {
  const { x, z, a, width: w, depth: d } = oceanSite
  const f = work.frame(x, z, a)
  lot(f)
  // A single room behind four openings. Only the fixed end of each
  // sliding pane reflects the street. The other half stays open.
  f.room(
    0,
    3.645,
    0,
    w,
    2.82,
    ocean,
    3,
    windows.map((u) => [u + 0.499, 0.241, 0.081, 0.574, 1.073]),
  )
  f.box(0, 2.777, 0.048, w, 1.084, 0.088, blue)
  f.box(0, 5.018, -d / 2, w + 0.15, 0.134, d + 0.274, steel)
  f.box(0, 3.633, -d, w, 2.81, 0.1, blue)
  f.box(0, 4.619, 0.046, w, 0.677, 0.084, blue)
  for (let i = 0; i < 11; i++) f.box(0, 2.256 + i * 0.098, 0.108, w, 0.042, 0.052, light)
  for (const s of [-1, 1]) {
    f.box(s * 4.799, 3.615, -d / 2, 0.093, 2.76, d, blue)
    for (let i = 0; i < 25; i++) f.box(s * 4.848, 3.618, -0.077 - i * 0.133, 0.036, 2.723, 0.062, light)
  }
  for (const x of windows) {
    f.box(x, 3.326, 0.144, 1.747, 0.067, 0.421, light)
    f.box(x + 0.209, 3.862, 0.098, 0.039, 1.049, 0.043, steel)
    for (const s of [-1, 1]) f.box(x + s * 0.869, 3.842, 0.072, 0.184, 1.155, 0.146, blue)
  }
  f.box(-4.09, 3.615, 0.067, 1.422, 2.76, 0.152, blue)
  f.box(4.47, 3.615, 0.067, 0.654, 2.76, 0.152, blue)
  f.box(-4.085, 3.412, 0.161, 1.07, 2.274, 0.062, ink)
  f.box(-4.085, 3.412, 0.199, 0.994, 2.193, 0.048, blue)
  f.pole(-4.46, 3.317, 0.249, 0.039, 0.162, steel)
  f.sign(-4.085, 4.699, 0.23, 0.954, 0.306, 'OPEN', '#171e39', '#ff4258', 'bold SIZE Arial')
  f.sign(-4.085, 3.75, 0.23, 0.843, 0.172, 'BLUE OCEAN', '#163f91', '#ffffff')
  f.sign(0.388, 4.622, 0.178, 5.95, 0.632, 'Blue Ocean', '#fff7e4', '#19316a', 'bold italic SIZE Georgia')
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      f.sign(-2.046 + i * 2.587, 2.734 + j * 0.215, 0.155, 2.579, 0.213, dishes, '#fffbeb')
  f.box(-2.335, 2.974, 0.17, 1.327, 0.713, 0.025, white)
  f.sign(-2.335, 3.235, 0.187, 1.293, 0.144, 'SEAFOOD & STEAK', '#fff6eb', '#172e60', 'bold SIZE Arial')
  for (const [i, line] of specials.entries())
    f.sign(-2.335, 3.118 - i * 0.132, 0.19, 1.25, 0.124, line, '#fff6eb', '#233958', 'bold SIZE Arial')
  const end = f.sub(-4.883, -1.68, -Math.PI / 2)
  // The curb end has a tall directory above the illustrated plates.
  end.box(0, 3.697, 0.02, 3.098, 2.49, 0.052, ink)
  end.box(0, 4.024, 0.052, 3.013, 1.749, 0.018, white)
  end.sign(0, 4.742, 0.069, 2.985, 0.29, 'Blue Ocean', '#fff9e7', '#152f66', 'italic bold SIZE Georgia')
  end.sign(0, 4.479, 0.069, 2.935, 0.206, 'ORDER INSIDE     →', '#fff9e7', '#1c2c55', 'bold SIZE Arial')
  end.sign(
    0,
    4.225,
    0.069,
    2.374,
    0.187,
    'BREAKFAST   •   LAST WINDOW',
    '#fff9e7',
    '#243f6c',
    'bold SIZE Arial',
  )
  for (const [i, line] of specials.entries())
    end.sign(0, 4.002 - i * 0.23, 0.071, 2.96, 0.224, line, '#fff9e7', '#173665', 'bold SIZE Arial')
  for (let j = 0; j < 3; j++) end.sign(0, 2.644 + j * 0.205, 0.067, 2.984, 0.201, dishes, '#fffbeb')
  for (const s of [-1, 1]) {
    end.box(s * 1.432, 4.992, 0.154, 0.078, 0.043, 0.356, steel)
    end.solid('glow', s * 1.432, 4.958, 0.317, 0.193, 0.042, 0.111, white)
    end.lamp(s * 1.432, 4.888, 0.327, 1.76)
    f.box(-4.558, 3.725 + s * 0.533, 0.236, 0.043, 0.11, 0.044, steel)
  }
  for (let j = 0; j < 4; j++) {
    const u = windows[j]
    f.solid('glow', u, 3.281, 0.342, 1.673, 0.029, 0.021, 0xfff3dc)
    f.box(u, 3.299, 0.344, 1.716, 0.025, 0.039, steel)
  }
  f.sign(-4.085, 3.35, 0.23, 0.565, 0.152, 'SEAFOOD & STEAK', '#163f91', '#ffffff', 'bold SIZE Arial')
  f.box(-3.703, 3.081, 0.232, 0.157, 0.261, 0.011, white)
  for (let i = 0; i < 5; i++) f.box(-3.703, 3.166 - i * 0.029, 0.241, 0.114, 0.009, 0.007, ink)
  f.box(0, 5.051, 0.903, 9.91, 0.082, 2.016, 0x403e3c, 0.092)
  for (let j = -2; j <= 2; j++) {
    const x = j * 1.97
    f.beam([x, 4.445, 0.152], [x, 4.94, 1.815], 0.032, steel)
    f.solid('glow', x, 4.95, 0.919, 1.639, 0.032, 0.062, 0xffedc9)
    f.lamp(x, 4.813, 0.817, 2.29)
  }
  for (let i = -5; i <= 5; i++) for (const z of [-0.39, -1.54, -2.76]) f.block(i * 0.872, z, 0.656)
  for (let i = -6; i <= 6; i++) {
    const u = i * 0.784
    if (i < 6) f.beam([u, 4.879, 1.835], [u + 0.784, 4.879, 1.835], 0.009, ink)
    f.pole(u, 4.823, 1.835, 0.021, 0.11, ink)
    f.solid('glow', u, 4.753, 1.835, 0.053, 0.084, 0.053, 0xffd397)
  }
  f.box(0, 2.231, 3.625, 11.5, 0.031, 7.264, 0x506c3d)
  for (const [u, v, c] of [
    [-4.31, 4.06, 0x05a7a6],
    [-1.439, 4.17, 0xb83642],
    [1.461, 4.13, 0x029eac],
    [4.341, 4.08, 0x0a9ea7],
  ])
    table(f.sub(u, v), shade, c)
}
export function oceanRoom({ frame, box, put, bounce }) {
  // Worktop mirrored inside the shell, leaving a clear starting bay at x=0.
  for (const [x, w] of [
    [-2.076, 2.73],
    [2.48, 3.693],
  ]) {
    frame(x, -0.327).foot(w, 0.627)
    box(x, 0.579, -0.29, w, 1.073, 0.526, blue)
    put('metal', x, 1.109, -0.337, w, 0.053, 0.651, steel)
  }
  box(0, 0.527, -0.052, 9.56, 1.054, 0.062, blue)
  box(0, 2.487, -0.044, 9.56, 0.654, 0.043, blue)
  for (const x of [-4.067, -1.551, 0.382, 2.319, 4.483])
    box(x, 1.641, -0.038, x < -4 ? 1.434 : x > 4 ? 0.613 : 0.335, 1.111, 0.069, blue)
  // Paper towels and utensil cups visible from the queue.
  put('tube', -3.124, 1.257, -0.337, 0.137, 0.236, 0.137, steel)
  for (let i = -5; i <= 5; i++)
    box(-3.124 + i * 0.012, 1.409, -0.337 + 0.029 * Math.cos(i), 0.011, 0.199, 0.012, 0xd9bd8a, -i * 0.055)
  put('tube', 0.934, 1.279, -0.284, 0.143, 0.283, 0.143, white)
  put('tube', 0.934, 1.428, -0.284, 0.04, 0.012, 0.04, ink)
  const register = frame(-2.416, -0.37, Math.PI)
  register.box(0, 1.267, 0, 0.065, 0.252, 0.091, ink)
  register.box(0, 1.41, 0, 0.38, 0.264, 0.056, ink, 0, -0.18)
  register.box(0, 1.41, 0.032, 0.347, 0.229, 0.01, 0x345f71, 0, -0.18)
  for (let i = 0; i < 5; i++)
    register.box(0, 1.359 + i * 0.028, 0.048 + i * 0.005, 0.23, 0.01, 0.007, white, 0, -0.18)
  put('tube', -0.989, 1.352, -0.312, 0.39, 0.438, 0.39, 0xed5824)
  put('tube', -0.989, 1.586, -0.312, 0.412, 0.061, 0.412, white)
  put('tube', -0.989, 1.311, -0.528, 0.047, 0.072, 0.061, white, 0, 1.57)
  for (let i = 0; i < 6; i++) {
    box(-1.774, 1.153 + i * 0.039, -0.306, 0.341, 0.038, 0.303, white)
    box(-1.774, 1.17 + i * 0.039, -0.306, 0.351, 0.009, 0.315, 0xe5e0d1)
  }
  for (let i = 0; i < 6; i++) {
    put('tube', 1.6 + i * 0.139, 1.243, -0.328, 0.097, 0.209, 0.097, [0xa82114, 0xefb327, white][i % 3])
    put('cone', 1.6 + i * 0.139, 1.381, -0.328, 0.081, 0.079, 0.081, ink)
  }
  frame(-0.62, -2.866).foot(7.912, 0.897)
  put('metal', -0.62, 0.514, -2.886, 7.91, 1.012, 0.858, steel)
  put('metal', -0.62, 1.034, -2.86, 7.978, 0.088, 0.964, steel)
  for (let i = 0; i < 11; i++) {
    const x = -4.173 + i * 0.704
    box(x, 0.581, -2.443, 0.68, 0.733, 0.045, 0x74777a)
    put('metal', x, 0.871, -2.392, 0.368, 0.041, 0.066, ink)
  }
  put('metal', 1.01, 2.256, -2.738, 3.68, 0.589, 1.187, steel)
  for (let i = -21; i <= 21; i++) box(1.01 + i * 0.082, 2.249, -2.134, 0.045, 0.47, 0.051, ink, 0.14)
  put('light', 1.01, 1.948, -2.253, 3.427, 0.036, 0.067, white)
  box(1.01, 1.101, -2.863, 3.35, 0.043, 0.793, ink)
  // Seared strips on one end and curled shrimp on the other.
  for (let i = 0; i < 8; i++) {
    const g = frame(-0.32 + (i % 4) * 0.332, -2.689 - Math.floor(i / 4) * 0.34, i * 0.62)
    g.put('oval', 0, 1.15, 0, 0.262, 0.056, 0.154, 0x984627)
    for (let j = -2; j <= 2; j++)
      g.box(
        j * 0.038,
        1.177 - Math.abs(j) * 0.003,
        0,
        0.009,
        0.003,
        0.104 - Math.abs(j) * 0.017,
        0x542613,
        0.082 * j,
        0,
        0.14,
      )
  }
  for (let i = 0; i < 12; i++) {
    const g = frame(1.16 + (i % 6) * 0.237, -2.7 - Math.floor(i / 6) * 0.293, i * 1.64)
    for (let j = 0; j < 5; j++) {
      const a = j * 0.797
      g.put(
        'oval',
        0.05 * Math.cos(a),
        1.145,
        0.05 * Math.sin(a),
        0.052 - j * 0.004,
        0.044 - j * 0.003,
        0.067,
        j % 2 ? 0xe8843d : 0xf5bf76,
        0,
        0,
        -a,
      )
    }
    g.box(-0.061, 1.144, -0.038, 0.048, 0.014, 0.061, 0xbc562e, 0.26)
  }
  for (let j = 0; j < 6; j++) put('tube', 0.156 + j * 0.324, 0.926, -2.336, 0.09, 0.079, 0.09, ink, 0, 1.57)
  for (const s of [-1, 1]) put('metal', 1.01 + s * 1.678, 1.162, -2.862, 0.021, 0.16, 0.795, steel)
  for (const y of [1.45, 1.933]) {
    box(-2.751, y, -3.108, 3.374, 0.039, 0.439, 0x704629)
    for (let i = 0; i < 12; i++) {
      const x = -4.209 + i * 0.26
      put('tube', x, y + 0.145, -3.089, 0.182, 0.24, 0.182, [white, 0xc88333, 0xb73422][i % 3])
      put('tube', x, y + 0.274, -3.089, 0.193, 0.032, 0.193, ink)
    }
  }
  frame(4.027, -2.801).foot(1.294, 0.959)
  box(4.027, 1.145, -3.217, 1.288, 2.264, 0.212, ink)
  for (const x of [3.437, 4.027, 4.617]) box(x, 1.17, -2.772, 0.056, 2.18, 0.858, steel)
  for (let i = 0; i < 5; i++) {
    const y = 0.19 + i * 0.384
    box(4.027, y, -2.775, 1.187, 0.033, 0.82, white)
    for (let j = 0; j < 8; j++)
      put(
        'tube',
        3.547 + j * 0.137,
        y + 0.143,
        -2.536,
        0.104,
        0.244,
        0.104,
        [0x2f818c, 0xaa3236, 0xcbb349, white][(j + i) % 4],
      )
  }
  put('glass', 4.027, 1.16, -2.316, 1.184, 2.149, 0.025, white)
  for (const x of [-2.65, 1.01, 4.04]) bounce(x, 2.094, -2.013, 1.29)
}
