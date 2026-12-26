import { PI, sin, cos } from './geometry.js'

export function gateway(f, map) {
  const green = 0x18543d,
    white = 0xf9f4df,
    red = 0xb74638
  const g = f.sub(18.3, 5.53, -PI / 2)
  g.pole(0, 3.68, 0, 0.147, 2.87, green)
  for (const [v, r, c] of [
    [0, 1.66, white],
    [0.044, 1.52, red],
    [0.102, 1.2, white],
  ])
    g.solid('ball', 0, 4.52, v, r, 0.089, r, c, PI / 2)
  g.box(0.14, 4.52, 0.19, 2.28, 0.809, 0.167, white)
  g.sign(0.14, 4.65, 0.28, 2.24, 0.443, 'D U K E ’ S', '#faf4df', '#17452e', '900 SIZE Arial')
  g.sign(0.14, 4.36, 0.28, 2.23, 0.201, 'M A R K E T P L A C E', '#faf4df', '#17452e', 'bold SIZE Arial')
  const kiosk = f.sub(19.65, 7.47, -PI / 2)
  kiosk.box(0, 3.52, 0, 2.18, 2.58, 0.87, 0xd5bf99)
  kiosk.box(0, 4.86, 0.38, 2.67, 0.21, 1.96, 0x2d624c, 0.06)
  kiosk.box(0, 3.74, 0.51, 1.97, 1.52, 0.184, 0x272f32)
  kiosk.sign(0, 4.64, 0.56, 1.87, 0.25, 'ALOHA  •  GIFTS', '#184b39')
  for (let j = -3; j <= 3; j++) {
    kiosk.pole(j * 0.232, 3.46, 0.64, 0.167, 0.54, [0xae7456, 0x9e4c2b, 0xb5844a][(j + 3) % 3])
    kiosk.pole(j * 0.232, 3.76, 0.64, 0.126, 0.074, white)
  }
  for (const j of [1.91, 4.68, 5.61, 6.46, 8.45]) {
    f.pole(16.85, 2.805, j, 0.152, 1.14, 0xf3ac17)
    f.pole(16.85, 3.251, j, 0.159, 0.085, white)
    f.pole(16.85, 2.271, j, 0.246, 0.088, 0x534435)
    f.shade(16.85, j, 0.58, 0.65)
    f.block(16.85, j, 0.25)
  }
  for (const [u, v, h] of [
    [16, 7.35, 10.65],
    [22, -2.37, 8.83],
    [27, 9.74, 12.59],
    [44, -2.42, 11.22],
    [65, -2.55, 10.49],
    [86, -2.5, 9.2],
    [122, 6.22, 10.68],
    [136, 6.51, 9.31],
    [152, -2.48, 10.44],
    [178, 5.7, 9.39],
    [198, -2.61, 8.92],
  ]) {
    map.streetTrees.push([...f.at(u, v), true, h])
    f.block(u, v, 0.38)
    for (let k = -1; k <= 1; k++) f.plant(u + 0.54 * k, 2.23, v + 0.25, 0.59 + 0.25 * cos(k + u), k + u, true)
  }
  for (let i = 0; i < 4; i++) {
    const p = f.sub(114.4 + i * 9, 5.97, PI)
    p.box(0, 2.53, 0, 6, 0.65, 0.96, 0xd0b798)
    p.box(0, 2.86, 0, 6.12, 0.13, 1.06, white)
    for (let j = -5; j <= 5; j++) {
      p.plant(j * 0.52, 2.93, 0, 0.67 + 0.15 * cos(j * i), j + i, true)
      p.plant(j * 0.52, 2.94, 0.19, 0.43, j - 0.5)
      p.block(j * 0.52, 0, 0.58)
    }
  }
  // The lane continues between the service façades and smaller businesses.
  for (const [u, w, tile] of [
    [160, 8, 2],
    [169, 10, 3],
    [180, 12, 4],
    [192, 12, 5],
    [204, 12, 3],
  ]) {
    const p = f.sub(u, 6.33, PI)
    p.display(0, 3.63, 0.17, w - 0.4, 2.71, tile)
    p.box(0, 3.64, -0.23, w, 2.94, 0.75, 0x3e3832)
    p.box(0, 5.19, 0.81, w, 0.145, 2.37, 0x2f4a40, 0.164)
    p.box(0, 4.91, 1.957, w, 0.26, 0.113, 0x33443d)
    for (let j = -2; j <= 2; j++) {
      p.box(w * j * 0.24, 3.58, 0.28, 0.107, 2.69, 0.11, 0x423c33)
      p.box(w * j * 0.24, 4.937, 1.951, 0.035, 0.29, 0.142, 0xdfcba2)
    }
    p.shade(0, 0.63, w * 0.6, 0.55)
  }
}

export function merchandise(g, j, colors) {
  const linen = 0xf3e2bd
  g.beam([-2.24, 4.48, 1.29], [2.24, 4.48, 1.29], 0.043, 0x563928)
  for (let i = 0; i < 5; i++) {
    const x = -2.11 + i * 0.48,
      tone = colors[(i + j * 2) % colors.length]
    const d = g.sub(x, 1.37, -0.44 + 0.22 * sin(j * 5 + i))
    d.pole(0, 4.393, 0, 0.018, 0.172, 0x665448)
    for (const side of [-1, 1]) {
      d.beam([0, 4.322, 0], [side * 0.226, 4.18, 0], 0.014, linen)
      d.box(side * 0.221, 4.12, 0, 0.173, 0.212, 0.106, tone, 0, side * 0.55)
      d.box(side * 0.053, 4.208, 0.068, 0.074, 0.126, 0.021, linen, 0, -side * 0.511)
    }
    d.box(0, 3.948, 0, 0.368, 0.61, 0.119, tone)
    d.box(0, 3.956, 0.062, 0.012, 0.519, 0.01, linen)
    for (let k = 0; k < 7; k++) {
      const px = 0.128 * (k % 2 ? 1 : -1),
        py = 3.73 + 0.066 * k
      d.solid('orb', px, py, 0.068, 0.055, 0.079, 0.015, linen, 0, k)
    }
  }
  // Hanging necklaces and stacks of woven hats under the awning.
  for (let i = 0; i < 4; i++) {
    const x = 0.19 + 0.546 * i,
      color = [0xf9dcc5, 0xcb5476, 0xe5b443, 0xe6eee2][(i + j) % 4]
    for (let k = 0; k < 15; k++) {
      const a = (2 * PI * k) / 15
      g.solid('orb', x + 0.133 * cos(a), 4.106 + 0.349 * sin(a), 1.32, 0.076, 0.088, 0.074, color)
    }
    g.pole(x, 3.336, 1.86, 0.407, 0.055, 0xd4af75)
    g.pole(x, 3.426, 1.86, 0.279, 0.168, 0xeac993)
    g.pole(x, 3.392, 1.86, 0.285, 0.04, colors[(i + j) % colors.length])
  }
  g.shade(0, 1.37, 3.277, 0.74)
}
