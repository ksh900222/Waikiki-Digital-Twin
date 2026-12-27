// Royal Hawaiian Center level 1 A-104 and the two Waikiki Marriott cafes.
// The hotel lobby is represented by a recessed arcade on the Paoakalani side.
export const royalCoffee = 'Starbucks Royal Hawaiian',
  beachCoffee = 'Starbucks A102',
  lobbyCoffee = 'Starbucks Marriott Lobby'
export function courtFrame(work) {
  // OSM 311319040, Kalakaua frontage. Project the storefront onto the
  // hotel edge facing the paved courtyard, not the street behind the tower.
  const a = Math.atan2(-46.7, 43.1)
  return work.frame(374.5, 436.9, a).sub(26.65, 0)
}
const dark = 0x2a2524,
  cream = 0xf3e9d6,
  steel = 0x999795,
  green = 0x164739,
  clay = 0xb66940
const sides = [-1, 1],
  R = Math.PI / 2
function patio(f, x, z, umbrella, shade) {
  const t = f.sub(x, z)
  t.pole(0, 2.626, 0, 0.073, 0.753, dark)
  t.pole(0, 2.99, 0, 0.77, 0.051, dark)
  t.pole(0, 2.272, 0, 0.424, 0.033, dark)
  t.block(0, 0, 0.43)
  if (umbrella) {
    t.pole(0, 3.992, 0, 0.05, 2.02, dark)
    t.solid(shade, 0, 4.996, 0, 0.856, 0.9, 0.856, green)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        d = i % 2 ? 1.202 : 0.856
      t.beam([0, 4.33, 0], [d * Math.cos(a), 4.638, d * Math.sin(a)], 0.014, dark)
    }
  }
  for (const s of sides) {
    const c = t.sub(s * 0.733, 0.085, s * R + 0.12)
    c.box(0, 2.669, 0, 0.42, 0.054, 0.412, dark)
    for (const u of sides) {
      c.pole(u * 0.196, 2.452, -0.184, 0.033, 0.45, dark)
      c.pole(u * 0.196, 2.679, 0.188, 0.033, 0.896, dark)
    }
    for (let i = 0; i < 4; i++) c.box(0, 2.879 + i * 0.078, 0.188, 0.416, 0.065, 0.029, dark)
    c.block(0, 0, 0.277)
  }
}
export function coffeeFront(f, name, shade) {
  const royal = name === royalCoffee,
    lobby = name === lobbyCoffee
  const w = royal ? 5.16 : lobby ? 7.68 : 8.64,
    h = 3.11,
    y = 2.235 + h / 2
  const front = f.sub(0, royal ? 0.43 : lobby ? 0.49 : 0.91)
  const span = royal ? 8.46 : lobby ? 8.91 : 10.96
  const panes = [],
    r = lobby ? w / 2 : royal ? 0.875 : 0.96
  const color = royal ? clay : cream
  front.box(0, 2.106, 1.899, span, 0.258, 5.53, royal ? 0xb79c79 : 0xb6a58d)
  for (const s of sides) {
    const pier = (span - w) / 2
    front.solid('plaster', (s * (w + pier)) / 2, y, 0.12, pier, h, 0.56, color)
    if (lobby) continue
    const bay = (w / 2 - r) / (royal ? 1 : 2)
    for (let j = 0; j < (royal ? 1 : 2); j++) {
      panes.push([s * (r + bay * (j + 0.5)), 0, 0.085, bay - 0.048, h])
      front.box(s * (r + j * bay), y, 0.137, 0.069, h, 0.122, royal ? dark : steel)
    }
    front.box((s * (w / 2 + r)) / 2, 2.387, 0.117, w / 2 - r, 0.305, 0.155, royal ? dark : cream)
    const leaf = front.sub(s * r, 0.192, s * 1.38)
    leaf.pane((-s * r) / 2, 3.405, 0, r, 2.34)
    for (const v of [2.299, 4.519]) leaf.box((-s * r) / 2, v, 0, r, 0.12, 0.061, royal ? dark : steel)
    leaf.box(-s * r, 3.41, 0, 0.05, 2.34, 0.058, royal ? dark : steel)
    leaf.box(-s * (r - 0.13), 3.306, -0.059, 0.036, 0.48, 0.071, steel)
  }
  if (!lobby) {
    front.box(0, 4.598, 0.117, w, 0.079, 0.108, royal ? dark : steel)
    panes.push([0, 1.19, 0.085, 2 * r, h - 2.38])
  }
  front.room(0, y, 0, w, h, name, 3, panes, [0, r, 0.038, 0])
  front.solid('plaster', 0, 6.219, 0.164, span, 1.766, 0.723, color)
  front.sign(
    0,
    royal ? 6.38 : lobby ? 5.958 : 5.986,
    lobby ? 3.894 : 0.537,
    royal ? 4.88 : lobby ? 4.323 : 2.23,
    0.652,
    'STARBUCKS COFFEE',
    royal ? '#b66940' : '#f3e9d6',
    royal ? '#fff5e7' : '#12513e',
    'bold SIZE Arial',
  )
  if (lobby) {
    front.box(0, 5.966, 3.715, span, 0.936, 0.325, cream)
    for (let i = -8; i <= 8; i++)
      front.box(i * 0.492, 6.85, 3.739, 0.07, 0.915, 0.083, dark, 0, i % 2 ? 0.651 : -0.651)
    for (const v of [6.456, 7.22]) front.box(0, v, 3.739, span, 0.09, 0.108, dark)
    front.box(0, 5.43, 1.97, span, 0.211, 3.74, cream)
    for (const s of sides) {
      front.solid('plaster', s * 4.12, y, 3.45, 0.62, h, 0.62, cream)
      front.box(s * 4.12, 2.89, 3.45, 0.704, 1.32, 0.715, 0x946449)
      front.block(s * 4.12, 3.45, 0.42)
    }
    for (let i = -2; i <= 2; i++) front.solid('glow', i * 1.45, 5.305, 2.433, 0.188, 0.049, 0.188, 0xffde94)
    for (let j = 0; j < 7; j++)
      for (let k = 0; k < 12; k++)
        front.box(
          (k - 5.5) * 0.731,
          2.24,
          0.314 + j * 0.621,
          0.725,
          0.015,
          0.615,
          [0xb29d8a, 0xb5a490, 0x998f86][(j + k * 5) % 3],
        )
    return
  }
  front.box(0, 2.262, 0.493, 1.966, 0.024, 0.96, dark)
  if (royal) {
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < 11; i++)
        front.box(
          (i - 5) * 0.76,
          2.24,
          0.42 + j * 0.697,
          0.753,
          0.023,
          0.689,
          [0xaf9374, 0xb8a185, 0xb19678][(i + j * 2) % 3],
        )
    for (let j = 0; j < 4; j++)
      front.box(0, 2.183 - j * 0.049, 4.294 + j * 0.304, 2.512, 0.111, 0.303, 0xbc9e76)
    front.box(0, 5.266, 0.971, 5.27, 0.115, 1.919, dark, 0.083)
    for (let i = -5; i <= 5; i++) front.box(i * 0.475, 5.17, 0.948, 0.064, 0.17, 1.93, dark, 0.083)
    for (const s of sides) {
      front.box(s * 3.411, 2.729, 0.432, 1.65, 1.042, 0.207, dark)
      for (let i = 0; i < 5; i++) front.box(s * 3.411, 2.342 + i * 0.19, 0.553, 1.65, 0.042, 0.044, 0x55453b)
      for (let i = 0; i < 9; i++) front.pole(s * (1.277 + i * 0.362), 2.721, 4.243, 0.044, 0.966, steel)
      front.box(s * 2.724, 3.204, 4.243, 2.96, 0.053, 0.047, steel)
      for (const z of [4.243, 5.12]) front.pole(s * 1.276, 2.698, z, 0.042, 0.923, steel)
      front.beam([s * 1.276, 3.198, 4.243], [s * 1.276, 3.116, 5.12], 0.047, steel)
      patio(front, s * 2.79, 1.784, true, shade)
      patio(front, s * 2.788, 3.498, false, shade)
    }
  } else {
    for (const s of sides) {
      front.box(s * 1.391, 5.952, 0.591, 0.378, 0.97, 0.143, 0x7c5942)
      for (let k = 0; k < 6; k++) front.box(s * 1.391, 5.597 + k * 0.139, 0.669, 0.365, 0.023, 0.032, cream)
      front.box(s * 3.039, 4.767, 0.68, 3.671, 0.116, 1.422, green, 0.246)
      front.box(s * 3.039, 4.534, 1.35, 3.67, 0.171, 0.077, green)
      patio(front, s * 3.057, 2.87, true, shade)
      patio(front, s * 3.085, 4.64, false, shade)
      front.plant(s * 4.969, 2.23, 1.162, 1.6, s, true)
    }
  }
}
