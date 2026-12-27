import * as T from '../three.module.min.js'

// The two food services share 204 Liliʻuokalani. The main roof south
// of OSM 1017397799 is missing from the street mesh. Fit its ridge and
// frontage to the aerial view, not the smaller neighbouring roof.
export const brunch = 'Brunch Spot',
  grind = 'Ride and Grind'
export const site204 = { x: 481.84, z: 151.12, a: 0.647 }
const ink = 0x322c2b,
  linen = 0xfffaf1,
  brass = 0xcb9c60,
  beige = 0xe5d9b7,
  oak = 0xb98151,
  steel = 0x9a9c9d,
  half = Math.PI / 2
export const breakfastViews = {
  [grind]: {
    entry: ['커피 바 입구', 0, -0.489, -0.04, -0.112],
    case: ['나무 상판과 주문대', 0.665, -1.284, -0.528, -0.265],
    menu: ['메뉴판과 상품 선반', -0.247, -1.51, 1.674, -0.134],
    glass: ['유리문과 쿠히오 거리', -0.743, -2.029, 2.774, -0.12],
  },
  [brunch]: {
    entry: ['릴리우오칼라니 쪽 입구', -1.111, -0.491, 0.16, -0.131],
    table: ['창가 원형 테이블', 0.961, -1.474, 1.683, -0.741],
    case: ['스시 준비대', 0.337, -4.231, -0.224, -0.274],
    glass: ['두 칸 창과 유리문', -0.336, -2.774, 2.874, -0.043],
  },
}
let switchPanels
// An illustrative changeover, not an opening-hours simulation.
export function setDiningHour(hour) {
  switchPanels?.(hour >= 16 || hour < 6 ? 1 : 0)
}
function roof() {
  const a = [-6.65, 0, 0.03],
    b = [6.49, 0, 0.03],
    c = [6.49, 0, -11.42],
    d = [-6.65, 0, -11.42]
  const p = [-1.51, 2.11, -5.57],
    q = [1.64, 2.11, -5.57]
  const g = new T.BufferGeometry()
  g.setAttribute(
    'position',
    new T.Float32BufferAttribute([a, b, p, p, b, q, b, c, q, c, d, q, q, d, p, d, a, p].flat(), 3),
  )
  g.computeVertexNormals()
  return g
}
function patio(g) {
  g.pole(0, 2.627, 0, 0.094, 0.81, ink)
  g.pole(0, 3.047, 0, 0.912, 0.062, oak)
  g.block(0, 0, 0.54)
  for (const s of [-1, 1]) {
    g.box(0, 2.704, s * 0.73, 0.468, 0.057, 0.432, oak)
    g.box(0, 3.026, s * 0.933, 0.462, 0.337, 0.048, oak)
    for (const x of [-0.19, 0.19]) {
      g.box(x, 2.704, s * 0.922, 0.031, 0.923, 0.031, ink)
      g.box(x, 2.444, s * 0.555, 0.031, 0.452, 0.031, ink)
    }
    g.block(0, s * 0.73, 0.334)
  }
}
function neon(word) {
  return (c, w, h) => {
    c.strokeStyle = '#7561ff'
    c.lineWidth = 3
    c.shadowColor = '#4548ff'
    c.shadowBlur = 6
    c.strokeRect(27, 5, w - 54, h - 10)
    c.font = 'bold 37px Arial'
    c.shadowColor = '#ff1078'
    c.fillStyle = '#ff327e'
    for (let i = 0; i < 3; i++) c.fillText(word, w / 2, h * 0.55)
    c.fillStyle = '#ffe1e5'
    c.fillText(word, w / 2, h * 0.55)
  }
}
export function brunchFront(work) {
  const f = work.frame(site204.x, site204.z, site204.a)
  const base = f.sub(0, -0.49)
  base.box(0, 5.295, -5.32, 12.39, 6.27, 10.636, beige)
  f.solid(roof(), 0, 8.612, 0, 1, 1, 1, 0x66705e, 0, 0, 0, 280)
  f.box(-0.08, 8.487, -5.68, 13.136, 0.259, 11.43, 0x958e73)
  for (let i = -6; i <= 6; i++) for (let j = 0; j < 11; j++) f.block(i, -0.25 - j, 0.734)
  f.box(0, 2.225, 0.81, 12.46, 0.093, 2.63, 0xb4ab94)
  for (const s of [-1, 1]) {
    f.box(s * 4.007, 3.84, -0.207, 4.45, 3.27, 0.582, beige)
    f.box(s * 1.783, 3.898, 0.039, 0.136, 3.335, 0.26, linen)
  }
  // One narrow door, a pier and two raised panes.
  f.room(0, 3.79, 0.021, 3.52, 3.11, brunch, 3, [
    [-1.169, -0.314, 0.08, 0.917, 2.315],
    [0.12, 0.032, 0.08, 0.942, 1.511],
    [1.182, 0.032, 0.08, 0.978, 1.511],
  ])
  f.box(0.634, 2.623, 0.078, 2.248, 0.772, 0.179, beige)
  f.box(0.634, 3.043, 0.163, 2.328, 0.076, 0.396, linen)
  f.box(0.634, 4.942, 0.098, 2.264, 0.747, 0.214, beige)
  for (const x of [-1.706, -0.651, -0.443, 0.66, 1.716]) f.box(x, 3.797, 0.152, 0.073, 3.077, 0.116, linen)
  f.box(-0.541, 3.793, 0.094, 0.199, 3.094, 0.192, beige)
  f.box(-1.175, 4.981, 0.098, 1.049, 0.762, 0.178, beige)
  for (const y of [2.306, 4.604]) f.box(-1.161, y, 0.14, 1.09, 0.107, 0.158, linen)
  f.box(-0.758, 3.308, 0.222, 0.025, 0.419, 0.065, brass)
  f.box(0, 5.514, -0.103, 12.411, 0.457, 0.803, beige)
  f.box(0, 6.296, -0.177, 12.418, 1.156, 0.686, 0xb39e79)
  for (let i = -67; i <= 67; i++) f.pole(i * 0.091, 6.304, 0.183, 0.065, 1.172, i % 3 ? 0xc2ad89 : 0xceb997)
  for (const x of [-4.837, -2.375, 0.41, 2.874, 5.116]) {
    f.box(x, 7.598, -0.413, 1.605, 1.241, 0.144, 0x364844)
    f.box(x, 7.056, -0.173, 0.749, 0.442, 0.556, 0xaaa596)
    for (let i = -3; i <= 3; i++) f.box(x, 7.058 + i * 0.045, 0.117, 0.59, 0.02, 0.022, 0x575252)
  }
  f.box(-3.415, 3.433, -0.09, 1.138, 2.398, 0.29, linen)
  f.box(-3.415, 3.447, 0.075, 0.934, 2.239, 0.08, 0x6d5946)
  for (const x of [-5.5, -4.44, -2.199, 1.821, 4.24, 5.561]) f.box(x, 4.014, 0.018, 0.14, 3.506, 0.279, beige)
  const wordmark = f.variantSign(0.646, 5.023, 0.224, 2.08, 0.433, [
    ['brunch spot', '#e8dec0', '#201e1c', 'bold SIZE Arial'],
    ['SUSHI SPOT', '#e2f3ee', '#392d41', 'SIZE Georgia'],
  ])
  const placard = f.variantSign(1.219, 4.149, 0.178, 0.734, 0.254, [
    ['OPEN', '#353125', '#ffe3a7', 'bold SIZE Arial'],
    [neon('SUSHI'), '#121444', '#f34b81', 'bold SIZE Arial'],
  ])
  const left = f.variantSign(0.119, 4.149, 0.178, 0.74, 0.265, [
    ['BRUNCH', '#ecdfca', '#494137', 'SIZE Arial'],
    [neon('OPEN'), '#392459', '#ff5583', 'bold SIZE Arial'],
  ])
  let last = -1
  switchPanels = (i) => {
    if (last === i) return
    wordmark(i)
    placard(i)
    left(i)
    last = i
  }
  for (let i = -10; i <= 10; i++) {
    f.pole(i * 0.576, 5.616, 0.361, 0.037, 0.147, ink)
    f.solid('glow', i * 0.576, 5.551, 0.361, 0.082, 0.082, 0.082, 0xffc568)
    if (i % 5 === 0) f.lamp(i * 0.576, 5.505, 0.587, 4.18)
  }
  for (let i = 0; i < 12; i++) {
    const x = i < 4 ? -5.896 + i * 0.739 : -0.23 + (i - 4) * 0.823
    f.plant(x, 2.287, 1.62, 0.942 + 0.197 * Math.sin(i), 29 + i, true)
    f.block(x, 1.62, 0.339)
  }
  // The street tree is instanced with the city's other leaf sprays.
  f.box(-3.42, 3.565, 0.082, 0.883, 1.69, 0.063, 0x5b5349)
  f.box(-3.42, 3.565, 0.12, 0.79, 1.463, 0.041, 0xd7c3a1)
  f.box(-3.05, 3.31, 0.192, 0.043, 0.368, 0.063, ink)
  f.box(-2.33, 3.002, 0.49, 0.634, 1.561, 0.659, linen)
  for (let j = 0; j < 6; j++) f.box(-2.33, 2.854 + j * 0.081, 0.833, 0.487, 0.024, 0.019, steel)
  f.plant(-2.335, 3.782, 0.491, 0.558, 32, true)
  f.block(-2.33, 0.49, 0.481)
  for (const x of [2.33, 3.47, 4.61, 5.75]) {
    f.plant(x, 2.274, 0.586, 1.37, x * 10, true)
    f.block(x, 0.586, 0.338)
  }
  f.box(-2.09, 4.637, 0.122, 2.992, 0.029, 0.041, steel)
  f.pole(-0.778, 4.852, 0.125, 0.042, 0.477, steel)
  f.box(1.116, 3.609, 0.168, 0.957, 0.613, 0.027, linen)
  for (let j = 0; j < 2; j++) {
    f.solid('ball', 0.924 + j * 0.389, 3.599, 0.189, 0.329, 0.327, 0.026, 0xe8c997)
    f.solid('ball', 0.934 + j * 0.389, 3.591, 0.208, 0.211, 0.19, 0.023, j ? 0x985734 : 0xb88247)
  }
  const terrace = f.sub(-6.31, -5.66, -half)
  for (const face of [terrace, f.sub(6.31, -5.66, half)]) {
    face.box(0, 5.476, -0.03, 11.139, 0.267, 0.897, beige)
    for (let j = -2; j <= 2; j++) {
      const x = j * 2.093
      face.box(x, 6.983, -0.082, 1.617, 1.367, 0.1, 0x48544d)
      face.box(x, 6.972, -0.017, 0.056, 1.362, 0.046, linen)
      face.box(x, 4.02, -0.081, 1.557, 1.589, 0.121, 0x443c35)
      face.box(x, 4.02, -0.011, 1.47, 1.52, 0.025, 0x696157)
      for (let k = 0; k < 9; k++) face.box(x, 3.304 + k * 0.169, 0.013, 1.493, 0.025, 0.026, 0x433a35)
      face.solid('glow', x, 5.254, 0.427, 0.067, 0.108, 0.067, 0xffcc83)
    }
  }
  for (let i = 0; i < 3; i++) patio(terrace.sub(i * 2.23 - 2.23, 1.21, half))
}
export function grindFront(f) {
  // The Kuhio interior shows a timber counter, white panelling and menu
  // rails. The exterior opening and the setbacks are inferred.
  const g = f.sub(1.061, 0.422)
  g.room(0, 3.79, 0, 3.44, 3.11, grind, 3, [
    [-1.154, -0.17, 0.085, 1.011, 2.618],
    [0, -0.17, 0.085, 1.038, 2.618],
    [1.154, -0.17, 0.085, 1.011, 2.618],
  ])
  for (const x of [-1.694, -0.561, 0.561, 1.694]) g.box(x, 3.689, 0.1, 0.075, 2.854, 0.127, oak)
  for (const y of [2.31, 4.999]) g.box(0, y, 0.086, 3.441, 0.128, 0.149, oak)
  g.box(-0.469, 3.39, 0.21, 0.028, 0.49, 0.071, ink)
  for (const s of [-1, 1]) {
    const edge = 1.061 + s * 1.72,
      w = 4.92 - s * edge
    f.box(edge + (s * w) / 2, 3.808, 0.218, w, 3.19, 0.398, linen)
  }
  f.box(0, 5.628, 0.308, 9.84, 1.225, 0.528, linen)
  g.box(0, 5.326, 0.112, 3.47, 0.604, 0.186, linen)
  g.sign(0, 5.457, 0.231, 3.474, 0.469, 'RIDE & GRIND CAFE', '#fff8ee', '#493020', 'bold SIZE Georgia')
  for (let i = 0; i < 4; i++) {
    const x = -4.34 + i * 0.977
    f.box(x, 3.767, 0.435, 0.913, 2.294, 0.056, 0x313236)
    f.box(x, 3.781, 0.48, 0.832, 2.169, 0.037, 0x6e7776)
  }
  for (const x of [-1.114, 3.27]) {
    f.pole(x, 2.501, 0.826, 0.54, 0.596, 0x936a48)
    f.plant(x, 2.781, 0.826, 1.212, x + 7, true)
    f.block(x, 0.826, 0.396)
    f.lamp(x, 5.106, 0.736, 4.2)
  }
  f.box(1.061, 5.802, 1.007, 4.78, 0.072, 1.941, 0xd2b987, 0.097)
  for (let i = -3; i <= 3; i++) g.solid('glow', i * 0.595, 5.56, 1.336, 0.068, 0.087, 0.068, 0xffdfac)
}
export function grindPrint(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#f9f6ed'
  c.fillRect(0, 0, 512, 256)
  c.fillStyle = '#352c28'
  c.font = 'bold 36px Georgia'
  c.fillText('RIDE & GRIND', 256, 24, 357)
  c.font = 'bold 21px Arial'
  c.fillText('HAWAII', 256, 81, 151)
  c.fillRect(213, 62, 86, 3)
  for (let j = 0; j < 19; j++) c.fillRect(227 + j * 0.5, 40 + j, 58 - j, 1.5)
  c.fillRect(282, 42, 13, 3)
  c.fillRect(292, 43, 3, 8)
  c.fillRect(281, 51, 13, 3)
  c.font = 'bold 17px Arial'
  const coffee = [
    'DRINKS',
    'AMERICANO',
    'LATTE',
    'CAPPUCCINO',
    'MOCHA',
    'FLAT WHITE',
    'MATCHA LATTE',
    'CHAI LATTE',
  ]
  const food = [
    'FOOD',
    'WAFFLE SANDWICH',
    'CROISSANT',
    'DONUT',
    'BANANA BREAD',
    'GUAVA DANISH',
    'PASTRY OF DAY',
    'BAGEL',
  ]
  for (let i = 0; i < 8; i++) {
    c.fillStyle = '#2b2824'
    c.fillText(coffee[i], 124, 106 + i * 19, 210)
    c.fillText(food[i], 387, 106 + i * 19, 219)
    c.fillStyle = '#ae865c'
    c.fillRect(22, 115 + i * 19, 468, 2)
  }
}
export function grindRoom({ frame, box, put, till, B, W, lamp }) {
  const bar = frame(-0.365, -2.957)
  bar.foot(3.471, 0.831)
  bar.box(0, 0.507, 0, 3.462, 1.014, 0.799, linen)
  for (let i = 0; i < 54; i++) bar.box(-1.691 + i * 0.064, 0.502, 0.401, 0.007, 0.99, 0.008, 0xcdc5ba)
  bar.put('board', 0, 1.039, 0, 3.512, 0.074, 0.882, oak)
  bar.put('logo', 0, 0.557, 0.418, 1.744, 0.822, 0.017, linen)
  till(-0.773, -2.848)
  bar.put('glass', 0.756, 1.336, 0.082, 0.518, 0.506, 0.403, linen)
  for (let j = 0; j < 2; j++)
    for (let k = 0; k < 3; k++) {
      bar.put(
        'tube',
        0.574 + k * 0.173,
        1.144 + j * 0.224,
        0.113,
        0.136,
        0.104,
        0.133,
        k === 0 ? brass : 0x9c6833,
      )
      bar.put('oval', 0.574 + k * 0.173, 1.192 + j * 0.224, 0.113, 0.081, 0.037, 0.092, 0x5d3122)
    }
  for (let j = 0; j < 3; j++) bar.box(0.757, 1.082 + j * 0.231, 0.089, 0.502, 0.016, 0.394, steel)
  for (let i = 0; i < 8; i++) bar.put('tube', -1.115, 1.195 + i * 0.018, 0.099, 0.117, 0.223, 0.117, linen)
  put('tube', 0.935, 1.176, -2.849, 0.221, 0.201, 0.221, 0xe7d4bb)
  for (let i = 0; i < 11; i++)
    put(
      'oval',
      0.935 + 0.084 * Math.sin(2.41 * i),
      1.347 + 0.036 * Math.sin(i),
      -2.849 + 0.091 * Math.cos(2.41 * i),
      0.11,
      0.136,
      0.126,
      i % 2 ? 0x3b6c25 : 0x698945,
    )
  for (let j = 0; j < 5; j++)
    bar.put('tube', -0.047 + j * 0.019, 1.221, 0.141, 0.012, 0.291, 0.012, brass, 0, 0, j * 0.07)
  bar.put('tube', 0, 1.156, 0.141, 0.136, 0.17, 0.131, 0xe9b494)
  bar.box(-1.282, 1.151, 0.206, 0.507, 0.154, 0.012, oak)
  for (let j = 0; j < 2; j++) bar.box(-1.282, 1.16 + j * 0.043, 0.216, 0.377 - j * 0.117, 0.015, 0.008, ink)
  const work = frame(-0.347, B + 0.391)
  work.foot(3.384, 0.683)
  work.box(0, 0.457, 0, 3.353, 0.905, 0.651, linen)
  work.put('metal', 0, 0.939, 0, 3.439, 0.062, 0.675, steel)
  for (const x of [-1.294, -1.062, -0.83, 0.82, 1.049, 1.278]) {
    work.put('tube', x, 1.139, 0.044, 0.121, 0.326, 0.122, x < 0 ? 0x884936 : 0xebb35b)
    work.put('tube', x, 1.341, 0.044, 0.052, 0.147, 0.053, ink)
  }
  work.put('metal', 0.037, 1.276, 0.014, 0.822, 0.603, 0.483, ink)
  for (const x of [-0.174, 0.113]) work.put('metal', x, 1.182, 0.313, 0.055, 0.068, 0.294, steel, 0, half)
  box(-0.27, 2.064, B + 0.132, 1.051, 1.977, 0.095, 0x989693)
  box(1.267, 2.265, B + 0.13, 0.926, 0.684, 0.04, ink)
  const board = frame(W - 0.054, -1.345, -half)
  board.put('menu', 0, 1.856, 0, 2.138, 1.082, 0.043, linen)
  const shelf = frame(W - 0.229, -1.288, -half)
  shelf.foot(1.054, 0.409)
  for (const x of [-0.477, 0, 0.477]) shelf.box(x, 0.582, 0, 0.04, 1.136, 0.382, oak)
  for (let j = 0; j < 3; j++) {
    shelf.box(0, 0.159 + j * 0.397, 0, 1.006, 0.042, 0.39, oak)
    for (let i = 0; i < 6; i++)
      shelf.put(
        'retailPack',
        (i - 2.5) * 0.144,
        0.329 + j * 0.397,
        0.026,
        0.134,
        0.282,
        0.145,
        [0xb17439, 0x456733, 0xeec642, 0xdc7551][(i + j) % 4],
      )
  }
  const desk = frame(-1.764, -1.245, half)
  desk.foot(1.611, 0.637)
  desk.put('board', 0, 0.886, 0, 1.597, 0.071, 0.636, oak)
  for (const z of [-0.082, 0.209]) desk.box(0, 0.433, z, 0.054, 0.866, 0.041, ink)
  for (const x of [-1.34, 0.544]) lamp(x, -2.28, 0.182, 2.39)
}
export function brunchRoom({ frame, put, box, table, lamp, till, B, planter }) {
  for (const [i, [x, z]] of [
    [1.724, -1.385],
    [1.757, -3.74],
    [-1.899, -2.819],
  ].entries()) {
    table(x, z, 0xae753f, 0x614035, true, 2)
    lamp(x, z, 0.219, 2.307)
    const g = frame(x, z)
    if (i === 0) {
      g.box(0, 0.822, 0, 0.554, 0.027, 0.182, linen)
      for (const s of [-1, 1]) g.box(0, 0.843, s * 0.084, 0.552, 0.013, 0.024, linen, s * 0.18)
      g.put('metal', 0, 0.843, 0, 0.508, 0.009, 0.121, steel)
      for (let j = 0; j < 7; j++) {
        const u = (j - 3) * 0.066
        g.put('tube', u, 0.878, 0, 0.064, 0.061, 0.064, linen)
        g.put('tube', u, 0.908, 0, 0.047, 0.005, 0.047, 0x282228)
        g.put('oval', u, 0.918, 0, 0.077, 0.024, 0.074, j % 2 ? 0xd97932 : 0x9c5831, 0.06 * j)
        for (let k = -1; k < 2; k++) {
          g.put('oval', u + k * 0.02, 0.931, 0, 0.012, 0.009, 0.071, 0xf0c679, 0.03, 0, 0.42)
          g.box(u + k * 0.021, 0.937, 0.013 * Math.sin(k + j), 0.009, 0.006, 0.012, 0x425126, 0, 0, k)
        }
      }
    } else {
      for (let j = 0; j < 3; j++) g.put('tube', 0, 0.862 + j * 0.033, -0.271, 0.168, 0.031, 0.168, 0xd6964b)
      for (let j = 0; j < 6; j++)
        g.put(
          'oval',
          0.061 * Math.sin(j),
          0.958,
          -0.271 + 0.061 * Math.cos(j),
          0.034,
          0.031,
          0.031,
          j % 2 ? 0xaf2424 : 0x333349,
        )
    }
  }
  const bar = frame(-0.445, -5.785)
  bar.foot(4.67, 1.012)
  bar.put('board', 0, 0.548, 0, 4.669, 1.081, 0.943, oak)
  bar.box(0, 1.119, 0, 4.72, 0.065, 1.038, linen)
  bar.put('glass', -0.31, 1.387, 0.151, 3.246, 0.484, 0.514, 0xc3dce5)
  for (let i = 0; i < 9; i++) {
    bar.box(-1.727 + i * 0.354, 1.177, 0.164, 0.315, 0.042, 0.359, ink)
    for (let j = 0; j < 4; j++)
      bar.put(
        'oval',
        -1.727 + i * 0.354,
        1.234,
        0.056 + j * 0.071,
        0.243,
        0.092,
        0.077,
        [0xe28a6c, 0xb84642, 0xf2cc88][i % 3],
        0.067,
      )
  }
  for (const x of [-1.939, -0.315, 1.324]) bar.put('metal', x, 1.387, 0.405, 0.027, 0.489, 0.025, steel)
  till(1.195, -5.61)
  box(0, 1.452, B + 0.138, 5.663, 2.821, 0.144, 0x987255)
  for (let j = 0; j < 3; j++) {
    put('board', 0, 1.082 + j * 0.482, B + 0.31, 5.521, 0.048, 0.421, oak)
    for (let i = 0; i < 14; i++) {
      const x = (i - 6.5) * 0.375
      if ((j === 0 && i < 6) || (j === 1 && i > 8)) {
        for (let n = 0; n < 4 + (i % 4); n++)
          put('tube', x, 1.135 + j * 0.482 + n * 0.034, B + 0.31, 0.202, 0.035, 0.202, i % 2 ? linen : ink)
        continue
      }
      put(
        'tube',
        x,
        1.268 + j * 0.482,
        B + 0.298,
        0.103,
        0.329,
        0.098,
        [0x465036, 0x783e28, 0x362a28][(i + j) % 3],
      )
      put('tube', x, 1.466 + j * 0.482, B + 0.298, 0.05, 0.093, 0.05, brass)
      put('tube', x, 1.262 + j * 0.482, B + 0.298, 0.107, 0.156, 0.104, linen)
    }
  }
  for (let i = 0; i < 29; i++) bar.box(-2.271 + i * 0.161, 0.541, 0.485, 0.017, 1.031, 0.021, 0x774934)
  bar.put('metal', -0.31, 1.617, 0.414, 3.251, 0.027, 0.032, steel)
  bar.put('light', -0.31, 1.59, 0.369, 3.211, 0.018, 0.02, 0xffebc4)
  planter(-2.41, -0.759)
}
