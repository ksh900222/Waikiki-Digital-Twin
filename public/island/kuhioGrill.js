// 2476 Kalakaua Ave. The short edge of OSM 49428641 faces Kuhio Beach.
// April–July 2026 visitor photos show the offset entry, covered seating,
// timber ceiling, kiosks and service line. Back of house is estimated.
export const beachGrill = "McDonald's"
const bearing = Math.atan2(-10.8, 7.1)
const c = Math.cos(bearing),
  s = Math.sin(bearing),
  R = Math.PI / 2
export const grillDepth = 15.84,
  grillWidth = 11.58
const W = grillWidth / 2
export function sitePoint(x, z) {
  return [288.05 + x * c + z * s, 266.1 - x * s + z * c]
}
const [sx, sz] = sitePoint(W, -grillDepth / 2)
export const grillEdge = [sx, 2.235, sz, c, -s]
export const grillViews = {
  entry: ['해변 쪽 출입구', 1.35, -0.56, -0.065, -0.092],
  order: ['주문 키오스크와 카운터', 1.49, -5.93, -0.18, -0.08],
  kiosk: ['셀프 주문 화면', 0.48, -5.91, -0.49, -0.19],
  pickup: ['수령대와 음료 기기', 0.41, -9.889, 0.28, 0.023],
  window: ['쿠히오 비치 쪽 창가석', -2.813, -3.18, 2.693, -0.197],
  corner: ['옆길 창가와 목재 기둥', 2.34, -8.82, 2.66, -0.129],
  glass: ['테라스와 해변 방향', 1.31, -3.37, 3.086, -0.045],
}
const stone = 0xe3c397,
  dark = 0x302925,
  steel = 0xbabdb4,
  white = 0xfff9ec,
  oak = 0xb98756,
  red = 0xaa3a28,
  gold = 0xfcc538
const sides = [-1, 1]
function railing(g, width) {
  const count = Math.round(width / 1.27)
  for (const y of [2.362, 3.162]) g.box(0, y, 0, width, 0.065, 0.072, white)
  for (let i = 0; i < count; i++) {
    const p = g.sub(((i + 0.5) / count - 0.5) * width, 0)
    p.block(0, 0, (width / count) * 0.51)
    for (const t of [-2, -1, 0, 1, 2]) {
      const u = ((t * width) / count) * 0.235
      p.beam([0, 2.375, 0], [u * 0.38, 2.889, 0], 0.031, white)
      p.beam([u * 0.38, 2.889, 0], [u, 3.151, 0], 0.031, white)
    }
  }
}
function patio(g) {
  g.pole(0, 2.619, 0, 0.088, 0.751, steel)
  g.box(0, 3.01, 0, 0.711, 0.059, 0.682, white)
  g.block(0, 0, 0.553)
  for (const t of sides) {
    const p = g.sub(t * 0.585, 0)
    p.pole(0, 2.48, 0, 0.069, 0.438, dark)
    p.box(0, 2.706, 0, 0.406, 0.064, 0.422, oak)
    p.box(t * 0.199, 2.902, 0, 0.048, 0.416, 0.422, oak)
    p.block(0, 0, 0.28)
  }
}
export function kuhioBeachShop(work) {
  const f = work.frame(...sitePoint(0, 0), bearing)
  const h = 3.11,
    y = 2.235 + h / 2
  // Shared room for both storefront projections. The four glass runs
  // leave the centre of the sliding pair clear.
  const span = 10.84,
    door = 1.35
  f.room(
    0,
    y,
    0,
    span,
    h,
    beachGrill,
    3,
    [
      [-2.55, 0, 0.085, 5.74, h],
      [4.03, 0, 0.085, 2.78, h],
      [1.39, 1.22, 0.085, 2.54, 0.67],
    ],
    [door, 1.03, 0.044, 0],
  )
  const street = f.sub(W, -grillDepth / 2, R)
  street.room(0, y, 0, 10.6, h, { main: beachGrill }, 3, 0.084)
  // A narrow return, service block and side glazing close the other faces.
  f.solid('plaster', -W, y, -12.98, 0.31, h, 26.21, stone)
  f.solid('plaster', W, y, -1.296, 0.33, h, 2.65, stone)
  f.solid('plaster', W, y, -19.66, 0.33, h, 12.94, stone)
  f.solid('plaster', 0, y, -25.96, 11.91, h, 0.32, stone)
  f.box(0, 2.13, -11.67, 12.97, 0.19, 28.75, 0xe6d7c3)
  // Raise the porch paving above the generic sidewalk but leave a flush threshold.
  for (let j = 0; j < 19; j++)
    for (let k = 0; k < 4; k++)
      f.box(
        (j - 9) * 0.676,
        2.219,
        0.345 + k * 0.69,
        0.672,
        0.05,
        0.686,
        [0xd6bfa3, 0xe2ceaf, 0xdac6a9][(j * 5 + k) % 3],
      )
  f.box(door, 2.251, 0.683, 2.336, 0.013, 1.078, 0x424342)
  f.box(0, 5.44, -11.59, 13.324, 0.234, 29.42, white)
  f.box(0, 5.66, -12.52, 12.95, 0.222, 27.56, 0xc6c2ae)
  for (const x of [-5.63, -3.77, -1.35, 0.032, 2.633, 4.43, 5.63]) {
    const post = Math.abs(x) > 5 || x === -1.35
    f.solid(post ? 'plaster' : 'box', x, y, 0.08, post ? 0.48 : 0.069, h, 0.212, post ? stone : steel)
  }
  for (const t of sides) {
    const x = door + t * 0.99
    f.box(x, 3.462, 0.162, 0.076, 2.457, 0.078, steel)
    f.box(x - t * 0.089, 3.412, 0.217, 0.034, 0.771, 0.041, dark)
  }
  f.box(door, 4.716, 0.132, 2.535, 0.115, 0.112, steel)
  for (let j = 0; j <= 6; j++) street.box(((j - 3) * 10.6) / 6, y, 0.102, 0.088, h, 0.107, steel)
  for (const a of [f, street]) a.box(0, 4.812, 0.104, 10.85, 0.102, 0.101, steel)
  street.box(0, 2.514, 0.104, 10.85, 0.102, 0.101, steel)
  for (const [x, width] of [
    [-2.55, 5.74],
    [4.03, 2.78],
  ])
    f.box(x, 2.514, 0.104, width, 0.102, 0.101, steel)
  // The beach end has a shallow hipped eave with overlapping tile courses.
  for (let i = 0; i < 13; i++) {
    const inset = i * 0.179
    f.box(
      0,
      5.598 + inset * 0.39,
      3.13 - inset,
      13.66 - 2 * inset,
      0.116,
      0.281,
      i % 2 ? 0x74735b : 0x676952,
      0.376,
    )
    f.box(0, 5.598 + inset * 0.39, -26.25 + inset, 13.66 - 2 * inset, 0.116, 0.281, 0x76765a, -0.376)
    for (const t of sides)
      f.box(
        t * (6.764 - inset),
        5.594 + inset * 0.39,
        -11.56,
        0.264,
        0.108,
        29.49 - 2 * inset,
        0x76765a,
        0,
        -t * 0.377,
      )
  }
  f.box(0, 6.391, -11.59, 9.13, 0.142, 25.182, 0xd3d0ba)
  for (let j = -33; j <= 33; j++) {
    const x = j * 0.199
    const span = Math.min(2.27, 6.79 - Math.abs(x))
    f.beam([x, 5.642, 3.231], [x, 5.642 + span * 0.39, 3.231 - span], 0.087, j % 3 ? 0x818368 : 0x797963)
  }
  for (const x of [-5.99, -3.36, -0.642, 3.346, 5.99]) {
    const pier = x === -0.642 || x === 3.346
    f.solid('plaster', x, 3.807, 2.528, pier ? 0.482 : 0.312, 3.22, pier ? 0.923 : 0.344, stone)
    f.block(x, 2.528, pier ? 0.521 : 0.268)
  }
  f.solid('plaster', door, 6.279, 2.517, 4.474, 3.131, 0.994, stone)
  for (let j = -3; j <= 3; j++)
    f.box(door + j * 0.47, 5.332, 3.45, 0.476, 0.088, 1.275, j % 2 ? red : 0xdc9270, 0.925)
  f.box(door, 4.837, 3.846, 3.37, 0.116, 0.108, steel)
  // Twin arches in relief above the striped awning.
  for (const t of sides)
    for (let j = 0; j < 16; j++) {
      const v = (i) => [
        door + t * 0.303 - 0.303 * Math.cos((i * Math.PI) / 16),
        6.35 + 0.946 * Math.sin((i * Math.PI) / 16),
        3.104,
      ]
      f.beam(v(j), v(j + 1), 0.094, 0xffe8a3, 'box')
    }
  railing(f.sub(-3.47, 2.524), 4.91)
  railing(f.sub(4.773, 2.524), 2.155)
  for (const x of [-4.52, -2.051, 4.757]) patio(f.sub(x, 1.208))
  for (let i = 0; i < 7; i++) f.plant(-5.88 + i * 0.748, 2.18, 3.045, 0.801 + 0.15 * Math.sin(i), i + 31, true)
  for (const x of [-4.24, -1.79, 1.34, 4.63]) {
    f.solid('glow', x, 5.303, 1.381, 0.342, 0.029, 0.147, white)
    f.lamp(x, 5.247, 1.381, 4.2)
  }
}
export function grillSigns(ctx) {
  ctx.fillStyle = '#252729'
  ctx.fillRect(0, 0, 512, 96)
  ctx.fillStyle = '#f8c62d'
  ctx.font = 'bold 29px Arial'
  ctx.fillText('PICK UP', 104, 47, 174)
  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 27px Arial'
  ctx.fillText('ORDER HERE', 361, 47, 241)
  ctx.fillStyle = '#ecf2f4'
  ctx.fillRect(0, 96, 512, 160)
  for (const [i, label] of ['Big Mac', 'Fries', 'Chicken', 'McCafé'].entries()) {
    const x = 64 + 128 * i
    ctx.fillStyle = '#9e352c'
    ctx.font = 'bold 22px Arial'
    ctx.fillText(label, x, 121, 114)
    if (i === 1) {
      ctx.fillStyle = '#fbb329'
      for (let j = -4; j <= 4; j++) ctx.fillRect(x + 6 * j, 156 + ((j * j) % 11), 5, 61)
      ctx.fillStyle = '#b42a20'
      ctx.fillRect(x - 28, 187, 56, 42)
    } else if (i === 3) {
      ctx.fillStyle = '#412619'
      ctx.fillRect(x - 26, 157, 52, 72)
      ctx.fillStyle = '#fff'
      ctx.fillRect(x - 31, 157, 62, 7)
      ctx.fillText('M', x, 197)
    } else {
      for (const [j, col] of ['#dfa253', '#86a34b', '#6e3324', '#e5af2a', '#df9140'].entries()) {
        ctx.fillStyle = col
        ctx.beginPath()
        ctx.ellipse(x, 168 + j * 12, 43, j === 0 ? 18 : 10, 0, 0, Math.PI * 2)
        ctx.fill()
      }
    }
  }
}
export function grillInterior(f) {
  const { frame, box, put, chair, till, bounce, h } = f
  // Outside the glazed side bay the wall returns to solid plaster.
  for (const [z, d] of [
    [-1.33, 2.66],
    [-14.51, 2.66],
  ])
    box(W - 0.105, 1.54, z, 0.146, 3.11, d, stone)
  box(W - 0.112, 0.284, -7.92, 0.148, 0.568, 10.65, oak)
  for (let j = -3; j <= 3; j++) {
    const z = -7.92 + (j * 10.6) / 6
    box(W - 0.122, 1.64, z, 0.114, 2.96, 0.094, steel)
    if (j < 3) put('glass', W - 0.138, 1.69, z + 0.883, 0.021, 2.203, 1.664, white)
  }
  for (const x of [-3.77, -1.35, 0.032, 2.633, 4.43])
    box(x, 1.55, -0.021, x === -1.35 ? 0.48 : 0.063, 3.1, 0.069, steel)
  // Tray return opposite the door, next to the timber post.
  frame(-0.757, -2.8).foot(0.457, 0.641)
  box(-0.757, 0.554, -2.8, 0.457, 1.108, 0.641, gold)
  box(-0.757, 1.026, -2.467, 0.402, 0.26, 0.034, dark)
  box(-0.757, 1.184, -2.8, 0.462, 0.043, 0.66, white)
  // Padded benches and square pedestal tables run parallel to the windows.
  for (const [x, z, len, n] of [
    [-5.277, -4.87, 8.578, 5],
    [5.186, -5.87, 6.74, 4],
  ]) {
    const t = -Math.sign(x)
    const rail = frame(x, z, t * R)
    rail.foot(len, 0.628)
    rail.put('board', 0, 0.204, 0, len, 0.408, 0.589, 0x674439)
    for (let j = 0; j < n; j++) {
      const u = len * ((j + 0.5) / n - 0.5)
      rail.put('upholstery', u, 0.476, 0.014, len / n - 0.013, 0.146, 0.599, 0x865846)
      rail.put('upholstery', u, 0.788, -0.236, len / n - 0.022, 0.667, 0.148, 0x563932, 0, -0.127)
      const here = z - u * t
      const g = frame(x + t * 0.782, here)
      g.foot(0.833, 0.908)
      g.put('tube', 0, 0.384, 0, 0.077, 0.758, 0.077, steel)
      g.put('tube', 0, 0.034, 0, 0.483, 0.056, 0.483, dark)
      g.box(0, 0.765, 0, 0.839, 0.068, 0.924, j === 1 ? 0xbc4534 : white)
      chair(x + t * 1.502, here, t * R, oak)
      if ((j + t) % 3 === 0) {
        g.box(0, 0.815, 0, 0.342, 0.031, 0.465, red)
        g.put('tube', 0.071, 0.947, 0.096, 0.116, 0.234, 0.116, white)
        g.put('tube', 0.071, 1.066, 0.096, 0.123, 0.01, 0.123, red)
        g.box(-0.056, 0.881, -0.073, 0.174, 0.094, 0.142, 0xedcb94)
      }
    }
  }
  // Wall-side pillar, paired tables and the double-sided ordering stations.
  for (const [x, z] of [
    [-1.318, -2.77],
    [2.846, -4.024],
  ]) {
    const col = frame(x, z)
    col.foot(0.659, 0.696)
    col.put('board', 0, h / 2, 0, 0.651, h, 0.691, 0x694331)
    for (let i = -2; i <= 2; i++) col.put('board', i * 0.124, 2.517, 0.356, 0.063, 1.144, 0.043, oak)
  }
  for (const [x, z] of [
    [-1.94, -1.39],
    [-1.94, -4.255],
    [2.76, -2.05],
  ]) {
    const g = frame(x, z)
    g.foot(1.167, 0.78)
    g.box(0, 0.761, 0, 1.167, 0.072, 0.78, white)
    for (const t of sides) {
      g.put('tube', t * 0.37, 0.36, 0, 0.067, 0.723, 0.067, steel)
      chair(x + t * 0.271, z + 0.692, 0, oak)
    }
    g.box(0, 0.818, 0, 0.455, 0.033, 0.328, red)
    g.put('tube', 0.114, 0.939, 0.05, 0.119, 0.226, 0.119, white)
    g.put('tube', 0.114, 1.055, 0.05, 0.134, 0.018, 0.134, red)
  }
  for (const x of [-1.694, 0.047]) {
    const g = frame(x, -8.094)
    g.foot(0.829, 0.608)
    g.put('metal', 0, 0.695, 0, 0.295, 1.39, 0.188, steel)
    g.box(0, 1.371, 0, 0.726, 1.116, 0.273, dark)
    for (const t of sides) {
      g.box(0, 1.403, t * 0.142, 0.637, 0.948, 0.013, white)
      g.put('menu', 0, 1.55, t * 0.161, 0.603, 0.316, 0.019, white, 0, 0, t === 1 ? 0 : Math.PI)
      for (let j = -1; j <= 1; j++)
        g.box(j * 0.191, 1.205, t * 0.164, 0.152, 0.123, 0.014, [red, gold, 0x798d39][1 + j])
      g.box(0.164, 0.852, t * 0.204, 0.167, 0.245, 0.147, 0x444749, 0.166)
      g.box(0, 0.733, t * 0.158, 0.702, 0.083, 0.301, steel)
    }
  }
  // White service line, pass-through, beverage and warming stations.
  for (const [x, w] of [
    [-3.86, 3.42],
    [1.965, 7.126],
  ]) {
    const g = frame(x, -12.742)
    g.foot(w, 0.951)
    g.box(0, 0.522, 0, w, 1.044, 0.806, 0xfaf9ee)
    g.box(0, 0.076, 0.406, w, 0.152, 0.019, steel)
    g.box(0, 1.041, 0, w + 0.039, 0.072, 0.914, 0xf7f1e5)
  }
  frame(0, -14.251).foot(11.53, 3.038)
  for (const x of [-3.552, 0.173, 2.338]) till(x, -12.623, 1.08)
  box(0, 2.728, -13.062, 11.51, 0.752, 0.167, 0xa5a19b)
  put('menu', 0.77, 2.69, -12.957, 4.24, 0.644, 0.08, white)
  put('logo', -2.92, 2.69, -12.957, 3.105, 0.644, 0.08, white)
  // Distinct prep zones seen through the pass. The hot shelf is left of the
  // stainless chiller, followed by bagging and the drink dispensers.
  box(-2.65, 0.6, -15.31, 5.48, 1.2, 0.812, steel)
  for (const x of [-4.5, -3.31, -2.12]) {
    box(x, 1.668, -15.164, 1.11, 0.845, 0.532, dark)
    for (let j = 0; j < 3; j++) {
      const y = 1.34 + 0.244 * j
      put('metal', x, y, -14.677, 1.102, 0.043, 0.641, steel)
      put('light', x, y + 0.19, -14.722, 1.054, 0.026, 0.061, 0xffa546)
      for (const s of sides) {
        box(x + 0.259 * s, y + 0.078, -14.628, 0.372, 0.11, 0.288, j === 1 ? white : 0xe6b971)
        box(x + 0.259 * s, y + 0.091, -14.479, 0.131, 0.062, 0.012, red)
      }
    }
  }
  box(-0.562, 1.13, -15.071, 1.371, 2.26, 0.953, steel)
  box(-0.562, 1.176, -14.578, 1.191, 1.73, 0.033, 0x32444a)
  for (let i = 0; i < 4; i++) {
    const y = 0.368 + i * 0.4
    box(-0.562, y, -14.429, 1.191, 0.034, 0.277, white)
    for (let j = -3; j <= 3; j++) {
      put('tube', -0.562 + j * 0.147, y + 0.169, -14.413, 0.106, 0.302, 0.106, 0x5c9b9a)
      put('tube', -0.562 + j * 0.147, y + 0.179, -14.413, 0.111, 0.139, 0.111, [red, gold, white, 0x385084][i])
    }
  }
  put('glass', -0.562, 1.177, -14.244, 1.18, 1.771, 0.04, white)
  put('metal', -0.098, 1.1, -14.159, 0.041, 0.585, 0.044, dark)
  for (const x of [1.396, 3.334, 4.576]) {
    box(x, 0.636, -15.242, 1.207, 1.245, 0.869, steel)
    box(x, 1.72, -15.211, 1.123, 0.984, 0.768, dark)
    for (let j = -2; j <= 2; j++) {
      box(x + j * 0.179, 1.919, -14.819, 0.156, 0.22, 0.044, [red, steel, 0x4e9264, gold, white][j + 2])
      put('tube', x + j * 0.179, 1.745, -14.74, 0.062, 0.128, 0.076, steel)
    }
  }
  for (let j = 0; j < 6; j++) {
    put('tube', 3.796 + j * 0.137, 1.251, -12.712, 0.107, 0.342, 0.107, white)
    for (let k = 0; k < 4; k++)
      put('tube', 3.796 + j * 0.137, 1.407 - 0.04 * k, -12.712, 0.132, 0.016, 0.132, red)
  }
  for (let j = 0; j < 3; j++) {
    const x = 0.81 + j * 0.31
    put('board', x, 1.281, -12.71, 0.275, 0.397, 0.219, 0xc59b66)
    box(x, 1.49, -12.71, 0.285, 0.043, 0.208, oak)
    box(x, 1.298, -12.595, 0.111, 0.133, 0.012, white)
  }
  for (let j = 0; j < 5; j++)
    for (const x of [-1.21, 1.21]) {
      const z = -1.79 - 2.39 * j
      put('tube', x, h - 0.044, z, 0.257, 0.069, 0.257, dark)
      put('spot', x, h - 0.082, z, 0.193, 0.025, 0.193, white)
    }
  for (const x of [-3.767, 3.767]) {
    for (let j = -6; j <= 6; j++) put('board', x + j * 0.193, h - 0.101, -5.863, 0.126, 0.097, 11.507, oak)
    for (const z of [-2.3, -5.73, -9.148]) put('spot', x, h - 0.167, z, 0.252, 0.033, 0.252, white)
    bounce(x, 2.826, -6.254, 1.312)
    bounce(x * 0.48, 2.95, -11.896, 2.16)
  }
}
