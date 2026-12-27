// Historical unit 280, Level 2, Banyan Court. The approach is unfolded
// onto the local z axis. Flight, bridge length and stock spacing are inferred.
import { floorAt } from './laylow.js'
import { escalator } from './escalator.js'
export const honolua = 'Honolua Surf & Co'
export const courtRoute = {
  flights: [[1.96, 28]],
  get rise() {
    return floorAt(this, -this.door)
  },
  door: 17.85,
  width: 8.68,
  gap: 1.56,
}
const { rise: R, door: D, gap } = courtRoute
const ink = 0x232125,
  white = 0xf9f4eb,
  oak = 0xa46b46,
  bronze = 0x543a2e,
  sand = 0xd4bf9e,
  blue = 0x225671,
  metal = 0xbabab6
export const courtViews = {
  entry: ['반얀 코트 · 2층으로', -0.78, -0.65, 0, 0.268],
  case: ['유리 난간', -0.78, -6.42, 2.89, -0.41],
  bridge: ['꽃 화분과 연결 다리', -0.82, -10.78, -0.105, 0.024],
  glass: ['쇼윈도 · 반사 비교', -0.45, -16.356, 1.063, -0.084],
  salon: ['티셔츠와 캡', 0.38, -19.77, -0.53, -0.158],
  shirts: ['서프웨어와 계산대', -0.58, -24.18, -0.193, -0.136],
  deck: ['매장에서 본 중정', 0.42, -20.69, 3.04, -0.08],
}
export function courtPortal(g) {
  for (const s of [-1, 1]) {
    g.solid('plaster', s * 2.62, 4.16, 0, 0.76, 3.97, 0.53, white)
    g.box(s * 2.62, 2.6, 0.021, 0.79, 0.77, 0.61, bronze)
    g.lamp(s * 1.83, 5.64, 0.41, 4)
  }
  g.solid('koa', 0, 6.14, 0, 6, 0.55, 0.64, bronze)
  g.sign(0, 6.12, 0.337, 3.52, 0.438, 'BANYAN COURT    ↗  2', '#49362c', '#fff1cc', 'bold SIZE Arial')
  g.room(0, 4.06, 0, 4.48, 3.65, honolua, 3, [], [0, 2.18, 0.04, 0])
}
export function courtAtlas(c) {
  c.textBaseline = 'middle'
  c.textAlign = 'center'
  ;['◉ HONOLUA SURF CO.', 'HONOLUA', 'ALOHA', 'SURF CO.'].forEach((label, i) => {
    c.fillStyle = i ? '#262425' : '#f8f5ef'
    c.fillRect(0, i * 64, 512, 64)
    c.fillStyle = i ? '#faf5de' : '#201f21'
    c.font = 'bold 47px Arial'
    c.fillText(label, 256, i * 64 + 32, 491)
  })
}
function bridge(frame) {
  const g = frame(),
    end = courtRoute.flights[0][0] + courtRoute.flights[0][1] * 0.296
  g.put('floor', 0, R - 0.17, -(end + 15) / 2, 4.52, 0.34, 15 - end, sand)
  g.put('floor', 0, R - 0.17, -23, 12.6, 0.34, 16, 0xcac1af)
  for (let j = 0; j < 41; j++) g.put('board', 0, R + 3.39, -0.15 - j * 0.247, 4.51, 0.24, 0.166, bronze)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 6; j++) g.put('light', 1.36 * s, R + 3.26, -1 - j * 1.48, 0.1, 0.025, 0.1, white)
    g.put('sky', 4.34 * s, R + 3.49, -12.62, 3.885, 0.09, 5, white)
    frame(4.23 * s, -(end + 15) / 2).foot(4.14, 15 - end)
    const bal = frame(2.17 * s, -12.624)
    bal.put('glass', 0, R + 0.54, 0, 0.037, 1.08, 4.76, metal)
    bal.put('board', 0, R + 1.12, 0, 0.119, 0.079, 4.76, bronze)
    for (let j = -6; j <= 6; j++) {
      bal.box(0, R + 0.535, j * 0.351, 0.055, 1.08, 0.034, bronze)
      for (const t of [-1, 1]) bal.box(0, R + 0.55, j * 0.351, 0.04, 1.03, 0.033, bronze, 0, 0.335 * t)
    }
    g.box(s * 4.23, R + 0.52, -14.95, 4.14, 1.04, 0.065, bronze)
    g.put('glass', s * 4.23, R + 0.52, -14.89, 4.14, 1.03, 0.018, metal)
    g.put('board', s * 4.23, R + 1.105, -14.94, 4.14, 0.09, 0.13, oak)
    for (const z of [-10.68, -14.56]) {
      const x = s * 2.13
      g.put('lining', x, R + 0.61, z, 0.61, 1.22, 0.61, sand)
      for (const h of [0.135, 1, 1.18]) g.box(x, R + h, z, 0.678, 0.084, 0.678, bronze)
      for (let k = -2; k <= 2; k++) g.box(x + k * 0.1, R + 0.594, z + 0.318, 0.048, 0.768, 0.029, 0xba9158)
      g.put('oval', x, R + 1.413, z, 0.887, 0.485, 0.887, sand)
      for (let k = 0; k < 33; k++) {
        const a = k * 2.4,
          u = x + Math.sin(a) * 0.316,
          v = z + Math.cos(a) * 0.316
        g.put('frond', u, R + 1.734, v, 0.178, 0.602, 0.076, k % 3 ? 0x35572b : 0x719549, 0, 0.92, a)
        g.put(
          'oval',
          u,
          R + 1.891 + 0.15 * Math.cos(k * 4),
          v,
          0.111,
          0.133,
          0.117,
          k % 3 ? 0xaf359f : 0xe279c9,
        )
      }
    }
    for (let j = 0; j < 5; j++) {
      const x = 4.81 * s + Math.cos(j * 2),
        z = -10.89 - j * 0.79
      g.put('tube', x, 3.08, z, 0.26, 6.16, 0.26, bronze, 0.12)
      for (let i = 0; i < 12; i++)
        g.put(
          'frond',
          x + 0.7 * Math.sin(i * 2.4),
          5.8 + Math.sin(i * 7) * 0.64,
          z + 0.71 * Math.cos(i * 2.4),
          0.69,
          2.5,
          0.44,
          i % 2 ? 0x506e34 : 0x305432,
          0,
          1.03,
          i * 2.4,
        )
    }
  }
  for (let j = 0; j < 7; j++) {
    const z = -10.75 - j * 1.022
    g.put('board', 0, R + 3.4, z, 4.79, 0.15, 1.014, oak)
    for (const s of [-1, 1]) g.box(0, R + 3.313, z, 4.83, 0.034, 0.048, sand, 0, 0, 0.205 * s)
    g.put('light', 0, R + 3.28, z, 0.124, 0.033, 0.124, white)
  }
}
function display(g, x, z, color) {
  g.put('islandTee', x, 1.174, z, 0.446, 0.636, 0.222, color)
  g.put('oval', x, 1.465, z, 0.456, 0.128, 0.221, color)
  g.put('stallSign', x, 1.32, z + 0.116, 0.29, 0.05, 0.011, 0xff0000)
  for (const s of [-1, 1]) g.box(x + s * 0.255, 1.341, z, 0.154, 0.249, 0.219, color, 0.32 * s)
}
export function courtPlan({ frame, rack, rail, bounce }) {
  escalator(frame, courtRoute, bronze)
  bridge(frame)
  function level(x, z, a) {
    const g = frame(x, z, a),
      put = (kind, x, y, ...args) => g.put(kind, x, y + R, ...args)
    return { ...g, put, box: (...args) => put('box', ...args) }
  }
  const f = level(0, -D)
  const stairs = frame()
  stairs.put('board', 0, 5.77, -0.072, 4.52, 4.24, 0.107, bronze)
  for (let i = -9; i <= 9; i++) stairs.box(i * 0.238, 5.77, -0.139, 0.077, 4.24, 0.057, oak)
  stairs.put('stallSign', 0, 5.59, -0.187, 2.25, 0.442, 0.05, 0x00ff00, 0, 0, Math.PI)
  const blade = level(3.53, -D + 0.607, -Math.PI / 2)
  blade.box(0, 2.754, 0, 1.13, 0.441, 0.148, ink)
  blade.put('stallSign', 0, 2.754, 0.08, 1.06, 0.216, 0.015, 0xff0000)
  for (const x of [-0.418, 0.418]) blade.box(x, 3.22, 0, 0.026, 0.54, 0.03, ink)
  for (let j = 0; j < 10; j++) f.box(0, 2.265 + j * 0.143, 0, 12.6, 0.14, 0.25, white)
  f.put('stallSign', 0, 2.897, 0.145, 4.6, 0.568, 0.044, 0)
  const outer = courtRoute.width / 2
  for (const s of [-1, 1]) {
    frame((s * (6.3 + gap)) / 2, -D).foot(6.3 - gap, 0.31)
    f.put('lining', (s * (6.3 + outer)) / 2, 1.11, 0, 6.3 - outer, 2.22, 0.26, white)
    f.put('glass', (s * (outer + gap)) / 2, 1.09, 0, outer - gap, 2.18, 0.018, metal)
    for (const x of [gap, outer, (gap + outer) / 2]) f.box(s * x, 1.11, 0, 0.067, 2.22, 0.13, ink)
    for (const h of [0.049, 2.176]) f.box((s * (outer + gap)) / 2, h, 0, outer - gap, 0.088, 0.129, ink)
    const stand = level(s * 2.93, -D - 0.587)
    stand.foot(2.4, 0.87)
    stand.put('board', 0, 0.087, 0, 2.4, 0.174, 0.87, oak)
    for (const t of [-1, 1]) {
      const x = t * 0.504
      display(stand, x, 0, s * t < 0 ? 0xf6de3e : 0x237278)
      stand.put('oval', x, 1.68, 0, 0.19, 0.28, 0.214, white)
      stand.put('panama', x, 1.818, 0, 0.32, 0.133, 0.35, bronze)
      stand.box(x, 0.761, 0, 0.436, 0.332, 0.228, blue)
      for (const a of [-1, 1]) {
        stand.put('tube', x + a * 0.112, 0.403, 0, 0.121, 0.475, 0.126, white)
        stand.put('oval', x + a * 0.112, 0.226, 0.033, 0.138, 0.107, 0.26, ink)
        stand.put('tube', x + a * 0.288, 1.069, 0, 0.085, 0.336, 0.089, white, 0.115 * a)
      }
    }
    for (let j = 0; j < 4; j++) {
      const z = -20.96 - j * 2.697
      const bay = level(s * 5.92, z, (-s * Math.PI) / 2)
      if (j % 2) rail(bay, 2.62)
      else rack(bay, 2.62, 5, 'hat')
    }
    for (const z of [-22.38, -26.49]) {
      const row = level(s * 2.68, z, s * 0.148)
      if (s > 0 && z === -22.38) {
        row.foot(2.49, 0.63)
        for (const x of [-1.16, 1.16]) row.box(x, 0.838, 0, 0.041, 1.676, 0.043, ink)
        row.box(0, 1.67, 0, 2.46, 0.044, 0.052, ink)
        row.box(0, 0.062, 0, 2.51, 0.082, 0.56, ink)
        for (let i = 0; i < 23; i++) {
          const x = -1.07 + i * 0.095
          const color = [0x205960, 0xa7a7a5, ink, 0xd9d0b8][Math.floor(i / 6)]
          row.box(x, 1.576, 0, 0.012, 0.184, 0.02, metal)
          row.put('oval', x, 1.47, 0, 0.091, 0.158, 0.531, color, 0, 0, 0.154)
          row.put('upholstery', x, 1.1 + 0.02 * Math.sin(i), 0, 0.087, 0.68, 0.437, color, 0, 0, 0.154)
        }
      } else rail(row, 2.53)
      display(row, 0, 0.464, z === -22.38 ? 0xdeb912 : 0x237378)
      const table = level(s * 2.68, z + 1.54)
      table.foot(2.23, 0.94)
      for (const h of [0.16, 0.795]) {
        table.put('board', 0, h, 0, 2.23, 0.066, 0.94, ink)
        for (let j = -2; j <= 2; j++)
          for (let k = 0; k < 3 + Math.abs(j); k++)
            table.put(
              'upholstery',
              j * 0.413,
              h + 0.06 + k * 0.051,
              0,
              0.36,
              0.049,
              0.49,
              [0xffdc37, blue, white, 0x27565f, ink][j + 2],
              0,
              0,
              0.024 * k,
            )
      }
      for (const x of [-1.07, 1.07])
        for (const z of [-0.42, 0.42]) table.box(x, 0.4, z, 0.048, 0.8, 0.048, ink)
    }
    f.put('tube', s * 2.22, 3.171, -6.561, 0.402, 13.03, 0.402, white, 0, Math.PI / 2)
    for (let i = 0; i < 10; i++) {
      f.box(s * 3.97, 3.29, -0.84 - i * 1.276, 0.065, 0.098, 1.279, ink)
      f.put('light', s * 3.97, 3.173, -0.84 - i * 1.276, 0.136, 0.151, 0.136, white)
    }
  }
  f.box(0, 3.546, -6.59, 12.6, 0.135, 13.11, ink)
  f.box(0, 2.946, -13.012, 12.58, 1.198, 0.16, blue)
  f.put('board', 0, 1.25, -12.962, 4.21, 2.5, 0.25, ink)
  f.put('stallSign', 0, 1.86, -12.818, 2.64, 0.438, 0.034, 0xff0000)
  const desk = level(0, -28.89)
  desk.foot(4.12, 0.849)
  desk.put('board', 0, 0.504, 0, 4.12, 1.008, 0.849, bronze)
  desk.box(0, 1.026, 0, 4.19, 0.069, 0.912, ink)
  desk.box(0.83, 1.218, 0, 0.429, 0.334, 0.113, ink, 0, -0.128)
  for (const x of [-4.12, 4.12]) rack(level(x, -30.618), 3.85, 5, 'hat')
  for (const z of [-13, -20, -25, -29]) bounce(0, R + 2.9, z, 1.13)
}
