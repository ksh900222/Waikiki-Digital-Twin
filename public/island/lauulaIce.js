// 2238 Lau‘ula St. Terrace spacing follows the aerial and corner view.
// The winter service-window photographs show a pink fascia and white letters.
export const mosa = 'Mosa'
const pink = 0xe9748b,
  blush = 0xffa1a7,
  berry = 0xab2f46,
  vanilla = 0xfff1ce,
  gold = 0xffc52b,
  cocoa = 0x543121,
  black = 0x26232a,
  steel = 0xa9afb1,
  mint = 0x6cac99
const x = 3.48,
  front = -2.64
export const icePane = { x, door: -front - 0.029, width: 3.248, gap: 0.857, rise: 1.062, height: 1.196 }
export const mosaViews = {
  [mosa]: {
    entry: ['라우울라 거리에서 본 창구', 2.071, -0.362, 0.484, -0.053],
    case: ['땅콩과자와 대패', 3.29, -1.627, -0.23, -0.465],
    glass: ['주문창 유리 반사', 3.638, -2.035, -1.168, 0.007],
    salon: ['아치 옆 좌석', -0.69, -1.417, -0.61, -0.173],
    kitchen: ['주문대 너머 조리실', 3.638, -1.975, 0.033, -0.05],
    patio: ['입구에서 본 노란 파라솔', 0.38, -2.013, -2.766, 0.047],
  },
}
function umbrella(g, parasol) {
  g.block(0, 0, 0.547)
  g.shade(0, 0, 1.41, 0.35)
  g.pole(0, 3.551, 0, 0.041, 2.648, cocoa)
  g.pole(0, 2.268, 0, 0.473, 0.117, black)
  g.solid(parasol, 0, 4.865, 0, 0.758, 0.728, 0.758, gold, 0, 0, 0, 110)
  g.solid('ball', 0, 4.904, 0, 0.096, 0.105, 0.096, gold)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      l = i % 2 ? 1.67 : 1.179
    g.beam([0, 4.824, 0], [l * Math.cos(a), 4.424, l * Math.sin(a)], 0.016, cocoa)
  }
  for (let i = -3; i <= 3; i++) g.box(i * 0.156, 2.992, 0, 0.152, 0.055, 0.756, 0x574433)
  for (const s of [-1, 1]) {
    g.beam([0.412 * s, 2.252, -0.336], [0.412 * s, 2.978, 0.295], 0.031, black)
    g.beam([0.412 * s, 2.252, 0.336], [0.412 * s, 2.978, -0.295], 0.031, black)
    const c = g.sub(s * 0.113, s * 0.721, s === 1 ? 0.096 : Math.PI - 0.16)
    c.block(0, 0, 0.24)
    c.box(0, 2.681, 0, 0.45, 0.057, 0.418, gold)
    for (const k of [-1, 1]) {
      for (const v of [-1, 1])
        c.beam([k * 0.221, 2.235, v * 0.188], [k * 0.183, 2.679, v * 0.159], 0.021, black)
      c.beam([k * 0.183, 2.657, 0.159], [k * 0.201, 3.113, 0.246], 0.021, black)
    }
    c.box(0, 3.066, 0.223, 0.459, 0.241, 0.04, gold, -0.18)
  }
}
export function mosaFront(f, parasol) {
  // Keep the public arcade open; its glass is recessed at the counter.
  f.room(0, 3.812, 0.78, 11.53, 3.154, mosa, 3, 0)
  f.box(0, 2.218, 1.971, 11.84, 0.05, 4.026, 0xbba692)
  for (let j = -6; j <= 6; j++) f.box(j * 0.88, 2.245, 1.945, 0.011, 0.002, 3.838, 0x988573)
  for (const u of [-5.784, -2.717, 1.448, 5.759]) {
    f.box(u, 3.82, 0.735, 0.183, 3.174, 0.272, u > 0 ? pink : vanilla)
    f.box(u, 2.381, 0.735, 0.236, 0.263, 0.339, u > 0 ? berry : 0xbaad96)
  }
  f.box(0, 5.65, 0.431, 11.903, 0.58, 0.882, vanilla)
  for (let j = 0; j < 7; j++) {
    const u = (j - 3) * 1.649
    f.box(u, 6.12, 0.917, 1.621, 1.128, 0.185, 0xe3c9a3)
    f.box(u, 6.165, 1.026, 1.272, 0.737, 0.05, cocoa)
    for (let i = -2; i <= 2; i++)
      for (const s of [-1, 1])
        f.beam([u + i * 0.224, 5.892, 1.073], [u + i * 0.224 + 0.163 * s, 6.415, 1.073], 0.04, 0x995b44)
  }
  // The upper terrace has dark parasols above the carved railing.
  f.box(0, 5.562, 1.021, 11.94, 0.194, 1.864, vanilla)
  for (const u of [-4.351, -1.46, 1.441, 4.341]) {
    f.pole(u, 6.945, 1.207, 0.055, 2.816, cocoa)
    f.solid(parasol, u, 8.372, 1.207, 0.899, 0.869, 0.899, 0x234645, 0, 0, 0, 110)
    f.box(u, 6.892, 1.189, 2.865, 0.053, 0.077, cocoa)
    for (const k of [-1, 1]) f.beam([u, 7.659, 1.206], [u + k * 1.289, 7.887, 2.499], 0.027, cocoa)
  }
  const side = f.sub(5.947, -1.239, Math.PI / 2)
  side.box(0, 6.137, 0, 4.171, 1.12, 0.19, vanilla)
  for (const u of [-1.012, 1.012]) {
    side.box(u, 6.163, 0.122, 1.69, 0.768, 0.042, cocoa)
    for (let i = -2; i <= 2; i++)
      for (const k of [-1, 1])
        side.beam([u + i * 0.267, 5.859, 0.169], [u + i * 0.267 + k * 0.209, 6.429, 0.169], 0.041, 0x995b44)
  }
  side.box(0, 3.886, 0, 3.944, 3.254, 0.186, pink)
  side.box(0, 3.249, 0.158, 3.996, 0.095, 0.382, vanilla)
  side.box(0.12, 3.941, 0.105, 3.362, 1.23, 0.047, 0x694842)
  for (const a of [-1.62, -0.44, 0.714, 1.823]) side.box(a, 3.949, 0.164, 0.076, 1.34, 0.123, vanilla)
  for (const s of [-1, 1]) side.box(0.11, 3.949 + s * 0.648, 0.149, 3.527, 0.073, 0.064, vanilla)
  side.pole(2.192, 3.892, 0.248, 0.106, 3.487, vanilla)
  side.beam([2.192, 3.17, 0.248], [1.892, 3.596, 0.245], 0.102, vanilla)
  side.box(0, 5.287, 0.42, 4.087, 0.109, 1.122, berry, 0.215)
  side.box(0, 5.103, 0.973, 4.072, 0.223, 0.068, pink)
  for (const [u, w, col] of [
    [-4.344, 3.038, mint],
    [1.646, 9.121, 0xd6425e],
  ]) {
    f.box(u, 5.339, 1.089, w, 0.097, 1.643, col, 0.252)
    for (let i = 0; i < Math.ceil(w / 0.3); i++) {
      const width = w / Math.ceil(w / 0.3),
        pos = u - w / 2 + (i + 0.5) * width
      f.box(pos, 5.037, 1.872, width, 0.184, 0.075, col)
      f.solid('ball', pos, 4.949, 1.875, width, 0.083, 0.076, col)
    }
  }
  for (let j = 0; j <= 16; j++) {
    const u = -2.577 + j * 0.522,
      h = 4.864 + 0.136 * Math.cos((j * Math.PI) / 4)
    f.beam([u, h, 1.852], [u + 0.522, 4.864 + 0.136 * Math.cos(((j + 1) * Math.PI) / 4), 1.852], 0.011, black)
    f.solid('glow', u, h - 0.053, 1.851, 0.054, 0.075, 0.054, 0xffd194)
  }
  for (const u of [-1.859, 0.892, 4.228]) f.lamp(u, 4.691, 1.451, 2.837)
  for (const u of [-2.409, 0.23]) umbrella(f.sub(u, 2.637), parasol)
  for (let j = 0; j < 24; j++) f.box(-4.198 + j * 0.232, 2.641, 3.946, 0.118, 0.824, 0.048, vanilla)
  for (const y of [2.356, 2.935, 3.056]) f.box(-1.514, y, 3.952, 5.574, 0.061, 0.086, vanilla)
  for (const u of [-4.159, -2.787, -1.426, -0.02, 1.22]) {
    f.block(u, 3.941, 0.412)
    f.plant(u, 2.229, 3.628, 0.785, 2, true)
  }
  f.sign(-1.43, 2.904, 4.022, 1.198, 0.198, 'PRIVATE PROPERTY', '#fff6e6', '#992634', 'bold SIZE Arial')
}
export function iceLabels(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#df637e'
  c.fillRect(0, 0, 512, 64)
  c.font = '900 61px Arial'
  c.fillStyle = '#fff8e1'
  c.fillText('M  O  S  A  !', 256, 34, 466)
  c.fillStyle = '#ffedbe'
  c.fillRect(0, 64, 512, 64)
  c.fillStyle = '#94263b'
  c.font = 'bold 39px Arial'
  c.fillText('TAIWANESE ICE CREAM', 256, 97, 475)
  c.fillStyle = '#ffdc55'
  c.fillRect(0, 128, 512, 128)
  c.fillStyle = '#b93162'
  c.font = 'bold 17px Georgia'
  c.fillText('M O S A    W R A P', 256, 141, 462)
  const flavors = ['MATCHA', 'STRAWBERRY', 'COOKIES', 'COFFEE', 'MOCHI', 'VANILLA', 'CHOCOLATE', 'UBE']
  for (let i = 0; i < 8; i++) {
    const u = 64 + (i % 4) * 128,
      v = 171 + Math.floor(i / 4) * 51
    c.fillStyle = ['#74954a', '#ef8191', '#92725a', '#af7850', '#8cb88f', '#fff2c2', '#733a2a', '#ae87b9'][i]
    c.beginPath()
    c.ellipse(u, v - 1, 43, 7, 0, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = 'rgba(255,255,255,.58)'
    c.fillRect(u - 24, v - 5, 16, 2)
    c.font = 'bold 10px Arial'
    c.fillStyle = '#65253b'
    c.fillText(flavors[i], u, v + 18, 117)
  }
}
function sweets(g) {
  // The shaving plane rests across a block of nuts rather than the ice tubs.
  g.box(-0.322, 1.079, 0.114, 0.743, 0.031, 0.351, steel)
  g.box(-0.322, 1.168, 0.114, 0.647, 0.169, 0.302, 0xaf6528)
  for (let j = 0; j < 50; j++) {
    const u = -0.607 + (j % 10) * 0.062 + 0.011 * Math.sin(j)
    g.put(
      'oval',
      u,
      1.247,
      0.013 + Math.floor(j / 10) * 0.051,
      0.054,
      0.035,
      0.028,
      j % 3 ? 0xe2b669 : 0xf1d4a0,
      j,
    )
    if (j < 30)
      g.put(
        'oval',
        u,
        1.112 + 0.052 * Math.floor(j / 10),
        0.264,
        0.05,
        0.031,
        0.013,
        0xeaca84,
        Math.sin(j * 3),
      )
  }
  g.put('board', -0.319, 1.299, 0.115, 0.384, 0.066, 0.097, cocoa, 0, 0, -0.209)
  g.put('metal', -0.284, 1.342, 0.113, 0.051, 0.092, 0.084, steel, -0.23)
  for (let j = 0; j < 3; j++) {
    const u = 0.225 + j * 0.144
    g.put('cone', u, 1.136, 0.133, 0.116, 0.133, 0.116, vanilla, Math.PI)
    for (let k = 0; k < 3; k++)
      g.put(
        'oval',
        u + 0.025 * Math.sin(k * 2.09),
        1.22 + k * 0.018,
        0.124 + 0.024 * Math.cos(k * 2.09),
        0.071,
        0.069,
        0.071,
        [pink, 0x839848, vanilla][(j + k) % 3],
      )
  }
}
function service(f) {
  const g = f.frame(x, front)
  f.frame(3.588, -5.493).foot(4.238, 6.061)
  g.box(0, 0.513, 0, 3.842, 1.027, 0.201, pink)
  g.box(0, 1.016, 0.042, 3.913, 0.081, 0.553, 0xc2af87)
  g.put('stallSign', 0, 0.571, 0.129, 2.984, 0.657, 0.047, 0)
  // Small lights hung underneath the rolled valance.
  for (let j = -7; j <= 7; j++) {
    const y = 2.576 + 0.088 * Math.cos(j * 0.874)
    g.box(j * 0.248, y, 0.254, 0.259, 0.016, 0.018, black, -0.301 * Math.sin(j * 0.874))
    g.put('light', j * 0.248, y - 0.046, 0.257, 0.049, 0.066, 0.049, 0xffc675)
  }
  g.box(0, 2.698, 0, 3.892, 0.864, 0.184, pink)
  for (const s of [-1, 1]) {
    g.box(s * 1.784, 1.652, 0.007, 0.332, 1.275, 0.174, blush)
    g.box(s * icePane.gap, 1.66, 0.034, 0.048, 1.232, 0.077, steel)
    for (let j = 0; j < 16; j++) {
      const y = 0.149 + j * 0.171
      for (let k = 0; k < 2; k++)
        g.box(
          s * 1.796 + (k - 0.5) * 0.137,
          y,
          0.107,
          0.123,
          0.153,
          0.018,
          [vanilla, 0xddc5a1, 0xe7ced5, 0xb59693][(j + 3 * k) % 4],
          0.055 * Math.sin(j),
        )
      g.box(s * 1.792, y, 0.126, 0.198, 0.069, 0.016, j % 3 ? 0x8a5944 : 0x426473, -0.113)
    }
  }
  g.put('laneMenu', 1.239, 1.67, -0.079, 0.649, 1.101, 0.062, vanilla)
  for (let j = 0; j < 3; j++) g.put('oval', -1.439, 2.048 - j * 0.222, 0.159, 0.242, 0.238, 0.186, 0xe12126)
  for (const y of [1.076, 2.251]) g.box(0, y, 0.016, 3.274, 0.047, 0.095, steel)
  sweets(g)
  g.box(0, 1.535, -4.013, 3.97, 3.126, 0.111, 0xffe5b9)
  g.box(-1.92, 1.538, -2.006, 0.113, 3.125, 4.043, blush)
  g.box(0.044, 0.47, -2.846, 3.64, 0.938, 0.892, steel)
  g.box(0.034, 0.97, -2.843, 3.654, 0.066, 0.899, vanilla)
  for (let j = 0; j < 8; j++) {
    const u = -1.466 + j * 0.411
    g.box(u, 1.012, -2.791, 0.367, 0.066, 0.54, steel)
    g.put('oval', u, 1.042, -2.79, 0.32, 0.103, 0.466, [0x849b47, blush, vanilla, cocoa][j % 4])
  }
  for (const u of [-1.27, -0.443]) {
    g.box(u, 1.609, -3.815, 0.763, 1.951, 0.299, steel)
    g.box(u, 1.611, -3.646, 0.671, 1.785, 0.024, black)
    for (let row = 0; row < 4; row++) {
      g.box(u, 1.012 + row * 0.334, -3.52, 0.664, 0.029, 0.222, steel)
      for (let i = -2; i <= 2; i++)
        g.put('tube', u + 0.118 * i, 1.125 + row * 0.334, -3.518, 0.083, 0.205, 0.086, i % 2 ? pink : mint)
    }
    g.put('glass', u, 1.643, -3.371, 0.658, 1.607, 0.018, steel)
  }
  for (let j = 0; j < 2; j++) {
    const y = 1.476 + j * 0.472
    g.box(0.95, y, -3.792, 1.604, 0.047, 0.364, cocoa)
    for (let k = 0; k < 10; k++)
      g.put('cone', 0.271 + k * 0.15, y + 0.135, -3.754, 0.107, 0.219, 0.111, vanilla)
  }
  g.put('light', 0, 2.493, -1.04, 2.926, 0.049, 0.093, 0xffeecc)
  f.bounce(x, 2.42, front - 1, 1.38)
}
export function icePlan(f) {
  service(f)
  // Tile returns and the short side window are visible past the planter.
  f.box(5.657, 1.551, -3.456, 0.098, 3.105, 6.728, pink)
  const side = f.frame(5.579, -1.367, -Math.PI / 2)
  side.box(0, 1.697, 0, 1.84, 1.223, 0.087, 0x563d3e)
  side.put('glass', 0, 1.695, 0.081, 1.846, 1.209, 0.025, steel)
  for (const u of [-0.912, 0, 0.912]) side.box(u, 1.695, 0.108, 0.063, 1.245, 0.067, vanilla)
  for (const y of [1.071, 2.317]) side.box(0, y, 0.108, 1.922, 0.068, 0.08, vanilla)
  f.box(5.48, 1.013, -1.37, 0.334, 0.074, 2.262, vanilla)
  f.frame(5.481, -1.254).foot(0.338, 2.25)
  const bench = f.frame(-5.236, -2.198, Math.PI / 2)
  bench.foot(3.633, 0.833)
  bench.put('board', 0, 0.324, 0, 3.619, 0.642, 0.769, cocoa)
  bench.box(0, 0.702, 0, 3.588, 0.122, 0.796, berry)
  bench.box(0, 1.034, -0.329, 3.584, 0.663, 0.154, berry, 0, -0.142)
  for (let j = -4; j <= 4; j++) bench.box(j * 0.395, 1.021, -0.243, 0.023, 0.672, 0.077, blush, 0, -0.142)
  for (const u of [-2.957, -1.445]) {
    const g = f.frame(u, -3.701)
    g.foot(1.434, 0.461)
    g.box(0, 1.558, 0, 1.489, 3.113, 0.182, vanilla)
    g.box(0, 1.478, 0.098, 1.085, 0.894, 0.043, mint)
    for (let j = -8; j <= 8; j++) {
      const h = Math.sqrt(0.518 ** 2 - (j * 0.06) ** 2)
      g.box(j * 0.06, 1.909 + h / 2, 0.094, 0.061, h, 0.028, mint)
    }
    for (let k = 0; k < 9; k++) {
      const u = (k - 4) * 0.107
      g.put('tube', u, 1.116, 0.197, 0.071, 0.193, 0.071, [blush, vanilla, cocoa][k % 3])
      g.put('tube', u, 1.241, 0.197, 0.034, 0.074, 0.034, steel)
    }
    for (let j = 0; j <= 18; j++) {
      const a = (Math.PI * j) / 18
      g.box(0.516 * Math.cos(a), 1.918 + 0.514 * Math.sin(a), 0.113, 0.096, 0.146, 0.046, 0x508c9f, a)
    }
    g.put('board', 0, 0.968, 0.186, 1.449, 0.079, 0.451, cocoa)
    f.chair(u, -2.881, 0, 0xb78848)
  }
  f.frame(-2.24, -6.144).foot(3.071, 4.628)
  f.box(-2.24, 1.548, -6.144, 3.071, 3.12, 4.628, vanilla)
  f.box(0.384, 1.58, -7.63, 2.221, 3.143, 0.139, 0xcb9866)
  f.frame(0.384, -7.995).foot(2.161, 0.968)
  for (const u of [1.079, 5.289]) {
    f.planter(u, -2.061)
    for (let j = 0; j < 14; j++)
      f.put(
        'oval',
        u + 0.17 * Math.sin(j),
        0.637 + 0.09 * Math.cos(3 * j),
        -2.061 + 0.126 * Math.cos(j),
        0.094,
        0.085,
        0.08,
        j % 2 ? 0xff7399 : 0xd91e4e,
      )
  }
  f.box(0.334, 2.84, -4.946, 2.229, 0.621, 0.113, vanilla)
  f.put('stallSign', 0.334, 2.719, -4.874, 1.843, 0.258, 0.038, 0xff0000)
  f.bounce(2.984, 2.586, -1.023, 1.338)
}
