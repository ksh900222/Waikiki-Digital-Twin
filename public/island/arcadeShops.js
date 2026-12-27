// Local metres. The model follows the street frontage in streets.json.
// C1 at Kuhio Village occupies only part of the original bay. 310 Lewers
// preserves the archived 2016–2019 counter and is labelled as historical.
// Furniture dimensions and the depth behind each counter are estimates.
export const coffeeShop = 'Bean About Town',
  villageShop = 'Discount Vapes',
  lewersShop = 'Aloha Burrito Shop'
export const kioskViews = {
  [coffeeShop]: {
    entry: ['로열 하와이안 입구', 0, -0.49, -0.06, -0.12],
    case: ['곡선 바와 커피 포장', 0.61, -3.85, 1.38, -0.22],
    salon: ['공용 테이블과 천장', -0.68, -5.25, -2.48, 0.055],
    glass: ['테라스 쪽 유리', -0.71, -2.41, 2.779, 0.044],
  },
  [villageShop]: {
    entry: ['쿠히오 빌리지 C1', 0, -0.48, 0, -0.098],
    case: ['유리 카운터', 0.11, -3.146, -1.055, -0.244],
    salon: ['매장 안쪽에서 본 통로', 0.04, -6.73, -2.891, -0.07],
    glass: ['목재 프레임 출입문', 0.31, -2.457, -2.79, 0.061],
  },
  [lewersShop]: {
    entry: ['옛 매장 입구', 0.041, -0.553, -0.057, -0.019],
    case: ['주문대와 조리 공간', 0.196, -3.016, -1.18, -0.29],
    salon: ['천장 팬과 타일 바닥', 0.132, -6.6, 2.819, 0.068],
    glass: ['루어스 쪽 주문 창', -0.074, -2.612, 2.635, 0.006],
  },
}
const cream = 0xfff7e3,
  ink = 0x252126,
  brass = 0xc6a470,
  oak = 0xb7764b,
  steel = 0xb1b3b1,
  sea = 0x095467
const sides = [-1, 1]
function frontage(f, name, w, h, gap, paint, base) {
  const panels = []
  for (const s of sides) {
    const mid = (s * (w / 2 + gap)) / 2,
      span = w / 2 - gap
    panels.push([mid, base / 2, 0.082, span - 0.069, h - base - 0.055])
    f.box(mid, 2.235 + base / 2, 0.076, span, base, 0.148, paint)
    for (const x of [gap, w / 2]) f.box(s * x, 2.235 + h / 2, 0.074, 0.073, h, 0.142, paint)
    f.box(mid, 2.235 + base, 0.137, span, 0.051, 0.057, paint)
  }
  f.box(0, 2.235 + h, 0.088, w, 0.103, 0.183, paint)
  f.room(0, 2.235 + h / 2, 0, w, h, name, 1, panels, [0, gap, 0.062, 0])
}
// Reuse three existing tenant slots on the mobile sign texture.
function lettering(items) {
  return (ctx, w, h) => {
    let u = 0
    for (const [text, units, bg, fg] of items) {
      ctx.fillStyle = bg
      ctx.fillRect(u, 0, units, h)
      ctx.fillStyle = fg
      ctx.font = 'bold 32px Georgia'
      ctx.fillText(text, u + units / 2, h / 2, units - 5)
      u += units
    }
  }
}
const cafeText = lettering([
  ['bean about town', 198, '#705039', '#fff5db'],
  ['COFFEE', 50, '#095467', '#fff'],
  ['bean', 26, '#095467', '#fff'],
  ['about', 26, '#095467', '#fff'],
  ['town', 24, '#095467', '#fff'],
  ['→', 16, '#095467', '#fff'],
])
const villageText = lettering([
  ['KUHIO VILLAGE TOWER    2463', 219, '#f3ecd7', '#242326'],
  ['OPEN', 59, '#171c27', '#f18997'],
  ['C1', 32, '#182325', '#6edbba'],
  ['C1', 30, '#f7dd2c', '#212133'],
])
const foodText = lettering([
  ['Aloha Burrito Shop', 153, '#faf3d8', '#32261c'],
  ['ALOHA BURRITO SHOP', 187, '#4c382d', '#ffdf78'],
])
function printSign(f, text, a, b, ...args) {
  f.sign(...args, text, undefined, undefined, undefined, a / 336, (b - 4) / 336)
}
function cafeFront(base) {
  const f = base.sub(0, 0.307)
  frontage(f, coffeeShop, 8.21, 3.243, 1.017, brass, 0.175)
  // Curved glass display bay and bronze plinth at the DFS entrance.
  for (let i = 0; i < 12; i++) {
    const a = (i - 5.5) * 0.195,
      g = f.sub(-2.499 + 1.435 * Math.sin(a), -0.491 + 1.435 * Math.cos(a), a)
    g.box(0, 2.364, 0, 0.295, 0.256, 0.137, 0x896339)
    g.box(0, 5.418, 0, 0.298, 0.111, 0.153, brass)
    g.pane(0, 3.931, 0, 0.291, 2.874)
    if (i % 4 === 0) g.box(-0.141, 3.94, 0, 0.018, 2.889, 0.027, brass)
    if (i % 3 === 0)
      for (let n = 0; n < 5; n++) {
        const t = n * 1.257
        g.solid('ball', 0.139 * Math.cos(t), 2.733 + 0.147 * Math.sin(t), 0.084, 0.197, 0.192, 0.032, cream)
      }
  }
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < 15; i++) {
      const arc = (j) => {
        const t = 0.22 * j + 1.1 * k
        return [-2.51 + (0.77 - j * 0.019) * Math.cos(t), 3.935 + (0.77 - j * 0.019) * Math.sin(t), 1.012]
      }
      f.beam(arc(i), arc(i + 1), 0.119, [0x529fab, 0x95d1c7, 0xd0e9de][k])
    }
  f.box(0, 5.811, 0.048, 8.39, 0.66, 0.383, 0x705039)
  printSign(f, cafeText, 0, 198, 0.528, 5.827, 0.261, 3.437, 0.473)
  // The outdoor slatted table is offset to keep the accessible route clear.
  f.box(0, 2.112, 1.763, 8.42, 0.229, 3.572, 0x958877)
  for (let row = 0; row < 6; row++)
    for (let i = 0; i < 10; i++) {
      f.box(
        (i - 4.5) * 0.842,
        2.229,
        0.273 + row * 0.595,
        0.835,
        0.018,
        0.589,
        [0xcdbda6, 0xd1c2ac, 0xc6b79f][(row * 5 + i * 4) % 3],
      )
    }
  for (let i = 0; i < 9; i++) f.box(2.751 + (i - 4) * 0.115, 3.011, 1.87, 0.11, 0.079, 1.268, 0x896446)
  for (const s of sides) {
    for (const t of sides) f.box(2.751 + s * 0.384, 2.596, 1.87 + t * 0.474, 0.088, 0.729, 0.092, oak)
    const chair = f.sub(2.751, 1.87 + s * 0.966, s > 0 ? 0 : Math.PI)
    chair.box(0, 2.683, 0, 0.571, 0.064, 0.535, oak)
    for (const t of sides)
      for (const l of sides) chair.box(0.229 * t, 2.461, l * 0.217, 0.059, 0.467, 0.058, 0x724c36)
    for (let j = 0; j < 5; j++) chair.box((j - 2) * 0.103, 2.928, 0.229, 0.081, 0.503, 0.037, oak)
  }
  const board = f.sub(-1.375, 1.111, 0.32)
  board.box(0, 2.728, 0, 0.602, 0.982, 0.074, sea)
  const edges = [198, 248, 274, 300, 324, 340]
  for (let i = 0; i < 5; i++)
    printSign(board, cafeText, edges[i], edges[i + 1], 0, 3.072 - i * 0.168, 0.046, 0.55, 0.162)
  for (const s of sides) {
    f.lamp(2.819 * s, 5.279, 0.76, 2.59)
    f.plant(3.693 * s, 2.255, 0.622, 1.32, s + 2, true)
  }
}
function villageFront(base) {
  const f = base.sub(0.511, 0.316)
  frontage(f, villageShop, 3.862, 2.55, 0.616, 0x674733, 0.225)
  f.box(-2.831, 3.51, 0.019, 1.815, 2.58, 0.192, cream)
  f.box(-4.012, 3.51, 0.013, 0.512, 2.58, 0.191, cream)
  f.box(-3.96, 3.51, 0.175, 0.735, 2.538, 0.212, cream)
  for (let i = 0; i < 11; i++)
    f.box(-3.782 + i * 0.163, 3.525, 0.152, 0.157, 2.534, 0.072, i % 2 ? 0x784833 : 0x895b43)
  f.box(2.931, 3.504, -0.013, 1.922, 2.566, 0.219, cream)
  f.box(2.236, 3.514, 0.223, 0.607, 2.609, 0.827, cream)
  f.box(-0.51, 5.316, 0.091, 8.012, 1.032, 1.65, 0xf3ecd7)
  printSign(f, villageText, 0, 219, -0.81, 5.309, 0.928, 5.986, 0.444)
  for (const s of sides) {
    f.box(1.284 * s, 4.244, 0.146, 1.276, 0.061, 0.065, 0x764e34)
    f.lamp(1.32 * s, 4.658, 0.411, 1.744)
  }
  printSign(f, villageText, 219, 278, 1.253, 4.416, 0.18, 0.741, 0.227)
  printSign(f, villageText, 278, 310, -1.273, 4.406, 0.182, 0.816, 0.241)
  f.box(-0.973, 2.681, 0.531, 0.644, 0.887, 0.082, 0xf7dd2c)
  printSign(f, villageText, 310, 340, -0.973, 2.892, 0.578, 0.545, 0.269)
}
function foodFront(base) {
  const f = base.sub(0, 0.319)
  frontage(f, lewersShop, 4.79, 2.755, 0.796, 0x644338, 1.064)
  for (const s of sides) {
    const x = s * 2.267
    f.box(x, 3.604, 0.128, 0.322, 2.772, 0.33, 0xbd9f84)
    for (let i = 0; i < 28; i++)
      f.box(x, 2.285 + i * 0.097, 0.302, 0.306, 0.086, 0.028, [0x853f33, 0x844a3c, 0x61372e][i % 3])
    f.box(s * 1.546, 3.363, 0.246, 1.432, 0.074, 0.33, ink)
    f.box(s * 1.543, 2.765, 0.18, 1.452, 1.071, 0.104, 0xbfb49e)
    f.lamp(s * 1.379, 4.81, 0.591, 2.31)
  }
  f.box(0, 5.478, 0.136, 4.927, 1.06, 0.498, cream)
  f.box(0, 5.088, 1.154, 4.911, 0.134, 2.344, 0x8cbdcc)
  for (let i = 0; i < 3; i++) f.box(0, 4.992, 0.47 + i * 0.689, 1.117, 0.036, 0.068, cream)
  printSign(f, foodText, 0, 153, 1.513, 4.753, 0.269, 1.38, 0.293)
  f.box(-0.763, 4.825, 1.855, 2.673, 0.601, 0.121, 0x4c382d)
  printSign(f, foodText, 153, 340, -0.763, 4.823, 1.922, 2.581, 0.435)
}
export const kioskFronts = { [coffeeShop]: cafeFront, [villageShop]: villageFront, [lewersShop]: foodFront }

function stool(f) {
  f.foot(0.429, 0.45)
  for (const x of sides)
    for (const z of sides) f.put('tube', 0.175 * x, 0.374, z * 0.173, 0.027, 0.75, 0.027, ink, 0, z * 0.035)
  f.put('upholstery', 0, 0.76, 0, 0.462, 0.077, 0.455, 0xd5a362)
  f.put('upholstery', 0, 0.984, 0.222, 0.472, 0.41, 0.048, 0xe2b880, 0, 0.059)
  f.box(0, 0.281, -0.176, 0.371, 0.025, 0.025, steel)
}
function cup({ put }, x, y, z) {
  put('tube', x, y + 0.062, z, 0.134, 0.123, 0.134, cream)
  put('tube', x, y + 0.126, z, 0.116, 0.006, 0.116, 0x99502a)
  put('oval', x + 0.012, y + 0.13, z, 0.067, 0.006, 0.041, 0xf3d59e)
  put('oval', x, y + 0.012, z, 0.195, 0.023, 0.195, cream)
  put('oval', x - 0.068, y + 0.073, z, 0.059, 0.072, 0.021, cream)
}
function coffee({ frame, put, box, bounce, till }) {
  // Round-ended counter and curved ceiling band follow the DFS concourse.
  for (let j = 0; j < 3; j++) put('menu', 0, 3.229, -1.501 - j * 3.003, 8.194, 0.021, 3.006, cream)
  for (let i = 0; i < 11; i++) {
    put('board', -4.069, 1.571, -0.451 - i * 0.814, 0.064, 3.143, 0.795, i % 2 ? 0xa66c48 : 0xab7049)
  }
  put('board', -0.532, 1.402, -8.963, 7.114, 2.817, 0.068, 0x926541)
  for (let i = 0; i < 3; i++) {
    const x = -3.369 + i * 0.941
    frame(x, -8.437).foot(0.89, 0.925)
    put('upholstery', x, 0.387, -8.427, 0.931, 0.299, 0.92, 0x315665)
    put('upholstery', x, 0.821, -8.806, 0.936, 0.797, 0.207, 0x39606c)
    put('upholstery', x, 0.868, -8.559, 0.472, 0.441, 0.168, i % 2 ? 0xd8b982 : 0x8ea996, 0.213, 0.182)
  }
  const bar = frame(2.637, -4.598)
  bar.foot(1.366, 4.412)
  bar.put('board', 0, 0.522, 0, 1.316, 1.046, 4.331, oak)
  bar.put('granite', 0, 1.078, 0, 1.435, 0.087, 4.361, cream)
  for (const s of sides) {
    const z = -4.598 + s * 2.165
    frame(2.637, z).foot(1.35, 1.31)
    put('tube', 2.637, 0.524, z, 1.312, 1.05, 1.312, oak)
    put('tube', 2.637, 1.078, z, 1.429, 0.087, 1.429, cream)
    for (let i = 0; i < 22; i++) {
      const a = i * 0.149
      put(
        'tube',
        2.637 + 0.652 * Math.cos(a),
        0.565,
        z + s * 0.652 * Math.sin(a),
        0.055,
        0.942,
        0.055,
        0xd1aa76,
      )
    }
  }
  for (let i = 0; i < 70; i++) put('tube', 1.981, 0.566, -2.488 - i * 0.061, 0.054, 0.95, 0.054, 0xdebb85)
  for (let i = 0; i < 29; i++) {
    const a = i * 0.112
    box(
      2.46 - 1.91 * Math.sin(a),
      3.049,
      -4.49 + 3.632 * Math.cos(a),
      0.456,
      0.211,
      0.272,
      0x224952,
      0,
      0,
      -Math.atan2(3.632 * Math.sin(a), 1.91 * Math.cos(a)),
    )
  }
  put('board', 4.043, 1.427, -4.72, 0.102, 2.857, 7.417, oak)
  for (const z of [-2.69, -5.87]) {
    for (const s of sides) box(3.782, 1.916, z + s * 1.082, 0.443, 1.167, 0.051, cream)
    for (let j = 0; j < 3; j++) box(3.784, 1.346 + j * 0.567, z, 0.454, 0.044, 2.18, cream)
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 9; i++)
        put(
          'pouch',
          3.701,
          1.557 + j * 0.567,
          z - 0.913 + 0.23 * i,
          0.178,
          0.353,
          0.186,
          [0x237978, 0xad6247, 0xe09571, 0xf7ddb7][(i + j) % 4],
          0,
          0,
          -Math.PI / 2,
        )
  }
  for (let i = 0; i < 8; i++)
    put(
      'carton',
      2.379,
      1.253,
      -2.419 - i * 0.149,
      0.123,
      0.265,
      0.131,
      i % 2 ? 0xb55e45 : 0xf2cba0,
      0,
      0,
      -1.57,
    )
  till(2.172, -4.018, 1.123)
  put('metal', 2.539, 1.373, -5.382, 0.657, 0.504, 1.123, steel)
  for (const z of [-5.661, -5.176]) {
    box(2.19, 1.466, z, 0.253, 0.153, 0.21, ink)
    cup(frame(), 2.161, 1.132, z)
  }
  for (let i = 0; i < 3; i++) stool(frame(1.338, -4.913 - 0.833 * i, -1.571))
  const table = frame(-2.132, -3.893)
  table.foot(1.234, 3.081)
  for (let j = 0; j < 7; j++)
    table.put('board', (j - 3) * 0.176, 0.758, 0, 0.174, 0.092, 3.075, j % 2 ? 0xac845f : 0xb78c62)
  for (const s of sides) {
    for (const t of sides) table.box(s * 0.501, 0.357, t * 1.361, 0.119, 0.714, 0.119, oak)
    for (let j = 0; j < 3; j++) {
      const seat = frame(-2.132 + s * 0.877, -2.897 - j * 0.982, s * 1.57)
      seat.foot(0.481, 0.461)
      for (const t of sides) {
        for (const v of sides) seat.box(t * 0.181, 0.231, v * 0.191, 0.055, 0.461, 0.053, oak)
        seat.box(t * 0.182, 0.699, 0.196, 0.053, 0.448, 0.045, oak)
      }
      seat.put('board', 0, 0.471, 0, 0.49, 0.055, 0.496, 0xd5af83)
      for (let i = 0; i < 3; i++) seat.box(0, 0.65 + 0.107 * i, 0.222, 0.48, 0.09, 0.047, 0xe5c39c)
    }
  }
  cup(table, 0.343, 0.812, 0.652)
  cup(table, -0.291, 0.812, -0.639)
  put('logo', 0, 2.014, -8.917, 3.479, 0.518, 0.071, sea)
  for (let i = 0; i < 4; i++) {
    const z = -2.421 - i * 0.989
    put('tube', -2.132, 2.901, z, 0.018, 0.654, 0.018, ink)
    put('oval', -2.132, 2.558, z, 0.399, 0.34, 0.399, brass)
    put('spot', -2.132, 2.416, z, 0.265, 0.054, 0.265, cream)
  }
  bounce(-2.132, 2.37, -3.78, 1.5)
}
function village({ frame, box, put, bounce, till }) {
  const colors = [0x746bb1, 0xffae56, 0xcf6476, 0x41a2b1, 0x66beb0, 0x405176, 0xf0deb5]
  for (let j = 0; j < 4; j++) {
    const z = -1.514 - j * 1.93
    put('light', 0, 2.48, z, 0.495, 0.079, 1.416, cream)
    for (const s of sides) box(0.249 * s, 2.486, z, 0.031, 0.118, 1.455, steel)
    put('metal', -1.89, 1.287, z, 0.068, 2.525, 1.938, 0x383632)
    for (let k = 0; k < 5; k++) {
      const y = 0.726 + k * 0.317
      box(-1.717, y, z, 0.367, 0.025, 1.917, steel)
      put('light', -1.552, y - 0.016, z, 0.026, 0.018, 1.854, 0xefefff)
      for (let i = 0; i < 15; i++) {
        const u = z - 0.862 + i * 0.123,
          c = colors[(Math.floor(i / 3) + j * 3 + k * 4) % 7]
        box(-1.694, y + 0.122, u, 0.152, 0.214, 0.115, c)
        box(-1.614, y + 0.16, u, 0.008, 0.035, 0.087, cream)
        box(-1.613, y + 0.065, u, 0.011, 0.047, 0.116, ink)
      }
    }
    const counter = frame(-0.828, z)
    counter.foot(0.651, 1.912)
    counter.box(0, 0.196, 0, 0.639, 0.391, 1.905, cream)
    for (const y of [0.402, 0.674, 1.017]) counter.put('glass', 0, y, 0, 0.634, 0.021, 1.895, 0xc2e0e0)
    for (const s of sides) {
      counter.put('metal', 0.302, 0.694, s * 0.941, 0.028, 0.637, 0.031, steel)
      counter.box(0, 1.022, s * 0.942, 0.63, 0.023, 0.034, steel)
      for (let i = 0; i < 7; i++) {
        const z = -0.757 + i * 0.246
        counter.put('tube', s * 0.101, 0.796, z, 0.102, 0.226, 0.102, colors[(i + j) % 7])
        counter.put('tube', s * 0.101, 0.921, z, 0.081, 0.031, 0.081, ink)
        counter.put('carton', s * 0.121, 0.518, z, 0.152, 0.212, 0.146, 0xe4e6ee)
      }
    }
    counter.put('glass', 0.311, 0.708, 0, 0.014, 0.608, 1.861, 0xcce5e6)
  }
  for (let i = 0; i < 24; i++) put('board', 1.914, 0.256 + i * 0.087, -4.031, 0.031, 0.08, 7.921, 0xb78155)
  for (let j = 0; j < 2; j++) {
    const c = frame(1.268, -2.46 - 2.815 * j)
    c.foot(0.818, 1.971)
    c.box(0, 0.452, 0, 0.811, 0.902, 1.963, 0xd5cab4)
    c.put('granite', 0, 0.932, 0, 0.843, 0.066, 1.987, cream)
    for (let k = 0; k < 3; k++) {
      c.put('board', 0.245 * k - 0.25, 1.018 + k * 0.176, 0, 0.229, 0.111, 1.845, oak)
      for (let i = 0; i < 12; i++)
        c.box(
          0.245 * k - 0.25,
          1.185 + k * 0.176,
          -0.823 + i * 0.148,
          0.133,
          0.224,
          0.136,
          colors[(k + Math.floor(i / 4)) % 7],
        )
    }
  }
  till(-0.713, -1.148, 1.636)
  for (let i = 0; i < 6; i++) {
    const z = -0.558 - i * 1.27
    put('metal', -0.519, 1.326, z, 0.032, 0.605, 0.028, steel)
    put('glass', -0.519, 1.333, z - 0.635, 0.013, 0.587, 1.267, 0xbde4ee)
    put('glass', -0.807, 1.627, z - 0.635, 0.588, 0.019, 1.267, 0xbde4ee)
  }
  put('logo', 0, 1.908, -8.724, 2.25, 0.329, 0.111, ink)
  bounce(0, 2.216, -4.49, 1.18)
}
function burrito({ frame, put, box, bounce, till }) {
  // Former walk-up bay at 310 Lewers. The long service line is to the
  // left of the aisle, with an open kitchen behind the angled sneeze guard.
  for (let i = 0; i < 17; i++)
    for (let j = 0; j < 8; j++)
      box(
        -2.071 + j * 0.592,
        0.004,
        -0.302 - i * 0.592,
        0.587,
        0.009,
        0.588,
        [0x9d8976, 0xbbaa90, 0x897864][(i * 5 + j * 7) % 3],
      )
  for (let j = 0; j < 5; j++) {
    const z = -1.032 - 1.992 * j
    box(0, 2.679, z, 4.771, 0.112, 0.087, ink)
    for (const x of [-1.531, 0.516, 1.916]) box(x, 2.691, z, 0.097, 0.131, 1.994, ink)
    if (j % 2) {
      put('tube', 0.531, 2.528, z, 0.07, 0.363, 0.07, steel)
      for (let i = 0; i < 5; i++) {
        const a = 1.257 * i
        put(
          'board',
          0.531 + 0.381 * Math.sin(a),
          2.395,
          z + 0.381 * Math.cos(a),
          0.124,
          0.026,
          0.653,
          0x815031,
          0.102,
          0,
          a,
        )
      }
      put('spot', 0.531, 2.315, z, 0.284, 0.141, 0.284, cream)
    }
    put('light', -1.031, 2.603, z, 0.619, 0.085, 0.271, cream)
  }
  for (let i = 0; i < 6; i++) {
    const z = -1.42 - 1.3 * i
    put('metal', -2.081, 0.461, z, 0.598, 0.891, 1.288, steel)
    box(-2.076, 0.921, z, 0.619, 0.041, 1.288, ink)
    for (let k = 0; k < 4; k++) box(-1.783, 0.728, z - 0.454 + k * 0.292, 0.022, 0.038, 0.219, 0x434341)
    if (i % 2 === 0) put('metal', -2.057, 1.103, z, 0.55, 0.298, 0.814, steel)
  }
  box(0.933, 1.142, -10.054, 1.167, 2.284, 0.094, 0x363338)
  put('metal', 0.546, 1.164, -9.983, 0.049, 0.493, 0.061, steel)
  const line = frame(-0.983, -4.693)
  line.foot(0.938, 6.882)
  line.box(0, 0.467, 0, 0.902, 0.932, 6.876, 0x372b28)
  line.put('metal', 0, 0.958, 0, 0.961, 0.083, 6.919, steel)
  for (let i = 0; i < 13; i++) {
    const z = 3.041 - i * 0.439
    line.put('metal', 0, 1.018, z, 0.668, 0.056, 0.423, 0x86898c)
    line.box(0, 1.054, z, 0.604, 0.033, 0.379, [0x768447, 0xb74223, 0xedb854, 0x905136, 0xede4ca][i % 5])
    for (let j = 0; j < 9; j++)
      line.put(
        'oval',
        0.215 * Math.cos(j * 14 + i),
        1.073 + 0.019 * Math.sin(i + j),
        z + 0.124 * Math.sin(2 * j + i),
        0.091,
        0.041,
        0.086,
        [0xa4b74e, 0xcd6746, 0xf3dc73, 0x724032, 0xe4d195][i % 5],
      )
  }
  for (let j = 0; j < 4; j++) {
    const z = 3.363 - j * 1.953
    line.put('metal', 0.394, 1.269, z, 0.034, 0.531, 0.036, steel)
    line.put('metal', 0.269, 1.635, z, 0.034, 0.35, 0.036, steel, 0.794)
    if (j < 3) {
      line.put('glass', 0.396, 1.273, z - 0.976, 0.017, 0.508, 1.94, 0xb1d5dc)
      line.put('glass', 0.267, 1.651, z - 0.976, 0.017, 0.361, 1.94, 0xc4d6df, 0.794)
    }
  }
  till(-0.951, -7.721, 1)
  for (let j = 0; j < 3; j++) {
    const z = -2.24 - j * 2.34
    put('menu', -2.319, 1.81, z, 1.801, 1.06, 0.046, cream, 0, 0, 1.571)
    const table = frame(1.971, z)
    table.foot(0.812, 1.158)
    table.put('board', 0, 0.761, 0, 0.8, 0.078, 1.151, oak)
    table.put('tube', 0, 0.363, 0, 0.105, 0.729, 0.105, ink)
    for (const s of sides) {
      const g = frame(1.906, z + s * 0.827, s < 0 ? Math.PI : 0)
      g.foot(0.449, 0.438)
      for (const i of sides)
        for (const t of sides) g.box(0.174 * i, 0.237, t * 0.181, 0.053, 0.475, 0.053, 0x604334)
      g.put('upholstery', 0, 0.491, 0, 0.464, 0.097, 0.444, 0x925232)
      g.box(0, 0.714, 0.196, 0.462, 0.442, 0.061, oak)
    }
  }
  put('logo', 0, 1.908, -10.038, 2.39, 0.385, 0.107, 0x673f31)
  bounce(-0.39, 2.324, -3.599, 1.39)
}
export const kioskRooms = { [coffeeShop]: coffee, [lewersShop]: burrito, [villageShop]: village }

// Use the unused menu strip of the cafe's atlas for the ceiling print.
// The drawing is procedural, not a photographed reflection or interior.
export function arcadePrint(ctx, name) {
  ctx.save()
  ctx.beginPath()
  ctx.rect(0, 96, 512, 160)
  ctx.clip()
  if (name === coffeeShop) {
    ctx.fillStyle = '#212c37'
    ctx.fillRect(0, 96, 512, 160)
    for (let j = 0; j < 11; j++) {
      const x = 17 + j * 48,
        y = 165 + 59 * Math.cos(j * 7.81)
      for (let i = 0; i < 9; i++) {
        const angle = (i * Math.PI * 2) / 9 + j * 0.615
        ctx.beginPath()
        ctx.ellipse(x + Math.cos(angle) * 25, y + Math.sin(angle) * 25, 27, 9, angle, 0, 2 * Math.PI)
        ctx.fillStyle = i % 3 ? '#273442' : '#425360'
        ctx.fill()
        ctx.lineWidth = 1.3
        ctx.strokeStyle = '#95a1ac'
        ctx.stroke()
      }
    }
  } else {
    ctx.fillStyle = '#f8f1de'
    ctx.fillRect(0, 96, 512, 160)
    ctx.fillStyle = '#84392b'
    ctx.font = 'bold 26px Georgia'
    ctx.fillText('ALOHA BURRITO SHOP', 256, 116, 475)
    ctx.font = 'bold 17px Georgia'
    ctx.fillStyle = '#393632'
    for (const [i, t] of ['BURRITOS', 'TACOS', 'SIDES'].entries()) {
      const x = 84 + i * 171
      ctx.fillText(t, x, 149, 146)
      for (let j = 0; j < 5; j++) {
        ctx.fillRect(x - 65, 164 + j * 17, 67 + 23 * Math.sin(i + 3 * j), 4)
        ctx.fillRect(x + 47, 164 + j * 17, 15, 4)
      }
    }
  }
  ctx.restore()
}
export function cafeBlocked(x, z) {
  const c = Math.cos(0.7939),
    s = Math.sin(0.7939)
  const u = (x + 135.73) * c - (z + 383.82) * s,
    v = (x + 135.73) * s + (z + 383.82) * c - 0.307
  if (v < 0 || v > 3.6 || Math.abs(u) > 4.25) return false
  return (
    Math.hypot(u + 2.499, v + 0.491) < 1.604 ||
    Math.hypot(u + 1.375, v - 1.111) < 0.406 ||
    (Math.abs(u - 2.751) < 1.225 && Math.abs(v - 1.87) < 1.343)
  )
}
