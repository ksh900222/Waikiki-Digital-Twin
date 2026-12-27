// 2255 Kūhiō. The window and service sides are visible in branch photos.
// Runs and clearances are estimates fitted to the two street openings.
const R = Math.PI / 2,
  oak = 0xb77c44,
  cocoa = 0x5e311f,
  iron = 0x211e20,
  green = 0x17584a,
  stone = 0x294c45,
  ivory = 0xffefd6
export const kuhioFinishes = {
  'Starbucks Reserve': [0x504239, 0x625953, 0xa3998d, 0.65, 1],
  'Nori Bar': [0x282a25, 0x161819, 0xb5aea9, 0.35, 1],
}
function reserve({ frame, h, W, B, bounce, till, planter }) {
  const wall = frame(-W + 0.1, -2.09, R)
  wall.box(0, h / 2, -0.05, 4.1, h, 0.08, iron)
  for (let i = -39; i <= 39; i++)
    wall.put('board', i * 0.052, h / 2, 0.012, 0.029, h, 0.104, i % 4 ? 0xd39653 : oak)
  // Relief above the brewing station. Staggered facets keep the coast
  // irregular and shallow even when seen from beside the counter.
  for (const [x, y, r, a] of [
    [-0.22, 0.93, 0.09, 0.1],
    [0.14, 0.86, 0.12, -0.66],
    [0.48, 0.8, 0.074, 0.06],
    [0.69, 0.74, 0.112, -0.5],
    [0.78, 0.66, 0.103, 0.28],
    [0.89, 0.619, 0.171, 0.27],
    [0.99, 0.582, 0.193, -0.08],
    [1.118, 0.552, 0.102, -0.29],
    [0.878, 0.537, 0.155, 0.2],
    [0.88, 0.479, 0.072, 0.1],
  ]) {
    for (let j = 0; j < 4; j++)
      wall.put(
        'gem',
        x + r * 0.39 * Math.cos(j * 1.8),
        h * y + r * 0.38 * Math.sin(j * 1.8),
        0.11,
        r * 1.31,
        r * 1.18,
        0.025,
        iron,
        a + j,
      )
  }
  wall.put('logo', -0.69, h * 0.54, 0.102, 1.22, 0.255, 0.042, ivory)
  for (let i = 0; i < 5; i++) {
    const q = i * Math.PI * 0.4
    wall.put(
      'light',
      -0.69 + 0.084 * Math.sin(q),
      h * 0.71 + 0.084 * Math.cos(q),
      0.11,
      0.027,
      0.194,
      0.021,
      0xffbe60,
      -q,
    )
  }
  wall.put('light', -0.69, h * 0.71 - 0.163, 0.11, 0.483, 0.012, 0.015, 0xffbe60)
  wall.put('light', -0.734, h * 0.71 - 0.271, 0.11, 0.013, 0.153, 0.019, 0xffbe60)
  wall.put('loop', -0.69, h * 0.71 - 0.23, 0.113, 0.097, 0.085, 0.039, 0xffbe60)
  wall.put('light', -0.653, h * 0.71 - 0.308, 0.11, 0.012, 0.094, 0.019, 0xffbe60, 0.73)
  const bar = frame(-2.13, -4.9, R)
  bar.foot(8.08, 1.06)
  bar.box(0, 0.49, 0, 8.02, 0.98, 0.89, cocoa)
  for (let i = 0; i < 115; i++)
    bar.put('board', -3.99 + i * 0.07, 0.52, 0.45, 0.061, 0.86, 0.039, i % 3 ? oak : 0x955224)
  bar.put('light', 0, 0.92, 0.486, 8, 0.031, 0.033, 0xffad38)
  bar.put('metal', 0, 1, 0, 8.08, 0.097, 1.06, 0x473b31)
  for (let i = 0; i < 4; i++) {
    const x = -3.35 + i * 0.37
    bar.put('metal', x, 1.066, 0.09, 0.32, 0.033, 0.4, 0xc3afa0)
    bar.put('glass', x, 1.174, 0.11, 0.185, 0.18, 0.18, ivory)
    bar.put('tube', x, 1.132, 0.11, 0.138, 0.084, 0.138, cocoa)
    bar.put('metal', x - 0.126, 1.243, 0.01, 0.016, 0.354, 0.016, ivory)
    bar.put('cone', x, 1.33, 0.11, 0.206, 0.165, 0.206, ivory, Math.PI)
    bar.put('tube', x, 1.413, 0.11, 0.174, 0.009, 0.174, cocoa)
    bar.put('loop', x + 0.098, 1.175, 0.1, 0.094, 0.102, 0.046, iron)
  }
  for (const x of [-1.42, 0.41]) {
    bar.put('metal', x, 1.315, -0.14, 1.07, 0.51, 0.434, 0xc3bcaf)
    bar.box(x, 1.289, 0.089, 0.97, 0.216, 0.06, iron)
    for (let i = -1; i <= 1; i++) {
      bar.put('tube', x + i * 0.303, 1.111, 0.21, 0.089, 0.119, 0.089, ivory)
      bar.put('metal', x + i * 0.303, 1.303, 0.196, 0.035, 0.044, 0.198, iron)
    }
    for (let j = -3; j <= 3; j++) bar.put('tube', x + j * 0.117, 1.621, -0.1, 0.089, 0.117, 0.089, ivory)
  }
  till(-1.87, -6.67, 1.05)
  const pastry = frame(-2.13, -7.98, R)
  pastry.put('glass', 0, 1.321, 0, 1.61, 0.54, 0.86, ivory)
  for (let j = 0; j < 2; j++) {
    pastry.put('metal', 0, 1.074 + 0.223 * j, 0, 1.56, 0.027, 0.806, iron)
    for (let i = -3; i <= 3; i++)
      pastry.put('oval', i * 0.209, 1.144 + 0.223 * j, 0.16, 0.19, 0.116, 0.153, j ? 0xa5551f : 0xd6964f)
  }
  function stock(x, z, angle, len, count) {
    const g = frame(x, z, angle)
    g.foot(len, 0.45)
    g.box(0, 1.18, -0.185, len, 2.36, 0.075, cocoa)
    for (let j = 0; j < 4; j++) {
      const y = 0.55 + 0.449 * j
      g.put('board', 0, y, 0, len, 0.055, 0.45, oak)
      g.put('light', 0, y - 0.035, 0.174, len, 0.019, 0.019, 0xffdd9c)
      for (let i = 0; i < count; i++) {
        const u = len * ((i + 0.5) / count - 0.5),
          tone = [0x367967, ivory, 0xc78830, 0x99392c, iron][(Math.floor(i / 4) + j) % 5]
        if (j % 2) {
          g.put('tube', u, y + 0.155, 0.09, 0.116, 0.255, 0.116, tone)
          g.put('tube', u, y + 0.292, 0.09, 0.126, 0.024, 0.126, iron)
        } else {
          g.put('stock', u, y + 0.169, 0.09, 0.144, 0.284, 0.149, tone)
          g.box(u, y + 0.32, 0.09, 0.153, 0.035, 0.041, cocoa)
        }
      }
    }
  }
  // Low display against the front window, under the sightline to the street.
  const windowRack = frame(-3.16, -0.32, Math.PI)
  windowRack.foot(1.88, 0.42)
  for (const sign of [-1, 1]) windowRack.box(sign * 0.904, 0.558, 0, 0.057, 1.116, 0.405, cocoa)
  for (let j = 0; j < 3; j++) {
    const y = 0.365 + j * 0.363
    windowRack.put('board', 0, y, 0, 1.88, 0.044, 0.421, oak)
    windowRack.put('light', 0, y - 0.026, 0.177, 1.78, 0.011, 0.021, 0xffc67b)
    for (let i = 0; i < 10; i++) {
      const x = -0.762 + i * 0.169
      windowRack.put('tube', x, y + 0.143, 0.046, 0.123, 0.242, 0.123, [0x993253, 0x308487, 0x473b31][j])
      windowRack.put('metal', x, y + 0.267, 0.046, 0.133, 0.013, 0.133, 0xb69c79)
    }
  }
  stock(-W + 0.25, -6.73, R, 4.94, 23)
  stock(W - 0.25, -3.48, -R, 4.63, 22)
  stock(-0.19, B + 0.27, 0, 3.76, 18)
  const pillar = frame(0.69, -5.24)
  pillar.foot(0.71, 0.71)
  pillar.put('tube', 0, h / 2, 0, 0.651, h, 0.651, cocoa)
  for (let j = 0; j < 28; j++) {
    const a = (j * Math.PI) / 14
    pillar.put('board', 0.334 * Math.sin(a), h / 2, 0.334 * Math.cos(a), 0.048, h, 0.066, oak, 0, 0, a)
  }
  for (let j = 0; j < 3; j++) planter(W - 0.71, -6.42 - j * 1.24)
  for (const z of [-1.7, -4.3, -7.3]) bounce(-1.91, 1.83, z, 0.79)
  bounce(3.42, 1.95, -3.05, 0.69)
}
function nori({ frame, h, W, B, d, box, put, bounce, bottles }) {
  const length = d - 1.93,
    center = -1.17 - length / 2
  const bar = frame(-1.91, center, R)
  bar.foot(length, 1.17)
  bar.box(0, 0.52, 0, length - 0.04, 1.04, 1.02, 0x252423)
  bar.put('jade', 0, 1.029, 0, length, 0.086, 1.17, stone)
  bar.put('metal', 0, 0.265, 0.63, length - 0.2, 0.04, 0.045, 0xab8e61)
  bottles(-W + 0.21, -6.03, R, 5.47, 2)
  for (const z of [-2.14, -9.99, -14.3]) {
    const station = frame(-W + 0.34, z, R)
    station.foot(2.17, 0.65)
    station.put('metal', 0, 0.489, 0, 2.17, 0.978, 0.65, 0x645d55)
    station.put('metal', 0, 1.13, -0.21, 2.17, 0.368, 0.09, 0x938f85)
    for (const j of [-1, 0, 1]) {
      station.box(j * 0.7, 0.519, 0.329, 0.665, 0.76, 0.02, 0x383838)
      station.put('metal', j * 0.7, 0.77, 0.356, 0.47, 0.042, 0.035, ivory)
      station.put('tube', j * 0.7, 1.078, 0.049, 0.238, 0.2, 0.238, ivory)
    }
  }
  for (let i = 0; i < 18; i++)
    box(-W + 0.27 + i * 0.13, h / 2, B + 0.06 * Math.sin(1.8 * i), 0.145, h, 0.12, 0x23342b)
  const back = frame(-W + 0.32, -11.78, R)
  back.foot(1.21, 0.62)
  back.put('metal', 0, 0.46, 0, 1.21, 0.92, 0.62, 0x938f85)
  for (let i = 0; i < 3; i++) {
    back.put('metal', 0, 1.32 + i * 0.4, 0, 1.21, 0.042, 0.51, 0xaaa599)
    for (let j = -1; j <= 1; j++) back.put('tube', j * 0.35, 1.428 + i * 0.4, 0.02, 0.245, 0.17, 0.245, ivory)
  }
  // In plan, the pale tray ceiling follows the banquettes, leaving the bar exposed.
  box(2.11, h - 0.126, -d / 2, 3.85, 0.232, d - 0.24, ivory)
  put('light', 0.2, h - 0.192, -d / 2, 0.036, 0.063, d - 0.24, 0xffdfa6)
  for (let j = 0; j < 10; j++) {
    for (const x of [-1.88, 1.17, 3.02])
      put('spot', x, h - (x < 0 ? 0.074 : 0.254), -1 - j * 1.74, 0.098, 0.033, 0.098, ivory)
  }
  function seat(x, z, a, high) {
    const g = frame(x, z, a),
      y = high ? 0.745 : 0.452
    g.foot(0.481, 0.491)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) g.box(s * 0.182, y / 2, t * 0.172, 0.04, y, 0.04, cocoa, s * 0.037)
      g.box(s * 0.19, y + 0.147, 0.148, 0.038, 0.31, 0.04, cocoa)
    }
    g.put('upholstery', 0, y, 0, 0.446, 0.079, 0.438, 0x302b24)
    for (let j = -5; j <= 5; j++) {
      const q = j * 0.244
      g.put(
        'board',
        0.244 * Math.sin(q),
        y + 0.296,
        0.223 * Math.cos(q),
        0.072,
        0.087,
        0.044,
        0x944b28,
        0,
        0,
        q,
      )
    }
  }
  function set(g, x, z, y) {
    g.box(x, y + 0.005, z, 0.305, 0.009, 0.258, ivory)
    g.put('tube', x, y + 0.015, z, 0.2, 0.015, 0.2, iron)
    g.put('tube', x, y + 0.025, z, 0.167, 0.01, 0.167, ivory)
    g.put('tube', x, y + 0.032, z, 0.123, 0.008, 0.123, stone)
    for (const s of [-1, 1]) g.box(x + s * 0.009, y + 0.042, z, 0.007, 0.007, 0.242, oak, 0, 0, 0.21)
    g.put('glass', x + 0.204, y + 0.074, z - 0.093, 0.078, 0.148, 0.078, ivory)
  }
  for (let i = 0; i < 21; i++) {
    const z = -1.17 - ((i + 0.5) * length) / 21
    if (i % 3 === 1) {
      bar.put('metal', center - z, 1.087, -0.315, 0.81, 0.025, 0.44, 0x424038)
      bar.put('glass', center - z, 1.213, -0.315, 0.81, 0.241, 0.44, ivory)
      for (let j = -2; j <= 2; j++)
        bar.put('oval', center - z + j * 0.142, 1.158, -0.32, 0.128, 0.089, 0.229, j % 2 ? 0xcf6c49 : 0xf6dec0)
    }
    seat(-0.98, z, R, true)
    set(bar, center - z, 0.351, 1.073)
  }
  function booth(x, z, a, len, n) {
    const g = frame(x, z, a)
    g.foot(len, 0.674)
    g.box(0, 0.542, -0.214, len, 1.084, 0.183, 0xd1bc94)
    g.put('light', 0, 1.066, -0.105, len, 0.024, 0.035, 0xffdf92)
    g.box(0, 0.21, 0, len, 0.42, 0.65, 0xcebf9b)
    g.put('upholstery', 0, 0.449, 0.086, len, 0.104, 0.477, green)
    const count = Math.floor(len / 0.184)
    for (let j = 0; j < count; j++)
      g.put(
        'upholstery',
        len * ((j + 0.5) / count - 0.5),
        0.762,
        -0.119,
        len / count,
        0.552,
        0.18,
        green,
        0,
        -0.112,
      )
    for (let i = 0; i < n; i++) {
      const u = len * ((i + 0.5) / n - 0.5)
      function at(v) {
        return [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)]
      }
      frame(...at(0.708), a).foot(0.831, 0.78)
      g.put('tube', u, 0.353, 0.708, 0.075, 0.69, 0.075, iron)
      g.put('tube', u, 0.023, 0.708, 0.479, 0.046, 0.479, iron)
      g.put('metal', u, 0.71, 0.708, 0.831, 0.047, 0.78, 0xcb9d65)
      g.put('jade', u, 0.748, 0.708, 0.831, 0.036, 0.78, stone)
      set(g, u - 0.064, 0.87, 0.767)
      set(g, u - 0.064, 0.527, 0.767)
      seat(...at(1.328), a, false)
    }
  }
  // Back-to-back channel seats, with a cross aisle between each pair.
  for (const z of [-3.3, -7.9, -12.5]) {
    booth(2.314, z + 0.35, 0, 3.25, 3)
    booth(2.314, z - 0.35, Math.PI, 3.25, 3)
  }
  booth(2.314, -16.74, 0, 3.25, 3)
  box(2.03, h - 0.247, -8.62, 0.089, 0.025, 15.88, iron)
  for (let j = 0; j < 17; j++) put('spot', 2.03, h - 0.264, -1 - j * 0.942, 0.063, 0.022, 0.063, ivory)
  put('breaker', 1.76, h * 0.49, B, 4.24, h * 0.97, 0.04, ivory)
  for (const z of [-3.8, -12.97]) {
    bounce(2.48, 2.26, z, 0.71)
    bounce(-1.82, 1.87, z, 0.58)
  }
}
export const kuhioPlans = { 'Starbucks Reserve': reserve, 'Nori Bar': nori }
