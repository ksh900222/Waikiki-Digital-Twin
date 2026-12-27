// Royal Hawaiian Ave, facing the street (+Z). Approximate fit to the
// 349 gable and 339 #101 window bays, with estimated dining room depths.
export const italy = 'Little Italy',
  harumi = 'Izakaya Harumi'
export const gableBay = (x, z) => Math.hypot(x + 107.6, z + 375.6) < 0.08
const black = 0x211f21,
  ivory = 0xf5ecd7,
  red = 0xbe171e,
  wood = 0x78452a,
  chrome = 0xc2bdb1,
  gold = 0xffd28c
export const restaurantViews = {
  [italy]: {
    entry: ['박공지붕 아래 입구', 0, -0.72, 0.27, -0.12],
    case: ['전시차와 타일 바닥', -0.86, -1.16, 0.66, -0.29],
    salon: ['안쪽 테이블', -0.55, -6.3, 0.74, -0.14],
    glass: ['쇼윈도와 거리', -0.87, -3.85, -2.8, -0.04],
  },
  [harumi]: {
    entry: ['노렌 아래 입구', -1, -0.63, 0.12, -0.11],
    case: ['초밥 진열대', -0.25, -2.35, -1, -0.18],
    salon: ['벽화와 부스 좌석', -0.1, -4.06, 1.54, -0.15],
    glass: ['창가와 보도', 0.04, -2.08, 2.55, -0.06],
  },
}
function front(f, name, edges, index) {
  const panes = [],
    height = 3.1,
    y = 2.235 + height / 2
  for (const [i, x] of edges.entries()) {
    f.box(x, y, 0.08, 0.073, height, 0.12, black)
    if (!i) continue
    const w = x - edges[i - 1] - 0.074,
      u = x - (w + 0.074) / 2
    if (i !== index) {
      panes.push([u, -0.37, 0.079, w, 2.28])
      f.box(u, 2.28, 0.1, w, 0.094, 0.115, black)
    }
    f.box(u, 4.595, 0.08, w, 0.072, 0.118, black)
    panes.push([u, 1.18, 0.079, w, 0.66])
  }
  f.room(0, y, 0, 2 * edges.at(-1), height, name, 3, panes, [
    (edges[index - 1] + edges[index]) / 2,
    (edges[index] - edges[index - 1]) / 2,
    0.04,
    0,
  ])
}
export function gable(work) {
  const f = work.frame(-107.6, -375.6, -2.3312).sub(0, 0.55)
  front(f, italy, [-3.3, -2, -0.84, 0.84, 2, 3.3], 3)
  f.box(0, 2.222, 1.096, 11.38, 0.057, 3.37, 0xbba996)
  for (let i = 0; i < 23; i++) f.box(0, 5.41 + 0.151 * i, 0.23, 11.39 - i * 0.49, 0.147, 0.46, ivory)
  f.box(0, 6.014, 0.492, 5.06, 0.653, 0.105, black)
  f.box(0, 7.796, 0.501, 0.104, 1.84, 0.11, wood)
  for (let j = 0; j < 13; j++) f.box(0, 6.5 + j * 0.152, 0.471, 7.57 - j * 0.509, 0.024, 0.045, 0x94806c)
  for (const s of [-1, 1]) {
    f.beam([0, 8.92, 0.51], [s * 5.9, 5.279, 0.51], 0.19, wood)
    f.beam([0, 8.83, 0.625], [s * 5.85, 5.22, 0.625], 0.108, ivory)
    f.box(s * 4.47, 3.78, 0.062, 2.31, 3.17, 0.27, 0xe3c4a4)
    const l = f.sub(4.48 * s, 0.26)
    for (let j = -6; j <= 6; j++)
      for (const k of [-1, 1]) {
        const t = j * 0.366,
          a = Math.max(-1.06, -1.31 - t),
          b = Math.min(1.06, 1.31 - t)
        l.beam([a, 3.91 + k * (a + t), 0.08], [b, 3.91 + k * (b + t), 0.08], 0.059, wood)
      }
    for (let j = 0; j < 18; j++)
      l.box(Math.sin(j * 2) * 0.96, 2.72 + 0.057 * j, 0.164, 0.184, 0.281, 0.149, j % 2 ? 0x305236 : 0x60713c)
    l.box(0, 2.478, 0.325, 2.08, 0.481, 0.568, wood)
  }
  f.box(0, 5.28, 0.91, 7.61, 0.096, 1.76, 0xd5b688, 0, 0, 0.242)
  f.sign(
    -0.28,
    6.014,
    0.553,
    4.35,
    0.635,
    'L I T T L E   I T A L Y',
    '#2d211c',
    '#fc5a48',
    'bold SIZE Georgia',
  )
  for (let i = 0; i < 3; i++)
    f.box(2.035 + i * 0.149, 6.012, 0.61, 0.149, 0.234, 0.039, [0x218348, ivory, red][i])
  for (let j = -8; j <= 8; j++) {
    const x = j * 0.609,
      y = 6.455 + 0.012 * j * j
    f.beam([x - 0.305, y - 0.012 * j, 0.72], [x + 0.305, y + 0.012 * j, 0.72], 0.021, black)
    f.box(x, y - 0.077, 0.72, 0.037, 0.16, 0.037, black)
    f.solid('glow', x, y - 0.188, 0.72, 0.096, 0.121, 0.096, gold)
  }
  for (const s of [-1, 1]) f.lamp(s * 2.66, 4.9, 0.58, 3)
}
export function izakaya(base) {
  const f = base.sub(-1.72, 0.45)
  front(f, harumi, [-3.45, -1.79, -0.21, 1.69, 3.45], 2)
  f.box(0.07, 5.828, 0.138, 8.38, 1.01, 0.4, ivory)
  f.box(1.66, 6.38, 1.023, 11.65, 0.19, 2.69, ivory)
  f.box(-3.82, 3.851, 0.09, 0.718, 3.29, 0.37, ivory)
  f.box(5.47, 3.85, 0.083, 4, 3.295, 0.339, 0xdfcdb2)
  f.box(5.47, 3.78, 0.273, 3.34, 1.37, 0.076, 0x393c3d)
  f.sign(5.47, 4.721, 0.348, 3.35, 0.375, 'MONEY   EXCHANGE', '#2a3031', '#faf3ed', 'bold SIZE Arial')
  for (const x of [4.01, 5.47, 6.93]) f.box(x, 3.78, 0.341, 0.071, 1.43, 0.088, ivory)
  f.sign(-0.08, 5.792, 0.36, 2.88, 0.736, 'Izakaya Harumi', '#ffebc6', '#50251c', 'italic bold SIZE Georgia')
  for (let j = 0; j < 13; j++) {
    const x = (j - 6) * 0.061
    f.box(-2.019 + x, 5.604, 0.361, 0.062, Math.sqrt(0.172 - x * x), 0.042, j < 6 ? 0xff9c32 : 0xe85d22)
  }
  for (let j = 0; j < 5; j++) f.box(-1.64 + 0.318 * j, 4.382, 0.194, 0.309, 0.424, 0.026, ivory)
  for (const x of [-3.21, -1.72, 1.38, 3.31]) {
    f.box(x, 5.927, 1.66, 0.028, 0.819, 0.029, black)
    f.solid('glow', x, 5.321, 1.66, 0.292, 0.562, 0.29, gold)
    for (const s of [-1, 1]) f.box(x, 5.321 + 0.29 * s, 1.66, 0.203, 0.046, 0.203, black)
    f.sign(x, 5.32, 1.819, 0.246, 0.32, '酒', '#ffda96', '#342120', 'bold SIZE serif')
    f.lamp(x, 5.06, 1.66, 1.72)
  }
  f.box(1.32, 2.989, 0.792, 1.27, 0.072, 0.64, wood)
  for (const s of [-1, 1]) {
    const x = 1.32 + s * 0.898
    f.box(1.32 + s * 0.49, 2.604, 0.792, 0.061, 0.748, 0.48, wood)
    f.box(x, 2.69, 0.792, 0.469, 0.067, 0.47, 0xb98c5a)
    for (const a of [-1, 1])
      for (const b of [-1, 1]) f.box(x + a * 0.189, 2.465, 0.792 + b * 0.19, 0.04, 0.491, 0.041, wood)
    for (let j = -2; j <= 2; j++) f.box(x + s * 0.22, 2.926, 0.792 + j * 0.1, 0.039, 0.473, 0.038, wood)
  }
}
// Section-built red display coupe. Local +Z points down the hood.
function coupe(g) {
  g.foot(1.91, 4.28)
  g.box(0, 0.353, 0, 1.81, 0.287, 4.18, red)
  g.box(0, 0.559, -0.53, 1.83, 0.241, 3.15, red)
  g.box(0, 0.581, 1.343, 1.773, 0.184, 1.549, red, 0, 0.113)
  g.box(0, 0.813, -0.39, 1.618, 0.361, 1.636, 0x242e35)
  g.box(0, 0.872, 0.352, 1.594, 0.064, 0.968, 0x364448, 0, 0.497)
  g.box(0, 1.117, -0.494, 1.546, 0.081, 0.951, black)
  g.box(0, 0.88, -1.335, 1.595, 0.082, 0.895, black, 0, -0.568)
  g.box(0, 0.371, 2.114, 1.85, 0.13, 0.097, black)
  g.box(0, 0.702, -1.963, 1.84, 0.104, 0.31, red)
  for (const s of [-1, 1]) {
    g.put('oval', s * 0.773, 0.521, 1.314, 0.368, 0.297, 1.319, red)
    g.put('oval', s * 0.773, 0.563, -1.305, 0.366, 0.301, 1.534, red)
    g.box(s * 0.923, 0.553, -0.212, 0.029, 0.092, 0.193, black)
    for (let j = 0; j < 4; j++) g.box(s * 0.933, 0.508 + j * 0.038, -0.632, 0.028, 0.018, 0.63, red)
    g.box(s * 0.785, 0.883, 0.346, 0.033, 0.018, 0.903, chrome, 0, 0.5)
    g.box(s * 0.81, 0.874, 0.361, 0.048, 0.082, 0.957, red, 0, 0.491)
    g.box(s * 0.809, 0.838, -0.887, 0.065, 0.523, 0.1, black)
    g.box(s * 0.915, 0.401, -0.077, 0.036, 0.069, 3.96, black)
    g.box(s * 0.944, 0.791, 0.261, 0.235, 0.096, 0.135, red)
    g.box(s * 0.634, 0.37, 2.171, 0.287, 0.068, 0.027, 0xea882c)
    g.box(s * 0.627, 0.609, 1.931, 0.398, 0.021, 0.205, 0x422c29, 0, 0.113)
    for (let j = 0; j < 9; j++)
      g.box(s * 0.641, 0.704 - 0.004 * j, 1.112 + j * 0.035, 0.316, 0.018, 0.019, black, 0, 0.113)
    for (const z of [-1.32, 1.341]) {
      g.put('tube', s * 0.846, 0.337, z, 0.654, 0.223, 0.654, black, Math.PI / 2)
      g.put('tube', s * 0.961, 0.337, z, 0.447, 0.023, 0.447, chrome, Math.PI / 2)
      g.put('tube', s * 0.975, 0.337, z, 0.374, 0.019, 0.374, black, Math.PI / 2)
      for (let i = 0; i < 5; i++)
        g.box(s * 0.988, 0.337, z, 0.022, 0.039, 0.391, chrome, 0, (i * Math.PI) / 5)
      g.put('tube', s * 1.009, 0.337, z, 0.09, 0.023, 0.09, 0xeab942, Math.PI / 2)
    }
  }
}
export function trattoria({ frame, bar, table, lamp, box, bottles, booth, B, planter }) {
  coupe(frame(1.44, -3.57, -0.116))
  for (let x = -5; x < 6; x++)
    for (let j = 0; j < 12; j++)
      box(1.52 + x * 0.362, 0.007, -1.55 - j * 0.362, 0.354, 0.012, 0.354, (j + x) % 2 ? 0xa99a88 : 0xe8dece)
  bottles(0, B + 0.23, 0, 5.84)
  bar(0, B + 1.592, 0, 5.43, black, wood, black)
  booth(-2.88, -3.87, Math.PI / 2, 5.52, 0x6b241f, 3, wood)
  for (const z of [-2.03, -3.87, -5.71]) lamp(-2.114, z, 0.215, 2.17, gold)
  table(1.583, -6.883, wood, black)
  planter(2.83, -0.643)
  for (let i = 0; i < 12; i++) {
    const z = -0.73 - i * 0.45
    box(-3.177, 1.669, z, 0.088, 1.302, 0.436, i % 2 ? wood : 0x523226)
    for (let j = 0; j < 4; j++) box(-3.119, 1.211 + j * 0.297, z, 0.068, 0.026, 0.433, chrome)
  }
  for (let j = 0; j < 4; j++) {
    const g = frame(3.14, -1.73 - j * 1.53, -Math.PI / 2)
    g.box(0, 1.72, 0, 1.224, 1.281, 0.061, wood)
    g.box(0, 1.72, 0.047, 1.13, 1.192, 0.036, ivory)
    for (let i = 0; i < 7; i++)
      g.put(
        'oval',
        Math.sin(i * 5 + j) * 0.34,
        1.72 + Math.cos(i * 4) * 0.378,
        0.077,
        0.24,
        0.34,
        0.016,
        [red, black, 0x567041][(i + j) % 3],
        i,
      )
  }
}
export function sushiRoom({ bar, bottles, lamp, frame, setting, box, put, B, kitchen }) {
  kitchen(0, B + 0.28, 5.73)
  bottles(-3.14, -4.437, Math.PI / 2, 5.953, 4)
  const g = bar(-1.98, -4.532, Math.PI / 2, 5.741, black, black, wood)
  for (const s of [-1, 1]) {
    const x = s * 1.411
    g.put('glass', x, 1.27, -0.132, 2.439, 0.418, 0.47, ivory)
    g.put('metal', x, 1.485, -0.13, 2.46, 0.04, 0.491, chrome)
    g.put('light', x, 1.444, 0.065, 2.4, 0.024, 0.026, gold)
    for (let j = -5; j <= 5; j++) {
      g.put(
        'oval',
        x + j * 0.208,
        1.139,
        -0.034,
        0.184,
        0.084,
        0.216,
        [0xee874e, 0xa52f28, ivory, 0x698833][(j + 5) % 4],
      )
    }
  }
  g.put('tube', 0, 1.249, 0, 0.216, 0.419, 0.216, chrome)
  for (let i = 0; i < 13; i++) {
    const x = 0.254 * Math.sin(7 * i),
      z = 0.179 * Math.cos(i),
      y = 1.725 + 0.09 * Math.sin(i * 9)
    g.box(x * 0.5, 1.554, z * 0.5, 0.013, 0.484, 0.013, 0x566631, -x * 2, z * 2)
    g.put('oval', x, y, z, 0.082, 0.153, 0.068, i % 3 ? 0x935390 : 0xc392cf)
  }
  for (let j = 0; j < 3; j++) {
    const z = -1.764 - j * 2.27,
      t = frame(2.327, z, Math.PI / 2)
    t.foot(2, 1.752)
    t.put('board', 0, 0.758, 0, 0.879, 0.068, 1.734, 0xe0bb87)
    t.box(0, 0.379, 0, 0.281, 0.744, 1.129, black)
    for (const s of [-1, 1]) {
      t.box(s * 0.754, 0.241, 0, 0.492, 0.47, 1.724, black)
      t.box(s * 0.958, 0.763, 0, 0.112, 0.687, 1.733, black)
      for (const k of [-1, 1]) {
        setting(t, s * 0.261, k * 0.427, 0.797)
        t.put('tube', s * 0.246, 0.851, k * 0.427, 0.128, 0.097, 0.128, 0x763427)
      }
    }
    lamp(2.24, z, 0.321, 2.192, 0xf2be70)
    for (let k = -3; k <= 3; k++) put('tube', 2.24, 2.192 + k * 0.042, z, 0.651, 0.009, 0.651, wood)
  }
  const wall = frame(3.338, -4.035, -Math.PI / 2)
  for (let j = 0; j < 15; j++) {
    const x = (j - 7) * 0.462
    wall.box(x, 2.268, 0.031, 0.413, 0.672, 0.034, ivory)
    wall.put('stallSign', x, 2.324, 0.057, 0.356, 0.254, 0.011, 0)
    wall.put('oval', x, 2.083, 0.056, 0.09, 0.091, 0.015, red)
    wall.put('light', x, 1.917, 0.114, 0.051, 0.063, 0.058, gold)
    for (let i = 0; i < 3; i++) {
      const y = 0.886 + i * 0.414
      wall.box(x, y, 0.015, 0.457, 0.408, 0.033, (j + i) % 3 ? 0xe8cf9d : 0xe2b491)
      wall.put('stallSign', x, y + 0.13, 0.047, 0.44, 0.098, 0.011, (j + i) % 2 ? 0xff0000 : 0xffff00)
      for (let k = 0; k < 5; k++) wall.box(x + 0.09, y - 0.112 + k * 0.038, 0.041, 0.194, 0.013, 0.009, wood)
      wall.put('oval', x - 0.106, y - 0.052, 0.048, 0.153, 0.179, 0.015, (i + j) % 3 ? black : red)
      wall.put('oval', x - 0.106, y - 0.067, 0.058, 0.114, 0.117, 0.012, ivory)
      for (const s of [-1, 1])
        wall.box(x - 0.106 + s * 0.022, y - 0.052, 0.067, 0.016, 0.009, 0.008, black, s * 0.31)
      wall.box(x - 0.106, y - 0.094, 0.069, 0.046, 0.009, 0.008, red, Math.sin(j) * 0.117)
    }
  }
}
export function scrolls(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  ;['旬 魚', 'いらっしゃいませ', '居酒屋 はるみ', 'お品書き'].forEach((t, j) => {
    c.fillStyle = j ? '#dec29c' : '#fff1d7'
    c.fillRect(0, j * 64, 512, 64)
    c.fillStyle = j % 2 ? '#932319' : '#211c1a'
    c.font = 'bold 56px serif'
    c.fillText(t, 256, j * 64 + 32, 506)
  })
}
