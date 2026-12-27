// 140 Liliuokalani. The serving hatch faces down the strip of turf,
// with the sidewalk to the customer's right. The rear prep area and
// depth of the court are inferred from the street and counter photos.
export const sunGrill = "O'sun Grill"
export const sunViews = {
  entry: ['잔디 마당', -3.16, -1.1, 1.803, -0.065],
  order: ['주문 창구', -2.54, -2.16, 1.57, -0.057],
  case: ['메뉴와 발판', -0.99, -2.12, 1.571, -0.4],
  glass: ['창구 옆 유리', -0.56, -1.48, 1.16, -0.054],
  kitchen: ['철판과 환기 후드', -0.1, -2.46, 1.71, 0.045],
  patio: ['야외 테이블', -1.5, -1.43, -0.1, -0.208],
}
export function sunFront(f) {
  f.room(0, 4.11, 0.31, 8.78, 3.75, sunGrill, 3, 0)
  for (const s of [-1, 1]) f.box(s * 4.419, 4.11, 0.346, 0.115, 3.76, 0.137, 0xe1d7c6)
  f.box(0, 6.04, 0.33, 8.94, 0.125, 0.196, 0xe1d7c6)
}
export function sunSigns(ctx) {
  ctx.fillStyle = '#242127'
  ctx.fillRect(0, 0, 512, 256)
  ctx.fillStyle = '#ff21a8'
  ctx.font = '900 79px Georgia'
  ctx.fillText('O’SUN   GRILL', 256, 50, 492)
  ctx.fillStyle = '#ffde89'
  ctx.font = '900 30px Arial'
  ctx.fillText('BUILD YOUR OWN COMBO', 256, 120, 490)
  ;['SHRIMP', 'RIBS', 'MAHI', 'STEAK', 'CHICKEN', 'WINGS'].forEach((t, i) => {
    const x = 48 + 83 * i
    ctx.font = 'bold 15px Arial'
    ctx.fillStyle = '#fff1cf'
    ctx.fillText(t, x, 234, 77)
    ctx.beginPath()
    ctx.arc(x, 179, 35, 0, Math.PI * 2)
    ctx.fill()
    for (let j = 0; j < 42; j++) {
      ctx.fillStyle = ['#c77b32', '#673620', '#df9035', '#68a64a', '#e4cd97'][(i + j * j + (j % 3)) % 5]
      ctx.beginPath()
      ctx.arc(
        x + Math.sin(j * 7) * Math.sqrt(j) * 4,
        179 + Math.cos(j * 7) * Math.sqrt(j) * 4,
        5,
        0,
        Math.PI * 2,
      )
      ctx.fill()
    }
  })
}
export function sunCourt({ frame, box, put, bounce, chair, planter }) {
  const steel = 0xaaa9a6,
    cream = 0xfff7e4,
    ink = 0x252126,
    red = 0xc54622,
    amber = 0xffbd60
  put('floor', 0, -0.04, -3.51, 8.85, 0.08, 7.06, 0x5b7040)
  box(0, 1.98, -7, 8.82, 4, 0.1, 0xece2ce)
  for (const s of [-1, 1]) box(s * 4.415, 1.96, -3.5, 0.08, 4, 7, cream)
  put('sky', 0, 4.05, -3.5, 8.91, 0.08, 7.1, cream)
  // Blue-trimmed windows, red service recess and exposed conduit.
  for (const x of [-3.27, -1.1, 1.07, 3.24]) {
    box(x, 2.63, -6.924, 2.11, 1.58, 0.079, 0x185998)
    put('frost', x, 2.63, -6.878, 1.986, 1.443, 0.028, 0x605048)
    for (let i = 0; i < 13; i++) box(x, 1.998 + i * 0.108, -6.851, 1.993, 0.032, 0.048, 0x544438, 0, 0.44)
    box(x, 0.864, -6.94, 2.108, 1.337, 0.054, 0x713630)
    box(x, 1.546, -6.799, 2.14, 0.084, 0.337, cream)
  }
  for (const x of [0.87, 1.01]) {
    put('tube', x, 0.915, -6.656, 0.047, 1.83, 0.047, steel)
    put('tube', x, 0.057, -5.18, 0.047, 2.99, 0.047, steel, 0, Math.PI / 2)
  }
  // Axle, chassis, stainless shell and folding hatch.
  const g = frame(1.04, -2.16, -Math.PI / 2)
  frame(2.65, -2.16).foot(3.43, 2.96)
  g.box(0, 0.38, -1.6, 2.72, 0.17, 3.3, ink)
  g.box(0, 0.86, -1.62, 2.76, 0.84, 3.24, red)
  g.box(0, 1.84, -3.19, 2.76, 1.75, 0.09, steel)
  g.box(0, 2.846, -1.46, 3.01, 0.13, 3.49, cream)
  g.box(0, 2.688, -0.079, 2.725, 0.249, 0.158, red)
  // Curbside service door and louvred vents.
  g.box(1.388, 1.637, -0.81, 0.041, 2.125, 0.91, ink)
  g.box(1.415, 1.637, -0.81, 0.025, 2.059, 0.848, cream)
  g.box(1.45, 1.437, -0.509, 0.039, 0.221, 0.035, ink)
  for (let i = 0; i < 10; i++) g.box(1.391, 1.7 + i * 0.044, -2.789, 0.042, 0.025, 0.566, steel)
  for (let i = 0; i < 3; i++) g.box(1.541 - i * 0.073, 0.117 + i * 0.174, -0.806, 0.326, 0.046, 0.832, steel)
  for (let i = 0; i < 23; i++)
    g.box(1.386, 1.38, -0.093 - i * 0.136, 0.037, 0.054, 0.078, i % 2 ? cream : red)
  g.box(0, 2.624, 0.47, 2.96, 0.074, 1.02, red, 0, 0.093)
  g.put('light', 0, 2.551, 0.34, 2.12, 0.022, 0.06, cream)
  g.put('logo', 0, 3.082, 0.168, 2.65, 0.395, 0.081, cream)
  g.put('menu', 0, 0.844, 0.025, 2.63, 0.695, 0.043, cream)
  for (const s of [-1, 1]) {
    for (const z of [-1.7, -2.44]) {
      g.put('tube', s * 1.282, 0.323, z, 0.636, 0.22, 0.636, ink, Math.PI / 2)
      g.put('tube', s * 1.406, 0.323, z, 0.36, 0.041, 0.36, steel, Math.PI / 2)
    }
    g.box(s * 1.348, 1.958, -1.625, 0.06, 1.717, 3.195, cream)
    g.box(s * 1.122, 1.997, -0.02, 0.514, 1.528, 0.131, red)
    g.box(s * 1.13, 1.825, 0.056, 0.426, 0.914, 0.019, ink)
    for (let i = 0; i < 2; i++) {
      g.put('oval', s * 1.13, 1.61 + i * 0.423, 0.076, 0.368, 0.31, 0.022, cream)
      for (let j = 0; j < 11; j++)
        g.put(
          'oval',
          s * 1.13 + Math.cos(j * 4) * 0.096,
          1.61 + i * 0.423 + Math.sin(j * 4) * 0.078,
          0.092,
          0.096,
          0.081,
          0.021,
          [0x993f1a, 0xd68a34, 0x719233][j % 3],
        )
    }
    g.box(s * 1.13, 2.401, 0.09, 0.102, 0.14, 0.13, ink)
    g.put('light', s * 1.13, 2.318, 0.099, 0.076, 0.108, 0.072, amber)
    bounce(0.79, 2.293, -2.16 + s * 1.13, 1.1)
    g.put('metal', s * 0.869, 1.923, 0.049, 0.041, 1.318, 0.067, steel)
    g.put('glass', s * 0.659, 1.925, 0.026, 0.389, 1.293, 0.02, cream)
  }
  g.put('metal', 0, 1.249, 0.14, 1.981, 0.068, 0.449, steel)
  g.box(-0.23, 1.389, 0.019, 0.324, 0.208, 0.086, ink, 0, -0.19)
  g.box(-0.23, 1.39, 0.065, 0.296, 0.17, 0.012, 0x52626c, 0, -0.19)
  for (let i = 0; i < 5; i++) {
    const x = 0.12 + i * 0.084
    g.put('tube', x, 1.379, 0.077, 0.064, 0.2, 0.064, [cream, red, amber, steel, ink][i])
    g.put('cone', x, 1.509, 0.077, 0.054, 0.063, 0.054, red)
  }
  g.put('metal', 0, 2.237, -2.708, 2.53, 0.507, 0.787, steel)
  for (let j = -16; j <= 16; j++) g.box(j * 0.074, 2.224, -2.304, 0.043, 0.391, 0.055, ink, 0.122)
  g.put('light', 0, 1.97, -2.404, 2.302, 0.034, 0.044, cream)
  g.put('metal', 0, 1.097, -2.571, 2.548, 0.624, 0.98, steel)
  g.box(0, 1.423, -2.568, 1.58, 0.049, 0.862, ink)
  for (let j = 0; j < 7; j++)
    g.put('oval', 0.495 * Math.cos(j), 1.463, -2.56 + 0.253 * Math.sin(j), 0.229, 0.064, 0.145, 0xa95c28)
  bounce(3.12, 1.91, -2.16, 1.45)
  // Customer step, ice chest, sandwich board.
  g.box(0, 0.094, 0.488, 1.178, 0.183, 0.816, 0xc79155)
  g.box(0, 0.193, 0.488, 1.028, 0.017, 0.666, ink)
  frame(0.53, -2.16).foot(0.811, 1.17)
  g.box(-0.984, 0.218, 0.624, 0.455, 0.425, 0.51, 0x234d9d)
  g.box(-0.984, 0.462, 0.624, 0.479, 0.076, 0.543, cream)
  frame(0.416, -3.144).foot(0.51, 0.48)
  for (const s of [-1, 1]) g.box(1.491, 0.454, 0.32 + s * 0.135, 0.594, 0.94, 0.045, cream, 0, -s * 0.29)
  g.put('menu', 1.491, 0.534, 0.468, 0.549, 0.401, 0.021, cream, 0, -0.29)
  frame(0.72, -0.669).foot(0.619, 0.609)
  for (const x of [-3.25, -0.53, 2.36]) {
    frame(x, -5.31).foot(0.886, 0.886)
    put('tube', x, 0.748, -5.31, 0.91, 0.052, 0.91, 0x9d907e)
    put('tube', x, 0.37, -5.31, 0.083, 0.733, 0.083, ink)
    for (const s of [-1, 1]) chair(x + s * 0.733, -5.31, (-s * Math.PI) / 2, 0x877969)
    planter(x, -6.65)
  }
}
