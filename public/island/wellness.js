// Customer areas in local metres. Room depths and hidden partitions are estimates.
export const wellnessFinishes = {
  '123 Body & Feet Relaxation': [0xdfc7b1, 0x725338, 0xbb8660, 0.86, 0],
  'Kawaii Kawaii': [0xfaf3ea, 0xf7f4ee, 0xd9c5ab, 0.32, 0],
  'Angels by the Sea': [0xfaf0db, 0xfff3de, 0xc8ae84, 0.36, 0],
  'La Pure Spa & Cafe': [0xf0dfbd, 0xf8f0de, 0xd7c295, 0.53, 0],
  'Asana Spa': [0xf1dfce, 0xfff6df, 0xc8ac95, 0.56, 0],
  'Shirley Foot & Body Massage': [0x907f77, 0x9c8b7d, 0x99714f, 0.94, 0],
  'Waikiki Wind Foot Massage': [0xdfd8d3, 0xfff4eb, 0xa19a93, 0.41, 0],
}
const R = Math.PI / 2,
  S = [-1, 1],
  cream = 0xffedcb,
  walnut = 0x75442d,
  ash = 0xc49a70,
  mint = 0x96cfbe,
  rose = 0xdeacaa,
  charcoal = 0x3c4146
export function furnishWellness(name, f) {
  const { frame, W, B, h, slab, desk, plant, wall, white, gold, ink, bounce, lights, hat } = f
  const { put, box } = frame()
  function wallPanel(x, z, w, l, c) {
    frame(x, z).foot(w, l)
    put('lining', x, h / 2, z, w, h, l, c)
    box(x, 0.073, z, w + 0.026, 0.146, l + 0.026, walnut)
  }
  function arch(g, x, y, r, c) {
    for (let i = 0; i < 20; i++) {
      const a = ((i + 0.5) * Math.PI) / 20
      g.box(x + r * Math.cos(a), y + r * Math.sin(a), 0, 0.038, 0.162 * r, 0.07, c, a)
    }
    for (const s of S) g.box(x + s * r, y / 2, 0, 0.038, y, 0.07, c)
  }
  function orchid(x, y, z) {
    put('cone', x, y + 0.105, z, 0.233, 0.21, 0.233, white, Math.PI)
    for (const s of S) {
      put('oval', x + s * 0.092, y + 0.239, z, 0.255, 0.061, 0.077, 0x427445, s * 0.348)
      box(x + s * 0.046, y + 0.404, z, 0.011, 0.445, 0.012, 0x3e6630, -s * 0.14)
      for (let j = 0; j < 3; j++) {
        const u = x + s * (0.058 + 0.061 * j),
          v = y + 0.649 - 0.025 * j * j
        for (let i = 0; i < 5; i++) {
          const a = i * 1.257
          put('oval', u + 0.023 * Math.sin(a), v + 0.023 * Math.cos(a), z, 0.043, 0.061, 0.042, white, -a)
        }
        put('oval', u, v, z + 0.025, 0.021, 0.021, 0.021, 0xdf6491)
      }
    }
  }
  function pendant(x, z, y, tiers = false) {
    put('tube', x, (h + y) / 2, z, 0.015, h - y, 0.015, gold)
    put('light', x, y, z, 0.147, 0.199, 0.147, 0xffc15e)
    for (let j = 0; j < 3; j++) {
      const r = tiers ? 0.29 - 0.055 * j : 0.131 - 0.018 * j
      for (let i = 0; i < 12; i++) {
        const a = ((i + j * 0.5) * Math.PI) / 6
        put(
          tiers ? 'box' : 'oval',
          x + r * Math.sin(a),
          y + (1 - j) * (tiers ? 0.139 : 0.07),
          z + r * Math.cos(a),
          r * 0.407,
          tiers ? 0.142 : 0.127,
          0.035,
          tiers ? 0xa4753d : 0xffac3c,
          0,
          0.31,
          a,
        )
      }
    }
    bounce(x, y, z, 0.87)
  }
  function drapes(x, z, w, c, angle = 0) {
    const g = frame(x, z, angle),
      n = Math.ceil(w / 0.071)
    g.foot(w, 0.116)
    for (let i = 0; i < n; i++)
      g.put(
        'fabric',
        ((i + 0.5) / n - 0.5) * w,
        h * 0.485,
        0.025 * (i % 2),
        (w / n) * 1.17,
        h * 0.936,
        0.034,
        i % 3 === 1 ? c : c - 0x0b0b0b,
        0,
        0,
        i % 2 ? 0.49 : -0.49,
      )
    g.put('metal', 0, h - 0.109, 0, w + 0.04, 0.041, 0.045, white)
  }
  function recliner(g, c, foot = true) {
    if (foot) g.foot(1.043, 1.84, 0.33)
    else g.foot(1.043, 1.14)
    const pad = (x, y, z, w, height, d, shade = c, pitch = 0) =>
      g.put('upholstery', x, y, z, w, height, d, shade, 0, pitch)
    pad(0, 0.229, -0.064, 0.947, 0.399, 0.871, charcoal)
    pad(0, 0.456, 0.041, 0.839, 0.19, 0.819)
    pad(0, 0.849, -0.346, 0.84, 0.914, 0.177, c, -0.304)
    pad(0, 1.104, -0.355, 0.713, 0.264, 0.177, c, -0.304)
    pad(0, 0.651, -0.173, 0.687, 0.175, 0.154)
    for (const s of S) {
      pad(s * 0.434, 0.448, 0, 0.168, 0.482, 0.789)
      pad(s * 0.434, 0.684, 0.057, 0.184, 0.097, 0.739)
      g.put('metal', s * 0.432, 0.735, 0.287, 0.073, 0.016, 0.073, ink)
      g.put('light', s * 0.432, 0.747, 0.287, 0.034, 0.01, 0.034, 0x8291ff)
    }
    if (!foot) return
    pad(0, 0.34, 0.549, 0.761, 0.169, 0.469, c, 0.398)
    pad(0, 0.347, 0.948, 0.906, 0.158, 0.597)
    for (const s of S) pad(s * 0.387, 0.164, 0.948, 0.136, 0.321, 0.564)
    pad(0, 0.122, 0.97, 0.565, 0.247, 0.527, cream)
    for (const s of S) g.box(s * 0.153, 0.427, 0.957, 0.009, 0.003, 0.523, 0x867874)
  }
  function bed(x, z, angle = 0) {
    const g = frame(x, z, angle)
    g.foot(0.969, 2.092)
    for (const s of S) for (const t of S) g.box(s * 0.362, 0.318, t * 0.789, 0.069, 0.636, 0.069, walnut)
    g.put('upholstery', 0, 0.606, 0, 0.914, 0.171, 2.046, 0x726058)
    g.put('upholstery', 0, 0.737, 0, 0.961, 0.184, 2.089, cream)
    g.put('upholstery', 0, 0.862, -0.744, 0.636, 0.134, 0.421, white)
    g.put('fabric', 0, 0.836, 0.565, 0.962, 0.025, 0.452, 0xb99675)
    for (const s of S) g.put('fabric', s * 0.479, 0.613, 0.565, 0.019, 0.46, 0.452, 0xb99675)
    for (let i = 0; i < 2; i++) g.put('tube', 0, 0.916, 0.449 + i * 0.172, 0.153, 0.418, 0.153, white, R)
  }
  function basin(g, v) {
    g.put('cone', 0, 0.165, v, 0.523, 0.274, 0.523, white, Math.PI)
    g.put('tube', 0, 0.3, v, 0.459, 0.017, 0.459, 0x94ced0)
    g.put('loop', 0, 0.309, v, 0.509, 0.509, 0.476, cream, 0, R)
    g.put('metal', 0.316, 0.273, v - 0.046, 0.034, 0.537, 0.034, gold)
    g.put('metal', 0.215, 0.541, v - 0.046, 0.234, 0.031, 0.034, gold)
    g.put('metal', 0.112, 0.51, v - 0.046, 0.038, 0.09, 0.034, gold)
  }
  function fountain() {
    const g = frame(-0.746, -2.33)
    wallPanel(-0.903, -2.67, 2.043, 0.123, 0x93837b)
    g.foot(1.916, 0.733)
    g.put('tube', 0, 1.114, -0.214, 1.909, 0.103, 1.909, 0x324447, 0, R)
    g.put('loop', 0, 1.114, -0.144, 1.832, 1.832, 1.35, 0xbaa572)
    g.put('tube', 0, 1.114, -0.14, 1.71, 0.035, 1.71, 0xc9b585, 0, R)
    g.put('board', 0, 0.163, 0, 1.827, 0.326, 0.689, 0x35302f)
    g.put('cascade', 0, 0.329, 0, 1.72, 0.017, 0.554, 0x168c83)
    for (let side of S)
      for (let j = 0; j < 6; j++)
        g.put(
          'rock',
          side * (0.55 + 0.081 * Math.sin(j * 2)),
          0.389 + j * 0.15,
          -0.014,
          0.491,
          0.284,
          0.306,
          j % 2 ? 0x655749 : 0x58493c,
          j * 0.328,
        )
    for (let j = 0; j < 4; j++) {
      const x = [0.09, -0.287, 0.202, 0.43][j],
        y = 0.526 + j * 0.237
      for (let i = -3; i <= 3; i++) {
        const t = x + i * 0.14
        g.put(
          'rock',
          t,
          y + 0.038 * Math.sin(i * 7 + j),
          0.018,
          0.387 + 0.099 * Math.cos(i * 5),
          0.217,
          0.361,
          i % 2 ? 0x635f4c : 0x454c45,
          i * 0.129,
        )
        if (i > 0 || j === 1)
          g.put('oval', t, y + 0.074, 0.156, 0.197, 0.099, 0.164, i % 2 ? 0x507345 : 0x83a539)
      }
      g.put('light', x, y + 0.045, 0.13, 0.455, 0.026, 0.038, 0xd5ffab)
      for (let k = -6; k <= 6; k++)
        g.put(
          'cascade',
          x + 0.017 * k,
          y - 0.056,
          0.211,
          0.007 + 0.004 * Math.cos(k * j),
          0.268,
          0.011,
          0x368783,
          0,
          -0.16,
        )
      for (let k = 0; k < 19; k++) {
        const a = k * 2.392
        g.put(
          'oval',
          x + 0.194 + 0.183 * Math.sin(a),
          y + 0.137 + 0.046 * Math.cos(3 * a),
          0.14 + 0.045 * Math.cos(a),
          0.081,
          0.047,
          0.069,
          k % 2 ? 0x7ea33c : 0x468333,
          a,
        )
      }
    }
    for (let i = -15; i <= 15; i++) {
      const a = i * 0.066
      g.put(
        'oval',
        0.674 * Math.sin(a),
        1.093 + (0.66 + 0.04 * Math.sin(i * 4)) * Math.cos(a),
        -0.046,
        0.111,
        0.071,
        0.126,
        i % 2 ? 0x61843a : 0x446e31,
        -a,
      )
    }
    g.put('loop', -0.62, 0.44, 0.283, 0.37, 0.37, 0.31, walnut)
    for (let i = 0; i < 4; i++) g.box(-0.62, 0.44, 0.284, 0.337, 0.024, 0.026, walnut, (i * Math.PI) / 4)
    orchid(-1.237, 0.925, -2.28)
    bounce(-0.548, 1.677, -1.78, 0.684)
  }
  if (name === '123 Body & Feet Relaxation') {
    fountain()
    desk(1.569, -1.291, 0.694, walnut)
    for (let i = 0; i < 5; i++) {
      const z = -3.94 - i * 1.121
      recliner(frame(1.083, z, -R), mint)
      drapes(1.315, z + 0.551, 1.165, i % 2 ? 0xe9c1b1 : 0xb4959e, R)
      put('metal', 0.769, h - 0.092, z + 0.551, 2.236, 0.036, 0.036, white)
    }
    for (const z of [-1.29, -4.193, -7.397]) pendant(z > -2 ? 0.54 : -1.093, z, h - 0.567)
    for (let j = 0; j < 21; j++) box((j - 10) * 0.18, h - 0.038, B * 0.5, 0.049, 0.076, -B, walnut)
    wallPanel(0.69, -9.417, 2.46, 0.099, 0xb39176)
    drapes(-1.734, -9.417, 0.366, rose)
    bed(-0.327, -11.033)
    bed(1.047, -11.033)
    box(0, 1.642, B + 0.058, 1.366, 0.799, 0.107, walnut)
    put('board', 0, 1.642, B + 0.119, 1.204, 0.68, 0.031, ash)
    return
  }
  if (name === 'Waikiki Wind Foot Massage') {
    // Suite 103: a dark row against the frosted windows, green privacy
    // curtains, a pale settee and built-in storage at the rear.
    for (const x of [-2.74, -1.49, 1.53, 2.75]) {
      const g = frame(x, -0.965, Math.PI)
      recliner(g, 0x594744)
      g.put('fabric', 0, 0.443, 0.941, 0.741, 0.032, 0.567, 0x978583)
      g.put('fabric', 0, 0.314, 1.224, 0.741, 0.264, 0.027, 0x978583)
      g.put('frost', 0, 1.25, -0.833, 1.087, 1.768, 0.023, 0xb3cece)
    }
    for (const x of [-3.31, -1.008, 1.008, 3.31]) {
      drapes(x, -0.395, 0.262, 0x63673b)
      put('metal', x, 2.59, -0.56, 0.039, 0.046, 1.114, white)
    }
    for (const x of [-1.84, 1.84]) {
      const g = frame(x, -5.16)
      recliner(g, 0xbeb19e, false)
      basin(g, 1.01)
      frame(x, -4.15).foot(0.69, 0.59)
      drapes(x, -5.826, 1.824, 0x8a8668)
      slab(frame(x + Math.sign(x) * 0.972, -4.98), 0.594, 0.613, 0.618, walnut)
      orchid(x + Math.sign(x) * 0.972, 0.62, -4.98)
    }
    for (const x of [-1.157, 1.157]) {
      slab(frame(x, B + 0.379), 1.896, 0.717, 0.959, 0xf0e6d8)
      for (const side of S) {
        box(x + side * 0.446, 0.487, B + 0.747, 0.864, 0.842, 0.055, cream)
        put('metal', x + side * 0.146, 0.784, B + 0.792, 0.124, 0.027, 0.04, ash)
        const g = frame(x + side * 0.423, B + 0.277)
        for (let i = 0; i < 4; i++) g.put('tube', 0, 1.031 + i * 0.139, 0, 0.144, 0.413, 0.144, white, R)
      }
      box(x, 1.832, B + 0.202, 1.38, 0.046, 0.396, white)
      put('light', x, 1.802, B + 0.306, 1.31, 0.018, 0.071, cream)
    }
    put('logo', 0, 2.19, B + 0.08, 1.89, 0.471, 0.046, white)
    for (const s of S) {
      box(s * (W - 0.063), 0.534, -4.13, 0.107, 1.063, 7.959, walnut)
      box(s * (W - 0.076), 1.092, -4.13, 0.141, 0.066, 7.984, cream)
      for (let j = 0; j < 44; j++) box(s * (W - 0.121), 0.539, -0.312 - j * 0.174, 0.019, 1.052, 0.012, ash)
    }
    for (const x of [-1.96, 1.94]) orchid(x, 0.97, B + 0.508)
    const sofa = frame(2.981, -3.191, -R)
    sofa.foot(1.351, 0.745)
    sofa.put('upholstery', 0, 0.37, 0.01, 1.397, 0.326, 0.696, cream)
    sofa.put('upholstery', 0, 0.774, -0.268, 1.379, 0.407, 0.191, cream)
    for (const side of S) sofa.put('upholstery', side * 0.641, 0.599, 0, 0.155, 0.315, 0.724, cream)
    sofa.box(0, 1.825, -0.413, 1.412, 0.841, 0.08, ink)
    sofa.put('waveArt', 0, 1.825, -0.353, 1.323, 0.756, 0.026, 0x206f95)
    plant(-2.94, 0, -3.038)
    for (let i = 0; i < 53; i++) box((i - 26) * 0.124, h - 0.073, -2.023, 0.116, 0.083, 3.893, 0xb89572)
    for (const x of [-2.63, -1.36, 1.36, 2.63]) lights(x, -4.285, 7.22)
    return
  }
  if (name === 'Shirley Foot & Body Massage') {
    wallPanel(-1.132, -4.021, 0.132, 7.912, 0x93827a)
    for (let i = 0; i < 5; i++) {
      const z = -2.216 - 1.269 * i
      recliner(frame(1.773, z, -R), 0x576171)
      drapes(2.069, z + 0.634, 1.12, 0x82909f, R)
      const g = frame(-1.038, z, R)
      g.box(0, 1.613, 0, 0.836, 1.154, 0.074, cream)
      for (let j = 0; j < 3; j++)
        g.put(
          'oval',
          0.103 * j - 0.1,
          1.337 + 0.269 * j,
          0.062,
          0.635 - j * 0.075,
          0.336,
          0.053,
          j % 2 ? 0xa09377 : 0x68655c,
          0.15 * j,
        )
    }
    wallPanel(2.756, -4.012, 0.106, 7.96, 0x968985)
    for (const z of [-1.517, -4.45, -7.587, -9.3]) pendant(-0.245, z, h - 0.54)
    for (const z of [-2.345, -5.116]) bed(-3.218, z, R)
    for (const z of [-2.02, -4.726, -7.394]) bed(3.856, z)
    drapes(-2.21, -8.077, 1.89, 0x887574)
    plant(1.445, 0, -10.126)
    return
  }
  if (name === 'La Pure Spa & Cafe') {
    wallPanel(3.277, -5.238, 0.166, 10.176, 0xf1deb7)
    for (let i = 0; i < 5; i++) {
      const z = -2.011 - i * 1.508
      const g = frame(2.562, z, -R)
      recliner(g, 0x968365, false)
      g.put('board', 0, 0.069, 0.936, 1.357, 0.138, 0.915, ash)
      basin(g, 0.983)
      arch(frame(3.167, z, -R), 0, 1.649, 0.591, white)
      const cart = frame(0.87, z)
      slab(cart, 0.529, 0.474, 0.762, 0xe9d6b9)
      for (let j = 0; j < 4; j++) {
        cart.box(0, 0.122 + 0.172 * j, 0.249, 0.52, 0.023, 0.021, gold)
        cart.box(0, 0.208 + 0.172 * j, 0.253, 0.109, 0.025, 0.029, ink)
      }
      for (const s of S) cart.put('oval', s * 0.199, 0.057, 0.173, 0.087, 0.102, 0.109, ink)
      if (i % 2 === 0) pendant(0.019, z, h - 0.444, true)
    }
    const nails = wall(-1, -4.118, 1.084)
    slab(nails, 5.447, 0.81, 0.786, white)
    for (let i = -2; i <= 2; i++) {
      const u = i * 1.048
      nails.put('loop', u, 0.943, 0, 0.664, 0.733, 0.52, i % 2 ? white : gold)
      nails.put('light', u, 1.241, 0, 0.218, 0.034, 0.039, white)
      for (let k = 0; k < 5; k++) {
        nails.put(
          'tube',
          u + 0.062 * k - 0.128,
          0.839,
          -0.172,
          0.051,
          0.107,
          0.047,
          [rose, 0xa02c43, mint, 0x923741, 0x773659][k],
        )
        nails.box(u + 0.062 * k - 0.128, 0.916, -0.172, 0.036, 0.066, 0.036, ink)
      }
      const chair = frame(-2.246, u - 4.118)
      chair.foot(0.468, 0.536)
      chair.put('tube', 0, 0.247, 0, 0.061, 0.476, 0.064, gold)
      chair.put('upholstery', 0, 0.489, 0, 0.469, 0.098, 0.514, cream)
      chair.put('upholstery', 0.21, 0.718, 0, 0.084, 0.48, 0.482, cream)
    }
    arch(frame(-W + 0.079, -4.1, R), 0, 1.427, 1.28, ash)
    for (let j = -15; j <= 15; j++)
      put('board', -W + 0.06, 1.212, -4.1 + j * 0.078, 0.052, 2.424 - 0.0038 * j * j, 0.048, walnut)
    drapes(2.139, -8.995, 2.121, white)
    bed(1.676, -10.406, R)
    desk(-2.414, -9.5, 2.581, ash)
    orchid(-1.59, 0.966, -9.41)
    plant(-3.453, 0, -0.713)
    return
  }
  if (name === 'Asana Spa') {
    // The entry gallery faces a timber screen. The right passage leads into
    // the treatment area instead of filling the entire bay with tables.
    wallPanel(-3.224, -3.53, 0.128, 6.98, 0xf3e6de)
    wallPanel(-1.158, -6.79, 6.793, 0.121, ash)
    for (let j = 0; j <= 14; j++)
      put('board', -4.29 + j * 0.444, 1.44, -6.7, 0.423, 2.881, 0.048, j % 2 ? ash : 0xaa825c)
    for (const x of [-2.401, -1.018]) {
      const g = frame(x, -5.717)
      g.foot(0.837, 0.806)
      for (const s of S) {
        g.put('upholstery', s * 0.366, 0.537, 0, 0.125, 0.442, 0.714, 0xd98428)
        g.box(s * 0.302, 0.138, 0, 0.057, 0.248, 0.579, walnut)
      }
      g.put('upholstery', 0, 0.359, 0, 0.775, 0.279, 0.799, 0xf79a31)
      g.put('upholstery', 0, 0.706, -0.337, 0.785, 0.534, 0.159, 0xf19a38)
    }
    put('tube', -1.71, 0.02, -5.415, 2.857, 0.031, 1.52, cream)
    plant(-1.71, 0, -5.694)
    for (let j = 0; j < 3; j++) {
      const g = wall(-1, -1.24 - j * 1.257, 1.705)
      g.foot(1.214, 0.374)
      for (const y of [0.56, 1.658]) {
        g.put('board', 0, y, 0, 1.213, 0.056, 0.393, ash)
        for (let i = -3; i <= 3; i++) {
          const t = i * 0.154,
            c = i === 0 ? 0x886040 : white
          g.put('tube', t, y + 0.16, 0.014, 0.117, 0.247, 0.117, c)
          g.put('tube', t, y + 0.314, 0.014, 0.068, 0.074, 0.068, ink)
          g.box(t, y + 0.169, 0.075, 0.079, 0.07, 0.01, mint)
        }
      }
    }
    const g = frame(0.764, -3.001, R)
    slab(g, 4.44, 0.695, 1.122, ash)
    for (let i = -2; i <= 2; i++)
      for (const y of [0.298, 0.817]) {
        g.put('board', i * 0.871, y, -0.357, 0.817, 0.439, 0.036, 0xaa825c)
        g.put('board', i * 0.871, y, -0.379, 0.747, 0.372, 0.023, ash)
      }
    orchid(0.76, 1.126, -1.178)
    for (const z of [-2.274, -4.644, -6.101]) {
      put('loop', -0.804, h - 0.281, z, 0.917, 0.917, 1.21, white, 0, R)
      put('light', -0.804, h - 0.28, z, 0.139, 0.026, 0.139, white)
      bounce(-0.804, h - 0.286, z, 0.887)
    }
    for (const x of [-2.639, -0.376, 1.935]) {
      bed(x, -9.464)
      drapes(x - 0.986, -10.069, 2.142, rose, R)
    }
    drapes(-0.211, -11.98, 8.127, 0xd5ad9a)
    desk(3.552, -10.546, 1.621, ash)
    return
  }

  // Accessory cards, wood drawers and the circular mirror at Kaʻiulani.
  function earrings(g, l, rows) {
    g.foot(l, 0.583)
    const count = Math.ceil(l / 0.92)
    g.put('board', 0, 0.905, 0, l, 0.04, 0.613, ash)
    for (let i = 0; i < count; i++) {
      const u = ((i + 0.5) / count - 0.5) * l
      g.put('board', u, 0.752, -0.014, l / count - 0.011, 0.253, 0.564, ash)
      g.box(u, 0.835, 0.277, l / count - 0.012, 0.019, 0.022, walnut)
    }
    for (const side of S)
      for (const t of S) {
        g.put('metal', side * (l / 2 - 0.053), 0.323, t * 0.231, 0.037, 0.646, 0.042, 0xb7b8b6)
        g.put('metal', side * (l / 2 - 0.053), 0.044, 0, 0.037, 0.038, 0.488, 0xb7b8b6)
      }
    g.box(0, 1.633, -0.189, l, 1.374, 0.044, 0xd3c0a6)
    const n = Math.floor(l / 0.192)
    for (let j = 0; j < rows; j++) {
      const y = 1.087 + j * 0.241
      g.put('metal', 0, y + 0.107, -0.104, l, 0.017, 0.129, gold)
      for (let i = 0; i < n; i++) {
        const x = l * ((i + 0.5) / n - 0.5)
        g.box(x, y, -0.057, 0.151, 0.209, 0.015, (i + j) % 4 ? cream : white, -0.038 * Math.sin(i))
        g.box(x, y + 0.073, -0.042, 0.089, 0.012, 0.017, walnut)
        for (const s of S) {
          const u = x + s * 0.034
          g.box(u, y + 0.014, -0.044, 0.011, 0.074, 0.009, gold)
          g.put(
            'oval',
            u,
            y - 0.034,
            -0.033,
            0.034,
            (i + j) % 2 ? 0.048 : 0.071,
            0.024,
            [white, gold, mint, 0x9457ae][(i + j) % 4],
          )
        }
      }
    }
  }
  if (name === 'Kawaii Kawaii') {
    for (const s of S) {
      for (let j = 0; j < 2; j++) earrings(wall(s, -1.982 - j * 2.771), 2.72, 5)
      lights(s * 1.011, B / 2, -B - 0.41)
    }
    for (const side of S)
      for (let i = 0; i < 16; i++) {
        const c = wall(side, -1.048 - i * 0.31, 0.367)
        for (const t of S) {
          c.box(t * 0.064, 0.952, 0.069, 0.109, 0.054, 0.166, white)
          c.put('loop', t * 0.064, 0.981, 0.071, 0.066, 0.066, 0.093, gold, 0, R)
        }
      }
    const g = wall(-1, -2.387, 0.58)
    g.put('tube', 0, 1.747, 0, 0.642, 0.041, 0.642, 0x596779, 0, R)
    g.put('loop', 0, 1.747, 0.041, 0.665, 0.665, 0.699, gold)
    desk(-0.5, B + 1.051, 2.25, white)
    put('logo', 0, 2.099, B + 0.08, 2.151, 0.392, 0.092, white)
    for (let j = 0; j < 4; j++) {
      const tray = frame(-1.388, -1.484 - j * 0.69)
      tray.foot(0.429, 0.64)
      tray.put('board', 0, 0.952, 0, 0.44, 0.034, 0.61, ash)
      for (let i = -2; i <= 2; i++) tray.box(0, 0.986, i * 0.103, 0.366, 0.026, 0.071, white)
    }
    return
  }
  const shades = [0xf1a9b0, 0x68babc, 0xd1b397, white, 0x2c4a6b]
  function dress(g, x, y, v, c, angle = 0) {
    g.put('oval', x, y + 0.145, v, 0.47, 0.257, 0.186, c, 0, 0, angle)
    g.put('aloha', x, y, v, 0.367, 0.368, 0.18, c, 0, 0, angle)
    g.put('printSkirt', x, y - 0.533, v, 0.558, 0.801, 0.314, c, 0, 0, angle)
    g.put('tube', x, y + 0.291, v, 0.019, 0.145, 0.019, gold)
    for (const s of S)
      g.put(
        'aloha',
        x + s * 0.231 * Math.cos(angle),
        y + 0.123,
        v - s * 0.231 * Math.sin(angle),
        0.148,
        0.232,
        0.154,
        c,
        s * 0.32,
        0,
        angle,
      )
  }
  for (let j = 0; j < 3; j++) {
    const g = wall(1, -1.346 - 2.168 * j, 0.474)
    g.foot(2.155, 0.661)
    g.put('board', 0, 2.184, 0, 2.171, 0.08, 0.591, ash)
    g.put('metal', 0, 1.919, 0, 2.17, 0.037, 0.036, gold)
    for (let i = -5; i <= 5; i++)
      dress(g, i * 0.186, 1.594, 0, shades[(j + Math.floor((i + 5) / 3)) % 5], 1.243)
  }
  for (let i = 0; i < 2; i++) {
    const g = wall(-1, -1.897 - i * 1.71, 0.467)
    slab(g, 1.669, 0.897, 0.91, white)
    for (let j = -1; j <= 1; j++) {
      g.put('board', j * 0.534, 0.651, 0.58, 0.495, 0.163, 0.39, ash)
      g.box(j * 0.534, 0.718, 0.653, 0.431, 0.103, 0.219, shades[j + 2])
      g.box(j * 0.534, 0.629, 0.784, 0.139, 0.032, 0.027, gold)
      hat(g, j * 0.517, 0.944, 0.128, j + 2)
    }
  }
  earrings(wall(-1, -5.912), 2.265, 4)
  plant(-1.891, 0.917, -2.398)
  for (let j = 0; j < 2; j++) {
    const g = frame(-0.867, -4.946 - j * 1.62)
    g.foot(1.21, 0.621)
    g.put('metal', 0, 1.938, 0, 1.21, 0.036, 0.04, gold)
    for (const s of S) g.put('metal', s * 0.586, 0.97, 0, 0.031, 1.94, 0.033, gold)
    for (let i = -1; i <= 1; i++) dress(g, i * 0.375, 1.592, 0, shades[(j * 2 + i + 1) % 5])
  }
  box(-0.306, 1.209, B + 0.059, 1.331, 2.415, 0.101, mint)
  put('metal', 0.223, 1.063, B + 0.131, 0.051, 0.213, 0.052, gold)
  box(0, h - 0.021, B / 2, 2.828, 0.042, -B, 0xd5e5ed)
  for (const z of [-0.421, B + 0.45]) box(0, h - 0.126, z, 2.95, 0.228, 0.838, cream)
  for (const s of S) {
    box(s * 1.823, h - 0.118, B / 2, 0.871, 0.224, -B, cream)
    put('light', s * 1.377, h - 0.079, B / 2, 0.081, 0.036, -B, white)
    for (let j = 0; j < 8; j++) put('spot', s * 1.911, h - 0.251, -0.523 - j, 0.165, 0.052, 0.165, white)
  }
  desk(1.275, B + 1.055, 1.588, white)
  put('tube', 0, h - 0.17, -3.228, 0.027, 0.339, 0.028, white)
  put('tube', 0, h - 0.351, -3.228, 0.184, 0.131, 0.184, mint)
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094
    put(
      'oval',
      0.379 * Math.sin(a),
      h - 0.339,
      -3.228 + 0.379 * Math.cos(a),
      0.147,
      0.026,
      0.694,
      mint,
      0,
      0.05,
      a,
    )
  }
}
