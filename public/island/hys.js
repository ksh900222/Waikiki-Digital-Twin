// Hy's 2024 floor plan pp. 1–4. Positions use the plan's 409 x 346
// dining footprint. Absolute scale and the two stair heights are estimates.
export const hys = "Hy's Steakhouse"
export const hysViews = {
  entry: ['입구와 서가 아치', 7.81, -0.88, 0.011, -0.033],
  host: ['안내대와 와인장', 7.47, -1.39, 1.15, -0.051],
  case: ['라이브러리 다이닝', 8.166, -3.723, -0.012, 0.038],
  grill: ['키아베 그릴', 6.38, -15.32, 0.35, -0.067],
  lounge: ['바와 무대', -1.317, -5.39, 0.161, -0.063],
  library: ['서쪽 다이닝룸', -7.031, -11.54, -0.637, -0.062],
  glass: ['커튼과 입구 유리', 7.242, -3.693, 2.95, -0.069],
}
const timber = 0x562917,
  walnut = 0x341911,
  gilt = 0xba8950,
  linen = 0xfff1d9,
  warm = 0xffbc65,
  oxblood = 0x65222a,
  moss = 0x20443a
const rise = 0.306
export function hysLevel(x, z) {
  const end = z > -4.19 ? 6.53 : 3.29
  return Math.max(0, Math.min(1, (end - x) / 0.594, (x + 4.18) / 0.594)) * rise
}
export function hysFront(f) {
  const panels = []
  f.box(0, 2.213, 1.89, 8.56, 0.064, 3.78, 0x8a7a68)
  for (let j = 0; j < 6; j++)
    for (let i = -5; i <= 5; i++)
      f.box(i * 0.77, 2.247, 0.307 + j * 0.616, 0.762, 0.014, 0.606, (i + j) % 2 ? 0xbaaa98 : 0xb0a08f)
  for (const s of [-1, 1]) {
    panels.push([s < 0 ? -2.214 : 1.331, 0, 0.069, s < 0 ? 1.919 : 0.245, 2.9])
    f.box(s * 3.731, 3.922, 0.388, 1.097, 3.454, 0.444, timber)
    for (const x of [1.161, 3.22, 4.177]) f.box(s * x, 3.719, 0.606, 0.152, 3.087, 0.207, walnut)
    for (const y of [2.393, 5.114]) f.box(s * 2.178, y, 0.612, 2.062, 0.175, 0.14, walnut)
    for (let j = 0; j < 5; j++) f.box(s * (3.362 + j * 0.176), 3.731, 0.644, 0.068, 2.832, 0.073, gilt)
    f.lamp(s * 2.38, 5.37, 1.03, 3.42)
  }
  panels.push([0, 1.211, 0.069, 2.166, 0.487])
  f.room(0, 3.724, 0.47, 6.426, 2.978, hys, 3, panels, [0, 1.123, 0.031, 0])
  f.box(2.273, 3.722, 0.532, 1.654, 2.964, 0.187, timber)
  f.box(0, 5.441, 0.542, 8.547, 0.633, 0.699, walnut)
  f.box(0, 5.782, 0.538, 8.551, 0.066, 0.821, gilt)
  f.box(0, 4.673, 0.598, 2.312, 0.112, 0.14, timber)
  f.sign(0, 5.43, 0.91, 3.79, 0.551, 'HY’S   STEAK HOUSE', '#311a13', '#f2ce87', 'bold SIZE Georgia')
}
function diningTable(f, x, z, n = 2, round = false, rotation = 0, pad = oxblood) {
  const g = f.frame(x, z, rotation)
  const wide = n === 6 ? 1.81 : n === 4 ? 1.284 : 0.874
  const shape = round ? 'tube' : 'fabric'
  g.foot(wide, 0.894)
  g.put('board', 0, 0.374, 0, 0.432, 0.748, 0.436, walnut)
  g.put(shape, 0, 0.61, 0, wide, 0.386, 0.898, linen)
  g.put(shape, 0, 0.798, 0, wide + 0.021, 0.029, 0.914, 0xfffbef)
  for (const s of [-1, 1]) {
    for (let j = 0; j < n / 2; j++) {
      const u = (j + 0.5 - n / 4) * 0.571,
        v = s * 0.669,
        c = Math.cos(rotation),
        b = Math.sin(rotation)
      f.chair(x + u * c + v * b, z - u * b + v * c, rotation + (s > 0 ? 0 : Math.PI), pad)
      g.put('tube', u, 0.828, s * 0.281, 0.224, 0.025, 0.224, linen)
      g.put('metal', u + 0.149, 0.827, s * 0.277, 0.014, 0.013, 0.175, gilt)
      g.put('glass', u - 0.161, 0.954, s * 0.156, 0.071, 0.105, 0.071, linen)
      g.put('tube', u - 0.161, 0.865, s * 0.156, 0.012, 0.093, 0.012, gilt)
    }
  }
  g.put('tube', 0, 0.844, 0, 0.122, 0.061, 0.122, gilt)
  g.put('oval', 0, 0.943, 0, 0.092, 0.143, 0.092, timber)
  g.put('cone', 0, 1.078, 0, 0.186, 0.161, 0.186, x > 3 ? linen : oxblood)
  g.put('light', 0, 1.006, 0, 0.152, 0.026, 0.152, warm)
}
function panel(g, x, y, len, height) {
  g.put('board', x, y, 0, len, height, 0.116, walnut)
  g.put('metal', x, y, 0.071, len - 0.12, height - 0.12, 0.055, gilt)
  g.put('landscape', x, y, 0.107, len - 0.232, height - 0.23, 0.052, 0x635136)
  g.put('light', x, y + height * 0.5 + 0.061, 0.162, len * 0.488, 0.033, 0.073, warm)
}
function shelves(g) {
  g.foot(1.513, 0.38)
  g.put('board', 0, 1.493, 0, 1.507, 2.986, 0.319, timber)
  for (let k = 0; k < 5; k++) {
    const y = 0.61 + k * 0.376
    g.put('board', 0, y, 0.209, 1.472, 0.056, 0.263, walnut)
    for (let j = 0; j < 15; j++) {
      const x = (j - 7) * 0.092,
        h = 0.202 + 0.023 * ((j * 5 + k) % 6)
      g.box(
        x,
        y + 0.027 + h / 2,
        0.231,
        0.084,
        h,
        0.174,
        [0x78492c, 0x542525, 0x344132, 0xa37940, 0x383337][(j * 3 + k) % 5],
      )
      if (j % 3 === 0) g.box(x, y + 0.074, 0.322, 0.071, 0.017, 0.011, gilt)
    }
  }
}
export function hysRoom(f) {
  const { box, put, frame, h, bounce } = f
  function partition(x, z, w, d, y = h) {
    const g = frame(x, z)
    g.foot(w, d)
    g.put('board', 0, y / 2, 0, w, y, d, timber)
    for (const a of [0.14, 0.927, y - 0.193]) g.put('board', 0, a, 0, w + 0.068, 0.086, d + 0.071, walnut)
    g.put('metal', 0, y - 0.138, 0, w + 0.079, 0.023, d + 0.08, gilt)
  }
  // Raised central lounge and the short landing to the host desk.
  put('rug', 0, 0.003, -10.38, 24.49, 0.011, 20.73, 0x5d2321)
  for (const [a, b, z, d] of [
    [-3.586, 2.696, -12.47, 16.56],
    [-3.586, 5.936, -2.095, 4.19],
  ]) {
    put('rug', (a + b) / 2, rise / 2, z, b - a, rise, d, 0x5f2924)
    for (const [u, s] of [
      [a, -1],
      [b, 1],
    ])
      for (let i = 0; i < 2; i++) {
        const x = u + s * (i + 0.5) * 0.297
        put('board', x, 0.5 * (2 - i) * 0.153, z, 0.297, (2 - i) * 0.153, d, timber)
        put('metal', x + s * 0.132, (2 - i) * 0.153, z, 0.023, 0.018, d, gilt)
      }
  }
  // Reception desk, reservations, curtains and wine cabinet.
  const desk = f.island(10.27, -2.04, 0, 2.716, walnut, timber, 1.095)
  for (let j = 0; j < 7; j++)
    desk.put('board', -0.788, 1.126 + j * 0.036, 0.084, 0.419, 0.034, 0.313, oxblood)
  desk.put('logo', 0, 0.627, 0.435, 1.328, 0.298, 0.042, gilt)
  desk.put('tube', 0.252, 1.301, 0, 0.256, 0.422, 0.256, gilt)
  for (let i = 0; i < 15; i++) {
    const a = i * 2.4,
      r = 0.318 * Math.sqrt(i / 15)
    desk.put(
      'oval',
      0.252 + r * Math.cos(a),
      1.891 - r + (i % 2) * 0.071,
      r * Math.sin(a),
      0.192,
      0.253,
      0.176,
      [0xe75346, 0xe8c487, 0x445f26][i % 3],
    )
  }
  for (let j = 0; j < 6; j++) desk.box(-1.015, 1.173 + 0.042 * j, 0.287, 0.377, 0.033, 0.241, oxblood)
  box(10.006, 1.489, -0.161, 1.365, 2.978, 0.122, walnut)
  for (const y of [1.302, 1.821, 2.341]) panel(frame(9.603, -0.237, Math.PI), 0, y, 0.447, 0.424)
  f.bottles(11.895, -3.726, -Math.PI / 2, 2.76, 4)
  put('glass', 11.686, 1.343, -3.726, 0.038, 2.144, 2.708, linen)
  for (const x of [4.922, 6.426, 9.249, 10.766]) put('drape', x, 1.478, -0.121, 0.353, 2.926, 0.212, oxblood)
  panel(frame(10.311, -0.237, Math.PI), 0, 1.897, 0.837, 1.253)
  for (const [x, z, w, d] of [
    [3.272, -17.718, 0.179, 5.968],
    [3.272, -8.192, 0.179, 6.814],
    [-4.164, -17.695, 0.174, 6.034],
    [-4.164, -7.982, 0.174, 7.594],
    [0.421, -4.246, 9.194, 0.155],
    [4.907, -4.246, 3.187, 0.156],
    [11.002, -3.142, 2.401, 0.126],
  ]) {
    // Leave access to the lounge from the raised front landing.
    if (x === 0.421) {
      partition(-3.173, z, 1.982, d)
      partition(2.368, z, 1.832, d)
    } else partition(x, z, w, d)
  }
  // Bookshelves frame the cased opening between library and main room.
  for (const x of [4.86, 10.915]) {
    shelves(frame(x, -10.632))
    shelves(frame(x, -11.072, Math.PI))
    for (const s of [-1, 1]) {
      const u = x + s * 0.827
      partition(u, -10.848, 0.184, 0.793)
      for (const y of [0.21, 2.638, 2.761]) put('board', u, y, -10.851, 0.354, 0.105, 0.91, walnut)
    }
  }
  for (const x of [4.86, 10.915])
    for (const side of [-1, 1]) {
      box(x + side * 0.828, 1.513, -10.421, 0.113, 2.344, 0.112, timber)
      for (let j = 0; j < 6; j++)
        box(x + side * 0.828, 2.487 + j * 0.047, -10.411, 0.161 + 0.032 * j, 0.031, 0.13 + 0.029 * j, gilt)
    }
  box(7.854, 2.941, -10.844, 8.696, 0.343, 0.778, walnut)
  for (const y of [2.748, 2.819]) box(7.843, y, -10.849, 8.704, 0.037, 0.821, gilt)
  for (let j = 0; j < 19; j++) put('oval', 5.731 + j * 0.239, 2.725, -10.454, 0.209, 0.117, 0.095, timber)
  // Backlit paneled ceiling over the lower library.
  for (let j = 0; j < 5; j++)
    for (let k = 0; k < 4; k++) {
      const x = 5.825 + k * 1.354,
        z = -4.179 - j * 1.277
      box(x, h - 0.088, z, 1.359, 0.169, 1.287, walnut)
      box(x, h - 0.182, z, 1.21, 0.047, 1.124, gilt)
      put('light', x, h - 0.213, z, 1.137, 0.025, 1.04, 0x946738)
    }
  for (const side of [-1, 1]) {
    const wall = side > 0 ? 12.174 : 3.387
    for (const z of [-6.658, -9.154, -15.984, -18.874]) {
      const g = frame(wall, z, (-side * Math.PI) / 2)
      panel(g, 0, 1.923, 2.094, 1.043)
      g.put('board', 0, 0.484, 0, 2.496, 0.968, 0.065, walnut)
    }
  }
  // Wood panel rails and repeated coffer mouldings at the upper edge.
  for (const x of [3.405, 12.129]) {
    for (const z of [-7.441, -15.824]) {
      const w = frame(x, z, x < 6 ? Math.PI / 2 : -Math.PI / 2)
      for (const y of [0.184, 0.928, 1.015, 2.756, 2.923])
        w.put('board', 0, y, 0.099, 6.712, 0.084, 0.11, walnut)
      for (let j = -2; j <= 2; j++) w.put('board', j * 1.521, 1.499, 0.121, 0.081, 2.834, 0.112, walnut)
    }
  }
  for (let j = 0; j < 3; j++) panel(frame(-8.344 + j * 4.754, -20.664), 0, 1.886, 3.151, 1.047)
  for (const z of [-5.618, -8.7, -12.936, -16.496, -19.332]) {
    const x = z === -5.618 ? -0.41 : -0.185
    put('tube', x, 2.891, z, 0.036, 0.452, 0.036, gilt)
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3,
        u = x + 0.402 * Math.cos(a),
        v = z + 0.402 * Math.sin(a)
      box(x + 0.201 * Math.cos(a), 2.692, z + 0.201 * Math.sin(a), 0.418, 0.034, 0.035, gilt, 0, 0, -a)
      put('tube', u, 2.791, v, 0.053, 0.192, 0.053, gilt)
      put('light', u, 2.901, v, 0.068, 0.107, 0.068, 0xffbf78)
    }
  }
  // Coordinates from page 1, adjusted to keep the chair backs out of the aisles.
  for (const [x, rows] of [
    [10.696, [-5.312, -7.357, -9.197, -12.554, -14.863, -17.101, -19.389]],
    [7.872, [-5.35, -7.72, -9.341, -12.619, -15.01, -17.339]],
  ]) {
    for (const [i, z] of rows.entries())
      diningTable(
        f,
        x,
        z,
        i === 3 && x < 9 ? 6 : i === 4 || i === 5 || (i === 0 && x < 9) ? 4 : 2,
        i === 2,
        Math.PI / 2,
      )
  }
  for (const z of [-6.712, -9.219, -16.994]) {
    const g = frame(4.313, z, Math.PI / 2)
    g.foot(1.555, 1.065)
    for (let j = -4; j <= 4; j++) {
      const a = j * 0.326
      g.put(
        'upholstery',
        0.699 * Math.sin(a),
        0.651,
        -0.696 * Math.cos(a),
        0.309,
        1.123,
        0.202,
        oxblood,
        0,
        0,
        -a,
      )
    }
    g.put('tube', 0, 0.474, -0.21, 1.073, 0.143, 0.86, oxblood)
    g.put('fabric', 0, 0.622, 0.267, 0.798, 0.363, 0.677, linen)
  }
  // Rounded kiawe grill, copper hood, grate, firebed and glass heat shield.
  const fire = frame(7.874, -19.681)
  fire.foot(2.634, 1.938)
  fire.put('tube', 0, 0.494, 0, 2.611, 0.988, 1.895, walnut)
  fire.put('tube', 0, 1.014, 0, 2.681, 0.076, 1.907, walnut)
  fire.put('tube', 0, 1.069, 0, 2.18, 0.06, 1.481, 0xfd6734)
  for (let j = -9; j <= 9; j++)
    fire.put('metal', j * 0.11, 1.132, 0, 0.024, 0.025, 1.261 - 0.008 * j * j, 0x2f2926)
  fire.put('glass', 0, 1.459, 0.842, 1.988, 0.717, 0.033, linen)
  fire.put('metal', 0, 2.663, 0, 1.35, 0.884, 1.231, 0x905332)
  fire.put('cone', 0, 2.167, 0, 2.719, 0.717, 1.913, 0x995122)
  fire.put('light', 0, 1.799, 0.47, 1.847, 0.043, 0.106, warm)
  bounce(7.89, 1.431, -18.456, 2.194)
  for (const s of [-1, 1]) {
    const g = frame(7.874 + s * 2.124, -20.427)
    g.put('board', 0, 1.463, 0, 1.301, 2.926, 0.33, timber)
    for (let k = 0; k < 6; k++) {
      g.put('board', 0, 0.493 + k * 0.36, 0.192, 1.259, 0.052, 0.262, walnut)
      for (let j = 0; j < 5; j++)
        g.put(
          'tube',
          (j - 2) * 0.201,
          0.651 + k * 0.36,
          0.227,
          0.116,
          0.248,
          0.116,
          j % 2 ? 0x6f381d : 0x373320,
        )
    }
  }
  // West room, continuous banquette with gold-framed paintings.
  for (let i = 0; i < 5; i++) {
    const z = -8.178 - i * 2.304
    const g = frame(-11.706, z, Math.PI / 2)
    g.foot(2.291, 0.886)
    g.put('upholstery', 0, 0.676, -0.294, 2.3, 1.303, 0.211, moss)
    g.put('upholstery', 0, 0.456, 0, 2.305, 0.194, 0.726, moss)
    panel(g, 0, 2.011, 1.991, 1.036)
    diningTable(f, -10.756, z, 2, false, 0, moss)
    diningTable(f, -8.298, z, 4, false, Math.PI / 2, moss)
    diningTable(f, -5.716, z, 2, false, Math.PI / 2, moss)
  }
  partition(-8.691, -5.999, 6.999, 0.179)
  partition(-7.194, -9.381, 3.331, 0.102, 0.976)
  // The bar is L-shaped in the plan. Raise its fixtures together.
  const upper = {
    ...f,
    frame(x, z, a) {
      const g = frame(x, z, a)
      const elevated = (kind, u, y, ...rest) => g.put(kind, u, y + rise, ...rest)
      return { ...g, put: elevated, box: (...args) => elevated('box', ...args) }
    },
  }
  function rail(x, z, a, w, n) {
    const g = upper.frame(x, z, a)
    g.foot(w, 0.664)
    g.put('board', 0, 0.551, 0, w, 1.102, 0.664, walnut)
    g.put('metal', 0, 1.124, 0, w + 0.104, 0.062, 0.797, gilt)
    for (let i = 0; i < n; i++) {
      const u = (i - (n - 1) / 2) * 0.826
      const seat = upper.frame(
        x + Math.cos(a) * u + Math.sin(a) * 0.728,
        z - Math.sin(a) * u + Math.cos(a) * 0.728,
      )
      seat.foot(0.432, 0.432)
      seat.put('tube', 0, 0.382, 0, 0.118, 0.764, 0.118, gilt)
      seat.put('tube', 0, 0.766, 0, 0.421, 0.129, 0.421, oxblood)
    }
  }
  rail(0.773, -8.117, -Math.PI / 2, 2.789, 3)
  rail(1.711, -9.812, Math.PI, 1.994, 2)
  const shelvesBar = upper.frame(2.908, -7.311, -Math.PI / 2)
  for (let j = 0; j < 4; j++) {
    shelvesBar.put('board', 0, 0.806 + j * 0.409, 0, 3.854, 0.062, 0.443, timber)
    for (let i = 0; i < 21; i++) {
      const u = (i - 10) * 0.177,
        y = 0.967 + j * 0.409
      shelvesBar.put('tube', u, y, 0, 0.115, 0.272, 0.118, [0x403218, 0x704022, 0x50323a][(i + j) % 3])
      shelvesBar.put('tube', u, y + 0.159, 0, 0.057, 0.112, 0.054, gilt)
    }
  }
  const stage = upper.frame(-2.874, -12.375)
  stage.foot(1.314, 2.243)
  stage.put('board', 0, 0.102, 0, 1.314, 0.204, 2.243, walnut)
  stage.put('tube', 0, 0.922, 0, 0.036, 1.449, 0.036, gilt)
  stage.put('oval', 0, 1.621, 0, 0.091, 0.112, 0.095, walnut)
  for (const [x, z] of [
    [-2.411, -15.809],
    [-2.411, -18.489],
    [1.261, -15.809],
    [1.261, -18.489],
    [-2.643, -6.373],
    [-2.643, -8.642],
    [1.307, -11.77],
    [0.625, -13.282],
  ]) {
    const g = upper.frame(x, z)
    g.foot(1.24, 1.398)
    g.put('tube', 0, 0.401, 0, 0.187, 0.802, 0.187, walnut)
    g.put('tube', 0, 0.812, 0, 0.946, 0.064, 0.946, linen)
    for (const s of [-1, 1]) g.put('upholstery', 0, 0.374, s * 0.614, 0.461, 0.748, 0.421, oxblood)
  }
  // Small reading lights and ceiling trim define the lounge sight line.
  for (const x of [-3.423, 2.477])
    for (const z of [-6.93, -12.396, -17.853]) {
      put('board', x, 2.971, z, 0.194, 0.283, 5.461, walnut)
      for (const s of [-1, 1]) put('light', x, 2.812, z + s * 1.12, 0.139, 0.019, 0.139, 0xc88745)
    }
  for (const z of [-7.072, -9.219]) panel(upper.frame(-4.018, z, Math.PI / 2), 0, 1.56, 1.516, 1.112)
  for (const [x, z] of [
    [7.811, -6.82],
    [-0.47, -8.06],
    [-8.1, -12.15],
  ])
    bounce(x, 2.596, z, 1.86)
}
