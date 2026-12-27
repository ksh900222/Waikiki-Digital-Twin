const wood = 0xc69562,
  pale = 0xfaf4da,
  iron = 0x252329,
  R = Math.PI / 2,
  teal = 0x53bcb4
export const junctionFinishes = {
  'Seoul Tofu House': [0xf1ebdc, 0xf7eddf, 0xaba9a5, 0.39, 1],
  "Luigi's Pizza": [0xeadbc2, 0xf3e4d0, 0x856e5d, 0.55, 1],
  'Secret Spot': [0xdab799, 0x302e30, 0x74503a, 0.47, 0],
  'Dukes Lane Market & Eatery': [0xf3ecdb, 0x282628, 0x9c9587, 0.35, 1],
}
function seoul(f) {
  const { frame, put, box, B, h, W, bounce } = f
  const counter = f.island(1.796, -10.852, -R, 6.92, wood, pale)
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.615
    counter.put('board', x, 0.526, 0.403, 0.604, 0.816, 0.037, 0xddad73)
    counter.put('metal', x + 0.223, 0.772, 0.43, 0.02, 0.146, 0.027, iron)
  }
  counter.put('board', 0, h - 0.457, 0.17, 6.91, 0.905, 0.31, wood)
  counter.box(0, h - 0.479, 0.336, 6.73, 0.333, 0.041, 0x8e2d24)
  counter.put('logo', 0, h - 0.478, 0.367, 2.491, 0.303, 0.028, pale)
  for (let j = -1; j <= 1; j++) counter.box(j * 3.39, 1.565, 0.176, 0.112, 1.219, 0.328, wood)
  const prep = frame(W - 0.375, -10.852, -R)
  prep.foot(6.78, 0.69)
  prep.put('metal', 0, 0.499, 0, 6.74, 0.991, 0.664, 0x8798a5)
  prep.put('light', 0, 2.066, 0, 6.62, 0.024, 0.095, 0xb2e7ff)
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.581
    prep.put('tube', x, 1.083, 0.05, 0.324, 0.16, 0.318, iron)
    prep.put('metal', x, 1.181, 0.05, 0.284, 0.032, 0.295, 0x899999)
    prep.box(x, 1.821, -0.144, 0.56, 0.342, 0.272, 0x9aadb8)
  }
  box(0.93, h - 0.049, -11.493, 0.063, 0.077, 9.011, iron)
  for (let j = 0; j < 9; j++) {
    const z = -7.613 - j * 0.954
    put('tube', 0.93, h - 0.149, z, 0.087, 0.14, 0.087, iron, 0, 0.32)
    put('spot', 0.93, h - 0.219, z, 0.069, 0.018, 0.069, pale)
  }
  for (let j = 0; j < 4; j++) {
    const z = -7.95 - j * 2.315
    for (const x of [-W + 0.928, -1.138]) {
      f.table(x, z, wood, wood, false, 2)
      put('tube', x, 0.89, z, 0.264, 0.151, 0.264, iron)
      put('tube', x, 0.969, z, 0.218, 0.013, 0.218, 0xcb4c27)
      for (let i = 0; i < 3; i++) put('tube', x - 0.318, 0.849, z - 0.173 + i * 0.159, 0.131, 0.06, 0.131, pale)
    }
    f.lamp(-1.895, z, 0.392, 2.292, pale)
    const g = frame(-W + 0.086, z, R)
    g.put('board', 0, 1.61, 0, 0.672, 0.971, 0.047, wood)
    g.box(0, 1.65, 0.031, 0.571, 0.831, 0.017, pale)
    for (let i = -1; i <= 1; i++) g.box(i * 0.116, 1.61, 0.043, 0.048, 0.557 + i * 0.093, 0.008, iron, 0.09 * i)
  }
  for (let j = 0; j < 14; j++) put('board', 1.749 + j * 0.132, 1.51, -14.62, 0.065, 3.02, 0.104, wood)
  f.table(-1.93, B + 1.31, wood, iron, true, 4)
  f.host(2.48, -15.877, 1.54)
}
function luigi(f) {
  const { frame, B, h, W, put, box } = f
  const bench = f.island(0.231, -7.654, 0, 4.923, wood, 0xe2dfcb)
  bench.put('glass', -0.533, 1.281, 0.241, 3.105, 0.475, 0.016, pale)
  for (let i = -1; i <= 1; i++) {
    const u = -0.517 + i * 0.924
    bench.put('metal', u, 1.054, 0, 0.704, 0.022, 0.704, 0xc7b5a7)
    bench.put('tube', u, 1.106, 0, 0.665, 0.077, 0.665, 0xc78735)
    bench.put('tube', u, 1.148, 0, 0.586, 0.022, 0.586, 0xf3c662)
    for (let j = 0; j < 11; j++) {
      const a = j * 2.4,
        r = 0.067 + 0.016 * j
      bench.put(
        'tube',
        u + r * Math.cos(a),
        1.165,
        r * Math.sin(a),
        0.086,
        0.009,
        0.086,
        i === 1 ? 0x6a8731 : 0xba4027,
      )
    }
  }
  f.till(2.083, -7.654)
  const oven = frame(-0.692, B + 0.593)
  oven.foot(2.633, 1.119)
  for (let j = 0; j < 2; j++) {
    const y = 1.016 + j * 0.609
    oven.put('metal', 0, y, 0, 2.628, 0.585, 1.106, 0x8c8882)
    oven.box(0, y, 0.561, 2.29, 0.32, 0.038, iron)
    oven.put('light', 0, y - 0.093, 0.584, 2.184, 0.031, 0.022, 0xff8a2d)
    oven.put('metal', 0, y + 0.159, 0.61, 2.236, 0.037, 0.052, 0xb1a49b)
  }
  oven.box(0, 0.36, 0, 2.55, 0.72, 1, iron)
  for (let i = 0; i < 10; i++) box(1.839, 0.134 + i * 0.136, B + 0.538, 1.31, 0.121, 0.86, 0xdcb786)
  for (const s of [-1, 1]) {
    f.table(s * (W - 0.864), -5.688, wood, iron, false, 2)
    f.lamp(s * (W - 0.864), -5.688, 0.182, 2.115, pale)
    put('menu', s * 1.657, h - 0.562, -8.73, 2.549, 0.738, 0.091, pale)
  }
  f.bounce(0.117, 1.931, -7.3, 0.86)
}
function secret(f) {
  const { frame, put, box, h, B, bounce } = f
  const bar = f.island(-0.185, -5.09, 0, 6.37, iron, 0x272124)
  const mosaic = [0x927569, 0xab5247, 0x8b9985, 0x6b98a2, 0xe2b978, 0xc7ba9a]
  for (let j = 0; j < 11; j++)
    for (let i = 0; i < 37; i++) {
      const x = -3.057 + i * 0.168 + (j % 2) * 0.074
      bar.box(
        x,
        0.158 + j * 0.076,
        0.404,
        0.165,
        0.072,
        0.029,
        mosaic[Math.floor((1 + Math.sin(i * 31.2 + j * 3.71)) * 2.99)],
      )
    }
  f.bottles(-0.152, B + 0.216, 0, 6.337, 4)
  for (let j = 0; j < 9; j++) {
    const x = -2.55 + j * 0.636
    f.chair(x, -4.184, 0, teal, true, true)
    bar.put('glass', x + 0.188, 1.134, 0.186, 0.081, 0.182, 0.081, pale)
  }
  f.till(2.391, -5.046)
  for (let j = 0; j < 22; j++) put('board', 0, h - 0.072, -3.24 - j * 0.174, 7.47, 0.142, 0.079, 0x523927)
  for (const s of [-1, 1]) {
    box(s * 2.671, h - 0.232, -5.188, 0.024, 0.46, 0.024, iron)
    f.table(s * 2.631, -1.932, wood, teal, true, 2)
  }
  box(0, h - 0.423, -5.188, 6.95, 0.076, 0.084, iron)
  for (let i = -4; i <= 4; i++) {
    put('tube', i * 0.717, h - 0.539, -5.188, 0.114, 0.211, 0.116, iron, 0, 0.37)
    put('spot', i * 0.717, h - 0.651, -5.188, 0.105, 0.032, 0.104, i % 2 ? 0xe391ff : 0x86eaff)
  }
  put('logo', 0, h - 0.344, B + 0.212, 2.421, 0.41, 0.042, 0x96e7fd)
  for (const x of [-2.4, -0.1, 2.413]) bounce(x, 1.626, -5.924, 0.839)
}
function market(f) {
  const { frame, put, box, h, W, B, bounce } = f
  const colors = [0xe84d43, 0x559e8b, 0x2862ab, 0xeec153, 0xf3e9d9, 0x97552f]
  function aisle(x, z, len, a, glass, seed) {
    const g = frame(x, z, a),
      high = glass ? 2.31 : 1.562
    g.foot(len, 0.855)
    g.box(0, high / 2, 0, len, high, 0.14, iron)
    const n = Math.floor(len / 0.217)
    for (let i = 0; i <= (glass ? 4 : 3); i++) {
      const y = 0.132 + i * 0.392
      g.put('metal', 0, y, 0, len, 0.05, 0.85, glass ? iron : pale)
      for (let j = 0; j < n; j++) {
        const u = ((j + 0.5) * len) / n - len / 2,
          idx = (seed + i * 3 + Math.floor(j / 3)) % 6
        for (const side of glass ? [1] : [-1, 1]) {
          const ht = 0.22 + 0.008 * ((i * j + seed) % 10)
          g.put(glass ? 'box' : 'stock', u, y + 0.026 + ht / 2, side * 0.251, 0.193, ht, 0.205, colors[idx])
          if (glass) g.box(u, y + 0.15, 0.358, 0.165, 0.051, 0.01, pale)
        }
      }
    }
    if (glass) {
      g.put('glass', 0, 1.142, 0.397, len, 2.211, 0.022, pale)
      g.put('light', 0, 2.243, 0.398, len, 0.066, 0.053, pale)
      for (let j = 0; j < 6; j++) {
        g.box(-len / 2 + (j * len) / 5, 1.157, 0.411, 0.049, 2.28, 0.053, iron)
        if (j) g.put('metal', -len / 2 + (j * len) / 5 - 0.086, 1.134, 0.461, 0.028, 0.536, 0.027, 0xb5b6b7)
      }
    } else {
      for (const s of [-1, 1]) g.box(s * (len / 2 - 0.022), high / 2, 0, 0.041, high, 0.852, pale)
    }
  }
  for (let j = 0; j < 2; j++) {
    const z = -4.43 - j * 5.311
    aisle(-W + 0.518, z, 4.511, R, true, j)
    aisle(W - 0.518, z, 4.511, -R, true, 3 + j)
    for (const s of [-1, 1]) aisle(s * 1.38, z, 3.813, R, false, 3 + s + j)
  }
  aisle(0, B + 0.523, 6.86, 0, true, 3)
  for (let j = 0; j < 6; j++) {
    const z = -1.471 - j * 2.142
    box(0, h - 0.107, z, 2 * W, 0.154, 0.137, iron)
    for (const s of [-1, 1]) {
      const x = s * 2.382
      put('tube', x, h - 0.271, z, 0.031, 0.231, 0.03, iron)
      put('cone', x, h - 0.453, z, 0.431, 0.179, 0.431, pale)
      put('spot', x, h - 0.548, z, 0.418, 0.014, 0.418, pale)
    }
  }
  for (let j = 0; j < 3; j++) box(-2.658 + j * 2.547, h - 0.114, -6.988, 0.214, 0.174, 13.868, 0x737370)
  for (const s of [-1, 1]) box(s * 1.643, h - 0.493, -3.264, 0.031, 0.911, 0.031, iron)
  put('logo', 0, h - 0.613, -3.264, 3.483, 0.661, 0.097, pale)
  const produce = frame(-2.87, -1.394)
  produce.foot(2.053, 0.97)
  for (let i = -1; i <= 1; i++) {
    const x = 0.657 * i
    produce.put('board', x, 0.438, 0, 0.643, 0.85, 0.94, wood)
    for (let j = 0; j < 12; j++)
      produce.put(
        'oval',
        x + ((j % 3) - 1) * 0.171,
        0.872,
        -0.319 + Math.floor(j / 3) * 0.193,
        0.162,
        0.152,
        0.165,
        [0xc74131, 0xee9728, 0x7d9b3d][i + 1],
      )
  }
  f.host(2.72, -1.281, 2.32)
  for (const z of [-3.15, -9.715]) for (const s of [-1, 1]) bounce(s * 2.383, 2.33, z, 0.79)
}
export const junctionPlans = {
  'Seoul Tofu House': seoul,
  "Luigi's Pizza": luigi,
  'Secret Spot': secret,
  'Dukes Lane Market & Eatery': market,
}
