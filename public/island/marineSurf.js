// 364 Seaside Ave. The Butcher Bar replaced The Seaside in March 2024.
// Aloha Street's 2022 and 2024 lanai photos show a recessed opening
// behind the rail. Bay subdivision and kitchen depths are estimates.
export const butcher = 'The Butcher Bar',
  aloha = 'Aloha Steak House'
export const marineViews = {
  [butcher]: {
    entry: ['숙성고와 바', -2.69, -1.28, 0.581, 0.079],
    case: ['숙성고 세 칸', 0.55, -6.29, -0.26, -0.09],
    salon: ['오크 바와 술장', 0.61, -4.84, 1.22, 0.018],
    glass: ['테이블과 유리문', -2.51, -5.57, 2.72, 0.009],
  },
  [aloha]: {
    entry: ['라탄 조명과 식당', 0, -0.47, 0.3, 0.115],
    case: ['라나이 바', -0.61, -2.16, -1.21, 0.071],
    salon: ['홀과 오픈 키친', 1.68, -3.524, 0.61, 0.127],
    glass: ['테라스와 거리', 1.89, -4.24, 2.72, 0.073],
  },
}
export function marineBay(x, z) {
  return Math.hypot(x + 43.75, z + 334.73) < 0.1 || Math.hypot(x + 37.45, z + 341.38) < 0.1
}
// Keep the lane between the sliding panels and the terrace seats clear.
export function terraceBlocked(x, z) {
  const u = Math.abs((x + 50.05) * Math.cos(0.8124) - (z + 328.07) * Math.sin(0.8124) - 13.74)
  if (u > 9.26 || u < 0.87) return false
  const v = (x + 50.05) * Math.sin(0.8124) + (z + 328.07) * Math.cos(0.8124) - 0.55
  return v > 1.47 && v < 3.25
}
const black = 0x201e1c,
  walnut = 0x633623,
  oak = 0xb77542,
  warm = 0xffdda6,
  cream = 0xeee6d6,
  sides = [-1, 1]
function opening(f, name, W) {
  const panels = [],
    steak = name === aloha
  for (const s of sides) {
    const n = steak ? 5 : 3,
      w = (W - 1) / n
    for (let i = 0; i <= n; i++) {
      const u = s * (1 + i * w)
      f.box(u, 3.735, 0.048, 0.081, 3.02, 0.126, black)
      if (!i) continue
      const x = u - (s * w) / 2
      // The folding panels by the service bar are pushed aside.
      if (!(steak && s < 0 && i < 4)) panels.push([x, 0.02, 0.06, w - 0.082, 2.86])
      f.box(x, 2.283, 0.05, w, 0.091, 0.122, black)
    }
    f.box(s * (W + 0.045), 3.73, 0.04, 0.15, 3.02, 0.35, cream)
  }
  f.room(0, 3.735, 0, W * 2, 3, name, 3, panels, [0, 1, 0.063, 0])
  f.box(0, 5.21, 0.08, W * 2, 0.094, 0.22, black)
  f.box(0, 5.56, 0.1, W * 2 + 0.15, 0.62, 0.54, steak ? cream : black)
}
function terrace(f, x, high) {
  const y = high ? 3.216 : 2.986
  f.solid('koa', x, y, 2.43, 1.38, 0.076, 0.82, oak)
  for (const s of sides) {
    for (const t of sides) f.box(x + s * 0.612, (y + 2.21) / 2, 2.43 + t * 0.34, 0.039, y - 2.21, 0.04, black)
    const u = x + s * 0.376
    f.pole(u, y + 0.058, 2.61, 0.218, 0.032, cream)
    f.box(u, y + 0.084, 2.61, 0.075, 0.027, 0.204, walnut)
    f.box(u, y - 0.296, 1.866, 0.418, 0.074, 0.398, black)
    f.box(u, y - 0.028, 1.659, 0.451, 0.269, 0.055, black)
    for (const t of sides) f.box(u + t * 0.178, (y + 1.914) / 2, 1.849, 0.028, y - 2.506, 0.374, black)
  }
}
export function marineFront(base) {
  const b = base.sub(0, 0.55),
    a = b.sub(13.74, 0)
  opening(b, butcher, 4.49)
  opening(a, aloha, 9.07)
  for (let i = 0; i < 21; i++)
    a.solid('koa', 0, 2.214, 0.101 + i * 0.147, 18.14, 0.048, 0.144, i % 4 ? 0x635952 : 0x71615b)
  b.sign(0, 5.55, 0.38, 4.4, 0.48, 'THE BUTCHER BAR', '#201e1c', '#f7eacf', 'bold SIZE Georgia')
  a.sign(0, 5.56, 0.38, 4.64, 0.473, 'ALOHA STEAK HOUSE', '#eee6d6', '#252320', 'bold SIZE Arial')
  a.box(0, 5.96, 1.45, 18.31, 0.22, 3.84, cream)
  for (let i = -5; i <= 5; i++) {
    const x = i * 1.624
    a.box(x, 5.8, 1.81, 0.127, 0.193, 3.12, cream)
    if (i % 2) continue
    a.pole(x, 5.55, 2.19, 0.032, 0.51, black)
    a.solid('glow', x, 5.194, 2.19, 0.222, 0.325, 0.222, warm)
    for (const s of sides) a.box(x, 5.195 + s * 0.17, 2.19, 0.27, 0.034, 0.27, black)
    a.lamp(x, 5.01, 2.19, 3)
  }
  for (const s of sides) {
    a.box(s * 5.093, 3.19, 3.072, 7.944, 0.063, 0.082, black)
    for (let i = 0; i < 5; i++) {
      const x = s * (1.17 + i * 1.961)
      a.box(x, 2.694, 3.072, 0.058, 1.01, 0.061, black)
      a.box(x, 2.392, 2.892, 0.44, 0.375, 0.334, 0x70665b)
      for (let j = -3; j <= 3; j++)
        a.box(x + j * 0.04, 2.698, 2.884, 0.082, 0.318, 0.078, j % 2 ? 0x48683b : 0x76954f, 0, -j * 0.255)
      if (i < 4) terrace(a, x + s * 0.976, i < 2)
    }
  }
}
function beams(f) {
  for (let i = 1; i < f.d; i += 1.58) f.box(0, f.h - 0.107, -i, f.w, 0.214, 0.172, cream)
}
function locker(f, x) {
  const g = f.frame(x, -8.77)
  g.foot(0.942, 0.826)
  g.box(0, 1.253, -0.338, 0.946, 2.506, 0.142, black)
  for (const s of sides) {
    g.box(0.442 * s, 1.253, 0, 0.063, 2.506, 0.802, black)
    g.put('light', 0.393 * s, 1.248, 0.245, 0.017, 2.167, 0.021, 0xc6e8ff)
    g.box(0, 1.248 + s * 1.167, 0, 0.944, 0.182, 0.831, black)
  }
  for (let i = 0; i < 5; i++) {
    const y = 0.217 + i * 0.411
    g.put('metal', 0, y, 0, 0.852, 0.023, 0.691, 0x999a9a)
    for (const s of sides) {
      const u = 0.189 * s
      g.put('oval', u, y + 0.145, 0.046, 0.345, 0.232, 0.467, 0xf1ceb8)
      g.put('oval', u, y + 0.13, 0.077, 0.323, 0.192, 0.493, i % 2 ? 0x823831 : 0x9c5141)
      g.box(u, y + 0.04, 0.346, 0.194, 0.06, 0.02, cream)
    }
  }
  g.put('glass', 0, 1.24, 0.368, 0.808, 2.121, 0.019, 0xdbe3e7)
  g.put('metal', 0.346, 1.25, 0.414, 0.029, 0.678, 0.052, 0xbdb5ae)
}
export function butcherRoom(f) {
  beams(f)
  for (const x of [-1.612, -0.658, 0.296]) locker(f, x)
  f.bottles(4.276, -4.61, -Math.PI / 2, 6.33, 4)
  f.bar(2.83, -4.61, -Math.PI / 2, 6.07, black, oak, walnut, true, false)
  f.taps(2.82, -5.75, -Math.PI / 2)
  f.bottles(-3.12, -8.962, 0, 2.41, 3)
  f.table(-3.15, -7.71, walnut, black, false, 2, Math.PI / 2)
  f.booth(-4.114, -4.178, Math.PI / 2, 4.408, walnut, 0)
  for (let i = 0; i < 3; i++) f.round(-3.484, -2.758 - i * 1.427, 0.335, black, oak, 0)
  for (let j = 0; j < 42; j++)
    f.put('board', -4.435, 1.377, -2.039 - j * 0.104, 0.058, 2.744, 0.101, j % 3 ? 0x885337 : 0x75452d)
  f.put('light', -4.372, 2.181, -4.181, 0.062, 0.039, 4.319, warm)
  f.bounce(-3.86, 2.026, -4.135, 1.65)
  f.box(1.526, 1.094, -9.176, 1.268, 2.188, 0.091, black)
  f.put('board', 1.526, 1.041, -9.095, 1.117, 2.082, 0.074, walnut)
  f.put('metal', 1.932, 1.021, -9.042, 0.059, 0.327, 0.067, cream)
  f.planter(-3.863, -1.108)
  for (let i = 0; i < 3; i++) {
    const z = -2.09 - i * 1.66
    const g = f.frame(-1.087, z)
    g.foot(0.79, 1.39)
    g.put('metal', 0, 0.77, 0, 0.79, 0.054, 1.39, 0xafa094)
    for (const s of sides) {
      g.box(0, 0.385, s * 0.49, 0.079, 0.752, 0.08, black)
      for (const t of sides) {
        const chair = f.frame(-1.087 + s * 0.635, z + t * 0.344, (s * Math.PI) / 2)
        chair.foot(0.45, 0.46)
        for (const a of sides)
          for (const b of sides)
            chair.box(a * 0.157, 0.233, b * 0.164, 0.032, 0.464, 0.034, walnut, a * 0.084)
        chair.put('tube', 0, 0.481, 0, 0.447, 0.064, 0.442, walnut)
        chair.put('loop', 0, 0.68, 0.189, 0.461, 0.571, 0.563, walnut, 0, -0.148)
        chair.put('loop', 0, 0.666, 0.174, 0.296, 0.486, 0.48, walnut, 0, -0.148)
        g.put('glass', s * 0.174, 0.866, t * 0.343, 0.069, 0.135, 0.069, cream)
      }
    }
    f.put('tube', 2.774, 2.592, z, 0.022, 0.777, 0.022, black)
    f.put('cone', 2.774, 2.279, z, 0.39, 0.28, 0.39, black)
    f.put('spot', 2.774, 2.145, z, 0.316, 0.019, 0.316, warm)
    f.bounce(2.774, 2.08, z, 1.18)
  }
  f.box(-1.087, 2.28, -3.75, 0.764, 0.068, 4.96, black)
  for (const s of sides) {
    f.put('glass', -1.087 + s * 0.361, 2.535, -3.75, 0.029, 0.46, 4.96, 0xe6c597)
    for (let i = 0; i < 5; i++) f.box(-1.087 + s * 0.357, 2.62, -1.31 - i * 1.22, 0.034, 0.72, 0.039, black)
    f.box(-1.087 + s * 0.357, 2.782, -3.75, 0.039, 0.04, 4.95, black)
  }
  for (let j = 0; j < 4; j++) f.put('spot', -1.087, 2.237, -1.94 - j * 1.22, 0.137, 0.022, 0.137, warm)
}
function wicker(f, x, z) {
  f.put('tube', x, 2.785, z, 0.03, 0.419, 0.03, black)
  f.put('spot', x, 2.092, z, 0.727, 0.028, 0.701, warm)
  for (let i = 0; i < 9; i++) {
    const d = 0.794 * Math.sqrt(1 - (i / 9) ** 2)
    f.put('tube', x, 2.121 + i * 0.054, z, d, 0.051, d, i % 2 ? 0x885126 : 0xb77b43)
  }
  for (let j = 0; j < 14; j++) {
    const a = (j * Math.PI) / 14
    for (const s of sides) {
      const g = f.frame(x, z, a)
      g.box(s * 0.368, 2.235, 0, 0.014, 0.274, 0.018, walnut, s * 0.24)
      g.box(s * 0.271, 2.471, 0, 0.014, 0.248, 0.018, walnut, s * 0.642)
    }
  }
}
export function alohaRoom(f) {
  beams(f)
  f.bottles(-4.42, -4.465, 0, 5.32, 3)
  f.bar(-4.39, -2.03, 0, 5.47, walnut, oak, oak)
  f.taps(-5.58, -2.05)
  f.box(-4.42, 2.488, -2.248, 4.954, 0.063, 0.568, black)
  f.put('glass', -4.42, 2.695, -1.975, 4.954, 0.391, 0.016, 0xc5ac8d)
  for (let j = 0; j < 16; j++) {
    const x = -6.644 + j * 0.29
    if (j % 3 === 0) f.box(x, 2.742, -1.96, 0.044, 0.517, 0.048, black)
    f.put('tube', x, 2.613, -2.124, 0.165, 0.217, 0.156, j % 3 ? 0xc18b58 : cream)
    f.put('tube', x, 2.736, -2.124, 0.165, 0.034, 0.156, black)
  }
  f.box(-4.42, 1.39, -4.72, 5.91, 2.78, 0.152, black)
  f.fan(0.252, -6.979, black)
  f.fan(-0.941, -10.833, black)
  for (const z of [-2.72, -7.23]) {
    f.box(9.023, 1.48, z, 0.072, 2.91, 4.42, black)
    f.put('glass', 8.979, 1.485, z, 0.027, 2.705, 4.273, 0x859495)
    for (const t of sides) f.box(8.953, 1.49, z + t * 0.748, 0.045, 2.736, 0.051, black)
    f.box(8.964, 2.26, z, 0.071, 0.052, 4.37, black)
  }
  for (let i = 0; i < 4; i++) {
    const x = -1.03 + 2.397 * i
    f.put('tube', x, 2.524, -11.38, 0.024, 0.916, 0.024, black)
    f.put('cone', x, 2.122, -11.38, 0.368, 0.185, 0.368, black)
    f.put('spot', x, 2.031, -11.38, 0.359, 0.017, 0.359, warm)
    f.put('board', x, 1.086, -11.38, 0.481, 0.031, 0.28, oak)
    for (let j = 0; j < 6; j++) f.put('tube', x + 0.639, 1.08 + j * 0.026, -11.38, 0.254, 0.025, 0.254, cream)
  }
  f.kitchen(2.76, -13.07, 9.98)
  f.island(2.7, -11.41, 0, 9.254)
  f.host(-1.693, -4.251)
  for (const [x, z] of [
    [-7.85, -1.51],
    [-1.12, -1.17],
    [1.04, -5.692],
    [7.89, -9.622],
    [-7.234, -11.958],
  ])
    f.planter(x, z)
  for (const x of [3.93, 7.03, -3.41, -6.91]) {
    for (const z of x > 0 ? [-2.34, -5.65, -8.84] : [-7.395, -10.841]) {
      f.round(x, z, 0.734, black, oak, 4)
      wicker(f, x, z)
    }
  }
  for (const z of [-2.34, -8.84]) f.bounce(3.93, 2.02, z, 1.56)
  f.put('logo', -4.42, 1.838, -4.621, 2.98, 0.58, 0.034, cream)
}
