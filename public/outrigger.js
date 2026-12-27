import { shops, podiumU, entranceU, archX, previousRow } from './island/outriggerPlan.js'
import { shopFront } from './island/central.js'
import { outrigger as cookieStore } from './island/cookies.js'
import * as T from './three.module.min.js'
import { inscription } from './finishes.js'
import { PI, cos, sin } from './geometry.js'

const stone = 0xe8dac4,
  white = 0xfffaed,
  gold = 0xe7aa51,
  timber = 0x965e39,
  bronze = 0x493324

// Two storeys of street retail sit below the narrow end of the hotel.
function tower(strip) {
  const f = strip(-19.58, 19.82, true).sub(0, 0, 0.026)
  for (const side of [-1, 1]) {
    f.solid('plaster', side * 7.5, 30, -0.16, 12.55, 42.6, 0.59, white)
    f.box(side * 1.23, 30, -0.72, 0.22, 42.6, 1.72, stone)
    f.box(side * 13.7, 30, 0.11, 0.18, 42.6, 0.36, white)
  }
  f.box(0, 30, -1.41, 2.4, 42.6, 0.2, 0x605543)
  for (let n = 0; n < 14; n++) {
    const y = 9 + n * 3
    f.box(0, y, -0.56, 2.41, 0.27, 1.45, white)
    f.solid('glow', 0, y + 2.82, -0.93, 0.93, 0.032, 0.38, 0xffe5aa)
    for (let i = 0; i < 6; i++) f.box(0, y + 0.21 + i * 0.144, 0.013, 2.35, 0.046, 0.08, white)
    for (const s of [-1, 1]) f.box(s * 7.5, y, 0.141, 12.55, 0.028, 0.023, 0xcbc5bb)
  }
  f.box(0, 51.42, -2, 28, 0.42, 5, white)
  // Projecting lanais. Balustrades disappear first as the camera recedes.
  for (const side of [-1, 1]) {
    const wall = f.sub(side * 13.72, 0, (side * PI) / 2)
    for (let n = 0; n < 14; n++) {
      const y = 9 + n * 3
      wall.box(43.4 * side, y, 0.83, 86.9, 0.21, 1.89, white)
      wall.box(43.4 * side, y + 1.09, 1.74, 86.9, 0.081, 0.09, white)
      for (let j = 0; j < 20; j++) {
        const x = side * (j + 0.5) * 4.34
        wall.box(x, y + 1.49, 0.13, 4.34, 2.93, 0.23, [0x435058, 0x6e7676, 0x2d3845][(j * 7 + n * 5) % 3])
        wall.box(x - side * 2.09, y + 1.52, 0.89, 0.19, 3, 1.79, white)
        if (j < 11) {
          wall.box(x, y + 1.49, 0.28, 0.077, 2.94, 0.08, stone)
          for (let k = -8; k < 9; k++)
            wall.box(x + k * 0.24, y + 0.59, 1.74, 0.037, 1, 0.04, white, 0, 0, 0, 58)
        }
      }
    }
  }
}

function arch(f, restored) {
  const shape = new T.Shape()
  shape.moveTo(-2.48, 4.78)
  shape.lineTo(-2.48, 10.08)
  shape.lineTo(2.48, 10.08)
  shape.lineTo(2.48, 4.78)
  shape.lineTo(1.89, 4.78)
  shape.absarc(0, 4.78, 1.89, 0, PI, false)
  shape.closePath()
  const g = new T.ExtrudeGeometry(shape, {
    depth: 1.02,
    bevelSegments: 3,
    bevelSize: 0.024,
    bevelThickness: 0.024,
    curveSegments: 36,
  })
  f.solid(g, 0, 0, -0.28, 1, 1, 1, white)
  inscription(f, 'OUTRIGGER', 0, 8.22, 0.79, 4.31, 0.54, gold)
  inscription(f, 'WAIKIKI', 0, 7.63, 0.79, 2.31, 0.32, gold)
  for (const s of [-1, 1]) {
    const x = s * 2.19
    f.solid('shell', x, 3.58, 0.23, 0.64, 2.74, 1.03, white)
    for (const [y, w, h] of [
      [2.34, 0.75, 0.25],
      [2.51, 0.8, 0.045],
      [4.12, 0.71, 0.37],
      [4.34, 0.82, 0.065],
      [4.8, 0.71, 0.04],
    ])
      f.box(x, y, 0.23, w, h, w + 0.46, stone)
    for (let i = -2; i < 3; i++) f.box(x + i * 0.117, 4.11, 0.82, 0.032, 0.24, 0.032, 0xbdab92, 0, -0.39)
    f.pole(x, 2.54, 1.42, 0.75, 0.72, 0x482d22)
    f.pole(x, 2.93, 1.42, 0.8, 0.07, bronze)
    f.plant(x, 2.91, 1.42, 1.67, s * 5, true)
    f.plant(x, 2.92, 1.42, 0.86, s * 8)
    f.block(x, 1.42, 0.61)
    f.shade(x, 1.42, 1.55, 0.8)
    f.solid('koa', s * 2.67, 4.6, -4, 0.37, 4.9, 8.2, bronze)
    const wall = f.sub(s * 2.47, -3.5, (-s * PI) / 2)
    wall.display(0, 4.12, 0.03, 5.94, 3.44, 3)
    for (let j = -3; j <= 3; j++) wall.solid('koa', j, 4.25, 0.08, 0.085, 4.1, 0.16, timber)
    wall.solid('koa', 0, 2.65, 0.25, 7, 0.8, 0.53, timber)
    for (let j = 0; j < 7; j++) wall.plant(j - 3, 3.06, 0.25, 0.78, j, true)
    for (const z of [-1, -4, -6]) {
      f.pole(s * 1.74, 5.89, z, 0.032, 1.23, bronze)
      f.solid('glow', s * 1.74, 5.21, z, 0.31, 0.43, 0.31, 0xffd593)
      for (const y of [4.98, 5.44]) f.solid('brass', s * 1.74, y, z, 0.38, 0.043, 0.38, gold)
      f.lamp(s * 1.74, 5.1, z, 4)
    }
  }
  f.solid('shell', 0, 2.21, -3.42, 5, 0.13, 8.25, stone)
  f.solid('koa', 0, 6.88, -3.64, 5, 0.37, 8.27, timber)
  for (let j = -10; j <= 10; j++) f.solid('koa', j * 0.23, 6.66, -3.91, 0.11, 0.15, 7.74, bronze)
  f.solid('koa', 0, 4.57, -7.6, 5.56, 5.09, 0.36, bronze)
  if (restored) {
    // Ground level confirmed; exact interior unit not marked on the plan.
    const lobby = f.sub(0,-7.35)
    shopFront(lobby, 'Hawaii Swim Collective', 4.72, 3.78, 3.11, 5.89)
    f.shade(0, -2, 9, 0.86)
    return
  }
  f.display(0, 4.22, -7.37, 4.74, 3.94, 3)
  f.solid('koa', 0, 2.76, -6.43, 3.04, 1.1, 0.79, timber)
  f.solid('shell', 0, 3.33, -6.43, 3.22, 0.086, 0.9, white)
  for (let i = -12; i <= 12; i++) f.solid('brass', i * 0.12, 2.81, -6.02, 0.019, 0.88, 0.027, gold)
  f.sign(0, 4.78, -7.31, 2.59, 0.38, 'G U E S T   S E R V I C E S', '#483526', '#ffdfab')
  f.shade(0, -2, 9, 0.86)
}

export function outrigger({ strip }, map) {
  tower(strip)
  const f = strip(podiumU, 17.56, true)
  const restored = f.projected && !previousRow(new URLSearchParams(globalThis.location?.search))
  if (restored) map.hotelU = entranceU
  arch(restored ? f.sub(archX, 0) : f, restored)
  const row = restored ? shops : [
    [-17.3, 10, 'Tori Richard', 2],
    [-7.39, 9.82, 'Nā Hōkū', 1],
    [6.53, 8.1, 'Honolulu Cookie Company', 5],
    [14.56, 7.96, 'QUIKSILVER', 4],
    [23.05, 9.02, 'Beach Café', 3],
  ]
  for (const [x, w, title, tile] of row) {
    const b = f.sub(x, 0)
    const edge = tile === 1 ? 0x103651 : 0x543727
    b.box(0, 4, -2.06, w, 3.82, 0.14, edge)
    const cookie = b.projected && title === 'Honolulu Cookie Company'
    const tailored = restored || cookie || (b.projected && title === 'Tori Richard')
    if (tailored) {
      b.box(0, 3.78, 0.066, w, 3.11, 0.125, edge)
      shopFront(b, cookie ? cookieStore : title, w - 0.16, 3.78, 3.11, 5.89)
    } else {
      b.display(0, 3.94, -1.96, w - 0.16, 3.43, tile, title, 0)
      b.pane(0, 3.81, 0.39, w - 0.25, 3.18)
      b.solid('shell', 0, 2.25, -0.78, w, 0.14, 2.55, stone)
      b.box(0, 5.6, -0.63, w, 0.55, 2.29, edge)
      b.sign(
        0,
        5.63,
        0.537,
        Math.min(6.8, title.length * 0.39),
        0.5,
        title,
        tile === 1 ? '#103651' : '#493023',
        '#ffebb2',
      )
    }
    b.solid('shell', 0, 6.04, 0.33, w, 0.31, 0.72, white)
    b.box(0, 7.99, -2.2, w, 3.78, 0.21, bronze)
    b.display(0, 8, -2.04, w - 0.25, 3.77, tile === 1 ? 2 : 3)
    b.pane(0, 8, 0.186, w - 0.24, 3.55)
    for (let i = -2; i <= 2; i++) {
      b.solid('koa', i * w * 0.197, 8, 0.24, 0.109, 3.69, 0.17, bronze)
      b.solid('glow', i * w * 0.176, 5.32, -0.23, 0.33, 0.042, 0.31, 0xffefce)
    }
    for (const s of [-1, 1]) {
      b.solid('shell', s * (w / 2 - 0.079), 6, -0.4, 0.16, 7.75, 2.03, white)
      if (tailored) continue
      for (const i of [0.041, 1.06, w * 0.331]) b.solid('brass', s * i, 3.84, 0.436, 0.061, 3.15, 0.092, edge)
      b.pole(0.152 * s, 3.59, 0.53, 0.037, 0.58, gold)
      b.solid('koa', s * w * 0.307, 2.58, -0.24, w * 0.339, 0.59, 0.98, edge)
      b.solid('shell', s * w * 0.307, 2.91, -0.24, w * 0.35, 0.077, 1.04, stone)
      b.solid('glow', s * w * 0.307, 2.84, 0.266, w * 0.32, 0.037, 0.02, 0xffe2a0)
      if (tile === 1)
        for (let j = -2; j <= 2; j++) {
          const xx = s * w * 0.306 + j * 0.58
          b.solid('ball', xx, 3.23, -0.14, 0.39, 0.51, 0.36, white)
          for (let k = 0; k <= 18; k++)
            b.solid(
              'ball',
              xx + 0.15 * cos((k * PI) / 18),
              3.31 - 0.18 * sin((k * PI) / 18),
              0.021,
              0.044,
              0.048,
              0.04,
              gold,
            )
        }
    }
    b.lamp(0, 5.36, 1, 7)
    for (let j = -w / 2; j < w / 2; j += 0.39) b.block(j, 0.48, 0.34)
  }
  f.solid('plaster', 2.62, 10.28, -0.23, 50.24, 0.91, 5.96, white)
  for (const y of [9.89, 10.63]) f.box(2.62, y, 2.78, 50.3, 0.085, 0.1, stone)
  for (let j = -10; j <= 13; j++) f.solid('glow', 2 * j, 9.806, 1.85, 0.24, 0.05, 0.23, 0xfff1ca)
  for (const x of restored ? [-22.05, -15.32, -8.72, -2.86, 3.21, 9.86, 14.92, 27.2] : [-21.7, -12.4, 10.66, 19.55, 27]) {
    f.pole(x, 6.03, 1.62, 0.5, 7.78, white)
    for (const y of [2.43, 5.98, 9.66]) f.box(x, y, 1.62, 0.68, 0.36, 0.68, stone)
    f.block(x, 1.62, 0.48)
    f.shade(x, 1.62, 1.24, 0.76)
  }
  for (const x of restored ? [-15.32, -8.72, 3.21, 9.91, 25.86] : [-17.6, -7.3, 7, 14, 24]) {
    map.streetTrees.push([...f.at(x, 4.56), true, 12.4 + 2 * sin(x)])
    f.block(x, 4.56, 0.37)
    f.solid('shell', x, 2.23, 4.56, 1.32, 0.043, 1.28, 0x514734)
    for (let i = -5; i <= 5; i++)
      for (const s of [-1, 1]) f.box(x + i * 0.108, 2.258, 4.56 + s * 0.421, 0.093, 0.022, 0.427, 0x474038)
  }
}
