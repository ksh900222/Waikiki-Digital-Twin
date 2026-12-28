import { Batch } from '../geometry.js'
import { umbrella } from './thatch.js'
import { entry, veranda, tread, rise, upper } from './dukesPlan.js'
const { PI, cos, sin } = Math
const wood = 0xa75b26,
  honey = 0xc78a44,
  dark = 0x522b1c,
  cream = 0xfaf1dc,
  bronze = 0x453833
const colors = [0x1681ad, 0xc73426, 0xe2b223, 0x92af30]

function outdoorTable(g, n) {
  g.pole(0, 2.936, 0, 1.13, 0.065, bronze)
  g.pole(0, 2.975, 0, 1.078, 0.022, 0xbdaea0)
  g.pole(0, 2.565, 0, 0.079, 0.733, bronze)
  g.pole(0, 2.23, 0, 0.516, 0.058, bronze)
  g.pole(0.05, 3.073, -0.014, 0.092, 0.17, n % 2 ? 0xffc650 : 0xd75c26)
  g.block(0, 0, 0.56)
  g.shade(0, 0, 1.38, 0.43)
  for (let i = 0; i < 4; i++) {
    const a = g.sub(0, 0, (i * PI) / 2 + 0.09 * sin(i + n))
    const color = colors[(i + n) % 4]
    a.box(0, 2.641, 0.851, 0.464, 0.021, 0.409, color)
    a.box(0, 2.925, 1.067, 0.448, 0.267, 0.018, color, -0.105)
    for (const x of [-0.235, 0.235]) {
      a.beam([x, 2.216, 0.593], [x, 2.808, 0.721], 0.025, bronze)
      a.beam([x, 2.791, 0.692], [x, 2.831, 1.065], 0.025, bronze)
      a.box(x, 2.659, 1.034, 0.033, 0.912, 0.034, bronze, -0.105)
    }
    a.box(0, 3.071, 1.083, 0.501, 0.034, 0.034, bronze)
    a.block(0, 0.879, 0.315)
  }
}
// One flat five-petal print per chair instead of five rounded solids.
function upholstery() {
  const shape = new Batch()
  shape.point(0, 0, 0, 0xffd382)
  for (let j = 0; j < 30; j++) {
    const a = j * PI / 15
    const radius = [0.5, 0.46, 0.35, 0.17, 0.35, 0.46][j % 6]
    shape.point(radius * cos(a), radius * sin(a), 0, cream)
    shape.idx.push(0, j + 1, ((j + 1) % 30) + 1)
  }
  const mesh = shape.geometry()
  mesh.name = 'Duke’s · upholstery'
  return mesh
}
const print = upholstery()
function setting(g) {
  g.solid('koa', 0, upper + 0.754, 0, 1.34, 0.071, 0.835, wood)
  g.pole(0, upper + 0.36, 0, 0.133, 0.73, dark)
  g.block(0, 0, 0.643)
  g.shade(0, 0, 1.26, 0.43)
  for (const s of [-1, 1]) {
    const seat = g.sub(0, 0, s > 0 ? 0 : PI)
    for (const x of [-0.338, 0.338]) {
      const c = seat.sub(x, 0.719)
      c.box(0, upper + 0.46, 0, 0.454, 0.062, 0.419, wood)
      for (const k of [-1, 1]) {
        c.box(0.196 * k, upper + 0.22, -0.176, 0.042, 0.45, 0.045, dark)
        c.box(0.196 * k, upper + 0.491, 0.199, 0.044, 0.98, 0.044, wood)
      }
      // Red and lagoon-blue flower-print backs on the dining chairs.
      c.box(0, upper + 0.726, 0.199, 0.366, 0.342, 0.042, x < 0 ? 0xb43935 : 0x297f8a)
      c.solid(print, 0, upper + 0.729, 0.222, 0.226, 0.226, 1, cream, 0, 0, 0, 29)
      c.box(0, upper + 0.501, 0, 0.433, 0.065, 0.412, 0x432f27)
      c.box(0, upper + 0.95, 0.199, 0.435, 0.091, 0.047, honey)
      seat.box(x, upper + 0.807, 0.245, 0.212, 0.03, 0.092, cream, 0, 0, 0.07 * s)
      seat.pole(x + 0.157, upper + 0.872, 0.133, 0.082, 0.154, 0xc4d5cb)
    }
    seat.block(0, 0.7, 0.545)
  }
  g.box(0.06, upper + 0.915, 0, 0.176, 0.236, 0.039, 0x24635d)
  g.box(0.06, upper + 0.822, 0, 0.212, 0.059, 0.122, honey)
}
function service(g) {
  g.solid('koa', 0, upper + 1.281, 0, 10.55, 2.59, 0.591, dark)
  for (let i = -2; i <= 2; i++) {
    const bay = g.sub(i * 2.06, 0)
    bay.solid('koa', -1.025, upper + 1.34, 0.481, 0.098, 2.77, 0.349, honey)
    bay.solid('glow', 0, upper + 2.237, 0.493, 1.95, 0.048, 0.163, 0xffcc77)
    for (let j = 0; j < 2; j++) {
      const y = upper + 1.09 + j * 0.51
      bay.solid('koa', 0, y, 0.46, 2.04, 0.064, 0.389, wood)
      for (let k = -5; k <= 5; k++) {
        const x = k * 0.165,
          h = 0.226 + 0.09 * sin(k + i * 4 + j)
        const shade = [0x395747, 0x9a5224, 0x798d64, 0xd88829][(k + 9 + i + j) % 4]
        bay.pole(x, y + h / 2 + 0.032, 0.48, 0.107, h, shade)
        bay.pole(x, y + h + 0.084, 0.48, 0.051, 0.112, shade)
        bay.box(x, y + 0.13, 0.534, 0.075, 0.087, 0.009, cream)
      }
    }
  }
  g.solid('koa', 0, upper + 0.509, 2.13, 10.39, 1.02, 0.584, wood)
  g.solid('koa', 0, upper + 1.07, 2.13, 10.6, 0.112, 0.937, honey)
  for (let i = -2; i <= 2; i++) {
    const end = g.sub(i * 2.037, 2.12)
    end.solid('koa', 0, 5.435, 0, 2.063, 0.171, 0.273, dark)
    for (let k = -8; k <= 8; k++)
      end.box(
        k * 0.119,
        5.308,
        0.134,
        0.112,
        0.31 + 0.124 * sin(k * 3.84 + i),
        0.158,
        k % 2 ? 0xae743c : 0x8e5f34,
        0.29,
      )
    end.pole(0.68, 5.102, 0, 0.021, 0.593, bronze)
    end.solid('glow', 0.68, 4.844, 0, 0.146, 0.241, 0.146, 0xffbe65)
    end.box(0.414, 4.257, 0.098, 0.289, 0.047, 0.194, dark)
    end.pole(-0.351, 4.252, -0.041, 0.134, 0.194, cream)
  }
  g.solid('glow', 0, upper + 1, 2.468, 10.35, 0.022, 0.021, 0xffab54)
  for (let k = -6; k <= 6; k++) {
    const s = g.sub(k * 0.79, 3.012)
    s.pole(0, upper + 0.731, 0, 0.429, 0.093, 0x963729)
    for (const x of [-0.145, 0.145])
      for (const z of [-0.145, 0.145]) s.box(x, upper + 0.35, z, 0.052, 0.71, 0.052, dark)
    s.block(0, -0.72, 0.566)
    s.block(0, 0, 0.31)
  }
  for (const x of [-5, 5]) g.solid('koa', x, upper + 0.543, 1.157, 0.441, 1.1, 1.97, wood)
}
function dining(f) {
  const hall = f.sub(-17.95, 101.48)
  hall.box(0, upper - 0.12, 1.96, 27.36, 0.239, 16.91, 0xb29a7c)
  hall.solid('koa', 0, 4.43, -6.538, 27.46, 3.18, 0.272, wood)
  for (const s of [-1, 1]) {
    hall.solid('koa', s * 13.596, 4.488, 0.98, 0.193, 3.14, 15.19, dark)
    for (let j = 0; j < 5; j++) hall.solid('koa', s * 13.417, 4.387, j * 2.5 - 5, 0.233, 2.926, 0.243, honey)
  }
  for (let j = 0; j < 7; j++) {
    const z = -5.09 + j * 2.39
    hall.solid('koa', 0, 5.933, z, 27.47, 0.195, 2.408, j % 2 ? 0xa4653e : 0xb16f41)
    hall.solid('koa', 0, 5.746, z - 1.17, 27.51, 0.237, 0.178, dark)
    for (const x of [-11.7, -6.8, -1.9, 3, 7.9, 12.8])
      hall.solid('glow', x, 5.823, z, 0.185, 0.04, 0.185, 0xffd693)
  }
  for (const x of [-11, -4, 3, 10])
    for (const z of [-2, 5]) {
      const fan = hall.sub(x, z)
      fan.pole(0, 5.612, 0, 0.044, 0.46, bronze)
      fan.pole(0, 5.387, 0, 0.235, 0.123, bronze)
      for (let j = 0; j < 5; j++) fan.sub(0, 0, j * PI * 0.4).box(0, 5.422, 0.395, 0.139, 0.026, 0.611, dark)
      fan.lamp(0, 5.37, 0, 5)
    }
  service(f.sub(-23.49, 95.432))
  for (const u of [-29.14, -26.42, -23.55, -20.6, -17.72, -14.91, -9.63, -6.79])
    for (const v of [103.05, 106.56, 110.01]) setting(f.sub(u, v))
  for (const u of [-15.6, -9.53, -6.74]) setting(f.sub(u, 98.29))
  for (const u of [-27.72, -22.09, -16.26, -8.18]) {
    const g = f.sub(u, 104.88)
    g.solid('koa', 0, 3.53, 0, 2.08, 0.98, 0.43, dark)
    for (let j = -2; j <= 2; j++) g.plant(j * 0.39, 3.996, 0, 0.77 + cos(j) * 0.17, j + 5, true)
    for (const x of [-0.68, 0, 0.68]) g.block(x, 0, 0.4)
  }
  for (const x of [-30.86, -25.1, -19.1, -13.98, -10.69, -5.12]) {
    const post = f.sub(x, 106.55)
    post.solid('koa', 0, 4.428, 0, 0.3, 2.92, 0.333, wood)
    post.block(0, 0, 0.313)
    for (const s of [-1, 1]) {
      post.solid('koa', s * 0.165, 4.43, 0.21, 0.068, 2.813, 0.379, honey)
      post.pane(s * 0.205, 4.432, 0.24, 0.069, 2.52)
    }
  }
  // Host counter, framed memorabilia, menu ledgers and a planted divider
  // behind the step axis. Keep the aisle leading to the bar unobstructed.
  const host = f.sub(entry, 96.68)
  host.solid('koa', 0, 3.564, 0, 2.47, 1.076, 0.724, wood)
  host.solid('koa', 0, 4.126, 0, 2.62, 0.084, 0.852, honey)
  host.box(-0.41, 4.216, 0, 0.466, 0.094, 0.326, dark)
  host.box(0.61, 4.341, 0, 0.5, 0.38, 0.053, bronze, 0.151)
  host.sign(0, 3.739, 0.375, 1.36, 0.362, "DUKE'S", '#643b21', '#e2c07e')
  for (const x of [-0.92, -0.46, 0, 0.46, 0.92]) host.block(x, 0, 0.493)
  for (let i = -2; i <= 2; i++) {
    const frame = host.sub(i * 1.256, -1.534)
    frame.box(0, 4.821, 0, 1.087, 1.213, 0.12, honey)
    frame.box(0, 4.821, 0.067, 0.994, 1.121, 0.021, cream)
    frame.box(0, 4.821, 0.087, 0.878, 0.991, 0.021, i % 2 ? 0x375561 : 0x856443)
    frame.solid('ball', 0, 4.855, 0.108, 0.193, 0.847, 0.032, 0xe0c58f, 0, -0.29)
  }
  for (const x of [-31.188, -4.745]) {
    const wall = f.sub(x, 101.41, x < -12 ? PI / 2 : -PI / 2)
    wall.solid('koa', 0, 4.401, 0, 12.76, 2.96, 0.086, wood)
    for (let j = -2; j <= 2; j++) {
      const trim = [0x466661, 0x793d24, 0x947641, 0x294757, 0x944b2d][j + 2]
      wall.box(j * 2.23, 4.822, 0.049, 1.316, 0.918, 0.096, dark)
      wall.box(j * 2.23, 4.822, 0.108, 1.181, 0.798, 0.03, trim)
      for (let k = 0; k < (j % 2 ? 1 : 3); k++) {
        wall.solid(
          'ball',
          j * 2.23,
          4.64 + k * 0.172 + (j % 2 ? 0.172 : 0),
          0.14,
          0.932,
          0.149,
          0.045,
          k === 1 ? cream : honey,
          0,
          0.092 * j,
        )
      }
    }
  }
  // Painted upholstery and a built-in bench along the end of the aisle.
  for (const x of [-30.69, -5.26]) {
    const bench = f.sub(x, 100.79, x < -12 ? PI / 2 : -PI / 2)
    bench.solid('koa', 0, 3.259, 0, 3.11, 0.44, 0.622, dark)
    bench.box(0, 3.511, 0, 3.06, 0.11, 0.604, 0xa63325)
    for (const j of [-1, 0, 1]) {
      bench.box(j, 3.83, -0.253, 0.976, 0.556, 0.13, j ? 0xaf4138 : 0x32798c)
      bench.block(j, 0, 0.507)
      for (let i = 0; i < 5; i++) {
        const a = i * PI * 0.4
        bench.solid(
          'ball',
          j + 0.094 * sin(a),
          3.836 + 0.094 * cos(a),
          -0.181,
          0.118,
          0.186,
          0.018,
          cream,
          0,
          -a,
        )
      }
    }
    for (const j of [-1, 1]) {
      const t = bench.sub(j * 0.785, 0.828)
      t.pole(0, 3.427, 0, 0.089, 0.79, bronze)
      t.solid('koa', 0, 3.817, 0, 1.197, 0.072, 0.73, honey)
      t.block(0, 0, 0.593)
      t.pole(0.349, 3.957, 0, 0.106, 0.206, cream)
      t.plant(0.349, 4.038, 0, 0.234, j)
    }
  }
  for (const x of [-31.45, -4.425]) for (let j = 0; j <= 12; j++) f.block(x, 106.8 + j * 0.42, 0.295)
  {
    const g = f.sub(-8, 95.115)
    g.box(0, 4.83, 0, 1.74, 1.11, 0.135, dark)
    g.sign(0, 4.83, 0.078, 1.59, 0.974, 'ALOHA', '#1e655f', '#fbdf9e')
  }
}
function railing(g, w, n) {
  g.box(0, 2.612, 0, w, 0.86, 0.28, cream)
  g.solid('koa', 0, 3.958, 0, w, 0.092, 0.177, honey)
  for (let i = 0; i < 5; i++) g.box(0, 3.157 + i * 0.154, 0.062, w, 0.012, 0.012, 0xbebbb2)
  for (let i = 0; i <= n; i++) {
    const x = w * (i / n - 0.5)
    g.box(x, 3.49, 0, 0.082, 0.94, 0.082, dark)
    if (i < n) {
      const m = x + w / n / 2
      g.pane(m, 3.468, 0, w / n - 0.085, 0.813)
      g.block(m, 0, (w / n) * 0.54)
    }
  }
  for (let j = 0; j < Math.floor(w / 0.49); j++) {
    const x = -w / 2 + 0.25 + j * 0.49
    g.box(x, 2.585, 0.55, 0.51, 0.762, 0.84, cream)
    g.plant(x, 2.963, 0.536, 0.89 + 0.31 * sin(j * 3.73), j + 1, true)
    g.plant(x + 0.14, 2.958, 0.814, 0.426 + 0.12 * cos(j), j + 4)
    if (j % 4 === 0)
      for (let k = 0; k < 7; k++) {
        const a = k * 2.4
        g.solid(
          'ball',
          x + 0.187 * sin(a),
          3.24 + 0.043 * k,
          0.64 + 0.149 * cos(a),
          0.135,
          0.491,
          0.09,
          k % 2 ? 0x933135 : 0xb23a54,
          0.6 * cos(a),
          0.63 * sin(a),
        )
      }
    g.block(x, 0.55, 0.38)
  }
}
function front(f) {
  const gate = f.sub(entry, veranda)
  for (let i = 0; i < 6; i++) {
    const h = rise * (6 - i)
    gate.box(0, 2.2 + h / 2, (i + 0.5) * tread, 2.25, h, tread + 0.006, 0xbdb199)
    gate.box(0, 2.197 + h, (i + 1) * tread, 2.26, 0.029, 0.047, cream)
  }
  for (const s of [-1, 1]) {
    gate.pole(s * 1.23, 4.386, 0, 0.138, 2.888, honey)
    gate.block(s * 1.23, 0, 0.214)
    gate.box(s * 1.235, 3.281, 3 * tread, 0.25, 0.177, 2.12, cream, Math.atan2(rise, tread))
    for (let i = 0; i < 6; i++) {
      const h = 1.41 - i * rise
      gate.box(s * 1.235, 2.2 + h / 2, (i + 0.5) * tread, 0.225, h, tread + 0.01, cream)
      gate.block(s * 1.235, (i + 0.5) * tread, 0.172)
    }
  }
  // The closer April 2026 image shows a squared tail, a rounded nose,
  // a dark stringer and raised turquoise lettering on the surfboard.
  gate.solid('koa', -0.229, 5.421, 0.091, 3.084, 0.531, 0.192, 0xe8b768)
  for (let i = 0; i < 16; i++) {
    const t = (i + 0.5) / 16
    const height = 0.531 * Math.sqrt(1 - t * t)
    gate.solid('koa', 1.31 + t * 0.601, 5.421, 0.091, 0.04, height, 0.192, 0xe8b768)
  }
  gate.box(0.052, 5.42, 0.191, 3.662, 0.017, 0.008, 0x9c6836)
  gate.sign(0, 5.421, 0.205, 1.544, 0.429, "DUKE’S", '#dfaa60', '#007894', 'bold SIZE Arial')
  for (const side of [-1, 1]) {
    gate.beam([1.306*side, 5.655, 0.08], [1.306*side, 5.888, 0.08], 0.027, bronze)
    gate.plant(side*1.629, 2.938, 0.814, 1.257, side+6, true)
    gate.plant(side*1.608, 2.259, 1.461, 0.972, side+3)
    gate.pole(side*1.613, 2.408, 1.451, 0.379, 0.439, bronze)
    gate.block(side*1.61, 1.45, 0.217)
  }
  gate.lamp(0, 5.244, 0.131, 5.2)
  railing(f.sub(-22.54, veranda), 17.854, 12)
  railing(f.sub(-7.688, veranda), 6.648, 5)
  for (const x of [-29.71, -26.27, -22.83, -19.39, -15.95, -8.99, -5.87]) {
    const g = f.sub(x, 111.49)
    g.pole(0, 4.182, 0, 0.097, 2.293, honey)
    g.solid(umbrella, 0, 5.26, 0, 1.165, 1, 1.165, x % 2 < -0.9 ? 0xa89982 : 0x928672, 0, 0, x, 98)
    g.block(0, 0, 0.194)
  }
  // Slatted uniform and towel station, three waiting chairs and
  // downturned canvas braces visible in the beach panorama.
  const stand = f.sub(-16.45, 113.49, 0.13)
  stand.box(0, 2.691, 0, 0.767, 0.981, 0.633, dark)
  for (let i = -5; i <= 5; i++)
    stand.solid('koa', i * 0.07, 2.707, 0.33, 0.063, 0.946, 0.046, i % 2 ? wood : honey)
  stand.solid('koa', 0, 3.197, 0, 0.814, 0.059, 0.701, honey)
  for (let j = 0; j < 4; j++)
    stand.box(0.124, 3.25 + 0.062 * j, 0, 0.39, 0.058, 0.379, j % 2 ? 0x209991 : 0x087679)
  stand.block(0, 0, 0.5)
  for (let j = 0; j < 3; j++) {
    const seat = f.sub(-17.55 - j * 0.825, 113.478, 0.11)
    seat.box(0, 2.638, 0, 0.712, 0.128, 0.625, 0x36251a)
    seat.box(0, 2.981, -0.283, 0.713, 0.671, 0.123, 0x2e231e, 0.12)
    seat.box(0, 2.736, 0, 0.636, 0.102, 0.558, [0x2b84b2, 0x98ac39, 0xb23637][j])
    for (const side of [-1, 1]) {
      seat.box(side * 0.331, 2.649, 0, 0.071, 0.866, 0.58, 0x382c25)
      seat.solid('koa', side * 0.331, 3.095, 0, 0.1, 0.046, 0.624, honey)
    }
    seat.block(0, 0, 0.409)
  }
  const fascia = f.sub(-17.95, 111.91)
  fascia.box(0, 6.073, 0, 27.44, 0.529, 0.364, cream)
  fascia.box(0, 7.145, -1.13, 27.441, 2.25, 0.224, 0x48392c)
  for (let i = -6; i <= 6; i++) {
    const g = fascia.sub(i * 2.1, 0)
    if (i % 2 === 0) {
      for (const s of [-1, 1]) g.beam([s * 0.121, 6.24, 0.186], [s * 0.55, 8.21, 0.842], 0.063, wood)
    }
    g.box(-1.04, 6.715, 0, 0.076, 0.98, 0.078, 0x497679)
    g.box(0, 7.157, 0, 2.105, 0.078, 0.085, 0x477475)
    for (let k = -3; k <= 3; k++)
      g.box(k * 0.269, 6.741, 0, 0.039, 1.048, 0.049, 0x5c8887, 0, k < 0 ? -0.61 : 0.61)
    g.box(0, 7.813, 0.438, 2.079, 1.14, 0.064, 0x393437, 0.37)
    g.box(0, 8.35, 0.644, 2.091, 0.109, 0.093, 0xae2736)
  }
}
export function dukes(f, map) {
  dining(f)
  front(f)
  const tables = [
    [-27.65, 116],
    [-24.48, 116.63],
    [-21.09, 116.54],
    [-17.63, 116.82],
    [-27.1, 119.53],
    [-23.54, 119.9],
    [-20.12, 120.32],
    [-16.73, 120.15],
    [-26.63, 123.37],
    [-23.25, 123.45],
    [-19.78, 123.4],
    [-7.24, 114.62],
    [-3.87, 114.25],
    [-0.58, 113.42],
  ]
  tables.forEach(([u, v], i) => outdoorTable(f.sub(u, v, i * 0.57), i))
  for (const [x, z, h] of [
    [-15.12, 113.45, 10.2],
    [-8.62, 113.38, 11.2],
    [-26.34, 113.51, 9.34],
    [-27.93, 126.53, 11.21],
    [-19.93, 125, 9.37],
    [-9.01, 119.91, 12.42],
    [-2.629, 116.17, 10.64],
    [3.35, 113.21, 11.58],
  ]) {
    map.streetTrees.push([...f.at(x, z), true, h])
    f.block(x, z, 0.28)
  }
}
