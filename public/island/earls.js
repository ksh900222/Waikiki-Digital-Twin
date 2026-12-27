// 2280 Kalakaua, unit 201. The entry photo shows the elevator on the
// left, stairs in the centre and an escalator on the right. Rise, run,
// landing and seating dimensions are inferred, not a surveyed plan.
export const earls = 'Earl’s'
const sand = 0xe3d8c4,
  ink = 0x29282b,
  oak = 0x975d39,
  bronze = 0xb28959,
  steel = 0xa6abad,
  leaf = 0x4d682e,
  linen = 0xffedd4
const steps = 28,
  start = 2.04,
  tread = 0.296,
  riser = 0.153
const rise = steps * riser,
  run = steps * tread,
  end = start + run
export const approach = { flights: [[start, steps]], rise, openAir: true }
export const earlViews = {
  entry: ['1층 · 중앙 계단', -0.23, -0.65, -0.023, 0.238],
  case: ['계단과 오른쪽 난간', -0.79, -3.28, 0.216, 0.282],
  glass: ['유리 난간 너머 입구', -0.56, -5.94, 2.866, -0.418],
  landing: ['2층 · 계단참', 0.1, -11.37, -0.027, -0.039],
  salon: ['2층 · 라탄 조명과 좌석', -0.91, -13.39, 0.89, -0.081],
}
export function earlFront(f) {
  const g = f.sub(0, 0.454)
  // Recess the lift and frame the opening with a pair of plaster piers.
  g.box(-2.771, 4.372, 0.081, 4.429, 4.284, 0.206, sand)
  g.box(4.326, 4.372, 0.081, 1.316, 4.284, 0.206, sand)
  for (const x of [-0.774, 3.91]) g.box(x, 4.382, 0.302, 0.426, 4.312, 0.583, sand)
  g.box(-1.986, 3.49, 0.228, 1.634, 2.531, 0.115, ink)
  for (const s of [-1, 1]) g.box(-1.986 + s * 0.372, 3.47, 0.301, 0.73, 2.427, 0.048, steel)
  g.box(-1.986, 4.871, 0.214, 0.293, 0.113, 0.063, ink)
  g.box(-1.028, 3.411, 0.639, 0.112, 0.311, 0.033, bronze)
  g.box(-3.911, 5.143, 1.114, 2.161, 0.149, 2.291, ink)
  for (const x of [-3.42, -4.24]) {
    g.box(x, 3.892, 0.244, 0.739, 1.085, 0.129, ink)
    g.box(x, 3.892, 0.321, 0.649, 0.979, 0.031, linen)
    for (let j = -3; j <= 3; j++)
      g.box(x, 3.904 + j * 0.101, 0.351, 0.428 + 0.08 * Math.sin(j), 0.018, 0.016, oak)
  }
  for (const x of [-4.65, -3.48, 4.446, 4.873])
    g.plant(x, 2.257, 0.84 + 0.19 * Math.sin(x * 7), 1.31 + 0.34 * Math.cos(x * 8), x, true)
  for (const x of [-0.774, 3.91]) {
    g.box(x, 4.521, 0.636, 0.136, 0.417, 0.125, ink)
    g.solid('glow', x, 4.521, 0.724, 0.087, 0.326, 0.057, linen)
    g.lamp(x, 4.54, 0.851, 4)
  }
  g.room(1.555, 4.355, 0, 4.22, 4.24, earls, 3, [], [0.03, 2.018, 0.047, 0])
  // Folded lattice gate, clear of the central stairs.
  const gate = g.sub(3.583, 0.126, 0.94)
  for (const x of [-0.77, 0]) gate.box(x, 3.501, 0, 0.056, 2.524, 0.062, ink)
  for (const y of [2.26, 3.5, 4.74]) gate.box(-0.385, y, 0, 0.781, 0.046, 0.062, ink)
  for (const y of [2.88, 4.12])
    for (const s of [-1, 1]) gate.box(-0.385, y, 0, 0.033, 1.434, 0.042, ink, 0, s * 0.55)
  // Freestanding menu, angled out from the foot of the stairs.
  const menu = g.sub(0.454, 1.672, 1.02)
  for (const s of [-1, 1]) menu.box(0, 2.758, s * 0.156, 0.598, 1.062, 0.052, ink, s * 0.232)
  menu.sign(0, 2.917, 0.193, 0.472, 0.176, 'MENU', '#222326', '#f7eddb', 'SIZE Georgia')
}
export function earlUpper(g) {
  g.box(0, 8.44, 0.684, 9.92, 4.04, 0.333, 0x594538)
  for (let i = -15; i <= 15; i++) g.box(i * 0.318, 8.508, 0.892, 0.062, 3.811, 0.082, oak)
  for (const s of [-1, 1]) {
    g.box(s * 3.722, 7.024, 1.054, 2.434, 1.273, 0.571, sand)
    for (let j = 0; j < 12; j++) g.box(s * (2.575 + j * 0.211), 8.259, 1.283, 0.033, 1.28, 0.037, steel)
    g.box(s * 3.728, 8.914, 1.282, 2.432, 0.053, 0.057, ink)
  }
  for (const y of [7.379, 7.852]) g.box(0.34, y, 1.286, 5.974, 0.092, 0.117, ink)
  for (const [y, w, h, text] of [
    [7.689, 3.69, 1.434, 'Earls'],
    [6.54, 3.104, 0.639, 'K I T C H E N  +  B A R'],
  ]) {
    g.solid('koa', 0.37, y, 1.405, w, h, 0.227, oak)
    g.sign(
      0.37,
      y,
      1.532,
      w - 0.134,
      h - 0.105,
      text,
      '#ad7652',
      '#fff9ef',
      h > 1 ? 'bold SIZE Georgia' : 'bold SIZE Arial',
    )
  }
}
function stair({ frame, bounce }) {
  const g = frame()
  for (const s of [-1, 1]) {
    const wall = frame(s * 3.555, -end / 2)
    wall.foot(2.89, end)
    wall.put('lining', 0, 4.24, 0, 2.89, 8.48, end, sand)
  }
  for (let i = 0; i < steps; i++) {
    const z = -start - (i + 0.5) * tread,
      y = (i + 1) * riser
    g.put('board', -0.691, y / 2, z, 2.831, y, tread, 0x966346)
    g.put('metal', -0.691, y - 0.012, z + tread / 2, 2.818, 0.025, 0.021, bronze)
    g.put('metal', 1.417, y / 2, z, 1.362, y, tread, 0x626269)
    g.box(1.417, y - 0.01, z + tread / 2, 1.306, 0.022, 0.017, 0xd4a952)
    if (i % 3 === 1) {
      g.put('light', -1.927, y - 0.08, z + 0.152, 0.208, 0.028, 0.023, linen)
    }
  }
  for (let i = 0; i < 80; i++) {
    const t = i / 80
    g.put(
      'oval',
      0.614 + 0.047 * Math.cos(i),
      1.01 + rise * t + 0.069 * Math.sin(i * 2.41),
      -start - run * t,
      0.14,
      0.318,
      0.109,
      i % 3 ? leaf : 0x709534,
      Math.cos(i) * 0.85,
      0,
      i * 2.4,
    )
  }
  const slope = Math.atan2(rise, run)
  for (const x of [-1.977, 0.728, 2.011]) {
    const rail = frame(x, -(start + end) / 2)
    rail.foot(0.097, run)
    rail.put('glass', 0, rise / 2 + 0.585, 0, 0.038, 0.887, Math.hypot(run, rise), steel, 0, slope)
    rail.box(0, rise / 2 + 1.083, 0, 0.096, 0.079, Math.hypot(run, rise), ink, 0, slope)
    for (let i = 0; i <= steps; i += 4)
      g.put('metal', x, i * riser + 0.551, -start - i * tread, 0.052, 1.083, 0.056, steel)
  }
  for (let i = 0; i < 5; i++) {
    const z = -1.36 - i * 1.814
    g.box(0, 7.243, z, 4.219, 0.173, 0.116, oak)
    for (const s of [-1, 1]) {
      g.put('tube', s * 1.347, 6.81, z, 0.014, 0.842, 0.014, ink)
      g.put('cone', s * 1.347, 6.274, z, 0.294, 0.334, 0.294, bronze)
      g.put('light', s * 1.347, 6.134, z, 0.115, 0.152, 0.115, linen)
    }
  }
  // Entry podium stays to the left of the central walking line.
  const host = frame(-1.567, -0.931, 0.13)
  host.foot(0.748, 0.633)
  host.put('board', 0, 0.535, 0, 0.71, 1.07, 0.596, oak)
  host.box(0, 1.083, 0, 0.764, 0.055, 0.648, ink)
  host.put('logo', 0, 0.697, 0.311, 0.62, 0.226, 0.018, linen)
  host.box(0, 1.245, 0, 0.343, 0.235, 0.036, ink, 0, -0.233)
  bounce(0, 3.248, -2.31, 2.933)
}
function pendant(g, x, z, y) {
  g.put('board', x, 3.823 + y, z, 0.022, 0.84, 0.022, ink)
  for (let i = 0; i < 22; i++) {
    const a = (i * Math.PI) / 11
    g.put(
      'board',
      x + 0.351 * Math.sin(a),
      3.218 + y,
      z + 0.351 * Math.cos(a),
      0.039,
      0.812,
      0.039,
      bronze,
      0,
      -0.763,
      a,
    )
  }
  g.put('light', x, 3.153 + y, z, 0.212, 0.261, 0.212, linen)
}
export function earlPlan(f) {
  const { frame, plant, bounce, B } = f,
    g = frame()
  stair(f)
  const depth = -B - end
  g.put('floor', 0, rise / 2, B + depth / 2, 10, rise, depth, 0x99816c)
  for (let i = -13; i <= 13; i++)
    g.put('board', i * 0.361, rise + 4.163, B + depth / 2, 0.073, 0.155, depth, linen)
  for (const s of [-1, 1]) {
    const booth = frame(s * 4.26, -16.717)
    booth.foot(1.27, 7.39)
    booth.put('board', 0, rise + 0.165, 0, 1.27, 0.33, 7.39, oak)
    booth.put('upholstery', s * 0.447, rise + 0.822, 0, 0.278, 1.068, 7.39, 0xac6441)
    for (let j = -13; j <= 13; j++)
      booth.put('upholstery', s * 0.335, rise + 0.955, j * 0.272, 0.147, 0.729, 0.253, 0xbd7956)
    for (const z of [-14.128, -16.727, -19.326]) {
      booth.put('upholstery', -0.116 * s, rise + 0.398, z + 16.717, 0.998, 0.194, 2.511, 0x9f6045)
      const table = frame(s * 3.162, z)
      table.foot(1.062, 1.816)
      table.put('tube', 0, rise + 0.388, 0, 0.132, 0.776, 0.132, ink)
      table.box(0, rise + 0.791, 0, 1.062, 0.058, 1.816, 0xd1bb9a)
      for (const u of [-1, 1]) {
        const chair = frame(s * 2.135, z + u * 0.466)
        chair.foot(0.558, 0.639)
        for (const a of [-1, 1])
          for (const b of [-1, 1]) chair.box(a * 0.221, rise + 0.214, b * 0.215, 0.033, 0.428, 0.033, ink)
        chair.put('upholstery', 0, rise + 0.461, 0, 0.559, 0.132, 0.62, 0x845238)
        chair.put('upholstery', -0.242 * s, rise + 0.709, 0, 0.106, 0.476, 0.586, 0x87593e)
        table.put('tube', 0, rise + 0.833, u * 0.464, 0.304, 0.023, 0.304, linen)
        table.put('glass', 0.28, rise + 0.896, u * 0.374, 0.079, 0.148, 0.079, linen)
      }
      pendant(g, s * 3.137, z, rise)
      g.put('board', s * 4.743, rise + 2.228, z, 0.178, 1.692, 2.56, oak)
      g.put('glass', s * 4.612, rise + 2.228, z, 0.029, 1.411, 2.187, bronze)
      g.put('board', s * 4.492, rise + 2.943, z, 0.612, 0.223, 2.412, oak)
      for (let j = -3; j <= 3; j++) {
        const a = j * 1.702 + z
        g.put(
          'oval',
          s * 4.288,
          rise + 3.129 + 0.092 * Math.sin(a),
          z + j * 0.307,
          0.568,
          0.499,
          0.503,
          j % 2 ? leaf : 0x61783a,
          a,
        )
        g.put(
          'oval',
          s * 4.16,
          rise + 2.932 + 0.082 * Math.sin(a),
          z + j * 0.307,
          0.174,
          0.527,
          0.192,
          leaf,
          s * 0.241,
          a * 0.04,
        )
      }
      for (const u of [-1, 1])
        g.put('light', s * 4.481, rise + 2.134, z + u * 0.573, 0.14, 0.42, 0.127, linen)
    }
    plant(s * 3.048, rise, -11.705)
  }
  // Shorter central banquette with a planter, leaving the landing clear.
  const island = frame(0, -17.481)
  island.foot(1.323, 4.175)
  island.put('board', 0, rise + 0.233, 0, 1.323, 0.466, 4.175, oak)
  island.put('upholstery', 0, rise + 0.508, 1.749, 1.31, 0.263, 0.683, 0x60423a)
  island.put('board', 0, rise + 0.58, -0.45, 1.266, 0.32, 3.222, oak)
  for (let i = -2; i <= 2; i++) {
    const z = -17.96 + i * 0.583
    plant(0.168 * Math.sin(i * 4), rise + 0.739, z)
    for (const s of [-1, 1])
      g.put('oval', s * 0.31, rise + 1.023, z, 0.537, 0.241, 0.59, i % 2 ? leaf : 0x658639, s * 0.4)
  }
  pendant(g, 0, -16.22, rise)
  const rear = frame(0, -21.09)
  rear.foot(8.27, 0.88)
  rear.put('board', 0, rise + 0.546, 0, 8.27, 1.092, 0.88, oak)
  rear.box(0, rise + 1.107, 0, 8.321, 0.071, 0.932, ink)
  for (let i = -4; i <= 4; i++) {
    rear.put('board', i * 0.897, rise + 2.14, -0.386, 0.081, 2.064, 0.085, oak)
    if (i === 4) continue
    const x = (i + 0.5) * 0.897
    rear.put('glass', x, rise + 2.193, -0.392, 0.799, 1.841, 0.028, steel)
    for (const y of [1.211, 1.751, 2.29]) {
      rear.box(x, rise + y, -0.264, 0.83, 0.052, 0.233, oak)
      rear.put('light', x, rise + y + 0.073, -0.363, 0.785, 0.081, 0.02, 0xffba64)
      for (let j = -2; j <= 2; j++) {
        const a = 0.21 + 0.051 * Math.sin(i * 9 + j * 5 + y)
        const color = [0x4b6234, 0x853b21, 0xc99549, 0x6f7366][(i + j + 6) % 4]
        rear.box(x + j * 0.141, rise + y + a / 2 + 0.026, -0.216, 0.098, a, 0.098, color)
        rear.box(x + j * 0.141, rise + y + a + 0.074, -0.216, 0.047, 0.12, 0.047, color)
      }
    }
  }
  bounce(0, rise + 2.631, -15.83, 4.6)
}
