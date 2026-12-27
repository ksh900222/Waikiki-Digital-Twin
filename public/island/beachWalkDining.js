// Waikiki Beach Walk directory, first level 1 and 14. Local coordinates use
// the existing Lewers anchors. Seating counts and counter lengths are estimates.
const cream = 0xfff5df,
  bronze = 0x855e37,
  dark = 0x342223,
  steel = 0x928e82,
  amber = 0xffaa38,
  half = Math.PI / 2
export const walkViews = {
  Taormina: {
    entry: ['커튼 사이로 본 홀', 0, -0.53, -0.07, -0.1],
    case: ['호박색 펜던트와 와인장', -0.64, -3.72, -0.21, -0.064],
    table: ['테라스 식탁', 0.05, -2.78, -2.14, -0.45],
    glass: ['화단과 거리', -0.12, -5.36, 3.07, -0.084],
  },
  'Yard House': {
    entry: ['테라스 입구', 0, -0.47, -0.1, -0.12],
    case: ['바와 생맥주 탭', -1.15, -3.15, 0.45, -0.048],
    screens: ['중앙 기둥과 스크린', -3.68, -4.08, 0.91, -0.014],
    glass: ['난간과 거리', 1.12, -4.07, 3.37, -0.14],
  },
}
function rail(f) {
  // Six courses of shallow waves in a brushed metal frame.
  for (let i = 0; i <= 5; i++) f.box(-2.88 + i * 1.152, 2.813, 1.35, 0.046, 1.14, 0.052, steel)
  f.box(0, 3.386, 1.35, 5.82, 0.077, 0.106, steel)
  for (let j = 0; j < 6; j++)
    for (let i = 0; i < 40; i++) {
      const y = (k) => 2.402 + j * 0.162 + 0.053 * Math.cos((k * Math.PI) / 4)
      f.box(
        -2.808 + i * 0.144,
        (y(i) + y(i + 1)) / 2,
        1.35,
        0.154,
        0.031,
        0.037,
        steel,
        0,
        Math.atan2(y(i + 1) - y(i), 0.144),
        0,
      )
    }
  for (let i = -3; i <= 3; i++) f.block(i * 0.84, 1.35, 0.435)
  for (const x of [-1.42, 1.42]) {
    f.box(x, 2.297, 0.646, 0.471, 0.044, 0.434, dark)
    f.pole(x, 2.769, 0.646, 0.073, 0.943, dark)
    f.box(x, 3.254, 0.646, 0.809, 0.058, 0.587, 0x8d7770)
    for (const s of [-1, 1]) {
      const u = x + s * 0.646
      f.box(u, 2.946, 0.646, 0.428, 0.064, 0.462, dark)
      for (let j = 0; j < 5; j++) f.box(u + s * 0.235, 3.026 + j * 0.079, 0.646, 0.034, 0.055, 0.461, dark)
      for (const a of [-1, 1])
        for (const b of [-1, 1]) f.box(u + a * 0.187, 2.588, 0.646 + b * 0.179, 0.031, 0.692, 0.031, dark)
    }
  }
}
function emblem(c, w, h) {
  c.fillStyle = '#866345'
  c.beginPath()
  c.ellipse(w / 2, h / 2, w * 0.456, h * 0.48, 0, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#272328'
  c.beginPath()
  c.ellipse(w / 2, h / 2, w * 0.426, h * 0.425, 0, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = '#fff6db'
  c.font = 'bold 28px Georgia'
  c.fillText('Yard House', w / 2, h * 0.51)
}
export function walkFront(f, name) {
  const italian = name === 'Taormina',
    edge = italian ? 4.42 : 4.65,
    end = italian ? 5.42 : 5.45
  // Only the fixed sidelights and fanlight reflect. No glass over terrace seating.
  const open = italian ? 2.86 : 3.21
  // Extend the covered paving towards the curb, leaving the crossing clear.
  const rows = italian ? 10 : 8
  f.box(0, 2.224, rows * 0.265, 10.802, 0.068, rows * 0.53, 0x877669)
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < 12; i++) {
      const x = (i - 5.5) * 0.9
      f.box(
        x,
        2.256,
        (j + 0.5) * 0.53,
        0.891,
        0.016,
        0.521,
        [0xb3a492, 0xbeb09e, 0xb7a99a, 0xc1b6a5][(i * 3 + j * j + i * j) % 4],
      )
    }
  for (const side of [-1, 1]) {
    const x = side * 4.856
    f.pole(x, 2.594, 2.836, 0.76, 0.664, 0x755042)
    f.plant(x, 2.906, 2.836, 1.467, 22 + side, true)
    f.block(x, 2.836, 0.428)
  }
  f.room(0, 3.79, 0.026, 2 * edge, 3.11, name, 3, [
    [0, 1.297, 0.077, open * 2, 0.436],
    ...[-1, 1].map((s) => [(s * (edge + open)) / 2, 0, 0.077, edge - open - 0.082, 3.065]),
  ])
  for (const s of [-1, 1]) {
    const x = (s * (end + edge)) / 2
    f.box(x, 3.854, 0.031, end - edge, 3.337, 0.38, 0xc8b499)
    for (let i = 0; i < 7; i++)
      f.box(x, 2.484 + i * 0.483, 0.251, end - edge - 0.026, 0.473, 0.092, i % 2 ? 0xe1caa6 : 0xdac5a7)
    for (const a of [open, edge, (edge + open) / 2]) f.box(a * s, 3.808, 0.15, 0.077, 3.181, 0.154, dark)
    f.box((s * (edge + open)) / 2, 3.116, 0.135, edge - open, 0.075, 0.132, dark)
    f.box(s * open, 3.829, 0.341, 0.208, 3.201, 0.292, bronze)
    f.solid('glow', s * 2.613, 5.425, 1.106, 0.148, 0.067, 0.148, cream)
    f.lamp(s * 2.613, 5.311, 1.106, 4.19)
  }
  f.box(0, 5.086, 0.157, 2 * open, 0.112, 0.226, dark)
  f.box(0, 5.608, 0.815, 2 * end, 0.302, 2.384, italian ? 0x925736 : 0xc1a681)
  f.box(0, 5.644, 2.019, 2 * end, 0.309, 0.064, italian ? dark : 0xe6d7b9)
  if (!italian) {
    f.sign(0, 5.105, 0.456, 2.513, 0.826, emblem, '#272328', '#fffdf1', 'bold SIZE Georgia')
    f.sign(3.22, 3.829, 0.519, 0.498, 0.833, 'MENU', '#ffedcb', '#232333', 'bold SIZE Georgia')
    rail(f)
    return
  }
  f.sign(0, 5.249, 0.433, 2.86, 0.437, 'Taormina', '#432923', '#fff9ef', 'italic SIZE Georgia')
  f.sign(0, 4.936, 0.435, 2.12, 0.19, 'Sicilian Cuisine', '#332522', '#fff5dc', 'italic SIZE Georgia')
  for (const s of [-1, 1]) {
    const x = s * 1.92
    f.box(x, 2.577, 0.486, 2.273, 0.693, 0.582, 0x634124)
    for (let i = 0; i < 6; i++)
      f.plant(x + (i - 2.5) * 0.355, 2.888, 0.472, 0.47 + 0.162 * Math.sin(i * 7), 39 + i, true)
    for (let j = -1; j <= 1; j++) f.block(x + j * 0.768, 0.49, 0.406)
  }
}
function pendant({ box, put, bounce }, x, z) {
  box(x, 2.859, z, 0.021, 0.52, 0.021, bronze)
  put('light', x, 2.363, z, 0.293, 0.399, 0.292, 0xffdb70)
  for (let j = 0; j < 15; j++) {
    const a = (j * Math.PI * 2) / 15
    for (const s of [-1, 1])
      put(
        'oval',
        x + 0.264 * Math.sin(a),
        2.372 + s * 0.112,
        z + 0.264 * Math.cos(a),
        0.089,
        0.412,
        0.066,
        j % 3 === 0 ? 0xf37513 : amber,
        0.354,
        s * 0.324,
        a,
      )
  }
  bounce(x, 2.077, z, 1.3)
}
function taormina(f) {
  const { frame, table, box, put, W, B } = f
  for (const s of [-1, 1]) {
    for (let j = 0; j < 10; j++) {
      const x = s * (2.427 + j * 0.05)
      for (const d of [-1, 1])
        box(
          x - s * (d > 0 ? 0.187 : 0),
          1.209 + d * 0.894,
          -0.174 - 0.028 * (j % 2),
          0.079,
          d > 0 ? 1.92 : 1.705,
          0.094,
          j % 2 ? 0x624034 : dark,
          d * s * 0.211,
        )
    }
    for (const z of [-1.53, -3.979, -6.616])
      table(s * (z === -6.616 ? 3.56 : 1.86), z, cream, cream, false, 2)
    for (let j = 0; j < 6; j++)
      box(s * (W - 0.029), 0.303 + j * 0.484, -5.27, 0.042, 0.475, 10.341, j % 2 ? 0x694130 : 0x956447)
  }
  for (const [x, z] of [
    [0.968, -4.994],
    [-4.827, -4.994],
  ]) {
    frame(x, z).foot(0.611, 0.611)
    put('tube', x, 1.55, z, 0.612, 3.1, 0.612, 0xb48252)
    for (const y of [0.093, 2.973]) put('tube', x, y, z, 0.645, 0.133, 0.645, bronze)
  }
  // Backlit, horizontal wine storage behind tall glazed doors.
  for (let i = 0; i < 4; i++) {
    const g = frame(-4.583 + i * 1.038, B + 0.343)
    g.foot(1.035, 0.624)
    g.box(0, 1.463, 0, 1.029, 2.921, 0.47, dark)
    for (let j = 0; j < 10; j++) {
      const y = 0.261 + j * 0.246
      g.put('metal', 0, y, 0.34, 0.994, 0.022, 0.221, steel)
      for (let k = -2; k <= 2; k++) {
        const x = k * 0.182
        g.put('tube', x, y + 0.102, 0.299, 0.131, 0.241, 0.131, (j + i) % 3 ? 0x25382c : 0x59382d, 0, half)
        g.put('tube', x, y + 0.102, 0.435, 0.064, 0.062, 0.064, k % 2 ? bronze : 0xa33326, 0, half)
      }
    }
    g.put('glass', 0, 1.476, 0.491, 0.991, 2.738, 0.018, cream)
    g.put('light', -0.49, 1.47, 0.454, 0.016, 2.729, 0.022, 0xffd696)
  }
  for (const x of [-2.73, -0.36]) pendant(f, x, -7.03)
  // A little table lighting picks up the rim of the stemware at night.
  for (const side of [-1, 1])
    for (const z of [-1.53, -3.979, -6.616]) {
      const x = side * (z === -6.616 ? 3.56 : 1.86)
      put('tube', x - 0.129, 0.849, z, 0.097, 0.093, 0.097, bronze)
      put('light', x - 0.129, 0.898, z, 0.079, 0.012, 0.079, amber)
      for (const sign of [-1, 1]) {
        const u = x + sign * 0.266
        put('loop', u, 0.995, z + 0.154, 0.073, 0.073, 0.032, cream, 0, half)
        put('tube', u, 0.808, z + 0.154, 0.076, 0.009, 0.076, steel)
        for (let j = 0; j < 3; j++)
          put('metal', u + sign * 0.018 * j, 0.809, z - 0.275, 0.009, 0.011, 0.154, steel)
      }
    }
  f.island(2.281, -8.67, 0, 4.906, dark, cream)
  f.bottles(2.464, B + 0.379, 0, 4.74, 2)
  f.planter(-4.42, -1.194)
  f.planter(4.42, -1.194)
}
function game(g) {
  g.box(0, 0, 0, 1.161, 0.687, 0.074, 0x151516)
  // Small field and score strip built out of geometry, no video texture.
  for (let i = 0; i < 8; i++)
    g.box(-0.474 + i * 0.135, 0, 0.044, 0.135, 0.617, 0.014, i % 2 ? 0x327369 : 0x448578)
  g.put('loop', 0, 0, 0.054, 0.224, 0.224, 0.081, cream)
  g.box(0, 0, 0.055, 0.012, 0.61, 0.015, cream)
  for (let i = -4; i <= 4; i++)
    g.box(i * 0.091, 0.177 * Math.sin(i * 3.75), 0.065, 0.026, 0.042, 0.01, i % 2 ? cream : 0x24296c)
  g.put('light', 0, -0.237, 0.067, 0.947, 0.046, 0.01, 0x8ccaff)
}
function yard(f) {
  const { box, put, bar, taps, frame, table, B, W } = f
  const black = 0x242126
  for (const s of [-1, 1]) {
    table(s * 2.166, -1.575, 0x9e7e64, black, false, 2, half)
    f.booth(s * (W - 0.395), -7.46, -s * half, 9.031, 0x54322a, 5, black)
  }
  bar(0.27, -5.426, 0, 5.56, black, 0xb77f51, dark)
  bar(2.636, -8.481, half, 5.093, black, 0xb77f51, dark)
  for (let i = -2; i <= 2; i++) taps(0.271 + i * 1.027, -5.694)
  for (let j = 0; j < 4; j++) taps(2.354, -7.436 - j * 1.02, half)
  for (let i = -2; i <= 2; i++) {
    const x = 0.271 + i * 1.027
    put('metal', x, 1.052, -5.525, 0.712, 0.024, 0.217, steel)
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 0.143
      put(
        'tube',
        u,
        1.563,
        -5.622,
        0.057,
        0.111,
        0.057,
        [0x823f1a, 0x374344, bronze, 0x223436, 0x633323][j + 2],
      )
      put('tube', u, 1.527, -5.621, 0.061, 0.019, 0.061, cream)
    }
    for (let j = 0; j < 2; j++) {
      const u = x + (j - 0.5) * 0.312
      put('glass', u, 1.163, -5.219, 0.104, 0.238, 0.102, cream)
      put('tube', u, 1.135, -5.219, 0.087, 0.176, 0.087, i % 2 ? 0xbe7023 : 0xd9a349)
      put('tube', u, 1.232, -5.219, 0.091, 0.021, 0.091, cream)
    }
  }
  f.bottles(0.227, B + 0.479, 0, 6.04, 3)
  for (const x of [-1.982, 2.447]) {
    frame(x, -6.541).foot(0.538, 0.535)
    box(x, 1.556, -6.541, 0.54, 3.111, 0.539, 0x664032)
    for (const a of [-0.563, 0.563]) {
      const g = frame(x + Math.sin(a) * 0.58, -6.541 + Math.cos(a) * 0.58, a)
      game({
        box: (u, y, ...rest) => g.box(u, 2.151 + y, ...rest),
        put: (kind, u, y, ...rest) => g.put(kind, u, 2.151 + y, ...rest),
      })
    }
  }
  for (let i = 0; i < 6; i++) {
    const x = -4.667 + i * 0.179
    put('metal', x, 2.871, -8.548, 0.118, 8.489, 0.118, steel, 0, half)
    put('metal', x + 0.419, 2.871, -3.879, 0.118, 1.244, 0.118, steel, 0, half, 0.7854)
    put('metal', x + 0.842, 2.871, -1.737, 0.118, 3.424, 0.118, steel, 0, half)
  }
  for (let i = 0; i < 6; i++) box(0, 2.996, -1.338 - i * 2.023, 13.363, 0.147, 0.097, black)
  for (const z of [-5.45, -8.66]) {
    box(0.36, 2.748, z, 6.177, 0.264, 0.536, 0x573225)
    put('light', 0.36, 2.608, z, 5.986, 0.026, 0.068, 0xffbb67)
    f.bounce(0.36, 2.454, z, 1.57)
  }
}
export const walkPlans = { Taormina: taormina, 'Yard House': yard }
