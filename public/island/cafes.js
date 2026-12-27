const locations = new Set([
  'Cafe Nene',
  'Halekulani Bakery',
  'Banán',
  'Honolulu Coffee',
  'Hala Tree Cafe',
  'Kai Coffee',
  'Hawaiian Aroma Caffe',
  'KONA Coffee Purveyors',
])
export const isCafePlan = (name) => locations.has(name)
// Local coordinates in metres, looking in from the pavement. The counter
// runs and clearances are estimates from public views, not surveyed plans.
export function cafeInterior(room, parts) {
  const { frame, wood, white, ink, gold, till, seat, cafe, pendant, rack } = parts
  const {
    name,
    h,
    spec: { width: w, depth: d, accent },
  } = room
  const W = w / 2,
    back = -d + 0.23
  const { put, box } = frame()
  const oak = 0xc6935c,
    walnut = 0x663823,
    cream = 0xf6edda
  function counter(x, z, length, turn = 0, tone = wood) {
    const g = frame(x, z, turn)
    g.foot(length, 0.79)
    g.put('board', 0, 0.48, 0, length, 0.94, 0.74, tone)
    g.box(0, 0.08, 0, length, 0.12, 0.76, ink)
    g.box(0, 0.98, 0, length + 0.035, 0.078, 0.8, cream)
    g.put('light', 0, 0.932, 0.38, length - 0.05, 0.016, 0.017, 0xffda95)
    return g
  }
  function pastry(g, width, rows = 2) {
    g.put('glass', 0, 1.33, 0, width, 0.62, 0.73, white)
    for (const s of [-1, 1]) {
      g.put('metal', s * (width / 2 - 0.018), 1.32, 0.36, 0.028, 0.65, 0.027, ink)
      g.put('metal', 0, 1.64, s * 0.35, width, 0.032, 0.033, ink)
    }
    const count = Math.floor(width / 0.31)
    for (let j = 0; j < rows; j++) {
      const y = 1.045 + j * 0.29
      g.put('metal', 0, y, 0, width, 0.026, 0.69, 0x87756a)
      g.put('light', 0, y + 0.257, 0.323, width, 0.014, 0.017, cream)
      for (let k = 0; k < count; k++) {
        const x = ((k + 0.5) / count - 0.5) * width
        g.box(x, y + 0.047, 0.327, 0.137, 0.071, 0.009, white, 0, -0.2)
        for (let m = -1; m < 2; m++) {
          const a = [0xcd7730, 0xe9ac54, 0x77412c, 0xdc9b39][(k + j) % 4]
          g.put('oval', x, y + 0.076, m * 0.19, 0.257, 0.128, 0.159, a)
          for (let i = -1; i <= 1; i++)
            g.put(
              'oval',
              x + i * 0.049,
              y + 0.124 - i * i * 0.01,
              m * 0.19,
              0.061,
              0.058,
              0.136,
              i === 0 ? cream : a,
              -0.2 * i,
            )
        }
      }
    }
  }
  function machine(x, z) {
    box(x, 1.25, z, 0.81, 0.418, 0.51, ink)
    put('metal', x, 1.448, z, 0.85, 0.05, 0.546, 0xc1c1bc)
    for (let i = -2; i <= 2; i++) {
      put('tube', x + i * 0.144, 1.536, z, 0.112, 0.124, 0.111, white)
      put('metal', x + i * 0.139, 1.304, z + 0.261, 0.065, 0.058, 0.02, white)
    }
  }
  function plant(x, z) {
    frame(x, z).foot(0.44, 0.44)
    put('cone', x, 0.289, z, 0.38, 0.567, 0.38, 0xc4b69e, Math.PI)
    for (let j = 0; j < 12; j++) {
      const a = j * 2.4
      put(
        'oval',
        x + 0.15 * Math.cos(a),
        0.816 + 0.125 * Math.sin(j),
        z - 0.15 * Math.sin(a),
        0.111,
        0.704,
        0.12,
        j % 2 ? 0x5a832f : 0x205439,
        -0.41 - 0.3 * Math.sin(j),
        0,
        a,
      )
    }
  }
  function menu(x, y, z, len) {
    box(x, y, z, len + 0.06, 0.713, 0.09, walnut)
    put('menu', x, y, z + 0.055, len, 0.655, 0.019, white)
  }
  function stool(x, z, tone) {
    frame(x, z).foot(0.39, 0.39)
    for (const s of [-1, 1])
      for (const t of [-1, 1]) box(x + 0.146 * s, 0.375, z + 0.146 * t, 0.034, 0.75, 0.034, tone, 0.086 * s)
    box(x, 0.274, z + 0.156, 0.34, 0.029, 0.029, tone)
    put('tube', x, 0.773, z, 0.389, 0.072, 0.389, tone)
  }
  if (name === 'Halekulani Bakery') {
    // Facing the pastry case: bread to its left, a return fridge to the right.
    const z = -d + 2.05
    counter(-W * 0.56, z, w * 0.44, 0, 0xad632f)
    pastry(counter(0.57, z, 2.34), 2.31)
    pastry(counter(W - 0.66, -3.25, 4.27, -Math.PI / 2), 3.98)
    for (let j = 0; j < 12; j++) {
      const x = -W + 0.56 + j * 0.263
      put('oval', x, 1.115, z, 0.198, 0.165, 0.483, j % 2 ? 0xc47f38 : 0x954c21)
      box(x, 1.082, z + 0.322, 0.12, 0.072, 0.012, cream)
    }
    // Dark wood cubbies, bread baskets and the illuminated cold case.
    box(0, 1.46, back, w - 0.45, 2.68, 0.19, 0x382d24)
    for (const y of [0.78, 1.33, 1.94]) {
      put('board', 0, y, back + 0.223, w - 0.55, 0.061, 0.367, walnut)
      put('light', 0, y - 0.04, back + 0.336, w - 0.6, 0.012, 0.018, cream)
      for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 0.794
        if (y === 1.94) {
          box(x - 0.38, y + 0.336, back + 0.23, 0.06, 0.646, 0.36, ink)
          put('cone', x, y + 0.18, back + 0.23, 0.241, 0.34, 0.197, i % 2 ? cream : oak)
        } else {
          put('board', x, y + 0.117, back + 0.23, 0.708, 0.186, 0.354, oak)
          for (let k = -2; k <= 2; k++)
            put(
              'oval',
              x + k * 0.113,
              y + 0.283,
              back + 0.21,
              0.112,
              0.308 + 0.107 * Math.cos(k * i),
              0.132,
              k % 2 ? 0xd19549 : 0xf4c180,
              -0.1 * k,
            )
        }
      }
    }
    const chilled = frame(W - 0.66, -3.25, -Math.PI / 2)
    chilled.box(0, 0.474, 0.391, 1.33, 0.842, 0.055, ink)
    chilled.put('glass', 0, 0.486, 0.531, 1.29, 0.802, 0.019, white)
    for (const y of [0.184, 0.526]) {
      chilled.put('metal', 0, y, 0.463, 1.28, 0.037, 0.14, white)
      for (let j = -4; j <= 4; j++)
        chilled.put(
          'tube',
          j * 0.138,
          y + 0.143,
          0.463,
          0.092,
          0.246,
          0.094,
          [0x80b452, 0xe6a939, 0xe2dacc, 0xaf3435][(j + 4) % 4],
        )
    }
    for (let j = 0; j < 12; j++) {
      const x = w * ((j + 0.5) / 12 - 0.5)
      box(x, 2.47, back, w / 12, 0.45, 0.33, 0x34261f)
      put('spot', x, 2.245, back + 0.143, 0.087, 0.018, 0.087, white)
    }
    put('board', 0, h - 0.136, -d * 0.59, w - 0.6, 0.24, d * 0.7, oak)
    for (const x of [-W + 0.079, W - 0.079]) {
      box(x, 1.16, -d / 2, 0.098, 2.32, d - 0.2, cream)
      put('light', x - Math.sign(x) * 0.053, 2.365, -d / 2, 0.05, 0.038, d - 0.25, cream)
    }
    const x = -W + 1.76
    frame(x, -2.73).foot(2.66, 1.22)
    put('board', x, 0.805, -2.73, 2.66, 0.13, 1.22, walnut)
    for (const s of [-1, 1]) {
      box(x + s, 0.39, -2.73, 0.15, 0.78, 0.91, ink)
      for (const t of [-1, 0, 1]) seat(x + t * 0.81, -2.73 + s * 0.88, s)
    }
    box(x, 2.04, -2.73, 2.76, 0.098, 0.15, oak)
    for (const i of [-1, 1]) box(x + i, 1.02 + h / 2, -2.73, 0.018, h - 2.04, 0.018, ink)
    put('light', x, 1.987, -2.73, 2.7, 0.015, 0.125, white)
  } else if (name === 'Hala Tree Cafe') {
    // The two seating niches share a pier with vertically hung mugs.
    counter(-W + 1.27, -3.92, 5.23, Math.PI / 2, 0xd5bd97)
    machine(-W + 1.25, -2.26)
    pastry(frame(-W + 1.27, -4.67, Math.PI / 2), 2.28)
    for (let j = -1; j <= 1; j++) {
      const z = -3.67 + j * 3.04
      frame(W - 0.34, z).foot(0.66, 0.63)
      box(W - 0.34, h / 2, z, 0.66, h, 0.63, white)
      for (let i = 0; i < 6; i++) put('tube', W - 0.73, 0.93 + i * 0.266, z, 0.104, 0.14, 0.104, ink)
      plant(W - 1.04, z)
    }
    for (const z of [-2.15, -5.19]) {
      const birch = 0xe0b984
      box(W - 0.109, 0.934, z, 0.21, 1.44, 2.48, birch)
      frame(W - 0.334, z).foot(0.68, 2.48)
      box(W - 0.345, 0.46, z, 0.696, 0.097, 2.48, birch)
      for (let i = 0; i < 8; i++) box(W - 0.46, h - 0.137, z + (i - 3.5) * 0.302, 0.94, 0.265, 0.068, oak)
      for (const s of [-1, 1]) {
        const a = z + s * 0.607
        frame(W - 1.081, a).foot(0.71, 0.71)
        put('tube', W - 1.081, 0.382, a, 0.092, 0.762, 0.092, white)
        put('tube', W - 1.081, 0.772, a, 0.81, 0.045, 0.81, white)
        const x = W - 1.76
        frame(x, a).foot(0.39, 0.39)
        put('cone', x, 0.23, a, 0.299, 0.46, 0.299, oak)
        put('oval', x, 0.446, a, 0.406, 0.149, 0.406, oak)
        box(W - 0.84, (h + 1.94) / 2, a, 0.016, h - 1.94, 0.016, ink)
        put('spot', W - 0.84, 1.932, a, 0.081, 0.11, 0.081, white)
      }
    }
    box(0, h / 2, back, w - 0.31, h, 0.19, 0xded9cb)
    for (let i = 0; i < 41; i++) {
      const x = (i - 20) * 0.19
      for (let j = 0; j < 6; j++)
        box(
          x,
          0.28 + j * 0.49,
          back + 0.104,
          0.021,
          0.537,
          0.017,
          i % 3 ? 0xc8c2b4 : 0xbfb6a9,
          (i + j) % 2 ? 0.38 : -0.38,
        )
    }
    frame(0, -d + 0.875).foot(2.77, 0.71)
    box(0, 0.441, -d + 0.875, 2.77, 0.075, 0.71, oak)
    for (const s of [-1, 1]) box(s * 1.326, 0.21, -d + 0.875, 0.075, 0.42, 0.71, oak)
    put('board', -W + 1.17, h - 0.132, -3.72, 2.06, 0.251, 6.62, oak)
    for (let j = -1; j <= 1; j++) {
      pendant(j * 0.72, -d + 1.18)
      for (let k = -4; k <= 4; k++)
        box(-W + 0.175, 1.385 + j * 0.358, -3.7 + 0.139 * k, 0.229, 0.286, 0.117, k % 3 ? 0x382d21 : cream)
      box(-W + 0.175, 1.221 + j * 0.358, -3.7, 0.342, 0.041, 1.575, oak)
    }
  } else if (name === 'Honolulu Coffee') {
    const green = 0x88ad65
    const x = -W + 1.65,
      z = -3.79
    frame(x, z).foot(2.55, 1.86)
    box(x, h / 2, z, 2.55, h, 1.86, white)
    box(x, h / 2 + 0.41, z + 0.934, 2.55, h - 0.82, 0.015, green)
    box(x, 0.846, z + 0.955, 2.55, 0.049, 0.051, walnut)
    box(x + 1.293, 0.846, z, 0.038, 0.05, 1.86, walnut)
    put('oval', x, 1.905, z + 0.98, 2.34, 0.536, 0.123, cream)
    for (const s of [-1, 1]) {
      put('oval', x + s * 0.652, 1.905, z + 1.009, 0.83, 0.391, 0.105, 0x426951)
      box(x + s * 0.49, 2.014, z + 1.071, 0.027, 0.79, 0.025, oak, -s * 0.07)
    }
    put('tube', x, 1.905, z + 1.041, 0.383, 0.025, 0.383, accent, 0, Math.PI / 2)
    put('logo', x, 1.905, z + 1.06, 0.412, 0.087, 0.012, white)
    for (let i = -2; i <= 2; i++) {
      box(x + i * 0.48, 0.419, z + 0.944, 0.417, 0.622, 0.037, 0xe4ddd0)
      box(x + i * 0.48, 0.419, z + 0.965, 0.376, 0.575, 0.023, white)
    }
    for (const side of [-1, 1])
      for (let i = 0; i < 5; i++) {
        put(
          'oval',
          x + side * (0.343 + 0.128 * i),
          1.9 + 0.033 * Math.sin(i),
          z + 1.066,
          0.052,
          0.19,
          0.017,
          i % 2 ? 0x9fab81 : 0x7b8d59,
          side * 0.65,
        )
      }
    cafe(x, -1.546, true)
    cafe(-W + 1.4, -5.99, true)
    box(-W + 0.022, h / 2, -d / 2, 0.04, h, d, green)
    const g = frame(W - 0.536, -2.39, -Math.PI / 2)
    for (let i = 0; i < 4; i++) {
      const y = 0.841 + i * 0.384
      g.put('board', 0, y, 0, 3.23, 0.051, 0.43, oak)
      g.put('light', 0, y - 0.035, 0.152, 3.21, 0.014, 0.024, cream)
      for (let j = -7; j <= 7; j++) {
        const tone = [0x678580, 0xd4994d, 0x355948, 0xf7efe6, 0x9f4740][Math.floor((j + 7) / 3)]
        if (i % 2 === 0) {
          g.box(j * 0.207, y + 0.167, 0, 0.162, 0.244, 0.134, tone)
          g.box(j * 0.207, y + 0.181, 0.073, 0.121, 0.107, 0.015, cream)
        } else {
          g.put('tube', j * 0.207, y + 0.127, 0, 0.147, 0.196, 0.147, tone)
          g.put('tube', j * 0.207, y + 0.228, 0, 0.114, 0.006, 0.114, walnut)
          g.put('oval', j * 0.207 + 0.081, y + 0.131, 0, 0.054, 0.112, 0.018, tone)
        }
      }
    }
    g.put('board', 0, 0.411, 0.226, 3.23, 0.82, 0.519, oak)
    g.foot(3.23, 1.01)
    counter(0.376, -6.74, 4.82)
    machine(-1.44, -6.74)
    pastry(frame(0.43, -6.74), 1.94)
    till(2.257, -6.74)
    menu(0.39, 1.996, back + 0.17, 2.13)
  } else if (name === 'Cafe Nene') {
    const z = -2.87,
      x = -1.697,
      tone = 0x994c32
    const span = W - 0.28 - x
    counter(x + span / 2, z, span, 0, tone)
    for (let i = 0; i < span / 0.091; i++) box(x + 0.091 * i, 0.5, z + 0.379, 0.012, 0.884, 0.018, walnut)
    put('tube', x, 0.51, z, 0.794, 0.975, 0.794, tone)
    put('tube', x, 1, z, 0.809, 0.061, 0.809, white)
    frame(x, z).foot(0.79, 0.79)
    for (const [r, a] of [
      [0.811, cream],
      [0.726, walnut],
      [0.614, oak],
      [0.549, tone],
    ])
      put('tube', 0.85, 0.54, z + 0.48 - r * 0.04, r, 0.04, r, a, 0, Math.PI / 2)
    // Raised bird and cup in the carved wood medallion.
    for (let i = 0; i < 6; i++)
      put('oval', 0.55 - 0.043 * i, 0.792 - 0.069 * i, z + 0.508, 0.166, 0.483, 0.038, cream, 1.05 + i * 0.24)
    put('oval', 0.89, 0.484, z + 0.518, 0.401, 0.305, 0.036, cream)
    put('oval', 0.89, 0.566, z + 0.549, 0.348, 0.078, 0.015, walnut)
    put('ring', 1.105, 0.479, z + 0.536, 0.139, 0.138, 0.028, cream)
    till(-1.398, z)
    machine(1.926, z)
    box(-1.239, 1.203, back + 0.062, 1.241, 2.397, 0.054, 0x433e39)
    box(0.956, 0.408, back + 0.331, 2.945, 0.815, 0.648, 0xdac6a8)
    put('metal', 0.574, 0.841, back + 0.37, 0.758, 0.057, 0.452, 0x969590)
    put('tube', 0.572, 1.046, back + 0.129, 0.036, 0.379, 0.036, 0xc6c3bd)
    put('tube', 0.572, 1.228, back + 0.244, 0.032, 0.229, 0.032, 0xc6c3bd, 0, Math.PI / 2)
    for (let i = 0; i < 3; i++) {
      const y = 1.529 + i * 0.366
      put('board', 0.789, y, back + 0.19, 2.459, 0.049, 0.361, oak)
      put('light', 0.789, y - 0.031, back + 0.347, 2.324, 0.012, 0.018, cream)
      for (let j = 0; j < 10; j++) {
        const x = -0.245 + j * 0.222
        put('tube', x, y + 0.11, back + 0.207, 0.131, 0.167, 0.131, cream)
        put('ring', x + 0.078, y + 0.125, back + 0.211, 0.064, 0.077, 0.012, cream)
      }
    }
    for (let i = 0; i < 4; i++)
      put('tube', -0.93 + i * 0.168, 1.155, z, 0.142, 0.242, 0.142, i % 2 ? oak : cream)
    plant(-W + 0.63, -1.15)
  } else if (name === 'Kai Coffee') {
    const x = W - 1.43
    counter(x, -1.463, 2.61)
    machine(x, -1.463)
    counter(W - 0.46, -4.153, 4.51, -Math.PI / 2)
    rack(frame(-W + 0.41, -3.583, Math.PI / 2), 3.46, 4, 'gift')
    counter(-1.114, -6.05, 4.462)
    till(-0.695, -6.05)
    pastry(frame(-2.42, -6.05), 1.42)
    for (const s of [-1, 1]) {
      box(s * (W - 0.102), h / 2, -3.382, 0.2, h, 6.56, 0x479a93)
      pendant(s * 1.25, -2.481)
      pendant(s * 1.25, -5.118)
    }
    menu(0.39, 2.12, back + 0.17, 2.37)
    const shelving = frame(W - 0.39, -4.39, -Math.PI / 2)
    for (let i = 0; i < 3; i++) {
      const y = 1.074 + i * 0.366
      shelving.put('board', 0, y, 0, 3.76, 0.045, 0.352, oak)
      for (let j = -8; j <= 8; j++) {
        shelving.box(j * 0.202, y + 0.164, 0, 0.159, 0.285, 0.143, j % 3 ? 0x396858 : 0x98693d)
        shelving.box(j * 0.202, y + 0.164, 0.08, 0.105, 0.098, 0.022, cream)
      }
    }
    plant(-W + 0.62, -1.31)
    plant(W - 1.589, -6.55)
  } else if (name === 'Hawaiian Aroma Caffe') {
    const z = -4.35
    const bar = counter(0.18, z, w - 1.57, 0, white)
    bar.box(0, 0.49, 0.38, w - 1.59, 0.88, 0.048, white)
    bar.put('board', 0, 0.995, 0, w - 1.5, 0.137, 0.84, walnut)
    for (let i = 0; i < 5; i++) stool(-2.71 + i * 0.588, z + 0.767, walnut)
    machine(1.451, z)
    till(2.776, z, 1.07)
    rack(frame(-1.211, back + 0.15), 3.9, 4, 'bar')
    menu(1.42, h - 0.425, z + 0.089, 3.142)
    for (const s of [-1, 1]) box(-1.962 + s * 1.102, (h + 2.17) / 2, z, 0.038, h - 2.17, 0.038, ink)
    box(-1.962, 2.17, z, 2.25, 0.063, 0.48, walnut)
    for (let i = 0; i < 13; i++) {
      const x = -2.94 + i * 0.162
      put('tube', x, 2.335, z, 0.106, 0.274, 0.106, i % 2 ? 0x674729 : 0x314a33)
      put('tube', x, 2.513, z, 0.043, 0.091, 0.043, gold)
      put('cone', x, 2.024, z, 0.105, 0.155, 0.105, 0xddd9c5, Math.PI)
    }
    for (let j = 0; j < 5; j++)
      for (let k = 0; k < 4; k++)
        box(
          -3.12 + j * 0.564 + k * 0.104,
          1.196 + 0.073 * Math.sin(k),
          z + 0.1 * Math.sin(j + k),
          0.083,
          0.263 + 0.147 * Math.sin(k),
          0.083,
          [0x80381a, 0x427438, 0xd7ae40][(j + k) % 3],
        )
    for (let j = 0; j < 4; j++) {
      box(2.67, 1.35 + j * 0.322, back + 0.059, 1.11, 0.29, 0.061, walnut)
      box(2.67, 1.35 + j * 0.322, back + 0.096, 1.05, 0.235, 0.031, j % 2 ? 0x638977 : 0xe1c291)
    }
    plant(-W + 0.549, -4.016)
    plant(-W + 0.492, -5.14)
    cafe(2.95, -1.881, false)
  } else if (name === 'KONA Coffee Purveyors') {
    const z = -5.32
    const c = counter(0, z, 6.63, 0, walnut)
    c.put('board', 0, 1, 0, 6.67, 0.125, 0.801, 0x724229)
    pastry(frame(-1.918, z), 2.61, 1)
    machine(0.63, z)
    till(2.34, z, 1.066)
    const g = frame(1.62, -7.726)
    g.foot(3.734, 2.434)
    g.put('metal', 0, h / 2, 0, 3.734, h, 2.434, 0x625953)
    for (const s of [-1, 1]) g.put('board', s * 1.801, h / 2, 1.275, 0.138, h, 0.126, wood)
    menu(1.62, 2.152, -6.428, 3.252)
    put('metal', -2.21, 1.369, -6.885, 3.82, 2.728, 0.222, 0x65615b)
    for (const y of [0.98, 1.34, 2.24]) box(-2.21, y, -6.673, 3.84, 0.043, 0.28, walnut)
    for (let j = -2; j <= 2; j++) {
      const x = -2.21 + j * 0.712
      put('spot', x, 2.208, -6.554, 0.08, 0.031, 0.08, white)
      put('tube', x, 1.161, -6.671, 0.292, 0.33, 0.292, ink)
    }
    for (let j = 0; j < 3; j++) {
      box(0.18 + j * 0.417, 1.293, z - 0.101, 0.247, 0.486, 0.24, 0x353334)
      put('cone', 0.18 + j * 0.417, 1.691, z - 0.101, 0.247, 0.276, 0.244, 0x704228, Math.PI)
    }
    for (let j = 0; j < 4; j++) {
      box(-W + 0.227, h / 2, -2.35 - j * 1.914, 0.409, h, 1.897, walnut)
      stool(-W + 1.245, -1.31 - j * 0.864, oak)
    }
    frame(-W + 0.67, -2.619).foot(0.494, 3.599)
    put('board', -W + 0.67, 1.09, -2.619, 0.494, 0.12, 3.599, oak)
    cafe(W - 1.005, -2.216, true)
  } else if (name === 'Banán') {
    // This is a walk-up kiosk in Surfboard Alley. Keep the customer
    // camera in the lane and the preparation space behind the hatch.
    const z = -2.542
    const ledge = counter(0, z, w, 0, 0x503123)
    ledge.put('logo', 0, 0.515, 0.387, 2.26, 0.456, 0.028, white)
    for (const x of [-W, -2.809, -1.567, -0.292, 1.703, W]) box(x, h / 2 + 0.5, z, 0.088, h - 1, 0.11, white)
    box(0, h - 0.378, z, w, 0.756, 0.124, 0xc8b394)
    put('logo', 0, h - 0.397, z + 0.083, 1.058, 0.225, 0.062, accent)
    box(1.96, 1.647, z, 4.38, 1.269, 0.05, cream)
    menu(1.846, 1.656, z + 0.11, 3.565)
    for (const x of [-3.451, -0.92]) {
      box(x, 2.114, z, 1.201, 0.399, 0.077, white)
      put('light', x, 1.912, z, 1.198, 0.028, 0.22, cream)
    }
    rack(frame(-2.184, z - 0.11), 1.11, 4, 'gift')
    till(-0.899, z)
    rack(frame(0, back + 0.161), w - 0.555, 4, 'market')
  }
}
