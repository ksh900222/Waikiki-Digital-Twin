import { Batch, lambert } from '../geometry.js'
import { DoubleSide } from '../three.module.min.js'
import { env } from '../environment.js'
import { angle, avenue } from '../avenue.js'
import { span, length } from './shoreline.js'
import { palmBed, stream } from './centerPlan.js'
import { basalt } from './models.js'
import { hedge, ti } from './resortGardens.js'
const sand = 0xe8d2ac,
  cream = 0xfff0d6,
  wood = 0x714328,
  iron = 0x352b26,
  brass = 0xc99d5d
const { sin, cos, PI } = Math

// Storefronts face the walking side of each segment. The existing street
// doors at Dean & Deluca, Kira and Bottega keep their original portals.
function shop(f, a, b, name, style = 0) {
  const g = span(f, a, b),
    w = length(a, b),
    n = Math.max(1, Math.round(w / 3.7)),
    d = w / n
  // Contact barrier follows the glass, including shallow display cases.
  const stops = Math.ceil(w / 0.69)
  for (let i = 0; i < stops; i++) g.block(((i + 0.5) / stops - 0.5) * w, 0.55, 0.395)
  g.box(0, 4.07, -0.15, w + 0.24, 3.98, 0.3, sand)
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * d - w / 2
    g.box(x, 3.87, 0.08, d - 0.19, 3.24, 0.11, style === 1 ? 0x493128 : 0x242a2d)
    g.pane(x, 3.91, 0.78, d - 0.15, 3.24)
    g.solid('koa', x, 2.64, 0.42, d - 0.2, 0.71, 0.61, wood)
    g.box(x, 3.015, 0.42, d - 0.2, 0.066, 0.69, cream)
    for (const s of [-1, 1]) {
      g.box(x + s * 0.486 * d, 3.89, 0.75, 0.072, 3.45, 0.16, iron)
      g.solid('glow', x + s * 0.28 * d, 5.32, 0.46, 0.13, 0.045, 0.149, 0xffdda3)
    }
    if (style === 2) {
      g.solid('glow', x, 4.25, 0.193, d * 0.58, 1.86, 0.036, 0xffe1ad)
      for (const s of [-1, 1]) {
        const u = x + s * 0.45
        g.pole(u, 3.36, 0.53, 0.58, 0.63, 0x766252)
        g.solid('koa', u, 3.81, 0.51, 0.43, 0.25, 0.2, s < 0 ? 0xa74e2d : iron)
        for (const k of [-1, 1]) g.box(u + 0.094 * k, 3.98, 0.52, 0.022, 0.148, 0.04, iron)
        g.box(u, 4.05, 0.52, 0.205, 0.021, 0.04, iron)
        g.box(u, 3.841, 0.62, 0.076, 0.051, 0.022, brass)
      }
    } else {
      for (let k = 0; k < 3; k++) {
        const y = 3.16 + k * 0.51
        g.box(x, y, 0.44, d - 0.29, 0.046, 0.46, brass)
        g.solid('glow', x, y - 0.028, 0.648, d - 0.38, 0.015, 0.026, 0xffe7bb)
        for (let l = 0; l < 5; l++) {
          const u = x + ((l - 2) * (d - 0.55)) / 5,
            tone = [0xc58439, 0x487468, 0xffd7a7, 0xb24430, 0xeee5c8][(k + j + l) % 5]
          if (style === 1) g.pole(u, y + 0.16, 0.461, 0.162, 0.268, tone)
          else g.box(u, y + 0.18, 0.435, 0.294, 0.307, 0.214, tone)
        }
      }
    }
    if (j % 2 === 0) g.lamp(x, 4.96, 1.38, 4.9)
  }
  g.solid('koa', 0, 5.658, 0.37, w, 0.59, 1, wood)
  if (name) g.sign(0, 5.65, 0.888, Math.min(4.15, w * 0.83), 0.486, name, style === 2 ? '#362a21' : '#65412e')
}
function post(g, x, z, h = 8.9) {
  g.solid('plaster', x, 2.2 + h / 2, z, 0.74, h, 0.79, sand)
  g.box(x, 2.61, z, 0.838, 0.805, 0.87, 0x886949)
  g.box(x, 5.7, z, 0.937, 0.26, 0.92, wood)
  g.block(x, z, 0.55)
}
function rail(g, w, y) {
  g.box(0, y, 0, w, 0.31, 0.56, cream)
  g.solid('koa', 0, y + 1.17, 0, w, 0.095, 0.108, wood)
  for (let j = 0; j < Math.ceil(w / 0.23); j++)
    g.box(-w / 2 + j * 0.23, y + 0.64, 0, 0.031, 1, 0.04, iron, 0, 0, 0, 76)
}
function arcade(g, w) {
  // Recessed windows sit behind pale piers and bands of trailing greenery.
  g.box(0, 14.77, 0, w, 17.24, 0.24, 0x8d7763)
  const n = Math.round(w / 5.7),
    step = w / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * step - w / 2
    g.solid('plaster', x - step / 2, 14.75, 0.49, 0.69, 17.46, 1.2, cream)
    for (const y of [6.44, 11.03, 15.62]) {
      g.box(x, y + 2.37, 0.19, step - 0.54, 3.74, 0.18, 0x32312f)
      for (let j = -1; j <= 1; j++) g.box(x + j * step * 0.252, y + 2.32, 0.32, 0.081, 3.54, 0.1, wood)
      g.box(x, y + 1.15, 0.55, step, 0.061, 0.073, brass)
      if (i % 2 === 0) g.solid(hedge, x, y + 0.29, 0.73, step * 0.83, 0.624, 0.89, 0xa3b977, 0, 0, 0, 122)
    }
  }
  for (const y of [6.44, 11.03, 15.62, 20.21]) {
    g.box(0, y, 0.45, w, 0.62, 1.35, sand)
    g.box(0, y + 0.295, 0.9, w, 0.119, 0.66, wood)
  }
  g.box(0, 23.91, 0, w + 1.58, 0.49, 3.56, wood)
  g.box(0, 26.67, -0.3, w, 4.97, 1, sand)
}
function courtyard(f) {
  arcade(f.sub(-270.9, 26.46, PI), 60.1)
  arcade(f.sub(-240.16, 58.92, PI / 2), 62)
  arcade(f.sub(-267.1, 90.22), 51.28)

  // Recessed entrances on opposite sides of B, and the transverse gallery.
  shop(f, [-284.2, 90], [-284.2, 64], 'ABC STORES', 1)
  shop(f, [-276.6, 64], [-276.6, 90], '')
  shop(f, [-241, 63], [-276.6, 63], '', 1)
  shop(f, [-267, 48], [-241, 48], '')
  shop(f, [-297, 45], [-277, 45], 'GUCCI', 2)
  shop(f, [-284, 62], [-297, 62], '')
  shop(f, [-297, 62], [-297, 45], '')
  shop(f, [-277, 45], [-277, 27], 'GUCCI', 2)
  shop(f, [-267, 27], [-267, 45], '', 2)
  shop(f, [-277, 27], [-281, 27], 'GUCCI', 2)
  shop(f, [-240, 27], [-267, 27], '', 2)
  shop(f, [-241, 48], [-241, 28], '', 2)
  shop(f, [-241, 89], [-241, 62], 'IL LUPINO', 1)
  shop(f, [-267, 89.8], [-241, 89.8], 'IL LUPINO', 1)
  for (const [u, v, w, d] of [
    [-280.4, 76.4, 8.86, 26.8],
    [-272, 36.5, 10.62, 19.3],
    [-245.8, 54.5, 11.2, 18],
    [-294.1, 54.4, 7, 18],
  ]) {
    f.box(u, 5.997, v, w, 0.227, d, cream)
    if (u === -280.4 || u === -272) {
      for (let k = 0; k < 22; k++) f.solid('koa', u + (k - 10.5) * 0.35, 5.855, v, 0.302, 0.076, d, 0xb07449)
    }
    for (let j = -2; j <= 2; j++)
      for (const s of [-1, 1]) {
        f.solid('glow', u + s * 2.22, 5.8, v + j * d * 0.18, 0.158, 0.044, 0.168, 0xffe8b4)
      }
  }
  // Bridge, balcony ribbons and open wells above the island of palms.
  for (const [a, b] of [
    [
      [-291, 46],
      [-251, 46],
    ],
    [
      [-251, 46],
      [-251, 63],
    ],
    [
      [-251, 63],
      [-291, 63],
    ],
    [
      [-291, 63],
      [-291, 46],
    ],
  ]) {
    const g = span(f, a, b),
      w = length(a, b)
    g.box(0, 18.5, -2.47, w + 0.26, 25, 1, 0xbf9b75)
    for (const y of [6.1, 10.62, 15.14, 19.66, 24.18, 28.7]) {
      g.box(0, y, -1, w + 0.16, 0.317, 2.42, cream)
      g.box(0, y + 0.9, -1.92, w, 1.25, 0.21, 0x413632)
      if (y < 17) rail(g, w, y)
    }
    for (let j = 0; j < w; j += 6.5) g.box(j - w / 2, 18.52, -1.566, 0.47, 25, 0.93, sand)
  }
  for (const v of [47, 62]) {
    for (let i = 0; i < 9; i++) {
      const x = -289 + i * 4.4
      f.solid('glow', x, 5.8, v, 0.151, 0.045, 0.154, 0xffdf97)
      f.lamp(x, 5.36, v, 4.91)
    }
  }
  for (const u of [-290, -283, -263, -253]) {
    for (const v of [47.5, 61.34]) post(f, u, v, 22.7)
    f.box(u, 22.58, 54.5, 0.68, 1.28, 17.6, cream)
  }
  for (const u of [-284.1, -276.67]) for (const v of [68, 78, 88]) post(f, u, v, 4.01)
  for (const u of [-276.69, -267.22]) for (const v of [28, 43.5]) post(f, u, v, 4.05)
  for (const u of [-272, -280.35]) {
    const v = u === -272 ? 26.5 : 90.1
    const g = f.sub(u, v, u === -272 ? PI : 0)
    g.solid('koa', 0, 6.39, 1.38, 10.31, 0.88, 0.66, wood)
    g.sign(0, 6.39, 1.73, 7.86, 0.726, 'ROYAL HAWAIIAN CENTER', '#4a3021')
    for (let j = -6; j <= 6; j++) g.box(j * 0.769, 6.99, 0.48, 0.16, 0.24, 3.77, wood)
  }
  // The raised bridge above the Grove has no ground-level infill.
  for (const y of [6.12, 10.26]) {
    const g = span(f, [-241, 47.1], [-206, 44.3])
    g.box(0, y, 0, 35.3, 0.433, 6.98, sand)
    for (const s of [-1, 1]) {
      rail(g.sub(0, s * 3.52), 35, y)
      g.solid('koa', 0, y + 0.39, s * 3.73, 35.8, 0.71, 0.29, wood)
      for (let j = -7; j <= 7; j++) {
        g.solid(hedge, j * 2.31, y + 0.71, s * 3.83, 2.45, 0.68, 0.88, 0xadbf80, 0, 0, 0, 96)
        g.solid('glow', j * 2.31, y - 0.237, s * 3.02, 0.17, 0.028, 0.17, 0xffd9a9)
      }
    }
  }
  for (const u of [-238, -232.8, -217, -209]) for (const v of [43, 48]) post(f, u, v, 9.97)
}
function restaurant(f) {
  const g = f.sub(-241, 84, PI / 2)
  g.solid('koa', 1, 6.33, 1.82, 14, 0.28, 4.85, wood)
  for (let j = -5; j <= 7; j++) g.box(j, 6.58, 1.9, 0.16, 0.22, 5.18, iron)
  for (const x of [-5, 1, 7]) post(g, x, 3.68, 4.01)
  for (const x of [-3.6, -0.7, 2.3, 5.5]) {
    g.box(x, 3.026, 2.02, 1.3, 0.098, 1.1, 0xe9dbc3)
    g.pole(x, 2.64, 2.02, 0.144, 0.79, iron)
    for (const s of [-1, 1]) {
      g.box(x + s * 0.89, 2.52, 2.02, 0.51, 0.55, 0.518, wood)
      g.box(x + s * 1.117, 3.031, 2.02, 0.073, 0.62, 0.51, wood)
      g.pole(x + s * 0.39, 3.092, 2.02, 0.31, 0.031, cream)
    }
    g.block(x, 2.02, 1.23)
    g.solid('glow', x, 3.226, 2.03, 0.115, 0.251, 0.118, 0xffd780)
    g.lamp(x, 3.56, 2, 3.56)
  }
  g.sign(1, 5.83, 3.9, 4.52, 0.63, 'IL LUPINO', '#38251a')
}
function green(f, x, z, i, scale = 1) {
  f.solid(
    i % 6 === 0 ? ti : hedge,
    x,
    2.25,
    z,
    1.72 * scale,
    (0.92 + 0.25 * sin(i)) * scale,
    1.59 * scale,
    0xeeeccc,
    0,
    0,
    i,
    85,
  )
}
function edge(f, path, pond) {
  for (let i = 0; i < path.length; i++) {
    const a = path[i],
      b = path[(i + 1) % path.length],
      g = span(f, a, b),
      w = length(a, b)
    if (!pond) {
      g.box(0, 2.47, 0, w + 0.11, 0.51, 0.27, 0x5c4a3c)
      g.box(0, 2.76, 0, w + 0.135, 0.123, 0.42, 0xeacba1)
    }
    for (let j = 0; j < w; j += 0.83) {
      const x = j - w / 2,
        k = i * 9 + j
      if (pond)
        g.solid(basalt, x, 2.37, 0.133 * sin(k), 1.28, 0.67 + 0.24 * cos(k), 1.07, 0x6c6155, 0.1, 0.17, k, 98)
      if (!pond) g.block(x, 0, 0.48)
      if (j % 2 < 0.85) green(g, x, 0, Math.floor(k), pond ? 0.85 : 1)
    }
  }
}
function garden(f, map) {
  edge(f, palmBed, false)
  edge(f, stream, true)
  const palms = [
    [-268, 54, 13],
    [-263, 52, 15],
    [-258.8, 52.5, 10.8],
    [-294, 58, 14],
    [-288, 52, 13],
    [-290, 102, 13],
    [-281, 98, 10],
    [-256, 100, 12],
    [-241, 96, 11],
    [-246, 98, 14],
    [-237, 78, 13],
    [-235, 68, 10],
    [-234.6, 60, 12],
    [-226, 77, 12],
    [-225, 67, 14],
    [-222, 60, 13],
    [-218, 55, 11],
    [-217, 39, 14],
    [-216, 31, 10],
    [-229, 33, 13],
    [-231, 26, 12],
    [-216, 23, 11],
    [-265, 22, 11],
    [-278, 21, 13],
  ]
  for (const [u, v, h] of palms) {
    map.streetTrees.push([...avenue(u, v), true, h])
    f.block(u, v, 0.38)
    if (v > 45 || u > -240) green(f, u, v, 1, 1.34)
    f.lamp(u, 3.25, v, 4)
  }
  for (let i = 0; i < 31; i++) {
    green(f, -293 + i * 1.73, 99.2 + 1.03 * cos(i * 0.25), i, 1.23)
    if (i < 19) green(f, -236 + sin(i * 0.55), 85 - i * 1.69, i + 0.01, 1.27)
  }
  for (let i = 0; i < 14; i++) {
    const u = -250 + i * 1.8,
      v = 94.8 - (i * 0.28) ** 2
    if (i % 3 === 0) {
      f.pole(u, 4.08, v, 0.085, 3.78, iron)
      f.box(u, 6.08, v, 0.38, 0.64, 0.38, wood)
      f.solid('glow', u, 6.06, v, 0.406, 0.45, 0.405, 0xffcc71)
      f.box(u, 6.43, v, 0.53, 0.093, 0.53, iron)
      f.lamp(u, 5.9, v, 6.4)
    }
  }
  for (let i = 0; i < 18; i++) {
    const u = -237 + sin(i * 0.81) * 0.87,
      v = 25 + i * 2.04
    green(f, u, v, i, 1.43)
    if (i % 3 === 0) f.plant(u, 2.25, v, 2.36, i, true)
  }
  for (const [u, v] of [
    [-240, 19],
    [-247, 18],
    [-290, 18],
    [-298, 19],
    [-210, 26],
    [-211, 61],
    [-227, 82],
    [-223, 88],
    [-244, 102],
    [-266, 103],
  ]) {
    map.streetTrees.push([...avenue(u, v), false, 10.3])
    green(f, u, v, 1, 1.81)
  }
  for (const [u, v] of [
    [-237, 72],
    [-227, 62],
    [-233, 55],
    [-219, 36],
    [-230, 25],
    [-241, 97],
    [-274, 98],
  ]) {
    f.pole(u, 4.62, v, 0.108, 4.8, iron)
    for (const s of [-1, 1]) {
      f.beam([u, 6.21, v], [u + 0.51 * s, 6.89, v], 0.067, iron)
      f.solid('glow', u + 0.51 * s, 6.951, v, 0.382, 0.217, 0.381, 0xffe6b7)
      f.pole(u + 0.51 * s, 7.13, v, 0.48, 0.146, wood)
    }
    f.lamp(u, 5.95, v, 7.6)
    f.block(u, v, 0.16)
  }
  const sign = f.sub(-293.3, 100.1, PI)
  sign.box(0, 3.19, 0, 5.22, 1.89, 0.77, 0x5b4940)
  sign.sign(0, 3.61, 0.399, 4.65, 0.558, 'Sheraton Waikiki', '#524437')
  sign.sign(0, 2.93, 0.4, 4.65, 0.545, 'Royal Hawaiian', '#524437')
  for (let j = -2; j <= 2; j++) sign.block(j, 0, 0.58)
}
export function royalCenter(work, map) {
  const f = work.frame(0, -41, angle)
  courtyard(f)
  restaurant(f)
  garden(f, map)
  stage(f)
  map.groveLights = lights()
}

// Wrap two instanced helices along the actual leaning trunk segments.
// The entire string uses a single material, with no per-bulb point lights.
function lights() {
  const b = new Batch()
  for (let i = 0; i < 84; i++) {
    const a = i * 1.26,
      y = (i + 0.5) / 84 - 0.5
    const point = (u, v) => [0.21 * cos(a) + u * sin(a), y + v, 0.21 * sin(a) - u * cos(a)]
    b.quad(point(-0.036, -0.006), point(0.036, -0.006), point(0.036, 0.006), point(-0.036, 0.006), 0xffe5a9)
  }
  const bulbs = b.geometry()
  bulbs.name = 'Royal Grove palm lights'
  bulbs.material = lambert({ side: DoubleSide, vertexColors: true })
  bulbs.material.onBeforeCompile = (s) => {
    s.uniforms.groveDusk = env.lamps
    s.fragmentShader =
      'uniform float groveDusk;\n' +
      s.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
 if(groveDusk<.08)discard;
 outgoingLight=vec3(2.5,1.42,.44)*groveDusk;
 #include <opaque_fragment>`,
      )
  }
  return (beam, a, c, d) => {
    beam(a, c, 1, 0xffffff, bulbs)
    beam(c, d, 1, 0xffffff, bulbs)
  }
}

function stage(f) {
  const g = f.sub(-210.5, 33, -PI / 2)
  g.solid('koa', 0, 2.49, 0, 12.87, 0.52, 6.42, wood)
  g.sign(0, 2.51, 3.23, 5.1, 0.4, 'ROYAL HAWAIIAN CENTER', '#4a3021')
  for (const s of [-1, 1]) {
    g.box(6.1 * s, 3.58, 1.77, 0.63, 1.64, 0.74, iron)
    g.pole(5.1 * s, 4.07, 2, 0.038, 2.62, iron)
    g.block(5.8 * s, 2, 0.7)
  }
  for (let i = -6; i <= 6; i++) g.block(i, 2.87, 0.63)
  g.lamp(0, 4, 0, 7)
  for (const s of [-1, 1]) {
    const x = s * 4.76
    g.pole(x, 4.25, 1.64, 0.052, 3.02, iron)
    g.box(x, 5.75, 1.64, 1.92, 0.079, 0.125, iron)
    for (const u of [-0.66, 0, 0.66]) {
      g.pole(x + u, 5.58, 1.64, 0.28, 0.26, iron)
      g.solid('glow', x + u, 5.437, 1.64, 0.196, 0.025, 0.196, 0xffe5b2)
    }
  }
  for (let i = -2; i <= 2; i++) {
    const h = g.sub(i * 1.34, 5.19)
    h.solid('koa', 0, 2.76, 0, 1.31, 0.13, 0.66, wood)
    for (const x of [-0.48, 0.48]) h.box(x, 2.48, 0, 0.124, 0.54, 0.45, iron)
    h.block(0, 0, 0.69)
  }

  for (let i = 0; i < 4; i++) {
    const u = -213 - i * 5.8
    post(f, u, 41.35, 6)
    f.box(u, 5.59, 41.35, 1.16, 0.181, 1.16, wood)
  }
}
