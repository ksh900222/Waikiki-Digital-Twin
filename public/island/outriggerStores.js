// Store references: resort directory and landlord plan p.6, Florence Waikiki
// and Hawaii Swim Collective flagship galleries, Kai Aloha street photographs.
// The backs of the stores and display counts are estimates.
export const resortViews = {
  'Nā Hōkū': {
    entry: ['목걸이와 보석장', 0, -0.44, 0, -0.12],
    glass: ['곡선 유리장', -0.51, -2.44, -1.63, -0.33],
  },
  'SoHa Living': {
    entry: ['생활용품과 진열대', 0, -0.47, -0.13, -0.14],
    glass: ['입구와 쇼윈도', -0.91, -2.47, 3.14, -0.11],
  },
  'Florence Marine X': {
    entry: ['전시 탁자와 파도 벽화', 0, -0.43, 0, -0.12],
    display: ['모자와 티셔츠', -1.38, -3.05, -1.62, -0.46],
    wave: ['파도와 카운터', -1.03, -8.68, -0.23, -0.036],
    glass: ['유리 출입구', 1.524, -2.97, 3.13, -0.12],
  },
  'Kai Aloha Supply': {
    entry: ['입구와 선물 매대', 3.77, -0.396, 0, -0.15],
    aisle: ['의류 통로', 2.28, -6.36, -0.19, -0.11],
    rear: ['안쪽으로 넓어지는 홀', 3.181, -18.43, 0.64, -0.096],
    glass: ['창가 진열', 2.49, -1.81, 3.27, -0.21],
  },
  'Hawaii Swim Collective': {
    entry: ['원형 전시 탁자', 0, -0.42, 0, -0.19],
    rack: ['수영복 진열벽', 0.36, -4.79, -0.24, -0.137],
    glass: ['액세서리와 입구', -1.21, -2.97, 2.22, -0.294],
  },
}
export const resortFinishes = {
  'Kai Aloha Supply': [0x8b6248, 0x422d23, 0x744833, 0.69, 3],
  'Florence Marine X': [0xecebe6, 0xf4f3f0, 0xbbaa97, 0.32, 0],
  'Hawaii Swim Collective': [0xf6efe0, 0xfff8ea, 0xb79b72, 0.46, 0],
}
const sides = [-1, 1],
  R = Math.PI / 2,
  oak = 0xad754c,
  black = 0x212224,
  ivory = 0xfff4e0
function table(g, width, shade) {
  g.foot(width, 0.89)
  for (const s of sides)
    for (const t of sides) g.put('metal', s * (width / 2 - 0.062), 0.437, t * 0.372, 0.048, 0.873, 0.046, shade)
  for (const y of [0.216, 0.858]) g.put('board', 0, y, 0, width, 0.063, 0.873, shade === black ? oak : shade)
}
function stock(g, x, z, c, count) {
  for (let j = 0; j < count; j++) {
    const y = 0.913 + j * 0.054
    g.put('aloha', x, y, z, 0.38, 0.053, 0.358, c, 0, 0, 0.023 * Math.sin(2 * j))
    g.put('oval', x, y, z + 0.173, 0.38, 0.054, 0.039, c)
  }
}
function cap(g, x, y, z, c) {
  g.put('oval', x, y + 0.05, z, 0.267, 0.21, 0.246, c)
  g.put('oval', x, y, z + 0.102, 0.253, 0.022, 0.201, c)
  g.box(x, y + 0.064, z + 0.118, 0.076, 0.036, 0.009, ivory)
}
function marine({ frame, rail, wall, h, lights, desk, bounce }) {
  const { put, box } = frame()
  for (const s of sides) {
    lights(s * 1.51, -7.65, 14.44)
    for (let j = 0; j < 3; j++) rail(wall(s, -2.19 - 3.12 * j, 0.363), 2.783)
    for (let j = 0; j < 7; j++) box(s * 1.86, h - 0.047, -1.27 - 2.26 * j, 1.59, 0.095, 0.087, ivory)
    for (let i = 0; i < 2; i++) {
      const g = wall(s, -10.644 - i * 3.014, 0.37)
      g.foot(2.818, 0.591)
      for (const y of [0.63, 1.046, 1.469, 1.902]) {
        g.box(0, y, 0, 2.818, 0.041, 0.485, ivory)
        for (let j = -3; j <= 3; j++) cap(g, j * 0.376, y + 0.072, 0, j % 2 ? black : 0xc29b5a)
      }
    }
    const x = s * 1.579
    box(x, 1.48, -11.79, 2.078, 2.96, 0.176, ivory)
    put('surf', x, 1.71, -11.687, 1.968, 2.042, 0.033, ivory)
  }
  put('logo', 1.578, 1.812, -11.638, 1.71, 0.357, 0.036, ivory)
  desk(1.564, -10.568, 1.75, ivory)
  for (let i = 0; i < 2; i++) {
    const z = -3.164 - i * 3.14,
      g = frame(0, z)
    table(g, 1.83, black)
    for (const s of sides)
      for (let j = -1; j <= 1; j++) {
        const col = [0x213745, 0xcca342, 0xeee6cc, 0x30302f][i + j + 1]
        if ((j + i) % 2) stock(g, j * 0.563, 0.203 * s, col, 3 + i)
        else cap(g, j * 0.563, 0.946, 0.181 * s, col)
        cap(g, j * 0.56, 0.308, 0.177 * s, col)
      }
    bounce(0, 2.42, z, 0.95)
    put('tube', 0, 2.645, z, 0.102, 0.701, 0.101, black)
    put('tube', 0, 2.351, z, 0.345, 0.119, 0.345, black)
    put('spot', 0, 2.284, z, 0.259, 0.038, 0.259, ivory)
    for (let j = 0; j < 4; j++) {
      const a = j * R
      box(0.547 * Math.sin(a), 2.773, z + 0.547 * Math.cos(a), 0.129, 0.026, 0.985, 0x817466, 0, 0, a)
    }
  }
  box(0, 1.473, -16.823, 1.67, 2.905, 0.117, 0x716252)
}
function supply({ frame, B, h, rail, desk, hat, bounce }) {
  // L103 covers about 205 m². The front stem has an off-axis entrance.
  // It opens around the chamfer behind L102 into the wide rear room.
  const { put, box } = frame()
  // Timber rafters run across the narrow entrance aisle.
  for (let i = 0; i < 9; i++) {
    const z = -1.28 - i * 1.97
    box(3.77, h - 0.073, z, 5.6, 0.147, 0.129, 0x392622)
    for (const side of sides) put('spot', 3.77 + side * 1.21, h - 0.16, z, 0.123, 0.04, 0.128, ivory)
  }
  const stem = frame(-2.8, -8.85)
  stem.foot(7.54, 17.7)
  stem.put('lining', 0, h / 2, 0, 7.54, h, 17.7, 0x996849)
  const left = frame(-4.72, -18.49)
  left.foot(3.7, 1.58)
  left.box(0, h / 2, 0, 3.7, h, 1.58, 0x996849)
  const a = Math.atan2(1.58, 3.84)
  const bevel = frame(-0.95, -18.49, -a)
  bevel.put('board', 0, h / 2, 0, Math.hypot(3.84, 1.58), h, 0.088, oak)
  // Narrow collision strips follow the bevel instead of blocking the whole corner.
  for (let j = 0; j < 16; j++) {
    const length = 3.84 * (1 - (j + 0.5) / 16)
    frame(-2.87 + length / 2, -17.7 - ((j + 0.5) * 1.58) / 16).foot(length, 0.101)
  }
  for (const s of sides) {
    for (let i = 0; i < 5; i++) {
      const z = -1.995 - 3.32 * i
      rail(frame(3.77 + s * 2.416, z, -s * R), 2.986)
      put('light', 3.77 + s * 1.667, h - 0.087, z, 0.059, 0.044, 1.262, ivory)
    }
    for (let j = 0; j < 2; j++) rail(frame(s * 6.12, -21.126 - j * 3.76, -s * R), 3.401)
    rail(frame(s * 3.742, B + 0.447), 4.806)
    for (let j = -1; j <= 1; j++) rail(frame(s * 3.62, -22.592 + j * 1.85, -s * R), 1.743)
  }
  for (const [x, z] of [
    [3.77, -2.716],
    [3.77, -7.15],
    [3.77, -12.82],
    [0, -21.28],
  ]) {
    const g = frame(x, z)
    table(g, 1.68, ivory)
    for (let i = 0; i < 5; i++) {
      const u = (i - 2) * 0.308
      const tone = [0x395370, 0x41877c, 0x9aafbd, 0xc48c60, 0x253c4e][i]
      g.put('tube', u, 0.456, 0.125, 0.173, 0.399, 0.171, tone)
      g.put('tube', u, 0.668, 0.125, 0.151, 0.033, 0.151, black)
      g.put('tube', u, 1.041, 0.127, 0.153, 0.301, 0.154, tone)
      g.put('tube', u, 1.208, 0.127, 0.157, 0.038, 0.157, black)
      g.box(u, 1.047, 0.204, 0.073, 0.077, 0.007, ivory)
      if (i % 2 === 0) hat(g, u, 0.938, -0.201, i + 1)
    }
    bounce(x, h - 0.334, z, 1.05)
  }
  desk(-0.587, -25, 2.994, oak)
  put('logo', -0.568, 2.082, B + 0.118, 2.912, 0.511, 0.019, ivory)
}
function swim({ frame, desk, B, h, hat, bounce, wall, rail }) {
  const { put, box } = frame()
  const g = frame(0, -2.364)
  g.foot(1.604, 1.604)
  g.put('tube', 0, 0.403, 0, 0.208, 0.807, 0.208, ivory)
  g.put('tube', 0, 0.842, 0, 1.613, 0.076, 1.613, ivory)
  g.put('oval', 0, 1.173, 0, 0.358, 0.549, 0.228, ivory)
  g.put('oval', 0, 1.462, 0, 0.417, 0.374, 0.242, ivory)
  g.put('oval', 0, 1.076, 0, 0.407, 0.277, 0.254, ivory)
  for (const side of sides) {
    g.put('oval', side * 0.091, 1.44, 0.062, 0.236, 0.17, 0.195, 0x3445ab, side * 0.173)
    g.put('ring', side * 0.132, 1.524, 0, 0.025, 0.205, 0.229, 0x3042a1, 0, R, R)
    g.put('oval', side * 0.119, 1.098, 0, 0.197, 0.131, 0.225, 0x30429d, side * 0.3)
  }
  g.put('oval', 0, 1.058, 0, 0.313, 0.186, 0.269, 0x3445ab)
  g.put('tube', 0, 1.668, 0, 0.129, 0.19, 0.129, ivory)
  hat(g, 0, 1.751, 0, 0)
  for (let j = 0; j < 10; j++) {
    const a = (j * Math.PI) / 5,
      x = 0.616 * Math.cos(a),
      z = 0.616 * Math.sin(a)
    if (j % 2 === 0) g.put('ring', x, 0.913, z, 0.152, 0.135, 0.101, 0xe4ab63, 0, R)
    else g.put('glass', x, 0.994, z, 0.112, 0.212, 0.104, 0xf3e4b1)
  }
  for (let j = 0; j < 19; j++) box(0, 0.371 + j * 0.11, B + 0.097, 4.401, 0.081, 0.067, 0xeee4db)
  put('logo', 0, 2.49, B + 0.103, 3.716, 0.364, 0.054, ivory)
  for (let j = -4; j <= 4; j++) {
    const x = j * 0.432,
      c = [0xde3873, 0xff8187, 0x8551ad, 0x335581][(j + 4) % 4]
    for (const y of [1.09, 1.863]) {
      box(x, y, B + 0.196, 0.381, 0.02, 0.042, 0xc3a580)
      for (const s of sides) put('oval', x + s * 0.079, y - 0.095, B + 0.207, 0.163, 0.149, 0.099, c, s * 0.28)
      put('fabric', x, y - 0.311, B + 0.209, 0.257, 0.145, 0.077, c)
    }
  }
  desk(-1.091, -5.876, 1.918, ivory)
  rail(wall(1, -4.439, 0.366), 3.731)
  const bags = wall(-1, -2.418, 0.394)
  bags.foot(2.82, 0.59)
  for (const y of [0.296, 1.021, 1.786]) {
    bags.put('board', 0, y, 0, 2.82, 0.036, 0.602, oak)
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.539
      bags.put('aloha', x, y + 0.209, 0, 0.435, 0.381, 0.233, [0xc16342, 0x267768, 0xb92a59, 0xd8ad67, 0x206aba][i + 2])
      bags.put('ring', x, y + 0.407, 0.081, 0.209, 0.202, 0.028, oak)
    }
  }
  for (const s of sides)
    for (let i = 0; i < 3; i++) put('light', s * 1.11, h - 0.049, -1.38 - i * 2.31, 0.982, 0.036, 0.723, ivory)
  bounce(0, h - 0.166, -2.37, 0.86)
}
export const resortPlans = {
  'Kai Aloha Supply': supply,
  'Florence Marine X': marine,
  'Hawaii Swim Collective': swim,
}
