// 159 Kaʻiulani Ave, OSM 320760979. Unit 105 opens to Kūhiō according to
// alocafehawaii.com/contact. Hoku identifies #102 on hokuesim.com.
// The split between the two shops and all sales depths are photographic estimates.
export const aloCafe = 'Alo Cafe',
  hoku = 'Hoku Wireless',
  smoke = "Smokey's"
export const units = {
  [aloCafe]: [3.74, -0.198, 0.576, '105호 · 쿠히오 쪽'],
  [hoku]: [5.48, 0.184, 0.659, '102호 · 쿠히오 쪽'],
  [smoke]: [4.46, -1.484, 0.641, '108호 · 카이울라니 쪽'],
}
export const laneViews = {
  [aloCafe]: {
    entry: ['105호 입구', -0.198, -0.43, 0.04, -0.167],
    bowls: ['과일과 계산대', -0.91, -1.72, 0.56, -0.367],
    gifts: ['기념품 선반', 0.393, -2.419, 1.715, -0.15],
    glass: ['쇼윈도 안쪽', 0.922, -2.248, 3.085, -0.096],
  },
  [hoku]: {
    entry: ['102호 입구', 0.184, -0.45, 0.003, -0.118],
    phones: ['휴대폰 진열장', -0.891, -1.581, -0.19, -0.25],
    cases: ['케이스와 액세서리', 0.193, -4.856, -0.113, -0.106],
    glass: ['쿠히오 거리', 1.162, -2.065, 2.995, -0.14],
  },
  [smoke]: {
    entry: ['108호 입구', -1.484, -0.414, 0.38, -0.112],
    cabinets: ['벽면 유리 진열장', -0.55, -3.519, -1.196, -0.137],
    till: ['계산대와 통로', 0.261, -2.374, -0.511, -0.338],
    glass: ['출입문 옆 창', 0.594, -1.944, 2.91, -0.138],
  },
}
const cream = 0xfff6e5,
  black = 0x252326,
  mint = 0x91daca,
  steel = 0x9ca0a3,
  wood = 0x98643f
const signs = 'bold SIZE Arial'
function portal(g, name) {
  const [w, x, r] = units[name],
    panels = []
  for (const side of [-1, 1]) {
    const start = x + side * r,
      len = w / 2 - side * start
    const n = len > 2.4 ? 2 : 1
    if (len > 0.16)
      for (let i = 0; i < n; i++) {
        const u = start + (side * len * (i + 0.5)) / n
        panels.push([u, 0, 0.097, len / n - 0.046, 3.11])
        g.box(u, 3.24, 0.439, len / n, 0.052, 0.061, black)
        if (i) g.box(start + (side * i * len) / n, 3.79, 0.419, 0.049, 3.11, 0.083, black)
      }
    for (const u of [start, (side * w) / 2]) g.box(u, 3.79, 0.414, 0.051, 3.11, 0.088, black)
  }
  panels.push([x, 1.272, 0.097, 2 * r, 0.558])
  g.room(0, 3.79, 0.31, w, 3.11, name, 3, panels, [x, r, 0.035, 0])
  g.box(x, 4.776, 0.421, 2 * r, 0.069, 0.098, black)
  g.box(0, 2.287, 0.423, w, 0.098, 0.096, black)
  g.box(x, 2.254, 0.666, r * 1.93, 0.042, 0.674, black)
  const leaf = g.sub(x - r, 0.416, -1.47)
  leaf.pane(r, 3.485, 0, 2 * r, 2.46)
  for (const y of [2.293, 3.24, 4.686]) leaf.box(r, y, 0, r * 2, 0.061, 0.062, black)
  leaf.box(r * 2, 3.49, 0, 0.049, 2.45, 0.073, black)
  leaf.box(r * 2 - 0.117, 3.427, -0.054, 0.027, 0.345, 0.029, steel)
  if (name === aloCafe) {
    g.sign(x, 5.005, 0.469, 1.076, 0.32, '105', '#eee8dd', '#594d46', 'SIZE Georgia')
    g.sign(1.107, 4.638, 0.467, 1.28, 0.217, 'PLANT BASED', '#373a36', '#fffbeb', signs)
    g.sign(1.107, 4.037, 0.469, 1.197, 0.391, 'ALO', '#fff7ef', '#534443', 'SIZE Georgia')
    g.sign(1.107, 3.653, 0.469, 0.784, 0.249, 'CAFE', '#fff7ef', '#534443', 'SIZE Arial')
    g.sign(1.107, 2.783, 0.469, 1.337, 0.516, 'AÇAÍ  •  BOWLS', '#ae6273', '#fff5e8', signs)
  } else if (name === hoku) {
    g.sign(1.841, 3.822, 0.472, 1.577, 0.414, 'SIM CARD', '#223451', '#ffffff', signs)
    g.sign(1.841, 2.78, 0.472, 1.587, 0.322, 'TRAVEL eSIM', '#107698', '#ffffff', signs)
    g.sign(-1.69, 2.765, 0.472, 1.563, 0.427, 'HOKU WIRELESS', '#fbf2db', '#9e2b1f', signs)
    const flag = g.sub(-1.12, 0.532, -0.49)
    flag.pole(0, 3.92, 0, 0.036, 3.29, steel)
    for (let i = 0; i < 13; i++)
      flag.box(
        0.271 + i * 0.003,
        3.968 + i * 0.105,
        0.04 * Math.sin(i * 0.41),
        0.54 + i * 0.006,
        0.109,
        0.018,
        0xc62638,
      )
    flag.sign(0.284, 4.646, 0.061, 0.513, 0.178, 'SIM', '#c62638', '#ffffff', signs)
  } else {
    g.sign(0.038, 4.722, 0.47, 1.69, 0.507, 'Smokey’s', '#155d43', '#ffdf34', 'bold italic SIZE Georgia')
    g.sign(0.04, 4.348, 0.47, 1.55, 0.205, 'Waikiki, Hawaii', '#155d43', '#ffffec', signs)
    g.sign(1.6, 4.64, 0.47, 0.852, 0.395, 'KAVA', '#ffdf45', '#234829', signs)
    for (const [i, label] of ['GLASS', 'ACCESSORIES', 'GIFTS'].entries())
      g.sign(-0.04, 3.053 - i * 0.221, 0.472, 1.218, 0.18, label, '#302626', '#fff9e1', signs)
    // Hand-built sunset and leaves on the printed window panel.
    g.solid('pole', 1.397, 3.77, 0.47, 1.052, 0.013, 1.052, 0xf17b26, Math.PI / 2)
    for (let i = -3; i <= 3; i++)
      g.box(1.378 + i * 0.079, 4.092, 0.488, 0.087, 0.59, 0.024, i % 2 ? 0x74af33 : 0x367635, 0, -i * 0.4)
    for (let i = 0; i < 6; i++) g.box(1.4, 3.59 - i * 0.099, 0.494, 1.23 - i * 0.079, 0.039, 0.023, 0x422346)
  }
}
function arcade(g, width) {
  g.box(0, 3.79, 0.156, width, 3.12, 0.186, black)
  g.solid('plaster', 0, 5.46, 0.638, width, 0.247, 1.55, cream)
  g.box(0, 5.327, 0.736, width, 0.044, 1.301, 0x694732)
  for (let j = -2; j <= 2; j++) g.solid('glow', j * 1.78, 5.294, 0.967, 0.246, 0.045, 0.18, cream)
  for (let i = -16; i <= 16; i++) g.box((i * width) / 33, 5.98, 1.36, 0.031, 0.859, 0.042, black)
  g.box(0, 6.417, 1.36, width, 0.062, 0.082, black)
  g.box(0, 5.638, 1.36, width, 0.052, 0.082, black)
  for (const s of [-1, 1])
    g.solid('plaster', s * (width / 2 - 0.081), 3.818, 0.475, 0.162, 3.21, 0.755, cream)
  for (let i = 0; i < 14; i++)
    for (let j = 0; j < 4; j++)
      g.box(
        ((i - 6.5) * width) / 14,
        2.225,
        0.535 + j * 0.525,
        width / 14 - 0.008,
        0.029,
        0.516,
        [0x999593, 0xbcafa3, 0x9c9b94, 0xbebbb4][(i + j * i + j) % 4],
      )
}
export function laneFront(g, name, width) {
  arcade(g, width)
  if (name === hoku) {
    portal(g.sub(-1.94, 0), hoku)
    portal(g.sub(2.84, 0), aloCafe)
    g.solid('plaster', 0.884, 3.79, 0.485, 0.16, 3.11, 0.679, cream)
    return
  }
  // The former café bay is on the north wing. Align 108 with the map
  // pin, retaining the unnamed glazing further west, without another entry.
  if (name === aloCafe) portal(g.sub(0.88, 0), smoke)
  for (const [x, l] of name === aloCafe
    ? [
        [-2.95, 3.19],
        [3.855, 1.425],
      ]
    : [[0, width - 0.27]]) {
    const count = Math.ceil(l / 1.62)
    g.box(x, 3.789, 0.322, l, 3.11, 0.044, 0x534a41)
    for (let i = 0; i < count; i++) {
      const u = x + l * ((i + 0.5) / count - 0.5)
      g.pane(u, 3.79, 0.427, l / count - 0.059, 3.04)
      g.box(u - l / count / 2, 3.79, 0.45, 0.059, 3.1, 0.076, black)
      g.box(u, 3.142, 0.441, l / count, 0.068, 0.086, black)
      g.box(u, 4.964, 0.441, l / count, 0.081, 0.08, black)
      for (let k = -3; k <= 3; k++)
        g.box(
          u + (k * l) / count / 7,
          4.11,
          0.374,
          l / count / 7 - 0.016,
          1.59,
          0.032,
          k % 2 ? 0x9f9583 : 0x837569,
        )
    }
  }
}
export const laneFinishes = {
  [aloCafe]: [0xfaf4eb, 0xfffaf4, 0x734f37, 0.3, 1],
  [hoku]: [0xe4c895, 0xefe8da, 0x8b8580, 0.29, 0],
  [smoke]: [0xf2ebdf, 0xe3ded6, 0xdfcba5, 0.25, 0],
}
const colors = [0x243853, 0xb14738, 0xf4c557, 0xc3e0d1, 0x683c64, 0x3e8f93, 0xf2dcb8]
function counter(g, len, height, tone) {
  g.foot(len, 0.78)
  g.box(0, height / 2, 0, len, height, 0.754, tone)
  g.box(0, height, 0, len + 0.028, 0.053, 0.777, cream)
  g.box(0, 0.082, 0.375, len, 0.154, 0.014, black)
}
function cafe({ frame, till, plant, B, bounce }) {
  const { put, box } = frame()
  const bar = frame(-0.545, -3.376)
  counter(bar, 2.598, 1.04, cream)
  for (let j = 0; j < 37; j++) bar.box((j - 18) * 0.07, 0.552, 0.379, 0.014, 0.824, 0.022, 0xdfddd5)
  for (const h of [0.654, 1.078]) bar.box(0, h, 0.067, 2.672, 0.067, 0.893, mint)
  for (const x of [-1.21, 1.21]) bar.put('tube', x, 0.866, 0.43, 0.029, 0.415, 0.029, steel)
  bar.put('glass', 0, 0.867, 0.451, 2.419, 0.385, 0.013, cream)
  till(-1.22, -3.155, 1.104)
  for (let j = -2; j <= 2; j++) {
    const x = j * 0.425
    bar.put('cone', x, 0.759, 0.376, 0.293, 0.124, 0.214, j % 2 ? mint : linen, Math.PI)
    for (let i = 0; i < 8; i++)
      bar.put(
        'oval',
        x + 0.089 * Math.sin(i * 2.4),
        0.827 + (i % 3) * 0.017,
        0.37 + 0.059 * Math.cos(i * 2.4),
        0.071,
        0.064,
        0.073,
        [0xcc3436, 0x743366, 0xffc555, 0x92ac37][(i + j + 4) % 4],
      )
  }
  for (let i = 0; i < 5; i++) {
    const x = -0.36 + i * 0.231
    bar.put('tube', x, 1.228, 0.1, 0.146, 0.231, 0.144, i % 2 ? steel : 0xb3d8ce)
    for (let k = -2; k <= 2; k++) bar.box(x + k * 0.019, 1.395, 0.108, 0.011, 0.211, 0.012, wood, k * 0.128)
  }
  const shelf = frame(1.686, -2.709, -Math.PI / 2)
  shelf.foot(2.522, 0.343)
  for (let j = 0; j < 5; j++) {
    const y = 0.469 + j * 0.407
    shelf.box(0, y, 0, 2.52, 0.038, 0.332, mint)
    for (let k = 0; k < 11; k++) {
      const x = (k - 5) * 0.218
      if (j === 2 || (j === 4 && k < 6)) {
        const color = [cream, mint, 0xf5c6bf][k % 3]
        shelf.put('tube', x, y + 0.108, 0, 0.145, 0.179, 0.145, color)
        shelf.put('tube', x, y + 0.197, 0, 0.124, 0.006, 0.124, 0x805b44)
        shelf.put('loop', x + 0.081, y + 0.117, 0, 0.099, 0.112, 0.025, color)
        shelf.put('tube', x, y + 0.119, 0.072, 0.058, 0.009, 0.057, wood, 0, Math.PI / 2)
        continue
      }
      const tone = [0xd6b18f, 0xc87d72, 0x8cb3b2, cream, 0x718673, 0x907284][(Math.floor(k / 3) + j) % 6]
      shelf.put('cone', x, y + 0.164, 0, 0.196, 0.283, 0.13, tone)
      shelf.box(x, y + 0.298, 0, 0.17, 0.029, 0.068, tone)
      shelf.box(x, y + 0.176, 0.057, 0.117, 0.108, 0.011, cream)
      shelf.put('oval', x, y + 0.182, 0.066, 0.059, 0.071, 0.007, j % 2 ? wood : 0xb9665b)
    }
  }
  // Copper pineapple and leaf crown by the point of sale.
  bar.put('oval', 1.03, 1.305, 0.118, 0.26, 0.413, 0.256, 0xb57641)
  for (let j = 0; j < 7; j++) {
    const a = (j * Math.PI * 2) / 7
    bar.put(
      'oval',
      1.03 + Math.sin(a) * 0.052,
      1.569,
      0.12 + Math.cos(a) * 0.052,
      0.047,
      0.276,
      0.069,
      0x43623c,
      0.405,
      0,
      a,
    )
  }
  for (let j = 0; j < 8; j++) {
    const x = -1.03 + j * 0.296
    bar.put('cone', x, 0.992, 0.488, 0.091, 0.129, 0.016, j % 2 ? cream : 0xeb9a98, 0, Math.PI)
  }
  for (let i = 0; i < 41; i++) box(-1.807 + i * 0.09, 1.535, B + 0.027, 0.017, 3.06, 0.029, 0xe7dcd1)
  counter(frame(0, B + 0.434), 3.64, 0.94, 0xf9f3eb)
  put('menu', 0.555, 1.988, B + 0.12, 2.097, 0.982, 0.044, cream)
  for (let j = 0; j < 3; j++) {
    const x = -1.562 + j * 0.377
    box(x, 1.086, B + 0.47, 0.297, 0.241, 0.353, steel)
    put('glass', x, 1.421, B + 0.47, 0.271, 0.427, 0.271, cream)
    put('tube', x, 1.338, B + 0.47, 0.207, 0.263, 0.207, [0xd48347, 0x67456f, mint][j])
    box(x, 1.64, B + 0.47, 0.284, 0.036, 0.284, black)
  }
  plant(1.51, 0.985, B + 0.578)
  for (const [x, y, r] of [
    [-0.745, 2.496, 0.587],
    [1.035, 2.782, 0.47],
    [-0.176, 2.797, 0.274],
  ]) {
    put('tube', x, y, B + 0.103, r, 0.067, r, wood, 0, Math.PI / 2)
    for (let k = 1; k < 5; k++)
      put('loop', x, y, B + 0.148, k * 0.201 * r, k * 0.201 * r, 0.034, k % 2 ? 0xb8834b : cream)
  }
  bounce(-0.615, 2.568, -3.04, 0.82)
}
const linen = 0xd4ab78
function phoneWall(g, len) {
  g.foot(len, 0.366)
  g.box(0, 1.288, -0.084, len, 2.556, 0.126, linen)
  const n = Math.floor(len / 0.189)
  for (let j = 0; j < 7; j++) {
    const y = 0.391 + j * 0.306
    g.box(0, y - 0.126, 0.063, len, 0.027, 0.191, steel)
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 0.188
      g.box(x, y, 0.024, 0.158, 0.239, 0.072, colors[(i * 7 + j * 11 + Math.floor(i / 3) + (i % 2)) % 7])
      g.box(x, y + 0.079, 0.064, 0.097, 0.042, 0.014, cream)
      g.box(x - 0.038, y - 0.002, 0.064, 0.037, 0.042, 0.013, black)
      g.box(x, y - 0.087, 0.064, 0.111, 0.016, 0.012, linen)
      g.box(x, y + 0.126, 0.016, 0.018, 0.049, 0.012, steel)
    }
  }
}
function wireless({ frame, B, till, bounce }) {
  const { box, put } = frame()
  phoneWall(frame(-0.429, B + 0.212), 4.077)
  phoneWall(frame(-2.54, -3.334, Math.PI / 2), 5.446)
  phoneWall(frame(2.54, -4.982, -Math.PI / 2), 3.033)
  const display = frame(-1.338, -3.357)
  counter(display, 1.842, 0.392, linen)
  for (const x of [-0.894, 0.894]) display.put('metal', x, 0.819, 0, 0.035, 0.857, 0.758, steel)
  for (const y of [0.799, 1.219]) display.put('glass', 0, y, 0, 1.838, 0.028, 0.769, cream)
  display.put('glass', 0, 0.801, 0.37, 1.809, 0.841, 0.022, cream)
  for (let j = 0; j < 2; j++)
    for (let i = -3; i <= 3; i++) {
      const x = i * 0.241,
        y = 0.576 + j * 0.391
      display.box(x, y, 0.192, 0.166, 0.289, 0.139, j ? cream : colors[i + 3])
      display.box(x, y, 0.266, 0.126, 0.228, 0.014, black)
      display.box(x, y, 0.275, 0.098, 0.177, 0.009, colors[3 - i])
    }
  for (const side of [-1, 1]) {
    display.put('metal', -0.055 + side * 0.563, 1.901, 0, 0.041, 1.329, 0.335, black)
    display.put('metal', -0.055, 1.901 + side * 0.631, 0, 1.162, 0.047, 0.335, black)
  }
  for (let j = 0; j < 3; j++) {
    const y = 1.31 + j * 0.356
    display.put('glass', -0.055, y, 0, 1.115, 0.018, 0.298, cream)
    for (let i = -2; i <= 2; i++) {
      const x = -0.055 + i * 0.213
      display.put('upholstery', x, y + 0.147, 0.037, 0.135, 0.277, 0.051, black, 0, -0.129)
      display.box(x, y + 0.142, 0.069, 0.121, 0.221, 0.015, colors[i + j + 2], 0, -0.129)
      display.box(x, y + 0.1, 0.081, 0.082, 0.014, 0.009, cream, 0, -0.129)
      display.box(x, y + 0.03, 0.077, 0.14, 0.06, 0.039, steel)
    }
  }
  display.put('glass', -0.055, 1.92, 0.144, 1.16, 1.281, 0.019, cream)
  display.put('logo', -0.064, 2.398, 0.16, 1.091, 0.191, 0.023, cream)
  display.put('tube', 0.978, 2.513, 0.02, 0.98, 0.071, 0.443, cream, 0, Math.PI / 2)
  display.put('menu', 0.978, 2.509, 0.065, 0.868, 0.295, 0.018, cream)
  const service = frame(1.978, -2.542, -Math.PI / 2)
  counter(service, 2.942, 0.972, linen)
  till(1.886, -2.741, 1.008)
  service.put('menu', 0, 0.592, 0.392, 2.337, 0.599, 0.012, cream)
  for (let i = 0; i < 3; i++) {
    const x = 1.881 + i * 0.255
    box(x, 1.117, -1.465, 0.182, 0.242, 0.227, black)
    box(x, 1.123, -1.344, 0.149, 0.183, 0.023, colors[i])
  }
  put('logo', 0.058, 2.779, B + 0.044, 2.237, 0.291, 0.04, cream)
  bounce(-1.249, 2.65, -2.567, 0.7)
}
function vitrine(g, len) {
  g.foot(len, 0.569)
  g.put('board', 0, 0.417, 0, len, 0.834, 0.557, 0x634939)
  for (let i = 0; i < 6; i++) g.box(0, 0.106 + i * 0.132, 0.28, len, 0.018, 0.013, black)
  const n = Math.ceil(len / 1.277)
  for (let i = 0; i <= n; i++)
    g.put('metal', (i / n - 0.5) * (len - 0.045), 1.827, 0.247, 0.044, 1.989, 0.057, black)
  g.put('glass', 0, 1.828, 0.24, len, 1.965, 0.018, cream)
  for (let j = 0; j < 6; j++) {
    const y = 0.856 + j * 0.388
    g.put('metal', 0, y, 0, len, 0.028, 0.485, steel)
    if (j === 5) break
    if (j % 2 === 0) g.put('light', 0, y + 0.345, 0.067, len, 0.02, 0.043, cream)
    const count = Math.floor(len / 0.237)
    for (let i = 0; i < count; i++) {
      const x = (i - (count - 1) / 2) * 0.233,
        c = [0x964c37, 0x462f23, 0x405955, 0x85b6ae, 0xcb9a58, 0xe7d5b8, 0x512941][
          (Math.floor(i / 3) + j * 5) % 7
        ]
      if ((i * 17 + j * 3) % 11 < 2) continue
      if (j === 1 || j === 3) {
        const r = 0.061 + 0.019 * ((j + i) % 5)
        g.put('oval', x, y + 0.099, 0.087, r, 0.151, 0.126, c)
        g.put('tube', x, y + 0.181, 0.087, 0.043, 0.188, 0.043, c, ((i % 3) - 1) * 0.34)
        g.put('tube', x, y + 0.028, 0.087, 0.109, 0.026, 0.127, c)
      } else {
        g.box(x, y + 0.128, 0.067, 0.149, 0.219, 0.181, c)
        g.box(x, y + 0.176, 0.161, 0.133, 0.021, 0.011, linen)
        g.box(x, y + 0.119, 0.163, 0.109, 0.092, 0.01, cream)
      }
    }
  }
}
function showroom({ frame, B, h, till, bounce }) {
  const { put, box } = frame()
  vitrine(frame(-1.918, -3.939, Math.PI / 2), 6.01)
  vitrine(frame(1.918, -3.594, -Math.PI / 2), 6.082)
  vitrine(frame(-0.746, B + 0.338), 2.679)
  const desk = frame(-0.938, -4.49)
  counter(desk, 1.249, 0.931, 0x6b4b38)
  till(-0.99, -4.27, 0.964)
  box(0.976, 1.129, B + 0.06, 1.111, 2.258, 0.048, 0x3b3034)
  box(0.917, 1.09, B + 0.093, 0.859, 2.179, 0.054, 0x2d3346)
  for (let i = 0; i < 11; i++)
    box(Math.sin(i * 2.91) * 0.743, 0.006, -0.718 - i * 0.507, 0.227, 0.011, 0.226, black, 0, 0, 0.21 + i)
  for (let i = 0; i < 4; i++) put('spot', 0, h - 0.047, -1.01 - i * 1.631, 0.534, 0.066, 0.534, cream)
  bounce(0.1, 2.656, -3.879, 0.48)
}
export const lanePlans = { [aloCafe]: cafe, [hoku]: wireless, [smoke]: showroom }
