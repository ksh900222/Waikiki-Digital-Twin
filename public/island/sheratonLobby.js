import { CylinderGeometry, MeshBasicMaterial } from '../three.module.min.js'
import { Batch } from '../geometry.js'
import { hedge, ti } from './resortGardens.js'
import { sections, route, level, driveRoof } from './sheratonLobbyPlan.js'
import { span, length } from './shoreline.js'

const cream = 0xffedcf,
  walnut = 0x623821,
  iron = 0x36271d,
  amber = 0xffdb94
const { PI, cos, sin } = Math
const drum = new CylinderGeometry(0.5, 0.5, 1, 36)
const diffuser = drum.clone()
diffuser.material = new MeshBasicMaterial()
function pendant(f, x, y, z, r) {
  f.pole(x, (5.83 + y) / 2, z, 0.023, 5.83 - y, iron)
  f.solid(diffuser, x, y, z, r, 0.365, r, 0xffedbe)
  for (const d of [-0.19, 0.19]) f.solid(drum, x, y + d, z, r + 0.036, 0.031, r + 0.036, iron)
  f.solid(diffuser, x, y - 0.21, z, r - 0.054, 0.01, r - 0.054, 0xffedbe)
  for (let i = 0; i < 14; i++) {
    const a = (i * PI) / 7
    const point = (a, h) => [x + r * 0.522 * cos(a), y + h, z + r * 0.522 * sin(a)]
    f.beam(point(a, -0.19), point(a + 0.26, 0.19), 0.017, iron)
    f.beam(point(a, 0.19), point(a + 0.26, -0.19), 0.017, iron)
  }
}
function pot(g, x, z, y) {
  g.pole(x, y + 0.346, z, 0.63, 0.69, 0x753d25)
  g.pole(x, y + 0.673, z, 0.712, 0.089, 0xad7042)
  g.plant(x, y + 0.715, z, 1.34, x + z, true)
  g.block(x, z, 0.36)
}
function reception(g) {
  g.solid('koa', 0, 3.17, 2.37, 7.4, 0.98, 1.07, walnut)
  g.solid('koa', 0, 3.69, 2.37, 7.58, 0.095, 1.22, 0xb06331)
  g.sign(0, 4.68, 0.22, 3.6, 0.52, 'FRONT DESK', '#674326')
  for (const x of [-3, -1, 1, 3]) {
    g.pole(x, 3.93, 2.68, 0.052, 0.41, iron)
    g.pole(x, 3.75, 2.68, 0.26, 0.033, iron)
    g.solid('glow', x, 4.17, 2.68, 0.32, 0.51, 0.32, amber)
    g.box(x + 0.42, 3.78, 2.65, 0.19, 0.075, 0.26, iron)
    g.box(x, 3.14, 1.25, 0.58, 0.14, 0.59, 0x503325)
    g.box(x, 3.41, 0.99, 0.58, 0.69, 0.11, 0x503325)
    g.pole(x, 2.94, 1.25, 0.13, 0.48, iron)
    g.lamp(x, 4.07, 2.98, 3.2)
  }
  for (let i = -7; i <= 7; i++) g.block(i * 0.51, 2.35, 0.63)
  for (const x of [-3.8, 0, 3.8]) pendant(g, x, 5.04, 2.346, 1.06)
  for (const x of [-4.48, 4.48]) pot(g, x, 2.69, 2.68)
}
function display(g, w, label, index) {
  const count = Math.max(1, Math.round(w / 5))
  const shirts = ['KAHALA', 'HIC SURF', 'MONI'].includes(label)
  const hats = label === 'CHAPEL HATS'
  for (let j = 0; j < count; j++) {
    const width = w / count,
      x = (j + 0.5) * width - w / 2
    g.pane(x, 4.04, 0.46, width - 0.12, 2.69)
    g.box(x, 5.5, 0.42, width, 0.45, 0.23, walnut)
    g.box(x, 2.8, 0.41, width, 0.23, 0.17, iron)
    for (const s of [-1, 1]) {
      g.box(x + s * width * 0.494, 4.07, 0.431, 0.084, 2.73, 0.1, iron)
      g.solid('glow', x + s * width * 0.25, 5.23, 0.29, 0.16, 0.03, 0.16, cream)
    }
    if (shirts) {
      g.box(x, 4.92, 0.24, width - 0.18, 0.061, 0.067, iron)
      for (let n = 0; n < 6; n++) {
        const u = x + ((n - 2.5) * (width - 0.34)) / 6
        const tone = [0x427d8e, 0xd16844, 0xefdbac, 0x589991, 0x39445c, 0xb64955][(n + index + j) % 6]
        g.pole(u, 4.83, 0.24, 0.027, 0.21, iron)
        g.box(u, 4.26, 0.23, 0.476, 0.87, 0.105, tone)
        for (const s of [-1, 1]) {
          g.box(u + s * 0.255, 4.51, 0.255, 0.192, 0.32, 0.121, tone, 0, s * 0.53)
          g.box(u + s * 0.056, 4.63, 0.308, 0.081, 0.137, 0.025, cream, 0, s * 0.51)
        }
        g.box(u, 4.18, 0.301, 0.016, 0.689, 0.012, cream)
      }
    }
    for (let k = 0; k < (shirts ? 1 : 3); k++) {
      const y = 3.04 + 0.59 * k
      g.solid('koa', x, y, 0.17, width - 0.18, 0.05, 0.48, 0xbf8853)
      g.solid('glow', x, y - 0.03, 0.4, width - 0.24, 0.019, 0.023, amber)
      for (let n = 0; n < 6; n++) {
        const u = x + ((n - 2.5) * (width - 0.34)) / 6
        const tone = [0xcdb68b, 0xbcd1c6, 0x873628, 0xf3cd9e, 0x32606f, 0x65504b][(index + n + 2 * k + j) % 6]
        if (hats) {
          g.pole(u, y + 0.074, 0.244, 0.51, 0.044, tone)
          g.pole(u, y + 0.158, 0.244, 0.311, 0.18, tone)
          g.pole(u, y + 0.13, 0.244, 0.318, 0.048, iron)
        } else {
          g.box(u, y + 0.16, 0.219, 0.37, 0.27, 0.23, tone)
          g.box(u, y + 0.171, 0.336, 0.236, 0.062, 0.014, cream)
        }
      }
    }
  }
  g.sign(0, 5.5, 0.55, Math.min(w - 0.32, 3.45), 0.408, label, '#553829')
}
const tenants = [
  ['GUEST ELEVATORS', 'baskin robbins'],
  ['', 'HIC SURF'],
  ['LAWSON STATION', 'CHAPEL HATS'],
  ['', 'MONI'],
  ['', ''],
  ['', 'THE COOKIE CORNER'],
  ['MOANA QUILTS', 'KAHALA'],
  ['MARTIN & MACARTHUR', 'POLU GALLERY'],
  ['', ''],
  ['', ''],
  ['', ''],
  ['', ''],
]
function wall(f, i, side) {
  const a = sections[i][side],
    b = sections[i + 1][side],
    w = length(a, b)
  const g = side ? span(f, b, a) : span(f, a, b)
  const y = level((a[1] + b[1]) / 2)
  g.box(0, 4, 0, w + 0.21, 3.71, 0.21, cream)
  g.solid('koa', 0, y + 0.07, 0.122, w, 0.22, 0.085, walnut)
  const label = tenants[i][side]
  if (i === 4 && !side) reception(g)
  else if (i === 0 && !side) {
    for (const x of [-1.02, 1.02]) {
      g.box(x, 3.93, 0.161, 1.83, 2.54, 0.14, iron)
      for (const s of [-1, 1]) g.box(x + s * 0.408, 3.89, 0.248, 0.8, 2.4, 0.052, 0xb89a71)
    }
    g.sign(0, 5.35, 0.2, 3.15, 0.327, label, '#503023')
  } else if (label) display(g, w, label, i + side)
  else {
    for (const s of [-1, 1]) pot(g, s * w * 0.33, 0.76, y)
    g.solid('koa', 0, y + 0.274, 0.55, w * 0.43, 0.52, 0.95, walnut)
    g.box(0, y + 0.572, 0.58, w * 0.43, 0.153, 0.93, 0x918767)
    g.box(0, y + 0.878, 0.23, w * 0.43, 0.66, 0.21, 0x8d8c64)
    for (let j = -1; j <= 1; j++)
      g.box(j * w * 0.13, y + 0.88, 0.54, 0.53, 0.52, 0.18, j ? 0xb87543 : 0xf6dfb2, -0.16)
    for (let k = -Math.floor(w * 0.215); k <= Math.floor(w * 0.215); k++) g.block(k, 0.59, 0.59)
  }
}
function honu(f) {
  const g = f.sub(-302.8, -98.5, 0.37)
  g.solid(drum, 0, 2.84, 0, 3.73, 0.36, 3.73, 0x997952)
  g.solid(drum, 0, 3.023, 0, 3.41, 0.06, 3.41, 0x1b544f)
  g.block(0, 0, 1.94)
  g.solid(drum, 0, 5.7, 0, 4.42, 0.16, 4.42, cream)
  g.solid(diffuser, 0, 5.59, 0, 3.96, 0.045, 3.96, 0x48b4be)
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094,
      t = g.sub(0.86 * cos(a), 0.86 * sin(a), -a)
    const y = 3.44 + 0.58 * i
    t.beam([-0.86, 3, 0], [0, y, 0], 0.138, 0x285346)
    t.solid('ball', 0, y, 0, 0.77, 0.377, 1.16, 0x425443, 0.52)
    t.solid('ball', 0, y + 0.302, 0.58, 0.262, 0.237, 0.334, 0x468477, 0.61)
    for (const s of [-1, 1]) {
      t.solid('ball', s * 0.464, y + 0.065, 0.131, 0.68, 0.105, 0.256, 0x377467, 0.38, -s * 0.52, s * 0.42)
      t.solid('ball', s * 0.283, y - 0.284, -0.42, 0.251, 0.093, 0.391, 0x26665c, 0.51, 0, -s * 0.39)
    }
  }
  for (let i = 0; i < 8; i++) g.plant(1.46 * cos(i * 0.785), 3.04, 1.46 * sin(i * 0.785), 0.58, i, true)
  g.lamp(0, 4.89, 0, 5)
}
function canopy(f, map) {
  const roof = map.buildings.find(driveRoof)
  if (!roof) return
  const lining = new Batch()
  lining.flat(roof.p.map(([x, z]) => [x + 300, z + 136]), 0, 0xffe8c3)
  lining.idx.reverse()
  const soffit = lining.geometry()
  soffit.name = 'Sheraton drop-off ceiling'
  f.solid(soffit, -300, 4.934, -136, 1, 1, 1, 0xffffff, 0, 0, 0, 156)
  // Planted island inside the mapped vehicle loop.
  for (const [x, z, h] of [
    [-281, -141, 10.7],
    [-278, -137, 8.5],
    [-280, -147, 11.7],
  ]) {
    map.streetTrees.push([x, z, true, h])
    f.block(x, z, 0.4)
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4,
        r = 0.71 * Math.sqrt(i)
      f.solid(
        i % 4 === 1 ? ti : hedge,
        x + r * cos(a),
        2.18,
        z + r * sin(a),
        1.75,
        1 + 0.29 * sin(i),
        1.66,
        0xf4f5dd,
        0,
        0,
        a,
        95,
      )
    }
  }
  for (let i = 0; i < 5; i++) {
    const g = f.sub(-309 + i * 1.3, -132 - i * 1.64, 0.46)
    g.pole(0, 2.87, 0, 0.164, 1.42, 0xac884b)
    g.pole(0, 2.249, 0, 0.416, 0.093, iron)
  }
  for (let i = 0; i < roof.p.length; i++) {
    const a = roof.p[i],
      b = roof.p[(i + 1) % roof.p.length],
      g = span(f, a, b),
      w = length(a, b)
    g.box(0, 5.02, 0, w + 0.1, 0.44, 0.43, cream)
    g.box(0, 4.797, 0, w + 0.1, 0.048, 0.47, walnut)
    if (i >= 2 && i <= 7 && i !== 5) {
      g.pole(0, 3.54, -0.91, 0.62, 2.9, cream)
      g.block(0, -0.91, 0.4)
      g.lamp(0, 4.58, -1.36, 5.5)
      g.solid('glow', 0, 4.77, -1.2, 1.02, 0.037, 0.18, cream)
    }
  }
  for (const [x, z] of [
    [-308, -136],
    [-307, -143],
    [-303, -149],
    [-305, -130],
  ]) {
    f.pole(x, 3.55, z, 0.72, 2.98, cream)
    f.block(x, z, 0.43)
    pot(f, x + 1, z, 2.21)
  }
  for (let i = 0; i < 7; i++) {
    const a = i * 0.407 - 0.87
    const x = -276 - 24 * cos(a),
      z = -141 + 24 * sin(a)
    f.solid('glow', x, 4.856, z, 0.27, 0.028, 0.27, 0xffedac)
    f.lamp(x, 4.53, z, 5.4)
  }
  const g = f.sub(-301, -139, PI / 2)
  g.solid('koa', 0, 2.75, 0, 4.37, 1.13, 1.18, walnut)
  g.box(0, 3.34, 0, 4.54, 0.093, 1.26, cream)
  g.sign(0, 2.88, 0.61, 3.44, 0.4, 'BELL & VALET', '#614131', '#ffe3a1')
  for (let i = -2; i <= 2; i++) g.block(i, 0, 0.71)
}
export function sheratonLobby(f, map) {
  const n = sections.length - 1
  for (let i = 0; i < n; i++) {
    wall(f, i, 0)
    wall(f, i, 1)
    const a = route[i],
      b = route[i + 1],
      w = length(a, b),
      g = span(f, a, b)
    const depth = Math.max(length(...sections[i]), length(...sections[i + 1]))
    const y = i === n - 1 ? 5.01 : 5.78
    g.box(0, y + 0.108, 0, w + 4, 0.22, depth + 1.28, cream)
    if (i !== 9) g.solid(drum, 0, y - 0.061, 0, Math.min(w + 1.1, 6.1), 0.134, 5.1, 0xe5c898)
    for (const s of [-1, 1]) {
      for (const k of [-1, 0, 1])
        g.solid('glow', k * w * 0.32, y - 0.15, s * 1.81, 0.164, 0.034, 0.16, 0xfff3d3)
      if (i === 4 || i === 5 || i === 9) {
        if (i === 4 && s < 0) continue
        const z = s * (i === 4 ? 5.54 : 3.95)
        g.solid(drum, 0, 4.09, z, 0.886, 3.45, 0.886, cream)
        g.solid(drum, 0, 2.76, z, 0.935, 0.18, 0.935, walnut)
        g.block(0, z, 0.57)
      }
    }
    g.lamp(0, y - 0.46, 0, 6.8)
    if (i === 4 || i === 5) {
      for (const x of [-2.2, 2.2]) pendant(g, x, 5.182, 0, 1.11)
      if (i === 4) for (const x of [-3.7, 0.1, 3.7]) pendant(g, x, 5.14, -3, 1.17)
    }
    if ([1, 6, 10].includes(i)) {
      const sign = g.sub(0, 0, -PI / 2)
      for (const x of [-1.5, 1.5]) sign.pole(x, 5.58, 0, 0.024, 0.45, iron)
      sign.box(0, 5.14, 0, 3.98, 0.5, 0.124, iron)
      sign.sign(
        0,
        5.14,
        0.07,
        3.89,
        0.45,
        i === 1 ? '↑  LOBBY   •   FRONT DESK' : '↑  EXIT   •   DON HO LANE',
        '#433328',
      )
      sign.sub(0, 0, PI).sign(0, 5.14, 0.07, 3.89, 0.45, '↑  HELUMOA POOL', '#433328')
    }
  }
  honu(f)
  canopy(f, map)
}
