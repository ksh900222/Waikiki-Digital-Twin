// Royal Hawaiian Dining Plaza, 2239 Waikolu Way. Reconstruct the 2024
// neighbours from the shared counter photo. Kitchen fit and bay pitch are
// estimates (the leasing sheet lists 150 sq ft for the adjacent 105).
export const desi = "Desi's Indian Curry",
  leo = "Leo's Taverna"
const cream = 0xf4ead7,
  steel = 0xa6a9a8,
  oak = 0xb7783e,
  ink = 0x222226,
  red = 0x91251e
const curryZ = -15.9,
  gyroZ = -12.1
const hatch = ['데시스 · 카레와 조리대', -1.21, curryZ - 0.62, 1.884, 0.049]
const gyro = ['레오스 · 자이로와 메뉴', -1.18, gyroZ + 0.526, 1.396, 0.051]
const tables = ['공용석에서 본 두 창구', -0.538, -18.25, 2.451, -0.038]
export const plazaViews = {
  [desi]: {
    entry: ['와이콜루 입구에서 공용석', -0.12, -0.84, 0.035, -0.076],
    case: hatch,
    neighbor: gyro,
    salon: tables,
    glass: ['데시스 · 접이식 유리', 1.093, curryZ + 0.526, 0.434, -0.056],
  },
  [leo]: {
    entry: ['푸드코트 안쪽 통로', 0.29, -1.27, 0.047, -0.08],
    case: gyro,
    neighbor: hatch,
    salon: tables,
    glass: ['레오스 · 메뉴 옆 유리', 1.04, gyroZ + 0.481, 0.506, -0.041],
  },
}
// Right wall: local U runs toward the street. Both closed leaves are
// imaged by the same reflected camera; no glass across the pickup windows.
export const plazaPane = {
  rightWall: true,
  door: 1.635,
  x: (curryZ + gyroZ) / 2 - 0.733,
  width: 5.508,
  gap: 1.046,
  rise: 1.057,
  height: 1.189,
}
export function plazaFront(base) {
  const f = base.sub(0, 0.48)
  f.room(0, 3.755, 0, 6.48, 3.04, { variants: [desi, leo], change() {} }, 3, 0)
  f.box(0, 5.794, 0.142, 11.992, 1.08, 0.646, 0xe6d296)
  for (const s of [-1, 1]) {
    f.box(s * 4.607, 3.757, 0.119, 2.749, 3.09, 0.581, cream)
    f.box(s * 3.262, 3.764, 0.438, 0.175, 3.116, 0.252, oak)
    for (let i = 0; i < 16; i++) f.box(s * 3.26, 2.368 + i * 0.182, 0.587, 0.191, 0.009, 0.011, 0x78432b)
    f.lamp(s * 2.75, 5.118, 0.613, 2.61)
  }
  f.sign(0, 5.939, 0.55, 5.147, 0.483, 'ROYAL HAWAIIAN', '#edbd52', '#173e89', 'bold SIZE Arial')
  f.sign(0, 5.47, 0.55, 5.147, 0.466, 'D I N I N G   P L A Z A', '#193d80', '#ffcf61', 'bold SIZE Arial')
  f.sign(-4.555, 4.591, 0.434, 1.722, 0.342, '2239  WAIKOLU', '#f2ebd5', '#3a3732', 'bold SIZE Georgia')
  for (const y of [6.315, 9.312]) {
    f.box(0, y, 0.5, 12.23, 0.162, 1.712, cream)
    for (let j = 0; j < 6; j++) f.box(0, y + 0.16 + j * 0.155, 1.31, 12.16, 0.024, 0.037, 0x679993)
    for (let j = -6; j <= 6; j++) f.box(j * 1.004, y + 0.529, 1.31, 0.039, 0.97, 0.041, 0x679993)
  }
}
export function plazaSigns(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const labels = ['Desi’s Indian Curry', 'Leo’s Taverna', 'FLAVORS  OF  INDIA', 'G R E E K    C U I S I N E']
  labels.forEach((label, i) => {
    c.fillStyle = '#fff4de'
    c.fillRect(0, i * 32, 512, 32)
    c.fillStyle = i % 2 ? '#124898' : '#792019'
    c.font = i % 2 ? 'bold 30px Arial' : 'bold 29px Georgia'
    c.fillText(label, 256, i * 32 + 16, 472)
  })
  // Illustrated sample selections, without prices. Leave the bottom half
  // of the sign atlas for the contact shadows drawn by furniture footprints.
  const cards = [
    ['CURRY', 'Butter Chicken', 'Chicken Tikka', 'Dal Tarka', 'Vegetable Korma'],
    ['VEGETARIAN', 'Chana Masala', 'Dal Tarka', 'Coconut Korma', 'Basmati Rice'],
    ['GYROS', 'Gyro Plate', 'Gyro Sandwich', 'Chicken Kebab', 'Greek Salad'],
  ]
  cards.forEach(([title, ...items], i) => {
    const x = 170 * i
    c.fillStyle = '#fff5e2'
    c.fillRect(x, 128, 170, 128)
    c.fillStyle = i === 2 ? '#183f7a' : '#82241c'
    c.font = 'bold 21px Georgia'
    c.fillText(title, x + 85, 146, 154)
    c.fillRect(x + 15, 160, 140, 2)
    c.font = 'bold 16px Arial'
    c.fillStyle = '#312d28'
    items.forEach((text, j) => c.fillText(text, x + 85, 175 + j * 21, 149))
  })
}
function kitchen(g, greek) {
  // Stainless backsplash, extraction hood, hot line and a separate sink.
  g.box(0, 1.49, -3.58, 3.78, 2.989, 0.071, cream)
  g.box(-0.48, 1.301, -3.492, 2.694, 1.13, 0.076, steel)
  g.put('metal', -0.48, 2.112, -3.009, 2.56, 0.318, 1.025, steel)
  g.put('light', -0.48, 1.934, -2.659, 2.24, 0.029, 0.076, 0xffecb1)
  g.put('metal', -0.48, 0.469, -3.022, 2.638, 0.894, 0.86, steel)
  for (let i = 0; i < 5; i++) {
    const x = -1.49 + i * 0.48
    g.put('tube', x, 0.836, -2.57, 0.057, 0.076, 0.057, i % 2 ? red : ink, 0, Math.PI / 2)
    g.put('tube', x, 0.971, -3.011, 0.394, 0.127, 0.394, ink)
    g.put('tube', x, 1.036, -3.011, 0.352, 0.016, 0.352, i % 2 ? 0xbe6e2d : 0x7d3917)
  }
  g.put('metal', 1.321, 1.051, -3.071, 0.834, 2.06, 0.86, steel)
  g.box(1.07, 1.31, -2.593, 0.038, 0.624, 0.071, ink)
  g.box(-1.51, 0.478, -1.423, 0.665, 0.926, 1.826, steel)
  g.box(-1.51, 0.951, -1.423, 0.53, 0.021, 0.747, ink)
  g.put('metal', -1.781, 1.158, -1.44, 0.041, 0.484, 0.048, steel)
  g.put('metal', -1.629, 1.396, -1.44, 0.336, 0.033, 0.043, steel)
  if (greek) {
    g.box(1.383, 1.294, -1.527, 0.716, 0.971, 0.457, steel)
    g.put('light', 1.381, 1.421, -1.28, 0.41, 0.631, 0.035, 0xea6123)
    g.put('metal', 1.381, 1.49, -1.086, 0.032, 1.045, 0.032, steel)
    for (let j = 0; j < 16; j++)
      g.put(
        'tube',
        1.38,
        1.149 + j * 0.04,
        -1.088,
        0.24 + 0.01 * j,
        0.041,
        0.24 + 0.01 * j,
        j % 3 ? 0xb46935 : 0x683e29,
      )
  } else {
    g.box(0.904, 1.663, -1.841, 1.68, 0.039, 0.339, steel)
    for (let j = 0; j < 8; j++)
      g.put('tube', 0.199 + j * 0.201, 1.786, -1.819, 0.131, 0.223, 0.131, [red, oak, cream][j % 3])
  }
}
function menu(g, x, v) {
  g.box(x, 1.661, v, 0.527, 1.003, 0.02, cream)
  for (let j = 0; j < 5; j++) {
    const y = 2.028 - j * 0.183
    g.put('oval', x - 0.127, y, v + 0.017, 0.201, 0.134, 0.023, [0x9e3f24, 0xe79431, 0x737f41][j % 3])
    for (let i = 0; i < 3; i++)
      g.box(x + 0.095, y + 0.035 - i * 0.034, v + 0.017, 0.183 - i * 0.023, 0.011, 0.011, i ? ink : red)
  }
}
function stall({ frame }, z, index) {
  const g = frame(1.68, z, -Math.PI / 2),
    greek = index === 2,
    featured = greek || index === 3
  frame(3.49, z).foot(3.924, 3.8)
  g.box(0, 0.509, 0, 3.8, 1.019, 0.176, 0xe2d6c4)
  g.box(0, 1.014, 0.055, 3.8, 0.061, 0.421, oak)
  for (let j = -4; j <= 4; j++) g.box(j * 0.418, 0.509, 0.092, 0.012, 0.985, 0.014, 0xc0b099)
  g.box(0, 2.66, -0.045, 3.8, 0.774, 0.25, cream)
  g.box(-1.825, 1.52, -1.821, 0.149, 3.037, 3.681, cream)
  for (const x of [-1.724, 0.146, 1.708]) g.box(x, 1.667, 0.026, 0.069, 1.251, 0.139, ink)
  for (const y of [1.073, 2.259]) g.box(0, y, 0.028, 3.481, 0.058, 0.143, ink)
  if (!featured) {
    g.box(0, 1.674, -0.156, 3.56, 1.321, 0.113, 0x272a2c)
    for (let j = -3; j <= 3; j++) g.box(j * 0.432, 1.655, 0.026, 0.034, 1.185, 0.071, ink)
    g.put('glass', 0, 1.656, 0.076, 3.398, 1.112, 0.022, steel)
    if (index === 1) {
      menu(g, -0.541, 0.106)
      menu(g, 0.062, 0.106)
      g.box(0, 1.772, -0.081, 3.26, 1.018, 0.034, 0x98714d)
      g.put('light', 0, 2.158, -0.037, 2.992, 0.038, 0.034, 0xffdb85)
    }
    return
  }
  kitchen(g, greek)
  if (!greek) {
    g.put('oval', -1.521, 2.588, 0.123, 0.39, 0.39, 0.047, red)
    g.put('oval', -1.521, 2.544, 0.15, 0.239, 0.087, 0.018, cream)
    for (let j = -1; j <= 1; j++) g.box(-1.521 + j * 0.041, 2.622, 0.158, 0.012, 0.066, 0.01, cream, 0.276)
  }
  // Menus sit in front of the sliding glass, with a clear strip on either side.
  if (!greek) {
    g.put('menu', -1.446, 1.769, 0.096, 0.401, 0.826, 0.022, 0)
    g.put('menu', -0.231, 1.769, 0.096, 0.401, 0.826, 0.022, 0xff0000)
  } else {
    g.put('menu', -0.927, 1.78, 0.096, 0.397, 0.806, 0.022, 0x00ff00)
  }
  for (let j = 0; j < 6; j++) {
    const u = -1.33 + j * 0.489
    g.put('tube', u, 1.492, -3.199, 0.22, 0.226, 0.22, steel)
    g.put('tube', u, 1.61, -3.199, 0.238, 0.017, 0.238, ink)
  }
  g.box(-0.097, 1.345, -3.184, 3.15, 0.05, 0.346, steel)
  g.put('stallSign', 0, 2.655, 0.096, 2.68, 0.318, 0.031, greek ? 0xff0000 : 0)
  g.put('stallSign', 0, 2.411, 0.096, 1.414, 0.135, 0.031, greek ? 0xffff00 : 0x00ff00)
  for (let i = 0; i < 4; i++) g.box(1.61 + i * 0.041, 1.666, 0.176, 0.031, 1.157, 0.408, ink)
  for (const x of [-1.171, -0.568]) g.box(x, 1.657, 0.039, 0.043, 1.14, 0.067, ink)
  menu(g, greek ? -1.448 : -0.873, 0.105)
  g.box(0.576, 1.145, 0.028, 0.427, 0.211, 0.137, ink, 0, -0.189)
  g.box(0.576, 1.166, 0.095, 0.366, 0.155, 0.018, 0x839498, 0, -0.189)
  for (let i = 0; i < 3; i++) {
    g.put('tube', 0.919 + i * 0.102, 1.142, 0.052, 0.073, 0.191, 0.073, [red, cream, oak][i])
    g.put('tube', 0.919 + i * 0.102, 1.252, 0.052, 0.048, 0.046, 0.048, ink)
  }
  for (let j = 0; j < 7; j++) g.put('tube', 1.361, 1.059 + j * 0.016, 0.065, 0.252, 0.017, 0.252, cream)
}
function seating(f, z, j) {
  const g = f.frame(-1.612, z, j % 2 ? 0.15 : -0.088)
  g.foot(1.26, 1.897)
  g.put('tube', 0, 0.748, 0, 0.87, 0.049, 0.87, steel)
  g.put('tube', 0, 0.37, 0, 0.077, 0.742, 0.077, ink)
  g.put('tube', 0, 0.026, 0, 0.49, 0.047, 0.49, ink)
  for (const s of [-1, 1]) {
    const v = 0.659 * s
    for (let i = -2; i <= 2; i++) g.box(0, 0.457, v + i * 0.083, 0.423, 0.029, 0.074, steel)
    for (const k of [-1, 1]) {
      for (const a of [-1, 1])
        g.box(0.183 * k, 0.23, v + a * 0.174, 0.029, 0.462, 0.032, steel, 0.063 * k, -0.057 * a)
      g.box(0.187 * k, 0.673, 0.862 * s, 0.028, 0.526, 0.028, steel, 0, 0.104 * s)
    }
    for (let i = 0; i < 3; i++) g.box(0, 0.732 + 0.076 * i, 0.88 * s, 0.422, 0.053, 0.029, steel)
    f.setting(g, 0, 0.233 * s, 0.781)
  }
}
export function plazaPlan(f) {
  for (const z of [-5.122, -12.816, -19.201]) {
    f.bar(-4.387, z, Math.PI / 2, 3.837, ink, oak, cream, true, false)
    f.box(-4.131, 1.545, z - 2.087, 2.694, 3.09, 0.297, cream)
    f.frame(-4.131, z - 2.087).foot(2.641, 0.292)
  }
  for (let j = 0; j < 29; j++) f.box(-0.46, 3.004, -0.127 - j * 0.084, 5.79, 0.091, 0.043, 0xd0cbbb)
  f.put('stallSign', 1.489, 1.977, -1.328, 1.833, 0.286, 0.034, 0xff0000, 0, 0, -Math.PI / 2)
  f.put('stallSign', 1.489, 1.671, -1.328, 1.833, 0.286, 0.034, 0, 0, 0, -Math.PI / 2)
  f.frame(3.49, -21.92).foot(3.924, 2.425)
  f.box(3.458, 1.522, -21.828, 3.612, 3.044, 2.254, cream)
  for (let j = 0; j < 5; j++) {
    stall(f, gyroZ + (2 - j) * 3.8, j)
    seating(f, -2.14 - j * 4.09, j)
    f.fan(-0.341, -2.982 - j * 4.092, ink)
  }
  for (const z of [-1.344, -6.811, -12.329, -17.821, -21.445]) {
    f.box(-0.749, 2.931, z, 4.497, 0.218, 0.37, cream)
    f.bounce(0.601, 2.733, z, 1.286)
  }
  for (let j = 0; j < 2; j++) {
    f.box(0.036, 2.675, -2.83 - j * 18.77, 3.18, 0.57, 0.094, cream)
    for (let i = -16; i <= 16; i++) f.box(0.094 * i, 2.682, -2.769 - j * 18.77, 0.024, 0.485, 0.035, 0xa79071)
  }
  f.frame(3.49, -1.307).foot(3.924, 2.61)
  f.box(3.49, 1.52, -1.32, 3.924, 3.04, 2.639, cream)
  f.box(2.405, 1.24, 0.007, 0.953, 2.451, 0.053, 0xb99361)
}
