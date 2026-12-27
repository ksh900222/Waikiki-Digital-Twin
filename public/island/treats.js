// The two pizza rooms represent different dates. Dimensions are inferred
// from the display widths, case rows, floor tiles and customer aisles.
const cream = 0xfff4de,
  coal = 0x282831,
  steel = 0xc2c8c9,
  wood = 0xc6854e,
  R = Math.PI / 2
export const treatFinishes = {
  'Slice of Waikiki': [0xf8f4e9, 0xeae6da, 0xb9afa4, 0.46, 1],
  'Slice of Waikiki Pizza': [0xded7ba, 0x4a4035, 0x958570, 0.57, 1],
  'Il Gelato Hawaii': [0xf8c7d3, 0xfff4e5, 0xa47050, 0.39, 0],
  'Il Gelato': [0xf6f2ec, 0xf9f9f7, 0xcfc9b9, 0.39, 1],
  'Waffle and Berry': [0xfff1c7, 0xebe4ca, 0xba895b, 0.52, 0],
}
function pizza(g, u, y, v, size) {
  g.put('tube', u, y, v, size, 0.019, size, steel)
  g.put('tube', u, y + 0.026, v, size * 0.96, 0.043, size * 0.96, 0xbe7133)
  g.put('tube', u, y + 0.048, v, size * 0.86, 0.018, size * 0.86, 0xf8c56b)
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4,
      r = size * 0.353 * Math.sqrt((i + 0.5) / 14)
    g.put(
      'tube',
      u + Math.cos(a) * r,
      y + 0.061,
      v + Math.sin(a) * r,
      size * 0.133,
      0.009,
      size * 0.133,
      i % 4 ? 0xb5381c : 0x814028,
    )
  }
}
function cabinet(g, y, width, height, depth) {
  for (const s of [-1, 1]) {
    const edge = s * (width / 2 - 0.016)
    g.put('glass', edge, y + height / 2, 0, 0.014, height, depth, cream)
    for (const z of [-1, 1])
      g.put('metal', edge, y + height / 2, z * (depth / 2 - 0.015), 0.024, height, 0.024, steel)
    g.put('metal', 0, y + height, s * (depth / 2 - 0.015), width, 0.028, 0.031, steel)
  }
  g.put('glass', 0, y + height / 2, depth / 2, width, height, 0.012, cream)
  g.put('glass', 0, y + height, 0, width, 0.014, depth, cream)
  g.put('light', 0, y + height - 0.021, -depth * 0.36, width - 0.06, 0.021, 0.023, cream)
}
function ceiling(f, count) {
  for (let j = 0; j < count; j++)
    for (const side of [-1, 1]) {
      const z = (-(j + 0.5) * f.d) / count,
        x = side * f.W * 0.5
      f.box(x, f.h - 0.027, z, 1.21, 0.048, 0.62, steel)
      f.put('light', x, f.h - 0.054, z, 1.144, 0.018, 0.57, cream)
      if (j % 2 === 0) f.bounce(x, f.h - 0.1, z, 0.56)
    }
}
function seaside(f) {
  const { frame, W, B } = f
  const c = f.island(-0.35, -3.835, 0, 6.386, 0x335564, 0xe8e3d9)
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 22; i++) {
      const u = (i - 10.5) * 0.28 + ((j % 2) - 0.5) * 0.14
      c.box(
        u,
        0.172 + j * 0.123,
        0.396,
        0.274,
        0.117,
        0.022,
        [0x315668, 0x386574, 0x447584, 0x2c5165][(i * 7 + j * j) % 4],
      )
    }
  const rack = frame(0.69, -3.835)
  cabinet(rack, 1.04, 3.182, 0.82, 0.753)
  for (let j = 0; j < 2; j++) {
    const y = 1.068 + j * 0.384
    rack.put('metal', 0, y, 0, 3.127, 0.029, 0.67, steel)
    for (let i = -2; i <= 2; i++) pizza(rack, i * 0.609, y + 0.031, 0, 0.541)
  }
  f.till(-2.69, -3.79, 1.04)
  f.kitchen(-1.42, B + 0.32, 5.346)
  for (const s of [-1, 1]) f.screen(-1.45 + s * 1.271, 2.453, -5.33, 2.48)
  const mural = frame(W - 0.06, -3.24, -R)
  // Raised wave and sun on the side wall.
  mural.put('tube', 0, 1.617, 0, 2.843, 0.043, 2.843, 0xe2b561, 0, R)
  mural.put('tube', 0, 1.617, 0.022, 2.653, 0.041, 2.653, cream, 0, R)
  for (let i = -13; i <= 13; i++)
    mural.box(
      i * 0.102,
      1.57 + 0.32 * Math.sin(i * 0.25),
      0.054,
      0.139,
      0.15,
      0.036,
      0xd4a044,
      0.66 * Math.cos(i * 0.25),
    )
  mural.put('logo', 0, 1.01, 0.061, 2.12, 0.378, 0.022, cream)
  f.bar(-W + 0.46, -1.564, R, 2.614, coal, wood, cream)
  ceiling(f, 3)
}
function windowPizza(f) {
  const { frame, put, box, h, W } = f,
    z = -2.584
  frame(0, z).foot(2 * W, 0.776)
  for (const s of [-1, 1]) {
    const span = W - 1.421
    box(s * (1.421 + span / 2), h / 2, z, span, h, 0.27, 0xefe6c9)
    put('metal', s * 1.429, 1.267, z + 0.151, 0.06, 2.534, 0.06, steel)
  }
  box(0, h - 0.307, z, 2.864, 0.624, 0.29, 0x583726)
  put('logo', 0, h - 0.292, z + 0.157, 1.552, 0.294, 0.024, cream)
  box(0.894, 1.22, z, 1.018, 2.436, 0.102, 0x89928e)
  put('glass', 0.894, 1.217, z + 0.067, 0.938, 2.318, 0.021, cream)
  put('metal', 0.364, 1.24, z + 0.104, 0.072, 2.49, 0.148, steel)
  box(-0.522, 0.144, z, 1.752, 0.287, 0.682, coal)
  const rack = frame(-0.522, z)
  cabinet(rack, 0.286, 1.744, 0.711, 0.658)
  for (let j = 0; j < 2; j++) {
    rack.put('metal', 0, 0.304 + j * 0.334, 0, 1.736, 0.022, 0.604, steel)
    for (let i = -1; i <= 1; i++) pizza(rack, i * 0.526, 0.326 + j * 0.334, 0, 0.481)
  }
  box(-0.522, 1.033, z, 1.826, 0.067, 0.785, cream)
  put('menu', -0.522, 2.139, z + 0.08, 1.779, 0.682, 0.116, cream)
  put('menu', 0.036, 1.444, z + 0.063, 0.633, 0.746, 0.083, cream)
  put('light', -0.821, 1.806, z + 0.13, 1.151, 0.025, 0.028, 0xff6394)
  f.kitchen(0, f.B + 0.335, 4.07)
  f.planter(1.849, -1.935)
  f.bounce(-0.534, 1.78, z + 0.12, 1)
}
const flavors = [
  0xeccfb1, 0x7d482e, 0xf7b36f, 0xb7cc66, 0xffb5c8, 0xffe696, 0xf9ead1, 0x783d45, 0xabc6a0, 0xdbc4a5,
]
function gelatoCase(f, x, z, a, n, dark) {
  const w = n * 0.347 + 0.126,
    g = f.frame(x, z, a)
  g.foot(w, 1.026)
  g.box(0, 0.381, 0, w, 0.742, 1.002, dark ? coal : cream)
  g.put('metal', 0, 0.755, 0, w, 0.044, 1.023, steel)
  cabinet(g, 0.78, w, 0.583, 1.013)
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < n; i++) {
      const u = (i - (n - 1) / 2) * 0.347,
        v = (j - 0.5) * 0.447,
        c = flavors[(i + j * 3) % 10]
      g.put('metal', u, 0.802, v, 0.338, 0.076, 0.439, steel)
      g.box(u, 0.842, v, 0.307, 0.044, 0.405, c)
      for (let r = -1; r <= 1; r++)
        g.put('oval', u + 0.019 * r, 0.856, v + 0.133 * r, 0.295, 0.122, 0.168, c, 0.16 * r)
      g.box(u, 0.932, v + 0.168, 0.147, 0.069, 0.014, cream, 0, -0.23)
    }
}
function gelato(f) {
  const { W, B, put, frame, box } = f
  const royal = f.name === 'Il Gelato Hawaii'
  if (royal) {
    gelatoCase(f, -0.36, -3.084, 0, 11, true)
    const cash = f.island(2.567, -3.074, 0, 1.875, wood, cream)
    for (let j = 0; j < 24; j++)
      cash.put('board', -0.895 + j * 0.078, 0.517, 0.411, 0.042, 0.881, 0.041, 0x985335)
    f.till(2.748, -3.07, 1.04)
    box(0.474, 1.527, B, 7.873, 3.05, 0.116, 0x42989b)
    for (let i = -1; i <= 1; i++) f.screen(0.357 + i * 2.09, 2.398, B + 0.125, 2.04)
    const panel = frame(-4.186, -3.547)
    panel.foot(2.2, 4.478)
    panel.box(0, 1.532, 0, 2.2, 3.063, 4.478, 0xf6b2c4)
    const left = frame(-3.076, -3.492, R)
    for (const sign of [-1, 1]) {
      for (let k = 0; k < 12; k++)
        left.box(
          sign * (0.58 + k * 0.033),
          0.104 + k * 0.186,
          0.023,
          0.081,
          0.213,
          0.023,
          0x337e78,
          -sign * 0.176,
        )
      for (let k = -4; k <= 4; k++)
        left.put(
          'oval',
          sign * 0.995 + k * 0.198,
          2.427 - 0.028 * k * k,
          0.037,
          0.931,
          0.112,
          0.034,
          0x3b8c81,
          -k * 0.271,
        )
    }
    const cupboard = frame(-2.673, -3.46)
    cupboard.foot(0.756, 1.026)
    cupboard.put('board', 0, 1.058, 0, 0.738, 2.116, 0.998, wood)
    for (let i = -4; i <= 4; i++) cupboard.put('board', i * 0.084, 1.123, 0.514, 0.048, 1.974, 0.029, 0x95593e)
    for (const side of [-1, 1])
      for (let k = -3; k <= 3; k++) {
        const a = k * 0.28
        left.put(
          'oval',
          side * 0.826 + 0.47 * Math.sin(a),
          0.48 + 0.145 * Math.cos(a),
          0.031,
          0.103,
          0.953,
          0.024,
          0x457776,
          -a,
        )
      }
    f.planter(-2.671, -3.362, 2.116)
    for (let j = 0; j < 2; j++) {
      const x = j * 3.114 - 1.567
      box(x, 1.272, B + 0.584, 0.67, 0.616, 0.516, steel)
      box(x, 1.414, B + 0.853, 0.59, 0.201, 0.054, coal)
      for (let k = -1; k <= 1; k++) put('tube', x + k * 0.189, 1.179, B + 0.869, 0.041, 0.254, 0.048, steel)
    }
  } else {
    gelatoCase(f, -1.281, -3.15, R, 13, false)
    f.island(1.303, -5.118, 0, 4.086, cream, 0xd6b994)
    f.till(0.317, -5.081, 1.04)
    const pastries = frame(2.349, -5.114)
    cabinet(pastries, 1.04, 1.704, 0.865, 0.706)
    for (let j = 0; j < 3; j++) {
      pastries.put('glass', 0, 1.067 + j * 0.257, 0, 1.66, 0.021, 0.668, cream)
      for (let i = -2; i <= 2; i++)
        pastries.put('oval', i * 0.294, 1.142 + j * 0.257, 0, 0.237, 0.141, 0.217, j % 2 ? 0xda9951 : 0xc38252)
    }
    put('board', 0, 1.53, B, 2 * W, 3.051, 0.148, 0xb49172)
    put('logo', -0.617, 1.964, B + 0.097, 2.936, 0.531, 0.024, cream)
    for (let j = 0; j < 2; j++) {
      const x = 1.934 + j * 0.865
      box(x, 2.197, B + 0.12, 0.825, 1.28, 0.074, coal)
      put('menu', x, 2.197, B + 0.168, 0.784, 1.216, 0.025, cream)
    }
    f.soffit(2.526, -6.63, 3.835, 2.222, 0xe5d4ad)
    const side = frame(-W + 0.115, -3.474, R)
    for (let j = -1; j <= 1; j++) side.put('menu', j * 1.612, 2.239, 0, 1.574, 0.945, 0.069, cream)
    f.bar(W - 0.46, -2.306, -R, 3.541, 0xfbf3df, wood, cream)
  }
  const back = frame(0, B + 0.526)
  back.foot(6.718, 0.794)
  back.put('board', 0, 0.49, 0, 6.718, 0.98, 0.727, royal ? wood : cream)
  for (let j = 0; j < 11; j++) {
    const x = -2.83 + j * 0.546
    back.put('tube', x, 1.179, 0, 0.157, 0.392, 0.157, j % 2 ? cream : steel)
    back.put('tube', x, 1.394, 0, 0.164, 0.044, 0.164, coal)
  }
  ceiling(f, 3)
}
function waffle(f) {
  const { B, W, h, put, box } = f
  f.island(0.14, B + 3.021, 0, 5.831, wood, 0xcbae82)
  f.kitchen(-0.131, B + 0.378, 6.123)
  f.till(1.717, B + 3.143, 1.04)
  for (const j of [-1, 0, 1]) {
    f.screen(j * 1.934, 2.369, B + 0.482, 1.885)
    f.lamp(j * 1.964, B + 3.089, 0.223, 2.291, 0xc98a42)
  }
  f.bar(-W + 0.46, -4.595, R, 7.741, 0x562826, 0x9a4226, cream, false)
  const west = f.frame(-W + 0.087, -4.521, R)
  west.put('logo', 0, 2.06, 0, 3.184, 0.593, 0.058, cream)
  for (let j = -8; j <= 8; j++)
    west.put('oval', 0.42 * j, h - 0.297 + 0.126 * Math.cos(j), 0.018, 0.128, 0.119, 0.13, 0xc24635)
  for (let i = 0; i < 4; i++) {
    const art = f.frame(W - 0.068, -1.945 - i * 2.31, -R)
    art.box(0, 1.842, 0, 1.326, 0.998, 0.06, 0x602f19)
    art.box(0, 1.842, 0.033, 1.227, 0.896, 0.023, cream)
    art.box(0, 1.841, 0.053, 1.096, 0.786, 0.024, [0x5b936b, 0xa66852, 0x779daa, 0xb48b63][i])
    for (let j = -2; j <= 2; j++)
      art.put('oval', j * 0.157, 1.817 + 0.093 * Math.sin(j), 0.086, 0.115, 0.484, 0.022, 0xf9d891, -j * 0.244)
    const z = -1.82 - i * 2.368
    f.table(2.863, z, wood, 0x67432d)
    f.table(-0.736, z, 0x73442c, coal)
    for (let k = 0; k < 3; k++)
      put('tube', -0.737 + k * 0.012, 0.827 + 0.036 * k, z, 0.248, 0.036, 0.248, 0xd99846)
    for (let k = -2; k <= 2; k++)
      put(
        'oval',
        -0.722 + k * 0.032,
        0.936,
        z + 0.046 * Math.cos(k * 2),
        0.064,
        0.06,
        0.056,
        k % 2 ? 0x3a3043 : 0xb42932,
      )
  }
  for (const side of [-1, 1]) {
    box(side * 2.27, h - 0.07, -6.14, 0.095, 0.137, 12.27, cream)
    f.planter(side * 3.269, -10.068)
  }
  ceiling(f, 6)
}
export const treatPlans = {
  'Slice of Waikiki': seaside,
  'Slice of Waikiki Pizza': windowPizza,
  'Il Gelato Hawaii': gelato,
  'Il Gelato': gelato,
  'Waffle and Berry': waffle,
}
