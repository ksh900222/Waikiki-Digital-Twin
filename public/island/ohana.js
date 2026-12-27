// 339 Saratoga. The official shop photograph and the August 2025 street
// photo agree on the left entrance, paired right windows and green neighbour.
// Use the newer sign and bench. Interior station count and depth are estimates.
export const ohana = 'Ohana Tattoo Company'
const oldName = 'Sacred Art Tattoo'
const ink = 0x21232b,
  ivory = 0xfff1d3,
  red = 0xbd3d37,
  green = 0x24584a,
  oak = 0x8b4b2f,
  brass = 0xc49751,
  steel = 0xa7abae
export function studioRows(rows, eggs) {
  return rows.map((row) => {
    const [x, z, a, w, name] = row
    if (name === eggs && Math.hypot(x + 432.3, z + 489.7) < 0.1) return [x, z, a, w, ohana, 0, 4.1]
    if (name === oldName && Math.hypot(x + 438.03, z + 481.17) < 0.1) return [x, z, a, w, eggs, 3, 4.1]
    return row
  })
}
export const studioViews = {
  entry: ['상담대와 대기석', -1.42, -0.72, 0.38, -0.123],
  case: ['도안 액자와 작업 의자', 0.13, -3.95, -0.51, -0.106],
  art: ['벽면 도안', 0.15, -5.08, 1.5, -0.035],
  glass: ['벤치 너머 거리', -0.21, -2.52, 2.59, -0.057],
}
export function studioFront(f) {
  const g = f.sub(0, 0.42)
  g.box(0, 5.89, 0.035, 12.18, 1.13, 0.34, ivory)
  g.box(0, 6.28, 0.37, 12.21, 0.238, 0.86, green)
  for (const x of [-4.23, -0.31, 3.65]) g.lamp(x, 6.097, 0.624, 4)
  g.box(-3.895, 3.795, 0.018, 4.393, 3.12, 0.172, ivory)
  g.box(5.042, 3.795, 0.018, 2.08, 3.12, 0.172, ivory)
  g.sign(-0.37, 5.778, 0.226, 2.632, 0.541, 'OHANA  ✦  TATTOO', '#e5bb78', '#35211f', 'bold SIZE Georgia')
  for (const x of [-1.69, 0.78, 2.39, 3.99]) g.box(x, 3.795, 0.118, 0.099, 3.12, 0.15, green)
  for (const y of [2.512, 5.122]) g.box(2.384, y, 0.122, 3.21, 0.455, 0.13, ivory)
  for (const x of [1.58, 3.19]) {
    for (const s of [-1, 1]) {
      g.box(x + s * 0.742, 3.807, 0.168, 0.058, 2.202, 0.071, ink)
      g.box(x, 3.807 + s * 1.078, 0.168, 1.523, 0.055, 0.071, green)
    }
  }
  const panes = [
    [0.43, 0.012, 0.083, 1.41, 2.083],
    [2.04, 0.012, 0.083, 1.41, 2.083],
  ]
  // Local opening spans -1.70 to 4.00. Keep the two door leaves open.
  for (const s of [-1, 1]) {
    const leaf = g.sub(-0.455 + s * 1.172, 0.194, -s * 1.29)
    for (const u of [0, -s * 0.88]) leaf.box(u, 3.789, 0, 0.071, 3.083, 0.102, ink)
    for (const y of [2.386, 5.212]) leaf.box(-s * 0.44, y, 0, 0.91, 0.242, 0.09, ink)
    leaf.pane(-s * 0.44, 3.79, 0, 0.82, 2.554)
  }
  g.room(1.15, 3.795, 0, 5.7, 3.12, ohana, 0, panes, [-1.605, 1.1, 0.04, 0])
  // Separate reliefs for the painted heart, leaves, dice and dagger.
  for (const [x, y, r] of [
    [-3.76, 3.95, 1.07],
    [1.65, 5.814, 0.323],
  ]) {
    for (const s of [-1, 1]) {
      g.solid('ball', x + s * r * 0.275, y, 0.244, r * 0.814, r * 1.358, 0.102, red, 0, -s * 0.62)
      g.solid(
        'ball',
        x + s * r * 0.823,
        y + r * 0.463,
        0.229,
        r * 0.648,
        r * 0.272,
        0.091,
        green,
        0,
        s * 0.561,
      )
    }
    g.box(x, y, 0.309, r * 1.46, r * 0.246, 0.06, ivory, 0, 0.18)
  }
  const die = g.sub(2.777, 0.262)
  die.box(0, 5.827, 0, 0.499, 0.499, 0.049, ink, 0, 0.53)
  for (let j = -1; j <= 1; j++)
    die.solid('ball', j * 0.149, 5.827 + j * 0.053, 0.042, 0.089, 0.089, 0.036, ivory)
  g.box(4.47, 4.29, 0.177, 0.134, 1.698, 0.077, ink)
  g.box(4.47, 4.931, 0.215, 0.58, 0.125, 0.069, brass)
  g.solid('ball', 4.47, 3.122, 0.22, 0.213, 0.466, 0.074, red)
  g.plant(-5.49, 2.247, 0.661, 1.76, 9, true)
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      g.solid('koa', 2.31 + s * 0.776, 2.48, 0.692 + t * 0.17, 0.104, 0.463, 0.094, oak)
  for (let j = 0; j < 4; j++) g.solid('koa', 2.31, 2.712, 0.48 + 0.131 * j, 1.82, 0.081, 0.118, oak)
}
export function studioAtlas(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  ;['OHANA TATTOO', 'WALK INS', 'PIERCING', 'FLASH'].forEach((line, i) => {
    c.fillStyle = i === 2 ? '#14213c' : '#f6e6bc'
    c.fillRect(0, i * 64, 512, 64)
    c.fillStyle = i === 2 ? '#83e2fc' : '#282020'
    c.font = 'bold 53px Georgia'
    c.fillText(line, 256, i * 64 + 32, 482)
  })
}
function station(g) {
  g.foot(1.12, 1.91)
  g.put('tube', 0, 0.079, 0, 0.758, 0.124, 0.758, ink)
  g.put('tube', 0, 0.347, 0, 0.274, 0.499, 0.274, ink)
  g.put('upholstery', 0, 0.663, 0, 0.659, 0.182, 0.689, ink)
  g.put('upholstery', 0, 0.966, -0.554, 0.659, 0.155, 0.814, ink, 0, 0.873)
  g.put('upholstery', 0, 1.329, -0.828, 0.354, 0.148, 0.252, ink, 0, 0.876)
  g.put('upholstery', 0, 0.562, 0.632, 0.647, 0.166, 0.594, ink, 0, 0.287)
  for (const s of [-1, 1]) {
    g.put('metal', s * 0.408, 0.699, 0, 0.041, 0.462, 0.041, steel)
    g.put('upholstery', s * 0.408, 0.945, 0, 0.178, 0.081, 0.523, ink)
  }
  g.put('metal', -0.516, 1.081, -0.482, 0.036, 1.827, 0.036, steel)
  g.put('metal', -0.284, 1.979, -0.482, 0.564, 0.036, 0.039, steel, 0.211)
  g.put('tube', -0.047, 2.031, -0.482, 0.346, 0.089, 0.346, ink)
  g.put('light', -0.047, 1.979, -0.482, 0.318, 0.015, 0.318, ivory)
}
export function studioPlan({ frame, lights, bounce, plant }) {
  const g = frame(0, 0)
  for (const s of [-1, 1]) {
    lights(s * 1.44, -3.52, 6.18)
    const wall = frame(s * 2.785, -4.171, (-s * Math.PI) / 2)
    for (let j = 0; j < 7; j++)
      for (let k = 0; k < 2; k++) {
        const x = (j - 3) * 0.727,
          y = 1.435 + k * 0.904
        wall.box(x, y, 0, 0.672, 0.853, 0.073, ink)
        wall.box(x, y, 0.042, 0.586, 0.777, 0.018, ivory)
        // Draw individual flash panels as shallow reliefs. Alternating
        // scales break up the rows of framed art seen above the wainscot.
        const motif = (j + 2 * k + (s < 0 ? 1 : 0)) % 4
        if (motif === 0) {
          for (let m = 0; m < 8; m++) {
            const a = (m * Math.PI) / 4
            wall.put(
              'oval',
              x + 0.121 * Math.sin(a),
              y + 0.121 * Math.cos(a),
              0.071,
              0.119,
              0.219,
              0.024,
              m % 2 ? red : 0x832824,
              -a,
            )
          }
          wall.put('oval', x, y, 0.089, 0.137, 0.137, 0.029, brass)
        } else if (motif === 1) {
          wall.box(x, y, 0.071, 0.044, 0.613, 0.018, ink)
          wall.box(x, y + 0.146, 0.089, 0.294, 0.042, 0.024, brass)
          for (const u of [-1, 1])
            wall.put('oval', x + 0.071 * u, y - 0.019, 0.102, 0.154, 0.236, 0.019, red, -u * 0.56)
        } else if (motif === 2) {
          for (const u of [-1, 1])
            for (let t = 0; t < 3; t++)
              wall.put(
                'oval',
                x + 0.127 * u,
                y + 0.126 - t * 0.122,
                0.068,
                0.176,
                0.232 - 0.039 * t,
                0.027,
                t === 1 ? brass : green,
                -u * (0.72 - t * 0.52),
              )
          wall.put('oval', x, y, 0.083, 0.062, 0.36, 0.021, ink)
        } else {
          wall.put('oval', x, y + 0.08, 0.067, 0.326, 0.326, 0.021, red)
          for (let t = -1; t <= 1; t++)
            wall.box(x + t * 0.113, y - 0.096, 0.086, 0.241, 0.244, 0.018, t ? green : ink, Math.PI / 4)
        }
      }
  }
  const bench = frame(1.544, -0.629)
  bench.foot(2.431, 0.813)
  for (let j = -1; j <= 1; j++) {
    bench.put('upholstery', j * 0.799, 0.313, 0, 0.789, 0.458, 0.766, 0xbebbb2)
    bench.put('upholstery', j * 0.799, 0.716, 0.293, 0.782, 0.603, 0.15, 0xd1cfc9)
  }
  const returnWall = frame(-2.765, -2.73, Math.PI / 2)
  returnWall.box(0, 0.911, 0, 1.776, 0.092, 0.201, oak)
  for (let i = -3; i <= 3; i++) returnWall.box(i * 0.226, 0.489, 0, 0.128, 0.69, 0.045, green)
  const desk = frame(1.52, -3.003)
  desk.foot(2.371, 0.821)
  desk.box(0, 0.503, 0, 2.356, 1.006, 0.803, ink)
  desk.box(0, 1.026, 0, 2.416, 0.071, 0.864, oak)
  desk.put('stallSign', 0, 0.751, 0.418, 1.725, 0.318, 0.018, 0)
  desk.put('glass', -0.311, 1.241, 0.031, 1.454, 0.354, 0.585, ivory)
  for (let i = 0; i < 12; i++) desk.put('tube', -0.929 + i * 0.112, 1.099, 0.073, 0.069, 0.067, 0.069, brass)
  desk.put('stallSign', 0.739, 1.228, 0.29, 0.516, 0.155, 0.036, 0xff0000)
  plant(2.34, 1.074, -3.197)
  station(frame(-1.691, -5.052, 0.182))
  station(frame(1.586, -5.496, -0.31))
  const back = frame(0, -6.811)
  back.foot(5.377, 0.618)
  back.box(0, 0.45, 0, 5.36, 0.9, 0.591, green)
  back.box(0, 0.938, 0, 5.394, 0.087, 0.651, oak)
  for (let i = -3; i <= 3; i++) {
    back.box(0.748 * i, 0.467, 0.301, 0.721, 0.784, 0.052, ink)
    back.put('metal', 0.748 * i, 0.755, 0.354, 0.256, 0.031, 0.034, steel)
    for (let j = 0; j < 5; j++)
      back.put(
        'tube',
        0.748 * i + j * 0.106 - 0.212,
        1.064,
        0,
        0.077,
        0.187,
        0.077,
        [red, green, ivory, brass, ink][j],
      )
  }
  for (const u of [-1, 1]) {
    back.box(u * 1.746, 1.962, -0.252, 1.489, 1.696, 0.045, ink)
    back.put('glass', u * 1.746, 1.964, -0.206, 1.398, 1.586, 0.022, steel)
    for (let i = 0; i < 9; i++)
      back.put('light', u * 1.746 + (i - 4) * 0.154, 2.682, -0.173, 0.053, 0.057, 0.053, 0xffbe6a)
  }
  back.put('stallSign', 0, 2.139, 0.034, 1.45, 0.321, 0.036, 0x00ff00)
  bounce(0.11, 2.29, -4.386, 3.08)
}
