import { merch, cooler } from './lew408.js'

export const mahina = "Mahina and Sun's",
  alle = 'Allegrini Deli & Market',
  whalers = 'Whalers General Store',
  subway = 'Subway'
export const kaioluViews = {
  [mahina]: {
    entry: ['레스토랑 입구', 6.6, -0.54, 0, -0.04],
    case: ['타일 바', 6.46, -10.14, 0.94, -0.09],
    salon: ['스윔 클럽', 1.7, -12.94, -1.59, -0.21],
    glass: ['루어스 쪽 창', 6.65, -3.02, 2.95, 0.04],
  },
  [alle]: {
    entry: ['델리 입구', 0, -0.57, 0.05, -0.09],
    case: ['와인과 델리', -0.42, -6.43, -0.23, -0.09],
    salon: ['식료품 선반', 1.53, -3.7, 1.47, -0.12],
    glass: ['카이올루 쪽 창', 0.32, -2.51, 2.96, 0.07],
  },
  [whalers]: {
    entry: ['옛 웨일러스 입구', 0, -0.61, -0.14, -0.12],
    case: ['마카다미아 진열대', 0.07, -3.3, 1.47, -0.14],
    salon: ['음료와 와인', -0.2, -6.15, -0.39, -0.16],
    glass: ['루어스 쪽 창', -0.36, -2, 2.82, 0.01],
  },
  [subway]: {
    entry: ['옛 서브웨이 입구', 0, -0.53, -0.072, -0.084],
    case: ['샌드위치 주문대', 0.13, -3.48, 1.22, -0.21],
    salon: ['벽 쪽 좌석', -0.077, -2.44, -0.71, -0.113],
    glass: ['광장 쪽 창', -0.26, -3.13, 2.92, 0.03],
  },
}
export const replacedBay = (x, z) =>
  Math.hypot(x + 196.45, z + 561.8) < 0.1 || Math.hypot(x + 178.88, z + 477.38) < 0.1
const cream = 0xfff1d9,
  iron = 0x302d2b,
  wood = 0x895034,
  steel = 0xc1bdb5,
  S = [-1, 1],
  Q = Math.PI / 2
export function streetFront(base, name) {
  const inn = name === mahina,
    store = name === whalers,
    f = store ? base.sub(-3.96, 0.36) : base.sub(0, 0.36)
  const w = store ? 14.92 : inn ? 3.12 : 2.91,
    h = inn ? 2.84 : 2.95,
    span = store ? 15.84 : inn ? 12.67 : 12.94,
    y = inn ? 2.69 : 2.235
  const panels = []
  for (const s of S) {
    const gap = (span - w) / 2
    f.box((s * (span + w)) / 4, 4.01, 0, gap, 3.68, 0.32, inn ? 0x674231 : store ? cream : 0x254325)
    for (const x of [0.81, w / 2]) f.box(s * x, y + h / 2, 0.13, 0.066, h, 0.108, store ? 0x585341 : cream)
    panels.push([(s * (w / 2 + 0.81)) / 2, 0, 0.075, w / 2 - 0.88, h - 0.08])
    if (store) {
      panels.push([s * 0.41, 0, 0.075, 0.757, h - 0.08])
      for (let j = 1; j < 4; j++) f.box(s * (0.81 + 1.66 * j), 3.71, 0.124, 0.066, h, 0.108, iron)
      for (let j = 0; j < 6; j++) f.plant(s * (2.45 + j * 0.85), 2.23, 2.9, 1.1, j + 173, true)
      f.pole(s * 2, 2.44, 2.85, 0.87, 0.42, 0xbba995)
      f.block(s * 2, 2.85, 0.44)
    } else if (inn) {
      for (let i = 0; i < 22; i++)
        f.box(s * (1.68 + i * 0.214), 4, 0.172, 0.2, 3.66, 0.086, i % 3 === 1 ? 0x74523b : 0x80593e)
    } else {
      const g = f.sub(s * 1.45, 0.19, -s * 1.22)
      for (let i = 0; i <= 6; i++) g.box(i * 0.17 * s, 3.59, 0, 0.026, 2.69, 0.033, cream)
      for (let i = 0; i <= 12; i++) g.box(0.51 * s, 2.25 + i * 0.22, 0, 1.04, 0.022, 0.028, cream)
      f.sign(s * 2.23, 3.62, 0.36, 1.03, 0.83, 'PIZZA', '#b42319', '#ffe8ac')
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 9; i++)
          f.plant(
            s * (2.21 + i * 0.484),
            2.24 + j * 0.78,
            0.24,
            0.9 + 0.22 * Math.cos(i + j),
            185 + i + j * 37,
            true,
          )
    }
    f.lamp(s * 1.16, y + h - 0.09, 0.52, 4.6)
  }
  f.room(0, y + h / 2, 0, w, h, name, store ? 5 : inn ? 3 : 0, panels)
  f.box(0, y + h + 0.42, 0.09, span, 0.84, 0.47, inn ? 0x593e39 : store ? 0xe3d9ae : 0x30502b)
  if (inn) {
    for (let i = 0; i < 3; i++)
      f.box(0, 2.23 + 0.077 * (3 - i), 0.24 + i * 0.337, 3.31, 0.154 * (3 - i), 0.36, wood)
    f.sign(0, 5.234, 0.39, 2.58, 0.514, 'MAHINA & SUN’S', '#631d59', '#ffe4ff')
    f.solid('glow', 0, 5.52, 0.365, 2.74, 0.036, 0.045, 0xff6adf)
  } else if (store) {
    for (let j = -78; j <= 78; j++) f.box(j * 0.1, 5.62, 0.342, 0.027, 0.85, 0.05, 0xe9dcaf)
    for (const x of [-5.44, 4.77]) f.sign(x, 5.64, 0.411, 2.18, 0.64, 'WHALERS', '#887542', '#fff8cc')
    for (let j = 0; j < 10; j++)
      f.box(0, 2.237, 0.21 + j * 0.36, span, 0.033, 0.349, j % 2 ? 0xc37957 : 0xba7451)
  } else {
    f.sign(0, 5.45, 0.56, 2.83, 0.81, 'Allegrini', '#fff8df', '#253d24', 'italic bold SIZE Georgia')
    for (let i = -18; i <= 18; i++)
      f.box(
        i * 0.31,
        6.045 + 0.002 * i * i,
        0.69,
        0.23,
        0.31,
        0.024,
        [0x347343, cream, 0xab251e][(i + 18) % 3],
      )
  }
}
function table(f, x, z, a = 0, c = iron) {
  const g = f.frame(x, z, a)
  g.foot(0.84, 1.79)
  g.put('board', 0, 0.756, 0, 0.853, 0.059, 0.82, 0xbc8050)
  g.put('tube', 0, 0.37, 0, 0.095, 0.74, 0.095, iron)
  g.put('tube', 0, 0.04, 0, 0.41, 0.07, 0.41, iron)
  for (const s of S) {
    g.box(0, 0.45, s * 0.632, 0.464, 0.072, 0.435, c)
    for (const k of S) {
      for (const t of S) g.box(0.192 * k, 0.223, s * 0.632 + t * 0.182, 0.037, 0.442, 0.038, iron)
      g.box(0.192 * k, 0.696, s * 0.836, 0.037, 0.51, 0.038, iron)
    }
    for (let j = 0; j < 3; j++) g.box(0, 0.694 + 0.111 * j, s * 0.836, 0.395, 0.052, 0.037, c)
    g.put('tube', 0.25 * s, 0.87, 0, 0.072, 0.16, 0.072, cream)
  }
}
function brick(g, w, h) {
  g.box(0, h / 2, -0.033, w, h, 0.06, 0xecdaba)
  for (let j = 0; j < 20; j++)
    for (let i = 0; i < w / 0.331 - 1; i++)
      g.box(
        0.166 - w / 2 + i * 0.331 + 0.165 * (j % 2),
        0.08 + 0.155 * j,
        0,
        0.318,
        0.143,
        0.022,
        [0xae7950, 0xcb9867, 0xc39168, 0xd2ab7d][(i * 7 + j * 3 + i * j) % 4],
      )
}
function sandwiches(f) {
  const { box, put, frame } = f
  box(0, 3.091, -4.8, 7.74, 0.03, 9.6, 0xf0ebde)
  for (let j = 0; j < 16; j++) box(0, 3.071, -0.298 - j * 0.6, 7.74, 0.01, 0.018, steel)
  for (let k = -6; k <= 6; k++) box(k * 0.6, 3.07, -4.8, 0.013, 0.01, 9.6, steel)
  brick(frame(3.81, -5, -Q), 8.95, 3.1)
  box(-2, 1.55, -8.08, 3.86, 3.1, 0.12, 0xbc6444)
  frame(-2, -8.08).foot(3.86, 0.12)
  box(-3.8, 1.55, -4.1, 0.1, 3.1, 7.91, 0xe6b875)
  for (let i = 0; i < 3; i++) {
    table(f, -2.94, -1.39 - i * 2.32)
    const g = frame(-3.721, -1.39 - i * 2.32, Q)
    g.box(0, 1.72, 0, 1.29, 1.35, 0.061, wood)
    g.box(0, 1.72, 0.039, 1.23, 1.29, 0.038, i === 0 ? 0xbd3422 : 0xb17c32)
    for (let j = 0; j < 5; j++)
      g.put(
        'oval',
        0.32 * Math.sin(j * 9),
        1.7 + 0.38 * Math.cos(j * 3),
        0.067,
        0.54,
        0.49,
        0.036,
        j % 2 ? 0xf39530 : 0x93261a,
      )
    put('tube', -2.28, 2.79, -1.75 - i * 2.31, 0.036, 0.63, 0.036, iron)
    put('cone', -2.28, 2.47, -1.75 - i * 2.31, 0.32, 0.26, 0.32, 0xdf923e)
    put('spot', -2.28, 2.342, -1.75 - i * 2.31, 0.29, 0.02, 0.29, cream)
  }
  const line = frame(1.52, -4.41, -Q)
  line.foot(5.89, 1.11)
  line.box(0, 0.46, 0, 5.89, 0.92, 1.06, wood)
  line.put('metal', 0, 0.93, 0, 5.97, 0.052, 1.12, steel)
  line.put('glass', 0, 1.24, 0.498, 5.89, 0.58, 0.027, 0xb0d9d7, 0, -0.29)
  line.put('metal', 0, 1.53, 0.414, 5.91, 0.041, 0.052, steel)
  for (let j = -2; j <= 2; j++) {
    line.put('metal', j * 1.15, 1.228, 0.501, 0.026, 0.61, 0.037, steel, 0, -0.29)
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 3; i++) {
        const x = j * 1.15 + (i - 1) * 0.37,
          z = k * 0.383 - 0.21
        line.put('metal', x, 0.983, z, 0.362, 0.086, 0.36, steel)
        for (let t = 0; t < 9; t++)
          line.put(
            'oval',
            x + ((t % 3) - 1) * 0.092,
            1.031 + 0.01 * Math.sin(t),
            z + (Math.floor(t / 3) - 1) * 0.092,
            0.117,
            0.079,
            0.122,
            [0x859733, 0xdb502b, 0xffd879, 0x742f22, 0xa8c665][(i + k + j + 5) % 5],
          )
      }
  }
  f.till(1.48, -1.09)
  frame(1.48, -1.09).foot(1.05, 0.76)
  box(1.48, 0.5, -1.09, 1.05, 1, 0.76, wood)
  const back = frame(3.39, -4.67, -Q)
  back.box(0, 0.47, 0, 6.85, 0.94, 0.78, wood)
  back.put('metal', 0, 0.975, 0, 6.88, 0.063, 0.86, steel)
  back.put('menu', 0, 2.21, 0.408, 6.53, 0.86, 0.043, cream)
  cooler(f, -0.94, -7.55, 0, 1.61)
  for (let i = 0; i < 4; i++) put('light', 1.42, 3.052, -1.61 - i * 1.95, 1.13, 0.025, 0.61, cream)
}
function pantry(f) {
  const { frame, box } = f
  brick(frame(0, -10.65), 8, 3.05)
  for (const s of S) {
    const g = frame(3.74 * s, -4.86, -Q * s)
    g.foot(7.61, 0.59)
    merch(g, 7.61, 39, 5, s < 0)
    for (let j = 0; j < 6; j++) g.put('board', 0, 0.111 + j * 0.353, 0.21, 7.65, 0.075, 0.11, wood)
    for (let i = -2; i <= 2; i++) g.put('board', i * 1.89, 1.15, 0, 0.118, 2.3, 0.56, wood)
  }
  for (let j = 0; j < 2; j++) table(f, -1.87, -2.16 - j * 2.57, Q)
  const island = frame(0.26, -5.12)
  island.foot(1.58, 1.01)
  island.box(0, 0.44, 0, 1.58, 0.88, 1, wood)
  for (let i = -3; i <= 3; i++)
    for (let j = 0; j < 3; j++)
      island.put('tube', i * 0.208, 1.013, j * 0.32 - 0.321, 0.156, 0.26, 0.156, j % 2 ? 0x88411d : 0xf2d1a2)
  cooler(f, 2.18, -10.26, 0, 2.72)
  merch(frame(-1.56, -10.34), 4.21, 25, 5, true)
  frame(-1.74, -8.46).foot(3.96, 0.91)
  box(-1.74, 0.51, -8.46, 3.96, 1.02, 0.9, wood)
  f.till(-0.53, -8.46)
  for (let i = 0; i < 18; i++) f.put('glass', -3.41 + i * 0.151, 2.021, -8.46, 0.112, 0.189, 0.112, 0xb9cac9)
}
function goods(f) {
  for (const s of S) {
    cooler(f, 3.53 * s, -8.19, 0, 6.67)
    for (const x of [1.71, 4.76]) {
      for (const side of S) {
        const g = f.frame(s * x + side * 0.26, -4.17, side * Q)
        merch(g, 3.67, 18, 5, x > 3)
        g.foot(3.67, 0.53)
        for (let i = 0; i < 12; i++)
          for (let j = 0; j < 5; j++)
            g.box((i - 5.5) * 0.298, 0.141 + j * 0.349, 0.264, 0.108, 0.064, 0.012, 0xace146)
      }
    }
    const r = f.frame(3.38 * s, -1.27)
    r.foot(0.64, 0.64)
    r.put('tube', 0, 0.85, 0, 0.57, 1.7, 0.57, wood)
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 7; j++) {
        const a = (i * Math.PI) / 4
        r.box(
          0.296 * Math.sin(a),
          0.468 + j * 0.158,
          0.296 * Math.cos(a),
          0.178,
          0.081,
          0.028,
          j % 2 ? 0x242a32 : 0x392d25,
          0,
          0,
          a,
        )
      }
  }
  f.box(-5.88, 0.485, -1.14, 2.31, 0.97, 0.84, wood)
  f.frame(-5.88, -1.14).foot(2.31, 0.84)
  f.till(-5.88, -1.14)
}
export const kaioluRooms = { [alle]: pantry, [whalers]: goods, [subway]: sandwiches }

// Surfjack events packet, p.16. In the 624 px plan, Lewers is right.
// X = .072 (282 - v), Z = .072 (u - 497); approximate scale from the loungers.
export function swimClub(f) {
  const { box, put, frame, bounce } = f
  put('floor', 0, -0.049, -16.7, 36.7, 0.098, 33.5, 0xb6a693)
  put('sky', 0, 29, -16.7, 36.8, 0.1, 33.7, cream)
  box(10.35, 2.92, -10.05, 15.95, 0.16, 20.1, 0xf7eee3)
  box(-8, 2.92, -2.45, 20.9, 0.16, 4.9, cream)
  for (const s of S) {
    const width = 16.74 - 6.6 * s
    box(6.6 + s * (1.56 + width / 2), 1.43, 0, width, 2.86, 0.1, wood)
  }
  function block(x, z, w, d, c, h = 2.88) {
    frame(x, z).foot(w, d)
    box(x, h / 2, z, w, h, d, c)
  }
  block(10.32, -26.74, 15.97, 13.39, 0x684432)
  block(17.84, -10, 0.93, 20.1, 0x694333)
  block(-15.84, -16.7, 5, 33.4, 0x7e654c)
  block(-5.51, -30.35, 15.74, 6.1, 0x9a7651)
  block(0.22, -23.49, 4.32, 7.94, cream)
  block(-5.67, -2.45, 8.88, 1.04, wood, 1.09)
  for (const [x, z, a, n] of [
    [2.48, -10, Q, 6],
    [-13.39, -13.76, Q, 8],
    [-5.43, -27.31, 0, 5],
    [2, 0.01, Math.PI, 10],
    [10.49, -20, 0, 5],
  ]) {
    const g = frame(x, z, x === 2.48 ? -Q : a)
    for (let j = 0; j < 8; j++) {
      const y = 3 + j * 3.08
      g.box(0, y, -0.95, n * 3.39, 0.17, 2.78, cream)
      g.box(0, y + 1.54, -2.26, n * 3.39, 3.08, 0.17, 0xddd6c9)
      g.box(0, y + 1.06, 0.31, n * 3.39, 0.075, 0.096, iron)
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5 - n / 2) * 3.39
        g.box(t, y + 1.33, -2.15, 2.74, 2.53, 0.11, 0x283845)
        g.box(t, y + 1.33, -2.066, 0.052, 2.53, 0.072, steel)
        if ((i * 7 + j * 3) % 5 === 2) g.put('light', t - 0.68, y + 1.33, -2.083, 1.29, 2.36, 0.038, 0xffc27a)
        for (let k = -6; k <= 6; k++) g.box(t + k * 0.26, y + 0.55, 0.31, 0.028, 1.04, 0.039, iron)
      }
    }
  }
  // Shaded shopfront and service counter across the swimming court.
  for (let j = 0; j < 6; j++) {
    const g = frame(-13.294, -4.64 - j * 3.19, Q)
    g.box(0, 1.46, 0, 3.14, 2.69, 0.083, 0x293734)
    g.put('glass', 0, 1.46, 0.063, 3.09, 2.63, 0.019, 0x6c9096)
    for (const k of [-1, 0, 1]) g.box(1.555 * k, 1.46, 0.118, 0.086, 2.78, 0.099, cream)
    g.box(0, 2.79, 0.961, 3.2, 0.129, 2.19, 0x45443e, 0, 0.123)
    g.put('spot', 0, 2.568, 1.38, 0.128, 0.052, 0.128, cream)
    g.box(0, 0.281, 0.478, 2.76, 0.562, 0.68, wood)
    frame(-12.82, -4.64 - j * 3.19).foot(0.68, 2.76)
    for (let k = 0; k < 22; k++)
      g.put(
        'oval',
        1.18 * Math.sin(8 * k),
        0.783 + 0.147 * Math.cos(k),
        0.58 + 0.173 * Math.sin(k),
        0.24,
        0.844,
        0.091,
        k % 2 ? 0x3d5934 : 0x6e853b,
        k * 0.72,
        0.313,
      )
  }
  for (let j = 0; j < 7; j++) {
    const g = frame(3.88 + j * 2.04, -19.96)
    g.box(0, 1.49, 0, 2.01, 2.84, 0.09, 0x362e2b)
    for (let i = 0; i < 6; i++) g.box(0, 0.46 + i * 0.373, 0.104, 2, 0.052, 0.37, wood)
    for (let k = 0; k < 12; k++)
      for (let i = 0; i < 4; i++) {
        const x = -0.918 + k * 0.165,
          y = 0.497 + i * 0.373
        g.put('tube', x, y + 0.111, 0.14, 0.101, 0.221, 0.101, [0x754224, 0x385034, 0x66413c][(k + i) % 3])
        g.put('tube', x, y + 0.257, 0.14, 0.045, 0.103, 0.045, 0x503523)
        g.put('tube', x, y + 0.108, 0.14, 0.104, 0.077, 0.104, cream)
      }
  }
  for (let i = 0; i < 5; i++) {
    const z = -2 - i * 4.34
    put('tube', 2.52, 1.46, z, 0.235, 2.92, 0.235, cream)
    frame(2.52, z).foot(0.24, 0.24)
    table(f, 3.92, z)
  }
  for (let i = 0; i < 7; i++) {
    table(f, 15.78, -1.94 - i * 2.61)
    box(16.8, 0.46, -1.94 - i * 2.61, 1, 0.91, 2.58, 0x315853)
    for (let k = 0; k < 5; k++) box(16.76, 0.8, -2.98 - i * 2.61 + k * 0.52, 0.67, 1.13, 0.507, 0x557f73)
  }
  for (let i = 0; i < 4; i++) {
    const x = 9 + (i % 2) * 3.1,
      z = -2.28 - 4 * Math.floor(i / 2)
    table(f, x, z)
    for (let k = -4; k <= 4; k++) {
      const a = k * 0.35
      box(x + 1.16 * Math.cos(a), 0.57, z + 1.16 * Math.sin(a), 0.23, 1.14, 0.424, 0x457069, 0, 0, -a)
      frame(x + 1.16 * Math.cos(a), z + 1.16 * Math.sin(a)).foot(0.26, 0.4)
    }
  }
  block(10.65, -13.8, 1.58, 2.96, wood, 1.34)
  for (let i = -4; i <= 4; i++)
    for (const x of [10.06, 11.24]) {
      put('tube', x, 1.488, -13.8 + i * 0.29, 0.119, 0.297, 0.119, i % 2 ? 0x5d3626 : 0x37503e)
      put('tube', x, 1.677, -13.8 + i * 0.29, 0.058, 0.098, 0.058, iron)
      put('tube', x, 1.48, -13.8 + i * 0.29, 0.122, 0.107, 0.122, cream)
    }
  for (const s of S) {
    for (const [x, z, a, w] of [
      [10.65 + s * 2.02, -13.8, s * Q, 6.15],
      [10.65, -13.8 + s * 2.73, s < 0 ? Math.PI : 0, 3.38],
    ]) {
      const g = frame(x, z, a)
      if (a === 0) continue
      g.foot(w, 0.71)
      g.box(0, 0.54, 0, w, 1.08, 0.69, cream)
      g.put('board', 0, 1.117, 0, w + 0.04, 0.095, 0.852, wood)
      for (let i = 0; i < Math.floor(w / 0.146); i++)
        for (let j = 0; j < 7; j++)
          g.box(
            i * 0.146 + 0.073 - w / 2,
            0.08 + j * 0.15,
            0.35,
            0.141,
            0.144,
            0.024,
            (i + j) % 3 ? 0x428781 : 0x7ab4a7,
          )
      for (let i = 0; i < Math.floor(w / 0.76); i++) {
        const t = i * 0.76 + 0.42 - w / 2
        g.put('tube', t, 0.72, 0.813, 0.391, 0.099, 0.391, wood)
        g.put('tube', t, 0.35, 0.813, 0.091, 0.72, 0.091, iron)
        frame(x + Math.cos(a) * t + 0.813 * Math.sin(a), z - Math.sin(a) * t + 0.813 * Math.cos(a)).foot(
          0.39,
          0.39,
        )
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = 5.61 + (i % 3) * 4.97,
      z = i < 3 ? -6.32 : -13.51
    put('tube', x, 2.63, z, 0.023, 0.54, 0.023, iron)
    put('oval', x, 2.29, z, 0.461, 0.414, 0.461, 0xc78842)
    put('spot', x, 2.1, z, 0.217, 0.05, 0.217, cream)
  }
  for (const x of [5.37, 12.16]) for (const z of [-4.63, -14.36]) bounce(x, 2.13, z, 0.86)
  put('swimWater', -5.98, 0.009, -13.17, 8.52, 0.018, 13.16, 0x143981)
  for (let i = -16; i <= 16; i++)
    frame(-5.98, -13.17 + i * 0.393).foot(8.48 * Math.sqrt(1 - ((i * 0.393) / 6.56) ** 2), 0.406)
  for (let i = 0; i < 100; i++) {
    const a = (i * Math.PI) / 50,
      x = 4.29 * Math.cos(a),
      z = 6.61 * Math.sin(a)
    box(
      x - 5.98,
      0.018,
      z - 13.17,
      0.17,
      0.043,
      0.44,
      cream,
      0,
      0,
      Math.atan2(-4.29 * Math.sin(a), 6.61 * Math.cos(a)),
    )
  }
  for (let j = 0; j < 4; j++)
    put('tube', -5.98, 0.029 + j * 0.019, -7.08, 0.52 * (4 - j), 0.039, 0.52 * (4 - j), 0x92bcce)
  for (let j = -3; j <= 3; j++) {
    const a = j * 0.286,
      x = -5.98 + 5.61 * Math.cos(a),
      z = -13.17 + 7.78 * Math.sin(a)
    const g = frame(x, z, -Q - a)
    g.foot(0.776, 1.91)
    g.box(0, 0.264, 0, 0.807, 0.127, 1.98, cream)
    g.box(0, 0.479, -0.706, 0.799, 0.14, 0.748, 0xfff9ec, 0, 0.57)
    for (const s of S) g.box(0, 0.133, 0.77 * s, 0.76, 0.231, 0.058, steel)
  }
  for (let j = 0; j < 3; j++) {
    const x = -10.96 + j * 3.36
    block(x, -24.84, 2.85, 1.48, cream, 0.48)
    box(x, 2.34, -24.84, 3.01, 0.14, 2.39, cream)
    for (const s of S) {
      box(x + s * 1.39, 1.19, -24.84, 0.118, 2.32, 2.14, cream)
      box(x + s * 0.62, 0.716, -25.25, 1.11, 0.55, 0.31, 0x387471)
    }
  }
}
export function letteringInside(ctx, name) {
  if (name !== mahina && name !== subway) return
  ctx.save()
  ctx.fillStyle = name === mahina ? 'black' : '#165c36'
  ctx.fillRect(0, 96, 512, 160)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (name === mahina) {
    ctx.font = 'italic bold 52px cursive'
    ctx.fillStyle = 'white'
    for (const [i, t] of ['Wish', 'You Were', 'Here!'].entries()) ctx.fillText(t, 256, 123 + i * 49, 444)
  } else {
    for (const [i, t] of ['CLASSICS', 'FRESH FIT', 'SIGNATURE', 'SALADS', 'DRINKS'].entries()) {
      ctx.fillStyle = i % 2 ? '#33854d' : '#277343'
      ctx.fillRect(i * 102 + 2, 99, 99, 154)
      ctx.font = 'bold 15px Arial'
      ctx.fillStyle = '#ffe878'
      ctx.fillText(t, i * 102 + 51, 119, 93)
      ctx.fillStyle = '#fff3d6'
      ctx.font = '11px Arial'
      for (let j = 0; j < 6; j++) {
        const x = i * 102 + 12,
          y = 143 + j * 19
        ctx.fillRect(x, y, 38 + ((j * 7 + i * 17) % 28), 2)
        ctx.fillRect(x + 72, y, 9, 2)
        ctx.fillRect(x, y + 5, 19 + ((j * 11 + i * 9) % 35), 1)
      }
    }
  }
  ctx.restore()
}
