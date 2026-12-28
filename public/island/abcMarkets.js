import { cornerFront, cornerInterior, marketSign, hyattMarket as tower } from './hyattCorner.js'
// Google Maps visitor photographs for Lemon Rd #35, Koa Ave #52 and
// Hyatt #136 (#17). The aisle pitches and back-room boundaries are inferred.
import { cooler, shelf } from './central.js'
const lemon = 'ABC Stores 35',
  koa = 'ABC Stores 52'
export function marketBranch(x, z) {
  for (const [a, b, key] of [
    [170.35, 26.49, tower],
    [505.85, 444, lemon],
    [290.45, 103.03, koa],
  ])
    if (Math.hypot(x - a, z - b) < 1) return key
}
// OSM 49428682, edge (266,110.2) to (276.1,121.2), facing Koa.
export function koaFrame(work) {
  return work.frame(271.05, 115.7, Math.atan2(-11, 10.1))
}
export const marketFinishes = {
  [tower]: [0xf0dfbb, 0xf6edd7, 0xcdb69f, 0.44, 1],
  [lemon]: [0xf4e7ce, 0xfffcf6, 0xe2d9c8, 0.16, 1],
  [koa]: [0xe0cead, 0xfffcf6, 0xdbc9ae, 0.22, 1],
}
export const marketViews = {
  [tower]: {
    kaiulani: ['카이울라니 맞은편 입구', 8.36, -5.18, -0.81, -0.102],
    entry: ['코아 애비뉴 입구', -1.23, -0.48, 0.21, -0.114],
    shirts: ['알로하 셔츠', 1.5, -3.73, 1.63, -0.163],
    nuts: ['견과류 디스펜서', -1.78, -5.17, -1.61, -0.15],
    chilled: ['음료 냉장고', 1.42, -10.95, -0.31, -0.11],
    glass: ['하얏트 쪽 유리', 3.16, -1.27, Math.PI, 0.006],
  },
  [lemon]: {
    entry: ['레몬 로드 입구', -2.47, -0.56, 0.23, -0.084],
    counter: ['계산대와 거리', -2.47, -3.84, 2.53, -0.195],
    aisle: ['중앙 통로', 0, -4.13, 0, -0.107],
    chilled: ['샌드위치 진열대', 2.41, -13.37, 0.56, -0.18],
    glass: ['창가와 계산대', 2.74, -3.35, 2.96, -0.084],
  },
  [koa]: {
    entry: ['코아 애비뉴 입구', 0.29, -0.57, 0.086, -0.134],
    shades: ['선글라스 회전대', -0.16, -2.24, -0.5, -0.21],
    shirts: ['키즈 알로하 셔츠', 4.73, -5.26, 1.66, -0.195],
    snacks: ['간식 진열대', 0, -9.83, -1.16, -0.136],
    chilled: ['음료와 주스', 0, -15.68, 0.13, -0.162],
    glass: ['코아 애비뉴 쇼윈도', -3.35, -2.71, -2.96, -0.06],
  },
}
const navy = 0x203862,
  cream = 0xf8edd9,
  oak = 0xb38250,
  dark = 0x302921,
  white = 0xfffaf0,
  R = Math.PI / 2
// Distinct openings. The glass runs stop at each open shutter.
const doors = { [tower]: [8.85, 0, 2.84], [lemon]: [13.01, -1.89, 2.71], [koa]: [13.94, 1.59, 2.81] }
export function marketFront(f, name, width, height) {
  const [w, x, r] = doors[name],
    h = height - 0.99,
    y = 2.235 + h / 2,
    top = height + 2
  const isKoa = name === koa,
    isTower = name === tower
  const face = isKoa ? 0.93 : 0.31
  const g = f.sub(0, face)
  const panes = []
  for (const s of [-1, 1]) {
    const end = (w * s) / 2,
      edge = x + s * r
    const count = Math.ceil(Math.abs(end - edge) / 1.58),
      step = (end - edge) / count
    for (let i = 0; i < count; i++) {
      panes.push([edge + step * (i + 0.5), 0, 0.096, Math.abs(step) - 0.053, h])
      g.box(edge + step * i, y, 0.112, 0.061, h, 0.103, dark)
    }
    g.solid('plaster', end, y, 0.02, 0.2, h, 0.38, cream)
    g.box((end + edge) / 2, 2.44, 0.11, Math.abs(end - edge), 0.396, 0.17, oak)
  }
  g.room(0, y, 0, w, h, name, 5, panes, [x, r, 0.043, 0])
  g.box(0, 2.115, 0, width, 0.232, 1.93, 0xc6ac91)
  g.box(x, 2.244, 0.41, 2.14, 0.018, 0.764, dark)
  g.solid('plaster', 0, top - 0.387, 0.13, width, 0.803, 0.81, cream)
  g.box(0, top + 0.021, 0.428, width, 0.089, 0.48, isTower ? oak : navy)
  const bg = isTower ? '#382920' : '#173564'
  if (isTower) {
    cornerFront(g, h)
    g.box(0, top - 0.422, 0.57, 6.18, 0.594, 0.18, dark)
    g.sign(0, top - 0.423, 0.67, 2.37, 0.29, 'ABC Store', bg, '#ffe5ad')
    for (const s of [-1, 1]) {
      marketSign(g, s * 3.83, top - 0.39, 0.55)
      g.plant(s * 3.9, 2.23, 0.99, 1.49, s, true)
    }
    // Brick paving follows a shallow arc around the corner.
    for (let i = -12; i <= 12; i++) {
      const depth = 2.65 - i * i * 0.0086
      g.box(i * 0.348, 2.231, depth / 2, 0.347, 0.028, depth, 0x9d6347)
      for (let j = 0; j < 3; j++)
        g.box(i * 0.348, 2.22 - j * 0.011, depth + 0.208 * j, 0.345, 0.035, 0.204, 0x663b2d)
    }
    for (const z of [0.71, 2.78]) g.pole(-2.47, 2.65, z, 0.041, 0.85, dark)
    g.beam([-2.47, 3.1, 0.69], [-2.47, 3.07, 2.91], 0.041, dark)
    for (let i = -2; i <= 2; i++) g.solid('glow', i * 1.22, top - 0.791, 0.39, 0.166, 0.034, 0.167, 0xffdb93)
  } else {
    const z = isKoa ? 0.583 : 0.964
    g.box(x, top - 0.46, z, 4.32, 0.655, 0.266, navy)
    g.sign(x, top - 0.46, z + 0.143, 4.22, 0.585, 'ABC STORES', bg, '#fffdf1', 'bold SIZE Arial')
    if (isKoa) {
      // Hipped eaves and rendered side walls run parallel to Uluniu.
      g.solid('plaster', 0, 7.01, -0.21, width, 1.91, 0.69, 0xddc8a2)
      g.box(0, 7.97, -11.24, 17.1, 0.19, 26.47, 0x453427)
      g.box(0, 8.08, -11.24, 17.22, 0.114, 26.62, 0x27292a)
      g.box(0, 8.16, -11.24, 14.5, 0.094, 23.51, 0x958576)
      for (const s of both) {
        g.solid('plaster', s * 7.346, 5.03, -11.81, 0.322, 5.88, 23.86, 0xddc8a2)
        g.box(s * 7.363, 4.14, -0.36, 0.45, 4.16, 1.04, 0xddc8a2)
        g.box(s * 7.53, 6.87, -11.86, 0.07, 0.118, 23.81, oak)
        for (let j = 0; j < 24; j++) g.box(s * 7.77, 7.72, -j, 1.46, 0.17, 0.11, 0x453427, 0, 0.25 * s)
        for (let j = 0; j < 5; j++) {
          g.box(s * 7.52, 4.34, -1.6 - j * 5.19, 0.28, 4.23, 0.475, 0xc6ad82)
          g.box(s * 7.68, 4.34, -1.6 - j * 5.19, 0.08, 3.92, 0.224, 0x745038)
        }
      }
      for (let i = -7; i <= 7; i++) g.box(i, 7.68, 0.378, 0.112, 0.183, 1.83, dark, -0.24)
      g.solid('plaster', 0, 5.011, -23.62, 14.91, 5.86, 0.28, 0xd8c398)
      g.box(1.59, 7.04, 0.182, 0.511, 0.635, 0.109, navy)
      g.sign(1.59, 7.04, 0.244, 0.454, 0.221, 'ABC', bg, '#dfd3aa')
      for (const u of [-5.74, -4.89, -4.04]) {
        g.box(u, 3.34, 0.177, 0.827, 1.691, 0.079, 0x312d27)
        g.sign(
          u,
          3.34,
          0.225,
          0.774,
          0.42,
          u === -4.89 ? 'KONA' : 'ALOHA',
          u === -4.89 ? '#245545' : '#75452e',
        )
      }
      for (const [cx, len] of [
        [-4.78, 3.21],
        [1.59, 7.24],
      ]) {
        g.box(cx, 6.19, 0.818, len, 0.146, 1.59, dark, 0.387)
        for (let j = 0; j < len / 0.16; j++)
          g.box(cx - len / 2 + j * 0.16, 6.279, 0.818, 0.051, 0.103, 1.603, 0x615a49, 0.387)
      }
      for (const u of [-6.75, -2.57, 5.94]) {
        g.solid('plaster', u, 4.598, 0.19, 0.72, 4.72, 0.49, 0xd6be94)
        g.box(u, 3.87, 0.449, 0.478, 3.21, 0.036, 0x77563b)
      }
    } else {
      g.box(0, 6.18, 0.755, width, 0.194, 1.712, cream)
      g.box(0, 6.25, 1.616, width, 0.155, 0.07, navy)
      for (let i = -4; i <= 4; i++) g.box(1.37 * i, 6.073, 1.194, 0.32, 0.028, 0.332, dark)
      for (const s of [-1, 1]) g.box(x + s * 1.71, 5.98, z, 0.045, 0.34, 0.045, dark)
    }
  }
}
const both = [-1, 1]
export function shirts(g, len, child = false) {
  g.foot(len, 0.696)
  const y = child ? 1.36 : 1.63
  for (const s of both) {
    g.box(s * (len / 2 - 0.043), y / 2, 0, 0.041, y, 0.041, dark)
    g.box(s * (len / 2 - 0.043), 0.07, 0, 0.067, 0.069, 0.633, dark)
  }
  g.put('metal', 0, y, 0, len, 0.044, 0.045, dark)
  const n = Math.floor(len / 0.166)
  for (let i = 0; i < n; i++) {
    const x = len * ((i + 0.5) / n - 0.5),
      c = [navy, 0x305f59, 0xa8402e, 0xf2e9cd, 0x597d99][Math.floor(i / 3) % 5]
    g.box(x, y - 0.079, 0, 0.015, 0.157, 0.015, oak)
    const a = i === n - 1 ? 0.53 : 0.21
    g.put('aloha', x, y - (child ? 0.412 : 0.504), 0, 0.113, child ? 0.521 : 0.711, 0.447, c, 0, 0, a)
    for (const s of both)
      g.put('aloha', x + s * a * 0.22, y - 0.288, s * 0.232, 0.123, 0.233, 0.18, c, 0, s * 0.43, a)
  }
}
function shades(g) {
  g.foot(0.77, 0.77)
  g.put('tube', 0, 0.091, 0, 0.75, 0.15, 0.75, dark)
  g.put('board', 0, 0.955, 0, 0.464, 1.64, 0.464, oak)
  for (const s of both)
    for (let j = 0; j < 11; j++) {
      const y = 0.32 + j * 0.132
      for (const x of [-0.106, 0.106]) {
        g.box(x, y, s * 0.25, 0.177, 0.017, 0.052, dark)
        for (const t of both)
          g.put('oval', x + t * 0.043, y, s * 0.279, 0.076, 0.051, 0.023, j % 3 ? 0x262331 : 0x286780)
      }
    }
  g.put('logo', 0, 1.81, 0, 0.604, 0.146, 0.189, white)
}
function chilledFood(f, x, z, len) {
  const g = f.frame(x, z)
  g.foot(len, 1.07)
  g.put('metal', 0, 0.85, -0.424, len, 1.69, 0.15, 0x626460)
  g.box(0, 0.23, 0, len, 0.462, 1.04, dark)
  for (let i = 0; i < 4; i++) {
    const y = 0.473 + i * 0.354,
      front = 0.47 - i * 0.084
    g.put('metal', 0, y, 0, len, 0.037, front * 2, 0xb5b8b3)
    g.put('light', 0, y + 0.031, front, len, 0.021, 0.026, cream)
    for (let j = 0; j < 13; j++) {
      const u = len * ((j + 0.5) / 13 - 0.5),
        v = front - 0.158
      g.box(u, y + 0.057, v, 0.226, 0.079, 0.26, dark)
      for (let l = 0; l < 3; l++)
        g.box(
          u,
          y + 0.103 + l * 0.036,
          v,
          0.207,
          0.035,
          0.232,
          l === 1 ? [0x568439, 0xef925b, 0x975634][j % 3] : 0xffe8be,
        )
      g.put('glass', u, y + 0.137, v, 0.228, 0.132, 0.264, white)
      g.box(u, y + 0.139, v + 0.137, 0.077, 0.103, 0.011, cream)
    }
  }
}
function dispensers(f) {
  const g = f.frame(-3.97, -6.33, R)
  g.foot(3.88, 0.81)
  g.put('board', 0, 0.48, 0, 3.88, 0.96, 0.811, oak)
  for (let j = 0; j < 11; j++) {
    const u = (j - 5) * 0.342
    g.put('glass', u, 1.664, 0, 0.329, 1.24, 0.418, white)
    g.box(u, 1.676, 0, 0.299, 0.922 - (j % 3) * 0.13, 0.32, [0xc39758, 0x9f622a, 0x78392a][j % 3])
    for (let k = 0; k < 48; k++) {
      const x = u + 0.045 * ((k % 6) - 2.5) + 0.006 * Math.sin(k * 14)
      g.put(
        'gem',
        x,
        1.618 + Math.floor(k / 6) * 0.051,
        0.162,
        0.047,
        0.058,
        0.046,
        [0xb76b37, 0xe4b167, 0x74402c][(k + j * j) % 3],
      )
    }
    for (const y of [1.16, 2.262]) g.box(u, y, 0, 0.343, 0.129, 0.45, dark)
    g.box(u, 1.52, 0.224, 0.194, 0.114, 0.017, white)
    g.put('metal', u, 1.192, 0.296, 0.114, 0.05, 0.211, 0x989696)
  }
}
export function furnishMarket(name, f) {
  const { frame, h, W, B, rack, desk, bounce } = f
  const { box, put } = frame()
  const [w, x, r] = doors[name]
  const strip = name !== lemon
  if (name === lemon) {
    // Suspended square light grid and the dark aisle headers above the coolers.
    for (let i = -6; i <= 6; i++) box(i, h - 0.012, B / 2, 0.015, 0.027, -B, 0x887f72)
    for (let j = 1; j <= 17; j++) box(0, h - 0.012, -j, w, 0.027, 0.014, 0x887f72)
    for (const u of [-3.44, -1.45, 0.54]) put('menu', u, 2.596, B + 0.429, 1.81, 0.637, 0.089, white)
  } else if (name === tower) {
    put('menu', 0.19, 2.408, -2.35, 2.15, 0.627, 0.111, white)
    for (const s of both) box(0.19 + s * 0.936, (h + 2.64) / 2, -2.35, 0.028, h - 2.64, 0.038, dark)
  } else {
    for (const z of [-3.55, -9.27, -15.04]) box(0, h - 0.127, z, w, 0.266, 0.213, cream)
    put('menu', 0, 2.562, B + 0.411, 2.33, 0.672, 0.136, white)
  }
  for (const s of both) {
    const edge = x + s * r,
      end = (s * w) / 2,
      step = (end - edge) / Math.ceil(Math.abs(end - edge) / 1.58)
    for (let i = 0; i < Math.ceil(Math.abs(end - edge) / 1.58); i++)
      box(edge + i * step, h / 2, 0, 0.063, h, 0.084, dark)
    box((edge + end) / 2, 0.204, -0.038, Math.abs(end - edge), 0.41, 0.081, oak)
  }
  for (let u = -Math.floor(W / 2); u <= Math.floor(W / 2); u++) {
    for (let j = 0.94; j < -B; j += 2.18) {
      box(u * 2, h - 0.028, -j, strip ? 0.24 : 0.966, 0.061, 1.39, 0xc1bcae)
      put('light', u * 2, h - 0.067, -j, strip ? 0.151 : 0.892, 0.021, strip ? 1.31 : 0.92, white)
    }
  }
  function checkout(u, v, len) {
    desk(u, v, len, oak)
    box(u, 0.99, v, len + 0.045, 0.05, 0.913, 0x4c3831)
    for (const s of both) {
      put('logo', u, 0.601, v + s * 0.43, 1.01, 0.298, 0.018, white, 0, 0, s === 1 ? 0 : Math.PI)
      box(u + s * len * 0.316, 1.142, v, 0.407, 0.247, 0.329, 0x694427)
      for (let j = 0; j < 6; j++)
        put(
          'stock',
          u + s * len * 0.316 + 0.111 * ((j % 3) - 1),
          1.307,
          v + (j < 3 ? 0.073 : -0.073),
          0.091,
          0.22,
          0.098,
          j % 2 ? 0xf1aa36 : 0xcb5140,
        )
    }
    bounce(u, h - 0.25, v, 0.85)
  }
  function run(u, v, len, seed) {
    shelf(f, u, v, R, len, 4, seed, true)
    const g = frame(u, v + len / 2 + 0.226)
    rack(g, 0.787, 3, 'market')
  }
  if (name === tower) {
    cornerInterior(f, shirts)
    checkout(0.19, -2.34, 1.864)
    shirts(frame(3.28, -3.61, R), 2.39)
    dispensers(f)
    cooler(f, 0, B + 0.49, 0, 6.37, 7)
    for (const u of [-2.89, 0, 2.83]) run(u, -8.36, 3.65, Math.round(u + 3))
    rack(frame(-4.14, -2.17, R), 3.39, 5, 'market')

    chilledFood(f, -1.94, -10.976, 3.16)
  } else if (name === lemon) {
    checkout(-0.649, -1.38, 2.01)
    shirts(frame(1.33, -1.51), 1.52)
    for (let j = 0; j < 4; j++)
      put(
        'floatRing',
        -5.48,
        0.18 + j * 0.293,
        -1.14,
        1.16,
        1.16,
        1.16,
        [0xedc696, 0xd87b88, 0x85b9dd, 0xdec46a][j],
        0,
        R,
      )
    frame(-5.48, -1.14).foot(1.31, 1.31)
    shades(frame(4.63, -2.26))
    for (const u of [-4.08, -1.42, 1.42, 4.08]) {
      run(u, -6.25, 3.45, Math.round(u + 5))
      run(u, -11.43, 3.7, Math.round(u + 6))
    }
    for (const s of both)
      for (const z of [-5.144, -11.623]) rack(frame(s * (W - 0.273), z, -s * R), 6.27, 5, 'market')
    cooler(f, -2.28, B + 0.5, 0, 7.13, 8)
    chilledFood(f, 3.76, B + 0.65, 3.93)
  } else {
    checkout(2.23, -2.03, 1.96)
    shades(frame(-1.1, -4.19, 0.34))
    shirts(frame(5.92, -5.4, R), 3.19, true)
    for (let j = 0; j < 3; j++) rack(frame(-6.67, -4.74 - j * 4.962, R), 4.813, 5, 'market')
    for (const u of [-4.84, -1.67, 1.67, 4.84]) run(u, -10.827, 6.11, Math.round(u + 5))
    run(-4.81, -4.175, 2.77, 4)
    cooler(f, 0, B + 0.51, 0, 7.34, 8)
    for (const s of both) rack(frame(s * 5.277, B + 0.32), 2.89, 5, 'market')
    shelf(f, 6.68, -11.44, -R, 7.12, 6, 2)
  }
}
