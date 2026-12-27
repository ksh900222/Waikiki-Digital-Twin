// Royal Hawaiian Center B, Level 1. The open service bay, wheeled table,
// louvres and tote display follow the 2026 Maps photos. Depth is estimated.
export const deli = 'Dean & Deluca'
export const deliViews = {
  entry: ['입구와 델리 카운터', -2.97, -0.49, 0.41, -0.13],
  case: ['냉장 쇼케이스', -1.78, -2.21, -0.86, -0.27],
  pantry: ['잼과 식료품 선반', 1.73, -4.15, -0.17, -0.134],
  bags: ['캔버스 가방', 1.22, -0.94, 1.27, -0.12],
  glass: ['창가와 아케이드', 2.58, -2.78, 3.04, -0.095],
}
const milk = 0xfffaf2,
  ink = 0x272423,
  oak = 0xc88d57,
  steel = 0x858789,
  linen = 0xe9d4ae
const sides = [-1, 1]
export function deliFront(f, w, y, h, top) {
  const panes = [[2.79, 0, 0.105, 2.72, h]]
  f.room(0, y, 0.31, w, h, deli, 3, panes, [-1.7, 2.32, 0.043, 0])
  for (const [x, l] of [
    [-4.12, 0.2],
    [1.02, 0.8],
    [4.18, 0.08],
  ])
    f.solid('plaster', x, y, 0.52, l, h, 0.45, milk)
  f.box(0, top - 0.37, 0.56, w, 0.78, 0.85, milk)
  f.sign(-0.65, top - 0.374, 0.996, 2.82, 0.359, 'DEAN & DELUCA', '#f9f5ee', '#231e1b', 'bold SIZE Arial')
  for (let i = 0; i < 5; i++) f.box(0, top - 0.797 - i * 0.091, 0.808, w, 0.045, 0.157, milk, -0.3)
  for (let i = -3; i <= 3; i++) f.box(i * 1.377, top - 0.973, 0.837, 0.06, 0.466, 0.165, milk)
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < 14; i++)
      f.box(
        (i - 6.5) * 0.6,
        2.229,
        0.44 + j * 0.54,
        0.596,
        0.015,
        0.536,
        [0xa58d79, 0xb39f8b, 0x998a7e, 0xb7a693, 0xa69782][(i * 3 + j * j) % 5],
      )
  // Central merchandise cart with a clear passage on either side.
  const c = f.sub(-1.63, 1.047)
  for (const x of sides)
    for (const z of sides) {
      c.pole(x * 0.555, 2.3, z * 0.546, 0.12, 0.12, ink)
      c.box(x * 0.555, 2.783, z * 0.546, 0.038, 0.88, 0.038, steel)
    }
  c.box(0, 2.375, 0, 1.18, 0.044, 1.16, ink)
  c.box(0, 3.228, 0, 1.226, 0.07, 1.196, oak)
  for (const x of sides) c.block(x * 0.26, 0, 0.464)
  for (let j = 0; j < 3; j++)
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.219,
        z = 0.417 - j * 0.34
      c.box(x, 3.383, z, 0.182, 0.24, 0.178, (i + j) % 3 ? linen : ink)
      c.box(x, 3.41, z + 0.091, 0.118, 0.067, 0.005, milk)
    }
  for (let j = -1; j <= 1; j++)
    for (let k = 0; k < 3; k++)
      c.box(0.349 * j, 2.467 + k * 0.119, 0.21, 0.32, 0.11, 0.547, k === 2 ? linen : ink)
  c.pole(0, 3.632, -0.247, 0.213, 0.328, 0xa2b699)
  c.plant(0, 3.737, -0.247, 0.674, 3, true)
  // Stone arcade, with a shallow return past the existing paving.
  for (let i = -7; i <= 7; i++)
    for (let j = 0; j < 4; j++)
      f.box(
        i * 0.6,
        2.197 - j * 0.021,
        4.214 + j * 0.54,
        0.597,
        0.061,
        0.534,
        [0xb59b82, 0x968773, 0xb3a58e][Math.abs(i + j) % 3],
      )
}
export function furnishDeli({ frame, B, h, plant, lights, till, bounce }) {
  const { box, put } = frame()
  frame(1.02, -0.086).foot(0.8, 0.172)
  box(1.02, h / 2, -0.086, 0.8, h, 0.172, milk)
  for (const x of [-3.1, -1, 1, 3.1]) lights(x, B / 2, -B - 0.46)
  for (let i = -8; i <= 8; i++) box(i * 0.483, h - 0.048, B / 2, 0.044, 0.096, -B, milk)
  for (const x of [-2.6, 1.86]) bounce(x, 2.76, -4.14, 0.7)
  // Long refrigerated display running perpendicular to the entrance.
  const g = frame(-3.51, -3.982, Math.PI / 2)
  g.foot(5.45, 1.22)
  g.box(0, 0.32, 0, 5.45, 0.64, 1.22, milk)
  g.box(0, 0.078, 0.609, 5.44, 0.15, 0.026, steel)
  for (const s of sides) g.put('glass', s * 2.715, 1, 0, 0.012, 0.74, 1.22, milk)
  g.put('glass', 0, 1, 0.6, 5.44, 0.74, 0.014, milk)
  g.put('glass', 0, 1.378, 0, 5.44, 0.02, 1.22, milk)
  for (let i = -2; i <= 2; i++) g.put('metal', i * 1.355, 1, 0.603, 0.028, 0.735, 0.035, steel)
  for (let k = 0; k < 2; k++) {
    const y = 0.655 + k * 0.338
    g.box(0, y, 0, 5.439, 0.028, 1.22, milk)
    g.put('light', 0, y + 0.289, 0.5, 5.41, 0.019, 0.044, 0xffefca)
    for (let j = 0; j < 10; j++) {
      const x = (j - 4.5) * 0.533
      g.put('board', x, y + 0.035, 0.05, 0.494, 0.04, 0.82, oak)
      for (let v = 0; v < 3; v++)
        for (const s of sides) {
          const u = x + s * 0.108,
            z = 0.316 - v * 0.25
          if ((j + k) % 2)
            g.put('oval', u, y + 0.122, z, 0.194, 0.13, 0.197, [0xbc6633, 0xde9848, 0x6e3828][j % 3])
          else {
            g.box(u, y + 0.124, z, 0.177, 0.136, 0.174, 0xf7db9c)
            g.box(u, y + 0.129, z, 0.183, 0.036, 0.178, j % 3 ? 0x799548 : 0xab3940)
          }
        }
      g.box(x, y + 0.062, 0.537, 0.173, 0.083, 0.014, ink)
      g.box(x, y + 0.065, 0.546, 0.105, 0.017, 0.005, milk)
    }
  }
  g.put('menu', 0.316, 2.293, -0.668, 2.72, 0.742, 0.065, milk)
  for (const x of [-0.74, 1.37]) g.put('tube', x, 2.845, -0.668, 0.025, 0.488, 0.025, ink)
  till(-3.45, -5.88, 1.4)
  // Open wire shelving and the lower two-level island share the same stock.
  function stock(x, z, len, levels) {
    const s = frame(x, z),
      depth = levels === 3 ? 0.92 : 0.52
    s.foot(len, depth)
    for (const a of sides)
      for (const b of sides)
        s.put(
          'tube',
          a * (len / 2 - 0.035),
          levels * 0.193,
          b * (depth / 2 - 0.038),
          0.033,
          levels * 0.386,
          0.033,
          steel,
        )
    for (let i = 0; i < levels; i++) {
      const y = 0.162 + i * 0.39
      s.put('board', 0, y, 0, len, 0.045, depth, i === 2 ? oak : steel)
      const n = Math.floor((len - 0.16) / 0.166)
      for (let j = 0; j < n; j++) {
        const u = (j - (n - 1) / 2) * 0.166,
          kind = (i + Math.floor(j / 5)) % 4
        const tone = [
          [0x632329, 0x904328, 0xb47232],
          [0x354232, 0x262727, 0x7b6b36],
          [0xe0c999, 0xd7a679, 0xa5b9a4],
          [0xf6efe5, 0xf5e7cd, 0xf4f3e1],
        ][kind][(i + Math.floor(j / 3)) % 3]
        if (kind < 2) {
          s.put('tube', u, y + 0.119, 0.119, 0.128, 0.193, 0.128, tone)
          s.put(
            'tube',
            u,
            y + 0.228,
            0.119,
            kind ? 0.062 : 0.133,
            kind ? 0.097 : 0.033,
            kind ? 0.062 : 0.133,
            ink,
          )
          s.box(u, y + 0.122, 0.18, 0.092, 0.081, 0.009, milk)
          s.box(u, y + 0.13, 0.186, 0.057, 0.014, 0.003, ink)
          if (kind) s.box(u, y + 0.261, 0.12, 0.059, 0.036, 0.061, oak)
        } else {
          s.box(u, y + 0.155, 0.097, 0.149, 0.257, 0.213, tone)
          s.box(u, y + 0.17, 0.207, 0.077, 0.036, 0.009, ink)
        }
      }
    }
  }
  stock(1.58, -6.29, 3.34, 3)
  stock(0.33, B + 0.3, 7.43, 6)
  // Framed botanical cutouts above the pantry wall.
  for (let j = 0; j < 3; j++) {
    const x = -1.49 + j * 1.19
    box(x, 2.568, B + 0.155, 0.782, 0.74, 0.06, ink)
    box(x, 2.568, B + 0.19, 0.735, 0.692, 0.014, linen)
    const leaf = frame(x, B + 0.21)
    for (const side of sides)
      for (let k = 0; k < 6; k++)
        leaf.put(
          'oval',
          side * (0.137 - 0.007 * k),
          2.334 + 0.084 * k,
          0.012,
          0.061,
          0.332 - k * 0.016,
          0.021,
          j !== 1 ? 0x75492b : 0x664631,
          -side * (1.217 - k * 0.123),
        )
    leaf.box(0, 2.543, 0.012, 0.017, 0.622, 0.025, ink)
  }
  for (const x of [-2.916, 1.78, 3.147]) plant(x, 2.145, B + 0.34)
  for (const x of [0.42, 2.74]) plant(x, 0.965, -6.55)
  for (let j = 0; j < 3; j++) {
    const x = 3.85,
      z = -3.92 - j * 1.686
    frame(x, z).foot(0.626, 1.62)
    for (let i = 0; i < 5; i++) {
      box(x, 0.255 + i * 0.412, z, 0.626, 0.046, 1.62, oak)
      for (let k = 0; k < 8; k++) {
        const v = z + (k - 3.5) * 0.191
        box(x, 0.426 + i * 0.412, v, 0.31, 0.296, 0.171, [milk, ink, linen, 0x7b553a][(j + i) % 4])
        box(x - 0.161, 0.446 + i * 0.412, v, 0.014, 0.089, 0.106, i + j === 1 ? milk : steel)
      }
    }
  }
  // Two-sided canvas bags with separate handles and stitched bottom bands.
  for (const centre of [-0.64, -2.14]) {
    const rack = frame(3.56, centre, centre < -1 ? -Math.PI / 2 : 0)
    const { box, put } = rack
    const z = 0
    const x = 0
    rack.foot(1.06, 0.732)
    put('tube', x, 0.053, z, 0.68, 0.106, 0.68, steel)
    put('tube', x, 1.08, z, 0.044, 2.16, 0.044, steel)
    for (let i = 0; i < 3; i++) {
      const y = 0.43 + i * 0.64
      box(x, y + 0.42, z, 1.04, 0.032, 0.068, steel)
      for (const a of sides)
        for (const b of sides) {
          const u = x + a * 0.25,
            v = z + b * 0.195,
            c = (a + i + 1) % 3 ? ink : linen
          put('upholstery', u, y, v, 0.458, 0.357, 0.237, c)
          put('loop', u, y + 0.247, v, 0.247, 0.35, 0.042, c)
          box(u, y - 0.135, v, 0.467, 0.066, 0.246, c === ink ? 0x373332 : oak)
          put('logo', u, y, v + b * 0.121, 0.326, 0.072, 0.01, milk, 0, 0, b === 1 ? 0 : Math.PI)
        }
    }
  }
}
