// Ground-floor zones, not a measured floor plan. The two portals use the existing
// IMP street anchors. Aloha Street, 2024/10/407218, photos 1, 4, 6 and 7.
const red = 0xc61226,
  white = 0xfffdf6,
  iron = 0x453f3b,
  steel = 0xaaa9a4,
  green = 0x007653,
  oak = 0xc59663
export const targetViews = {
  Starbucks: {
    entry: ['쇼핑몰 쪽 입구', 0, -0.52, -0.39, -0.09],
    case: ['커피 바와 베이커리', -1.65, -1.54, -0.39, -0.19],
    cart: ['쇼핑 카트', 0.58, -0.68, 1.15, -0.48],
    glass: ['아케이드 쪽 유리문', 0.33, -4.42, 3.11, -0.08],
  },
  Target: {
    entry: ['쿠히오 쪽 입구', 0, -0.51, 0.12, -0.13],
    case: ['계단식 과일 매대', 1.04, -1.44, 0.4, -0.47],
    aisle: ['식료품 코너', -0.53, -3.29, -0.69, -0.11],
    glass: ['쿠히오 쪽 유리문', 0.41, -4.52, 3.06, -0.11],
  },
}
function bullseye(c, w, h) {
  c.translate(w * 0.28, h / 2)
  c.scale((w * 0.739) / (h * 3.11), 1)
  for (const [r, color] of [
    [0.367, 'white'],
    [0.242, '#b7091b'],
    [0.132, 'white'],
  ]) {
    c.beginPath()
    c.arc(0, 0, h * r, 0, 2 * Math.PI)
    c.fillStyle = color
    c.fill()
  }
  c.textAlign = 'left'
  c.fillText('target', h * 0.43, 0)
}
export function targetFront(f, cafe) {
  const edge = cafe ? 3.45 : 2.51
  f.room(0, 3.79, 0.024, edge * 2, 3.11, cafe ? 'Starbucks' : 'Target', 3, [
    ...[-1, 1].flatMap((s) => [
      [s * 0.777, -0.365, 0.08, 1.49, 2.312],
      [(s * (edge + 1.64)) / 2, 0, 0.08, edge - 1.71, 3.03],
    ]),
  ])
  const end = cafe ? 4.645 : 4.29
  for (const s of [-1, 1]) {
    const x = (s * (end + edge)) / 2
    f.box(x, 3.81, 0.045, end - edge, 3.29, 0.28, 0xdfd9cc)
    for (let i = 0; i < 6; i++)
      f.box(x, 2.51 + i * 0.55, 0.195, end - edge - 0.014, 0.54, 0.038, i % 2 ? 0xe5ded0 : 0xe9e3d8)
    for (const u of [1.59, edge]) f.box(s * u, 3.79, 0.135, 0.093, 3.14, 0.169, iron)
    f.box((s * (edge + 1.59)) / 2, 4.68, 0.107, edge - 1.59, 0.056, 0.09, iron)
    f.box(s * 0.79, 3.275, 0.14, 1.53, 0.064, 0.084, steel)
    f.box(s * 0.045, 3.414, 0.133, 0.061, 2.354, 0.082, iron)
    f.solid('glow', s * 2.06, 5.48, 1.56, 0.136, 0.055, 0.136, white)
    f.lamp(s * 2.06, 5.33, 1.56, 4)
  }
  f.box(0, 5.59, 0.96, end * 2, 0.21, 2.65, 0xe4dfda)
  f.box(0, 5.385, 0.079, end * 2, 0.15, 0.28, iron)
  f.box(0, 4.964, 0.14, 3.18, 0.796, 0.24, iron)
  f.sign(0, 4.974, 0.269, 3.11, 0.739, bullseye, '#b7091b', '#ffffff', 'bold SIZE Arial')
  if (!cafe) {
    for (let i = -6; i <= 6; i++) f.box(i * 0.617, 6.84, 0.35, 0.106, 2.32, 0.365, oak)
    for (const s of [-1, 1]) {
      f.box(s * 3.52, 2.463, 0.52, 1.488, 0.43, 0.62, 0xb0aea5)
      for (let i = -1; i <= 1; i++) f.plant(s * 3.52 + i * 0.45, 2.64, 0.5, 0.68, i + 7, true)
      f.block(s * 3.52, 0.53, 0.76)
    }
  } else {
    f.box(0, 2.247, 1.141, 4.14, 0.021, 1.71, 0x59554f)
    f.sign(-2.65, 2.857, 0.778, 0.673, 0.966, '◉ Aloha!', '#fffcf5', '#bc0d21', 'bold SIZE Arial')
    f.box(-2.65, 2.831, 0.724, 0.71, 1.14, 0.08, white)
    f.block(-2.65, 0.724, 0.365)
  }
}
function carts(g) {
  g.foot(1.89, 1.84)
  for (const x of [-0.6, 0, 0.6])
    for (let j = 0; j < 3; j++) {
      const z = j * 0.4 - 0.4
      g.box(x, 0.44, z, 0.504, 0.064, 0.762, red)
      for (const s of [-1, 1]) {
        for (const t of [-1, 1])
          g.put('tube', x + s * 0.216, 0.085, z + t * 0.286, 0.132, 0.063, 0.132, iron, Math.PI / 2)
        g.box(x + s * 0.216, 0.164, z, 0.044, 0.043, 0.651, steel)
        for (const t of [-1, 1])
          g.box(x + s * 0.216, 0.31, z + t * 0.228, 0.036, 0.281, 0.035, steel, 0, -t * 0.25)
        for (let i = 0; i < 5; i++) g.box(x + s * 0.244, 0.481 + i * 0.085, z, 0.032, 0.031, 0.721, red)
        for (let i = -3; i <= 3; i++) g.box(x + s * 0.244, 0.65, z + i * 0.104, 0.029, 0.361, 0.032, red)
        g.box(x + s * 0.235, 0.74, z + 0.366, 0.036, 0.526, 0.041, steel)
      }
      g.box(x, 0.978, z + 0.371, 0.548, 0.056, 0.074, red)
      for (let i = 0; i < 7; i++) g.box(x + (i - 3) * 0.077, 0.647, z + 0.34, 0.03, 0.372, 0.021, red)
      for (let i = 0; i < 5; i++) g.box(x, 0.481 + i * 0.085, z + 0.341, 0.497, 0.034, 0.027, red)
    }
}
function rack(g, seed = 0) {
  g.foot(2.53, 0.69)
  g.box(0, 1, -0.3, 2.52, 2, 0.077, iron)
  for (let j = 0; j < 5; j++) {
    const y = 0.16 + j * 0.37
    g.box(0, y, 0, 2.51, 0.054, 0.664, white)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.204
      const variant = j * 3 + Math.floor(i / 3) + seed
      const height = 0.254 + 0.047 * Math.cos(variant * 11)
      g.put(
        'retailPack',
        x,
        y + 0.027 + height / 2,
        0.139,
        0.185,
        height,
        0.246,
        [0x267497, red, 0xe8b03c, green, 0xf0d4ae][variant % 5],
      )
      g.box(x, y + 0.178, 0.267, 0.139, 0.059, 0.011, white)
    }
  }
}
function produce(g) {
  g.foot(2.21, 1.63)
  for (let i = 0; i < 4; i++) {
    const z = 0.591 - i * 0.398,
      y = 0.486 + i * 0.249
    g.box(0, y / 2, z, 2.204, y, 0.393, iron)
    for (let k = -1; k <= 1; k++) {
      const x = k * 0.718
      g.put('board', x, y, z, 0.699, 0.13, 0.39, oak)
      for (let j = 0; j < 14; j++) {
        const noise = Math.sin(19 * j + 11 * i + 3 * k)
        g.put(
          'oval',
          x + ((j % 5) - 2) * 0.13 + 0.012 * noise + (j >= 10 ? 0.064 : 0),
          y + 0.116 + 0.011 * noise + (j >= 10 ? 0.095 : 0),
          z + (j < 5 ? -0.078 : j < 10 ? 0.078 : 0) + 0.013 * noise,
          0.14,
          0.145 + 0.033 * noise,
          0.146,
          [0x98ba42, 0xdd4830, 0xf6c338, 0xec9137, 0x669534][(i * 2 + k + 1) % 5] +
            Math.round(7 * noise) * 0x010101,
        )
      }
      g.box(x, y - 0.044, z + 0.206, 0.168, 0.08, 0.022, white)
    }
  }
}
export function targetRoom({ name, frame, box, put, till }) {
  for (let i = 0; i < 10; i++) box(0, 2.973, -0.485 - i * 0.859, 10, 0.107, 0.073, steel)
  for (let x = -4; x <= 4; x += 2)
    for (let i = 0; i < 3; i++) put('light', x, 2.873, -1.52 - i * 2.86, 0.089, 0.057, 2.423, white)
  for (let j = -1; j <= 1; j++) rack(frame(j * 2.59, -8.52), j + 2)
  if (name === 'Target') {
    produce(frame(2, -3.67))
    produce(frame(2, -6.48))
    for (let i = 0; i < 2; i++) rack(frame(-3.74, -2.18 - i * 2.64, Math.PI / 2), i + 3)
    carts(frame(-2.01, -6.89))
    return
  }
  carts(frame(3.24, -1.76))
  rack(frame(3.13, -5.96))
  const bar = frame(-2.76, -4.15)
  bar.foot(4.09, 0.913)
  bar.box(0, 0.511, 0, 4.08, 1.022, 0.89, green)
  for (let j = 0; j < 52; j++) bar.put('board', -1.99 + j * 0.078, 0.515, 0.461, 0.063, 0.973, 0.044, oak)
  bar.box(0, 1.058, 0, 4.136, 0.083, 0.951, white)
  bar.put('logo', 0, 0.56, 0.51, 1.949, 0.346, 0.027, white)
  till(-2.68, -4.08, 1.1)
  bar.put('glass', 1.254, 1.39, 0, 1.357, 0.579, 0.759, white)
  for (let j = 0; j < 3; j++) {
    const y = 1.129 + j * 0.182
    bar.box(1.254, y, 0, 1.337, 0.024, 0.736, steel)
    for (let k = 0; k < 6; k++)
      bar.put('oval', 0.724 + k * 0.213, y + 0.063, 0.166, 0.171, 0.112, 0.191, j === 1 ? 0xb76a38 : 0xe3ac5e)
  }
  bar.put('metal', -1.116, 1.329, 0, 1.228, 0.442, 0.615, steel)
  bar.box(-1.116, 1.342, 0.318, 1.132, 0.319, 0.027, iron)
  for (const x of [-1.374, -0.858]) {
    bar.put('metal', x, 1.406, 0.368, 0.308, 0.092, 0.109, steel)
    bar.put('tube', x, 1.341, 0.38, 0.061, 0.062, 0.062, steel)
    bar.put('tube', x, 1.217, 0.38, 0.108, 0.142, 0.108, white)
    bar.put('light', x, 1.477, 0.338, 0.133, 0.027, 0.016, green)
  }
  bar.put('metal', -1.116, 1.125, 0.363, 1.208, 0.041, 0.214, steel)
  for (let k = 0; k < 6; k++) bar.put('tube', -1.57 + k * 0.173, 1.668, 0, 0.122, 0.221, 0.122, white)
  box(-2.78, 1.42, -6.09, 4.28, 2.84, 0.19, green)
  frame(-2.78, -6.09).foot(4.28, 0.19)
  put('menu', -2.78, 2.079, -5.973, 3.81, 1.143, 0.047, white)
  for (let j = 0; j < 3; j++) {
    const x = -4.08 + j * 1.34
    put('tube', x, 2.57, -3.91, 0.016, 0.581, 0.016, iron)
    put('tube', x, 2.306, -3.91, 0.318, 0.247, 0.318, green)
    put('light', x, 2.179, -3.91, 0.298, 0.028, 0.298, white)
  }
  for (const x of [-2.91, -2.59]) box(x, 2.47, -0.44, 0.014, 0.902, 0.014, iron)
  put('tube', -2.75, 1.916, -0.44, 0.742, 0.095, 0.742, green, 0, Math.PI / 2)
  put('loop', -2.75, 1.916, -0.382, 0.68, 0.68, 0.32, white)
  put('logo', -2.75, 1.916, -0.365, 0.584, 0.137, 0.025, white)
}
