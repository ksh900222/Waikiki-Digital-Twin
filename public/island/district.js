import * as T from '../three.module.min.js'
import { inscription } from '../finishes.js'
import { blades, interior } from './shops.js'

const white = 0xfcf9ef,
  linen = 0xe4d5bb,
  bronze = 0x48322b,
  wood = 0x98563a,
  graphite = 0x303c41,
  brass = 0xad9367
const drum = new T.CylinderGeometry(0.5, 0.5, 1, 72)
const rail = new T.BoxGeometry()
rail.material = new T.MeshStandardMaterial({
  roughness: 0.21,
  metalness: 0.28,
  transparent: true,
  opacity: 0.53,
  depthWrite: false,
})
function band(f, y, r, h, c) {
  f.solid(drum, 0, y, 0, r * 2, h, r * 2, c, 0, 0, 0, 540)
}
function arch(f, x, y, z, r, c) {
  for (let j = 0; j < 16; j++) {
    const t = (Math.PI * (j + 0.5)) / 16
    f.box(x + r * Math.cos(t), y + r * Math.sin(t), z, 0.195, r * 0.206, 0.22, c, 0, t)
  }
  for (const s of [-1, 1]) f.box(x + s * r, y - 1.88, z, 0.184, 3.82, 0.21, c)
}
function plaza({ strip }) {
  // The mapped revolving restaurant has no minimum height in the source.
  // Its drum belongs at roof level. The office below has white punched bays.
  const roof = strip(-185.25, -46.05)
  band(roof, 59.1, 7.18, 8.52, white)
  for (const r of [
    [62.4, 9.6, 3, white],
    [64.3, 12.3, 1.1, linen],
    [65.1, 14.6, 0.73, white],
    [65.54, 15.8, 0.33, white],
    [67.47, 15.36, 3.56, 0x2a4957],
    [69.37, 16.02, 0.35, white],
    [70.01, 15.38, 0.97, white],
    [70.68, 13.6, 0.42, linen],
    [71.22, 10.27, 0.73, white],
    [72.1, 5.03, 1.13, graphite],
  ])
    band(roof, ...r)
  for (let j = 0; j < 62; j++) {
    const f = roof.sub(0, 0, (j * 2 * Math.PI) / 62)
    f.box(0, 67.45, 15.4, 0.117, 3.55, 0.131, 0xc6d2cf, 0, 0, 0, 375)
    f.box(0, 69.95, 15.47, 0.28, 0.839, 0.77, white, 0, 0, 0, 375)
  }
  const shop = strip(-202.06, -10)
  shop.box(0, 9.3, 0.58, 9.55, 6.45, 0.47, 0x85b4bb)
  for (const s of [-1, 1]) shop.solid('shell', s * 4.54, 9.38, 0.91, 0.803, 6.85, 1.54, white)
  shop.pane(0, 9.17, 0.88, 8.27, 6.2)
  for (let j = -2; j <= 2; j++) shop.box(j * 1.62, 9.25, 0.91, 0.067, 6.42, 0.09, 0xa9b7b8)
  shop.sign(0, 8.84, 0.99, 3.42, 1.64, 'H&M', '#89afb1', '#df0822', 'italic bold SIZE Arial')
  inscription(shop, 'WAIKIKI BUSINESS PLAZA', 0, 10.46, 0.989, 6.28, 0.368, 0x393331)
  shop.box(0, 6.55, 1.79, 8.65, 0.112, 3.37, 0xd0ebea)
  for (let j = -2; j <= 2; j++) shop.beam([j * 1.86, 6.51, 3.32], [j * 1.86, 7.48, 0.87], 0.041, graphite)
}
function circle(work) {
  const f = work.strip(396.78, -4.29)
  for (let i = 0; i < 12; i++) band(f, 12.53 + i * 2.682, 14.67, 0.234, white)
  for (let i = 0; i < 19; i++) {
    const g = f.sub(0, 0, (2 * Math.PI * i) / 19)
    g.box(0, 27.25, 13.61, 0.215, 29.7, 1.93, white, 0, 0, 0, 315)
    for (let k = 0; k < 11; k++) {
      const floor = 12.59 + 2.682 * k
      const p = g.sub(0, 0, Math.PI / 19)
      p.solid(rail, 0, floor + 0.57, 14.331, 4.788, 0.974, 0.063, 0x9cc2bb, 0, 0, 0, 204)
      p.box(0, floor + 1.087, 14.334, 4.825, 0.068, 0.094, white, 0, 0, 0, 223)
      for (let j = -1; j <= 1; j++) p.box(1.205 * j, floor + 0.57, 14.376, 0.044, 1.05, 0.065, white)
    }
  }
  const front = work.strip(394.38, 10.23).sub(0, 0, -0.155)
  const teal = 0x379d9c
  for (let j = -1; j <= 1; j++) {
    const q = front.sub(j * 8.97, 0)
    interior(q, j < 1 ? 0 : 5, 0, 3.814, 0.84, 8.95, 3.14)
    for (let k = -2; k <= 2; k++) q.box(k * 2.162, 3.8, 1.154, 0.099, 3.16, 0.14, graphite)
    q.box(0, 5.64, 1.712, 8.99, 0.233, 3.48, teal)
    q.box(0, 5.81, 3.4, 9, 0.12, 0.118, white)
    for (let k = -1; k <= 1; k++) q.pole(k * 3.13, 3.942, 3.06, 0.141, 3.416, teal)
  }
  for (const s of [-1, 1]) {
    const q = front.sub(s * 8.96, 0)
    q.solid('plaster', 0, 2.955, 3.141, 8.857, 1.455, 0.354, 0x433e37)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 16; j++)
        q.solid(
          'plaster',
          (j - 7.5) * 0.55 + (i % 2) * 0.17,
          2.427 + i * 0.35,
          3.325,
          0.54,
          0.339,
          0.14 + 0.06 * Math.sin(i * 76 + j),
          [0x48433e, 0x373639, 0x58514b][(i * 23 + j) % 3],
        )
  }
  front.solid('ball', -4.98, 4.398, 3.44, 2.8, 1.43, 0.27, 0xffce2e)
  front.sign(
    -4.98,
    4.39,
    3.586,
    2.476,
    0.568,
    "Eggs 'n Things",
    '#ffcf34',
    '#2f2925',
    'italic bold SIZE Georgia',
  )
  inscription(front, 'WAIKIKI CIRCLE HOTEL', 4.5, 6.09, 3.487, 7.12, 0.466, 0x288077)
}
function espacio(work) {
  const f = work.strip(351.83, 4.12).sub(0, 0, -0.125)
  for (let j = 0; j < 9; j++) {
    const y = 8.02 + j * 3.864
    f.box(0, y, 1.083, 18.97, 0.385, 2.32, white, 0, 0, 0, 310)
    f.solid('koa', 0, y - 0.201, 1.156, 18.38, 0.056, 2.12, wood)
    f.solid(rail, 0, y + 0.68, 2.07, 18.61, 1, 0.036, 0xa8bec0, 0, 0, 0, 260)
    f.box(0, y + 1.211, 2.07, 18.64, 0.07, 0.076, white)
    for (let k = -4; k <= 4; k++) f.box(2 * k, y + 0.675, 2.083, 0.048, 1.01, 0.069, white)
    for (const s of [-1, 1]) {
      f.solid('koa', s * 4.44, y - 1.987, 0.56, 0.815, 3.72, 1.02, bronze)
      f.solid('glow', s * 4.44, y - 1.03, 1.11, 0.152, 0.381, 0.153, 0xffca87)
    }
  }
  for (const s of [-1, 1]) f.solid('shell', s * 9.13, 20.66, 1.1, 0.78, 37.17, 2.36, white)
  interior(f, 6, 0, 4.68, 0.877, 17.5, 4.89)
  for (const j of [-1, 0, 1]) arch(f, 4.53 * j, 5.03, 1.526, 2.18, white)
  f.box(0, 7.209, 1.86, 18.48, 0.24, 3.66, white)
  for (const s of [-1, 1]) f.solid('koa', s * 2.28, 4.62, 1.59, 0.403, 4.79, 0.65, bronze)
  f.solid('shell', -3.43, 4.52, 1.621, 2.11, 4.55, 0.512, white)
  inscription(f, 'ESPACIO', -3.43, 4.75, 1.902, 1.66, 0.255, 0xac8149)
  f.sign(3.43, 4.58, 1.897, 1.5, 0.35, '2452', '#f3ecdd', '#826035')
}
function kuhio(work) {
  const lay = work.strip(-104, -214, true)
  lay.solid('koa', 0, 9.09, 1.71, 21.77, 0.376, 4.8, bronze)
  blades(lay, 21.77, 9.37, 2.42, 6.93, wood, 0.342)
  for (const x of [-7.15, 0, 7.15])
    for (const s of [-1, 1]) lay.beam([x, 2.23, 3.22], [x + s * 3.47, 9.054, 3.22], 0.366, wood, 'box')
  for (const x of [-7.15, 0, 7.15]) {
    lay.solid('shell', x, 2.57, 3.218, 1.75, 0.67, 1.39, linen)
    lay.plant(x, 2.9, 3.22, 1.45, x, true)
    lay.block(x, 3.22, 0.954)
  }
  lay.box(0, 7.234, 3.381, 3.43, 1.715, 0.139, 0x222221)
  lay.sign(0, 7.334, 3.469, 3.14, 0.63, 'L A Y L O W', '#222221')
  lay.sign(0, 6.873, 3.47, 2.28, 0.31, 'H I D E O U T', '#222221')
  const garden = work.strip(16, -239.77).sub(0, 0, 0.02)
  garden.solid('koa', 0, 6.42, 1.211, 65, 0.328, 3.98, bronze)
  for (let j = -5; j <= 5; j++) {
    const x = j * 5.78
    garden.pole(x, 4.256, 2.644, 0.314, 4.02, 0x3f4545)
    garden.block(x, 2.644, 0.203)
    garden.solid('glow', x + 2.6, 6.215, 2.107, 1.11, 0.063, 0.21, 0xffdc91)
    garden.plant(x, 6.64, 2.43, 1.19, x, true)
  }
  inscription(garden, 'HILTON GARDEN INN', 0, 6.952, 3.19, 9.34, 0.65, white)
  const lilia = work.strip(94.8, -241.52).sub(0, 0, -0.166)
  lilia.solid('plaster', 0, 18.37, 0.784, 29.45, 17.61, 1.21, 0xe8dccc)
  for (let j = -39; j <= 39; j++)
    lilia.box(j * 0.363, 18.53, 1.49, 0.093, 17.17, 0.328, Math.abs(j) % 12 === 0 ? 0x947f65 : linen)
  lilia.box(0, 6.31, 1.64, 29.4, 0.45, 3.75, graphite)
  for (let j = -2; j <= 2; j++) {
    lilia.pane(j * 5.77, 7.985, 1.588, 5.69, 2.91)
    lilia.plant(j * 5.77, 6.59, 2.26, 1.16, j, true)
  }
  lilia.solid('koa', 0, 7.92, 1.677, 6.23, 2.64, 0.39, bronze)
  for (const [y, text] of [
    [8.35, 'WAIKIKI'],
    [7.52, 'MARKET'],
  ])
    inscription(lilia, text, 0, y, 1.898, 4.2, 0.627, white)
}
function galleria({ strip }) {
  const f = strip(-357, -22.03).sub(0, 0, -0.101)
  interior(f, 6, 0, 5.72, 1.28, 20, 6.73)
  for (let j = -7; j <= 7; j++) {
    const angle = j * 0.058,
      q = f.sub(Math.sin(angle) * 37, Math.cos(angle) * 37 - 33.36, angle)
    q.box(0, 10.68, 0, 2.22, 3.65, 2.99, white)
    for (const h of [9.21, 11.87, 12.47]) q.box(0, h, 1.494, 2.23, 0.163, 0.42, linen)
  }
  for (const s of [-1, 1]) {
    const p = f.sub(s * 7.38, 1.83)
    p.solid(drum, 0, 2.44, 0, 4.1, 0.387, 4.1, 0xa57648)
    for (let j = -6; j <= 6; j++) {
      const q = p.sub(0, 0, j * 0.256)
      q.pane(0, 5.633, 2.08, 0.542, 6.04)
      q.box(0.26, 5.673, 2.086, 0.045, 6.14, 0.089, brass)
    }
    for (let j = 0; j < 14; j++)
      p.solid(
        'ball',
        Math.cos(j * 2.4) * 1.066,
        2.85 + 0.297 * j,
        Math.sin(j * 2.4) * 0.78 + 0.591,
        1.21,
        0.929,
        1.18,
        s === 1 ? 0xb6205a : 0xf8af29,
      )
    p.block(0, 0, 2.11)
  }
  f.box(0, 8.74, 4.31, 3, 3.176, 0.22, 0x1f2e32)
  inscription(f, 'T', 0, 9.016, 4.445, 1.44, 1.645, white)
  f.sign(0, 7.65, 4.436, 2.57, 0.384, 'G A L L E R I A', '#1f2e32')
}
function kalakaua({ strip }) {
  const brew = strip(-78.1, -14.18).sub(0, 0, -0.036)
  brew.solid('koa', 0, 9.41, 1.55, 16.8, 0.416, 3.491, bronze)
  blades(brew, 16.8, 9.672, 1.839, 4.066, wood)
  for (let j = -4; j <= 4; j++) {
    const x = j * 1.981
    brew.box(x, 7.056, 2.229, 0.087, 1.664, 0.074, graphite)
    brew.plant(x, 6.2, 1.886, 1.19, j * 2, true)
  }
  brew.box(0, 7.83, 2.229, 16.01, 0.107, 0.134, graphite)
  for (const s of [-1, 1])
    for (let i = 0; i < 14; i++)
      brew.solid('plaster', s * (8.638 + i * 0.312), 8.097, 0.825, 0.206, 5.14, 0.57, 0xb79f7b)
  const green = strip(-101.4, -15.08)
  green.solid('plaster', 0, 8.598, 0.924, 13.52, 5.12, 0.87, 0x385d39)
  for (let i = -8; i <= 8; i++) green.plant(i * 0.77, 6.291, 1.5, 0.914, i, true)
  inscription(green, 'BEACHCOMBER', 0, 8.76, 1.411, 6.949, 0.542, white)
  const centre = strip(-199.5, 15.18, true)
  for (let j = -2; j <= 2; j++) {
    const x = j * 3.07
    centre.solid('shell', x, 8.38, 0.878, 3.065, 5.79, 0.83, linen)
    centre.display(x, 7.224, 1.314, 2.68, 2.61, j % 2 ? 2 : 1)
    arch(centre, x, 7.486, 1.493, 1.412, 0xb39364)
  }
  centre.solid('koa', 0, 11.36, 1.08, 15.57, 0.394, 2.56, wood)
  const earls = strip(-159.9, -15.71)
  earls.cladding(0, 8.4, 0.799, 9.889, 4.31, true)
  for (let k = -1; k <= 1; k++) {
    earls.pane(k * 3.05, 8.72, 1.038, 2.768, 2.96)
    earls.box(k * 3.05, 8.391, 1.434, 2.88, 0.107, 1.81, 0x286e87, 0.31)
  }
  inscription(earls, 'EARLS', 0, 6.735, 1.032, 3.22, 0.614, white)
}
// Mechanical screens, skylights and parking stalls on the stepped mall roof.
function roofDeck({ strip }) {
  const f = strip(-5, -176)
  f.solid('plaster', 0, 17.68, 0, 137, 0.127, 63, 0xd7d3ca, 0, 0, 0, 720)
  for (const z of [-26, -12, -4, 12, 24]) {
    for (let j = -24; j <= 24; j++) {
      const x = j * 2.64
      if (Math.abs(j) < 3 || Math.abs(j - 14) < 2) continue
      f.box(x, 17.771, z, 0.113, 0.028, 5.469, 0xfffff1, 0, 0, 0, 460)
      if ((j * j + z * 7) % 9 > 2) {
        const color = [0xf1f1f1, 0x3d4548, 0x959798, 0x405066, 0xa74238][Math.abs(j + z) % 5]
        f.box(x + 1.315, 18.227, z, 1.78, 0.849, 4.266, color, 0, 0, 0, 409)
        f.box(x + 1.315, 18.823, z, 1.557, 0.664, 2.54, 0x344651, 0, 0, 0, 409)
        f.box(x + 1.315, 19.16, z, 1.5, 0.09, 1.91, color, 0, 0, 0, 409)
      }
    }
  }
  for (let j = 0; j < 4; j++) {
    const x = -85 - j * 6.25
    f.box(x, 14.44, 65, 5.76, 0.292, 36, 0x253949, 0.032, 0, 0, 550)
    for (let k = -5; k <= 5; k++)
      f.box(x, 14.61 - 0.095 * k, 65 + 3 * k, 5.76, 0.051, 0.062, 0x9aa7ac, 0, 0, 0, 485)
  }
}
export function district(work) {
  inland(work)
  plaza(work)
  circle(work)
  espacio(work)
  kuhio(work)
  galleria(work)
  kalakaua(work)
  roofDeck(work)
}

function inland({ strip }) {
  const ebi = strip(-85, -248.72, true)
  ebi.solid('shell', -14.7, 2.133, -1.25, 16.5, 0.202, 18.93, linen)
  ebi.solid('shell', 0, 2.131, 4.11, 27, 0.195, 8.24, linen)
  ebi.solid('koa', 0, 4.01, 0.19, 6.38, 3.56, 0.16, wood)
  interior(ebi, 2, 0, 3.728, 0.292, 5.62, 2.922, 'EbiNomi')
  for (const x of [-2.68, -1.38, 0.84, 2.677]) ebi.box(x, 3.75, 0.638, 0.088, 2.99, 0.15, graphite)
  ebi.box(0, 5.524, 0.316, 6.3, 0.631, 0.39, 0x151414)
  ebi.sign(0, 5.522, 0.53, 2.66, 0.592, 'EbiNomi', '#151414', '#daeaff', 'italic bold SIZE Arial')
  ebi.sign(-2.269, 5.512, 0.531, 1.022, 0.295, 'OPEN', '#151414', '#ff5748')
  ebi.box(0, 6.039, 0.36, 6.45, 0.202, 2.71, white)
  for (let j = 0; j < 3; j++) {
    const x = 0.41 + j * 0.708
    ebi.box(x, 4.107, 0.806, 0.644, 1.02, 0.036, 0x292425)
    for (let k = 0; k < 6; k++) {
      ebi.box(x - 0.06, 4.481 - k * 0.141, 0.84, 0.318 + 0.022 * Math.cos(j + k), 0.021, 0.013, white)
      ebi.box(x + 0.205, 4.481 - k * 0.141, 0.84, 0.077, 0.025, 0.013, 0xe9bc6f)
    }
  }
  const q = strip(-277.98, -242.38).sub(0, 0, 0.013)
  // Openwork garage screen on Kuhio. Use alpha-tested geometry so that
  // the openings still show the dark garage behind the lattice.
  const panel = new T.PlaneGeometry()
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const c = canvas.getContext('2d')
  c.fillStyle = 'white'
  c.fillRect(0, 0, 128, 128)
  c.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 4; i++) {
    c.translate(64, 64)
    c.rotate(Math.PI / 2)
    c.translate(-64, -64)
    c.beginPath()
    c.ellipse(33, 33, 30, 17, 0.785, 0, Math.PI * 2)
    c.fill()
  }
  const tex = new T.CanvasTexture(canvas)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(12, 33)
  panel.material = new T.MeshStandardMaterial({ map: tex, alphaTest: 0.32, side: T.DoubleSide })
  for (let j = -7; j <= 7; j++) {
    const x = 4.51 * j
    q.box(x, 13.918, 0.827, 4.51, 14.383, 0.257, 0x464848)
    q.solid(panel, x, 13.898, 1.184, 4.51, 14.298, 1, 0xe9ddc7, 0, 0, 0, 220)
    q.solid('shell', x + 2.25, 13.85, 1.076, 0.211, 14.942, 0.699, white)
  }
  q.box(-4, 6.463, 2.46, 16, 0.39, 5.82, white)
  inscription(q, 'ROYAL KUHIO', -4, 6.74, 5.4, 4.2, 0.398, 0xac8940)
  const holiday = strip(-113.65, -420.04, true)
  for (let j = 0; j < 6; j++) {
    holiday.box(0, 6.011 + 2.95 * j, 0.69, 10.15, 0.197, 1.325, 0x3194bc)
    for (const s of [-1, 1])
      holiday.solid(
        'plaster',
        s * (5.1 + 0.51 * Math.sin(j)),
        7.48 + 2.94 * j,
        0.945,
        1.37,
        3.042,
        0.44,
        0x92d8e8,
        0,
        0.17 * s * Math.cos(j),
      )
  }
  holiday.box(0, 5.967, 1.499, 7.3, 0.148, 3.55, 0x52b3cc, 0.153)
  const fair = strip(40, -418.48, true)
  for (let j = 0; j < 4; j++) fair.box(0, 6.32 + 2.593 * j, 1.184, 24.94, 1.172, 2.75, 0xe7e1d6, 0, 0, 0, 280)
  const island = strip(-205.9, -386.5).sub(0, 0, -Math.PI / 2 + 0.038)
  for (let j = 0; j < 36; j++) island.box(0, 15.25 + j * 2.71, 0.64, 37.78, 0.172, 1.72, white, 0, 0, 0, 460)
  for (let i = -6; i <= 6; i++) island.box(i * 3.12, 63.49, 0.897, 0.131, 98.19, 1.22, white, 0, 0, 0, 460)
  const resort = strip(404, -73.02).sub(0, 0, -0.107)
  for (const j of [-1, 1]) resort.box(j * 14.05, 56.11, -15.72, 2.8, 1.16, 32.24, 0x32846f, 0, 0, 0, 420)
  resort.box(0, 56.15, 0, 31.72, 1.046, 1.815, 0x318673, 0, 0, 0, 420)
  const monarch = strip(299.7, -136.1).sub(0, 0, -0.094)
  for (let j = 0; j < 5; j++) monarch.box(0, 6.62 + 2.54 * j, 0.19, 31.26, 1.26, 2.56, 0xbe8268, 0, 0, 0, 290)
  const hyatt = strip(0, 0)
  for (const [x, z] of [
    [274, -28],
    [180, -36],
  ]) {
    const f = hyatt.sub(x, z, -0.079)
    f.box(0, 115.79, 0, 13.16, 3.73, 23.42, 0xe6c193, 0, 0, 0, 650)
    for (const s of [-1, 1]) {
      f.box(9.31 * s, 114.95, 0, 4.63, 1.13, 22.03, 0x304354, 0, 0, 0, 640)
      for (let k = -4; k <= 4; k++)
        f.box(9.31 * s, 115.57, k * 2.42, 4.72, 0.09, 0.093, 0xbfb9ab, 0, 0, 0, 400)
    }
  }
}
