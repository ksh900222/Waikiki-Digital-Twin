// Branch-specific layouts inferred from A-104 and Marriott visitor images.
// The shop furniture and display contents are modelled in metres.
import { royalCoffee, beachCoffee, lobbyCoffee } from './coffeeFront.js'
const ivory = 0xf5ecda,
  green = 0x185445,
  walnut = 0x865139,
  oak = 0xb88857,
  steel = 0x959491,
  ink = 0x232527,
  R = Math.PI / 2
export const coffeeFinishes = {
  [royalCoffee]: [0x685141, 0x413127, 0x75533b, 0.49, 0],
  [beachCoffee]: [0xe4dfd2, 0xf3efe7, 0x474445, 0.25, 1],
  [lobbyCoffee]: [0xbd9669, 0xfff1d2, 0xae9780, 0.58, 1],
}
export const coffeeViews = {
  [royalCoffee]: {
    entry: ['루어스 거리 쪽 입구', 0, -0.48, -0.08, -0.12],
    order: ['주문대와 에스프레소 머신', -0.45, -3.65, -0.16, -0.045],
    tumblers: ['하와이 텀블러 진열대', 0.22, -1.85, 1.42, -0.25],
    glass: ['테라스와 쇼윈도', -1.36, -2.68, 3.06, -0.132],
  },
  [beachCoffee]: {
    entry: ['칼라카우아 쪽 유리문', 0, -0.48, 0.133, -0.12],
    order: ['진열장과 주문대', -0.86, -4.45, 0.368, -0.11],
    case: ['베이커리와 냉장 음료', 0.93, -5.47, 0.72, -0.28],
    cups: ['머그와 텀블러', 1.87, -2.48, 1.81, -0.174],
    glass: ['창가에서 본 파라솔', -2.34, -2.61, 3.1, -0.08],
  },
  [lobbyCoffee]: {
    entry: ['로비에서 본 카운터', 0, -0.41, 0, -0.08],
    order: ['주문과 픽업', -0.56, -1.81, 0.12, -0.1],
    cart: ['바퀴 달린 판매대', 0.11, -1.11, 1.91, -0.24],
    glass: ['유리 진열장', -1.43, -1.66, -0.592, -0.19],
  },
}
const both = [-1, 1]
function cup(g, x, y, z, tone, h = 0.134, lid = true) {
  g.put('cone', x, y + h / 2, z, 0.103, h, 0.103, tone, Math.PI)
  g.put('tube', x, y + h, z, 0.111, 0.015, 0.111, lid ? ink : ivory)
  g.put('tube', x, y + h * 0.54, z + 0.045, 0.049, 0.009, 0.049, green, 0, R)
}
function goods(g, len, rows, special = false) {
  const count = Math.floor(len / 0.176),
    height = 0.23 + rows * 0.328
  g.foot(len, 0.47)
  for (const s of both)
    g.put('board', s * (len / 2 - 0.045), height * 0.5, 0, 0.053, height, 0.34, special ? ink : oak)
  const tones = special
    ? [0x904a4c, 0x485c79, 0x3a7d7a, 0xce7856, 0xd6ae62]
    : [0x176e70, 0xaa576c, 0xb98a43, 0x8ab6a0, 0x59637e]
  for (let i = 0; i <= rows; i++) {
    const y = 0.218 + 0.328 * i
    g.put('board', 0, y, 0, len, 0.033, 0.442, special ? walnut : oak)
    if (i === rows) continue
    for (let j = 0; j < count; j++) {
      const x = len * ((j + 0.5) / count - 0.5),
        color = tones[(i + Math.floor(j / 3)) % 5]
      if (i === 1) {
        for (let k = 0; k < 2; k++) {
          g.put('tube', x, y + 0.084 + k * 0.132, 0.098, 0.124, 0.129, 0.124, j % 3 ? ivory : ink)
          g.put('loop', x + 0.061, y + 0.084 + k * 0.132, 0.098, 0.067, 0.086, 0.039, ivory)
          g.put('tube', x, y + 0.084 + k * 0.132, 0.161, 0.053, 0.008, 0.053, green, 0, R)
        }
      } else {
        cup(g, x, y + 0.019, 0.077, color, 0.221 + 0.014 * (j % 3))
        for (let k = 0; k < 3; k++)
          g.put('tube', x, y + 0.085 + k * 0.043, 0.077, 0.091 + 0.007 * k, 0.012, 0.091 + 0.007 * k, ivory)
      }
    }
  }
}
function bakery(g, x, y) {
  g.box(x, y + 0.03, 0, 1.74, 0.062, 0.776, ink)
  for (const s of both) g.put('glass', x + s * 0.847, y + 0.394, 0, 0.012, 0.716, 0.737, ivory)
  g.put('glass', x, y + 0.407, 0.355, 1.702, 0.698, 0.013, ivory)
  for (let k = 0; k <= 3; k++) {
    const level = y + 0.065 + 0.226 * k
    g.put('glass', x, level, 0, 1.711, 0.015, 0.732, ivory)
    g.put('metal', x, level, 0.368, 1.725, 0.022, 0.015, ink)
    if (k === 3) break
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 0.331
      g.box(u, level + 0.024, 0.043, 0.299, 0.018, 0.512, 0x46382e)
      for (const s of both) {
        if ((k + j + 3) % 3 === 0)
          g.put('pastry', u, level + 0.093, 0.067 + s * 0.128, 0.189, 0.189, 0.164, 0xbf7437, 0, R)
        else if (k === 1)
          g.put('cone', u, level + 0.097, 0.067 + s * 0.128, 0.146, 0.103, 0.146, 0x8b4922, Math.PI)
        else
          for (let t = -1; t <= 1; t++)
            g.put(
              'oval',
              u + t * 0.054,
              level + 0.092,
              0.067 + s * 0.128 + 0.026 * t * t,
              0.123,
              0.106,
              0.16,
              t ? 0xc37d37 : 0xe7a757,
            )
      }
      g.box(u, level + 0.058, 0.308, 0.132, 0.065, 0.011, ivory, 0, -0.2)
      for (let t = 0; t < 3; t++)
        g.box(u, level + 0.046 + t * 0.012, 0.318 - t * 0.0024, t ? 0.076 : 0.097, 0.004, 0.002, ink)
    }
  }
  g.put('light', x, y + 0.712, 0.288, 1.682, 0.022, 0.019, ivory)
}
function machine(g, x, y) {
  g.put('metal', x, y + 0.234, 0, 0.814, 0.46, 0.374, steel)
  g.box(x, y + 0.413, 0.214, 0.818, 0.181, 0.176, ink)
  g.put('metal', x, y + 0.027, 0.254, 0.79, 0.049, 0.209, steel)
  for (const s of both) {
    g.put('tube', x + s * 0.181, y + 0.294, 0.251, 0.094, 0.067, 0.094, ink)
    g.put('metal', x + s * 0.181, y + 0.44, 0.305, 0.238, 0.053, 0.012, steel)
    g.put('cone', x + s * 0.191, y + 0.597, -0.045, 0.257, 0.244, 0.257, 0x41251b, Math.PI)
    g.put('tube', x + s * 0.191, y + 0.726, -0.045, 0.273, 0.028, 0.273, ink)
    cup(g, x + s * 0.181, y + 0.052, 0.244, ivory, 0.117, false)
  }
}
function service(f, x, z, len, wood, top, caseX) {
  const { island, frame, till, h, B, bounce } = f
  const g = island(x, z, 0, len, wood, top, 0.976)
  const back = island(x, B + 0.54, 0, len, wood, top, 0.916)
  const left = caseX > 0 ? -1 : 1
  bakery(g, caseX, 0.976)
  till(x - 0.41 * left, z, 0.976)
  for (let j = 0; j < 3; j++) {
    const u = left * (0.69 + j * 0.153)
    g.put('tube', u, 1.026, 0, 0.132, 0.095, 0.132, ink)
    for (let k = 0; k < 7 + j * 2; k++)
      g.put('cone', u, 1.103 + k * 0.016, 0, 0.107, 0.117, 0.107, ivory, Math.PI)
  }
  for (let j = 0; j < 2; j++) {
    const u = left * (1.22 + j * 0.28)
    back.put('metal', u, 1.194, 0.057, 0.232, 0.542, 0.305, steel)
    back.box(u, 1.281, 0.223, 0.204, 0.246, 0.053, ink)
    back.put('tube', u, 1.514, 0.057, 0.211, 0.192, 0.211, 0x482c1f)
    for (let t = -1; t <= 1; t++) back.put('light', u + 0.052 * t, 1.33, 0.255, 0.019, 0.019, 0.013, ivory)
  }
  for (let i = 0; i < 4; i++)
    cup(g, left * (len / 2 - 0.23 - i * 0.155), 0.976, 0.15, ivory, 0.121 + i * 0.019)
  machine(back, 0, 0.916)
  for (const s of both) {
    const a = s * (len / 2 - 0.66)
    for (let j = -2; j <= 2; j++) {
      const u = a + j * 0.152
      back.put('tube', u, 1.105, 0.041, 0.127, 0.375, 0.127, j % 2 ? 0x492416 : 0xac6a32)
      back.put('tube', u, 1.154, 0.041, 0.129, 0.128, 0.129, ivory)
      back.put('tube', u, 1.347, 0.041, 0.046, 0.113, 0.046, ink)
      back.box(u + 0.037, 1.408, 0.041, 0.103, 0.025, 0.024, ink)
    }
  }
  // A single bank of individually drawn panels, with task lights over the bar.
  const reach = Math.min(len - 0.23, 5.06)
  f.box(x, 2.28, B + 0.203, reach, 0.933, 0.175, ink)
  f.put('menu', x, 2.28, B + 0.298, reach - 0.072, 0.86, 0.031, ivory)
  for (let i = -1; i <= 1; i++) {
    const u = x + i * 1.34
    f.put('spot', u, h - 0.123, z, 0.177, 0.118, 0.177, ivory)
  }
  f.box(x, h - 0.062, z, len, 0.102, 0.096, steel)
  bounce(x, h - 0.22, z, 0.87)
  return g
}
function reveals(f, r, metal) {
  for (const s of both) {
    f.box(s * r, 1.56, 0.017, 0.055, 3.11, 0.085, metal)
    f.box((s * (f.W + r)) / 2, 0.151, -0.02, f.W - r, 0.302, 0.058, metal)
  }
  f.box(0, 2.363, 0, f.w, 0.077, 0.089, metal)
}
export const coffeePlans = {
  [royalCoffee](f) {
    reveals(f, 0.875, ink)
    f.box(0, 1.55, f.B - 0.079, 5.16, 3.1, 0.129, 0x353334)
    service(f, 0, -4.83, 4.64, oak, 0x967f68, 1.321)
    goods(f.frame(2.232, -2.21, -R), 1.96, 4, true)
    f.island(-2.121, -1.66, R, 2.205, walnut, 0x483c35, 0.934)
    for (let j = 0; j < 3; j++) cup(f.frame(), -2.15, 0.934, -1.807 + j * 0.195, ivory)
    f.planter(1.99, -0.672)
  },
  [beachCoffee](f) {
    reveals(f, 0.96, steel)
    const g = service(f, 0.05, -6.88, 6.98, 0xc2b4a1, 0xd6cec1, 2.33)
    g.box(2.33, 0.564, 0.468, 1.82, 0.704, 0.269, ink)
    for (let i = 0; i < 2; i++) {
      g.box(2.33, 0.291 + i * 0.312, 0.587, 1.84, 0.035, 0.315, steel)
      for (let j = 0; j < 12; j++) {
        const x = 1.526 + j * 0.145
        g.put(
          'tube',
          x,
          0.416 + i * 0.312,
          0.62,
          0.107,
          0.202,
          0.107,
          [0xf3e3c1, 0xc28855, 0x74a9ac, 0x517645][Math.floor(j / 3)],
        )
        g.put('tube', x, 0.538 + i * 0.312, 0.62, 0.062, 0.044, 0.062, ivory)
      }
    }
    for (let y = 0; y < 2; y++)
      for (let j = 0; j < 8; j++) {
        const xx = 0.23 + j * 0.14
        g.put(
          'stock',
          xx,
          1.101 + y * 0.082,
          0.272 - y * 0.221,
          0.127,
          0.224,
          0.094,
          [0x7c3423, 0x568875, 0xeac880, 0x987245][j % 4],
          0,
          -0.15,
        )
        g.box(xx, 1.118 + y * 0.082, 0.328 - y * 0.221, 0.088, 0.042, 0.008, ivory)
      }
    f.frame(2.38, -6.29).foot(1.86, 0.33)
    goods(f.frame(3.932, -2.06, -R), 2.394, 5)
    for (const z of [-1.31, -3.94]) f.table(-3.31, z, 0x98684c, 0x302e2e, true)
    f.box(0, 2.02, f.B, 8.64, 2.15, 0.113, 0x213c33)
  },
  [lobbyCoffee](f) {
    service(f, 0, -2.965, 6.02, walnut, 0x3b3029, -1.886)
    goods(f.frame(1.539, -1.34, -0.21), 1.274, 3, true)
    for (const s of both)
      for (const t of both)
        f.put('tube', 1.54 + s * 0.484, 0.102, -1.34 + t * 0.122, 0.101, 0.069, 0.103, ink, 0, R)
    f.island(3.316, -1.803, -R, 2.209, oak, ink, 1.019)
    f.till(3.32, -1.271, 1.019)
    for (let i = 0; i < 22; i++) f.put('board', -3.574, 0.074 + i * 0.139, -0.129, 0.489, 0.128, 0.06, walnut)
    f.planter(-3.29, -0.868)
    for (let i = -1; i <= 1; i++) f.box(i * 1.05, 1.952, -5.169, 0.021, 1.75, 0.05, oak)
    for (let j = 0; j < 4; j++) f.box(0, 1.205 + j * 0.421, -5.222, 4.161, 0.017, 0.06, oak)
  },
}

// Illustrated drink cards use the existing 512 by 160 menu band.
export function coffeeMenu(c, name) {
  const light = name === royalCoffee
  c.fillStyle = '#272825'
  c.fillRect(0, 96, 512, 160)
  c.textAlign = 'center'
  for (const [i, title] of ['ESPRESSO', 'COLD BREW', 'LATTE', 'MATCHA', 'BAKERY'].entries()) {
    const x = 52 + 102 * i
    const ad = i === 1 || i === 3
    c.fillStyle = ad ? (i === 1 ? '#f3b8a1' : '#c2d5bf') : light ? '#f4e9d2' : '#233731'
    c.fillRect(x - 48, 101, 96, 149)
    const fg = light || ad ? '#3a3327' : '#fff2db'
    c.fillStyle = fg
    c.font = 'bold 13px Arial'
    c.fillText(title, x, 120, 88)
    if (ad) {
      c.fillStyle = i === 1 ? '#793527' : '#55815b'
      c.fillRect(x - 21, 153, 42, 67)
      c.fillStyle = '#fff9ed'
      c.fillRect(x - 24, 147, 48, 8)
      c.fillRect(x - 21, 202, 42, 12)
      c.fillStyle = '#20493e'
      c.fillRect(x - 6, 175, 12, 12)
    } else
      for (let j = 0; j < 8; j++) {
        const y = 144 + j * 12
        c.fillRect(x - 39, y, 34 + ((i + j * 13) % 24), 2)
        c.fillRect(x + 28, y, 11, 2)
      }
  }
}
