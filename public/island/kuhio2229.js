// Local X follows Kuhio toward Royal Hawaiian. The McDonald's plan is
// drawn across two sheets, pp. 37–38 of the 1997 Hawaii FEA for 2237.
// OSM 435899648 and Earth imagery constrain the 2229 roof and facade.
// Individual partitions, furniture spacing and both stair runs are estimates.
export const nail = 'Kuhio Nails & Spa',
  sole = "O' My Sole",
  inkShop = 'Tattoo Studio 200',
  ice = 'Il Gelato Hawaii',
  mac = "McDonald's Kuhio"
export const studioStairs = {
  flights: [[0.39, 18]],
  rise: 18 * 0.153,
  width: 1.45,
  door: 6.74,
  glassWidth: 3.82,
  gap: 0.68,
}
export const grillStairs = {
  flights: [[0.382, 5]],
  rise: 5 * 0.153,
  width: 4.183,
  door: 2.631,
  glassWidth: 7.62,
}
export const kuhioViews = {
  [nail]: {
    entry: ['네일숍 현관', 0, -0.53, -0.09, -0.065],
    case: ['폴리시 선반과 작업대', -0.191, -2.844, -2.06, -0.057],
    salon: ['페디큐어 체어', 0.382, -3.74, -0.235, -0.122],
    glass: ['유리문과 보도', 0.018, -2.743, 2.914, 0.03],
  },
  [sole]: {
    entry: ['샌들 진열장', 0.14, -0.53, 0.236, -0.085],
    case: ['코르크 밑창과 스트랩', 1.33, -2.043, -1.137, -0.485],
    salon: ['벽 선반과 피팅 벤치', -1.461, -4.419, -0.672, -0.097],
    glass: ['라임색 창틀', -1.215, -3.473, 2.933, 0.024],
  },
  [inkShop]: {
    entry: ['200호 전용 계단', 0, -0.519, 0, 0.398],
    case: ['위층 유리문', 0, -5.762, 0.19, 0.067],
    salon: ['스튜디오 작업석', 0.107, -7.711, -0.813, -0.218],
    glass: ['계단 쪽 유리', 0.283, -8.552, -2.939, 0.004],
  },
  [ice]: {
    entry: ['분홍색 쇼윈도', 1.374, -0.37, -0.598, -0.081],
    case: ['젤라토 진열대', -1.27, -1.973, 0.54, -0.53],
    salon: ['야자수 벽 장식', -2.295, -1.73, -1.21, -0.05],
    glass: ['쿠히오 쪽 유리', 0.15, -1.85, 2.612, 0.01],
    corner: ['로열 하와이안 쪽 창', 2.1, -1.838, 1.82, 0.017],
  },
  [mac]: {
    entry: ['2237번지 입구 계단', 0, -0.337, 0.004, 0.189],
    case: ['주문대와 음료 기기', 0.761, -10.48, -0.213, -0.021],
    salon: ['긴 창가 좌석', 0.212, -8.135, -2.528, 0.023],
    glass: ['정문 유리와 계단', -0.628, -4.489, 2.808, 0.04],
  },
}
const dark = 0x232327,
  white = 0xf7f2e9,
  iron = 0x393941,
  steel = 0xb4b5ad,
  leaf = 0x97ae4d,
  pink = 0xef95b4,
  oak = 0xb6885a,
  black = 0x151519,
  gold = 0xffbf25,
  S = [-1, 1]
function shopSigns(ctx, w, h) {
  const names = ['NAILS & SPA', 'O’ MY SOLE', 'BIRKENSTOCK', 'TATTOO']
  names.forEach((t, i) => {
    ctx.fillStyle = ['#ac397e', '#f6f5ec', '#ffffff', '#171721'][i]
    ctx.fillRect((i * w) / 4, 0, w / 4, h)
    ctx.fillStyle = ['white', '#141419', '#1c3041', '#94dcd1'][i]
    ctx.font = 'bold 31px Arial'
    ctx.fillText(t, ((i + 0.5) * w) / 4, h / 2, w / 4 - 6)
  })
}
function label(g, i, x, y, z, w, h) {
  g.sign(x, y, z, w, h, shopSigns, undefined, undefined, undefined, i * 0.25 + 0.004, (i + 1) * 0.25 - 0.004)
}
function windowLine(g, name, edges, open, c, base = 0.085, h = 2.736) {
  const panes = []
  for (const [i, x] of edges.entries()) {
    g.box(x, 2.235 + h / 2, 0.039, 0.082, h, 0.138, c)
    if (!i || open === i) continue
    const u = edges[i - 1],
      mid = (u + x) / 2,
      w = x - u - 0.085
    panes.push([mid, base / 2, 0.068, w, h - base - 0.108])
    g.box(mid, 2.235 + base / 2, 0.026, w, base, 0.115, white)
    g.box(mid, 2.235 + base, 0.101, w, 0.067, 0.087, c)
    if (name === sole) label(g, 2, mid, 2.64, 0.099, w * 0.891, 0.243)
  }
  g.room(
    0,
    2.235 + h / 2,
    0,
    edges.at(-1) * 2,
    h,
    name,
    1,
    panes,
    open ? [0, edges[open], 0.062, 0] : undefined,
  )
}
function handSeat(f, x, c) {
  const p = f.sub(x, 0.961)
  p.block(0, 0, 0.33)
  p.pole(0, 2.265, 0, 0.49, 0.114, c)
  p.pole(0, 2.428, 0, 0.266, 0.296, c)
  p.solid('ball', 0, 2.621, 0, 0.678, 0.277, 0.563, c)
  for (let i = 0; i < 4; i++) {
    const a = i * 0.15 - 0.227,
      h = 0.492 + 0.089 * Math.cos(i * 1.527 - 2.57)
    p.solid('ball', a, 2.663 + h / 2, -0.161, 0.148, h + 0.136, 0.177, c, -0.07, -a * 0.72)
  }
  p.solid('ball', -0.297, 2.762, 0.074, 0.164, 0.423, 0.185, c, 0.114, 0.449)
  p.shade(0, 0, 0.414, 0.571)
}
function shoeFront(f) {
  windowLine(f, sole, [-3.46, -2.111, -0.858, 0.858, 2.111, 3.46], 3, leaf, 0.759)
  for (const s of S) {
    f.box(0, 5.271 + s * 0.287, 0.088, 6.99, 0.065, 0.124, leaf)
    f.box(s * 3.486, 3.865, 0.041, 0.102, 3.226, 0.231, white)
    f.box(s * 3.261, 4.719, 0.282, 0.149, 0.389, 0.173, dark)
    f.solid('glow', s * 3.261, 4.702, 0.386, 0.109, 0.26, 0.041, 0xffe6b3)
    f.lamp(s * 3.261, 4.52, 0.569, 2.35)
  }
  label(f, 1, 0, 5.278, 0.113, 3.51, 0.479)
  const board = f.sub(2.191, 1.063, -0.421)
  for (const s of S) board.box(0, 2.757, 0.161 * s, 0.681, 1.074, 0.049, dark, s * 0.29)
  board.box(0, 2.767, 0.196, 0.591, 0.927, 0.019, white, 0.29)
  for (let j = 0; j < 3; j++)
    board.box(0, 2.47 + j * 0.266, 0.308 - j * 0.077, 0.392, 0.17, 0.022, [oak, pink, leaf][j], 0.29)
  board.block(0, 0, 0.342)
}
function nailsFront(f) {
  windowLine(f, nail, [-2.219, -0.722, 0.722, 2.219], 2, steel)
  label(f, 0, 0, 5.293, 0.141, 3.126, 0.588)
  const door = f.sub(-0.732, 0.064, -1.252)
  door.pane(0.664, 3.525, 0, 1.276, 2.436)
  for (const s of S) {
    door.box(0.664, 3.525 + s * 1.226, 0, 1.362, 0.078, 0.092, steel)
    door.box(0.664 + s * 0.639, 3.521, 0.007, 0.069, 2.493, 0.092, steel)
    f.pole(s * 2.274, 3.927, 0.241, 0.099, 3.385, white)
  }
  door.box(1.197, 3.418, 0.072, 0.033, 0.361, 0.056, iron)
  for (let i = 0; i < 3; i++)
    f.box(0, 5.076 + i * 0.069, 0.171, 3.102, 0.026, 0.042, [0x9cd8d8, 0x31919f, 0x8560ab][i])
  handSeat(f, -1.966, 0x233cc5)
  handSeat(f, -1.281, 0xea7299)
  f.lamp(0, 5.599, 0.861, 2.5)
}
function stairsFront(f) {
  f.room(0, 3.55, 0, 1.45, 2.63, inkShop, 0, 0)
  f.box(0, 5.149, 0.014, 1.563, 0.553, 0.179, white)
  label(f, 3, 0, 5.149, 0.116, 1.313, 0.411)
  const door = f.sub(0.736, 0.079, 1.505)
  door.box(-0.644, 3.499, 0, 1.289, 2.523, 0.077, dark)
  for (const face of [door, door.sub(-1.288, 0, Math.PI)]) {
    face.sign(-0.644, 4.176, 0.056, 1.14, 0.311, 'Fine line', '#232327', '#fff2dc', 'italic SIZE Georgia')
    face.sign(-0.644, 3.82, 0.056, 1.14, 0.369, 'TATTOO', '#232327', '#f17166', 'bold SIZE Georgia')
    for (let j = 0; j < 3; j++)
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5
        face.solid(
          'ball',
          -0.883 + 0.24 * j + 0.106 * Math.cos(a),
          2.849 + 0.179 * Math.sin(j * 4) + 0.122 * Math.sin(a),
          0.061,
          0.164,
          0.198,
          0.029,
          [0xd05846, 0xffac54, 0xc95a9b][j],
        )
      }
  }
  for (let i = 0; i < 5; i++)
    door.box(
      -0.644,
      3.478 - i * 0.143,
      0.046,
      0.486 + 0.272 * Math.sin(i),
      0.029,
      0.012,
      [white, 0xc5634f][i % 2],
    )
  f.box(-0.841, 3.496, 0.114, 0.253, 0.421, 0.216, iron)
  f.lamp(0, 4.977, 0.541, 1.93)
}
function iceFront(g) {
  windowLine(g, ice, [-4.134, -2.41, -0.984, 0.984, 2.396, 4.134], 3, pink, 0.13, 3.034)
  g.sign(
    0,
    5.604,
    0.22,
    4.826,
    0.506,
    'IL GELATO  ·  ROYAL HAWAIIAN',
    '#fff7ef',
    '#9f5363',
    'bold SIZE Arial',
  )
  const side = g.sub(4.134, -2.915, Math.PI / 2)
  windowLine(
    side,
    { main: ice, returnOrigin: { x: 5.31, z: -2.915 } },
    [-2.915, -1.351, 0.08, 1.423, 2.915],
    0,
    pink,
    0.247,
    3.034,
  )
  for (const f of [g, side]) {
    f.box(0, 5.311, 0.054, f === g ? 8.34 : 5.91, 0.109, 0.195, pink)
    for (const s of S) {
      f.box(s * 1.123, 2.497, 0.453, 0.461, 0.521, 0.452, iron)
      f.plant(s * 1.123, 2.766, 0.466, 0.798, s + 4, true)
      f.lamp(s * 1.361, 5.76, 0.692, 2.934)
    }
  }
  for (let j = 0; j < 15; j++) {
    const x = (j - 7) * 0.541,
      y = 5.382 + 0.012 * (j - 7) ** 2
    g.box(x, y, 0.779, 0.547, 0.024, 0.02, black, 0, 0.044 * (j - 7))
    g.solid('ball', x, y - 0.097, 0.776, 0.088, 0.151, 0.083, 0xffdf91)
  }
  const end = side.sub(6.23, 0)
  end.box(0, 4.117, 0.068, 6.722, 3.89, 0.29, white)
  for (const s of S) {
    end.box(0.541 + s * 0.642, 3.55, 0.222, 1.251, 2.621, 0.081, 0xe9b827)
    end.box(0.541 + s * 0.642, 3.713, 0.277, 1.023, 1.837, 0.067, 0x42565c)
    end.box(0.541 + s * 0.097, 3.356, 0.344, 0.046, 0.438, 0.031, white)
  }
  end.box(0.54, 4.954, 0.328, 2.731, 0.177, 0.312, 0x359594)
}
// A timber gable with shingle courses and a horizontal ridge.
function gable(g, w, length, y, rise, tone, face) {
  const a = Math.atan2(rise, w / 2),
    run = Math.hypot(w / 2, rise)
  for (const s of S) {
    g.box((s * w) / 4, y + rise / 2, -length / 2, w / 2 / Math.cos(a), 0.17, length, tone, 0, -s * a)
    g.beam([0, y + rise, 0.036], [(s * w) / 2, y, 0.036], 0.137, white)
    for (let j = 0; j < 16; j++) {
      const t = (j + 0.5) / 16
      g.box(
        (s * w * t) / 2,
        y + rise * (1 - t) + 0.077,
        -length / 2,
        run / 16,
        0.058,
        length,
        j % 3 ? tone : tone - 0x080808,
        0,
        -s * a,
      )
      g.box((s * w * t) / 2, y + (rise * (1 - t)) / 2, -0.138, w / 32 + 0.009, rise * (1 - t), 0.176, face)
    }
  }
  g.box(0, y + rise + 0.101, -length / 2, 0.19, 0.16, length + 0.068, tone)
}
export function kuhioFront(f) {
  const a = f.sub(0, 0.693)
  a.box(5.42, 5.408, -0.079, 21.652, 0.863, 0.321, white)
  a.box(5.423, 5.753, 0.387, 22.07, 0.164, 2.023, white, 0.16)
  for (let j = 0; j < 38; j++) a.box(-5.201 + j * 0.571, 5.599, 0.524, 0.081, 0.126, 1.584, white, 0.16)
  for (const x of [-5.319, -0.718, 6.09, 7.775, 16.083]) a.box(x, 3.947, 0.025, 0.191, 3.418, 0.305, white)
  nailsFront(a.sub(-3.026, 0.152))
  shoeFront(a.sub(2.724, 0))
  stairsFront(a.sub(6.981, 0.082))
  iceFront(a.sub(11.972, 0))
  gable(a.sub(16.862, -6.82, Math.PI / 2), 14.409, 18.035, 5.949, 3.41, 0x67635e, white)
  gable(a.sub(1.187, 1.396), 9.89, 14.251, 5.954, 3.603, 0x737574, white)
  for (const s of S) {
    a.box(1.187 + s * 1.289, 7.148, 1.344, 2.282, 1.233, 0.079, 0x484b4e)
    for (let i = 0; i < 5; i++)
      a.box(1.187 + s * (0.17 + i * 0.553), 7.149, 1.404, 0.051, 1.261, 0.058, white)
  }
  a.box(-3.062, 5.95, -5.631, 4.842, 0.164, 12.331, 0xaea59c)
}
export function macFront(base) {
  const f = base.sub(2.616, 0.715)
  f.room(0, 3.796, 0, 7.62, 3.122, mac, 3, 0)
  function stone(x, y, i) {
    const t = Math.sin(i * 37.77),
      r = Math.cos(i * 9.467)
    f.solid(
      'ball',
      x + 0.036 * t,
      y + 0.041 * r,
      0.622,
      0.408 + 0.081 * r,
      0.376 + 0.086 * t,
      0.256 + 0.088 * t,
      [0xe1c699, 0xcdb38e, 0xe7d1ab, 0xa7977c, 0xd5c7b6][Math.abs(i) % 5],
      0.34 * t,
      0.2 * r,
    )
  }
  for (const s of S) {
    f.box(s * 2.997, 3.799, 0.131, 1.681, 3.177, 0.406, iron)
    f.pane(s * 2.972, 3.811, 0.365, 1.276, 2.651)
    f.box(s * 1.776, 4.779, 0.306, 1.232, 5.22, 0.654, 0xb49b78)
    for (let i = 0; i < 17; i++)
      for (let j = 0; j < 4; j++) stone(s * 1.776 + (j - 1.5) * 0.284, 2.383 + i * 0.31, i * 7 + j * s)
    f.beam([s * 1.079, 3.089, 1.098], [s * 1.079, 3.861, -0.72], 0.055, steel)
    for (const z of [1.098, -0.72]) f.pole(s * 1.079, z > 0 ? 2.661 : 3.039, z, 0.028, 0.851, steel)
    f.plant(s * 2.264, 2.273, 1.188, 1.12, s + 7, true)
    f.lamp(s * 0.883, 5.289, 0.897, 3.81)
  }
  f.box(0, 6.285, 0.306, 4.777, 2.19, 0.633, 0xc4b291)
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 7; i++) stone((j - 3.5) * 0.316, 5.406 + i * 0.298, 13 * j + i)
  f.box(0, 5.191, 0.647, 3.066, 0.216, 1.098, gold)
  for (const s of S)
    for (let i = 0; i < 16; i++) {
      const pt = (j) => [
        s * 0.402 + 0.414 * Math.cos((j * Math.PI) / 16),
        5.907 + 1.077 * Math.sin((j * Math.PI) / 16),
        0.913,
      ]
      f.beam(pt(i), pt(i + 1), 0.128, gold)
    }
  const t = f.sub(-6.356, 0)
  t.box(0, 5.394, -4.565, 5.42, 0.309, 11.222, iron)
  t.box(0, 2.575, -4.344, 5.126, 0.716, 9.474, 0x9a9083)
  t.box(0, 3.881, -0.035, 5.171, 2.441, 0.125, 0x4a4741)
  for (let j = 0; j < 4; j++) {
    t.pane(-1.843 + j * 1.222, 3.935, 0.062, 1.142, 1.961)
    t.box(-1.837 + j * 1.22, 2.517, 0.466, 1.227, 0.563, 0.916, iron)
    t.plant(-1.797 + j * 1.186, 2.801, 0.396, 0.983, j, true)
  }
  t.box(0, 5.823, -0.21, 5.312, 0.791, 0.962, iron)
  f.box(0, 6.09, -0.234, 7.838, 1.677, 0.584, iron)
  gable(f.sub(0, 0.683), 8.21, 26.85, 6.344, 2.644, 0x393c41, 0x4c4f52)
}

function stool(g) {
  g.foot(0.42, 0.44)
  g.put('tube', 0, 0.26, 0, 0.062, 0.48, 0.062, steel)
  g.put('tube', 0, 0.483, 0, 0.44, 0.145, 0.44, 0x855239)
  g.put('upholstery', 0, 0.72, 0.153, 0.41, 0.38, 0.114, 0x81533f, 0, -0.112)
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4
    g.put('metal', 0.109 * Math.sin(a), 0.082, 0.109 * Math.cos(a), 0.035, 0.038, 0.223, steel, 0, 0, a)
    g.put('oval', 0.21 * Math.sin(a), 0.044, 0.21 * Math.cos(a), 0.074, 0.078, 0.075, black)
  }
}
function polish(g) {
  const colors = [0xa42051, 0x763047, 0xb85c61, 0xefa7b5, 0xcc6070, 0x9774a6, 0x6f709c, 0x335997, 0xd0afb7]
  g.foot(1.628, 0.164)
  g.put('board', 0, 1.36, -0.109, 1.619, 1.672, 0.104, oak)
  for (let j = 0; j < 9; j++) {
    const y = 0.622 + j * 0.174
    g.put('board', 0, y, 0, 1.647, 0.034, 0.152, 0xc7a684)
    for (let i = 0; i < 18; i++) {
      const u = (i - 8.5) * 0.086
      g.put('tube', u, y + 0.058, 0, 0.065, 0.083, 0.061, colors[(j + Math.floor(i / 4)) % 9])
      g.put('tube', u, y + 0.124, 0, 0.038, 0.054, 0.038, (i + j) % 4 ? dark : white)
    }
  }
}
function nailShop({ frame, box, put, bounce }) {
  polish(frame(-2.081, -2.401, Math.PI / 2))
  for (let i = 0; i < 2; i++) {
    const z = -2.253 - 2.141 * i,
      g = frame(-1.238, z)
    g.foot(1.12, 0.538)
    g.put('granite', 0, 0.754, 0, 1.18, 0.053, 0.556, 0xe1cbb0)
    for (const s of S) {
      g.put('board', s * 0.445, 0.368, 0, 0.251, 0.726, 0.47, oak)
      stool(frame(-1.244, z + s * 0.586, s === 1 ? 0 : Math.PI))
      for (let j = 0; j < 3; j++) {
        g.box(s * 0.445, 0.224 + j * 0.153, 0.24, 0.212, 0.144, 0.017, 0xc8a473)
        g.box(s * 0.445, 0.259 + j * 0.153, 0.256, 0.074, 0.013, 0.013, iron)
      }
    }
    g.put('upholstery', 0, 0.828, 0.075, 0.399, 0.116, 0.171, white)
    g.put('metal', 0.39, 0.997, 0, 0.029, 0.447, 0.029, steel)
    g.put('spot', 0.25, 1.207, 0, 0.348, 0.039, 0.053, white)
  }
  for (const x of [-1.367, 0.011, 1.386]) {
    const g = frame(x, -6.892)
    g.foot(0.941, 1.903, 0.37)
    g.box(0, 0.284, 0.19, 0.812, 0.567, 1.153, 0x6c5147)
    g.put('upholstery', 0, 0.578, 0.159, 0.753, 0.189, 0.795, 0x946551)
    g.put('upholstery', 0, 1.126, -0.275, 0.802, 1.196, 0.222, 0x855343, 0, -0.214)
    g.put('upholstery', 0, 1.47, -0.106, 0.467, 0.282, 0.143, 0x96695a, 0, -0.21)
    for (const s of S) g.put('upholstery', s * 0.399, 0.793, 0.172, 0.129, 0.309, 0.884, 0x805143)
    g.put('oval', 0, 0.298, 1.02, 0.868, 0.478, 0.764, white)
    g.put('oval', 0, 0.424, 1.041, 0.699, 0.276, 0.589, 0x8ca5a7)
  }
  box(2.148, 1.976, -3.455, 0.118, 0.881, 1.569, black)
  box(2.078, 1.976, -3.455, 0.019, 0.79, 1.476, 0x385577)
  for (let i = 0; i < 6; i++) box(0, 2.712, -0.691 - i * 1.243, 4.38, 0.019, 0.018, steel)
  for (let j = 0; j < 3; j++) put('light', 0, 2.686, -1.23 - j * 2.57, 1.778, 0.049, 0.112, white)
  box(0.566, 2.666, -2.39, 0.736, 0.123, 0.748, white)
  for (let j = 0; j < 12; j++) box(0.566, 2.599, -2.687 + j * 0.052, 0.643, 0.018, 0.029, steel)
  bounce(-1, 2.221, -2.412, 1.11)
}
const shoes = [0x3b3029, 0x935931, 0xd6ac7b, 0xf5eee4, 0x333236, 0xb75e43, 0xdc9593, 0x979e89]
function sandal(g, x, y, z, n) {
  const c = shoes[n % 8]
  g.put('oval', x, y + 0.017, z, 0.135, 0.044, 0.289, 0x45342a)
  g.put('oval', x, y + 0.033, z, 0.129, 0.052, 0.284, n % 6 ? 0xc99661 : c)
  for (const v of [-0.033, 0.049]) {
    g.put('oval', x, y + 0.064, z + v, 0.122, 0.087, 0.057, c)
    g.put('metal', x + 0.041, y + 0.098, z + v, 0.032, 0.016, 0.032, n % 2 ? gold : steel)
  }
}
function shoesRoom({ frame, put, box, bounce }) {
  for (const s of S) {
    for (let bay = 0; bay < 4; bay++) {
      const g = frame(s * 3.241, -1.427 - 2.031 * bay, (-s * Math.PI) / 2)
      g.foot(2.004, 0.413)
      g.box(-0.978, 1.291, 0, 0.045, 2.541, 0.391, white)
      for (let j = 0; j < 7; j++) {
        const y = 0.235 + j * 0.329
        g.box(0, y, 0, 1.952, 0.043, 0.382, white)
        for (let i = 0; i < 7; i++) sandal(g, (i - 3) * 0.263, y + 0.025, 0, i + j * 3 + bay * 5 + s + 2)
      }
      g.put('light', 0, 2.541, 0.226, 1.843, 0.033, 0.036, 0xfff6de)
    }
    const bench = frame(s * 2.246, -6.423)
    bench.foot(0.571, 1.652)
    bench.box(0, 0.198, 0, 0.492, 0.39, 1.479, white)
    bench.put('upholstery', 0, 0.407, 0, 0.547, 0.173, 1.579, oak)
  }
  for (const z of [-2.522, -4.663]) {
    const g = frame(0, z)
    g.foot(1.383, 1.424)
    g.box(0, 0.484, 0, 1.277, 0.916, 1.227, white)
    for (let j = 0; j < 2; j++) {
      const y = 0.755 + j * 0.332
      g.box(0, y, 0, 1.379, 0.06, 1.389 - j * 0.351, white)
      for (const s of S)
        for (let i = 0; i < 8; i++)
          sandal(g, (i - 3.5) * 0.162, y + 0.029, s * (0.49 - j * 0.168), Math.floor(i / 2) + j * 3 + s + 1)
    }
  }
  const cash = frame(0.301, -7.741)
  cash.foot(2.511, 0.661)
  cash.put('board', 0, 0.529, 0, 2.5, 1.049, 0.642, oak)
  cash.box(0, 1.184, 0.025, 0.484, 0.319, 0.091, dark)
  put('logo', 0, 1.919, -8.781, 2.38, 0.477, 0.039, white)
  for (const x of [-1.39, 1.39]) {
    box(x, 2.611, -4.332, 0.041, 0.047, 8.39, white)
    for (let j = 0; j < 7; j++) put('spot', x, 2.561, -0.644 - j * 1.224, 0.099, 0.105, 0.099, white)
  }
  bounce(0, 2.244, -3.698, 1.623)
}
function studio({ frame, put, box, bounce }) {
  const { rise, door } = studioStairs
  for (const s of S) {
    const wall = frame(s * 1.961, -2.995)
    wall.foot(2.472, 5.99)
    wall.box(0, 2.675, 0, 2.472, 5.35, 5.99, white)
    box(s * 0.626, 1.049 + rise / 2, -3.054, 0.065, 0.064, 5.992, 0x85573b, 0, Math.atan2(0.153, 0.296))
    box(s * 1.331, rise + 1.078, -door, 0.048, 2.164, 0.068, steel)
    for (const u of [0.683, 1.931]) box(s * u, rise + 1.091, -door, 0.061, 2.188, 0.061, iron)
    box(s * 2.579, rise + 1.327, -door, 1.302, 2.668, 0.11, white)
    frame(s * 1.911, -door).foot(2.433, 0.107)
  }
  for (let i = 0; i < 18; i++) {
    const y = 0.153 * (i + 1),
      z = -0.538 - i * 0.296
    box(0, y / 2, z, 1.451, y, 0.298, 0x343c42)
    box(0, y - 0.009, z + 0.131, 1.446, 0.023, 0.039, 0x697278)
  }
  box(0, rise / 2, -5.86, 1.45, rise, 0.304, dark)
  put('floor', 0, rise - 0.047, -9.494, 6.42, 0.094, 7.012, 0x898382)
  box(0, rise + 2.431, -door, 6.42, 0.504, 0.143, dark)
  put('logo', 0, rise + 2.411, -door + 0.086, 2.121, 0.422, 0.039, white)
  put('light', -0.681, 3.841, -5.294, 0.038, 2.074, 0.045, 0x4c78ff)
  for (const s of S) {
    const g = frame(s * 1.763, s < 0 ? -9.178 : -10.611, s * 0.464)
    g.foot(1.004, 2.04)
    g.put('metal', 0, rise + 0.322, 0, 0.373, 0.63, 0.459, iron)
    g.put('upholstery', 0, rise + 0.683, 0.044, 0.643, 0.143, 0.714, black)
    g.put('upholstery', 0, rise + 0.937, -0.674, 0.655, 0.169, 0.923, dark, 0, 0.473)
    g.put('upholstery', 0, rise + 0.523, 0.741, 0.617, 0.151, 0.796, black, 0, -0.331)
    for (const t of S) g.put('upholstery', t * 0.389, rise + 0.844, -0.107, 0.159, 0.094, 0.674, black)
    const cart = frame(s * 2.483, -7.64)
    cart.foot(0.807, 0.459)
    cart.box(0, rise + 0.41, 0, 0.797, 0.816, 0.437, black)
    for (let j = 0; j < 5; j++)
      cart.put('metal', 0, rise + 0.181 + 0.136 * j, 0.231, 0.649, 0.023, 0.035, steel)
    for (let j = 0; j < 5; j++)
      cart.put('tube', -0.295 + 0.143 * j, rise + 0.934, 0, 0.087, 0.224, 0.087, j % 2 ? white : 0x546169)
    const tray = frame(s * 0.856, -9.789)
    tray.foot(0.492, 0.393)
    tray.put('tube', 0, rise + 0.373, 0, 0.054, 0.742, 0.054, black)
    tray.put('metal', 0, rise + 0.762, 0, 0.479, 0.053, 0.351, steel)
  }
  for (let i = 0; i < 4; i++) put('light', 0, 5.301, -2.419 - i * 3.111, 1.14, 0.054, 0.124, white)
  bounce(0.271, rise + 2.142, -9.148, 1.204)
}
export const branchRooms = { [nail]: nailShop, [sole]: shoesRoom, [inkShop]: studio }
export function kuhioGrill(f) {
  // First 25 feet across the storefront, with the service line facing the
  // seats and the rear preparation area screened from the public aisle.
  const { frame, box, put } = f
  for (let j = 0; j < 4; j++) {
    const z = -3.901 - j * 1.676
    for (const s of S) {
      const g = frame(s * 2.594, z)
      g.foot(0.993, 0.724)
      g.put('board', 0, 0.765, 0, 0.966, 0.072, 0.694, 0xc59257)
      g.put('metal', 0, 0.387, 0, 0.116, 0.749, 0.119, iron)
      for (const t of S) f.chair(s * 2.594, z + t * 0.606, t > 0 ? 0 : Math.PI, s > 0 ? 0x674a38 : 0xc99148)
    }
  }
  for (let i = 0; i < 7; i++) {
    const z = -3.211 - i * 1.161
    box(-3.676, 1.541, z, 0.168, 3.06, 0.128, iron)
    box(3.632, 1.54, z, 0.334, 3.041, 0.091, oak)
  }
  f.island(-1.664, -12.35, 0, 2.276, 0xeab634, white)
  f.island(1.743, -12.35, 0, 2.576, white, white)
  f.till(-1.577, -12.327)
  f.kitchen(0, -15.663, 7.06)
  for (let j = -2; j <= 2; j++) {
    const x = j * 1.345
    box(x, 2.338, -13.785, 1.336, 0.924, 0.143, black)
    put('menu', x, 2.338, -13.699, 1.293, 0.869, 0.036, white)
    box(x, 2.932, -13.785, 0.031, 0.424, 0.077, iron)
  }
  for (let i = 0; i < 8; i++) {
    const x = -0.863 + i * 0.244
    put('metal', x, 1.348, -14.21, 0.219, 0.652, 0.53, steel)
    box(x, 1.503, -13.941, 0.181, 0.142, 0.023, [0xc8261f, 0x2a5349, 0x385b84, 0xca6823][i % 4])
    put('tube', x, 1.228, -13.862, 0.068, 0.219, 0.071, black)
  }
  const line = frame(0, -14.188)
  line.foot(2.272, 0.635)
  line.box(0, 0.501, 0, 2.243, 1.001, 0.673, iron)
  box(0, 1.535, -16.08, 7.604, 3.102, 0.153, iron)
  frame(0, -20.78).foot(7.62, 9.55)
  for (let j = 0; j < 11; j++) box(0, 3.021, -3.068 - j * 1.207, 7.61, 0.213, 0.133, 0x302c2e)
  put('logo', 0, 2.243, -12.246, 4.95, 0.447, 0.102, black)
  for (const x of [-1.509, 1.509]) box(x, 2.789, -12.246, 0.057, 0.742, 0.068, iron)
  f.bounce(0, 2.496, -11.96, 1.509)
}
