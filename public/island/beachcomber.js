// 2300 Kalakaua. The hotel and cafe both describe the upper lobby route.
// The 2019 panoramas establish the counter, lounge and pool relationship.
// Depth, rise, number of treads and seating intervals are estimates.
import { floorAt } from './laylow.js'
export const aroma = 'Hawaiian Aroma Caffe Beachcomber'
export const cafeRoute = {
  flights: [
    [1.96, 28],
    [16.12, 3],
  ],
  get rise() {
    return floorAt(this, -this.door)
  },
  door: 28.12,
  width: 5.832,
}
const R = cafeRoute.rise,
  L = floorAt(cafeRoute, -12),
  D = cafeRoute.door
const white = 0xfff8eb,
  sand = 0xd1c6af,
  oak = 0xa86539,
  walnut = 0x633923,
  metal = 0x929799,
  ink = 0x252225,
  teal = 0x397979,
  olive = 0x416536
export const aromaViews = {
  entry: ['칼라카우아 · 로비로 올라가기', -0.78, -0.65, 0, 0.254],
  case: ['유리 난간과 거리', -0.79, -6.446, 2.817, -0.386],
  lobby: ['체크인 데스크', -0.769, -11.54, 0.953, -0.061],
  salon: ['카페 입구와 바', -0.14, -13.137, 0.079, 0.186],
  counter: ['목재 바와 스툴', -0.59, -19.26, 0.445, -0.084],
  bar: ['메뉴판과 에스프레소 머신', -0.863, -21.695, 1.52, -0.058],
  lounge: ['화분 벽과 라운지', -0.966, -24.548, -2.275, -0.088],
  glass: ['수영장 쪽 유리문', -1.244, -25.476, 0.644, -0.159],
  water: ['수영장과 선베드', 3.218, -29.35, -0.547, -0.294],
  deck: ['수영장 데크에서 카페 보기', -0.43, -30.27, 2.96, 0.026],
}
export function beachPortal(f) {
  const g = f.sub(0, 0.443)
  for (const s of [-1, 1]) {
    g.solid('plaster', s * 4.104, 4.373, 0.138, 0.894, 4.286, 0.768, 0xf1eee0)
    g.box(s * 4.104, 2.613, 0.17, 0.962, 0.781, 0.837, metal)
    g.lamp(s * 3.716, 5.831, 0.626, 4)
  }
  for (let i = -16; i <= 16; i++) g.solid('koa', i * 0.252, 6.154, 0.77, 0.113, 0.192, 1.65, walnut)
  g.box(0, 6.312, 0.593, 9.104, 0.206, 1.45, ink)
  g.room(0, 4.135, 0, 7.32, 3.8, aroma, 3, [], [0, 3.618, 0.04, 0])
}
export function livingWall(f) {
  const g = f.sub(0, 0, -0.036)
  g.solid('plaster', 0, 8.598, 0.99, 9.13, 4.62, 0.87, 0x264a2f)
  for (let i = -15; i <= 15; i++)
    for (let j = 0; j < 11; j++) {
      const seed = Math.sin(i * 36.82 + j * 17.33)
      g.solid(
        'ball',
        i * 0.29,
        6.623 + j * 0.398,
        1.487 + seed * 0.053,
        0.52,
        0.61,
        0.227,
        seed > 0.3 ? 0x457036 : seed < -0.37 ? 0x2b522b : 0x355a28,
        0,
        seed,
      )
    }
  g.sign(-1.63, 8.863, 1.724, 3.26, 0.611, 'BEACH', '#2d522f', '#fffef1', 'bold SIZE Arial')
  g.sign(-1.63, 8.183, 1.724, 3.26, 0.611, 'COMBER', '#2d522f', '#fffef1', 'bold SIZE Arial')
}
export function aromaAtlas(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  ;['Hawaiian Aroma Caffe', 'ALOHA', 'E Komo Mai', 'CAFE + BAR'].forEach((word, j) => {
    c.fillStyle = j % 2 ? '#292321' : '#edcc94'
    c.fillRect(0, 64 * j, 512, 64)
    c.fillStyle = j % 2 ? '#fff5d8' : '#4b3222'
    c.font = 'bold 49px Georgia'
    c.fillText(word, 256, j * 64 + 32, 486)
  })
}
function climb({ frame }) {
  const g = frame()
  for (const [start, count] of cafeRoute.flights) {
    const first = start < 10,
      width = first ? 4.46 : 3.5
    const end = start + count * 0.296
    const top = floorAt(cafeRoute, -end)
    for (let i = 0; i < count; i++) {
      const z = -start - (i + 0.5) * 0.296,
        y = floorAt(cafeRoute, z - 0.148)
      g.put(first ? 'metal' : 'board', 0, y / 2, z, width, y, 0.296, first ? 0x60646b : oak)
      g.box(0, y - 0.017, z + 0.149, width, 0.028, 0.016, first ? 0xe5c068 : sand)
      if (!first && i === 1) g.put('stallSign', 0, y - 0.074, z + 0.162, 0.736, 0.128, 0.009, 0x00ff00)
    }
    if (!first) continue
    for (const x of [-2.16, 0, 2.16]) {
      const rail = frame(x, -(start + end) / 2),
        len = Math.hypot(top, end - start),
        pitch = Math.atan2(top, end - start)
      rail.foot(0.108, end - start)
      rail.put('glass', 0, top / 2 + 0.57, 0, 0.073, 0.98, len, metal, 0, pitch)
      rail.box(0, top / 2 + 1.124, 0, 0.126, 0.074, len, ink, 0, pitch)
      rail.put('light', 0, top / 2 + 0.174, 0, 0.135, 0.028, len, 0xaff6ff, 0, pitch)
      for (const z of [-start, -end])
        g.put('metal', x, floorAt(cafeRoute, z) + 0.584, z, 0.096, 1.094, 0.098, metal)
    }
    for (const s of [-1, 1]) {
      const wall = frame(4.27 * s, -end / 2)
      wall.foot(4.06, end)
      wall.put('lining', 0, 4.266, 0, 4.06, 8.532, end, white)
      for (let i = 0; i < 15; i++) {
        const z = -0.53 - i * 0.64
        wall.box(-s * 2.043, 3.94, z + end / 2, 0.069, 7.88, 0.107, oak)
      }
    }
    g.put('floor', 0, L / 2, -(end + 16.12) / 2, 12.6, L, 16.12 - end, sand)
    g.put('floor', 0, R / 2, -(17.008 + 37) / 2, 12.6, R, 37 - 17.008, 0xafa59a)
  }
}
function foliage(g, x, y, z, r) {
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4
    g.put(
      'frond',
      x + 0.21 * r * Math.sin(a),
      y + 0.19 * r,
      z + 0.21 * r * Math.cos(a),
      0.168 * r,
      (0.52 + i * 0.028) * r,
      0.062 * r,
      i % 2 ? olive : 0x729241,
      0,
      0.727 + 0.046 * i,
      a,
    )
  }
}
function hotel({ frame, bounce }) {
  const g = frame()
  for (let i = -20; i <= 20; i++) g.put('board', i * 0.298, L + 3.703, -13.14, 0.146, 0.097, 5.63, oak)
  const desk = frame(4.268, -13.174, -Math.PI / 2)
  desk.foot(4.4, 1.043)
  desk.box(0, L + 0.53, 0, 4.4, 1.06, 1.043, teal)
  desk.box(0, L + 1.074, 0, 4.46, 0.081, 1.105, white)
  desk.put('breaker', 0, L + 2.042, -1.904, 4.93, 1.605, 0.084, teal)
  for (const i of [-1, 0, 1]) {
    desk.put('metal', i * 1.297, L + 1.25, 0, 0.063, 0.351, 0.069, metal)
    desk.box(i * 1.297, L + 1.464, 0, 0.542, 0.328, 0.066, ink, 0, -0.147)
  }
  const bench = frame(-4.51, -13.283, Math.PI / 2)
  bench.foot(3.96, 1.04)
  bench.put('upholstery', 0, L + 0.433, 0, 3.96, 0.238, 1.04, teal)
  for (let i = -17; i <= 17; i++) {
    const a = Math.sin(i * 0.332)
    bench.put(
      'board',
      i * 0.113,
      L + 0.606 + a * 0.103,
      -0.406,
      0.057,
      1.195 + a * 0.196,
      0.083,
      walnut,
      0,
      -0.131,
    )
  }
  for (const s of [-1, 1]) {
    const wing = frame(s * 4.022, -16.566)
    wing.foot(4.556, 0.896)
    wing.put('lining', 0, L + 2.029, 0, 4.556, 4.058, 0.89, white)
    wing.put('tube', -s * 1.675, L + 1.889, 0.886, 0.827, 3.778, 0.827, white)
    foliage(wing, -s * 1.033, L + 0.476, 1.113, 1.86)
  }
  g.box(0, L + 3.588, -16.52, 3.516, 1.308, 0.911, white)
  g.put('stallSign', 0, L + 3.365, -16.051, 3.452, 0.592, 0.033, 0)
  bounce(0, L + 2.819, -13.775, 3.33)
}
function bar({ frame }) {
  const g = frame(2.531, -22.323, -Math.PI / 2)
  frame(5.697, -22.323).foot(0.911, 7.66)
  g.foot(7.133, 1.276)
  g.box(0, R + 0.547, 0, 7.1, 1.094, 1.216, white)
  for (let i = 0; i < 8; i++) g.box(0, R + 0.064 + i * 0.133, 0.611, 7.07, 0.009, 0.009, 0xa3978b)
  g.put('board', 0, R + 1.134, 0, 7.27, 0.135, 1.369, oak)
  g.put('light', 0, R + 1.037, 0.623, 6.883, 0.029, 0.039, 0xffdb99)
  for (let i = -3; i <= 3; i++) {
    const x = 0.89 * i
    const seat = frame(1.36, -22.323 + x)
    seat.foot(0.414, 0.411)
    for (const s of [-1, 1])
      for (const t of [-1, 1]) seat.box(s * 0.161, R + 0.38, t * 0.161, 0.055, 0.76, 0.055, walnut)
    seat.box(0, R + 0.779, 0, 0.461, 0.083, 0.443, oak)
    seat.box(-0.163, R + 0.254, 0, 0.042, 0.042, 0.327, oak)
    g.put('glass', x, R + 1.312, 0.048, 0.081, 0.216, 0.081, white)
  }
  for (let j = 0; j < 4; j++) {
    const x = j * 1.639 - 2.464
    g.put('tube', x, R + 3.232, 0.136, 0.021, 1.106, 0.021, ink)
    g.put('light', x, R + 2.573, 0.136, 0.216, 0.268, 0.216, 0xffc56a)
    for (let k = 0; k < 16; k++) {
      const a = (k * Math.PI) / 8
      g.put(
        'board',
        x + 0.209 * Math.cos(a),
        R + 2.597,
        0.136 + 0.209 * Math.sin(a),
        0.043,
        0.45,
        0.039,
        oak,
        0,
        0.112,
        a,
      )
    }
  }
  g.box(0, R + 0.493, -3.166, 7.66, 0.986, 0.911, walnut)
  for (let i = -3; i <= 3; i++)
    for (let k = 0; k < 3; k++) {
      const x = i * 0.934,
        y = R + 1.065 + k * 0.507
      g.put('board', x, y, -3.366, 0.934, 0.056, 0.423, oak)
      for (let t = -2; t <= 2; t++) {
        const u = x + t * 0.154,
          c = [0x6c893e, 0xd69a40, 0x552512, 0x4a7674, 0x994038][(i + t + k + 5) % 5],
          h = 0.242 + 0.063 * Math.sin(i * 46 + t * 7 + k)
        g.box(u, y + h / 2 + 0.029, -3.283, 0.099, h, 0.099, c)
        g.box(u, y + h + 0.093, -3.283, 0.04, 0.129, 0.04, c)
      }
    }
  g.box(2.152, R + 2.511, -2.993, 2.203, 1.181, 0.112, ink, 0, -0.107)
  for (let i = -2; i <= 2; i++)
    for (let j = 0; j < 8; j++) {
      g.box(
        2.152 + i * 0.406,
        R + 2.133 + j * 0.108,
        -2.921 + j * 0.011,
        0.251 + 0.081 * Math.sin(i * 7 + j),
        0.026,
        0.012,
        sand,
      )
    }
  g.put('tube', -0.552, R + 2.062, -2.995, 1.242, 0.112, 1.242, oak, 0, Math.PI / 2)
  g.put('tube', -0.552, R + 2.062, -2.925, 1.107, 0.045, 1.107, white, 0, Math.PI / 2)
  for (let i = 0; i < 12; i++)
    g.box(
      -0.552 + 0.389 * Math.sin(i * 0.524),
      R + 2.062 + 0.389 * Math.cos(i * 0.524),
      -2.884,
      0.036,
      0.163,
      0.011,
      walnut,
      -i * 0.524,
    )
  g.put('stallSign', -0.552, R + 2.07, -2.857, 0.746, 0.231, 0.042, 0xff0000)
  for (let i = -2; i <= 2; i++) {
    const x = -1.142 + i * 0.178
    g.put('tube', x, R + 1.33, -0.082, 0.134, 0.274, 0.134, walnut)
    g.put('tube', x, R + 1.489, -0.082, 0.058, 0.068, 0.058, metal)
  }
  g.put('stallSign', 0, R + 2.927, -3.523, 2.277, 0.419, 0.066, 0xff0000)
  g.box(2.375, R + 1.457, -0.158, 0.912, 0.516, 0.537, ink)
  for (const x of [2.12, 2.51]) g.put('tube', x, R + 1.822, -0.138, 0.229, 0.224, 0.229, metal)
}
function lounge({ frame, bounce }) {
  const g = frame()
  for (let j = 0; j < 6; j++) {
    const z = -18.537 - j * 1.518
    const arm = frame(-4.946, z, Math.PI / 2)
    arm.foot(1.17, 1.11)
    arm.put('board', 0, R + 0.271, 0, 1.16, 0.377, 1.08, oak)
    arm.put('upholstery', 0, R + 0.51, 0, 1.148, 0.196, 1.039, ink)
    arm.put('upholstery', 0, R + 0.826, -0.417, 1.141, 0.717, 0.216, 0x332d2c, 0, -0.19)
    for (const side of [-1, 1]) arm.put('board', side * 0.537, R + 0.651, 0, 0.076, 0.094, 0.955, walnut)
    for (let i = 0; i < 2; i++) {
      const y = R + 1.58 + i * 0.812 + 0.201 * Math.sin(j * 8 + i)
      g.put('cone', -6.048, y, z, 0.278, 0.258, 0.276, oak, Math.PI)
      foliage(g, -6.019, y + 0.108, z, 1.05)
    }
    if (j % 2) continue
    const table = frame(-3.192, z - 0.673)
    table.foot(1.141, 1.679)
    table.put('tube', 0, R + 0.369, 0, 0.124, 0.738, 0.124, ink)
    table.box(0, R + 0.754, 0, 1.141, 0.074, 1.679, white)
    for (const s of [-1, 1]) {
      const chair = frame(-2.207, z - 0.673 + s * 0.396)
      chair.foot(0.523, 0.554)
      chair.put('upholstery', 0, R + 0.468, 0, 0.511, 0.115, 0.534, 0xbc7649)
      chair.put('upholstery', 0.232, R + 0.704, 0, 0.081, 0.469, 0.523, walnut)
      for (const a of [-1, 1])
        for (const b of [-1, 1]) chair.box(a * 0.185, R + 0.204, b * 0.197, 0.027, 0.408, 0.027, ink)
    }
  }
  for (const z of [-19.21, -25.12]) {
    const palm = frame(-4.116, z)
    palm.foot(0.654, 0.654)
    palm.put('cone', 0, R + 0.321, 0, 0.625, 0.642, 0.625, oak, Math.PI)
    for (let j = 0; j < 6; j++) {
      const a = j * 1.047
      palm.put(
        'tube',
        0.128 * Math.sin(a),
        R + 1.35,
        0.128 * Math.cos(a),
        0.028,
        1.55,
        0.028,
        olive,
        0,
        0.168,
        a,
      )
      for (let k = 0; k < 9; k++) {
        const b = 0.218 + 0.081 * k
        for (const s of [-1, 1])
          palm.put(
            'frond',
            b * Math.sin(a) + s * 0.098 * Math.cos(a),
            R + 2.087 + 0.234 * Math.sin(k * 0.438),
            b * Math.cos(a) - s * 0.098 * Math.sin(a),
            0.095,
            0.483,
            0.047,
            k % 2 ? olive : 0x668945,
            0.83 * s,
            0.96,
            a,
          )
      }
    }
  }
  for (const z of [-20.46, -25.261]) {
    g.put('tube', -1.158, R + 3.325, z, 0.061, 0.784, 0.061, ink)
    for (let i = 0; i < 4; i++)
      g.box(
        -1.158 + 0.479 * Math.sin((i * Math.PI) / 2),
        R + 2.914,
        z + 0.479 * Math.cos((i * Math.PI) / 2),
        0.148,
        0.051,
        0.942,
        walnut,
        0,
        0,
        (i * Math.PI) / 2,
      )
  }
  bounce(0.32, R + 2.519, -22.023, 3.746)
}
function deck({ frame, bounce }) {
  const g = frame()
  for (const s of [-1, 1]) {
    const side = frame(s * 3.536, -D)
    side.foot(5.528, 0.116)
    side.put('lining', s * 1.458, R + 1.613, 0, 3.384, 3.226, 0.108, white)
    for (const x of [0.772, 1.856, 2.916]) g.put('metal', s * x, R + 1.09, -D, 0.063, 2.18, 0.121, metal)
    g.put('glass', s * 1.844, R + 1.09, -D, 2.138, 2.18, 0.015, white)
    foliage(g, s * 3.36, R + 0.29, -D + 0.539, 1.577)
  }
  g.box(0, R + 2.972, -D, 12.6, 1.584, 0.131, white)
  g.put('board', 0, R + 2.773, -D + 0.357, 3.313, 0.116, 0.507, walnut)
  g.put('stallSign', 0, R + 2.65, -D - 0.124, 3.474, 0.475, 0.059, 0xffff00, 0, 0, Math.PI)
  for (const s of [-1, 1]) {
    g.box(s * 4.636, R + 1.409, -D - 0.137, 3.18, 2.826, 0.158, sand)
    g.put('light', s * 3.553, R + 2.435, -D - 0.244, 0.199, 0.333, 0.074, white)
    g.put('tube', s * 3.387, R + 0.208, -D - 0.516, 0.496, 0.421, 0.496, oak)
    foliage(g, s * 3.387, R + 0.468, -D - 0.516, 1.462)
  }
  const pool = frame(0.518, -33.69)
  pool.foot(7.325, 4.377)
  pool.box(0, R + 0.041, 0, 7.325, 0.082, 4.377, sand)
  pool.put('deckWater', 0, R + 0.084, 0, 7.088, 0.014, 4.125, teal)
  for (const x of [1.41, 1.98]) {
    pool.put('metal', x, R + 0.414, 2.085, 0.057, 0.827, 0.056, steelTone)
    pool.put('metal', x, R + 0.801, 1.819, 0.056, 0.056, 0.582, steelTone)
  }
  for (let i = 0; i < 3; i++) {
    const bed = frame(-4.662, -31.616 - i * 1.73, Math.PI / 2)
    bed.foot(0.866, 2.09)
    bed.box(0, R + 0.215, 0, 0.864, 0.23, 2.087, ink)
    bed.put('upholstery', 0, R + 0.367, 0.368, 0.838, 0.102, 1.29, teal)
    bed.put('upholstery', 0, R + 0.546, -0.578, 0.833, 0.119, 0.858, teal, 0, 0.491)
  }
  for (const x of [-5.55, -3.42, 3.55, 5.332]) {
    const h = 2.178 + 0.982 * Math.abs(Math.sin(x * 3))
    g.box(x, R + h / 2, -36.828, 1.707, h, 0.104, 0xb8b39e)
    for (let j = 0; j < 6; j++)
      for (let i = -1; i <= 1; i++) {
        g.put(
          (i + j + Math.floor(x)) % 4 === 0 ? 'light' : 'box',
          x + i * 0.47,
          R + h - 0.242 - j * 0.222,
          -36.759,
          0.374,
          0.149,
          0.031,
          (i + j + Math.floor(x)) % 4 === 0 ? 0xf6c380 : 0x293444,
        )
      }
  }
  for (const x of [-5.824, 5.724]) {
    const shade = frame(x, -33.58)
    shade.foot(0.35, 0.35)
    shade.box(0, R + 1.226, 0, 0.061, 2.452, 0.061, walnut)
    shade.put('cone', 0, R + 2.173, 0, 2.673, 0.692, 2.673, 0xa78155)
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6
      shade.box(0.65 * Math.sin(a), R + 2.09, 0.65 * Math.cos(a), 0.041, 0.041, 1.431, walnut, 0, 0.477, a)
    }
  }
  g.put('sky', 0, R + 2.668, -36.932, 12.58, 2.915, 0.079, white)
  for (let i = -7; i <= 7; i++) {
    g.box(i * 0.86, R + 0.693, -36.63, 0.043, 1.386, 0.044, ink)
    foliage(g, i * 0.82, R + 0.178, -36.266, 1.56)
  }
  g.box(0, R + 1.391, -36.63, 12.588, 0.051, 0.042, ink)
  bounce(0, R + 1.422, -32.11, 2.341)
  bounce(-3, R + 2.876, -21.89, 1.397)
}
const steelTone = 0xbec5c6
export function aromaPlan(f) {
  climb(f)
  hotel(f)
  bar(f)
  lounge(f)
  deck(f)
}
