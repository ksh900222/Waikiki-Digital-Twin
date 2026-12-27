// 333 Royal Hawaiian Avenue. Coordinates are measured along the Cuckoo
// frontage. The ordering windows face the road and the shared patio.
export const topped = 'Topped Waikiki',
  cuckoo = 'Cuckoo Coconuts'
export const laneWidth = 17.04
const cream = 0xfff5dd,
  mint = 0x7cc8aa,
  wood = 0x98582f,
  teak = 0x59311f,
  dark = 0x251b1b,
  green = 0x235449
const service = ['토프드 주문창', -5.155, -0.428, -0.314, -0.096]
const pickup = ['옆면 픽업 창과 메뉴', -0.965, -4.82, -1.584, -0.073]
const court = ['파라솔 아래 좌석', 2.582, -3.413, 0.026, -0.077]
const stage = ['라이브 무대', 2.619, -10.473, 0.046, -0.037]
const bar = ['티키 바', 4.238, -8.355, 1.426, -0.132]
const gate = ['티키 조각 입구', 2.54, -0.514, 0.046, 0.012]
const glass = ['픽업 창 유리', -1.533, -3.775, -2.012, -0.04]
export const laneViews = {
  [topped]: { entry: service, case: pickup, glass, court, bar, stage },
  [cuckoo]: { entry: gate, case: court, bar, stage, pickup, glass },
}
export function laneRows(rows) {
  return rows
    .filter((r) => r[4] !== topped)
    .map((r) => (r[4] === cuckoo ? [-146.636, -322.033, -0.7354, laneWidth, cuckoo, 3, 4.1] : r))
}
export const laneDoor = (x) => (x < -2.97 ? 1 : 0)
export function laneFront(f, parasol) {
  // No glass across either public entrance. The actual fixed panes
  // are recessed in the kiosk, so they belong to its interior geometry.
  f.room(0, 3.985, 0.285, laneWidth, 3.5, { variants: [cuckoo, topped], pick: laneDoor, change() {} }, 3, 0)
  f.box(0, 2.216, 1.353, 17.16, 0.054, 2.672, 0xa18b78)
  for (const s of [-1, 1]) f.box(s * 8.543, 3.981, 0.205, 0.117, 3.502, 0.241, teak)
  // Foliage along both wings flanks the carved gate.
  for (const x of [-1.243, 6.395]) {
    f.box(x, 2.411, 0.611, 3.746, 0.362, 0.552, teak)
    for (let j = -4; j <= 4; j++)
      f.plant(x + j * 0.397, 2.572, 0.635, 1.589 + 0.573 * Math.sin(j * 5 + x), j + 7, true)
  }
  f.box(2.677, 5.736, 0.166, 11.727, 0.232, 0.564, teak)
  for (let i = 0; i < 22; i++)
    f.box(
      -2.964 + 0.536 * i,
      5.512,
      0.362,
      0.511,
      0.236 + 0.146 * Math.cos(i * 13),
      0.088,
      wood,
      0,
      0.128 * Math.sin(i),
    )
  f.box(-6.013, 5.513, 0.452, 4.927, 0.416, 0.151, mint)
  for (const x of [-8.317, -3.722]) f.box(x, 3.891, 0.462, 0.111, 3.26, 0.114, cream)
  f.sign(-6.054, 5.481, 0.556, 2.551, 0.371, 'T O P P E D', '#70b69d', '#fffcec', 'bold SIZE Arial')
  for (let j = 0; j < 18; j++) {
    const x = -2.926 + j * 0.648
    f.plant(x, 5.667, 0.318, 0.581 + Math.sin(j) * 0.153, j, true)
    f.solid('glow', x, 5.537, 0.481, 0.077, 0.093, 0.066, j % 2 ? 0xff4899 : 0x7888ff)
  }
  for (const x of [1.31, 3.966]) f.pole(x, 5.182, 0.41, 0.113, 1.166, wood)
  // Keep the actual staggered back edge instead of enclosing the west lot.
  for (const [x, z, w, d] of [
    [-8.524, -3.147, 0.115, 6.735],
    [-8.524, -8.227, 0.115, 3.651],
    [-5.199, -10.048, 6.65, 0.134],
    [-1.874, -13.49, 0.144, 6.89],
    [2.843, -16.95, 11.438, 0.137],
    [8.514, -8.445, 0.126, 16.982],
  ]) {
    f.box(x, 3.792, z, w, 3.129, d, teak)
  }
  for (const s of [-1, 1]) {
    f.box(-5.994 + s * 1.263, 5.716, -2.518, 2.703, 0.159, 6.362, cream, 0, -s * 0.245)
  }
  f.box(-5.994, 4.013, -5.96, 5.024, 3.592, 0.584, mint)
  for (const [x, z] of umbrellas) {
    f.solid(parasol, x, 5.538, z, 1.371, 0.926, 1.371, x < 0 ? 0x713d40 : 0x4b3438, 0, 0, 0, 110)
  }
  f.box(-5.063, 2.208, -8.223, 6.753, 0.077, 3.504, wood)
  f.box(2.86, 5.547, -14.263, 11.411, 0.284, 5.385, teak)
  for (const x of [1.423, 3.779]) f.lamp(x, 5.091, 0.624, 3.472)
}
export function laneLabels(ctx) {
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  for (const [i, t] of ['T O P P E D', 'CUCKOO  COCONUTS', 'PICK UP', 'OPEN'].entries()) {
    ctx.fillStyle = ['#78baa0', '#72432c', '#fff3d4', '#261836'][i]
    ctx.fillRect(0, i * 32, 512, 32)
    ctx.fillStyle = ['#fffdf1', '#fce093', '#262221', '#ff458f'][i]
    ctx.font = i === 1 ? 'bold 30px Georgia' : '900 30px Arial'
    ctx.fillText(t, 256, 16 + i * 32, 484)
  }
  ctx.save()
  ctx.scale(1, 0.5)
  ctx.fillStyle = '#fff4de'
  ctx.fillRect(0, 256, 512, 256)
  for (let i = 0; i < 6; i++) {
    const x = 87 + 169 * (i % 3),
      y = i < 3 ? 305 : 429
    ctx.fillStyle = '#34272c'
    ctx.beginPath()
    ctx.ellipse(x, y, 66, 44, 0, 0, Math.PI * 2)
    ctx.fill()
    for (let j = 0; j < 93; j++) {
      const a = j * 2.4,
        r = Math.sqrt(j / 93),
        u = Math.cos(a) * r,
        v = Math.sin(a) * r
      ctx.fillStyle = ['#af5724', '#782d18', '#ffa348', '#d6a15d', '#8bac32', '#d66c26', '#fff2d2'][
        (j * 5 + i + 7 + Math.floor(6 * u)) % 7
      ]
      ctx.fillRect(x + u * 51 - 6, y + v * 31 - 4, 14, 9)
    }
    ctx.fillStyle = '#33242a'
    ctx.font = 'bold 16px Arial'
    ctx.fillText(['BULGOGI', 'SPICY PORK', 'CHICKEN', 'BIBIMBAP', 'GALBI', 'TOFU'][i], x, y + 58, 157)
  }
  ctx.restore()
}
// A separate panel above the footprint map keeps dish artwork off the marquee strips.
function kiosk({ frame, box, put }) {
  // Slightly splayed western edge of the small, six-metre-deep unit.
  frame(-6.037, -4.097).foot(4.71, 4.285)
  box(-6.071, 1.472, -6.196, 4.774, 2.944, 0.129, mint)
  box(-8.315, 1.476, -4.099, 0.124, 2.957, 4.426, mint, 0, 0, 0.037)
  for (const s of [-1, 1]) {
    put('board', -6.021 + s * 1.204, 3.418, -3.193, 2.592, 0.149, 6.415, cream, -s * 0.242)
    for (const z of [-2.001, -4.276, -5.919])
      put('board', -6.021 + s * 1.194, 3.248, z, 2.569, 0.172, 0.127, cream, -s * 0.242)
  }
  const hatch = (g, len, side) => {
    g.box(0, 0.521, 0, len, 1.042, 0.137, mint)
    g.box(0, 2.452, 0, len, 0.642, 0.137, mint)
    g.put('board', 0, 1.043, 0.116, len, 0.074, 0.449, cream)
    for (const s of [-1, 1]) {
      g.box(s * (len / 2 - 0.337), 1.585, 0, 0.674, 1.16, 0.145, mint)
      g.box(s * 0.547, 1.581, 0, 0.049, 1.079, 0.103, cream)
      g.put('glass', s * 1.071, 1.59, 0.011, 1.002, 1.06, 0.019, 0xb2dadd)
      g.put('laneMenu', s * 1.151, 1.581, -0.035, 0.847, 0.918, 0.036, cream)
    }
    if (side) g.put('stallSign', 0, 2.451, 0.088, len * 0.704, 0.409, 0.029, 0)
    if (side) g.put('stallSign', 0, 1.003, 0.361, 0.689, 0.139, 0.029, 0x00ff00)
    for (let j = -1; j <= 1; j++) g.put('light', j * 0.832, 2.746, 0.339, 0.128, 0.055, 0.128, 0xffe5b1)
  }
  hatch(frame(-6.054, -2.009), 4.684, false)
  hatch(frame(-3.707, -4.102, Math.PI / 2), 4.204, true)
  for (let j = 0; j < 2; j++) {
    const z = -3.251 - j * 1.826
    const g = frame(-2.851, z, Math.PI / 2)
    g.foot(1.416, 1.143)
    g.put('tablecloth', 0, 0.753, 0, 1.091, 0.061, 0.811, cream)
    g.put('tube', 0, 0.365, 0, 0.091, 0.731, 0.092, dark)
    for (const s of [-1, 1]) {
      g.put('tube', s * 0.604, 0.434, 0, 0.392, 0.067, 0.397, 0xc3d975)
      g.box(s * 0.752, 0.606, 0, 0.083, 0.382, 0.366, 0xc3d975)
      g.put('tube', s * 0.604, 0.222, 0, 0.053, 0.444, 0.053, teak)
    }
  }
  for (let i = 0; i < 3; i++) {
    const x = -7.571 + i * 0.428
    put('tube', x, 0.388, -1.433, 0.049, 0.776, 0.049, cream)
    put('tube', x, 0.776, -1.433, 0.344, 0.051, 0.344, wood)
  }
  frame(-7.144, -1.433).foot(1.204, 0.374)
  const g = frame(-7.863, -4.267)
  g.put('metal', 0.981, 0.502, -1.449, 2.314, 0.971, 0.638, 0xb6bab8)
  g.put('metal', 0.981, 0.965, -1.449, 2.333, 0.084, 0.653, 0x666263)
  for (let i = 0; i < 9; i++) {
    g.put('tube', i * 0.221, 1.188, -1.411, 0.15, 0.281, 0.151, [0xae4826, 0xf4d681, 0x526b32][i % 3])
    g.put('tube', i * 0.221, 1.357, -1.411, 0.066, 0.091, 0.066, cream)
  }
  for (const x of [-6.712, -5.414]) {
    put('metal', x, 1.031, -3.132, 1.052, 0.131, 0.641, 0x938c85)
    for (let j = 0; j < 3; j++) put('tube', x + (j - 1) * 0.302, 1.148, -3.09, 0.269, 0.116, 0.269, cream)
  }
  for (let j = 0; j < 8; j++) box(-8.196 + j * 0.331, 0.473, -0.219, 0.025, 0.946, 0.025, cream)
  box(-7.025, 0.974, -0.219, 2.411, 0.049, 0.049, cream)
  box(-7.025, 0.169, -0.219, 2.411, 0.039, 0.039, cream)
  frame(-7.023, -0.218).foot(2.412, 0.058)
}
function carving(g) {
  g.foot(0.662, 0.656)
  g.put('tube', 0, 1.423, 0, 0.598, 2.846, 0.607, teak)
  for (const y of [0.693, 1.958]) {
    g.put('oval', 0, y + 0.19, 0.109, 0.654, 0.854, 0.626, wood)
    for (const s of [-1, 1]) {
      g.put('oval', s * 0.148, y + 0.257, 0.378, 0.194, 0.128, 0.084, dark)
      g.put('oval', s * 0.152, y + 0.224, 0.415, 0.125, 0.064, 0.039, 0xc28a4b)
      g.put('board', s * 0.147, y + 0.373, 0.365, 0.347, 0.115, 0.173, teak, s * 0.321)
      g.put('oval', s * 0.242, y - 0.297, 0.222, 0.217, 0.442, 0.215, wood, s * 0.273)
    }
    g.put('oval', 0, y + 0.111, 0.415, 0.127, 0.198, 0.139, teak)
    g.put('oval', 0, y - 0.047, 0.373, 0.391, 0.224, 0.092, dark)
    for (let i = -2; i <= 2; i++) g.box(i * 0.051, y - 0.042, 0.426, 0.045, 0.066, 0.018, 0xd2a56e)
    for (let i = 0; i < 3; i++)
      g.put('tube', 0, y + 0.581 + i * 0.063, 0, 0.682, 0.041, 0.671, i === 1 ? wood : 0xc28147)
  }
}
function bulbs(g, x, z, w, y, turn = 0) {
  const b = g.frame(x, z, turn)
  const n = Math.round(w / 0.577)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5,
      v = y + 0.832 * t * t
    b.box(t * w, v, 0, w / n + 0.011, 0.019, 0.022, dark, (1.664 * t) / w)
    b.put('light', t * w, v - 0.061, 0, 0.064, 0.095, 0.065, i % 4 ? 0xffba61 : 0xffdf89)
  }
}
function patronTable(f, x, z, tone, count = 4) {
  const g = f.frame(x, z)
  g.foot(1.003, 0.814)
  g.put('tube', 0, 0.382, 0, 0.117, 0.764, 0.117, dark)
  for (let i = -3; i <= 3; i++) g.put('board', i * 0.143, 0.779, 0, 0.139, 0.079, 0.816, tone)
  for (let i = 0; i < count; i++) {
    const a = (i * Math.PI * 2) / count + Math.PI / 2,
      s = Math.sin(a),
      c = Math.cos(a)
    const seat = f.frame(x + s * 0.724, z + c * 0.724, a)
    seat.foot(0.46, 0.476)
    seat.put('tube', 0, 0.444, 0, 0.452, 0.063, 0.442, green)
    for (let j = -2; j <= 2; j++) {
      const t = j * 0.512
      seat.box(0.214 * Math.sin(t), 0.692, 0.215 * Math.cos(t), 0.048, 0.453, 0.044, green)
      seat.box(0.217 * Math.sin(t), 0.911, 0.219 * Math.cos(t), 0.127, 0.061, 0.04, green, 0, 0, t)
    }
    for (const u of [-0.144, 0.144])
      for (const v of [-0.136, 0.136]) seat.box(u, 0.221, v, 0.028, 0.442, 0.027, green)
  }
  g.put('tube', 0.282, 0.942, 0.08, 0.089, 0.247, 0.088, 0xefe2c1)
  g.put('oval', 0.067, 0.936, -0.136, 0.223, 0.245, 0.231, 0x995629)
  g.put('tube', 0.118, 1.112, -0.119, 0.011, 0.243, 0.012, 0xdc4e39, 0.316)
}
const umbrellas = [
  [-0.711, -2.118],
  [-0.711, -6.314],
  [3.287, -5.047],
  [3.287, -9.25],
  [6.493, -2.314],
  [6.538, -12.279],
]
export function lanePlan(f) {
  const { frame, box, put, planter, bounce } = f
  put('laneBrick', 0, -0.041, -8.621, 17.15, 0.081, 17.331, 0xb8785b)
  put('sky', 0, 6.817, -8.546, 17.172, 0.09, 17.21, cream)
  box(0, 5.181, -0.044, 17.02, 3.363, 0.071, teak)
  box(0, 3.437, -0.06, 17.022, 0.148, 0.214, wood)
  box(0, 3.44, -17.11, 17.121, 6.908, 0.153, teak)
  for (const s of [-1, 1]) {
    box(s * 8.512, 1.636, -8.522, 0.111, 3.272, 17.19, teak)
    put('sky', s * 8.512, 5.086, -8.522, 0.111, 3.634, 17.19, cream)
  }
  // The kitchen wing steps back twice. Leave the cross aisle behind the kiosk.
  for (const [x, z, w, d] of [
    [-7.951, -6.85, 1.092, 1.038],
    [-5.19, -13.582, 6.622, 6.827],
  ]) {
    const g = frame(x, z)
    g.foot(w, d)
    g.put('board', 0, 1.931, 0, w, 3.862, d, wood)
  }
  kiosk(f)
  // Green wall behind the red cafe tables, inward-facing perimeter lamps.
  for (let j = 0; j < 6; j++) {
    const z = -0.572 - j * 2.78
    box(8.17, 2.671, z, 0.427, 0.066, 0.081, teak)
    put('light', 8.028, 2.534, z, 0.151, 0.221, 0.151, 0xffc766)
  }
  for (let j = 0; j < 58; j++) {
    const z = -2.32 - 0.061 * j
    put(
      'frond',
      -3.545,
      0.416,
      z,
      0.391,
      0.839,
      0.19,
      j % 2 ? 0x316243 : 0x23442a,
      0,
      -0.224,
      Math.PI / 2 + j * 0.023,
    )
  }
  for (const x of [1.303, 3.98]) {
    for (let j = 0; j < 13; j++)
      put(
        'light',
        x + (x < 2 ? -0.364 : 0.364),
        0.364 + j * 0.193,
        -0.687,
        0.055,
        0.081,
        0.054,
        j % 2 ? 0x6823ee : 0xe91b6d,
      )
  }
  for (const x of [1.303, 3.98]) carving(frame(x, -0.693))
  put('stallSign', 2.648, 2.638, -0.517, 2.121, 0.469, 0.086, 0xff0000)
  const stand = frame(4.718, -0.454, -0.271)
  stand.foot(0.515, 0.382)
  stand.put('tube', 0, 0.486, 0, 0.057, 0.972, 0.057, teak)
  stand.put('tube', 0, 0.05, 0, 0.379, 0.089, 0.379, dark)
  stand.put('board', 0, 1.062, 0, 0.687, 0.824, 0.064, wood, 0, -0.242)
  stand.put('laneMenu', 0, 1.071, 0.042, 0.612, 0.74, 0.018, cream, 0, -0.242)
  put('stallSign', 3.447, 2.178, -0.532, 0.574, 0.238, 0.047, 0xffff00)
  for (const x of [-1.702, 6.363]) {
    const g = frame(x, -0.262)
    g.foot(x < 0 ? 2.592 : 3.791, 0.113)
    g.put('board', 0, 0.818, 0, x < 0 ? 2.59 : 3.796, 1.636, 0.095, teak)
    for (let i = -9; i <= 9; i++)
      for (const s of [-1, 1])
        g.box(i * (x < 0 ? 0.131 : 0.197), 1.986, 0, 0.033, 0.919, 0.053, wood, s * 0.441)
  }
  for (const x of [-2.262, 0.613, 4.927, 7.813]) planter(x, -0.903)
  for (const x of [-1.671, 6.473]) {
    for (let i = 0; i < 42; i++) {
      const u = x + ((i % 11) - 5) * (x < 0 ? 0.229 : 0.327)
      put(
        'frond',
        u,
        1.47 + 0.562 * Math.sin(i * 0.716),
        -0.433,
        0.497,
        1.05,
        0.233,
        i % 2 ? 0x356128 : 0x649341,
        0.631 * Math.cos(i),
        -0.424,
        i * 0.103,
      )
    }
  }
  for (const j of [0, 1, 5, 6, 7]) {
    const g = frame(8.268, -1.26 - j * 2.036, -Math.PI / 2)
    for (const s of [-1, 1]) g.box(0.38 * s, 1.422, 0, 0.126, 2.766, 0.088, wood)
    for (let k = 0; k < 10; k++) g.box(0, 0.224 + k * 0.244, 0.075, 2.03, 0.13, 0.06, wood)
  }
  for (const [i, [x, z]] of umbrellas.entries()) {
    patronTable(f, x, z, i % 2 ? wood : 0xbe8750)
    put('tube', x, 1.861, z, 0.062, 2.184, 0.062, dark)
    const r = i % 2 ? 0x853e44 : 0x56343c
    put('cone', x, 2.973, z, 3.958, 0.617, 3.958, r)
    for (let j = 0; j < 8; j++) {
      const a = (j * Math.PI) / 4
      put(
        'tube',
        x + 0.861 * Math.sin(a),
        2.872,
        z + 0.861 * Math.cos(a),
        0.035,
        1.851,
        0.035,
        dark,
        0,
        1.794,
        a,
      )
    }
  }
  patronTable(f, -4.934, -8.417, wood, 2)
  patronTable(f, -0.209, -10.613, wood, 2)
  for (const z of [-2.743, -6.973, -11.89]) bulbs(f, 2.718, z, 10.977, 2.415)
  for (const x of [1.325, 5.127]) bulbs(f, x, -7.381, 13.38, 2.561, Math.PI / 2)
  // A small covered stage faces the central seating.
  const band = frame(2.744, -15.644)
  band.foot(5.661, 2.581)
  band.put('board', 0, 0.184, 0, 5.661, 0.368, 2.581, wood)
  band.put('waveArt', 0, 1.91, -1.205, 5.68, 3.124, 0.111, mint)
  band.put('board', 0, 3.632, 0, 6.242, 0.228, 3.327, teak)
  for (const s of [-1, 1]) {
    band.box(2.389 * s, 0.91, 0.753, 0.553, 1.091, 0.643, dark)
    for (const y of [0.69, 1.101])
      band.put('tube', 2.389 * s, y, 1.091, 0.35, 0.033, 0.35, 0x433b39, 0, Math.PI / 2)
    band.put('tube', s * 0.851, 1.064, 0.684, 0.032, 1.472, 0.032, dark)
    band.put('oval', s * 0.851, 1.809, 0.684, 0.121, 0.092, 0.122, 0x878688)
    band.put('light', s * 1.849, 3.361, 0.693, 0.233, 0.188, 0.221, s === 1 ? 0xd52c97 : 0x4121dc)
  }
  band.put('tube', 0, 0.794, -0.456, 0.783, 0.545, 0.783, 0x993131, 0, Math.PI / 2)
  band.put('tube', 0, 0.794, -0.166, 0.711, 0.021, 0.711, cream, 0, Math.PI / 2)
  f.bar(6.391, -7.555, -Math.PI / 2, 5.276, 0x913229, wood, teak)
  f.bottles(8.224, -7.513, -Math.PI / 2, 5.517, 3)
  put('board', 7.26, 2.968, -7.511, 2.621, 0.224, 6.129, wood)
  put('stallSign', 6.015, 2.936, -7.502, 3.212, 0.429, 0.099, 0xff0000, 0, 0, -Math.PI / 2)
  for (const [x, z] of [
    [-1.135, -13.694],
    [7.574, -15.065],
    [-1.874, -8.893],
    [7.763, -4.357],
  ]) {
    planter(x, z)
    for (let i = 0; i < 17; i++)
      put(
        'frond',
        x + 0.347 * Math.sin(i * 2.4),
        1.351 + i * 0.077,
        z + 0.333 * Math.cos(i * 2.4),
        0.532,
        1.509,
        0.16,
        i % 2 ? 0x387f3c : 0x536c2e,
        0,
        -0.622,
        i * 2.4,
      )
  }
  // Two timber side screens and stage curtains.
  for (const s of [-1, 1]) {
    band.put('drape', s * 2.451, 1.972, -0.915, 0.718, 3.096, 0.295, 0x692034)
    band.put('tube', s * 2.72, 1.929, 1.087, 0.144, 3.154, 0.144, teak)
  }
  for (const [x, z] of [
    [-4.95, -2.51],
    [2.625, -1.561],
    [6.247, -7.219],
    [2.94, -14.058],
  ])
    bounce(x, 2.626, z, 1.828)
}
