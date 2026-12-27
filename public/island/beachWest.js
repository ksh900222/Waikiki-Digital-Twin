// Beach Walk faces northwest. The split along the three Regency bays is
// estimated from the two restaurant facades, not a surveyed tenant line.
export const ara = 'Arancino',
  gin = 'Ginza Bairin',
  ice = 'Lahaina Shave Ice'
const half = Math.PI / 2,
  black = 0x232022,
  wood = 0x85472b,
  cream = 0xffefd1,
  plum = 0x724484,
  leaf = 0x245445,
  orange = 0xc34520
const anchors = [
  [-417.72, -340.03, gin],
  [-423.15, -333.3, ''],
  [-428.58, -326.57, ara],
]
export function regencyBay(x, z) {
  return anchors.find(([u, v]) => Math.hypot(u - x, v - z) < 0.08)
}
export function beachRows(rows) {
  return rows.map((r) => {
    const bay = regencyBay(r[0], r[1])
    if (bay) {
      const offset = bay[2] === gin ? 2.16 : bay[2] === ara ? -2.16 : 0
      return offset
        ? [r[0] + Math.cos(r[2]) * offset, r[1] - Math.sin(r[2]) * offset, r[2], 12.96, bay[2], 3, r[6]]
        : r
    }
    if (r[4] === gin || r[4] === ara) return [...r.slice(0, 4), '', 0, r[6]]
    return r
  })
}
export const westViews = {
  [gin]: {
    entry: ['유리문과 식당 입구', -2.73, -0.61, 0.19, -0.112],
    case: ['긴 좌석과 검은 석벽', -2.348, -3.1, -0.053, -0.108],
    bar: ['목재 바와 와인장', 3.808, -2.258, -0.09, -0.113],
    glass: ['보라색 창틀과 거리', -2.682, -3.396, 2.977, -0.126],
  },
  [ara]: {
    entry: ['초록색 문과 홀', 0, -0.547, 0.084, -0.136],
    case: ['체크 식탁보와 펜던트', -0.113, -3.12, -0.53, -0.26],
    wine: ['와인 선반', 0.16, -8.077, 0.381, -0.09],
    glass: ['창가에서 본 거리', 0.086, -4.683, 3.095, -0.114],
  },
  [ice]: {
    entry: ['주문 창구', -0.34, -0.412, 0.091, -0.114],
    case: ['빙삭기와 시럽', -1.93, -1.278, 0.25, -0.141],
    cups: ['컵과 토핑', 1.564, -1.704, 0.17, -0.205],
    glass: ['대기 공간과 출구', 0.682, -2.183, -2.892, -0.133],
  },
}
function flag(c, w, h) {
  for (let i = 0; i < 3; i++) {
    c.fillStyle = ['#21573e', '#fff5dd', '#c33326'][i]
    c.fillRect((i * w) / 3, 0, w / 3 + 0.4, h)
  }
  c.fillStyle = '#14202a'
  c.font = 'italic bold 46px Georgia'
  c.fillText('arancino', w / 2, h / 2)
}
export function westFront(f, name) {
  const italian = name === ara,
    shave = name === ice
  const w = shave ? 5.39 : italian ? 8.12 : 10.8
  const door = shave ? 1.29 : italian ? 1.08 : 0.943,
    mid = name === gin ? -2.73 : 0
  const trim = shave ? cream : italian ? leaf : black,
    wall = shave ? 0xd8d6cc : italian ? 0xdbc9a7 : plum
  const outer = shave ? 3.434 : 6.481
  const panes = []
  for (const s of [-1, 1]) {
    const edge = mid + s * door,
      span = w / 2 - s * edge,
      count = shave ? 1 : italian ? 2 : s < 0 ? 2 : 6
    for (let j = 0; j < count; j++) {
      const x = edge + (s * (j + 0.5) * span) / count
      panes.push([x, 0, 0.085, span / count - 0.077, 3.014])
      if (j) f.box(x - (s * 0.5 * span) / count, 3.79, 0.599, 0.058, 3.11, 0.095, trim)
    }
    if (!shave) panes.push([mid + (s * door) / 2, 0, 0.085, door - 0.069, 3.014])
    const side = outer - w / 2
    f.box(s * (outer - side / 2), 3.845, 0.397, side, 3.47, 0.486, wall)
    for (const x of [edge, (s * w) / 2]) f.box(x, 3.79, 0.619, 0.091, 3.11, 0.13, trim)
    f.box((edge + (s * w) / 2) / 2, 4.375, 0.618, span, 0.071, 0.12, trim)
    if (!shave) f.pole(mid + s * 0.126, 3.5, 0.759, 0.047, 0.57, 0xb28a54)
    f.solid('glow', s * w * 0.39, 5.424, 1.059, 0.181, 0.039, 0.181, cream)
    f.lamp(s * w * 0.39, 5.346, 1.059, 4.36)
  }
  f.room(0, 3.79, 0.464, w, 3.11, name, 3, panes)
  f.box(0, 5.726, 0.376, 2 * outer, 0.817, 0.62, wall)
  f.box(0, 5.542, 0.961, outer * 2, 0.151, 1.623, shave ? cream : italian ? leaf : 0x47424b)
  if (!shave) f.box(mid, 3.79, 0.643, 0.061, 3.11, 0.095, trim)
  const depth = italian ? 2.32 : 1.83
  f.box(0, 2.205, depth / 2, outer * 2, 0.066, depth, 0x94877c)
  for (let i = -5; i < 5; i++)
    for (let j = 0; j < 3; j++)
      f.box(
        ((i + 0.5) * outer) / 5,
        2.244,
        ((j + 0.5) * depth) / 3,
        outer / 5 - 0.012,
        0.024,
        depth / 3 - 0.014,
        (i + j) % 2 ? 0xbcac98 : 0xc5b6a5,
      )
  if (!shave)
    f.box(italian ? 0 : 0.83, 5.839, 1.732, italian ? 3.27 : 5.69, 0.752, 0.154, italian ? leaf : cream)
  if (italian) {
    f.sign(0, 5.839, 1.818, 3.236, 0.644, flag, '#fff3da', '#26322b')
    for (const s of [-1, 1]) {
      const x = s * 3.527
      f.box(x, 2.558, 1.177, 0.674, 0.665, 0.664, 0x833927)
      f.plant(x, 2.851, 1.177, 2.257, 76 + s, true)
      f.block(x, 1.177, 0.397)
      f.box(s * 2.268, 3.38, 1.164, 0.743, 1.014, 0.072, wood, -0.11)
      f.box(s * 2.268, 3.38, 1.211, 0.653, 0.902, 0.035, cream, -0.11)
      f.pole(s * 2.268, 2.739, 1.155, 0.052, 0.984, black)
      for (let k = -4; k <= 4; k++)
        f.box(s * 2.268, 3.38 + k * 0.076, 1.239, 0.506 - 0.052 * (k % 3), 0.013, 0.012, wood, -0.11)
      f.block(s * 2.268, 1.164, 0.285)
      for (let i = 0; i < 3; i++) {
        const u = s * (1.34 + i * 0.41)
        f.pole(u, 2.725, 1.871, 0.386, 0.069, i % 2 ? leaf : 0x9e3022)
        for (const k of [-1, 1])
          for (const j of [-1, 1]) f.pole(u + k * 0.125, 2.475, 1.871 + j * 0.125, 0.028, 0.465, black)
        f.block(u, 1.871, 0.188)
      }
    }
  } else if (shave) {
    f.sign(-1.94, 3.83, 0.683, 1.126, 0.286, 'O P E N', '#1f4958', '#9bfbe3', 'bold SIZE Arial')
    f.box(-1.94, 4.221, 0.669, 0.014, 0.474, 0.017, black)
    for (const s of [-1, 1]) {
      const x = 1.912 + s * 0.258
      f.solid('orb', x, 3.885, 0.667, 0.459, 0.412, 0.056, s > 0 ? 0xe888ad : 0x62c3db)
      for (let j = 0; j < 6; j++) f.box(x, 3.654 - j * 0.044, 0.67, 0.371 - j * 0.052, 0.047, 0.036, 0x399ebc)
      for (const k of [-1, 1]) f.solid('orb', x + 0.086 * k, 3.889, 0.704, 0.039, 0.064, 0.021, black)
    }
    f.sign(0, 5.107, 0.726, 2.457, 0.537, 'Lahaina', '#fffaf0', '#182026', 'italic bold SIZE Georgia')
    for (const s of [-1, 1]) {
      f.box(s * 2.577, 3.126, 0.618, 0.115, 1.78, 0.126, cream)
      f.box(s * 2, 3.076, 0.618, 1.396, 0.11, 0.137, cream)
    }
  } else {
    f.sign(
      0.83,
      5.839,
      1.818,
      5.641,
      0.733,
      '銀座 梅林   GINZA BAIRIN',
      '#fff5e4',
      '#592d61',
      'bold SIZE Georgia',
    )
    f.box(1.981, 2.431, 1.042, 6.781, 0.396, 0.796, 0x554951)
    for (let i = 0; i < 15; i++)
      f.plant(-1.06 + i * 0.432, 2.593, 1.057, 0.591 + 0.216 * Math.cos(3 * i), 37 + i, true)
    for (let i = 0; i < 9; i++) f.block(-1.09 + i * 0.764, 1.034, 0.404)
    for (const x of [-4.007, -1.464, 2.854, 5.8]) {
      f.box(x, 4.812, 0.737, 0.218, 0.477, 0.192, black)
      f.solid('glow', x, 4.81, 0.859, 0.145, 0.32, 0.074, cream)
    }
  }
}
function trattoria({ box, put, table, bottles, host, lamp, planter, frame, W, B, h }) {
  for (const s of [-1, 1]) {
    const wall = frame(s * (W - 0.092), -6, -s * half)
    wall.box(0, 0.457, 0, 11.943, 0.892, 0.113, wood)
    for (let i = -2; i <= 2; i++) {
      const x = i * 2.18
      wall.box(x, 1.715, 0.047, 1.241, 0.941, 0.107, black)
      wall.put('landscape', x, 1.715, 0.116, 1.124, 0.834, 0.036, i % 2 ? 0xb76841 : 0x435946)
    }
    for (let j = 0; j < 4; j++) {
      const z = -2.073 - j * 2.473,
        x = s * 1.984
      table(x, z, cream, black, false, 4)
      put('gingham', x, 0.735, z, 1.014, 0.14, 0.988, cream)
      lamp(x, z, 0.139, 2.274, black)
      put('oval', x, 2.169, z, 0.194, 0.238, 0.194, 0xffedbd)
    }
    planter(s * 3.746, -0.743)
    box(s * 2.08, h - 0.094, -6.36, 0.173, 0.213, 12.574, 0xe6bf85)
  }
  for (let i = 0; i < 6; i++) box(0, h - 0.136, -1 - i * 2.136, W * 2, 0.254, 0.195, 0xe8c794)
  bottles(1.956, B + 0.28, 0, 3.724, 4)
  bottles(-2.14, B + 0.28, 0, 3.482, 4)
  host(1.951, B + 1.648, 3.78)
}
function tonkatsu({ box, put, frame, bar, bottles, booth, lamp, W, B, h, soffit }) {
  booth(-W + 0.438, -6.717, half, 8.34, orange, 6, black)
  for (let i = 0; i < 6; i++) {
    const z = -3.242 - i * 1.39
    lamp(-W + 1.371, z, 0.326, 2.101, black)
    for (let k = -4; k <= 4; k++) put('board', -W + 0.063, 1.931, z + k * 0.083, 0.091, 1.91, 0.045, wood)
  }
  box(-2.89, 1.132, B + 0.04, 1.245, 2.271, 0.096, black)
  put('board', -2.89, 1.115, B + 0.099, 1.139, 2.174, 0.068, 0x583423)
  put('metal', -2.455, 1.033, B + 0.178, 0.046, 0.312, 0.085, cream)
  for (const x of [-4.67, -0.867]) box(x, 1.717, B + 0.1, 0.984, 0.846, 0.059, wood)
  bar(-0.573, -5.175, -half, 5.886, black, 0x523529, black, false)
  soffit(0.083, -5.176, 1.478, 5.953, 0x423032)
  const divider = frame(0.889, -8.863)
  divider.foot(2.504, 1.384)
  divider.box(0, h / 2, 0, 2.504, h, 1.384, black)
  for (let j = 0; j < 19; j++)
    for (let i = 0; i < 5; i++) {
      const tone = [0x534d47, 0x37342f, 0x60564c, 0x443f39][(i * 7 + j * 3) % 4]
      divider.box(-1 + i * 0.5, 0.08 + j * 0.16, 0.711, 0.493, 0.152, 0.062 + 0.027 * Math.sin(i + j), tone)
      divider.box(-1.277, 0.08 + j * 0.16, -0.546 + i * 0.27, 0.074, 0.153, 0.261, tone)
    }
  const pass = frame(0.279, -5.094, -half)
  pass.foot(5.962, 0.195)
  pass.box(0, 1.55, 0, 5.962, 3.1, 0.113, black)
  pass.box(0, 1.138, 0.129, 5.9, 0.064, 0.384, wood)
  for (let i = -2; i <= 2; i++) {
    pass.box(i * 1.131, 1.572, 0.069, 0.997, 0.811, 0.032, 0x514039)
    for (let j = -1; j <= 1; j++) {
      pass.put('cone', i * 1.131 + j * 0.291, 1.263, 0.191, 0.239, 0.181, 0.221, cream)
      pass.put('tube', i * 1.131 + j * 0.291, 1.363, 0.191, 0.241, 0.018, 0.222, wood)
    }
  }
  pass.put('light', 0, 2.317, 0.097, 5.786, 0.497, 0.053, cream)
  for (let k = -2; k <= 2; k++) pass.box(k * 1.163, 2.309, 0.173, 0.043, 0.61, 0.052, wood)
  bar(3.393, -4.623, 0, 3.885, wood, 0xb47537, wood)
  bottles(3.327, -6.041, 0, 3.956, 4)
  soffit(3.221, -5.048, 4.354, 2.573, wood)
  put('light', -2.434, h - 0.031, -6.147, 0.183, 0.045, 11.496, cream)
}
function shave({ island, box, put, frame, B, screen, fan }) {
  const service = island(0, -3.069, 0, 4.875, 0xd2d2c5, 0xeee7da, 0.998)
  const colors = [0xd35777, 0xe4bb35, 0x4bb4d1, 0x69b854, 0x9275ba]
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.94
    service.box(x, 0.478, 0.397, 0.946, 0.647, 0.024, colors[i + 2])
    service.put('cone', x, 0.465, 0.418, 0.197, 0.294, 0.067, cream, Math.PI)
    service.put('oval', x, 0.621, 0.432, 0.279, 0.241, 0.052, colors[(i + 4) % 5])
  }
  for (const x of [-2.402, -1.435, 1.27, 2.395]) box(x, 1.711, -2.73, 0.061, 1.49, 0.066, cream)
  box(0, 2.477, -2.719, 4.957, 0.108, 0.112, cream)
  for (const s of [-1, 1]) put('glass', s * 1.854, 1.71, -2.756, 1.053, 1.438, 0.019, 0xc7e0de)
  for (let j = 0; j < 3; j++) {
    const y = 0.91 + j * 0.457
    box(0, y, B + 0.215, 5.081, 0.062, 0.456, cream)
    for (let i = 0; i < 22; i++) {
      const x = (i - 10.5) * 0.222
      put('tube', x, y + 0.153, B + 0.276, 0.112, 0.251, 0.112, colors[(i + j * 3) % 5])
      put('tube', x, y + 0.314, B + 0.276, 0.034, 0.091, 0.034, cream)
    }
  }
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 9; i++)
      put('cone', 1.489 + j * 0.191, 1.089 + i * 0.048, -3.18, 0.164, 0.141, 0.164, j % 2 ? cream : 0x3ab4d9)
  const rig = frame(-1.79, -3.132)
  rig.box(0, 1.49, -0.119, 0.322, 0.938, 0.216, 0x5bc5cf)
  rig.put('tube', 0, 1.835, 0.071, 0.529, 0.266, 0.53, cream)
  rig.put('metal', 0, 1.571, 0.079, 0.074, 0.359, 0.074, black)
  rig.put('cone', 0, 1.168, 0.108, 0.326, 0.294, 0.326, 0xebda49)
  rig.put('oval', 0, 1.319, 0.108, 0.314, 0.206, 0.315, 0xf7c9cc)
  screen(0.07, 2.617, B + 0.135, 3.356)
  for (let j = -2; j <= 2; j++) {
    const x = 0.49 + j * 0.289
    put('tube', x, 1.093, -3.216, 0.234, 0.174, 0.234, colors[j + 2])
    put('metal', x, 1.189, -3.216, 0.246, 0.024, 0.246, cream)
  }
  for (const s of [-1, 1]) {
    const side = frame(s * 2.735, -2.917, -s * half)
    for (let k = -4; k <= 4; k++) side.box(k * 0.608, 1.477, 0, 0.592, 2.87, 0.048, 0xf2ebda)
    side.box(0, 1.854, 0.037, 1.874, 1.016, 0.042, wood)
    side.put('menu', 0, 1.854, 0.068, 1.805, 0.951, 0.027, cream)
  }
  fan(0, -1.284, cream)
}
export const westPlans = { [gin]: tonkatsu, [ara]: trattoria, [ice]: shave }
