// 353 Royal Hawaiian Ave. The address is shared by two photo sets from
// different dates. The city aperture is an address anchor, not a lot survey.
export const sam = "Sam's Kitchen",
  skewer = 'Honolulu Skewer House'
const white = 0xf9f4e6,
  steel = 0xabb1b3,
  ink = 0x211f24,
  red = 0xb72721,
  teal = 0x226869,
  oak = 0xb67a4e,
  wood = 0x714027,
  bulb = 0xffcc80
// The clear centre of the service hatch and the continuous terrace glazing
// share one projected reflection per room. Trim occludes the door seams.
export const royalPanes = {
  [sam]: { x: 0.112, rise: 1.054, height: 1.105, door: 3.488, width: 1.35, gap: 0.393 },
  [skewer]: { x: 0, rise: 0.128, height: 2.737, door: 6.426, width: 10.32, gap: 0 },
}
export const royalViews = {
  [sam]: {
    entry: ['나무 데크와 주문대', -0.48, -0.32, 0.014, 0.026],
    case: ['나무 앞 메뉴판', -0.48, -0.88, -0.79, -0.095],
    glass: ['주문창 옆 유리', -0.973, -2.569, 0.571, -0.087],
    salon: ['벽화 골목', -0.913, -4.927, -0.617, -0.172],
    deck: ['야외 좌석에서 입구 보기', -0.919, -9.801, -2.874, -0.214],
  },
  [skewer]: {
    entry: ['야외 그릴과 테라스', 3.76, -1.21, -1.131, -0.095],
    case: ['푸드 트럭 주문창', -0.412, -2.097, -1.566, -0.071],
    glass: ['테라스 유리문', 0.62, -4.925, 0.58, -0.075],
    salon: ['그릴과 꼬치', -2.042, -2.397, -1.451, -0.103],
    deck: ['트럭에서 본 야외 좌석', -1.48, -1.219, 1.071, -0.152],
  },
}
export function royalFront(f) {
  const change = f.variantSign(0, 6.29, 0.846, 4.38, 0.5, [
    ['HONOLULU  SKEWER  HOUSE', '#204a45', '#ffedd0', 'bold SIZE Arial'],
    ['SAM’S   KITCHEN', '#982c1e', '#fff3d2', 'bold SIZE Arial'],
  ])
  f.room(0, 4.11, 0.31, 10.54, 3.75, { variants: [skewer, sam], change }, 3, 0)
  f.box(0, 2.222, 2.004, 10.611, 0.062, 3.578, 0xb5a08b)
  for (let j = -8; j <= 8; j++) f.box(j * 0.61, 2.254, 2.004, 0.012, 0.004, 3.578, 0x796551)
  for (let j = 0; j < 6; j++) f.box(0, 2.254, 0.506 + j * 0.61, 10.611, 0.004, 0.012, 0x796551)
  f.box(0, 6.29, 0.456, 10.68, 0.604, 0.764, 0x413a30)
  for (const s of [-1, 1]) {
    f.solid('koa', 5.283 * s, 4.108, 0.38, 0.127, 3.76, 0.227, wood)
    f.lamp(2.43 * s, 5.82, 0.65, 4)
  }
}
export function royalSigns(c, name) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const labels =
    name === sam
      ? ['Sam’s Kitchen', 'OPEN', 'S A M ’ S   K I T C H E N', 'ALOHA']
      : ['HONOLULU SKEWER HOUSE', 'OPEN', 'CHARCOAL  •  GRILL', 'S K E W E R S']
  labels.forEach((label, i) => {
    c.fillStyle = i === 1 ? '#26152b' : name === sam ? '#a52721' : '#243436'
    c.fillRect(0, i * 64, 512, 64)
    c.font = i === 2 ? 'italic 900 50px Arial' : 'bold 51px Georgia'
    c.fillStyle = i === 1 ? '#ff75de' : i === 2 ? '#32b7e9' : '#ffdd88'
    c.fillText(label, 256, i * 64 + 34, 493)
    if (i === 2) {
      c.fillStyle = '#fffbe8'
      c.fillText(label, 252, i * 64 + 29, 493)
    }
  })
}
function garland({ frame }, x, z, len, turn, y) {
  const g = frame(x, z, turn)
  for (let j = 0; j < 14; j++) {
    const u = ((j - 6.5) * len) / 14,
      t = (j - 6.5) / 7,
      h = y + 0.32 * t * t
    g.box(u, h, 0, len / 14 + 0.012, 0.019, 0.019, ink, Math.atan((t * 1.28) / len))
    g.put('tube', u, h - 0.044, 0, 0.041, 0.081, 0.041, ink)
    g.put('light', u, h - 0.115, 0, 0.056, 0.076, 0.056, bulb)
  }
}
function hedge(g, x, z) {
  for (let i = 0; i < 21; i++) {
    const a = i * 2.4
    g.put(
      'frond',
      x + 0.19 * Math.sin(a),
      0.53 + 0.11 * Math.cos(i * 7),
      z + 0.19 * Math.cos(a),
      0.147,
      0.94,
      0.067,
      i % 2 ? 0x416329 : 0x709440,
      0,
      0.48 + i * 0.045,
      a,
    )
  }
}
function menu(g, width) {
  g.box(0, 1.554, 0, width, 0.813, 0.095, wood)
  for (let j = 0; j < 6; j++) {
    const x = ((j - 2.5) * width) / 6
    g.box(x, 1.476, 0.06, width / 6 - 0.013, 0.551, 0.022, j % 2 ? 0x6f241a : ink)
    for (const y of [1.369, 1.595]) {
      g.put('oval', x, y, 0.083, width * 0.126, 0.161, 0.018, white)
      for (let k = 0; k < 11; k++)
        g.put(
          'oval',
          x + Math.sin(k * 7) * width * 0.038,
          y + 0.045 * Math.cos(k * 5),
          0.098,
          width * 0.041,
          0.052,
          0.019,
          [0x8c381c, 0xdf8225, 0x527231][(k + j) % 3],
        )
    }
  }
  g.put('stallSign', 0, 1.849, 0.057, width * 0.935, 0.176, 0.02, 0)
  for (const s of [-1, 1]) {
    g.box(width * 0.25 * s, 2.033, 0, width * 0.522, 0.083, 0.353, wood, -s * 0.135)
    g.put('light', width * 0.25 * s, 1.979, 0.126, width * 0.481, 0.027, 0.034, bulb, -s * 0.135)
  }
}
function shrimp(f) {
  const { frame, put, box, bounce } = f
  for (let j = 0; j < 55; j++)
    put('board', 0, 0.008, -0.095 - j * 0.189, 10.54, 0.022, 0.186, j % 2 ? 0x896b56 : 0x977a61)
  // The lane passes the left side of the stand to a run of small tables.
  frame(-4, -5.2).foot(2.54, 10.4)
  box(-4, 1.947, -5.2, 2.535, 3.89, 10.4, 0xe7dcc8)
  frame(2.519, -6.97).foot(5.46, 6.86)
  box(3.033, 1.896, -6.97, 4.467, 3.79, 6.86, red)
  frame(0.022, -3.957).foot(1.32, 1.514)
  box(0.041, 1.654, -7.499, 1.12, 3.309, 5.789, 0x833025)
  box(0.038, 0.515, -3.981, 1.375, 1.024, 1.147, steel)
  for (let j = 0; j < 16; j++) box(-0.537, 1.571, -4.849 - j * 0.351, 0.054, 3.145, 0.036, wood)
  for (let j = 0; j < 13; j++) box(-2.641, 1.334, -0.227 - j * 0.251, 0.05, 2.64, 0.041, ink)
  for (const h of [0.225, 1.947, 2.629]) box(-2.608, h, -1.681, 0.057, 0.053, 3.352, ink)
  for (let j = 0; j < 9; j++) box(-0.49 + j * 0.134, 0.444, -10.264, 0.114, 0.888, 0.093, wood)
  hedge(frame(), -1.094, -10.193)
  box(2.35, 1.63, -3.48, 1.736, 3.26, 0.121, wood)
  for (let i = -3; i <= 3; i++) box(2.35 + i * 0.207, 1.63, -3.41, 0.199, 3.22, 0.046, 0x82553c)
  const k = frame(0.112, -3.51)
  k.box(0, 0.501, 0, 1.444, 0.962, 0.495, red)
  k.put('stallSign', 0, 0.521, 0.256, 1.292, 0.314, 0.026, 0xffff00)
  k.put('metal', 0, 1.01, 0, 1.496, 0.086, 0.602, steel)
  k.box(0, 1.65, -0.943, 1.51, 1.38, 0.065, steel)
  for (const h of [1.249, 1.735, 2.064]) k.put('metal', 0, h, -0.785, 1.411, 0.034, 0.261, steel)
  k.put('light', 0, 2.011, -0.673, 1.21, 0.039, 0.049, bulb)
  for (let j = 0; j < 5; j++) k.put('tube', -0.42 + j * 0.195, 1.894, -0.753, 0.163, 0.238, 0.163, white)
  k.box(0, 2.57, 0, 1.629, 0.78, 0.433, red)
  k.put('stallSign', 0, 2.481, 0.239, 1.594, 0.329, 0.043, 0)
  k.put('stallSign', 0, 2.879, 0.232, 0.732, 0.231, 0.043, 0xff0000)
  k.put('light', 0, 2.17, 0.226, 1.437, 0.043, 0.078, white)
  for (const s of [-1, 1]) {
    k.box(s * 0.702, 1.615, 0, 0.061, 1.147, 0.087, ink)
    k.put('glass', s * 0.534, 1.606, 0, 0.282, 1.105, 0.028, steel)
    k.box(s * 0.373, 1.609, 0, 0.03, 1.12, 0.042, steel)
  }
  for (let i = 0; i < 7; i++)
    k.put('tube', -0.49 + 0.152 * i, 1.21, -0.473, 0.093, 0.367, 0.093, i % 2 ? red : bulb)
  for (const [x, z, r] of [
    [-2.02, -2.09, 0.572],
    [2.77, -1.59, 0.82],
  ]) {
    const g = frame(x, z)
    g.foot(r * 2, r * 2)
    if (x < 0) {
      g.put('tube', 0, 0.372, 0, 1.11, 0.74, 1.11, red)
      g.put('tube', 0, 0.766, 0, 1.15, 0.062, 1.15, wood)
    } else {
      g.box(0, 0.321, 0, 1.61, 0.64, 1.24, red)
      for (let i = -5; i <= 5; i++) g.put('board', i * 0.149, 0.673, 0, 0.144, 0.064, 1.3, wood)
    }
    g.put('tube', 0, 2.33, 0, 0.212, 3.39, 0.237, wood, 0.079)
    for (let j = 0; j < 23; j++)
      g.put(
        'frond',
        0.469 * Math.cos(j * 2.4),
        3.482 + 0.159 * Math.sin(j),
        0.453 * Math.sin(j * 2.4),
        0.439,
        1.83,
        0.327,
        j % 2 ? 0x497230 : 0x305225,
        0,
        1.275,
        j * 2.4,
      )
  }
  menu(frame(-2.02, -1.714, 0.159), 1.47)
  const wall = frame(-2.655, -6.87, Math.PI / 2)
  for (let i = 0; i < 14; i++) wall.put('board', 0, 0.095 + i * 0.174, 0, 6.91, 0.17, 0.126, red)
  for (const x of [-2.94, -0.048, 2.92]) wall.box(x, 1.228, 0.078, 0.083, 2.461, 0.09, wood)
  wall.put('stallSign', 0.46, 1.26, 0.087, 4.716, 1.132, 0.052, 0x00ff00)
  wall.put('board', 0, 2.44, 0, 6.91, 0.143, 0.28, wood)
  for (const z of [-5.85, -7.68, -9.5]) {
    const g = frame(-2.113, z)
    g.foot(0.946, 1.412)
    for (const offset of [-0.37, 0.37]) g.box(0, 0.38, offset, 0.596, 0.721, 0.064, ink)
    for (let i = -2; i <= 2; i++) g.put('board', i * 0.171, 0.774, 0, 0.167, 0.066, 1.087, oak)
    g.put('board', 0.629, 0.447, 0, 0.284, 0.072, 1.09, wood)
    for (const t of [-1, 1]) g.box(0.629, 0.228, t * 0.385, 0.204, 0.429, 0.083, ink)
    frame(-1.49, z).foot(0.307, 1.09)
  }
  box(-1.41, 3.106, -7.05, 2.664, 0.102, 6.685, wood)
  garland(f, -1.995, -5.281, 9.46, Math.PI / 2, 2.631)
  garland(f, 0.023, -1.507, 6.06, 0, 2.893)
  bounce(-2, 2.03, -1.53, 0.94)
  bounce(0, 2.137, -3.13, 1.62)
  bounce(-1.69, 2.6, -6, 1.05)
  bounce(-1.61, 2.54, -9, 0.947)
}
function truck(f) {
  const { frame, put, box, bounce } = f
  for (let j = 0; j < 14; j++) box(0, 0.009, -0.226 - j * 0.481, 10.54, 0.015, 0.012, 0x84745b)
  for (let j = -10; j <= 10; j++) box(j * 0.481, 0.009, -3.32, 0.012, 0.015, 6.64, 0x84745b)
  for (let j = 0; j < 20; j++) box(5.16, 1.487, -0.211 - 0.316 * j, 0.067, 2.957, 0.159, wood)
  for (const h of [0.204, 2.68]) box(5.12, h, -3.34, 0.117, 0.08, 6.476, wood)
  for (let j = 0; j < 8; j++) hedge(frame(), 4.936, -1.381 - j * 0.642)
  const g = frame(-2.56, -2.202, Math.PI / 2)
  frame(-3.879, -2.37).foot(2.658, 4.512)
  g.box(0, 0.839, -1.31, 4.289, 0.971, 2.617, white)
  g.box(0, 2.51, -1.31, 4.306, 0.656, 2.629, white)
  g.put('stallSign', -1.829, 1.773, 0.03, 0.567, 0.276, 0.061, 0xffff00)
  g.put('metal', 0, 1.02, -1.561, 3.475, 0.671, 1.289, steel)
  for (const s of [-1, 1]) {
    g.put('metal', 0, 1.73 + s * 0.411, -2.144, 3.3, 0.032, 0.392, ink)
    if (s === 1)
      for (let j = 0; j < 10; j++) {
        const x = -1.286 + j * 0.287
        g.put('tube', x, 1.482, -2.166, 0.111, 0.308, 0.111, j % 2 ? red : wood)
        g.put('tube', x, 1.662, -2.166, 0.061, 0.052, 0.061, steel)
      }
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3
      g.put(
        'tube',
        s * 1.29 + 0.138 * Math.sin(a),
        0.363 + 0.138 * Math.cos(a),
        0.079,
        0.036,
        0.027,
        0.036,
        ink,
        0,
        Math.PI / 2,
      )
    }
  }
  g.box(0, 1.72, -2.55, 4.22, 1.55, 0.105, steel)
  for (const s of [-1, 1]) {
    g.box(1.838 * s, 1.72, -1.296, 0.63, 1.406, 2.612, white)
    g.put('tube', 1.29 * s, 0.363, -0.098, 0.724, 0.225, 0.724, ink, 0, Math.PI / 2)
    g.put('tube', 1.29 * s, 0.363, 0.032, 0.427, 0.07, 0.427, steel, 0, Math.PI / 2)
    g.put('glass', 1.225 * s, 1.74, 0, 0.573, 0.979, 0.027, steel)
    g.box(0.932 * s, 1.74, 0, 0.039, 1.04, 0.063, steel)
  }
  g.put('metal', 0, 1.201, 0.133, 3.286, 0.078, 0.523, steel)
  g.box(0, 2.446, 0.505, 3.373, 0.106, 1.173, white, 0, 0.248)
  g.put('light', 0, 2.294, 0.393, 3.047, 0.038, 0.058, white)
  g.put('stallSign', 0, 2.732, 0.025, 3.571, 0.215, 0.021, 0)
  g.put('stallSign', -0.779, 0.805, 0.034, 0.806, 0.239, 0.035, 0xff0000, -0.124)
  g.put('metal', 0, 1.354, -1.544, 2.07, 0.126, 0.995, steel)
  for (let j = 0; j < 16; j++) g.box(-0.868 + j * 0.116, 1.428, -1.518, 0.033, 0.032, 0.914, ink)
  for (let j = 0; j < 10; j++) {
    const x = -0.731 + j * 0.157
    g.box(x, 1.494, -1.42, 0.018, 0.018, 0.856, oak)
    for (let k = 0; k < 5; k++)
      g.put('oval', x, 1.507, -1.222 - 0.108 * k, 0.109, 0.101, 0.133, (k + j) % 3 ? 0xa84d21 : 0xd48032)
  }
  // Rear wall, blue-green window hoods and the double sliding door.
  for (let j = -2; j <= 2; j++) {
    const x = j * 2.084
    box(x, 1.56, -6.53, 2.074, 3.12, 0.094, j % 2 ? 0x815d41 : 0x4a4947)
    for (const s of [-1, 1]) {
      box(x + s * 0.99, 1.484, -6.386, 0.067, 2.94, 0.06, teal)
      put('metal', x + s * 0.126, 1.34, -6.324, 0.041, 0.521, 0.063, steel)
    }
    for (const y of [0.126, 2.86]) box(x, y, -6.392, 2.072, 0.108, 0.049, teal)
    if (j === -1) put('stallSign', x, 1.76, -6.318, 1.76, 0.479, 0.02, 0x00ff00)
    put('glass', x, 1.52, -6.451, 1.99, 2.91, 0.045, steel)
    box(x, 1.476, -6.401, 0.044, 2.944, 0.076, teal)
    box(x, 3.133, -5.931, 2.083, 0.092, 1.347, teal, 0, 0.172)
    box(x - 0.941, 2.795, -6.037, 0.068, 1.23, 0.073, wood, 0, 0.873)
  }
  for (const x of [0.1, 3.206]) {
    const table = frame(x, -3.394)
    table.foot(1.982, 2.064)
    for (const y of [-2, -1, 0, 1, 2]) table.put('board', 0, 0.784, y * 0.169, 1.985, 0.072, 0.165, oak)
    for (const s of [-1, 1]) {
      table.put('board', 0, 0.462, s * 0.803, 1.967, 0.074, 0.296, oak)
      for (const t of [-1, 1]) {
        table.box(s * 0.739, 0.395, 0, 0.124, 0.886, 0.106, wood, 0, t * 0.554)
        table.box(s * 0.739, 0.405, 0, 0.093, 0.078, 1.814, wood)
      }
    }
  }
  frame(1.663, -4.603).foot(0.696, 0.702)
  put('tube', 1.663, 1.301, -4.603, 0.07, 2.602, 0.07, wood)
  put('cone', 1.663, 1.996, -4.603, 0.402, 1.817, 0.413, 0xc48952)
  for (let i = 0; i < 12; i++)
    put(
      'tube',
      1.663 + 0.165 * Math.cos(i * 0.524),
      1.896,
      -4.603 + 0.165 * Math.sin(i * 0.524),
      0.076,
      1.607,
      0.069,
      0xe6b973,
    )
  for (const x of [-1.29, 1.32, 4.43]) {
    const p = frame(x, -0.412)
    p.foot(1.56, 0.628)
    p.put('board', 0, 0.173, 0, 1.557, 0.327, 0.61, wood)
    for (const u of [-0.51, 0, 0.51]) hedge(p, u, 0)
    p.box(0, 1.58, 0, 0.041, 3.16, 0.041, ink)
    garland(f, x, -3.269, 5.679, Math.PI / 2, 2.762)
  }
  garland(f, 1.779, -0.412, 6.115, 0, 2.792)
  bounce(-2.127, 2.195, -2.28, 1.48)
  bounce(0.124, 2.84, -3.34, 1.312)
  bounce(3.32, 2.86, -3.29, 1.23)
  bounce(1.67, 2.8, -5.86, 1.061)
}
export function royalCourt(f) {
  const { box, put, d, w, name } = f
  put('floor', 0, -0.04, -d / 2, w, 0.08, d, 0xbca88e)
  put('sky', 0, 4.132, -d / 2, w, 0.064, d, white)
  box(0, 2, -d, w, 4.21, 0.083, 0xedb56e)
  for (const s of [-1, 1]) box((s * w) / 2, 2, -d / 2, 0.062, 4.237, d, 0xe3d3bd)
  if (name === sam) shrimp(f)
  else truck(f)
}
