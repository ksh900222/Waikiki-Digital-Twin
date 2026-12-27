// OSM 1017089015. The joint between the two street bays is 5.325 m
// left of the unit 9 anchor. The storefront proportions come from the
// Merchant View 360 day/night views, not a measured lease plan.
export const uplift = 'Island Uplift',
  nene = 'Cafe Nene'
const black = 0x191921,
  teal = 0x284447,
  wall = 0xeae0b9,
  white = 0xfbf7ee,
  metal = 0xa5a6a7,
  half = Math.PI / 2
export const upliftViews = {
  entry: ['9호 출입구', 1.33, -0.392, -0.57, -0.17],
  case: ['계산대와 유리 진열장', -0.73, -1.33, 0.66, -0.19],
  fridge: ['냉장고와 선반', -0.39, -2.15, -1.52, -0.08],
  corner: ['옆 창과 출입문', -0.68, -2.042, 1.982, -0.036],
  glass: ['거리 쪽 유리창', 0.66, -2.12, -2.79, -0.08],
}
export const neneViews = {
  entry: ['카페 네네 입구', -0.45, -0.45, 0.19, -0.154],
  case: ['곡면 카운터', -1.35, -1.38, 0.93, -0.34],
  glass: ['보도 쪽 유리문', 0.82, -2.05, -2.8, -0.14],
}
function lanai(f, start, end, z) {
  const mid = (start + end) / 2,
    span = end - start
  f.box(mid, 5.7, z / 2, span, 0.48, z, wall)
  f.box(mid, 5.99, z, span, 0.133, 0.139, wall)
  for (const y of [6.09, 7.04]) f.box(mid, y, z, span, 0.043, 0.046, teal)
  const count = Math.ceil(span / 0.85)
  for (let j = 0; j < count; j++) {
    const x = start + ((j + 0.5) * span) / count
    f.pole(x, 5.38, z - 0.133, 0.034, 0.167, black)
    f.solid('ball', x, 5.289, z - 0.133, 0.079, 0.083, 0.079, 0xfff5c9)
    f.solid('glow', x, 5.29, z - 0.133, 0.077, 0.092, 0.077, 0xfff5cb)
    if (j % 3 === 1) f.lamp(x, 5.28, z - 0.133, 4.6)
    const a = 0.119 * Math.cos(j * 2.1),
      y = 6.817 + 0.09 * Math.sin(j * 3.6)
    f.beam([x - a, 6.09, z], [x + a, y, z], 0.049, teal)
    for (const s of [-1, 1])
      for (let k = 0; k < 3; k++) {
        const dx = s * (0.103 + 0.063 * k)
        f.solid(
          'orb',
          x + a + dx * 0.76,
          y + 0.129 - k * 0.108,
          z,
          0.103,
          0.386,
          0.04,
          teal,
          0,
          -s * (0.74 + k * 0.65),
        )
      }
  }
}
function frames(f, edges) {
  for (const x of edges) f.box(x, 3.79, 0.095, 0.078, 3.11, 0.106, black)
  for (const y of [2.29, 5.126]) f.box(0, y, 0.095, edges.at(-1) * 2, 0.1, 0.11, black)
  f.box(0, 5.26, 0.095, edges.at(-1) * 2, 0.178, 0.12, black)
}
function gate(f, x, w, z) {
  f.box(x, 3.855, z, w, 3.26, 0.12, 0x2e2c2e)
  for (let i = 0; i < w / 0.144; i++)
    f.box(x - w / 2 + i * 0.144, 3.848, z + 0.08, 0.029, 3.243, 0.036, black)
  for (const y of [2.46, 5.07]) f.box(x, y, z + 0.09, w, 0.066, 0.043, black)
}
export function corner209(f) {
  const g = f.sub(2.84, 3.05),
    side = g.sub(2.27, -1.24, half)
  g.room(
    0,
    3.79,
    0,
    4.54,
    3.11,
    uplift,
    0,
    [-1.695, -0.555, 0.585, 1.72].map((x) => [x, -0.087, 0.074, 1.046, 2.74]),
  )
  side.room(
    0,
    3.79,
    0,
    2.48,
    3.11,
    { main: uplift, returnOrigin: { x: 2.27, z: -1.24 } },
    0,
    [-0.826, 0, 0.826].map((x) => [x, -0.087, 0.074, 0.747, 2.74]),
  )
  frames(g, [-2.24, -1.125, 0.015, 1.155, 2.24])
  frames(side, [-1.211, -0.413, 0.413, 1.211])
  for (const y of [2.48, 4.99]) g.box(1.7, y, 0.11, 1.08, 0.313, 0.138, black)
  g.box(1.26, 3.405, 0.182, 0.026, 0.428, 0.069, metal)
  g.sign(1.687, 5.372, 0.176, 1.055, 0.179, '209  ·  9', '#292626', '#ebd9ac', 'bold SIZE Arial')
  side.sign(0, 4.034, 0.148, 0.789, 0.199, 'ISLAND UPLIFT', '#252c2b', '#f7fff7', 'bold SIZE Arial')
  f.box(0.476, 3.84, 1.7, 0.18, 3.26, 2.847, wall)
  f.box(-2.48, 3.84, 0.269, 5.694, 3.26, 0.178, wall)
  for (const x of [-4.46, -2.37, -0.59]) {
    f.box(x, 3.701, 0.378, 1.02, 2.92, 0.078, black)
    f.box(x, 4.162, 0.421, 0.84, 1.74, 0.037, 0x314042)
    f.box(x + 0.337, 3.34, 0.47, 0.08, 0.05, 0.07, metal)
  }
  gate(f, 7.1, 3.95, 0.661)
  // The corner extends beyond the OSM wall. Keep walkers outside both panes.
  for (let i = 0; i <= 8; i++) for (let j = 0; j <= 5; j++) g.block(-2.19 + i * 0.55, -0.09 - j * 0.55, 0.45)
  for (const [face, edges] of [
    [g, [-2.16, -1.05, 0.089, 1.084]],
    [side, [-1.148, -0.352, 0.47, 1.151]],
  ]) {
    for (const x of edges) face.solid('glow', x, 3.708, 0.153, 0.031, 2.735, 0.016, 0xfff5ff)
    const width = edges.at(-1) - edges[0]
    for (const y of [2.351, 5.063])
      face.solid('glow', edges[0] + width / 2, y, 0.153, width, 0.031, 0.016, 0xfff5ff)
  }
  for (const x of [-1.701, 0.592, 1.685]) {
    for (let i = -2; i <= 2; i++)
      g.solid(
        'orb',
        x + 0.084 * i,
        4.182 - 0.037 * Math.abs(i),
        0.169,
        0.069,
        0.426,
        0.022,
        0xdee1cf,
        0,
        -i * 0.499,
      )
    g.box(x, 3.902, 0.169, 0.015, 0.163, 0.019, 0xdee1cf)
  }
  for (const x of [5.41, 6.09]) f.pole(x, 2.603, 1.193, 0.313, 0.742, 0x774d39)
  for (const x of [5.41, 6.09]) f.plant(x, 2.953, 1.193, 1.374, x, true)
  lanai(f, -5.325, 8.14, 3.788)
  const end = f.sub(8.14, 3.788, half)
  lanai(end, 0, 3.24, 0.23)
  for (let i = 0; i < 4; i++) f.plant(5.1 + i * 0.831, 5.993, 3.12, 1.67, i + 32, true)
  f.box(1.32, 2.21, 2.255, 13.29, 0.081, 4.515, 0x978979)
}
export function cafe209(f) {
  const g = f.sub(-0.35, 0.464)
  g.room(
    0,
    3.79,
    0,
    3.42,
    3.11,
    nene,
    3,
    [-1.337, -0.541, 0.518, 1.331].map((x, i) => [
      x,
      -0.233,
      0.074,
      i === 0 || i === 3 ? 0.635 : 0.921,
      2.57,
    ]),
  )
  frames(g, [-1.686, -1.023, 0, 1.023, 1.686])
  for (const x of [-0.095, 0.095]) g.box(x, 3.364, 0.182, 0.035, 0.38, 0.081, black)
  g.box(0, 4.911, 0.134, 3.458, 0.514, 0.117, wall)
  g.box(0, 5.054, 0.215, 3.22, 0.432, 0.109, 0x533632)
  g.sign(0, 5.055, 0.279, 3.131, 0.377, 'C A F E  ·  N E N E', '#492e2a', '#ffc28f', 'bold SIZE Arial')
  for (const s of [-1, 1]) {
    const edge = -0.35 + 1.71 * s,
      w = 5.325 - s * edge
    f.box(edge + (s * w) / 2, 3.837, 0.315, w, 3.24, 0.283, wall)
  }
  gate(f, -4.628, 1.33, 0.541)
  for (const x of [2.38, 3.74, 4.77]) f.box(x, 3.7, 0.483, 0.944, 2.92, 0.09, black)
  f.box(-2.367, 2.847, 1.422, 0.68, 1.159, 0.066, 0xaa6c44, 0.141)
  f.box(-2.367, 2.811, 1.546, 0.681, 1.129, 0.061, 0x966541, -0.141)
  f.sign(-2.367, 3.135, 1.579, 0.59, 0.219, 'C A F E   N E N E', '#fff8eb', '#62402f', 'bold SIZE Arial')
  f.sign(-2.367, 2.904, 1.613, 0.594, 0.24, 'Welcome', '#292832', '#fff6dc', 'italic SIZE Georgia')
  f.sign(-2.367, 2.689, 1.651, 0.594, 0.231, 'Come in  →', '#292832', '#fff6dc', 'italic SIZE Georgia')
  f.block(-2.367, 1.53, 0.44)
  f.plant(-2.883, 2.26, 0.801, 1.52, 30, true)
  lanai(f, -5.325, 5.325, 1.84)
}
export function upliftAtlas(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillStyle = '#c2e2de'
  c.fillRect(0, 0, 512, 96)
  const oval = (x, y, w, h, a, col) => {
    c.fillStyle = col
    c.beginPath()
    c.ellipse(x, y, w, h, a, 0, Math.PI * 2)
    c.fill()
  }
  for (let i = 0; i < 14; i++)
    oval(i * 42, 98, 54, 14 + 7 * Math.sin(i), -0.12, i % 2 ? '#78a754' : '#588446')
  for (let i = -2; i <= 2; i++) oval(53 + i * 10, 33, 6, 29, -0.54 * i, '#438049')
  oval(53, 67, 24, 25, -0.34, '#edaf41')
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) oval(37 + i * 10, 52 + j * 10, 3, 2, 0.7, '#ae6a34')
  c.fillStyle = '#674935'
  c.fillRect(449, 32, 6, 52)
  for (let i = -3; i <= 3; i++) oval(452 + i * 11, 32 + i * i, 6, 33, -0.54 * i, '#3a7548')
  c.font = 'bold 37px Georgia'
  c.fillStyle = '#2f6759'
  c.fillText('ISLAND', 188, 33, 158)
  c.font = 'italic bold 43px Georgia'
  c.fillStyle = '#a03e37'
  c.fillText('Uplift', 339, 45, 148)
  c.font = '20px Arial'
  c.fillText('HONOLULU   •   HAWAII', 256, 73)
  c.fillStyle = '#edf4ff'
  c.fillRect(0, 96, 512, 160)
  c.fillStyle = '#347080'
  c.font = 'bold 36px Arial'
  c.fillText('SMASH HERE', 256, 151)
  c.fillText('FRUIT CHEWS!', 256, 198)
}
export function furnish209({ frame, h, W, till }) {
  const { box, put } = frame()
  box(W + 0.046, h / 2, -4.2, 0.092, h, 3.44, 0x262429)
  for (const z of [-0.042, -0.827, -1.654, -2.444]) box(W - 0.022, h / 2, z, 0.062, h, 0.058, black)
  for (const x of [-1.125, 0.015, 1.155]) box(x, h / 2, -0.02, 0.057, h, 0.069, black)
  const display = frame(0.822, -2.907, 0)
  display.foot(2.77, 0.908)
  display.put('board', 0, 0.482, 0, 2.77, 0.961, 0.892, 0x997967)
  display.box(0, 1.011, 0, 2.824, 0.084, 0.934, white)
  display.put('logo', 0, 0.54, 0.456, 2.531, 0.689, 0.022, white)
  till(1.436, -2.98)
  const colors = [0x914831, 0x3e8065, 0x8e468e, 0xeb8b3e, 0x1e657f, 0xb1ca73]
  function packs(g, n, y, z, dx, seed) {
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * dx,
        c = colors[(i + seed) % 6]
      const height = 0.169 + 0.033 * Math.cos(i * 4 + seed)
      if (seed % 4 === 2) {
        g.put('tube', x, y - 0.023, z, 0.093, 0.148, 0.093, c)
        g.put('tube', x, y + 0.055, z, 0.09, 0.026, 0.09, black)
      } else
        g.put(
          'retailPack',
          x,
          y + height * 0.5 - 0.1,
          z,
          dx * 0.864,
          height,
          0.09,
          c,
          0,
          0,
          0.079 * Math.sin(i),
        )
    }
  }
  const tower = frame(0.01, -2.803, 0)
  for (let i = 0; i < 3; i++) {
    tower.put('glass', 0, 1.103 + i * 0.297, 0, 0.69, 0.02, 0.482, white)
    packs(tower, 5, 1.218 + i * 0.297, 0, 0.129, i)
  }
  for (const x of [-0.34, 0.34]) tower.put('glass', x, 1.526, 0, 0.018, 0.938, 0.491, white)
  tower.put('glass', 0, 1.526, 0.24, 0.688, 0.927, 0.015, white)
  tower.box(0, 2.01, 0, 0.738, 0.073, 0.509, white)
  const rack = frame(1.682, -2.644, 0)
  for (let j = 0; j < 3; j++) {
    rack.box(0, 1.08 + j * 0.194, -j * 0.127, 0.86, 0.073, 0.17, black)
    packs(rack, 6, 1.217 + j * 0.194, -j * 0.127, 0.123, 3 + j)
  }
  const fridge = frame(-1.825, -0.726, half)
  fridge.foot(1.12, 0.861)
  fridge.box(0, 1.117, 0, 1.12, 2.224, 0.806, metal)
  fridge.box(0, 1.111, 0.397, 1.019, 1.787, 0.053, 0x262c32)
  fridge.put('glass', 0, 1.106, 0.504, 0.977, 1.723, 0.024, white)
  for (let i = 0; i < 6; i++) {
    const y = 0.276 + i * 0.276
    fridge.box(0, y, 0.447, 1, 0.032, 0.134, white)
    for (let k = 0; k < 8; k++) {
      const x = (k - 3.5) * 0.119
      fridge.put('tube', x, y + 0.115, 0.463, 0.083, 0.196, 0.083, colors[(i + (k % 2)) % 6])
      fridge.put('tube', x, y + 0.215, 0.463, 0.055, 0.023, 0.055, metal)
    }
  }
  for (let j = 0; j < 3; j++) {
    const g = frame(-2.005, -2.03 - j * 1.37, half)
    g.foot(1.324, 0.49)
    for (const x of [-0.636, 0.636]) g.box(x, 1.081, 0, 0.042, 2.153, 0.45, metal)
    for (let i = 0; i < 5; i++) {
      const y = 0.243 + i * 0.398
      g.box(0, y, 0, 1.27, 0.034, 0.423, 0x877563)
      g.put('light', 0, y + 0.36, 0.195, 1.24, 0.022, 0.018, white)
      packs(g, 8, y + 0.122, 0.068, 0.147, j + i)
    }
  }
  put('menu', 2.19, 2.348, -3.85, 2.03, 0.532, 0.052, white, 0, 0, -half)
  box(0, 1.71, -5.815, 1.38, 1.38, 0.062, 0xb5b4a3)
  put('tube', 0, 1.71, -5.754, 0.978, 0.038, 0.978, 0x357859, 0, half)
  put('tube', 2.196, 1.623, -4.67, 1.01, 0.058, 1.01, 0xeb9c3d, half, 0, 0)
  for (const x of [-1.32, -1.7]) {
    put('metal', x, 0.472, -1.793, 0.054, 0.914, 0.054, metal)
    put('metal', x, 0.029, -1.793, 0.296, 0.047, 0.296, metal)
  }
  box(-1.51, 0.887, -1.793, 0.388, 0.061, 0.038, black)
  frame(-1.51, -1.793).foot(0.62, 0.24)
  for (const x of [-1.76, 0, 1.71]) {
    box(x, h - 0.111, -2.97, 0.037, 0.044, 5.72, black)
    for (let i = 0; i < 5; i++) put('spot', x, h - 0.199, -0.68 - i * 1.033, 0.089, 0.131, 0.089, white)
  }
}
