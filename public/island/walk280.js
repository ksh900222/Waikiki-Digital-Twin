// 280 Beach Walk. Retain the historic Bills bookmark at the same doors.
// The lease plan fixes unit order and gross area, not fixture locations.
// Model only the customer-accessible part of each ground-floor suite.
export const inn = 'Side Street Inn',
  bills = 'Bills',
  gallery = 'Le Blank Art',
  gem = 'Yukizaki'
const white = 0xfff8eb,
  stone = 0xc8bdab,
  oak = 0xaf7442,
  teak = 0x5d3524,
  iron = 0x27262a,
  gold = 0xc3a36b,
  slate = 0x657483
const half = Math.PI / 2
export function walkRows(rows) {
  const result = rows.map((row) =>
    Math.hypot(row[0] + 393.95, row[1] + 411.35) < 0.08 ? [...row.slice(0, 4), gallery, 0, 4.1] : row,
  )
  // Unit 101 has the recessed end frontage between Rock Shop and 298.
  return [...result, [-390.3, -444.95, 1.5344, 5.5, gem, 1, 4.1]]
}
export function walkTree(x, z) {
  return Math.hypot(x + 391.418, z + 404.631) < 0.25 ? -400.897 : z
}
export const walkViews = {
  [inn]: {
    entry: ['유리문과 체크인', 0, -0.737, -0.05, -0.108],
    case: ['나무 표식과 안내대', 0.648, -3.018, -0.278, -0.096],
    stair: ['계단과 승강기', 0.651, -5.869, -0.241, 0.053],
    glass: ['거리와 입구', 0.938, -4.629, 2.845, -0.055],
  },
  [bills]: {
    entry: ['옛 빌즈 입구', 0, -0.737, -0.05, -0.108],
    case: ['카페 카운터', 0.283, -3.466, -1.832, -0.237],
    seats: ['창가의 작은 테이블', -0.381, -5.513, 1.984, -0.228],
    glass: ['유리문과 보도', -0.068, -3.256, 2.644, -0.078],
  },
  [gallery]: {
    entry: ['전시벽과 의자', 0, -0.754, 0.054, -0.025],
    case: ['원형 작품과 화병', -0.033, -2.424, 0.102, -0.13],
    salon: ['안쪽 전시실', -1.713, -8.623, 0.585, -0.039],
    glass: ['접이문과 유리창', -1.381, -3.138, -2.853, -0.027],
  },
  [gem]: {
    entry: ['시계 진열실', 0, -0.794, 0, -0.127],
    case: ['유리 쇼케이스', -1.215, -4.337, 1.063, -0.397],
    lounge: ['상담 좌석', 0.97, -10.067, -0.501, -0.127],
    glass: ['거리 방향 반사', 1.433, -3.211, 3.099, -0.081],
  },
}
export const walkFinishes = {
  [inn]: [0x98adba, 0xe9eced, 0xac8964, 0.176, 0],
  [bills]: [0xf6f3df, white, 0xe6dec5, 0.213, -1],
  [gallery]: [0xfffefd, white, 0xf8f6f0, 0.373, -1],
  [gem]: [0xbfafa1, 0xeee9e1, 0xc6c2b8, 0.27, -1],
}
const apertures = {
  [bills]: [5.532, 3.328, 1.047],
  [gallery]: [6.371, 3.584, 1.123],
  [gem]: [5.136, 3.415, 0.853],
}
export function walkFront(f, name) {
  const cafe = name === bills,
    art = name === gallery
  const [w, h, door] = apertures[name],
    g = f.sub(0, 0.418),
    W = w / 2,
    y = 2.235 + h / 2
  const panes = [],
    trim = cafe ? iron : art ? 0x49484a : 0x6c635d
  const header = cafe ? 5.975 : 6.031
  let title = name
  if (name === gem) {
    g.box(0, 2.211, 2.731, 5.521, 0.099, 5.577, 0x9c9488)
    for (let j = -3; j <= 3; j++) g.box(j * 0.733, 2.264, 2.731, 0.011, 0.008, 5.552, 0x696053)
    for (let j = 1; j <= 7; j++) g.box(0, 2.265, 0.731 * j, 5.488, 0.009, 0.014, 0x696053)
  }
  if (cafe) {
    const swap = g.variantSign(0, header, 0.257, 2.445, 0.631, [
      ['SIDE STREET INN', '#ebebde', '#393331', 'bold SIZE Georgia'],
      ['bills', '#ebebde', '#83a332', 'bold SIZE Arial'],
    ])
    title = { variants: [inn, bills], change: swap }
    g.box(0, 6.131, 0.059, 6.314, 1.273, 0.326, 0xebeade)
    g.box(0, 5.502, 0.949, 5.947, 0.119, 1.981, white, 0.09)
    for (let j = -2; j <= 2; j++) g.box(j * 1.431, 5.425, 0.973, 0.045, 0.067, 1.87, 0x96938a, 0.09)
  } else {
    g.solid('koa', 0, 6.103, 0.165, w + 0.337, 0.748, 0.38, teak)
    if (art)
      g.sign(0, 6.024, 0.372, 3.102, 0.427, 'L E   B L A N K   A R T', '#363439', '#ffffff', 'SIZE Georgia')
    else g.sign(0, 6.004, 0.374, 2.871, 0.571, 'Y U K I Z A K I', '#fffcf2', '#433e3c', 'SIZE Georgia')
  }
  for (const s of [-1, 1]) {
    const u = (s * (door + W)) / 2,
      span = W - door - 0.088
    panes.push([u, -0.212, 0.079, span, h - 0.582])
    g.box(u, 2.313, 0.108, span, 0.156, 0.163, trim)
    for (const x of [door, W]) g.box(s * x, y, 0.103, 0.081, h, 0.144, trim)
    g.box(s * (W + 0.178), 4.383, 0.146, cafe ? 0.381 : 0.263, 4.328, 0.46, cafe ? white : oak)
    if (art)
      g.sign(
        u,
        2.664,
        0.166,
        span,
        0.266,
        s === 1 ? 'L E   B L A N K' : 'A R T',
        '#f6f6ef',
        '#393635',
        'SIZE Georgia',
      )
    if (cafe || art) {
      const leaf = g.sub(s * door, 0.15, s * 0.189)

      // Slender metal rails and glass are separate so the centre stays open.
      leaf.sub(0, 0.515, half).pane(0, 3.681, 0, 1.022, 2.653)
      for (const z of [0, 1.029]) leaf.box(0, 3.65, z, 0.065, 2.854, 0.064, trim)
      for (const Y of [2.298, 5.089]) leaf.box(0, Y, 0.519, 0.077, 0.091, 1.089, trim)
      leaf.solid('brass', -s * 0.059, 3.394, 0.923, 0.035, 0.521, 0.039, gold)
    } else {
      panes.push([(s * door) / 2, -0.212, 0.079, door - 0.061, h - 0.582])
      g.box(s * 0.027, 3.686, 0.131, 0.043, 2.906, 0.118, trim)
      g.solid('brass', s * 0.142, 3.503, 0.226, 0.038, 0.786, 0.046, gold)
    }
    g.lamp(s * (W - 0.473), 5.251, 0.457, 2.93)
  }
  panes.push([0, h / 2 - 0.211, 0.079, w - 0.103, 0.327])
  g.box(0, 2.235 + h - 0.441, 0.133, w, 0.091, 0.179, trim)
  g.room(0, y, 0, w, h, title, name === gem ? 1 : 0, panes, [0, door, 0.038, 0])
}
export function walkAtlas(c, name) {
  const lines =
    name === inn
      ? ['Side Street', 'Inn', 'COME ON UP', 'WAIKIKI']
      : name === bills
        ? ['bills', 'COFFEE', 'BREAKFAST', 'HONOLULU']
        : name === gallery
          ? ['L E   B L A N K', 'A R T', 'W A I K I K I', 'GALLERY']
          : ['YUKIZAKI', 'G E M   C A S T L E', 'HONOLULU', 'WATCHES']
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (let i = 0; i < 4; i++) {
    c.fillStyle = name === inn && i < 2 ? '#b77b49' : name === gallery ? '#161618' : '#faf5ee'
    c.fillRect(0, i * 64, 512, 64)
    c.fillStyle = name === gallery ? '#eeeeea' : name === bills ? '#7d952e' : '#402718'
    c.font = 'bold 49px Georgia'
    c.fillText(lines[i], 256, i * 64 + 32, 474)
  }
}
function seat(frame, x, z, a, pad) {
  const g = frame(x, z, a)
  g.foot(0.682, 0.683)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) g.box(s * 0.244, 0.202, t * 0.243, 0.045, 0.404, 0.045, iron)
    g.put('upholstery', s * 0.296, 0.54, 0, 0.088, 0.287, 0.612, pad)
  }
  g.put('upholstery', 0, 0.438, 0, 0.632, 0.179, 0.607, pad)
  g.put('upholstery', 0, 0.73, -0.277, 0.658, 0.617, 0.124, pad, 0, -0.098)
}
function loungeTable(frame, x, z) {
  const g = frame(x, z)
  g.foot(0.52, 0.52)
  g.put('tube', 0, 0.032, 0, 0.434, 0.064, 0.434, iron)
  g.put('metal', 0, 0.324, 0, 0.061, 0.645, 0.061, gold)
  g.put('tube', 0, 0.642, 0, 0.563, 0.063, 0.563, iron)
  g.put('tube', 0, 0.777, 0, 0.159, 0.212, 0.159, white)
  for (let i = -2; i <= 2; i++) {
    g.box(i * 0.019, 0.989, 0, 0.007, 0.257, 0.009, 0x58744a, -0.142 * i)
    g.put('oval', i * 0.037, 1.114, 0, 0.079, 0.066, 0.072, white)
  }
}
function reception(f, old) {
  const { frame, lights, h, desk, plant, bounce } = f,
    g = frame()
  const wall = old ? white : 0x98adba
  for (const s of [-1, 1]) {
    lights(s * 1.964, -3.295, 5.717)
    for (const z of [-6.23, -10.784]) {
      const door = frame(s * 2.685, z, -s * half)
      door.box(0, 1.389, 0, 1.574, 2.778, 0.096, iron)
      for (let i = -1; i <= 1; i++)
        for (let j = 0; j < 4; j++)
          door.box(i * 0.436, 0.802 + j * 0.514, 0.057, 0.397, 0.465, 0.043, 0x68594b)
      door.put('metal', 0.528, 1.159, 0.112, 0.057, 0.49, 0.062, gold)
      door.put('light', 1.034, 1.92, 0.071, 0.138, 0.452, 0.084, 0xffe5bc)
    }
  }
  // Stairs turn at the first landing. Timber rail follows the curved inner wall.
  const start = -7.834
  for (let i = 0; i < 15; i++) {
    const step = frame(-0.598, start - i * 0.283),
      y = 0.174 * (i + 1)
    step.foot(1.525, 0.285)
    step.box(0, y / 2, 0, 1.525, y, 0.285, stone)
    step.box(0, y, 0.014, 1.531, 0.034, 0.302, white)
    step.box(0.754, (y + 0.824) / 2, 0, 0.086, y + 0.824, 0.294, wall)
    for (const s of [-1, 1]) step.box(s * 0.744, y + 0.872, 0, 0.058, 0.069, 0.347, teak, 0, 0.546)
  }
  frame(-0.599, -12.728).foot(1.532, 1.516)
  g.box(-0.599, 1.305, -12.728, 1.533, 2.61, 1.518, stone)
  for (let j = 0; j < 12; j++) {
    const a = (j * Math.PI) / 22
    g.box(
      0.156 + 0.841 * (1 - Math.cos(a)),
      3.446,
      -11.79 - 0.841 * Math.sin(a),
      0.081,
      0.082,
      0.142,
      teak,
      0,
      0,
      -a,
    )
  }
  g.box(-1.444, h / 2, -10.512, 0.164, h, 6.129, wall)
  g.box(-2.134, h / 2, -7.777, 1.177, h, 0.147, wall)
  frame(-2.137, -7.777).foot(1.174, 0.15)
  const lift = frame(1.546, -11.932)
  lift.foot(2.142, 0.331)
  lift.box(0, 1.37, 0, 2.157, 2.741, 0.338, iron)
  for (const s of [-1, 1]) lift.put('metal', s * 0.429, 1.176, 0.186, 0.846, 2.352, 0.048, 0x958578)
  lift.put('light', 0, 2.554, 0.186, 0.235, 0.065, 0.028, white)
  lift.box(-0.977, 1.207, 0.184, 0.121, 0.268, 0.046, stone)
  g.box(1.479, h / 2, -12.175, 2.53, h, 0.113, wall)
  for (const x of [-1.932]) {
    g.put('light', x, 1.814, -7.632, 0.196, 0.564, 0.077, 0xffd896)
    for (const y of [1.618, 1.999]) g.box(x, y, -7.594, 0.219, 0.043, 0.052, gold)
  }
  if (old) {
    desk(-2.004, -3.53, 1.256, oak)
    const shelves = frame(-2.637, -2.658, half)
    shelves.box(0, 1.859, 0, 2.897, 1.532, 0.1, teak)
    for (const y of [1.376, 1.939]) {
      shelves.put('board', 0, y, 0.151, 2.843, 0.065, 0.298, oak)
      for (let j = -6; j <= 6; j++)
        shelves.put('tube', j * 0.193, y + 0.144, 0.16, 0.128, 0.226, 0.128, j % 3 ? white : oak)
    }
    shelves.put('stallSign', 0, 2.427, 0.061, 1.544, 0.278, 0.024, 0xff0000)
    const counter = frame(-2.02, -2.194)
    counter.foot(1.271, 1.483)
    counter.box(0, 0.529, 0, 1.271, 1.058, 1.483, 0xc5d4a1)
    counter.box(0, 1.082, 0, 1.299, 0.061, 1.517, white)
    for (let j = 0; j < 5; j++)
      counter.put('tube', 0.292, 1.189, 0.518 - 0.259 * j, 0.177, 0.173, 0.177, white)
    counter.put('stallSign', 0, 0.648, 0.752, 0.834, 0.283, 0.027, 0)
    for (const z of [-1.49, -3.876]) {
      const t = frame(1.935, z)
      t.foot(0.891, 0.793)
      t.put('board', 0, 0.776, 0, 0.911, 0.062, 0.817, oak)
      for (const s of [-1, 1]) {
        t.box(0.358 * s, 0.38, 0, 0.058, 0.769, 0.652, teak)
        t.put('tube', 0.212 * s, 0.892, 0, 0.079, 0.176, 0.078, white)
        seat(frame, 1.935, z + s * 0.783, s > 0 ? Math.PI : 0, 0xb28963)
      }
    }
  } else {
    // Free-standing round timber sign and two brass queue rails in the 2026 lobby.
    const sign = frame(-0.427, -4.913)
    sign.foot(1.245, 0.369)
    frame(-2.301, -4.913).foot(0.252, 0.252)
    sign.put('tube', 0, 1.24, 0, 1.197, 0.097, 1.197, oak, 0, half, 0)
    sign.put('stallSign', 0, 1.356, 0.059, 1.051, 0.272, 0.028, 0)
    sign.put('stallSign', 0, 1.073, 0.059, 0.596, 0.225, 0.028, 0xff0000)
    for (const x of [-1.874, -0.427, 0.431]) {
      sign.put('metal', x, 0.885, 0, 0.034, 1.771, 0.035, gold)
      sign.put('tube', x, 0.043, 0, 0.258, 0.085, 0.258, iron)
    }
    sign.put('metal', -0.905, 1.804, 0, 2.76, 0.043, 0.044, gold)
    const host = frame(1.987, -5.914)
    host.foot(1.184, 0.751)
    host.put('board', 0, 0.503, 0, 1.184, 1.006, 0.751, teak)
    host.box(0, 1.026, 0, 1.242, 0.067, 0.788, iron)
    host.put('stallSign', 0, 0.669, 0.39, 0.882, 0.243, 0.024, 0x00ff00)
    plant(2.204, 1.07, -5.88)
    for (const z of [-8.87, -9.896]) seat(frame, 2.194, z, -half, teak)
  }
  bounce(0, 2.19, -6.87, 3.72)
}
// Original abstract reliefs on individual frames. No reference photographs
// are sampled by the renderer.
function panel(g, u, y, w, h, seed) {
  const colors = [0xf16435, 0x16747f, 0xaf3049, 0x372443, 0xf3ce69, 0xcc4491, 0x1467a6, 0xfbf1e0]
  g.box(u, y, 0.044, w + 0.064, h + 0.064, 0.089, iron)
  g.box(u, y, 0.092, w, h, 0.026, colors[seed % 8])
  for (let j = 0; j < 17; j++) {
    const a = j * 2.397 + seed * 0.913
    g.put(
      j % 3 ? 'oval' : 'box',
      u + Math.cos(a) * w * 0.277,
      y + Math.sin(a * 1.57) * h * 0.308,
      0.112 + j * 0.002,
      w * (0.082 + 0.053 * (j % 4)),
      h * (0.064 + 0.045 * (j % 5)),
      0.012,
      colors[(j * 3 + seed * 7) % 8],
      a,
    )
  }
}
function artRoom({ frame, wall, lights, h, bounce }) {
  const g = frame(),
    display = frame(0.173, -4.791)
  display.foot(2.776, 0.248)
  display.box(0, h / 2, 0, 2.776, h, 0.248, white)
  display.put('tube', 0, 2.24, 0.177, 1.565, 0.094, 1.565, 0xdd471a, 0, half)
  for (let i = 0; i < 22; i++) {
    const a = i * 2.399,
      r = i < 6 ? 0.21 : 0.674
    display.put(
      'tube',
      Math.sin(a) * r,
      2.24 + Math.cos(a) * r,
      0.235,
      0.137,
      0.019,
      0.137,
      i % 3 ? gold : 0x992718,
      0,
      half,
    )
  }
  for (const s of [-1, 1]) {
    seat(frame, 0.173 + s * 0.858, -4.131, -s * 0.319, 0x827675)
    lights(s * 1.579, -9.012, 16.17)
    for (let j = 0; j < 7; j++) {
      const z = -1.68 - j * 2.327
      panel(wall(s, z, 0.042), 0, 1.673, 1.331 + 0.217 * (j % 3), 1.651, j + (s + 1) * 3)
    }
    const win = frame(2.211 * s, -0.621)
    win.foot(1.521, 0.314)
    win.box(0, 0.34, 0, 1.521, 0.68, 0.314, white)
    panel(win, 0, 1.441, 1.392, 1.399, s + 3)
  }
  loungeTable(frame, 0.173, -4.022)
  for (let j = 0; j < 21; j++) g.box(0, h - 0.087, -0.418 - j * 0.837, 6.308, 0.174, 0.078, white)
  const turn = frame(-1.853, -12.613, 0.248)
  turn.foot(2.423, 0.211)
  turn.box(0, h / 2, 0, 2.423, h, 0.211, white)
  panel(frame(-1.825, -12.505, 0.248), 0, 1.653, 1.918, 1.518, 2)
  for (const x of [-0.334, 1.779]) {
    const plinth = frame(x, -14.645)
    plinth.foot(1.143, 0.783)
    plinth.box(0, 0.404, 0, 1.143, 0.808, 0.783, white)
    for (let i = 0; i < 6; i++)
      plinth.put(
        'oval',
        0.16 * Math.sin(i * 2),
        0.934 + 0.147 * i,
        0,
        0.421,
        0.33,
        0.332,
        i % 2 ? redTone : iron,
        0.52 * i,
      )
  }
  for (let i = -2; i <= 2; i++) panel(frame(0, -17.644), i * 1.145, 1.586, 0.979, 1.286, 3 + i)
  bounce(0, 2.514, -3.415, 3.428)
}
const redTone = 0xca4a39
function showcase(g, length, central = false) {
  g.foot(length, 0.681)
  g.put('board', 0, 0.378, 0, length, 0.736, 0.666, 0xb7ada2)
  g.box(0, 0.068, 0, length, 0.136, 0.674, 0x6d625b)
  g.box(0, 0.754, 0, length, 0.041, 0.68, white)
  g.put('glass', 0, 0.963, 0, length, 0.387, 0.682, white)
  for (const s of [-1, 1]) {
    g.put('metal', 0, 1.159, s * 0.334, length, 0.021, 0.023, gold)
    g.put('light', 0, 1.131, s * 0.319, length, 0.017, 0.019, white)
    for (const t of [-1, 1])
      g.put('metal', t * (length / 2 - 0.013), 0.967, s * 0.33, 0.022, 0.396, 0.024, gold)
  }
  const count = Math.floor(length / 0.219)
  for (let j = 0; j < count; j++) {
    const x = length * ((j + 0.5) / count - 0.5)
    for (const s of [-1, 1]) {
      const z = s * 0.155,
        finish = (j + s) % 3 ? 0xc3c2bd : gold
      g.put('upholstery', x, 0.829, z, 0.162, 0.1, 0.244, j % 4 ? 0xc9bbad : slate)
      g.put('metal', x, 0.883, z, 0.056, 0.017, 0.222, finish)
      g.put('tube', x, 0.906, z, 0.099, 0.032, 0.099, finish)
      g.put('tube', x, 0.925, z, 0.079, 0.009, 0.079, j % 3 ? iron : 0xe0dacc)
      if (central) {
        g.box(x + 0.011, 0.933, z, 0.004, 0.004, 0.056, white, 0, 0, 0.92)
        g.box(x, 0.934, z - 0.009, 0.004, 0.004, 0.032, white)
      }
    }
  }
}
function jeweler({ frame, wall, lights, h, bounce }) {
  const g = frame()
  for (const s of [-1, 1]) {
    lights(s * 1.283, -7.873, 13.691)
    for (let j = 0; j < 4; j++) {
      const z = -2.128 - j * 2.537
      const fixture = wall(s, z, 0.423)
      showcase(fixture, 2.439)
      fixture.put('board', 0, 1.969, -0.328, 2.479, 1.58, 0.097, 0x978678)
      fixture.box(0, 1.648, -0.192, 2.343, 0.049, 0.32, stone)
      fixture.put('light', 0, 2.546, -0.127, 2.384, 0.036, 0.128, white)
      for (let k = -2; k <= 2; k++) {
        const x = 0.437 * k
        fixture.box(x, 1.86, -0.138, 0.305, 0.394, 0.084, 0x433934)
        fixture.put('metal', x, 1.87, -0.068, 0.061, 0.264, 0.052, gold)
        fixture.put('tube', x, 1.874, -0.027, 0.137, 0.034, 0.137, gold, 0, half)
        fixture.put('tube', x, 1.874, -0.006, 0.108, 0.018, 0.108, iron, 0, half)
      }
    }
    seat(frame, s * 1.139, -12.026, -s * 0.551, slate)
    const window = frame(s * 1.693, -0.493)
    showcase(window, 1.45)
    window.put('light', 0, 2.838, 0.047, 1.452, 0.031, 0.128, white)
    window.box(0, 2.879, 0.047, 1.482, 0.061, 0.228, gold)
  }
  for (let i = 0; i < 3; i++) {
    const island = frame(0, -3.157 - i * 2.418, half)
    showcase(island, 2.292, true)
    island.put('metal', 0, 1.146, 0, 2.271, 0.029, 0.043, gold)
  }
  loungeTable(frame, 0, -12.453)
  for (let i = -4; i <= 4; i++) {
    g.put('metal', i * 0.483, h - 0.098, -7.387, 0.021, 0.184, 14.502, gold)
    g.put('light', i * 0.483, h - 0.199, -7.387, 0.013, 0.015, 14.49, white)
  }
  g.put('stallSign', 0, 2.127, -15.327, 3.082, 0.664, 0.041, 0)
  g.put('stallSign', 0, 1.611, -15.325, 2.221, 0.272, 0.041, 0xff0000)
  bounce(0, 2.127, -5.875, 4.187)
}
export const walkPlans = {
  [inn]: (f) => reception(f, false),
  [bills]: (f) => reception(f, true),
  [gallery]: artRoom,
  [gem]: jeweler,
}

// Split the ceiling at the stair landing, still above the public lobby.
export function landingCeiling(g, h) {
  g.box(0, h + 0.045, -4.315, 5.71, 0.09, 8.71, white)
  for (const [x, w] of [
    [-2.135, 1.437],
    [1.537, 2.639],
  ]) {
    g.box(x, h + 0.045, -11.164, w, 0.09, 5.022, white)
  }
  g.box(-0.598, h + 1.831, -11.164, 1.712, 0.091, 5.022, white)
  for (const x of [-1.463, 0.263]) g.box(x, h + 0.914, -11.164, 0.108, 1.828, 5.023, white)
  for (const z of [-8.686, -13.619]) g.box(-0.598, h + 0.914, z, 1.748, 1.828, 0.098, white)
  g.put('light', -0.598, h + 1.757, -11.731, 0.521, 0.023, 0.971, white)
}
