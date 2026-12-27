// Waikiki Market Place, 2310 Kūhiō. All dimensions except the published
// taco shop area are estimates from frontage and customer photos.
const R = Math.PI / 2,
  ink = 0x1d1c21,
  porcelain = 0xfff8ea,
  steel = 0xa7aaa7,
  oak = 0xbf7644,
  aqua = 0x489795
const colors = [0xd95337, 0x94cb98, 0x38705d, 0x875438, 0x6691b6]
export const courtyardFinishes = {
  EbiNomi: [0xe99726, 0x282627, 0xb79a80, 0.54, 1],
  'SATO SEAFOOD': [0xfdf1d2, 0xf9edd9, 0xa7a69e, 0.24, 1],
  'KONO’S NORTHSHORE': [0xf9f3ec, 0xece1ca, 0x81716a, 0.36, 1],
  'Donut King': [0xffd9dd, 0xfff8ea, 0xbfa68d, 0.15, 0],
  'Surf N Turf Tacos': [0xf0cc93, 0x302a29, 0x977560, 0.69, 1],
}

function cooler(f, x, z, a, w, height, trim) {
  const g = f.frame(x, z, a)
  g.foot(w, 0.65)
  g.box(0, height / 2, -0.29, w, height, 0.07, ink)
  for (const s of [-1, 1]) g.put('metal', s * (w / 2 - 0.027), height / 2, 0, 0.054, height, 0.65, trim)
  g.put('metal', 0, 0.106, 0, w, 0.212, 0.65, trim)
  for (let j = 0; j < 4; j++) g.box(0, 0.05 + j * 0.029, 0.327, w * 0.79, 0.013, 0.01, ink)
  g.put('light', 0, height - 0.075, 0, w, 0.15, 0.65, porcelain)
  const rows = height < 1.4 ? 3 : 5,
    n = Math.floor((w - 0.14) / 0.127)
  for (let i = 0; i < rows; i++) {
    const y = 0.223 + (i * (height - 0.382)) / rows
    g.put('metal', 0, y, 0.006, w - 0.089, 0.021, 0.573, steel)
    for (let j = 0; j < n; j++) {
      const u = (j - (n - 1) / 2) * 0.126,
        col = colors[(i + Math.floor(j / 3)) % 5]
      g.put('tube', u, y + 0.094, 0.172, 0.096, 0.17, 0.096, col)
      g.put('tube', u, y + 0.102, 0.172, 0.099, 0.073, 0.099, i % 2 ? porcelain : 0x85bbc7)
      if (height > 1.4) g.put('tube', u, y + 0.205, 0.172, 0.043, 0.065, 0.043, col)
    }
  }
  g.put('glass', 0, height / 2 + 0.02, 0.309, w - 0.085, height - 0.365, 0.021, porcelain)
  g.put('metal', w / 2 - 0.083, height * 0.49, 0.349, 0.025, height * 0.39, 0.04, steel)
}
function ticket(g, x, y, z, w) {
  g.box(x, y, z, w, 0.293, 0.023, porcelain)
  g.box(x, y + 0.108, z + 0.013, w * 0.92, 0.036, 0.005, ink)
  for (let i = 0; i < 3; i++)
    g.box(x, y - 0.033 - i * 0.044, z + 0.013, w * (0.54 + i * 0.09), 0.012, 0.007, 0x794836)
}
function ebi(f) {
  const { frame, box, put, B, h, bounce } = f
  cooler(f, -1.24, -1.26, R, 1.33, 1.094, ink)
  const desk = f.island(-1.24, -3.426, R, 2.94, oak, steel)
  for (let j = 0; j < 7; j++) desk.put('board', 0, 0.163 + j * 0.129, 0.403, 2.94, 0.122, 0.05, 0xf39814)
  desk.put('glass', 0, 1.51, 0.19, 2.93, 0.927, 0.023, porcelain)
  for (let i = -2; i <= 2; i++) {
    desk.box(i * 0.608, 1.52, 0.19, 0.021, 0.96, 0.024, steel)
    ticket(desk, i * 0.51, 1.53 + 0.076 * (i % 2), 0.21, 0.38)
  }
  const prep = frame(-2.474, -3.054, R)
  prep.foot(3.963, 0.53)
  prep.put('metal', 0, 0.502, 0, 3.958, 1.004, 0.53, steel)
  prep.put('metal', 0, 1.665, -0.2, 3.95, 1.284, 0.066, 0x928478)
  for (let j = -3; j <= 3; j++) {
    prep.box(j * 0.532, 1.569, -0.157, 0.487, 0.711, 0.031, 0xa39b8e)
    prep.put('metal', j * 0.532 + 0.169, 1.472, -0.126, 0.021, 0.166, 0.03, porcelain)
    prep.put('tube', j * 0.532, 1.085, 0.026, 0.269, 0.168, 0.269, j % 2 ? porcelain : steel)
  }
  for (let i = 0; i < 3; i++) {
    const x = 1.042 + i * 0.421
    box(x, 1.616, B + 0.057, 0.404, 0.484, 0.054, porcelain)
    put('oval', x, 1.64, B + 0.097, 0.31, 0.264, 0.025, colors[i])
  }
  desk.put('menu', -0.11, h - 0.408, -1.122, 2.31, 0.65, 0.055, porcelain)
  f.till(-1.18, -3.84, 1.05)
  const rack = frame(1.54, -2.02, -R)
  rack.foot(2.41, 0.883)
  rack.box(0, 0.441, 0, 2.41, 0.882, 0.883, porcelain)
  rack.put('glass', 0, 1.134, 0, 2.39, 0.51, 0.852, porcelain)
  for (let i = -3; i <= 3; i++) {
    rack.put('cone', i * 0.31, 0.967, 0.112, 0.252, 0.159, 0.252, porcelain, Math.PI)
    rack.put('oval', i * 0.31, 1.05, 0.112, 0.222, 0.083, 0.222, colors[(i + 3) % 5])
  }
  rack.put('light', 0, 1.382, 0.409, 2.39, 0.024, 0.033, porcelain)
  for (let i = 0; i < 20; i++)
    put(
      'oval',
      0.29 + 0.607 * Math.cos(i * 0.314),
      1.71 + 0.607 * Math.sin(i * 0.314),
      B,
      0.239,
      0.237,
      0.182,
      i % 2 ? porcelain : 0xe4ddd3,
    )
  put('logo', 0.29, 1.7, B + 0.036, 1.132, 0.28, 0.08, porcelain)
  for (const x of [-0.6, 0.6]) box(x, h - 0.231, -2.43, 0.011, 0.46, 0.011, ink)
  for (let j = 0; j < 36; j++) {
    const q = (j * Math.PI) / 18
    box(0.76 * Math.sin(q), h - 0.463, -2.43 + 0.76 * Math.cos(q), 0.142, 0.117, 0.083, steel, 0, 0, q)
    put(
      'light',
      0.76 * Math.sin(q),
      h - 0.527,
      -2.43 + 0.76 * Math.cos(q),
      0.14,
      0.015,
      0.071,
      0xffdf99,
      0,
      0,
      q,
    )
  }
  bounce(0, h - 0.66, -2.43, 1.19)
  bounce(-1.12, 1.76, -4.08, 0.57)
}
function sato(f) {
  const { frame, put, box, h, B, d, bounce } = f
  cooler(f, -1.439, -2.434, 0, 0.874, 2.053, porcelain)
  const casework = frame(-0.268, -2.423)
  casework.foot(1.378, 0.825)
  casework.box(0, 0.255, 0, 1.378, 0.51, 0.825, ink)
  casework.put('glass', 0, 0.887, 0, 1.37, 0.779, 0.778, porcelain)
  casework.put('metal', 0, 1.284, 0, 1.39, 0.048, 0.803, steel)
  for (let i = -2; i <= 2; i++) {
    ticket(casework, i * 0.256, 0.739, 0.402, 0.23)
    ticket(casework, i * 0.256, 1.047, 0.402, 0.23)
  }
  for (let j = -2; j <= 2; j++) {
    for (const y of [0.747, 1.053]) {
      casework.put('oval', j * 0.256, y, 0.426, 0.145, 0.082, 0.014, colors[(j + 2 + (y > 1 ? 1 : 0)) % 5])
    }
  }
  const tub = frame(0.728, -2.434)
  tub.foot(0.52, 0.528)
  tub.put('cone', 0, 0.424, 0, 0.612, 0.854, 0.612, porcelain, Math.PI)
  for (let j = 0; j < 9; j++)
    tub.put(
      'tube',
      0.133 * ((j % 3) - 1),
      0.866,
      0.122 * (Math.floor(j / 3) - 1),
      0.091,
      0.152,
      0.091,
      ink,
      0.172 * j,
    )
  casework.put('menu', 0, 1.496, 0.011, 0.837, 0.382, 0.058, porcelain)
  f.island(1.461, -3.969, R, 3.79, porcelain, steel)
  f.till(1.448, -2.538)
  for (let i = 0; i < 6; i++) {
    box(1.891, 1.87, -2.513 - i * 0.574, 0.36, 0.642, 0.555, porcelain)
    put('metal', 1.696, 1.682, -2.687 - i * 0.574, 0.029, 0.163, 0.027, steel)
  }
  for (let i = 0; i < Math.floor(d / 0.126); i++)
    put('board', 0, h - 0.038, -0.074 - i * 0.126, 2.26, 0.076, 0.082, 0x9f552d)
  for (let i = 0; i < 4; i++) {
    const z = -1.61 - i * 0.994
    box(0, h - 0.147, z, 0.017, 0.293, 0.017, ink)
    put('oval', 0, h - 0.31, z, 0.134, 0.135, 0.134, porcelain)
    put('spot', 0, h - 0.37, z, 0.11, 0.039, 0.11, porcelain)
  }
  // Layered bands in the painted right-hand wall, beside the till.
  const art = frame(2.019, -1.014, -R)
  art.box(0, 1.131, 0, 1.87, 2.22, 0.044, aqua)
  art.put('tube', -0.233, 1.61, 0.04, 0.943, 0.027, 0.943, 0xe87c31, 0, R)
  for (let i = 0; i < 4; i++)
    art.box(
      0,
      0.353 + 0.152 * i,
      0.07 + i * 0.011,
      1.914,
      0.165,
      0.012,
      [0x875249, 0xecd399, 0x457262, 0x273e46][i],
      0.27,
    )
  const fan = frame(1.952, -1.36, -R)
  fan.put('tube', 0, 1.806, 0.04, 0.372, 0.086, 0.372, ink, 0, R)
  for (let i = 0; i < 10; i++) fan.box(0, 1.806, 0.091, 0.372, 0.008, 0.012, steel, i * 0.314)
  f.kitchen(-0.236, B + 0.28, 3.157)
  bounce(-0.45, 1.941, -2.05, 0.87)
  bounce(1.2, 2.04, -4, 0.66)
}
function kono(f) {
  const { frame, h, put, box, B, bounce } = f
  const left = f.island(-1.395, -1.736, R, 2.47, porcelain, 0x50382a)
  const right = f.island(1.324, -1.725, 0, 1.488, porcelain, oak)
  left.box(0, 0.518, 0.408, 2.47, 0.932, 0.063, porcelain)
  right.box(0, 0.518, 0.408, 1.488, 0.932, 0.063, porcelain)
  right.put('logo', 0, 0.633, 0.446, 1.144, 0.262, 0.024, porcelain)
  f.till(0.987, -1.611)
  const machine = frame(-1.445, -2.544, R)
  machine.box(0, 1.5, 0, 0.734, 0.916, 0.415, ink)
  machine.put('metal', 0, 1.274, 0.211, 0.68, 0.378, 0.05, steel)
  for (let i = 0; i < 5; i++) {
    machine.box(-0.264 + 0.132 * i, 1.667, 0.218, 0.122, 0.186, 0.031, colors[i])
    machine.put('tube', -0.264 + 0.132 * i, 1.502, 0.246, 0.036, 0.115, 0.037, ink)
  }
  for (let j = 0; j < 22; j++) right.box(-0.685 + j * 0.065, 0.525, 0.444, 0.009, 0.876, 0.005, 0xb4ada0)
  const trays = frame(1.286, -2.417)
  trays.foot(1.304, 0.541)
  trays.put('metal', 0, 0.511, 0, 1.304, 1.022, 0.541, steel)
  for (let j = 0; j < 15; j++) trays.box(-0.381, 1.037 + j * 0.026, 0, 0.459, 0.021, 0.347, ink)
  const display = frame(2.09, -1.165, -R)
  display.foot(1.61, 0.201)
  display.put('board', 0, 1.008, 0, 1.59, 0.051, 0.196, oak)
  for (let i = -2; i <= 2; i++) {
    display.put('tube', i * 0.296, 1.162, 0.018, 0.136, 0.251, 0.136, ink)
    display.put('tube', i * 0.296, 1.186, 0.018, 0.14, 0.065, 0.14, porcelain)
  }
  for (let i = -2; i <= 2; i++) {
    put('tube', -0.534 + i * 0.173, 1.226, B + 0.459, 0.133, 0.42, 0.133, porcelain)
    put('tube', -0.534 + i * 0.173, 1.438, B + 0.459, 0.144, 0.024, 0.144, ink)
  }
  f.kitchen(0.09, B + 0.272, 3.92)
  put('menu', 0, h - 0.487, -3.284, 3.64, 0.741, 0.084, porcelain)
  for (const s of [-1, 1]) box(s * 1.534, h - 0.083, -3.284, 0.037, 0.166, 0.037, ink)
  put('board', 0, h - 0.062, -1.285, 4.36, 0.117, 0.22, oak)
  for (let j = -6; j <= 6; j++) {
    const x = j * 0.314,
      y = h - 0.194 - 0.097 * Math.cos(j * 0.427)
    box(x, (h + y) / 2, -0.274, 0.012, h - y, 0.013, ink)
    put('spot', x, y, -0.274, 0.072, 0.079, 0.072, 0x4bc3ff)
  }
  bounce(0, 1.89, -1.78, 0.81)
}
function donut(f) {
  const { frame, h, box, put, W, B, bounce } = f
  const pink = 0xf593af
  const g = frame(-1.988, -2.438)
  g.foot(4.737, 0.861)
  g.box(0, 0.187, 0, 4.737, 0.374, 0.861, 0xd8962e)
  g.box(0, 0.912, -0.405, 4.72, 1.09, 0.031, porcelain)
  for (const s of [-1, 0, 1]) g.put('metal', s * 2.341, 0.91, 0, 0.048, 1.109, 0.86, 0xf6c468)
  g.put('glass', 0, 0.914, 0.421, 4.713, 1.073, 0.02, porcelain)
  g.put('glass', 0, 1.459, 0, 4.721, 0.022, 0.864, porcelain)
  const tones = [0xf4a448, 0x592b24, 0xff9aaf, 0xffde93, 0xe4bf82]
  for (let row = 0; row < 4; row++) {
    const y = 0.381 + row * 0.265
    g.put('metal', 0, y, 0, 4.68, 0.027, 0.79, steel)
    g.put('light', 0, y + 0.237, 0.39, 4.68, 0.014, 0.019, 0xbb9050)
    for (let k = 0; k < 8; k++) {
      const x = (k - 3.5) * 0.571
      g.box(x, y + 0.022, 0, 0.553, 0.022, 0.696, 0xefc15c)
      g.box(x, y + 0.061, 0.359, 0.174, 0.082, 0.012, porcelain)
      g.box(x, y + 0.079, 0.367, 0.132, 0.01, 0.007, ink)
      g.box(x, y + 0.048, 0.367, 0.086, 0.007, 0.007, ink)
      for (let j = -1; j <= 1; j++)
        for (let m = 0; m < 2; m++) {
          if ((k + j * 2 + row * 3 + m) % 11 === 0) continue
          const u = x + j * 0.168,
            z = 0.205 - m * 0.195
          g.put('pastry', u, y + 0.077, z, 0.151, 0.151, 0.118, 0xc48846, 0, R)
          g.put('pastry', u, y + 0.092, z, 0.15, 0.15, 0.105, tones[(k + row) % 5], 0, R)
        }
    }
  }
  f.island(1.294, -2.46, 0, 1.822, porcelain, porcelain)
  f.till(1.22, -2.324)
  for (let j = 0; j < 3; j++) cooler(f, W - 0.458, -1.614 - j * 1.34, -R, 1.283, 2.052, steel)
  const packing = frame(-0.95, B + 0.412)
  packing.foot(5.84, 0.681)
  packing.box(0, 0.483, 0, 5.84, 0.966, 0.68, porcelain)
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 4 + (j % 3); i++) {
      packing.box(j * 0.527 - 1.913, 0.998 + i * 0.089, 0, 0.508, 0.081, 0.363, j % 2 ? pink : 0xf3b7a6)
      packing.box(j * 0.527 - 1.913, 1.014 + i * 0.089, 0.183, 0.214, 0.026, 0.006, 0xb95c7a)
    }
  box(0, h - 0.219, B + 0.644, 2 * W, 0.363, 1.252, 0xffcdd9)
  put('light', 0, h - 0.053, B + 1.282, 2 * W, 0.033, 0.018, 0x9358fa)
  put('light', W - 0.28, h - 0.204, B / 2, 0.028, 0.024, -B, 0x9358fa)
  for (let j = 0; j < 4; j++)
    put('menu', -3.37 + j * 1.47, h - 0.827, B + 0.138, 1.418, 0.764, 0.044, porcelain)
  put('logo', 1.674, 1.567, B + 0.13, 1.919, 0.526, 0.045, porcelain)
  const band = frame(0, -2.594)
  band.box(0, h - 0.184, 0, 2 * W, 0.367, 0.273, porcelain)
  band.box(0, h - 0.081, 0.141, 2 * W, 0.162, 0.022, pink)
  for (let j = -21; j <= 21; j++) {
    const height = 0.055 + 0.184 * (0.5 + 0.5 * Math.sin(j * 2.138))
    band.put('oval', j * 0.23, h - 0.137, 0.151, 0.166, height * 1.89, 0.028, pink)
  }
  for (let j = 0; j < 3; j++) bounce(-3.57 + j * 1.64, 1.45, -2.019, 0.66)
  bounce(1.26, 1.95, -2.48, 0.9)
}
function tacos(f) {
  const { frame, B, box, put, h, W, bounce } = f
  f.kitchen(0.63, B + 0.28, 6.126)
  const g = f.island(0.004, -3.57, 0, 6.035, 0x7c472a, steel)
  f.till(-2.21, -3.48, 1.05)
  for (let i = 0; i < 10; i++) {
    const x = -1.582 + i * 0.436
    g.put('metal', x, 1.064, 0, 0.414, 0.048, 0.516, steel)
    g.put('oval', x, 1.103, 0.018, 0.344, 0.079, 0.427, colors[i % 5])
  }
  g.put('glass', 0.477, 1.296, 0.317, 4.421, 0.494, 0.018, porcelain)
  for (const x of [-1.768, 0.457, 2.703]) g.put('metal', x, 1.3, 0.314, 0.025, 0.527, 0.033, steel)
  const top = Math.min(h - 0.296, 2.713)
  box(0, top, -3.982, 2 * W, 0.218, 0.29, oak)
  box(0, top - 0.418, -4.202, 6.846, 0.608, 0.27, oak)
  for (let i = -3; i <= 3; i++) {
    put('menu', i * 0.822, top - 0.41, -4.05, 0.786, 0.423, 0.055, porcelain)
    put('oval', i * 0.822, top - 0.459, -4.008, 0.258, 0.177, 0.06, colors[(i + 3) % 5])
  }
  for (const x of [-2.79, -2.23]) box(x, top - 0.177, -3.18, 0.014, 0.354, 0.014, ink)
  put('logo', -2.51, top - 0.443, -3.18, 1.081, 0.361, 0.061, porcelain)
  for (let i = -1; i <= 1; i++) put('board', i * 3.532, h - 0.097, B / 2, 0.219, 0.191, -B, oak)

  cooler(f, -W + 0.411, -3.501, R, 1.221, 2.06, ink)
  for (const s of [-1, 1]) f.table(s * (W - 0.918), -1.596, oak, ink, true, 2)
  for (let i = 0; i < 6; i++) {
    const x = -1.533 + i * 0.197
    put('tube', x, 1.174, -3.79, 0.117, 0.269, 0.117, colors[i % 5])
    put('cone', x, 1.357, -3.79, 0.113, 0.105, 0.113, porcelain)
  }
  for (let j = -2; j <= 2; j++) {
    const x = j * 0.889
    box(x, top - 0.765, -4.134, 0.28, 0.041, 0.178, ink)
    put('spot', x, top - 0.791, -4.128, 0.098, 0.017, 0.105, porcelain)
  }
  bounce(-2.68, 2.138, -3.052, 0.84)
  bounce(1.4, 2.126, -3.18, 0.82)
}
export const courtyardPlans = {
  EbiNomi: ebi,
  'SATO SEAFOOD': sato,
  'KONO’S NORTHSHORE': kono,
  'Donut King': donut,
  'Surf N Turf Tacos': tacos,
}
