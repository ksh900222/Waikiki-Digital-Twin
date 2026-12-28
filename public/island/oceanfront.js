// The Surfrider's ocean-side end walls, veranda and garden face the strand.
// The two annexes have different floor heights and window rhythms.
import { galleryAxis } from './hyattCorner.js'
import { beachfront } from './beachfront.js'
import { inscription } from '../finishes.js'
import { interior } from './shops.js'
import { parasol, board } from './models.js'
const { PI, sin, cos } = Math
const trim = 0xfffdf4,
  shadow = 0x8e897d,
  putty = 0xeae6db,
  bronze = 0x473832

function sash(f, x, y, z, arch) {
  f.solid('plaster', x, y, z, 1.658, 2.232, 0.14, trim)
  f.box(x, y, z + 0.081, 1.363, 2.016, 0.063, sin(x * y) > 0 ? 0x526469 : 0x35464a)
  for (const s of [-1, 1]) {
    f.box(x + s * 0.703, y, z + 0.169, 0.114, 2.217, 0.141, trim)
    f.box(x + s * 0.264, y, z + 0.144, 0.039, 2.016, 0.058, putty)
  }
  f.box(x, y + 0.158, z + 0.161, 1.394, 0.107, 0.067, trim)
  f.box(x, y + 0.632, z + 0.147, 1.383, 0.032, 0.063, putty)
  f.box(x, y - 1.088, z + 0.192, 1.851, 0.119, 0.308, trim)
  f.box(x, y + 1.082, z + 0.162, 1.825, 0.147, 0.295, trim)
  if (arch) {
    f.solid('pole', x, y + 1.083, z + 0.022, 1.346, 0.075, 1.346, 0x4e5352, PI / 2)
    const p = (t) => [x + 0.728 * cos(t), y + 1.083 + 0.728 * sin(t), z + 0.191]
    for (let j = 0; j < 12; j++) f.beam(p((PI * j) / 12), p((PI * (j + 1)) / 12), 0.14, trim, 'box')
    f.box(x, y + 1.419, z + 0.114, 0.051, 0.67, 0.046, trim)
  }
}
function wing(f, w) {
  f.solid('plaster', 0, 13.12, 0.584, w, 21.74, 1.18, putty, 0, 0, 0, 260)
  for (let k = -2; k <= 2; k++) {
    const x = (k * w) / 5
    for (let j = 0; j < 6; j++) sash(f, x, 4.485 + j * 3.41, 1.198, j === 0 || j === 4)
    f.solid('pole', x, 22.814, 1.235, 0.766, 0.139, 0.766, trim, PI / 2)
    f.solid('pole', x, 22.814, 1.312, 0.502, 0.103, 0.502, 0x5a6364, PI / 2)
  }
  for (let j = 0; j < 103; j++) f.box(0, 2.4 + j * 0.205, 1.175, w, 0.018, 0.021, 0xb7afa4)
  for (const s of [-1, 1]) f.box(s * (w / 2 - 0.147), 13.084, 1.289, 0.348, 21.653, 0.551, trim)
  for (const [y, d] of [
    [6.31, 0.64],
    [6.52, 0.77],
    [20.915, 0.68],
    [21.161, 0.82],
    [23.64, 1.27],
    [24.014, 1.653],
  ])
    f.box(0, y, 1.076, w + d * 0.67, 0.239, d, trim, 0, 0, 0, 280)
  for (let j = -12; j <= 12; j++) f.box((j * w) / 25, 23.367, 1.379, 0.144, 0.345, 0.426, trim)
}
function dormers(g, count) {
  for (let i = 0; i < count; i++) {
    const f = g.sub((i - (count - 1) / 2) * 8.25, 0)
    f.solid('plaster', 0, 25.376, 0, 2.405, 1.626, 1.774, putty)
    for (const side of [-1, 1]) {
      f.box(0.437 * side, 25.467, 0.891, 0.694, 1.127, 0.093, 0x374147)
      f.box(0.437 * side, 25.467, 0.95, 0.743, 0.06, 0.047, trim)
      f.box(0.688 * side, 26.399, -0.14, 1.69, 0.161, 2.444, 0x555855, 0, -0.467 * side)
      f.box(0.688 * side, 26.354, 1.033, 1.68, 0.154, 0.08, trim, 0, -0.467 * side)
    }
  }
}
function veranda(f, n) {
  f.box(0, 6.323, 1.672, n * 3.44, 0.37, 3.672, trim)
  for (let i = 0; i < n; i++) {
    const h = f.sub((i - (n - 1) / 2) * 3.44, 0)
    if (i % 2 === 0) interior(h, [5, 3, 7][(i / 2) % 3], 1.71, 4.15, 0.44, 6.849, 3.784)
    h.pole(-1.627, 4.064, 3.276, 0.31, 4.088, trim)
    for (const y of [2.451, 5.916]) h.pole(-1.627, y, 3.276, 0.483, 0.323, trim)
    h.box(-1.627, 2.279, 3.276, 0.51, 0.356, 0.54, trim)
    h.block(-1.627, 3.276, 0.361)
    h.box(0, 7.427, 3.38, 3.45, 0.098, 0.148, trim)
    for (let k = -8; k <= 8; k++) h.pole(k * 0.204, 6.971, 3.38, 0.053, 0.891, trim)
    h.pole(0, 5.922, 1.979, 0.025, 0.645, bronze)
    h.solid('ball', 0, 5.52, 1.979, 0.334, 0.443, 0.334, 0xffdd9d)
    h.lamp(0, 5.52, 1.979, 4)
  }
}
function banyan(f, map) {
  // An open sight line runs west of the main trunk, between root clusters.
  for (const [x, z, width, depth] of [
    [0.26, 0, 5.42, 5.349],
    [-7.98, 0.67, 2.82, 5.84],
    [4.46, 3.81, 2.94, 3.47],
  ]) {
    const bed = f.sub(x, z, 0.035 * x)
    bed.solid('shell', 0, 2.441, 0, width, 0.489, depth, 0xcab493)
    bed.solid('shell', 0, 2.691, 0, width + 0.131, 0.121, depth + 0.131, 0xe7cda9)
    bed.box(0, 2.762, 0, width - 0.484, 0.072, depth - 0.484, 0x4c3a29)
    for (const s of [-1, 1]) {
      for (let j = -2; j <= 2; j++)
        bed.plant(
          (j * (width - 0.844)) / 5,
          2.727,
          s * (depth / 2 - 0.52),
          0.628 + 0.147 * sin(j + x),
          j + 6 * s,
          true,
        )
      for (let j = -2; j <= 2; j++)
        bed.plant(
          s * (width / 2 - 0.44),
          2.723,
          (j * (depth - 1.624)) / 5,
          0.524 + 0.163 * cos(j + z),
          j + 8 * s,
        )
    }
    bed.block(0, 0, width / 2)
  }
  for (let j = 0; j < 7; j++) {
    const a = j * 0.954
    f.beam(
      [-7.993 + 0.521 * cos(a), 2.31, 0.68 + 0.552 * sin(a)],
      [-7.524 + 0.305 * cos(a), 5.88, 0.948 + 0.253 * sin(a)],
      0.383,
      0x695345,
    )
    f.beam(
      [-7.524 + 0.305 * cos(a), 5.88, 0.948 + 0.253 * sin(a)],
      [-6.282 + 2 * cos(a), 8 + sin(a), 2.06 + sin(a)],
      0.296,
      0x72594d,
    )
  }
  for (let i = 0; i < 10; i++) {
    const a = i * 2.398,
      g = f.sub(0, 0, a),
      r = 4.2 + 1.42 * sin(i * 76)
    const joint = [r, 7.41 + 0.742 * cos(i * 4), 0]
    g.beam([0.624, 2.12, 0], [1.19, 5.043, 0.114], 0.83, 0x77634e)
    g.beam([1.19, 5.043, 0.114], joint, 0.63, 0x7c674f)
    g.beam(joint, [r * 2.13, 10.455, 1.28], 0.393, 0x89745c)
    for (let k = 0; k < 9; k++)
      g.beam(
        [r + 0.174 * k, joint[1] + 0.082 * k, 0],
        [r + 0.207 * k, k % 4 === 0 && i !== 4 ? 2.13 : 4.13 + 0.981 * cos(i + k), cos(k) * 0.249],
        k % 4 === 0 ? 0.114 : 0.033,
        0x705b46,
      )
    if (i % 2 === 0) map.streetTrees.push([...g.at(r + 0.441, 0), false, 13.31 + 1.232 * sin(i)])
    if (i !== 4) g.block(r + 0.26, 0, 0.746)
  }
  f.block(0, 0, 1.43)
  for (const side of [-1, 1])
    for (let i = 0; i < 5; i++) {
      if (side < 0 && (i === 1 || i === 2)) continue
      // Flank the open approach from the banyan to the Beach Bar.
      const [u, v] = side > 0 && i === 1 ? [-10.26, 8.61] :
        side > 0 && i === 2 ? [0.71, 9.38] : [-13.34 + 6.66 * i, side * 11.66]
      const g = f.sub(u, v, 0.205 * cos(i * 4))
      g.solid(parasol, 0, 5.001, 0, 0.965, 0.978, 0.965, i % 3 === 2 ? 0xe6dbbb : trim)
      g.pole(0, 3.61, 0, 0.078, 2.861, bronze)
      g.box(0, 2.955, 0, 1.226, 0.067, 1.226, 0xfffbef)
      for (let k = 0; k < 4; k++) {
        const seat = g.sub(0, 0, (k * PI) / 2)
        seat.solid('koa', 0, 2.626, 1.026, 0.525, 0.098, 0.494, bronze)
        for (const h of [2.762, 2.883, 3.004]) seat.box(0, h, 1.235, 0.504, 0.098, 0.034, 0x604239)
        for (const s of [-1, 1]) seat.box(0.239 * s, 2.856, 1.217, 0.032, 0.456, 0.032, 0xb0a79c)
        for (const s of [-1, 1])
          for (const d of [0.831, 1.215]) seat.box(0.203 * s, 2.393, d, 0.042, 0.474, 0.042, bronze)
      }
      g.block(0, 0, 1.456)
      g.shade(0, 0, 3.19, 0.56)
    }
}
function annex({ strip }, map) {
  const sea = strip(158.21, 49.37)
  veranda(sea, 14)
  const s = strip(158.56, 43.39)
  for (let j = 0; j < 8; j++) {
    const y = 6.168 + j * 3.231
    s.box(0, y, 0.773, 54.245, 0.229, 2.046, trim, 0, 0, 0, 250)
    s.box(0, y + 1.086, 1.704, 54.217, 0.065, 0.078, trim, 0, 0, 0, 250)
    for (let k = -6; k <= 6; k++) {
      const x = k * 4.138
      s.box(x - 2.045, y + 1.49, 0.91, 0.146, 3.247, 1.739, trim, 0, 0, 0, 244)
      s.box(x, y + 0.594, 1.68, 4.11, 0.872, 0.08, (j + k) % 3 ? 0x879d9c : 0x7f9595)
      for (let i = -2; i <= 2; i++) s.box(x + i * 0.699, y + 0.59, 1.739, 0.042, 0.942, 0.041, trim)
    }
  }
  for (let k = -5; k <= 5; k++) {
    const g = strip(158.5 + k * 4.784, 21.243, true)
    g.solid('koa', 0, 5.549, 0.895, 4.81, 0.208, 2.356, 0x745343)
    g.box(0, 5.78, 1.998, 4.789, 0.384, 0.194, trim)
    g.solid('shell', 2.306, 3.823, 1.841, 0.194, 3.349, 0.211, trim)
    g.block(2.306, 1.841, 0.253)
    for (let j = -5; j <= 5; j++) g.plant(j * 0.402, 5.786, 1.852, 0.565, j + k)
    g.solid('glow', 0, 5.393, 1.688, 4.366, 0.049, 0.05, 0xffdf94)
    const face = strip(158.5 + k * 4.784, 27.04, true)
    face.box(0, 18.757, 0, 0.143, 26.381, 0.416, trim, 0, 0, 0, 215)
    for (let j = 0; j < 8; j++) face.box(0, 6.582 + j * 3.218, 0.178, 4.792, 0.671, 0.176, putty)
  }
}
function hyatt({ strip, frame }) {
  const podium = frame(...galleryAxis)
  // Close the two returns between the projecting gallery and the masonry.
  for (const side of [-1, 1]) {
    podium.solid('shell', side * 18.79, 4.05, 0.54, 0.25, 3.76, 1.38, 0xe6c598)
    podium.solid('shell', side * 18.79, 7.55, 0.46, 0.25, 2.89, 1.22, 0xe9d4b0)
    podium.solid('shell', side * 18.57, 4.128, 2.335, 0.365, 3.92, 0.48, 0xd9b68c)
    podium.block(side * 18.57, 2.335, 0.367)
  }
  // The render-only glass is forward of the building collision polygon.
  for (let i = -23; i <= 23; i++) podium.block(i * 0.8, 0.92, 0.43)
  for (let i = -2; i <= 2; i++) {
    const f = podium.sub(i * 7.482, 0)
    interior(f, [7, 1, 3, 0, 5][i + 2], 0, 3.968, 0.932, 7.465, 3.412)
    f.solid('shell', 0, 5.957, 1.365, 7.493, 0.497, 2.815, 0xe6c598)
    if (i > -2) {
      f.solid('shell', -3.61, 4.128, 2.335, 0.365, 3.92, 0.48, 0xd9b68c)
      f.block(-3.61, 2.335, 0.367)
    }
    for (let k = -2; k <= 2; k++) f.solid('brass', 1.485 * k, 3.942, 1.224, 0.037, 3.428, 0.051, bronze)
    f.solid('glow', 0, 5.674, 2.357, 6.972, 0.064, 0.092, 0xffd494)
    f.plant(-3.079, 2.234, 2.693, 1.39, i, true)
  }
  // Upper gallery and projecting fascia over the recessed storefronts.
  for (let j = -2; j <= 2; j++) {
    const bay = podium.sub(j * 7.482, 0)
    bay.solid('shell', 0, 7.579, 0.109, 7.527, 2.874, 1.59, 0xe9d4b0)
    bay.box(0, 7.56, 0.918, 7.079, 2.419, 0.089, 0x3d5356)
    for (let i = -2; i <= 2; i++) bay.box(1.354 * i, 7.601, 1.017, 0.118, 2.517, 0.163, bronze)
    bay.solid('shell', 0, 6.423, 2.58, 7.491, 0.416, 0.568, 0xeacfa3)
    bay.solid('koa', 0, 9.039, 1.354, 7.512, 0.207, 2.806, 0x654332)
    for (let i = -3; i <= 3; i++)
      bay.plant(1.012 * i, 6.595, 2.53, 0.749 + 0.273 * sin(j + i), j * 8 + i, true)
    bay.lamp(0, 5.18, 2.266, 5)
  }
  // Recessed corner facing the intersection, with the stepped terrace above.
  const g = strip(154.025, -15.382).sub(0, 0, -0.931)
  interior(g, 7, 0, 3.877, 0.596, 8.168, 3.282)
  for (let j = -3; j <= 3; j++) g.solid('brass', j * 1.304, 3.891, 0.908, 0.074, 3.334, 0.097, bronze)
  for (const side of [-1, 1]) {
    g.solid('shell', side * 5.294, 5.099, 0.777, 2.711, 5.947, 1.751, 0xdfc7a7)
    g.block(side * 5.294, 1.29, 1.07)
    g.solid('koa', side * 4.039, 4.063, 1.722, 0.376, 3.698, 0.476, bronze)
    g.solid('glow', side * 4.039, 4.316, 1.99, 0.214, 0.962, 0.184, 0xffdda6)
    g.lamp(side * 4.039, 4.19, 2.03, 5.136)
    g.solid('plaster', side * 6.894, 6.339, 0.959, 0.529, 8.32, 0.564, putty)
    g.box(side * 6.894, 9.306, 1.364, 0.994, 4.38, 0.063, 0xab3b32)
    for (const [i, c] of [...'ALOHA'].entries())
      g.sign(
        side * 6.894,
        10.781 - i * 0.763,
        1.417,
        0.882,
        0.745,
        c,
        '#a7332d',
        '#fff7de',
        'bold SIZE Arial',
      )
  }
  for (let j = -12; j <= 12; j++) {
    const a = j * 0.036,
      h = g.sub(sin(a) * 16, 1.056 + 16 * (cos(a) - 0.9), a)
    h.solid('plaster', 0, 6.828, -0.67, 0.617, 2.837, 1.973, 0xecdabb)
    for (const y of [5.488, 7.687, 8.076, 8.451]) h.solid('shell', 0, y, 0.426, 0.666, 0.235, 0.567, 0xe5ca9d)
    h.plant(0, 8.552, -0.042, 0.991 + 0.364 * cos(j * 9), j, true)
    h.box(0, 9.497, -0.545, 0.626, 0.067, 0.064, bronze)
    h.box(0, 9.027, -0.549, 0.043, 0.913, 0.038, bronze)
  }
  inscription(g, 'HYATT REGENCY', 0, 6.996, 2.992, 5.94, 0.48, 0x272623, 16)
  inscription(g, 'WAIKIKI', 0, 6.308, 2.988, 2.769, 0.342, 0x272623, 16)
}
function racks({ strip }) {
  // The exact storage bays are inferred. Keep the public beach lane clear.
  const lane = strip(188, 36)
  lane.solid('plaster', 0, 2.21, 0, 4.468, 0.071, 33.64, 0xb3a999)
  for (let i = 0; i < 19; i++) lane.box(0, 2.246, 1.763 * i - 15.457, 4.401, 0.007, 0.013, 0x746e69)
  // Plaster and louvres on the service wall, screened from the board rack.
  const service = strip(189.55, 24.36).sub(0, 0, -PI / 2 + 0.089)
  service.solid('plaster', 0, 3.694, 0.467, 12.531, 3.17, 0.931, putty)
  for (let i = 0; i < 2; i++) {
    const g = service.sub(4.04 * i - 0.995, 0)
    g.solid('koa', 0, 3.534, 1.011, 2.616, 2.558, 0.119, 0x916147)
    for (let k = 0; k < 18; k++) g.box(0, 2.668 + 0.112 * k, 1.105, 2.47, 0.077, 0.115, 0xb8916e, 0.36)
    g.solid('glow', 0, 4.903, 1.176, 0.484, 0.114, 0.157, 0xffde99)
  }
  const rack = strip(185.75, 39.463).sub(0, 0, PI / 2)
  rack.solid('plaster', 0, 3.823, 0.266, 17.38, 3.781, 0.612, 0xcebeaa)
  for (let k = 0; k < 22; k++) {
    const x = (k - 10.5) * 0.733
    const h = 2.499 + 0.526 * sin(k * 9.77)
    rack.solid(
      board,
      x,
      2.21 + h / 2,
      0.893,
      0.637,
      h,
      0.244,
      [0x38516b, 0xe29834, 0x367e7b, 0xdfd5b9, 0x585555][k % 5],
      -0.105,
      0.02 * cos(k),
      0.967,
    )
    rack.pole(x - 0.343, 3.24, 0.81, 0.037, 2.226, bronze)
    rack.block(x, 0.899, 0.387)
  }
  for (const y of [2.562, 3.77]) rack.box(0, y, 1.147, 16.287, 0.039, 0.049, bronze)
}
export function oceanfront(work, map) {
  const { strip } = work
  // Continue the colonial sash windows down the flanks seen from the beach.
  wing(strip(119.4, 81.03), 14.593)
  const side = strip(127.01, 61.58).sub(0, 0, PI / 2 + 0.011)
  for (let i = -2; i <= 2; i++) {
    const g = side.sub(i * 7.684, 0)
    g.solid('plaster', 0, 13.024, 0.598, 7.689, 21.837, 1.531, putty, 0, 0, 0, 220)
    for (let j = 0; j < 6; j++)
      for (const x of [-1.89, 1.89]) sash(g, x, 4.484 + j * 3.409, 1.397, j === 0 || j === 4)
    for (const y of [6.54, 21.197, 23.958]) g.box(0, y, 1.396, 7.706, 0.263, 0.699, trim, 0, 0, 0, 220)
    g.box(-3.769, 13.144, 1.399, 0.182, 21.637, 0.415, trim, 0, 0, 0, 200)
    g.block(0, 1.29, 0.56)
  }
  wing(strip(57.646, 67.194), 13.917)
  veranda(strip(87.17, 49.598), 10)
  veranda(strip(107.21, 66.974).sub(0, 0, -PI / 2), 6)
  dormers(
    strip(120.841, 48.735)
      .sub(0, 0, -PI / 2)
      .sub(0, 3.566),
    6,
  )
  dormers(
    strip(57.953, 41.97)
      .sub(0, 0, PI / 2)
      .sub(0, 3.351),
    4,
  )
  banyan(strip(88.194, 66.138), map)
  annex(work, map)
  hyatt(work)
  racks(work)
  beachfront(work, map)
}
