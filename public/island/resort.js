// Kalākaua walk-in entrance and Kaʻiulani Avenue motor court. Local metres
// fitted to the mapped podiums. Furniture and architectural dimensions are estimates.
import * as T from '../three.module.min.js'
import { parasol, ceramic, carving } from './models.js'
import { interior } from './shops.js'
const { PI, cos, sin } = Math
const teak = 0x935330,
  walnut = 0x502c21,
  ivory = 0xfff9ec,
  iron = 0x292e2c,
  bronze = 0xb98a57
const tube = new T.CylinderGeometry(0.5, 0.5, 1, 20)
tube.material = new T.MeshStandardMaterial({ roughness: 0.31, metalness: 0.24 })

function lantern(g, x, y, z) {
  g.solid('glow', x, y, z, 0.16, 0.36, 0.16, 0xffd58c)
  for (const s of [-1, 1]) {
    g.box(x, y + s * 0.19, z, 0.22, 0.04, 0.22, iron)
    for (const k of [-1, 1]) g.box(x + 0.087 * k, y, z + 0.087 * s, 0.014, 0.38, 0.014, iron)
  }
  g.lamp(x, y, z, 4)
}
function pot(g, x, z, size, i) {
  g.solid(ceramic, x, 2.235, z, size, size * 0.82, size, i % 2 ? 0x664331 : 0x9c6140)
  g.plant(x, 2.235 + size * 0.63, z, size * 1.62, i, true)
  g.plant(x, 2.235 + size * 0.62, z, size * 0.78, i + 1)
  g.block(x, z, size * 0.47 + 0.14)
}
// Fold-out painted menu with hinges, batten frame and sample bowls.
function menu(g) {
  for (const s of [-1, 1]) {
    for (const k of [-1, 1]) g.box(0.298 * k, 2.785, 0.147 * s, 0.039, 1.11, 0.044, teak, -s * 0.228)
    g.box(0, 2.87, 0.123 * s, 0.58, 0.886, 0.047, iron, -s * 0.228)
    g.box(0, 3.31, 0, 0.655, 0.05, 0.069, walnut)
    g.box(0, 2.42, 0.25 * s, 0.64, 0.066, 0.052, walnut)
  }
  for (const [i, label] of ['KAI FRESH', 'AÇAI  BOWLS', 'SMOOTHIES', 'KONA  COFFEE'].entries()) {
    const y = 3.18 - 0.181 * i
    g.sign(
      0,
      y,
      0.092 + 0.231 * (3.18 - y),
      0.53,
      i ? 0.083 : 0.152,
      label,
      '#252c28',
      i ? '#f4ead5' : '#94e4cb',
      'bold SIZE Arial',
    )
  }
  g.block(0, 0, 0.39)
}
function terrace(g, blue) {
  g.solid(parasol, 0, 4.99, 0, 0.79, 0.83, 0.79, blue)
  g.solid(tube, 0, 3.62, 0, 0.054, 2.75, 0.054, iron)
  g.solid(tube, 0, 2.99, 0, 0.75, 0.057, 0.75, 0x755042)
  g.solid(tube, 0, 2.285, 0, 0.5, 0.08, 0.5, iron)
  g.block(0, 0, 0.45)
  for (let k = 0; k < 8; k++) {
    const a = (k * PI) / 4,
      r = k % 2 ? 1.72 : 1.225
    g.beam([0, 4.98, 0], [r * cos(a), 4.47, r * sin(a)], 0.026, iron)
    g.beam([0, 4.08, 0], [r * 0.58 * cos(a), 4.62, r * 0.58 * sin(a)], 0.022, iron)
  }
  for (const s of [-1, 1]) {
    const h = g.sub(0.064, 0.685 * s, (s === 1 ? PI : 0) + s * 0.26)
    for (const j of [-1, 1]) {
      for (const k of [-1, 1]) h.beam([0.203 * j, 2.25, 0.21 * k], [0.203 * j, 2.71, -0.17 * k], 0.025, iron)
      h.beam([0.203 * j, 2.68, -0.18], [0.203 * j, 3.144, -0.273], 0.026, iron)
    }
    for (let j = 0; j < 6; j++) {
      h.solid('koa', 0, 2.703, 0.067 * j - 0.16, 0.44, 0.025, 0.061, 0x7c4c32)
      h.solid('koa', 0, 2.886 + 0.046 * j, -0.215 - 0.01 * j, 0.43, 0.04, 0.019, walnut, -0.17)
    }
    h.block(0, 0, 0.31)
  }
}
function counter(g) {
  g.solid('koa', 0, 4.07, 0.16, 9.62, 3.66, 0.31, walnut)
  interior(g, 0, 0, 4.092, 0.35, 7.55, 2.68, 'Kai Fresh')
  for (let j = -5; j <= 5; j++) {
    g.solid('koa', j * 0.852, 5.364, 0.981, 0.075, 0.17, 1.7, teak)
    if (j % 2 === 0) {
      g.solid(tube, j * 0.852, 5.234, 1.392, 0.159, 0.09, 0.159, iron)
      g.solid('glow', j * 0.852, 5.184, 1.392, 0.13, 0.02, 0.13, 0xffe0ad)
      g.lamp(j * 0.852, 5.12, 1.392, 3.6)
    }
  }
  g.solid('koa', 0, 5.546, 1.07, 9.4, 0.213, 1.842, walnut)
  g.solid('koa', 0, 5.32, 1.938, 9.48, 0.36, 0.19, 0x4e3426)
  g.sign(0, 5.31, 2.05, 2.59, 0.347, 'KAI  FRESH', '#355b53', '#f3f3df', 'bold SIZE Arial')
  g.solid('koa', 0, 2.816, 1.09, 7.89, 1.16, 1.28, walnut)
  for (let i = -29; i <= 29; i++)
    g.solid('koa', i * 0.132, 2.863, 1.75, 0.116, 1.02, 0.068, i % 3 ? teak : 0x754031)
  g.solid('shell', 0, 3.42, 1.283, 8.16, 0.108, 1.378, ivory)
  g.sign(0, 2.918, 1.804, 1.55, 0.412, 'Kai Fresh', '#f9f6eb', '#246b71', 'italic bold SIZE Georgia')
  for (const side of [-1, 1]) {
    g.solid('koa', side * 3.936, 4.359, 1.473, 0.237, 1.954, 0.25, teak)
    g.solid('koa', side * 3.155, 4.477, 0.713, 1.262, 1.132, 0.058, iron)
    for (const [i, text] of ['FRESH  JUICE', 'PINEAPPLE', 'MANGO', 'LILIKO‘I', 'COCONUT'].entries())
      g.sign(side * 3.155, 4.855 - i * 0.19, 0.753, 1.135, 0.155, text, '#222826', i ? '#ece6db' : '#ffcb71')
    for (let j = 0; j < 7; j++) {
      const x = side * (1.59 + j * 0.287)
      g.solid(tube, x, 3.567, 1.59, 0.147, 0.19, 0.147, [0xe9a737, 0xdc7c47, 0x7c4160][j % 3])
      g.solid(tube, x, 3.667, 1.59, 0.16, 0.022, 0.16, ivory)
      g.pole(x + 0.025, 3.732, 1.59, 0.009, 0.143, 0x29675d)
    }
    pot(g, 4.31 * side, 1.333, 0.86, side + 3)
  }
  for (let x = -3.8; x < 4; x += 0.47) g.block(x, 1.69, 0.42)
}
function jewelry(g) {
  // The Kalākaua shop is already registered. Reuse its room coordinates
  // so that this perpendicular opening shows the reverse of its cabinet.
  g.room(0, 3.721, 0.219, 10.88, 2.967, { main: 'Hawaii’s Gold & Gems' }, 1, 0)
  g.solid('koa', 0, 5.393, 0.592, 11.18, 0.45, 1.266, walnut)
  for (const k of [-1, 0, 1]) {
    const h = g.sub(k * 3.616, 0)
    h.solid('koa', 0, 2.525, 0.39, 3.61, 0.61, 0.39, teak)
    h.solid('brass', 0, 2.839, 0.39, 3.6, 0.027, 0.41, bronze)
    h.pane(0, 3.986, 0.396, 3.49, 2.26)
    for (const s of [-1, 1]) {
      h.solid('koa', 1.77 * s, 3.716, 0.397, 0.084, 2.97, 0.166, walnut)
      h.solid('glow', 1.17 * s, 5.152, 0.902, 0.13, 0.039, 0.126, ivory)
    }
    h.sign(0, 2.552, 0.592, 2.47, 0.331, 'Hawaii’s Gold & Gems', '#791931', '#ffde89')
    for (let i = -1; i <= 1; i++) h.block(i, 0.47, 0.4)
  }
}
function stone(g, w, h) {
  g.solid('shell', 0, 2.287 + h / 2, 0, w, h, 0.677, 0x68635f)
  for (let j = 0; j < 8; j++) {
    let x = -w / 2
    while (x < w / 2 - 0.02) {
      const l = Math.min(w / 2 - x, 0.37 + 0.21 * cos(12.7 * j + x * 71.62)),
        y = 2.28 + ((j + 0.5) * h) / 8
      g.solid(
        'shell',
        x + l / 2,
        y,
        0,
        l - 0.012,
        h / 8 - 0.014,
        0.731 + 0.061 * cos(j + x * 17),
        [0x9a9490, 0x7d7875, 0x888689][Math.abs(Math.round(x * 6 + j)) % 3],
      )
      x += l
    }
  }
  g.solid('shell', 0, 2.291 + h, 0, w + 0.042, 0.085, 0.842, 0xada49a)
  for (let x = 0.18; x < w; x += 0.42) g.block(x - w / 2, 0, 0.53)
}
function gardenGate(f) {
  // Four shallow treads with a continuous ramp and white pipe handrail.
  for (let i = 0; i < 4; i++) {
    const h = 0.067 * (i + 1)
    f.solid('shell', -0.818, 2.296 + h / 2, -i * 0.397, 2.314, h, 0.404, 0xbca28b)
    f.box(-0.818, 2.296 + h, -i * 0.397 + 0.18, 2.32, 0.015, 0.034, ivory)
  }
  f.solid('shell', 1.18, 2.416, -0.6, 1.62, 0.045, 1.632, 0x999187, 0.164)
  f.solid('shell', 0, 2.421, -1.872, 4, 0.282, 0.96, 0xc8b8a5)
  f.solid('shell', 0, 2.405, -3.348, 4, 0.054, 2.045, 0xbeae96, -0.132)
  for (const s of [-1, 1]) {
    const h = f.sub(s * 2.29, -1.14)
    stone(h.sub(0, 0, PI / 2), 2.92, 1.625)
    const board = h.sub(0, 1.476)
    board.solid('brass', 0, 3.66, 0, 0.745, 1.087, 0.066, bronze)
    board.box(0, 3.656, 0.043, 0.672, 1.016, 0.025, 0x274032)
    board.sign(0, 4.012, 0.059, 0.644, 0.158, s < 0 ? 'SPLASH  BAR' : 'PRINCESS', '#254532')
    board.display(0, 3.613, 0.062, 0.549, 0.581, s < 0 ? 3 : 5)
    lantern(h, 0, 4.172, 0.5)
    for (let i = 0; i < 6; i++) h.plant(0.65 * s, 2.343, 1.4 - i * 0.46, 1.11 + 0.5 * sin(i * 4), i + 8, true)
    h.solid(tube, -0.448 * s, 3.26, -1, 0.078, 1.6, 0.078, ivory)
    for (let j = 0; j < 9; j++) h.pole(-0.441 * s, 3.12, 0.195 - j * 0.141, 0.035, 1.23, ivory)
    h.box(-0.441 * s, 3.772, -0.39, 0.054, 0.052, 1.301, ivory)
  }
  const pt = (t) => [0.35, 3.26 + Math.max(0, Math.min(0.266, t * 0.16)), 0.37 - t]
  for (let i = 0; i < 16; i++) {
    const [x, y, z] = pt(i * 0.153)
    f.solid(tube, x, y - 0.49, z, i % 5 ? 0.024 : 0.044, 0.955, i % 5 ? 0.024 : 0.044, ivory)
    if (i) f.beam(pt((i - 1) * 0.153), pt(i * 0.153), 0.054, ivory, tube)
    if (i % 3 === 0) f.block(x, z, 0.18)
  }
}
function passage({ strip }, map) {
  const f = strip(84.46, -16)
  counter(strip(89, -23.52).sub(0, 0, -PI / 2))
  jewelry(strip(80, -22.47).sub(0, 0, PI / 2))
  terrace(f.sub(2.418, -0.95, 0.15), 0x0876a7)
  terrace(f.sub(2.46, -4.12, -0.047), 0x1c96b4)
  menu(f.sub(1.754, -2.685, -0.47))
  menu(f.sub(2.983, 1.27, 0.136))
  f.solid('koa', 2.193, 2.891, 0.77, 0.082, 1.313, 0.082, walnut)
  f.box(2.193, 3.47, 0.77, 1.672, 0.248, 0.063, ivory)
  f.sign(2.193, 3.466, 0.811, 1.632, 0.217, '←  Princess Kaiulani Hotel', '#173632', '#f7f4df')
  f.block(2.193, 0.77, 0.23)
  for (const u of [-3.3, 3.3]) {
    map.streetTrees.push([...f.at(u, 2.67), u < 0, u > 0 ? 12.165 : 10.49])
    f.block(u, 2.67, 0.42)
  }
  const k = f.sub(-2.52, -11.83, 0.24)
  k.solid('plaster', 0, 2.709, 0, 1.725, 0.883, 0.74, ivory)
  k.solid('plaster', 0, 4.692, 0, 1.889, 0.187, 0.969, ivory)
  k.sign(0, 4.68, 0.49, 1.87, 0.18, 'HAIR BRAID · HENNA TATTOO', '#faf8f1', '#322a49')
  k.box(0, 3.83, -0.29, 1.66, 1.39, 0.08, 0xffdf67)
  for (let i = -2; i <= 2; i++)
    for (let j = 0; j < 3; j++) {
      const x = i * 0.309,
        y = 3.434 + j * 0.409
      k.box(x, y, -0.243, 0.263, 0.363, 0.025, 0xffefc7)
      const shade = (i + j) % 2 ? 0x995534 : 0x392332
      if (i < 0) {
        k.solid('ball', x, y + 0.042, -0.216, 0.181, 0.193, 0.04, shade)
        for (let q = -1; q <= 1; q++)
          for (let r = 0; r < 6; r++) {
            k.solid(
              'ball',
              x + q * 0.049 + 0.008 * (r % 2),
              y - 0.027 * r,
              -0.191,
              0.034,
              0.041,
              0.019,
              r === 5 ? 0xeb7454 : shade,
            )
          }
      } else {
        for (let r = 0; r < 8; r++) {
          const a = (r * PI) / 4
          k.solid('ball', x + 0.069 * sin(a), y + 0.069 * cos(a), -0.216, 0.032, 0.09, 0.02, shade, -a)
        }
        k.solid('ball', x, y, -0.211, 0.036, 0.036, 0.014, shade)
      }
    }
  for (const s of [-1, 1]) {
    k.box(0.84 * s, 3.89, 0.381, 0.053, 1.54, 0.054, ivory)
    k.box(0.414 * s, 2.73, 0.381, 0.747, 0.665, 0.042, 0xede9e5)
    k.box(0.168 * s, 2.93, 0.416, 0.119, 0.027, 0.036, iron)
  }
  k.box(0, 3.183, 0, 1.789, 0.07, 0.845, ivory)
  k.block(0, 0, 0.94)
  gardenGate(f.sub(0, -14.145))
}
function fascia(g, w) {
  g.solid('plaster', 0, 6.622, 0, w, 1.291, 0.31, ivory)
  for (const side of [-1, 1]) {
    const panel = (w - 5.57) / 2
    g.box(side * (2.613 + panel * 0.5), 6.653, 0.162, panel, 0.759, 0.033, 0x262729)
    for (let i = 0; i < 11; i++)
      g.solid(
        'brass',
        side * (2.613 + panel * 0.5),
        6.327 + i * 0.067,
        0.194,
        panel,
        0.029,
        0.079,
        0x595552,
        0.32,
      )
    if (panel > 3) g.box(side * (2.613 + panel * 0.5), 6.653, 0.235, 0.082, 0.795, 0.053, ivory)
    g.box(0, 6.643 + 0.564 * side, 0.159, w + 0.053, 0.075, 0.063, ivory)
  }
  g.solid('glow', 0, 6.642, 0.206, 5.104, 0.78, 0.115, 0xfff5dc)
  g.sign(0, 6.65, 0.271, 5, 0.711, 'Sheraton Princess Kaiulani', '#fffbee', '#3c2c2b')
}
function doors(g, width, room) {
  interior(g, room, 0, 4.086, 0.34, width, 3.652)
  for (let j = -3; j <= 3; j++) g.solid('brass', (j * width) / 6, 4.099, 0.65, 0.046, 3.676, 0.088, 0x664636)
  g.box(0, 5.19, 0.656, width, 0.075, 0.094, walnut)
  for (const s of [-1, 1]) {
    g.solid('brass', 0.14 * s, 3.624, 0.753, 0.033, 0.848, 0.052, bronze)
    for (const y of [3.26, 3.98]) g.box(0.14 * s, y, 0.717, 0.032, 0.033, 0.154, bronze)
  }
}
function drive({ strip }, map) {
  const f = strip(119.6, -55.67)
  // Coffered underside with warm, recessed strips and square lights.
  f.solid('plaster', 0, 6.52, 1.166, 17.7, 1.039, 16.045, ivory)
  fascia(f.sub(0, 9.176), 18.036)
  fascia(f.sub(8.843, 1.179, PI / 2), 15.99)
  for (let i = -2; i <= 2; i++) {
    f.box(i * 4.12, 5.968, 4.58, 0.181, 0.248, 8.97, ivory)
    for (let j = 0; j < 3; j++) {
      const z = j * 2.751 + 1.76
      if (i === 2) continue
      const g = f.sub(i * 4.12 + 2.064, z)
      for (const s of [-1, 1]) {
        g.solid('glow', 0, 5.917, s * 1.203, 3.81, 0.04, 0.061, 0xffdb94)
        g.box(0, 5.934, s * 1.311, 4.111, 0.184, 0.072, ivory)
        g.solid('glow', s * 1.041, 5.983, 0, 0.236, 0.043, 0.231, 0xfff2c7)
      }
      g.lamp(0, 5.736, 0, 6)
    }
  }
  for (const x of [-8.13, -3.87, 3.87, 8.13]) {
    for (const z of [1.34, 8.34]) {
      if (z > 4 && Math.abs(x) < 5) continue
      const g = f.sub(x, z)
      for (const [y, h, w] of [
        [4.16, 3.9, 0.547],
        [2.634, 0.781, 0.671],
        [3.053, 0.072, 0.704],
        [5.687, 0.484, 0.644],
        [5.862, 0.161, 0.842],
      ])
        g.solid('shell', 0, y, 0, w, h, w, ivory)
      g.block(0, 0, 0.59)
      lantern(g, 0, 4.255, 0.356)
      g.shade(0, 0, 1.38, 0.78)
    }
  }
  // The entry doors and stone landing sit back from the drop-off lane.
  for (let i = -1; i <= 1; i++) doors(f.sub(i * 5.52, 0), 5.456, [5, 3, 6][i + 1])
  f.solid('plaster', 0, 5.475, 0.38, 17.38, 0.855, 0.81, ivory)
  for (const side of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      const x = side * (3.64 + j * 1.574)
      pot(f, x, 2.385, 1.057, j + 4)
    }
    f.beam([2.26 * side, 3.293, 1.366], [2.26 * side, 3.03, 3.525], 0.054, bronze, tube)
    for (let i = 0; i < 3; i++) {
      f.solid(tube, side * 2.26, 2.804 - i * 0.112, 1.412 + i * 0.997, 0.048, 0.938, 0.048, bronze)
      f.block(side * 2.26, 1.412 + i * 0.997, 0.185)
    }
  }
  for (let i = 0; i < 4; i++) {
    const z = 1.79 + i * 0.413
    f.solid('shell', 0, 2.233 + 0.039 * (4 - i), z, 6.347, 0.078 * (4 - i), 0.421, 0xc7b49b)
    f.box(0, 2.232 + 0.078 * (4 - i), z + 0.173, 6.35, 0.018, 0.04, 0xf5dcb7)
  }
  f.solid('shell', 0, 2.363, 0.899, 16.8, 0.353, 1.51, 0xd9c4a3)
  for (let i = -7; i <= 11; i++)
    for (let j = 0; j <= 5; j++) {
      const x = i * 1.52,
        z = 1.04 + j * 1.55
      f.solid(
        'plaster',
        x,
        2.203,
        z,
        1.507,
        0.063,
        1.539,
        [0x93908e, 0x8a8582, 0x98938e][Math.abs(i * 5 + j) % 3],
      )
    }
  // Red kerb wraps around the landscaped edge on the ocean side.
  for (let j = -9; j < 15; j++) {
    const x = j * 1.288,
      z = 9.56 + 0.013 * x * x,
      a = -Math.atan(0.026 * x)
    const g = f.sub(x, z, a)
    g.solid('plaster', 0, 2.273, 0, 1.308 + 0.0004 * x * x, 0.195, 0.182, 0xc3362b)
    g.solid('shell', 0, 2.247, 0.773, 1.362 + 0.0004 * x * x, 0.162, 1.411, 0xaf9a83)
    g.plant(0, 2.316, 0.685, 0.99 + sin(78 * j) * 0.274, j + 17, true)
    g.plant(0.35, 2.317, 0.421, 0.548, j + 27)
    if (j % 4 === 0) {
      g.solid('brass', -0.472, 2.615, 0.396, 0.082, 0.745, 0.083, iron)
      lantern(g, -0.472, 3.16, 0.396)
    }
    g.block(0, 0.52, 0.809)
    if ([-9, -5, 3, 8, 12].includes(j)) map.streetTrees.push([...g.at(-0.28, 1.169), true, 8.9 + 2.6 * sin(j)])
  }
  const corner = strip(128.86, -60.85).sub(0, 0, PI / 2)
  doors(corner, 9.71, 3)
  corner.solid('plaster', 0, 5.599, 0.543, 9.86, 0.915, 1.226, ivory)
  for (const x of [-4.6, 0, 4.6]) pot(corner, x, 1.121, 0.964, x + 9)
  // Continue under the two differently aligned hotel wings.
  for (const [u, v, count, turn] of [
    [126.45, -76.6, 3, 0],
    [132.61, -113.54, 7, 0.076],
  ]) {
    const wing = strip(u, v).sub(0, 0, PI / 2 + turn)
    for (let i = 0; i < count; i++) {
      const g = wing.sub((i - (count - 1) / 2) * 7.28, 0)
      doors(g, 7.266, [5, 0, 3, 1, 6, 7, 3][(i + count) % 7])
      g.solid('plaster', 0, 5.818, 1.522, 7.283, 0.549, 3.17, ivory)
      g.solid('plaster', 0, 2.216, 2.264, 7.278, 0.08, 4.74, 0xcbbeaa)
      g.solid('shell', -3.46, 3.887, 2.76, 0.445, 3.44, 0.447, ivory)
      g.solid('koa', 0, 5.513, 3.02, 7.28, 0.23, 0.16, walnut)
      g.block(-3.46, 2.76, 0.445)
      lantern(g, -3.458, 4.071, 3.033)
      pot(g, -2.68, 3.648, 1.12, i + 1)
      if (i % 2 === 0) map.streetTrees.push([...g.at(2.92, 4.143), true, 8.47 + i * 0.799])
    }
  }
}
export function resort(work, map) {
  courtyard(work.strip(0, 0))
  passage(work, map)
  drive(work, map)
  const board = work.strip(68.36, -40.08).sub(0, 0, 1.96)
  board.solid('koa', 0, 3.75, 0, 2.632, 0.995, 0.184, walnut)
  board.sign(0, 3.75, 0.101, 2.446, 0.807, 'SPLASH BAR', '#d8b78b', '#452716', 'bold SIZE Arial')
  board.sign(0.683, 4.023, 0.11, 0.783, 0.163, ' POOLSIDE ', '#277265')
  for (const x of [-0.947, 0.947]) board.pole(x, 2.8, 0, 0.078, 1.71, iron)
  board.block(0, 0, 1.11)
}

// Folded red ti leaves with a central vein and a tapered rolled tip.
const blade = (() => {
  const vertices = [],
    indices = [],
    colors = []
  for (let j = 0; j <= 14; j++) {
    const t = j / 14
    for (let i = -2; i <= 2; i++) {
      const u = i / 2,
        width = 0.139 * Math.pow(sin(PI * t), 0.7)
      vertices.push(u * width + 0.036 * t * t, 0.8 * t - 0.69 * t ** 3 + 0.034 * u * u, 0.84 * t)
      colors.push(0.6 + 0.33 * t + (i === 0 ? 0.21 : 0), i === 0 ? 1.31 : 0.76, 0.71 + 0.26 * cos(t))
      const n = vertices.length / 3 - 1
      if (i > -2 && j) indices.push(n - 6, n - 5, n, n - 6, n, n - 1)
    }
  }
  const shape = new T.BufferGeometry()
  shape.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  shape.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  shape.setIndex(indices)
  shape.computeVertexNormals()
  shape.material = new T.MeshStandardMaterial({ roughness: 0.48, vertexColors: true, side: T.DoubleSide })
  return shape
})()
function ti(g, x, z, h) {
  const y = 2.325 + h
  g.beam([x, 2.33, z], [x + 0.07, y, z], 0.039, 0x623f31)
  for (let i = 0; i < 18; i++) {
    const d = 0.51 + 0.145 * sin(i * 82)
    g.solid(
      blade,
      x + 0.07,
      y + i * 0.012,
      z,
      d,
      d,
      d,
      [0xa3303d, 0x76293d, 0xbe4353, 0x6e2433][i % 4],
      0.39 - 0.101 * i,
      0,
      i * 2.399,
    )
  }
}
function courtyard(f) {
  f.solid(carving, 82.23, 2.326, -36.71, 1, 1, 1, 0xf3a884, 0, 0, 0.48, 89)
  f.block(82.23, -36.71, 0.544)
  for (const [x, z] of [
    [81, -37.95],
    [88.61, -36.67],
    [93.71, -37.25],
    [80.2, -35.13],
  ]) {
    ti(f, x, z, 1.848)
    ti(f, x - 0.43, z + 0.12, 1.183)
    ti(f, x + 0.344, z - 0.063, 0.664)
    for (let k = 0; k < 7; k++) f.plant(x + 0.556 * sin(k), 2.32, z + 0.479 * cos(k), 0.72, k + 2)
  }
  for (let i = 0; i < 19; i++) {
    const x = 75.1 + i * 0.424,
      z = -38.16 + 0.016 * (i - 9) ** 2
    f.solid('shell', x, 2.453, z, 0.435, 0.27, 0.23, 0x99755e, 0, 0, -0.07 * (i - 9))
    f.plant(x, 2.398, z + 0.241, 0.583 + 0.148 * sin(i * 4), i)
    f.block(x, z, 0.245)
  }
  // Slatted screen, canopy and towel return at the eastern end.
  const h = f.sub(106.458, -41.65, -PI / 2)
  for (let i = 0; i < 39; i++) {
    const a = i * 0.052 - 0.963
    const p = h.sub(2.53 * sin(a), 2.53 * cos(a), a)
    p.solid('plaster', 0, 3.487, 0, 0.102, 2.338, 0.093, ivory)
    if (i % 3 === 0) p.block(0, 0, 0.292)
  }
  h.solid(tube, 0, 4.684, 0, 5.28, 0.121, 5.28, ivory)
  h.box(0, 3.94, 2.592, 0.897, 1.139, 0.053, ivory)
  for (let j = 0; j < 6; j++)
    h.sign(
      0,
      4.397 - j * 0.172,
      2.627,
      0.849,
      0.125,
      ['POOL  HOURS', '8 AM   –   8 PM', 'PLEASE SHOWER', 'BEFORE SWIMMING', 'NO  DIVING', 'MAHALO'][j],
      '#faf6ee',
      j === 4 ? '#972f29' : '#344148',
    )
  const k = h.sub(-1.21, 3.2)
  k.solid(tube, 0, 2.866, 0, 0.651, 1.061, 0.651, walnut)
  k.solid(tube, 0, 3.405, 0, 0.695, 0.161, 0.695, ivory)
  k.solid(tube, 0, 3.491, 0, 0.32, 0.012, 0.32, iron)
  for (let i = 0; i < 23; i++)
    k.box(0.325 * sin(i * 0.273), 2.88, 0.325 * cos(i * 0.273), 0.015, 1.018, 0.017, iron)
  k.block(0, 0, 0.54)
  const desk = f.sub(101.26, -45.273, -1.304)
  desk.solid('plaster', 0, 5.148, 1.146, 5.034, 0.118, 4.92, ivory, 0.085)
  for (let i = -8; i <= 8; i++)
    desk.solid('plaster', i * 0.306, 4.965, 1.211, 0.078, 0.112, 4.987, ivory, 0.085)
  for (const side of [-1, 1]) {
    desk.pole(2.399 * side, 3.59, 3.36, 0.056, 2.663, iron)
    desk.block(2.399 * side, 3.36, 0.19)
    desk.box(2 * side, 2.87, 0.567, 0.086, 0.97, 0.063, ivory)
  }
}
