import { inscription } from './finishes.js'
import { PI, sin, cos } from './geometry.js'

const stone = 0xf6e9d6,
  dark = 0x272623,
  bronze = 0x624332,
  gold = 0xf7c264,
  teak = 0x895032

// Shop windows have a second layer behind the glass, including display
// plinths, timepieces, leather handles and inset lighting above the shelves.
function showcase(f, w, watch) {
  const trim = watch ? 0xa37949 : 0x36322f
  f.solid('koa', 0, 2.6, -0.05, w, 0.6, 0.69, watch ? 0x9d683a : 0x634333)
  f.solid('shell', 0, 2.935, -0.05, w + 0.04, 0.098, 0.76, stone)
  f.solid('glow', 0, 2.86, 0.3, w - 0.16, 0.025, 0.015, 0xffeab7)
  // The Honolulu branch rotates its nautical displays. Use brass
  // silhouettes behind the watch stands so they read from both sides.
  if (watch && f.projected) {
    for (let j = -3; j <= 3; j++) {
      const x = j * w * 0.137
      const y = 4.12 + 0.24 * Math.cos(j * 1.99)
      f.pole(x, (2.98 + y) / 2, -0.319, 0.026, y - 2.98, trim)
      f.pole(x, (5.43 + y) / 2, -0.319, 0.009, 5.43 - y, gold)
      if (j % 2) {
        f.solid('pole', x, y, -0.319, 0.294, 0.043, 0.294, trim, PI / 2)
        f.solid('pole', x, y, -0.319, 0.227, 0.055, 0.227, gold, PI / 2)
      } else {
        const sail = 0.117
        for (const s of [-1, 1]) {
          f.beam([x, y + 0.24, -0.319], [x + s * sail, y - 0.28, -0.319], 0.021, trim)
          f.pole(x + s * sail, y - 0.577, -0.319, 0.023, 0.595, trim)
        }
        f.box(x, y - 0.277, -0.319, 0.258, 0.025, 0.03, trim)
      }
    }
  }
  const count = watch ? 5 : 4
  for (let k = 0; k < count; k++) {
    const x = ((k + 0.5) / count - 0.5) * (w - 0.2),
      h = 0.11 + 0.14 * (k % 2)
    f.solid('shell', x, 2.96 + h / 2, -0.025, 0.48, h, 0.42, stone)
    if (watch) {
      f.box(x, 3.104 + h, -0.03, 0.195, 0.252, 0.16, 0xd2af7c, -0.18)
      f.solid('brass', x, 3.136 + h, 0.079, 0.069, 0.21, 0.044, gold, -0.18)
      f.solid('pole', x, 3.139 + h, 0.115, 0.123, 0.048, 0.123, gold, PI / 2 - 0.18)
      f.solid('pole', x, 3.144 + h, 0.14, 0.101, 0.018, 0.101, k % 2 ? dark : 0x135039, PI / 2 - 0.18)
      f.solid('brass', x, 3.153 + h, 0.154, 0.007, 0.057, 0.008, gold, 0, 0.51)
    } else {
      const leather = [0x57281b, 0x181716, 0xa26835, 0x342927][k]
      f.box(x, 3.096 + h, 0, 0.33, 0.24, 0.128, leather)
      f.solid('brass', x, 3.13 + h, 0.072, 0.037, 0.032, 0.016, gold)
      const p = (t) => [x + 0.082 * cos(t), 3.21 + h + 0.084 * sin(t), 0.035]
      for (let i = 0; i < 10; i++) f.beam(p((i * PI) / 10), p(((i + 1) * PI) / 10), 0.013, leather)
    }
    f.box(x + 0.091, 3.028, 0.236, 0.094, 0.069, 0.017, 0xfff7d9, -0.34)
  }
  f.box(0, 5.52, -0.07, w, 0.13, 0.91, trim)
  f.solid('glow', 0, 5.44, -0.05, w - 0.17, 0.03, 0.076, 0xffedce)
}

export function boutique(f, w, watch) {
  const trim = watch ? 0x74502a : dark
  f.box(0, 4.25, -2.16, w, 4.18, 0.16, dark)
  // The sales floor starts behind the display plinths. Register the street
  // pane at its actual setback for the reverse view through the entrance.
  const glass = [[0, 3.89 - 3.96, 0.405 + 2.048, w - 0.32, 3.34]]
  f.display(0, 3.96, -2.048, w - 0.25, 3.54, watch ? 1 : 0, watch ? 'ROLEX' : 'BALENCIAGA', glass)
  if (!f.projected) f.pane(0, 3.89, 0.405, w - 0.32, 3.34)
  f.solid('shell', 0, 2.24, -0.91, w, 0.11, 2.89, stone)
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.22)
    f.solid('shell', x, 7.26, -0.54, 0.47, 10.13, 2.53, stone)
    f.solid('shell', x, 2.48, 0.16, 0.56, 0.51, 1.21, 0x857769)
    for (let k = 0; k < 11; k++) f.box(x, 3 + k * 0.771, 0.733, 0.464, 0.018, 0.021, 0xbbaa94)
    for (const i of [0.036, 1.032, w * 0.325]) f.solid('brass', s * i, 3.97, 0.443, 0.07, 3.42, 0.114, trim)
    for (const y of [2.36, 4.76, 5.5]) f.solid('brass', s * 0.525, y, 0.456, 1, 0.072, 0.11, trim)
    for (const y of [3.12, 3.92]) f.solid('brass', s * 0.158, y, 0.556, 0.032, 0.042, 0.19, gold)
    f.pole(s * 0.158, 3.52, 0.647, 0.038, 0.906, gold)
    showcase(f.sub(s * (w * 0.25 + 0.412), 0), w * 0.5 - 1.38, watch)
  }
  for (let i = -w / 2; i < w / 2; i += 0.4) f.block(i, 0.45, 0.32)
  f.solid('shell', 0, 6.06, -0.55, w, 1.06, 2.6, watch ? stone : 0xc8bdae)
  if (watch) {
    if (f.projected) f.box(0, 6.056, 0.754, w - 0.91, 1.01, 0.018, 0x4f4336)
    inscription(f, 'ROLEX', 0, 6.045, 0.767, 2.22, 0.365, 0x009453)
    for (const s of [-1, 1]) {
      const x = 1.57 * s
      for (let k = -2; k < 3; k++) {
        const a = x + k * 0.052
        f.solid('brass', a, 6.043, 0.798, 0.029, 0.235, 0.03, gold, 0, -k * 0.21)
        f.solid('ball', x + k * 0.076, 6.151, 0.806, 0.046, 0.046, 0.046, gold)
      }
      for (const y of [5.92, 5.96]) f.solid('brass', x, y, 0.805, 0.197, 0.023, 0.052, gold)
    }
  } else inscription(f, 'BALENCIAGA', 0, 6.06, 0.77, 4.24, 0.4, dark)
  for (const [y, z, h] of [
    [8.61, 0.47, 3.91],
    [13.52, -0.68, 2.73],
  ]) {
    const g = f.sub(0, z)
    g.box(0, y, -3.26, w, h, 0.19, 0x1c2022)
    g.display(0, y, -3.14, w - 0.05, h - 0.08, watch ? 0 : 2)
    g.pane(0, y, 0.026, w - 0.13, h)
    for (let j = -2; j <= 2; j++) {
      g.box(j * w * 0.195, y, 0.076, 0.084, h, 0.13, dark)
      g.solid('glow', j * w * 0.18, y + h * 0.5 - 0.27, -1.66, 0.22, 0.055, 0.22, 0xffedd6)
      g.box(j * w * 0.19, y + h * 0.5 - 0.17, -1.36, 0.11, 0.12, 2.8, dark)
    }
    for (const s of [-1, 1]) {
      g.box(0, y + s * (h / 2 - 0.054), 0.086, w, 0.11, 0.13, dark)
      g.box(s * (w / 2 - 0.145), y, -1.55, 0.29, h, 3.09, dark)
    }
    if (y > 10) g.box(0, y + 0.56, 0.056, w, 0.09, 0.14, dark)
  }
  f.solid('shell', 0, 11.33, -1.14, w, 1.55, 3.93, stone)
  f.solid('koa', 0, 15.11, -1.5, w, 0.5, 4.95, bronze)
  for (let j = -10; j <= 10; j++) f.solid('koa', (j * w) / 21, 14.79, 0.41, 0.105, 0.21, 1.56, teak)
  f.shade(0, 0.35, 5, 0.47)
  f.lamp(0, 5.24, 0.2, 5)
}

export function arcade(front) {
  inscription(front, 'INTERNATIONAL MARKET PLACE', 0, 6.84, 2.64, 15.68, 0.404, 0xfff0d2, 23)
  for (let j = -18; j <= 18; j++) {
    front.solid('koa', j * 0.25, 5.95, -7.21, 0.097, 0.16, 15.37, j % 3 === 0 ? 0xa76845 : teak)
  }
  for (let j = 0; j < 5; j++) {
    const z = 0.1 - j * 3.14
    front.solid('koa', 0, 5.79, z, 9.61, 0.21, 0.21, bronze)
    for (const s of [-1, 1]) {
      front.solid('brass', 3.12 * s, 5.73, z, 0.38, 0.12, 0.39, bronze)
      front.solid('glow', 3.12 * s, 5.66, z, 0.245, 0.025, 0.245, 0xffebc1)
    }
  }
  for (const s of [-1, 1]) {
    const x = 3.12 * s
    front.solid('shell', x, 2.246, -8, 0.47, 0.021, 16, 0xb39671)
    for (const offset of [-0.28, 0.28]) front.solid('brass', x + offset, 2.25, -8, 0.028, 0.023, 16, gold)
    const directory = front.sub(s * 3.88, -1.31, -s * 0.46)
    directory.solid('koa', 0, 3.38, 0.04, 1.12, 2.31, 0.18, bronze)
    directory.solid('brass', 0, 3.38, 0.146, 0.97, 2.18, 0.043, gold)
    directory.solid('shell', 0, 3.38, 0.182, 0.915, 2.11, 0.047, stone)
    directory.sign(0, 4.18, 0.21, 0.879, 0.198, 'MARKET PLACE', '#54402c', '#fff6c2')
    for (const [i, text] of [
      'SHOPPING',
      'BALENCIAGA',
      'ROLEX',
      'TESLA',
      'DINING',
      'GRAND LANAI',
      'COURTYARD',
    ].entries()) {
      const dark = i === 0 || i === 4
      directory.sign(
        0,
        3.88 - i * 0.184,
        0.21,
        0.785,
        0.175,
        text,
        dark ? '#705036' : '#e8d7b4',
        dark ? '#fff8e3' : '#674734',
      )
    }
    directory.block(0, 0, 0.65)
    for (const z of [-4, -11]) {
      const f = front.sub(s * 4.68, z, (-s * PI) / 2)
      f.pane(0, 3.96, 0.18, 6.27, 3.31)
      f.solid('koa', 0, 2.44, 0.15, 6.36, 0.38, 0.4, bronze)
      for (const i of [-1, 0, 1]) f.solid('brass', i * 0.99, 3.98, 0.23, 0.058, 3.54, 0.074, bronze)
      for (const i of [-1, 1]) f.pole(i * 0.166, 3.63, 0.355, 0.034, 0.81, gold)
      f.solid('glow', 0, 5.517, 0.22, 5.98, 0.032, 0.04, 0xffdfa1)
      f.sign(0, 5.136, 0.24, 1.76, 0.287, s > 0 ? 'SURF SHOP' : 'ISLAND STYLE', '#37271b', '#ffe4b9')
    }
  }
  // Timber trellis over the terrace, spaced to admit sunlight.
  for (const x of [-6.8, 6.8]) {
    for (const z of [-5, -1.84]) front.solid('koa', x, 9.36, z, 0.22, 4.06, 0.23, teak)
    front.solid('koa', x, 11.32, -3.5, 0.24, 0.29, 6.05, bronze)
    for (const s of [-1, 1]) front.beam([x, 10.25, -1.82], [x + 1.12 * s, 11.26, -1.82], 0.145, teak, 'box')
  }
  for (const z of [-5, -1.84]) front.solid('koa', 0, 11.51, z, 16.49, 0.26, 0.28, teak)
  for (let j = -16; j <= 16; j++) front.solid('koa', j * 0.47, 11.73, -3.35, 0.125, 0.19, 5.4, teak)
}
