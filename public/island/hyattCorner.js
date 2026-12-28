// The Koa frontage and the chamfer meet at the northern corner of OSM
// 49289160. Work in the coordinates of suite 136's Koa opening.
export const hyattMarket = 'ABC Stores 17'
const angle = 3.0948 - 2.2864,
  c = Math.cos(angle),
  s = Math.sin(angle)
const half = 4.425,
  run = 12.81,
  mid = run / 2
export const cornerOrigin = { x: half + c * mid, z: -s * mid, angle }
const edge = half + c * run
export function marketFloor(x, z) {
  return x > -half + 0.23 && x < edge - 0.23 && (x - half) * s + z * c < -0.23
}
export function hyattBay(x, z) {
  // Suppress the default lintel and awning where the gallery meets ABC.
  return Math.hypot(x - 161, z - 22.8) < 0.09 || Math.hypot(x - 151.43, z - 24.99) < 0.09
}
function emblem(ctx) {
  ctx.translate(170, 0)
  ctx.scale(4.3, 1)
  ctx.translate(-170, 0)
  ctx.fillStyle = '#ffe8a4'
  ctx.font = 'bold 27px Georgia'
  ctx.fillText('ABC', 170, 18, 303)
  ctx.font = 'bold 12px Arial'
  ctx.fillText('S T O R E S', 170, 36, 305)
}
export function marketSign(g, x, y, z) {
  g.box(x, y, z, 1.05, 0.747, 0.192, 0x563621)
  g.sign(x, y, z + 0.104, 1.015, 0.713, emblem, '#5b3926')
  for (const side of [-1, 1]) {
    g.beam([x + side * 0.29, y + 0.39, z], [x + side * 0.29, y + 0.45, z + 0.26], 0.017, 0x292422)
    g.solid('glow', x + side * 0.29, y + 0.428, z + 0.259, 0.107, 0.053, 0.112, 0xffdf99)
  }
}
export function cornerFront(g, h) {
  const k = g.sub(cornerOrigin.x, cornerOrigin.z, angle),
    y = 2.235 + h / 2
  const brown = 0x282422,
    plaster = 0xf2e8d7
  // Open central shutter, with folded glass leaves on either jamb.
  k.room(
    0,
    y,
    0,
    8.94,
    h,
    { main: hyattMarket, returnOrigin: cornerOrigin },
    5,
    [-1, 1].map((i) => [i * 3.88, 0, 0.063, 1.11, h]),
  )
  for (const i of [-1, 1]) {
    k.solid('plaster', i * 5.43, y, 0.086, 2.02, h, 0.54, plaster)
    for (const x of [3.29, 3.37, 4.42]) k.box(i * x, y, 0.142, 0.063, h, 0.147, brown)
    k.box(i * 3.43, y, 0.231, 0.132, h, 0.326, brown)
    k.solid('plaster', i * 6.28, 4.86, 0.23, 0.39, 5.32, 0.74, plaster)
    k.plant(i * 5.68, 2.2, 1.34, 1.19, i, true)
  }
  k.solid('plaster', 0, 7.11, 0.263, 12.89, 3.59, 0.73, plaster)
  k.box(0, 8.948, 0.64, 13.19, 0.165, 1.29, 0xc5a57d)
  k.box(0, 5.856, 0.71, 12.99, 1.03, 1.414, 0xd4c6ac)
  k.box(0, 5.804, 1.435, 8.36, 0.627, 0.134, brown)
  k.sign(0, 5.804, 1.508, 2.76, 0.412, 'ABC Store', '#292325', '#ffe39c')
  for (const [y, w, t, title] of [
    [8.337, 7.31, 0.708, 'HYATT REGENCY'],
    [7.749, 4.57, 0.604, 'WAIKIKI'],
    [7.297, 3.224, 0.375, 'RESORT & SPA'],
    [6.977, 3.046, 0.301, '2424 KALAKAUA'],
  ]) {
    k.sign(0, y, 0.64, w, t, title, '#b6aa9b', '#221f21', 'bold SIZE Georgia')
  }
  marketSign(k, -5.34, 5.81, 1.449)
  for (let j = -3; j <= 3; j++) k.solid('glow', j * 1.34, 5.331, 0.995, 0.159, 0.038, 0.156, 0xffdfae)
  k.lamp(0, 5.25, 1, 5)
  k.box(0, 2.104, 1.71, 12.826, 0.236, 4.198, 0xa48c74)
  for (let j = 0; j < 6; j++)
    for (let i = -6; i <= 6; i++) {
      const x = i * 0.98 + (j % 2) * 0.275
      k.box(
        x,
        2.227,
        0.34 + j * 0.634,
        0.974,
        0.023,
        0.629,
        [0xc3ac93, 0xd7bfa0, 0xc6af99, 0xe2c9ac][(i + 6 + 3 * j) % 4],
      )
    }
}
// Complete the wedge between the two non-orthogonal portals. The room's
// back boundary and merchandising are inferred from the two street views.
export function cornerInterior({ frame, h, B, rack }, shirts) {
  const { box, put } = frame(),
    D = -B + 0.04,
    width = edge - half
  const end = (edge + half) * 0.5,
    cream = 0xf0dfbb
  put('floor', end, -0.04, -D / 2, width, 0.08, D, 0xcdb69f)
  box(end, h + 0.042, -D / 2, width, 0.084, D, 0xf6edd7)
  box(end, h / 2, -D, width, h, 0.09, cream)
  box(edge, h / 2, -D / 2, 0.082, h, D, cream)
  const face = frame(cornerOrigin.x, cornerOrigin.z, angle)
  for (const i of [-1, 1]) {
    face.box(i * 5.423, h / 2, 0, 2.01, h, 0.08, cream)
    for (const x of [3.31, 4.42]) face.box(i * x, h / 2, -0.063, 0.063, h, 0.114, 0x2d2522)
  }
  for (let j = 0; j < 5; j++) {
    const x = 5.18 + j * 1.72,
      front = (-(x - half) * s) / c - 0.19
    put('light', x, h - 0.043, (front - D) / 2, 0.092, 0.052, front + D, 0xffefd4)
  }
  // Snacks and beachwear face the chamfer, keeping the door axis clear.
  rack(frame(9.19, -8.27, angle), 1.64, 4, 'market')
  shirts(frame(5.62, -5.91, angle), 2.22)
  rack(frame(9.15, -10.89, angle), 3.15, 5, 'market')
  rack(frame(7.72, B + 0.28), 6.38, 5, 'market')
  for (let j = 0; j < 4; j++)
    put(
      'floatRing',
      5.1,
      0.19 + j * 0.267,
      -2.19,
      1.07,
      1.07,
      0.266,
      [0x249fba, 0xfeaf4a, 0xd4a4ce, 0x9bd189][j],
      0,
      Math.PI / 2,
    )
  frame(5.1, -2.19).foot(1.04, 1.04)
}

// Endpoints of the long podium wall between the two chamfers of 49289160.
// Derive the bearing in world axes so the five bays cannot fan off the wall.
const koaEnd = [154.6, 22.5], beachEnd = [122.9, 47.4]
export const galleryAxis = [
  (koaEnd[0] + beachEnd[0]) / 2,
  (koaEnd[1] + beachEnd[1]) / 2,
  Math.atan2(koaEnd[1] - beachEnd[1], beachEnd[0] - koaEnd[0]),
]
export const galleryApron = [
  [162, 20.8], [155.2, 22.98], [123, 47.97], [121, 55.1],
  [114.2, 46.4], [122.4, 38], [143.1, 18.6], [156, 8.4], [162, 13.1],
]
