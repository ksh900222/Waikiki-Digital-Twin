// Branch-specific public areas. Colours are wall, ceiling, floor, warmth and floor finish.
const oak = 0xb47c46,
  cream = 0xfff3dc,
  ink = 0x241f24,
  tea = 0x572d21,
  brass = 0xc09b53,
  sea = 0x197580,
  red = 0x953228
const R = Math.PI / 2,
  S = [-1, 1]
export const strandFinishes = {
  'Momosan Waikiki': [0xc4ac8f, cream, 0x777577, 0.46, 1],
  'Furusato Sushi': [0x332821, 0x252326, 0x464446, 0.44, 1],
  'Queensbreak Restaurant': [0xefe4d2, 0xdadce0, 0xc0a887, 0.28, 1],
  ShoreFyre: [tea, ink, 0x443c39, 0.76, 1],
  'The Capital Grille': [0x892221, 0xdcc09a, 0x723532, 0.85, 1],
  'Appetito Craft Pizza & Wine Bar': [0x8f542e, 0xac835b, 0x785443, 0.81, 0],
  'TR Fire Grill': [0x463026, 0xc19b77, 0x594038, 0.81, 0],
  'Double Fat Ice Cream': [0xf8f6ed, 0xdad9cf, 0x938778, 0.32, 1],
  'Bikini Burger': [0x534347, 0x332931, 0x596834, 0.49, 1],
  'La Cucaracha Waikiki': [0xca824c, 0xc97545, 0x9a5637, 0.83, 1],
  'Hammerhead Ice Cream Co.': [0x568c96, 0x273c4f, 0xead6b5, 0.22, 1],
  'Maguro Spot': [0x34688f, 0x284359, 0xa89f8f, 0.32, 1],
  'The Cheesecake Factory': [0xd78e5d, 0x964936, 0xc39265, 0.79, 1],
}
function windowFrame(f, x, z, a, l, n) {
  const g = f.frame(x, z, a)
  for (let j = 0; j <= n; j++) g.put('metal', l * (j / n - 0.5), f.h / 2, 0, 0.064, f.h, 0.065, ink)
  for (const y of [0.136, f.h - 0.195]) g.box(0, y, 0, l, 0.089, 0.082, ink)
}
function wicker(f, x, z) {
  f.lamp(x, z, 0.207, 2.326, oak)
  for (let j = 0; j < 9; j++)
    f.put(
      'tube',
      x,
      2.206 + j * 0.036,
      z,
      0.642 - j * 0.034,
      0.019,
      0.642 - j * 0.034,
      j % 2 ? 0xc69461 : 0xa17442,
    )
  f.put('spot', x, 2.191, z, 0.531, 0.024, 0.531, cream)
}
function canopy(f, x, z) {
  const g = f.frame(x, z)
  g.foot(0.34, 0.34)
  g.put('tube', 0, 1.28, 0, 0.042, 2.56, 0.042, ink)
  g.put('tube', 0, 0.061, 0, 0.41, 0.12, 0.41, ink)
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4
    g.box(0.677 * Math.sin(a), 2.365, 0.677 * Math.cos(a), 1.138, 0.044, 1.428, cream, 0, 0.232, a)
    g.put('metal', 0.692 * Math.sin(a), 2.312, 0.692 * Math.cos(a), 0.019, 0.026, 1.424, ink, 0, 0.232, a)
  }
}
function coldCase(f, x, z, l) {
  const g = f.island(x, z, 0, l, cream, ink, 0.69)
  g.put('glass', 0, 0.997, 0, l, 0.62, 0.83, cream)
  for (const s of S) g.box(s * (l / 2 - 0.024), 0.991, 0, 0.043, 0.64, 0.843, cream)
  g.put('light', 0, 1.278, 0.306, l, 0.025, 0.074, cream)
  g.put('metal', 0, 1.329, 0, l, 0.051, 0.833, ink)
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 2; j++) {
      const u = l * ((i + 0.5) / 6 - 0.5)
      g.put('metal', u, 0.741, 0.193 - j * 0.396, l / 6 - 0.043, 0.089, 0.354, 0x9fa1a5)
      const shade =
        f.name === 'Maguro Spot' ? [0xc06045, 0xaa3538, 0xb54828] : [0xeab6b2, cream, tea, 0xaccd97, 0xffc771]
      for (let t = -1; t <= 1; t++)
        g.put(
          'oval',
          u + t * 0.091,
          0.804,
          0.199 - j * 0.392,
          0.155,
          0.136,
          0.309,
          shade[(i + j) % shade.length],
        )
    }
}
// Trace the Honolulu event plan (published by The Capital Grille) in plan coordinates.
// Scale inferred from table spacing. A short vestibule joins the recessed host stand
// to the street portal without moving the three private rooms.
function capital(f) {
  const { frame, put, box, table, round, lamp, host, h, bottles, chair, setting } = f
  const k = 0.059,
    X = (x) => (x - 590) * k,
    Z = (y) => (y - 580) * k
  function wall(x1, z1, x2, z2) {
    const dx = X(x2) - X(x1),
      dz = Z(z2) - Z(z1),
      l = Math.hypot(dx, dz)
    const x = (X(x1) + X(x2)) / 2,
      z = (Z(z1) + Z(z2)) / 2,
      a = Math.atan2(-dz, dx)
    const g = frame(x, z, a)
    g.put('lining', 0, h / 2, 0, l, h, 0.143, red)
    for (const s of S) {
      g.put('board', 0, 0.47, 0.093 * s, l, 0.94, 0.051, tea)
      g.put('metal', 0, 0.963, 0.117 * s, l, 0.046, 0.033, brass)
      g.put('board', 0, h - 0.116, 0.094 * s, l, 0.224, 0.117, tea)
    }
    const n = dx && dz ? Math.ceil(l / 0.46) : 1
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      frame(X(x1) + dx * t, Z(z1) + dz * t, a).foot(l / n, 0.217)
    }
  }
  for (const line of [
    [316, 578, 316, 421],
    [316, 421, 383, 146],
    [383, 146, 708, 146],
    [460, 146, 460, 267],
    [611, 146, 611, 267],
    [438, 267, 501, 267],
    [520, 267, 578, 267],
    [599, 267, 634, 267],
    [659, 267, 708, 267],
    [708, 146, 708, 239],
    [708, 239, 752, 239],
    [752, 239, 752, 307],
    [752, 307, 708, 307],
    [708, 307, 708, 504],
    [708, 534, 708, 578],
    [708, 481, 871, 481],
    [871, 481, 871, 578],
    [871, 578, 547, 578],
    [526, 578, 367, 578],
    [367, 578, 367, 499],
    [544, 461, 708, 461],
    [485, 289, 485, 459],
  ])
    wall(...line)
  host(X(339), Z(449), 1.79)
  const mid = X(341)
  for (const z of [-1.64, -4.21, -6.97]) lamp(mid, z, 0.271, 2.418, cream)
  for (const x of [X(318), X(365)]) {
    const a = x < mid ? R : -R
    const g = frame(x, -2.549, a)
    g.put('board', 0, 1.829, 0, 2.469, 1.289, 0.089, tea)
    g.put('metal', 0, 1.829, 0.05, 2.357, 1.173, 0.024, brass)
    g.box(0, 1.829, 0.077, 2.243, 1.047, 0.032, ink)
    g.put('logo', 0, 1.829, 0.098, 1.99, 0.396, 0.021, cream)
    for (const s of S) g.put('light', s * 1.681, 1.9, 0.071, 0.178, 0.461, 0.174, cream)
  }
  f.planter(X(326), Z(511))
  f.planter(X(358), Z(510))
  for (const x of [403, 436, 540, 662]) {
    const z = Z(475)
    put('board', X(x), h / 2, z, 0.27, h, 0.27, tea)
    frame(X(x), z).foot(0.27, 0.27)
    box(X(x), h - 0.14, z, 0.447, 0.28, 0.447, brass)
  }
  for (const x of [405, 536, 660]) for (const y of [317, 396]) lamp(X(x), Z(y), 0.299, 2.403, cream)
  for (let i = 0; i < 4; i++) f.booth(X(565 + i * 37), Z(571), Math.PI, 1.79, tea, 1)
  for (const z of [182, 228]) bottles(X(452), Z(z), -R, 2.043, 3)

  f.island(X(474), Z(487), 0, 5.24, tea, brass, 0.96)
  for (let j = 0; j < 13; j++) {
    const t = (j + 0.5) / 13,
      u = (t - 0.5) * 1.018,
      x = X(432 + 16 * (2 * t - 1) ** 2),
      z = Z(295 + 160 * t)
    const a = -R - u * 0.69
    const g = f.island(x, z, a, 0.776, tea, 0x4a3026)
    chair(x - 0.819, z, a, tea, true)
    setting(g, 0, 0, 1.04)
    if (j % 3 === 0) lamp(x, z, 0.212, 2.27, cream)
  }
  bottles(X(479), Z(374), -R, 8.42, 4)
  for (let i = 0; i < 5; i++) table(X(390 - i * 9), Z(215 + 34 * i), cream, tea, false, 4, 0.56)
  for (const x of [408, 447, 484]) table(X(x), Z(550), cream, tea, x === 408, 4, 0.78)
  for (const x of [572, 609, 646, 683])
    for (const y of [303, 428, 509]) table(X(x), Z(y), cream, tea, false, 4, 0.785)
  for (const y of [346, 384]) table(X(553), Z(y), cream, tea, false, 4, 0.785)
  for (const x of [611, 647]) for (const y of [352, 383]) round(X(x), Z(y), 0.566, tea, cream, 4)
  for (const y of [314, 364, 414]) f.booth(X(493), Z(y), R, 2.29, tea, 1)
  for (const x of [497, 534, 571]) table(X(x), Z(182), cream, tea, false, 4, 0.785)
  for (const x of [511, 560]) round(X(x), Z(229), 0.813, tea, cream, 6)
  round(X(659), Z(204), 1.561, tea, cream, 12)
  for (const x of [756, 795, 834]) for (const y of [508, 549]) table(X(x), Z(y), cream, tea, false, 4, 0.785)
  for (const [x, y, l] of [
    [533, 204, 5.78],
    [659, 204, 3.67],
    [793, 529, 5.24],
    [607, 368, 6.6],
  ]) {
    const g = frame(X(x), Z(y))
    g.put('light', 0, h - 0.442, 0, l * 0.7, 0.164, 1.13, cream)
    for (const s of S) {
      g.box(0, h - 0.512, 0.56 * s, l * 0.71, 0.045, 0.045, ink)
      g.box(l * 0.35 * s, h - 0.513, 0, 0.045, 0.045, 1.14, ink)
      g.box(l * 0.31 * s, h - 0.208, 0, 0.029, 0.414, 0.03, ink)
    }
  }
  for (const x of [531, 659, 790]) {
    const z = Z(x === 790 ? 484 : 149)
    box(X(x), 1.824, z, 2.74, 1.22, 0.114, brass)
    const panel = frame(X(x), z + 0.074)
    panel.box(0, 1.824, 0, 2.62, 1.107, 0.025, 0x6b96b1)
    panel.box(0, 1.603, 0.024, 2.612, 0.621, 0.026, 0x326989)
    panel.put('oval', -0.69, 2.074, 0.032, 0.374, 0.374, 0.024, 0xffc890)
    for (let j = -4; j <= 4; j++) {
      panel.put(
        'oval',
        j * 0.274,
        1.867 + 0.066 * Math.cos(j),
        0.05,
        0.53,
        0.214 + 0.156 * Math.sin(j),
        0.027,
        0x485b3b,
      )
      panel.box(j * 0.282, 1.468 + 0.088 * Math.sin(j), 0.064, 0.302, 0.019, 0.016, 0x9dc7cc)
    }
    for (const s of S) {
      const g = frame(X(x) + s * 1.911, z + 0.024)
      g.put('board', 0, 1.57, 0, 0.793, 2.72, 0.175, tea)
      for (let j = 0; j < 7; j++)
        for (let k = -1; k <= 1; k++) {
          g.put('tube', k * 0.207, 0.594 + j * 0.328, 0.128, 0.136, 0.222, 0.128, 0x314025)
          g.put('tube', k * 0.207, 0.756 + j * 0.328, 0.128, 0.051, 0.099, 0.051, 0x314025)
          g.box(k * 0.207, 0.594 + j * 0.328, 0.196, 0.1, 0.073, 0.015, cream)
        }
      g.put('glass', 0, 1.604, 0.223, 0.736, 2.412, 0.024, cream)
    }
  }
  for (const z of [Z(348), Z(411)]) f.taps(X(448), z, -R)
}
export const strandPlans = {
  'The Capital Grille': capital,
  'Momosan Waikiki': (f) => {
    const { W, B, d, h, bar, bottles, table, put, box, frame } = f
    bar(-W + 1.66, -d * 0.509, R, d - 2, tea, 0xbab0a0, 0x565353)
    bottles(-W + 0.219, -d * 0.378, R, 4.26, 4)
    f.kitchen(-2.22, B + 0.508, 3.58)
    for (let i = 0; i < 6; i++) {
      const z = -1.49 - i * 1.498
      wicker(f, -W + 1.752, z)
      box(0.312, h - 0.064, z, 0.86, 0.129, 0.593, 0x575453)
      put('light', 0.312, h - 0.133, z, 0.748, 0.014, 0.491, cream)
    }
    f.taps(-W + 1.61, -2.15, R)
    for (let i = 0; i < 4; i++) table(2.492, -1.45 - i * 2.246, oak, oak, true)
    windowFrame(f, W - 0.102, -d / 2, -R, d - 0.5, 4)
    f.slats(0.42, B + 0.177, 0, 2.843, tea)
    f.lightbox(2.876, B + 0.11, 1.857, 0xa7cad2)
    for (let i = 0; i < 4; i++) {
      const z = -1.106 - i * 2.718
      f.planter(W - 0.406, z)
    }
    for (let i = 0; i < 5; i++) f.box(-W + 0.325, 1.56, -1.47 - i * 1.44, 0.34, 3.112, 0.125, 0xb3a996)

    f.planter(W - 0.556, B + 0.541)
    for (const s of S) box(s * 0.524, 1.567, -0.204, 0.056, 3.1, 0.064, tea)
    for (let j = 0; j < 7; j++)
      frame(0.75 + j * 0.437, -0.34).put('board', 0, 1.569, 0, 0.103, 3.102, 0.173, tea, 0, 0, 0.43)
  },
  'Furusato Sushi': (f) => {
    const { W, h, d, bar, frame, box, put } = f
    // Viewed from the back toward Kalakaua, the sushi counter is on the left.
    bar(W - 1.16, -d / 2, -R, d - 1.23, oak, oak, tea, false, false)
    const g = frame(W - 0.984, -d / 2, -R)
    g.put('glass', 0, 1.033, -0.156, d - 1.72, 0.381, 0.445, cream)
    g.put('metal', 0, 1.244, -0.161, d - 1.71, 0.042, 0.462, ink)
    for (let i = 0; i < 13; i++)
      g.box((i - 6) * 0.448, 0.913, -0.14, 0.403, 0.121, 0.269, i % 2 ? red : 0xff9967)
    for (const y of [1.943, 2.433]) {
      g.box(0, y, -0.357, 5.535, 0.045, 0.458, ink)
      for (let j = -9; j <= 9; j++) {
        g.put('tube', j * 0.278, y + 0.159, -0.396, 0.131, 0.265, 0.128, j % 2 ? tea : 0x496842)
        g.put('tube', j * 0.278, y + 0.318, -0.396, 0.058, 0.115, 0.058, oak)
      }
    }
    for (let j = 0; j < 3; j++) f.table(-1.633, -1.54 - j * 2.177, oak, oak)
    for (let j = 0; j < 27; j++) {
      const x = -W + 0.134 + j * 0.132
      put('board', x, h - 0.128, -d / 2, 0.047, 0.213, d, 0x80552f)
      if (j >= 12 && j <= 23) put('board', x, h / 2, -0.075, 0.057, h, 0.129, tea)
    }
    f.slats(-W + 0.11, -d / 2, R, d - 0.18, tea)
    for (let i = 0; i < 4; i++) box(0.21, h - 0.227, -1.084 - 1.789 * i, 0.117, 0.158, 0.156, ink)
  },
  'Queensbreak Restaurant': (f) => {
    const { W, B, h, box, bar, bottles, table } = f
    bar(-0.681, B + 1.81, 0, 5.18, ink, tea, tea)
    bottles(-0.543, B + 0.285, 0, 4.63)
    for (const x of [-3.414, 2.177]) {
      box(x, h / 2, B + 2.164, 0.323, h, 0.351, oak)
      f.frame(x, B + 2.164).foot(0.323, 0.351)
    }
    for (let j = 0; j < 9; j++) box(-3.4 + j * 0.694, h - 0.15, B + 1.939, 0.161, 0.278, 3.441, oak)
    f.taps(-1.354, B + 1.837)
    for (const x of [-2.11, 1.92]) {
      canopy(f, x, -3.087)
      for (const z of [-1.61, -4.58]) table(x, z, cream, sea, false, 2, R)
    }
    for (let i = 0; i < 7; i++) box(W - 0.193, 0.478, -0.548 - 1.47 * i, 0.045, 0.968, 0.043, ink)
    box(W - 0.192, 0.976, -4.944, 0.053, 0.046, 9.81, ink)
    for (let j = 0; j < 11; j++) box(-3.345 + j * 0.359, 1.53, B + 1.344, 0.164, 3.051, 0.148, oak)

    f.put('glass', W - 0.174, 0.483, -4.91, 0.048, 0.956, 9.4, cream)
    f.planter(-3.614, -3.277)
  },
  ShoreFyre: (f) => {
    const { W, h, B, box, put, table } = f
    f.bar(-W + 1.741, -5.328, R, 7.63, sea, tea, oak)
    f.bottles(-W + 0.253, -5.517, R, 6.62)
    for (let j = 0; j < 18; j++)
      put(
        'board',
        0,
        0.103 + j * 0.174,
        B + 0.013,
        11.84,
        0.165,
        0.094,
        [0x644530, 0x90634b, 0x946a51, tea][j % 4],
      )
    for (let j = 0; j < 7; j++)
      box(
        1.842,
        1.356 + j * 0.174,
        B + 0.098,
        4.13 - 0.23 * Math.sin(j),
        0.161,
        0.071,
        j % 2 ? 0x28668a : 0x4496a6,
      )
    for (let j = 0; j < 8; j++) {
      const x = W - 1.183,
        z = -1.347 - 0.398 * j
      box(x, 0.152 + 0.169 * j, z, 1.583, 0.298, 0.398, oak)
      box(x - 0.773, 0.636 + 0.169 * j, z, 0.069, 1.255, 0.07, tea)
    }
    f.frame(W - 1.183, -2.756).foot(1.608, 3.251)
    box(W - 1.951, 1.794, -2.734, 0.139, 0.141, 3.48, tea, 0, 0.4)
    for (const x of [-1.386, 1.952])
      for (let i = 0; i < 4; i++) table(x, -1.657 - i * 2.297, cream, i % 2 ? sea : ink)
    for (let j = -7; j <= 7; j++) {
      const y = h - 0.47 + 0.015 * j * j * 0.48
      box(j * 0.686, y, -4.521, 0.705, 0.016, 0.028, ink, j * 0.021)
      put('spot', j * 0.686, y - 0.071, -4.521, 0.099, 0.141, 0.099, cream)
    }
    f.fan(2.51, -6.99, ink)
    for (let j = 0; j < 8; j++) f.put('board', W - 0.113, 1.52, -0.594 - j * 1.369, 0.167, 3.04, 0.144, oak)
    f.put('logo', 0.151, 2.39, B + 0.172, 2.553, 0.51, 0.081, cream)
  },
  'Appetito Craft Pizza & Wine Bar': (f) => {
    const { B, h, bar, bottles, frame, put, box } = f
    bar(0, B + 1.739, 0, 5.731, ink, 0xe9c695, tea)
    for (const s of S) {
      bottles(s * 1.853, B + 0.245, 0, 2.07, 4)
      put('light', s * 1.853, 2.623, B + 0.329, 2.064, 0.063, 0.472, cream)
      f.table(s * 1.753, -1.461, oak, ink)
    }
    box(0, 1.854, B + 0.268, 1.543, 0.995, 0.176, ink)
    put('logo', 0, 1.86, B + 0.369, 1.511, 0.374, 0.022, cream)
    f.soffit(0, B + 1.159, 6.41, 1.861, oak)
    for (let j = 0; j < 6; j++) {
      const g = frame(0, B + 1.446)
      g.put('metal', j * 0.197 - 0.538, h - 0.404, 0, 0.019, 0.38, 0.021, brass)
      g.put('glass', j * 0.197 - 0.538, h - 0.677, 0, 0.128, 0.176, 0.131, cream)
    }
    const oven = frame(-2.72, -3.422, R)
    oven.foot(1.407, 1.164)
    oven.box(0, 0.53, 0, 1.46, 1.06, 1.15, tea)
    oven.put('oval', 0, 1.21, 0, 1.57, 1.17, 1.24, 0xbd633b)
    oven.put('tube', 0, 1.265, 0.563, 0.544, 0.065, 0.543, ink, 0, R)
    oven.put('light', 0, 1.139, 0.601, 0.368, 0.078, 0.029, 0xff8625)
    oven.put('metal', 0, 2.309, 0, 0.356, 1.551, 0.356, ink)
  },
  'TR Fire Grill': (f) => {
    const { B, W, h, box, put } = f
    f.bar(W - 1.501, -4.061, -R, 6.328, tea, 0xd09862, tea)
    f.bottles(W - 0.251, -4.097, -R, 5.721, 3)
    for (let i = 0; i < 3; i++) {
      const g = f.frame(W - 0.562, -1.919 - i * 2.117, -R)
      g.box(0, 2.484, 0, 1.619, 0.918, 0.102, ink)
      g.box(0, 2.483, 0.055, 1.537, 0.853, 0.012, 0x427348)
      for (let n = -2; n <= 2; n++) g.box(0.27 * n, 2.509, 0.064, 0.009, 0.717, 0.012, cream)
    }
    f.booth(-W + 0.461, -4.445, R, 5.903, tea, 4)
    f.taps(1.917, -3.19, -R)
    for (let i = 0; i < 7; i++) box(0, h - 0.119, -0.647 - i * 1.113, 2 * W, 0.181, 0.126, tea)
    for (const z of [-2.071, -5.139]) {
      for (let j = -2; j <= 2; j++) {
        const x = -0.618 + j * 0.274,
          y = 2.035 + 0.119 * ((j * j) % 3)
        box(x, (h + y) / 2, z, 0.017, h - y, 0.017, ink)
        put('oval', x, y, z, 0.254, 0.307, 0.255, brass)
        put('spot', x, y - 0.092, z, 0.19, 0.189, 0.188, cream)
      }
      f.bounce(-0.621, 2.041, z, 1.384)
    }
    f.host(-1.895, -0.893)
  },
  'Double Fat Ice Cream': (f) => {
    const { B, h, box, put } = f
    const x = 0.149,
      z = -3.816
    f.island(x, z, 0, 2.39, cream, cream)
    for (let j = -22; j <= 22; j++) {
      box(x + 0.052 * j, 0.492, z + 0.427, 0.018, 0.971, 0.039, 0xd8cfc1)
      box(x + 0.052 * j, 2.376, z + 0.39, 0.026, 0.581, 0.084, 0xebd6b7)
    }
    for (const s of S) box(x + s * 1.161, 1.528, z + 0.389, 0.078, 1.054, 0.091, cream)
    box(x, 2.709, z + 0.31, 2.682, 0.069, 1.344, cream)
    put('logo', x, 0.569, z + 0.467, 1.02, 0.353, 0.038, cream)
    f.screen(0.925, 1.66, -4.291, 0.682)
    f.till(-0.618, z, 1.041)
    f.kitchen(-0.43, B + 0.593, 3.839)
    for (let j = 0; j < 9; j++) box(-2.404, 0.91 + j * 0.168, -4.092, 2.293, 0.116, 0.134, cream, 0, 0.33)
    f.island(-2.42, -4.005, 0, 2.235, cream, cream, 0.818)
    f.table(2.442, -1.638, cream, cream)
    f.booth(3.648, -3.779, -R, 3.352, cream, 1, cream)
    f.lamp(0.986, -3.211, 0.135, 2.272, cream)
  },
  'Bikini Burger': (f) => {
    const { h, box, put } = f
    f.island(-1.452, -3.056, 0, 3.484, ink, 0xd2447b)
    box(-1.452, 0.547, -2.642, 3.428, 0.794, 0.042, 0xca3875)
    put('logo', -1.452, 0.561, -2.611, 2.845, 0.55, 0.022, cream)
    f.kitchen(-1.593, -5.788, 3.394)
    box(-1.493, 2.437, -3.384, 3.891, 0.44, 0.536, ink)
    for (const x of [-3.301, 0.324]) box(x, 1.468, -3.19, 0.119, 2.277, 0.13, ink)
    f.till(-0.525, -3.041, 1.045)
    for (let i = 0; i < 10; i++) {
      put('tube', -2.86 + i * 0.137, 1.171, -2.91, 0.091, 0.248, 0.089, i % 2 ? cream : 0xbd4128)
      put('cone', -2.86 + i * 0.137, 1.321, -2.91, 0.068, 0.091, 0.067, cream)
    }
    for (const z of [-1.589, -4.537]) f.table(2.018, z, 0xec91af, cream)
    for (let i = 0; i < 59; i++) {
      const x = -3.485 + i * 0.118,
        l = 3 + Math.floor(4.9 * (0.5 + 0.5 * Math.cos(i * 1.728)))
      for (let j = 0; j < l; j++)
        put(
          'oval',
          x + 0.042 * Math.sin(j * 2),
          h - 0.244 - j * 0.104,
          -1.886 + 0.098 * Math.sin(i * 3),
          0.15,
          0.189,
          0.177,
          j === 0 ? 0x48542b : [0xb05999, 0xfcdfeb, 0xe6b0c2, 0x8b5686][i % 4],
        )
    }
    box(0, h - 0.147, -1.887, 7.03, 0.143, 0.307, ink)
  },
  'La Cucaracha Waikiki': (f) => {
    const { B, W, h, put, box } = f
    f.bar(0.47, B + 1.855, 0, 7.82, red, oak, tea)
    f.bottles(0.41, B + 0.274, 0, 7.532)
    for (const s of S) {
      f.booth(s * (W - 0.496), -4.136, -s * R, 5.721, red, 3)
      for (let j = 0; j < 3; j++) {
        const x = s * 1.832,
          z = -1.597 - j * 2.325
        f.table(x, z, oak, j === 1 ? red : cream, false, 2, R)
        for (let t = -1; t <= 1; t++) {
          put('tube', x + t * 0.116, 0.915, z + 0.157, 0.078, 0.219, 0.078, t === 1 ? red : 0xe8bb43)
          put('tube', x + t * 0.116, 1.069, z + 0.157, 0.046, 0.092, 0.045, ink)
        }
        for (let k = 0; k < 5; k++)
          for (let n = 0; n < 2; n++)
            put(
              'tube',
              x + s * 0.961,
              0.736 + 0.064 * n,
              z + (k - 2) * 0.069,
              0.047,
              0.009,
              0.047,
              tea,
              0,
              0,
              R,
            )
      }
    }
    for (let j = -4; j <= 4; j++) {
      const c = [0x2169ff, 0xffb237, 0xf12d36, 0x16a76a][(j + 4) % 4]
      put('light', j * 1.237, h - 0.077, -4.316, 1.182, 0.062, 0.103, c)
      put('spot', j * 1.237, h - 0.122, -4.316, 0.151, 0.171, 0.157, c)
    }
    f.fan(0, -2.17, tea)
    f.taps(-1.451, B + 1.838)
  },
  'Hammerhead Ice Cream Co.': (f) => {
    const { B, W, h, box, put } = f
    coldCase(f, 1.983, -2.74, 2.812)
    coldCase(f, 1.983, -5.051, 2.812)
    f.till(3.176, -2.693, 1.354)
    f.bottles(1.531, B + 0.411, 0, 3.86, 3)
    for (let i = 0; i < 3; i++) f.table(-2.551, -1.771 - i * 2.294, cream, ink, true)
    for (let j = 0; j < 5; j++) put('light', 0, h - 0.089, -1.129 - j * 1.512, 1.748, 0.086, 0.328, 0xc2f5fa)
    box(-2.941, 1.771, -0.249, 1.581, 1.108, 0.123, ink)
    for (let j = 0; j < 32; j++) {
      const a = (j * Math.PI) / 16
      put(
        'light',
        -2.941 + 0.666 * Math.sin(a),
        1.771 + 0.425 * Math.cos(a),
        -0.176,
        0.144,
        0.027,
        0.022,
        0x108eff,
        Math.atan2(-0.425 * Math.sin(a), 0.666 * Math.cos(a)),
      )
    }
    put('logo', -2.941, 1.771, -0.169, 1.292, 0.248, 0.014, cream)
    f.screen(1.534, 2.18, B + 0.637, 2.771)
  },
  'Maguro Spot': (f) => {
    const { B, W, h, box, put } = f
    coldCase(f, -0.87, -2.763, 2.734)
    f.island(1.673, -2.76, 0, 2.388, ink, cream)
    f.till(1.899, -2.759, 1.044)
    f.kitchen(-1.627, B + 0.67, 3.881)
    f.bottles(2.347, B + 0.309, 0, 2.346, 2)
    for (let j = 0; j < 4; j++)
      put('menu', -1.903 + j * 0.661, 1.579, -2.743, 0.608, 0.436, 0.044, cream, 0, -0.12)
    f.lightbox(-0.352, -5.337, 4.163, 0x87b8c5)
    for (let i = 0; i < 5; i++)
      put(
        'oval',
        -1.821 + i * 0.735,
        1.414 + 0.31 * Math.sin(i * 2),
        -5.219,
        0.644,
        0.247,
        0.062,
        0x3a6598,
        0.246,
      )
    f.lamp(-0.953, -2.849, 0.147, 2.526, cream)
  },
  'The Cheesecake Factory': (f) => {
    const { B, W, h, d, box, put } = f
    for (const s of S) {
      f.booth(s * (W - 0.414), B + 3.174, -s * R, 4.751, 0x782e24, 3, oak)
      f.table(s * 1.428, -1.556, cream, tea, true)
      f.planter(s * 2.238, -0.49)
      box(s * 2.468, h / 2, -2.973, 0.354, h, 0.488, 0xe3ac76)
      put('tube', s * 2.468, 1.257, -0.414, 0.045, 2.514, 0.045, ink)
      put('cone', s * 2.468, 2.381, -0.414, 0.214, 0.323, 0.214, tea, Math.PI)
      put('spot', s * 2.468, 2.647, -0.414, 0.086, 0.269, 0.092, 0xffa536)
    }
    for (const y of [h - 0.529, h - 0.108]) box(0, y, -1.24, 2 * W, 0.062, 0.067, ink)
    for (let j = 0; j < 12; j++)
      box(-W + ((j + 0.5) * W) / 6, h - 0.321, -1.24, 0.635, 0.042, 0.045, ink, j % 2 ? 0.741 : -0.741)
    for (let j = 0; j < 3; j++) {
      f.lamp(0.123, -3.842 - j * 1.961, 0.271, 2.32, cream)
      for (const s of S) {
        box(s * (W - 0.179), 1.53, -3.221 - j * 1.836, 0.32, 3.051, 0.24, 0xd8804b)
        put('light', s * (W - 0.363), 1.939, -3.221 - j * 1.836, 0.124, 0.436, 0.183, cream)
      }
    }
    f.fan(0, -4.043, ink)
    f.soffit(0, B + 0.654, 4.852, 1.216, tea)
    f.bottles(0, B + 0.28, 0, 3.661, 3)
  },
}
