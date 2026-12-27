// Ground floors only. Aurora Glazing and Dickinson Cameron document Dior's
// mesh, steel sunshade and displays. Bay dimensions are photographic estimates.
const bv = 'Bottega Veneta',
  cream = 0xfff7e8,
  ink = 0x242228,
  gold = 0xc8a165,
  blue = 0x254c72,
  stone = 0xede4d6,
  half = Math.PI / 2
export const bagViews = {
  Dior: {
    entry: ['칼라카우아 쪽 입구', 0, -0.69, 0.06, -0.12],
    case: ['파란 러그와 유리 진열장', -3.144, -4.587, -0.57, -0.29],
    niche: ['조명이 들어오는 가방 선반', 1.612, -7.21, 0.634, -0.083],
    glass: ['양쪽 쇼윈도와 거리', -0.61, -5.22, 3.04, -0.04],
  },
  [bv]: {
    entry: ['바다색 진열대와 홀', 0, -0.58, -0.09, -0.096],
    case: ['가죽 가방과 직조 무늬', -1.978, -3.872, -1.12, -0.229],
    stairs: ['계단과 난간', 0.506, -1.991, 0.532, 0.045],
    glass: ['유리문과 칼라카우아', -0.32, -8.894, 3.202, -0.042],
  },
}
export const bagFinishes = {
  Dior: [0xf4eee6, 0xfff7ef, 0xcba778, 0.25, 4],
  [bv]: [0xf9f1e4, 0xfffdf2, 0xe4d7bd, 0.17, 1],
}
function pavement(f, width, depth) {
  f.box(0, 2.214, depth / 2, width, 0.07, depth, 0x908579)
  const count = Math.round(width / 0.84)
  for (let j = 0; j < 7; j++)
    for (let i = 0; i < count; i++)
      f.box(
        ((i + 0.5) / count - 0.5) * width,
        2.251,
        ((j + 0.5) * depth) / 7,
        width / count - 0.012,
        0.014,
        depth / 7 - 0.012,
        [0xc2b29a, 0xd1c3af, 0xb6a38c, 0xcbbdab][(i * 7 + j + i * j) % 4],
      )
}
function lattice(c, w, h) {
  c.strokeStyle = '#b39c75'
  c.lineWidth = 0.78
  for (let i = -h; i < w + h; i += 13) {
    c.beginPath()
    for (const s of [-1, 1]) {
      c.moveTo(i, 0)
      c.lineTo(i + h * s, h)
    }
    c.moveTo(i, 0)
    c.lineTo(i, h)
    c.stroke()
  }
}
function diorFront(f) {
  pavement(f, 19.06, 5.26)
  f.room(
    0,
    3.985,
    0.033,
    17.6,
    3.5,
    'Dior',
    2,
    [-1, 1].flatMap((s) => [
      [s * 0.706, -0.27, 0.08, 1.345, 2.879],
      [s * 0.706, 1.465, 0.08, 1.345, 0.474],
      [s * 2.263, 0, 0.08, 1.604, 3.436],
      [s * 5.967, 0, 0.08, 5.51, 3.436],
    ]),
  )
  for (const s of [-1, 1]) {
    for (const x of [0.028, 1.413, 3.131, 8.757])
      f.box(s * x, 3.984, 0.177, x === 3.131 ? 0.145 : 0.052, 3.513, 0.131, gold)
    f.box(s * 0.696, 5.199, 0.134, 1.38, 0.059, 0.11, gold)
    f.box(s * 0.118, 3.469, 0.279, 0.036, 0.816, 0.036, gold)
    f.box(s * 9.136, 5.523, -0.27, 0.749, 6.62, 1.21, stone)
    for (let j = 0; j < 4; j++) {
      const x = s * (1.104 + j * 2.208)
      f.box(x, 7.31, 0.027, 2.208, 3.148, 0.229, 0xe7dbbe)
      f.sign(x, 7.302, 0.171, 2.202, 3.028, lattice, '#f4e6c6', '#a88d6d', 'SIZE Georgia')
      f.box(x + s * 1.079, 7.319, 0.228, 0.041, 3.091, 0.074, ink)
      for (const t of [-1, 1])
        f.beam([x - 1.081, 7.319 + t * 1.51, 0.218], [x + 1.081, 7.319 - t * 1.51, 0.218], 0.027, 0x85796b)
      f.solid('glow', x, 8.698, 0.298, 2.17, 0.039, 0.039, 0xffdfa8)
      f.solid('glow', x, 5.623, 1.309, 1.94, 0.032, 0.041, cream)
      f.lamp(x, 5.541, 1.34, 4.65)
    }
  }
  f.pane(0, 7.31, 0.303, 17.61, 3.024)
  f.box(0, 5.798, 1.04, 18.312, 0.259, 1.83, 0xc5b9a2)
  f.box(0, 8.891, 0.082, 18.32, 0.141, 0.367, cream)
  f.sign(0, 7.294, 0.368, 3.366, 1.01, 'DIOR', '#f1e4ca', '#272022', 'SIZE Georgia')
}
function venetaFront(f) {
  pavement(f, 9.67, 4.156)
  f.room(
    0,
    3.985,
    0.046,
    5.46,
    3.5,
    bv,
    0,
    [-1, 1].flatMap((s) => [
      [s * 0.622, -0.329, 0.083, 1.196, 2.759],
      [s * 0.622, 1.413, 0.083, 1.196, 0.591],
      [s * 1.994, 0, 0.083, 1.408, 3.424],
    ]),
  )
  for (const s of [-1, 1]) {
    for (const x of [0.025, 1.244, 2.708]) f.box(s * x, 3.987, 0.142, 0.043, 3.526, 0.098, 0x786753)
    f.box(s * 0.608, 5.052, 0.135, 1.26, 0.038, 0.107, 0x786753)
    f.box(s * 0.082, 3.57, 0.235, 0.031, 1.063, 0.038, gold)
    f.box(s * 3.782, 7.339, -0.54, 2.11, 10.28, 1.33, 0xbdb3a2)
    for (let j = 0; j < 9; j++)
      for (let i = 0; i < 2; i++)
        f.box(
          s * (3.26 + i * 1.052),
          2.811 + j * 1.138,
          0.161,
          1.042,
          1.127,
          0.092,
          (j + i) % 3 ? stone : 0xe1dbc9,
        )
    f.lamp(s * 1.71, 5.612, 1.093, 4.52)
    f.solid('glow', s * 1.71, 5.664, 1.002, 0.16, 0.057, 0.16, cream)
  }
  f.box(0, 6.909, -0.117, 5.51, 2.438, 0.627, stone)
  f.box(0, 5.78, 0.928, 5.738, 0.18, 1.789, 0xfbfbf6)
  f.sign(0, 6.713, 0.226, 4.75, 0.539, 'BOTTEGA VENETA', '#ece4d5', '#825e2d', 'SIZE Georgia')
  f.pane(0, 10.207, 0.122, 5.376, 4.182)
  f.box(0, 12.412, 0.074, 9.67, 0.229, 0.233, stone)
}
export function bagFront(work, f, name) {
  if (name === 'Dior') return diorFront(f.sub(-1.11, 0.888))
  // The old tag faces a bridge pier. Follow the long Kalakaua edge of
  // building 360158975 instead, clearing the existing column line.
  work.shop(f, 8.21, '', -1, 4.1)
  venetaFront(work.frame(-228.7, -221.62, 2.3425).sub(0, 0.947))
}
function bag(g, x, y, z, i, woven) {
  const color = (
    woven
      ? [ink, 0x69432e, 0x443631, 0xa48853, 0x75854e, cream, 0x232329]
      : [0xb77475, ink, 0x273652, 0xc98e69, 0xd6c3ab, 0x754749, 0x96b0bd]
  )[i % 7]
  const w = 0.292 + (i % 4) * 0.031,
    h = 0.18 + (i % 3) * 0.035
  g.put(woven ? 'braid' : 'quilt', x, y + h * 0.5, z, w, h, 0.142, color)
  if (i % 4 === 1) {
    g.put(woven ? 'braid' : 'quilt', x, y + h * 0.749, z + 0.067, w * 0.976, h * 0.491, 0.037, color)
    g.put('metal', x, y + h * 0.509, z + 0.094, 0.069, 0.041, 0.018, gold)
    return
  }
  if (woven && i % 3 === 0) {
    g.put('ring', x, y + h * 0.818, z, w * 0.93, h * 1.48, 0.648, color)
    g.put('braid', x + w * 0.34, y + h * 1.297, z, 0.068, 0.075, 0.059, color, 0.6)
    return
  }
  for (const s of [-1, 1]) {
    g.put('ring', x, y + h + 0.012, z + s * 0.044, w * 0.506, h * 0.788, 0.293, color)
    for (const a of [-1, 1])
      g.put('metal', x + a * w * 0.208, y + h - 0.016, z + s * 0.069, 0.022, 0.032, 0.018, gold)
  }
  if (woven) g.put('metal', x, y + h * 0.57, z + 0.077, 0.047, 0.021, 0.012, gold)
  else
    for (let k = 0; k < 3; k++)
      g.put('ring', x + w * 0.27 + 0.018 * k, y + h - 0.061 - 0.01 * k, z + 0.084, 0.032, 0.048, 0.074, gold)
}
function shelves(g, w, seed, woven) {
  g.foot(w, 0.482)
  g.box(0, 0.277, 0, w, 0.536, 0.473, stone)
  g.box(0, 1.574, -0.205, w, 2.13, 0.055, cream)
  for (let j = 0; j < 3; j++) {
    const y = 0.555 + j * 0.614
    g.box(0, y, 0.01, w, 0.043, 0.419, cream)
    g.put('light', 0, y + 0.028, -0.163, w, 0.014, 0.021, cream)
    const count = Math.floor(w / 0.666)
    for (let k = 0; k < count; k++)
      bag(g, w * ((k + 0.5) / count - 0.5), y + 0.023, 0.05, seed + j * 5 + k, woven)
  }
}
function casework(g, w, tone) {
  g.foot(w, 0.91)
  g.box(0, 0.372, 0, w, 0.744, 0.9, tone)
  g.box(0, 0.758, 0, w, 0.038, 0.896, cream)
  g.put('glass', 0, 0.929, 0, w, 0.314, 0.896, cream)
  for (const s of [-1, 1]) {
    for (const a of [-1, 1]) g.put('metal', s * (w / 2 - 0.014), 0.926, a * 0.437, 0.018, 0.336, 0.018, gold)
    g.put('metal', 0, 1.089, s * 0.437, w, 0.017, 0.016, gold)
  }
  for (let i = 0; i < 5; i++) {
    const x = w * ((i + 0.5) / 5 - 0.5)
    g.box(x, 0.801, 0, w * 0.173, 0.055, 0.589, 0xdfd3c2)
    g.put('quilt', x, 0.853, 0.04, 0.241, 0.084, 0.158, i % 2 ? ink : blue)
  }
}
function dress(g, i) {
  const color = [cream, ink, 0xc68e8c, 0x59415e][i % 4]
  g.foot(0.637, 0.468)
  g.put('tube', 0, 0.041, 0, 0.476, 0.078, 0.476, cream)
  g.put('oval', 0, 1.712, 0, 0.187, 0.261, 0.205, cream)
  g.put('tube', 0, 1.532, 0, 0.101, 0.219, 0.102, cream)
  g.put('drape', 0, 0.839, 0, 0.656, 0.861, 0.467, color)
  g.put('oval', 0, 1.318, 0, 0.386, 0.56, 0.261, color)
  g.put('oval', 0, 1.466, 0, 0.471, 0.17, 0.233, color)
  g.put('tube', 0, 1.122, 0, 0.337, 0.042, 0.267, gold)
  for (const s of [-1, 1]) {
    g.put('oval', s * 0.238, 1.201, 0, 0.086, 0.621, 0.094, cream, s * 0.132)
    g.put('tube', s * 0.091, 0.349, 0, 0.089, 0.609, 0.095, cream)
    g.put('oval', s * 0.091, 0.105, 0.038, 0.113, 0.062, 0.202, ink)
  }
}
function dior({ frame, wall, lights, desk, B, drum }) {
  const { put } = frame()
  for (const s of [-1, 1]) {
    const g = frame(s * 5.924, -1.492)
    g.foot(5.601, 0.151)
    g.put('constellation', 0, 1.74, 0, 5.66, 3.49, 0.144, 0x35354e)
    for (const u of [-2.787, 2.787]) g.box(u, 1.734, 0.549, 0.078, 3.468, 1.081, cream)
    g.put('light', 0, 3.183, 0.092, 5.531, 0.033, 0.036, cream)
    for (let i = 0; i < 3; i++) dress(frame(s * (4.739 + i * 1.102), -0.74, s * 0.134), i + (s > 0 ? 1 : 0))
    lights(s * 2.416, -5.621, 10.438)
    lights(s * 6.646, -5.621, 10.438)
    shelves(wall(s, -5.577, 0.321), 5.011, 3 + s, false)
  }
  put('rug', -4.877, 0.023, -6.754, 5.041, 0.028, 4.89, blue)
  casework(frame(-4.927, -6.781, -0.18), 2.364, 0x777581)
  for (let j = 0; j < 3; j++) {
    const x = 1.678 + j * 2.185
    const g = frame(x, -9.362)
    g.foot(2.162, 0.54)
    g.box(0, 1.689, 0, 2.155, 3.38, 0.274, stone)
    for (let k = 0; k < 2; k++)
      for (let i = 0; i < 3; i++) {
        const u = (k - 0.5) * 0.958,
          y = 0.641 + 0.625 * i + 0.156 * ((k + j) % 2)
        g.box(u, y + 0.257, 0.15, 0.864, 0.518, 0.053, 0xe6c29d)
        g.box(u, y, 0.301, 0.876, 0.041, 0.422, cream)
        g.put('light', u, y + 0.497, 0.216, 0.826, 0.023, 0.083, cream)
        bag(g, u, y + 0.023, 0.33, i * 2 + k + j, false)
      }
  }
  drum(1.774, -4.824, 0.811, 0.825, stone)
  bag(frame(), 1.713, 0.825, -4.627, 2, false)
  dress(frame(2.397, -5.956), 2)
  shelves(frame(-4.96, B + 0.378), 4.824, 2, false)
  for (const x of [-6.82, -3.11]) {
    const g = frame(x, -10.411)
    g.foot(1.083, 0.969)
    g.put('tube', 0, 0.22, 0, 1.062, 0.446, 0.94, stone)
    for (let j = -6; j <= 6; j++) {
      const a = j * 0.224
      g.put(
        'upholstery',
        0.457 * Math.sin(a),
        0.606,
        -0.396 * Math.cos(a),
        0.188,
        0.528,
        0.167,
        cream,
        0,
        0,
        -a,
      )
    }
  }
  desk(-0.883, B + 1.915, 2.553, cream)
}
function veneta({ frame, lights, wall, desk, slab, B, W }) {
  for (let j = 0; j < 3; j++) shelves(wall(-1, -2.121 - 3.063 * j, 0.317), 2.989, 11 + j * 3, true)
  for (const s of [-1, 1]) {
    lights(s * 1.57, -5.484, 10.564)
    const g = frame(s * 1.955, -0.916)
    slab(g, 1.193, 0.663, 0.627, blue)
    bag(g, 0, 0.629, 0, s + 1, true)
  }
  for (const [i, z] of [-3.207, -6.613].entries()) {
    const g = frame(i ? 0.923 : -0.594, z)
    slab(g, 1.324, 0.825, 0.875, blue)
    g.put('glass', -0.272, 1.086, 0, 0.707, 0.422, 0.766, cream)
    g.box(0.288, 1.025, 0, 0.486, 0.302, 0.628, blue)
    bag(g, -0.272, 0.888, 0, 3 + i, true)
    g.put('tube', 0.288, 1.297, 0, 0.166, 0.243, 0.166, 0x455453)
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4
      g.put('tube', 0.288, 1.526, 0, 0.011, 0.282, 0.011, 0x5b6c3a, j * 0.023, 0, a)
      g.put(
        'frond',
        0.288 + 0.125 * Math.sin(a),
        1.698 + 0.036 * Math.sin(j),
        0.125 * Math.cos(a),
        0.131,
        0.416,
        0.158,
        j % 2 ? 0x49612d : 0x879151,
        0.829,
        0,
        a,
      )
    }
  }
  // Model the visible stair flight as a boundary of the ground-floor visit.
  const stair = frame(W - 0.941, -4.582)
  stair.foot(1.842, 4.884)
  for (let i = 0; i < 17; i++) {
    const height = 0.19 * (i + 1),
      z = 2.283 - 0.282 * i
    stair.box(0, height / 2, z, 1.768, height, 0.288, stone)
    if (i < 13) stair.put('metal', -0.84, height + 0.473, z, 0.029, 0.946, 0.029, gold)
  }
  stair.box(-0.84, 2.248, 0.594, 0.066, 0.065, 4.143, stone, 0, 0.593)
  shelves(wall(1, -9.167, 0.317), 3.616, 6, true)
  desk(-0.066, B + 1.655, 2.434, stone)
}
export const bagPlans = { Dior: dior, [bv]: veneta }
