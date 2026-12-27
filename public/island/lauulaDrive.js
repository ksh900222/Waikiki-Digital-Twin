// Lauula runs between 2250 Kalakaua and 334 Seaside. The 2008 EA
// (photos 7/8) separates the garage from the loading bay. Approximate
// tenancies and stall depths follow the street photos, not survey data.
export const ramp = 'Waikiki Shopping Plaza Parking',
  desk = 'Seaside Tour Desk',
  lobby = '334 Seaside Lobby',
  wind = 'Waikiki Wind Foot Massage'
export const lauKeys = {
  [ramp]: 'honolulu-souvenirs',
  [desk]: 'affordable-tours',
  [lobby]: 'lei-lei-3rd-floor-room-303',
}
export const lauViews = {
  [ramp]: {
    entry: ['라우울라 입구', -1.12, -0.68, 0.092, 0.056],
    case: ['주차권 발급기', -1.64, -4.64, 0.67, -0.154],
    salon: ['경사로와 배관', -1.14, -10.84, 0.045, 0.116],
    glass: ['정산 창구', -1.19, -5.89, 1.004, 0.031],
  },
  [desk]: {
    entry: ['모퉁이 안내소', 0.02, -0.53, 0.173, -0.051],
    case: ['액티비티 안내대', -0.94, -2.55, -0.59, -0.132],
    salon: ['창가 상담석', 0.35, -4.14, 2.086, -0.19],
    glass: ['라우울라 유리문', -1.22, -3.45, 2.57, 0.023],
  },
  [lobby]: {
    entry: ['334번지 공동 현관', 0.19, -0.47, 0, -0.035],
    case: ['안내 데스크', 0.5, -2.89, -2.39, -0.259],
    salon: ['엘리베이터', -0.92, -4.24, 0.427, -0.06],
    glass: ['유리문과 보도', 0.81, -4.64, -2.911, 0.018],
  },
  [wind]: {
    entry: ['103호 현관', 0, -0.53, 0.245, -0.03],
    case: ['창가 리클라이너', 0.74, -2.35, -1.718, -0.24],
    seats: ['족욕 공간', 0.15, -3.84, 0.335, -0.1],
    salon: ['안쪽 수납장', -0.25, -5.96, 0.08, -0.102],
    glass: ['커튼과 거리', -0.57, -3.11, 2.98, 0.069],
  },
}
export const payPane = {
  rightWall: true,
  door: 0.84,
  x: -7.26,
  width: 2.36,
  rise: 0.92,
  height: 1.36,
  gap: 0,
}
const grade = 0.107
export function rampLevel(z) {
  return Math.max(0, Math.min(14, -z - 9)) * grade
}
const pale = 0xe2f2ef,
  teal = 0x88bcb6,
  white = 0xf5efe3,
  beige = 0xc8aa90,
  coal = 0x24272a,
  metal = 0x848789,
  gold = 0xd2a348,
  oak = 0xa46d49,
  blue = 0x13579a,
  red = 0xc34335
const sides = [-1, 1]
function placards(c, w, h) {
  const words = ['P →', 'PAY HERE', '← PARKING']
  for (let i = 0; i < 3; i++) {
    c.fillStyle = i === 1 ? '#f9e3ab' : '#163b72'
    c.fillRect((i * w) / 3, 0, w / 3, h)
    c.fillStyle = i === 1 ? '#30291e' : '#fffdf4'
    c.font = 'bold 31px Arial'
    c.fillText(words[i], ((i + 0.5) * w) / 3, h * 0.55, w / 3 - 9)
  }
}
export function rampFront(f) {
  const g = f.sub(0, 0.61)
  g.room(0, 3.935, 0, 6.88, 3.4, ramp, 0, 0)
  g.box(-6.14, 4.15, 0.01, 5.39, 3.99, 0.38, beige)
  g.box(3.81, 4.1, 0.01, 0.78, 3.89, 0.36, beige)
  g.box(-2.21, 6.23, 0.11, 12.87, 1.19, 0.49, beige)
  for (let i = 0; i < 4; i++) {
    g.box(-2.19, 7.96 + i * 3.13, 0.36, 12.82, 3.17, 0.68, 0xc6ab97)
    for (let j = 0; j < 6; j++) g.box(-8.34 + j * 2.5, 7.96 + i * 3.13, 0.718, 0.033, 3.11, 0.068, 0xac9281)
    g.box(-2.19, 6.49 + i * 3.13, 0.722, 12.84, 0.064, 0.091, 0xad9582)
  }
  for (const x of [-8.22, -3.67, 3.69]) g.box(x, 10.84, 0.46, 0.39, 10.18, 0.91, beige)
  g.sign(3.37, 5.11, 0.47, 1.41, 0.53, placards, undefined, undefined, undefined, 0.674, 0.99)
  g.box(-7.89, 3.39, 1.12, 0.068, 2.47, 0.069, metal)
  g.sign(-7.89, 4.53, 1.16, 0.771, 0.624, placards, undefined, undefined, undefined, 0.01, 0.32)
  for (const x of [-7.81, -6.98]) g.plant(x, 2.67, 0.67, 0.84, 13, true)
  g.box(-7.43, 2.46, 0.58, 1.48, 0.48, 0.714, 0xba9072)
  // Cycle docking rail between the cafe return and the driveway.
  g.box(-5.14, 2.249, 0.893, 3.26, 0.083, 0.47, metal)
  for (let j = 0; j < 7; j++) {
    const b = g.sub(-6.51 + j * 0.449, 0.87, 0.124)
    b.box(0, 2.615, 0, 0.167, 0.73, 0.221, 0xb7b9bb)
    b.box(0, 2.935, 0, 0.184, 0.163, 0.331, coal)
    b.box(0, 2.941, 0.172, 0.092, 0.046, 0.016, 0x1fa9b9)
    b.block(0, 0.04, 0.219)
    if (j !== 1 && j !== 5) continue
    for (const z of [0.02, 1.039]) {
      for (const [r, c] of [
        [0.319, coal],
        [0.292, metal],
        [0.279, coal],
      ]) {
        for (let t = 0; t < 16; t++) {
          const point = (i) => [
            0.01,
            2.571 + r * Math.sin((i * Math.PI) / 8),
            z + r * Math.cos((i * Math.PI) / 8),
          ]
          b.beam(point(t), point(t + 1), r > 0.31 ? 0.035 : 0.012, c)
        }
      }
      b.beam([0, 2.572, z], [0, 2.985, 0.58], 0.043, 0x0599ac)
    }
    b.beam([0, 2.59, 1.04], [0, 3.29, 0.84], 0.049, metal)
    b.beam([-0.22, 3.294, 0.83], [0.22, 3.294, 0.83], 0.041, coal)
    b.beam([0, 2.58, 0.02], [0, 3.14, 0.36], 0.065, 0x0d98b2)
    b.solid('ball', 0, 3.15, 0.348, 0.217, 0.093, 0.26, coal)
    b.block(0, 0.92, 0.292)
  }
  g.lamp(0, 5.43, 0.597, 3.67)
}
function balcony(g, x, y, w) {
  const half = w / 2 - 0.77
  const segment = (u, z, a, width) => {
    const f = g.sub(x + u, z, a)
    f.box(0, y, 0, width + 0.016, 0.174, 0.184, pale)
    f.box(0, y + 0.412, 0, width + 0.019, 0.66, 0.072, 0xc2dbd8)
    f.box(0, y + 1.101, 0, width + 0.019, 0.058, 0.063, 0x794d46)
    f.box(0, y + 0.862, 0, 0.041, 0.423, 0.056, metal)
  }
  g.box(x, y, 0.71, w, 0.17, 1.47, teal)
  g.box(x, y, 1.774, w - 1.48, 0.17, 0.71, pale)
  segment(0, 2.12, 0, w - 1.54)
  for (const s of sides) {
    for (let i = 0; i < 5; i++) {
      const t = ((i + 0.5) * Math.PI) / 10
      segment(s * (half + 0.76 * Math.sin(t)), 1.36 + 0.76 * Math.cos(t), s * t, 0.245)
    }
    for (let i = 0; i < 10; i++)
      g.box(x + s * (0.125 + (i * (half - 0.146)) / 9), y + 0.514, 2.179, 0.026, 0.874, 0.037, white)
  }
  g.box(x, y + 1.428, 0.31, w - 0.04, 2.82, 0.32, 0x485559)
  for (const s of [-1, 0, 1]) g.box(x + s * w * 0.32, y + 1.443, 0.508, 0.069, 2.83, 0.074, metal)
}
function glassFront(f, name, w, title, dark) {
  const trim = dark ? coal : white,
    panes = [],
    half = w / 2
  const edges = [-half, -(half + 0.887) / 2, -0.887, 0.887, (half + 0.887) / 2, half]
  for (const [j, x] of edges.entries()) {
    f.box(x, 3.642, 0.093, 0.08, 2.824, 0.108, trim)
    if (j === 0 || j === 3) continue
    const len = x - edges[j - 1],
      u = x - len / 2
    panes.push([u, -0.015, 0.068, len - 0.063, 2.61])
    f.box(u, 2.37, 0.105, len, 0.21, 0.118, trim)
    f.box(u, 3.063, 0.093, len, 0.077, 0.095, trim)
  }
  f.room(0, 3.635, 0, w, 2.8, name, 0, panes, [0, 0.887, 0.06, 0])
  f.box(0, 5.322, 0.016, w + 0.13, 0.609, 0.253, trim)
  f.sign(
    0,
    5.32,
    0.154,
    Math.min(w - 0.14, 4.43),
    0.455,
    title,
    dark ? '#2d2e32' : '#f8f3ec',
    dark ? '#fffcf2' : '#68373a',
    'bold SIZE Georgia',
  )
  for (const s of sides) {
    const leaf = f.sub(s * 0.886, 0.036, s * 1.284)
    for (const k of sides) leaf.box(-s * 0.424, 3.536 + k * 1.268, 0.03, 0.856, 0.057, 0.068, trim)
    leaf.box(-s * 0.831, 3.535, 0.03, 0.049, 2.55, 0.064, trim)
    leaf.box(-s * 0.424, 3.31, 0.052, 0.86, 0.065, 0.078, trim)
    leaf.pane(-s * 0.424, 3.532, 0.025, 0.824, 2.471)
  }
  f.lamp(0, 5.44, 0.81, 3.22)
}
export function centerFront(base) {
  const f = base.sub(0, 0.624)
  f.box(-6.94, 4.025, -0.22, 23.31, 3.84, 0.281, pale)
  f.box(-6.94, 5.886, 0.96, 23.39, 0.402, 2.71, pale)
  f.box(-6.94, 2.187, 0.92, 23.4, 0.095, 2.361, 0x925848)
  // Brick apron and the painted curb below the arcade.
  for (let j = 0; j < 12; j++) {
    f.box(-6.94, 2.236, -0.06 + 0.184 * j, 23.4, 0.007, 0.014, 0x664136)
    for (let i = 0; i < 47; i++)
      f.box(-18.37 + i * 0.495 + 0.226 * (j % 2), 2.236, 0.032 + 0.184 * j, 0.012, 0.006, 0.176, 0x664136)
  }
  f.box(-6.94, 2.16, 2.11, 23.4, 0.149, 0.085, 0xaa3d34)
  for (const x of [4.28, 2.57, -1.89, -4.05, -5.47, -9.48, -11.6, -16.91, -18.45]) {
    f.pole(x, 3.969, 1.844, 0.382, 3.51, teal)
    f.block(x, 1.844, 0.207)
  }
  for (let i = 0; i < 6; i++) {
    const y = 6.13 + 2.956 * i
    for (const [x, w] of [
      [-14.37, 3.15],
      [-2.57, 2.36],
      [2.42, 2.63],
    ]) {
      f.box(x, y + 1.543, 0.573, w, 1.85, 0.078, 0xbaaea0)
      for (let j = 0; j < 15; j++)
        f.box(x - w * 0.46 + j * w * 0.066, y + 1.534, 0.638, 0.05, 1.81, 0.056, 0xd4d1c7)
    }
    for (const x of [-11.56, -5.82, 0.09]) f.pole(x, y + 1.44, 1.483, 0.12, 2.95, pale)
  }
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 4; j++) balcony(f, 1.677 - j * 5.804, 6.13 + 2.956 * i, 5.68)
  glassFront(f.sub(0.311, 0.08), desk, 7.31, 'TOURS  •  ACTIVITIES', false)
  glassFront(f.sub(-7.611, 0.08), wind, 6.97, 'Waikiki Wind Foot Massage', false)
  glassFront(f.sub(-14.668, 0.08), lobby, 5.496, '334 Seaside Avenue', true)
  for (const u of [-12.82, -5.43, 0.91, 3.17]) {
    f.box(u, 6.423, 2.216, 1.086, 0.352, 0.406, 0xa98565)
    for (let j = 0; j < 5; j++)
      f.plant(u + (j - 2) * 0.199, 6.58, 2.119, 0.45 + Math.sin(j * 2) ** 2 * 0.34, 14 + j, true)
  }
  const end = f.sub(3.378, 1.21, -0.26)
  for (const z of [-0.14, 0.14]) end.box(0, 2.779, z, 0.69, 1.067, 0.055, white, -z * 1.85)
  end.sign(0, 2.826, 0.265, 0.64, 0.302, 'TOURS  •  ACTIVITIES', '#f8f3ec', '#68373a', 'bold SIZE Georgia')
  end.block(0, 0, 0.38)
}
// Seaside return by the driveway. The ground-floor shop is reached on Lauula.
export function centerSide(f) {
  const s = f.sub(-4.512, 0.645)
  for (let i = 0; i < 6; i++) for (const x of [-5.971, 0, 5.971]) balcony(s, x, 6.13 + 2.956 * i, 5.85)
  s.box(0, 5.883, 0.91, 18.17, 0.419, 2.66, pale)
  for (const x of [-8.75, -4.6, 0, 4.54, 8.74]) s.pole(x, 3.96, 1.726, 0.349, 3.61, pale)
  s.box(-4.55, 4.012, 0.013, 8.99, 3.796, 0.267, pale)
  s.box(0.112, 4.012, 0.013, 1.162, 3.796, 0.267, pale)
  s.box(4.832, 4.023, 0.038, 7.94, 3.662, 0.251, 0x344047)
  s.pane(4.847, 3.975, 0.18, 7.61, 3.399)
  for (let j = 0; j <= 6; j++) s.box(1.05 + 1.267 * j, 3.972, 0.223, 0.068, 3.412, 0.124, metal)
  s.box(-5.9, 4.175, 0.215, 2.21, 2.884, 0.079, coal)
  for (let j = 0; j < 4; j++)
    for (let i = -1; i <= 1; i++) {
      s.box(
        -5.9 + i * 0.694,
        3.18 + j * 0.659,
        0.27,
        0.63,
        0.59,
        0.039,
        [0x9c4a27, 0x26403f, 0x75372a][(i + j + 1) % 3],
      )
      s.solid('ball', -5.9 + i * 0.694, 3.18 + j * 0.659, 0.299, 0.493, 0.428, 0.024, white)
      s.solid(
        'ball',
        -5.9 + i * 0.694,
        3.18 + j * 0.659,
        0.32,
        0.39,
        0.334,
        0.034,
        j % 2 ? 0x994d25 : 0xd39a42,
      )
    }
  s.box(-3.86, 4.89, 0.213, 1.482, 0.73, 0.081, red)
  s.sign(-3.86, 4.929, 0.265, 1.422, 0.528, 'Karma Tour', '#f3eae1', '#ae211a', 'bold SIZE Georgia')
}
export function lauLabels(c, name) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const lines =
    name === lobby
      ? ['334 SEASIDE AVENUE', '3F    303    LeiLei Hawaiian Jewelry', '1F    103    Waikiki Wind', '1     ▲']
      : name === desk
        ? ['ISLAND TOURS', 'OCEAN', 'SAIL', 'SNORKEL']
        : ['SCAN TICKET', 'PARKING   ↑', 'EXIT ONLY', 'PAY HERE']
  lines.forEach((t, i) => {
    c.fillStyle =
      name === lobby
        ? '#383336'
        : name === desk
          ? ['#134458', '#14667d', '#295578', '#4c887e'][i]
          : ['#ffbc23', '#123f81', '#ab2621', '#182338'][i]
    c.fillRect(0, i * 64, 512, 64)
    c.fillStyle = name === ramp && i === 0 ? '#1d1e20' : '#fff8df'
    c.font = 'bold 43px Arial'
    c.fillText(t, 256, i * 64 + 33, 480)
  })
}
export function lauRoom(room, { frame }) {
  const { box, put } = frame()
  const {
    name,
    h,
    spec: { width: w, depth: d },
  } = room
  const solid = (x, z, a, b, y, c) => {
    frame(x, z).foot(a, b)
    box(x, y / 2, z, a, y, b, c)
  }
  const sign = (i, x, y, z, a, b, t = 0) =>
    put('stallSign', x, y, z, a, b, 0.032, [0, 0xff0000, 0xff00, 0xffff00][i], 0, 0, t)
  const light = (x, z, y = h - 0.078, a = 0.195, b = 0.18) => put('light', x, y, z, a, 0.036, b, 0xffebcd)
  const drive = name === ramp
  const height = drive ? 5.42 : h
  put('floor', 0, -0.067, -d / 2, w, 0.134, d, drive ? 0x606063 : name === desk ? 0xbb9574 : 0xb2a798)
  box(0, height / 2, -d, w, height, 0.107, drive ? metal : white)
  box(0, height + 0.057, -d / 2, w, 0.106, d, drive ? 0x747573 : white)
  for (const s of sides)
    box(s * (w / 2 + 0.022), height / 2, -d / 2, 0.073, height, d, drive ? 0xa7a7a5 : white)
  if (drive) {
    const angle = Math.atan(grade),
      span = Math.hypot(14, 14 * grade)
    box(0, rampLevel(-16) - 0.06, -16, w, 0.121, span, 0x656363, 0, angle)
    box(0, rampLevel(-24) - 0.072, -24, w, 0.144, 2.14, 0x666667)
    box(0, 4.391, -0.056, w, 2.012, 0.12, metal)
    for (const s of sides) {
      box(3.22 * s, 0.156, -4.5, 0.379, 0.3, 9, 0xa49987)
      box(3.22 * s, 0.298, -4.5, 0.395, 0.054, 9, gold)
      box(3.22 * s, 1.037, -16, 0.381, 0.088, span, gold, 0, angle)
      box(3.22 * s, 0.851, -16, 0.38, 0.327, span, metal, 0, angle)
      for (let i = 0; i < 2; i++)
        put(
          'tube',
          s * (2.261 + i * 0.455),
          4.27,
          -12.53,
          0.113,
          24.913,
          0.113,
          i ? red : metal,
          0,
          Math.PI / 2,
        )
    }
    for (let j = 0; j < 6; j++) {
      const z = -1.94 - j * 3.97
      box(0, 4.814, z, w, 0.93, 0.516, 0xa7a5a0)
      light(-1.81, z, 4.3, 1.721, 0.131)
      light(1.92, z, 4.3, 1.72, 0.132)
    }
    sign(1, -0.97, 3.741, -10.11, 3.39, 0.46)
    sign(2, 2.12, 3.711, -10.11, 1.591, 0.381)
    for (const x of [-2.35, 0.38, 1.46, 2.78]) box(x, 4.115, -10.11, 0.032, 0.659, 0.032, coal)
    // Island, ticket terminal and the low booth visible beside the ramp.
    solid(1.823, -6.56, 2.693, 4.138, 0.211, 0xb1aca5)
    box(0.502, 0.186, -6.56, 0.08, 0.089, 4.149, gold)
    solid(1.943, -7.262, 2.229, 2.43, 0.923, white)
    box(1.962, 2.41, -7.261, 2.54, 0.238, 2.73, coal)
    for (const z of [-8.46, -6.06]) {
      box(1.944, 1.604, z, 2.192, 1.438, 0.064, 0x273844)
      box(0.85, 1.604, z, 0.066, 1.441, 0.116, metal)
    }
    box(2.997, 1.61, -7.26, 0.072, 1.43, 2.43, 0x455361)
    box(0.813, 0.91, -7.26, 0.26, 0.056, 2.44, coal)
    box(1.395, 1.21, -7.27, 0.169, 0.491, 0.698, coal)
    light(1.88, -7.25, 2.263, 1.33, 0.127)
    sign(3, 1.887, 2.399, -5.878, 1.86, 0.253)
    const t = frame(0.621, -5.217, -Math.PI / 2)
    t.box(0, 0.974, 0, 1.142, 1.654, 0.496, 0x6b6968)
    t.box(0, 1.219, 0.257, 1.043, 1.019, 0.052, 0x191b1b)
    t.box(-0.224, 1.196, 0.303, 0.463, 0.611, 0.044, 0x376484)
    t.put('light', -0.222, 1.342, 0.335, 0.295, 0.023, 0.021, white)
    for (let j = 0; j < 3; j++) {
      t.box(0.29, 1.51 - 0.271 * j, 0.336, 0.302, 0.136, 0.075, metal)
      t.box(0.29, 1.51 - 0.271 * j, 0.381, 0.232, 0.056, 0.024, coal)
    }
    sign(0, 0.238, 1.665, -5.217, 0.933, 0.127, -Math.PI / 2)
    for (const z of [-4.73, -5.76]) {
      put('tube', 0.261, 0.523, z, 0.113, 1.046, 0.113, gold)
      box(0.26, 0.79, z, 0.124, 0.117, 0.123, coal)
    }
    frame(0.264, -5.22).foot(0.31, 1.28)
    // The raised arm leaves the signed entrance lane open.
    for (let j = 0; j < 7; j++) {
      const r = (j + 0.5) * 0.459
      box(
        0.334 - r * Math.cos(1.307),
        1.059 + r * Math.sin(1.307),
        -8.651,
        0.462,
        0.119,
        0.082,
        j % 2 ? white : red,
        -1.307,
      )
    }
    solid(0.343, -8.64, 0.315, 0.433, 1.159, 0xe78023)
    frame(0.201, -8.64).foot(0.527, 0.124)
    for (let j = 0; j < 14; j++) {
      const z = -9.4 - j * 0.973
      box(0, rampLevel(z) + 0.008, z, 0.071, 0.012, 0.541, white, 0, angle)
    }
    for (let j = 0; j < 5; j++) {
      box(-0.788, 3.08 + j * 0.045, -24.645, 1.32 - j * 0.18, 0.093, 0.051, j % 2 ? white : red)
    }
    for (let j = 0; j < 5; j++) box(0, 3.686 + j * 0.29, -24.788, 6.851, 0.071, 0.21, coal)
    return
  }
  for (const s of sides) {
    box(s * (w / 2 - 0.03), 0.088, -d / 2, 0.055, 0.175, d, coal)
    for (let j = 0; j < 4; j++) light(s * w * 0.343, -1.27 - j * 1.69)
  }
  if (name === lobby) {
    box(0, h - 0.053, -1.027, 2.681, 0.129, 1.687, 0xb5a991)
    light(0, -1.027, h - 0.122, 2.49, 1.485)
    // Rounded desk, returns, security console and shallow locker doors.
    solid(-1.643, -1.942, 1.263, 1.414, 0.842, coal)
    put('tube', -1.641, 0.459, -1.283, 1.289, 0.91, 0.99, coal)
    put('tube', -1.641, 0.925, -1.283, 1.373, 0.057, 1.133, 0x413632)
    box(-1.035, 0.54, -2.479, 0.436, 1.08, 1.412, white)
    box(-1.031, 1.113, -2.476, 0.516, 0.063, 1.52, coal)
    frame(-1.035, -2.479).foot(0.53, 1.49)
    box(-1.637, 1.165, -1.994, 0.471, 0.339, 0.087, coal)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const z = -1.276 - i * 0.481,
          y = 0.316 + j * 0.522
        box(-2.585, y, z, 0.245, 0.508, 0.474, 0xcdb68f)
        box(-2.444, y, z + 0.137, 0.066, 0.043, 0.051, coal)
      }
    for (const x of [-0.918, 1.361]) {
      box(x, 1.226, -d + 0.12, 1.366, 2.452, 0.203, 0x494850)
      for (const s of sides) {
        put('metal', x + s * 0.302, 1.081, -d + 0.256, 0.597, 2.155, 0.092, 0x898c96)
        box(x + s * 0.644, 1.102, -d + 0.284, 0.071, 2.224, 0.095, metal)
      }
      sign(3, x, 2.323, -d + 0.242, 0.514, 0.137)
    }
    for (let i = 0; i < 2; i++)
      put('tube', 0.21, 1.17 + i * 0.136, -d + 0.134, 0.091, 0.05, 0.091, gold, 0, Math.PI / 2)
    box(0.21, 1.681, -d + 0.122, 0.674, 0.546, 0.152, gold)
    light(0.21, -d + 0.21, 1.692, 0.524, 0.037)
    box(-2.263, 1.083, -d + 0.123, 0.851, 2.166, 0.064, 0xd2ccbf)
    for (let j = 0; j < 3; j++) sign(j, 2.676, 1.841 - j * 0.247, -3.273, 2.446, 0.236, -Math.PI / 2)
    for (let j = 0; j < 4; j++) {
      box(-1.27, 0.953 + j * 0.028, -1.346, 0.247, 0.023, 0.326, white, 0, 0, 0.046 * j)
    }
    put('tube', -1.793, 1.012, -1.34, 0.089, 0.165, 0.089, coal)
    for (let i = -1; i <= 1; i++)
      put('tube', -1.793 + i * 0.022, 1.117, -1.34, 0.012, 0.156, 0.012, blue, i * 0.124)
    for (let j = 0; j < 5; j++) box(-2.683, 1.179 + j * 0.15, -4.37, 0.083, 0.117, 0.566, metal)
    box(0.014, 0.012, -1.08, 2.254, 0.024, 1.412, 0x4b3e35)
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 5,
        x = 0.633 * Math.cos(a),
        z = -4.95 + 0.581 * Math.sin(a)
      put('tube', x, 2.597, z, 0.022, 0.413, 0.022, gold)
      put('oval', x, 2.35, z, 0.153, 0.182, 0.153, 0xf3d89b)
      light(x, z, 2.284, 0.098, 0.104)
    }
    return
  }
  // The corner counter layout behind the poster windows is inferred.
  for (const side of sides) {
    const x = side * (w / 2 - 0.211)
    for (let j = 0; j < 3; j++) {
      const z = -1.51 - j * 1.45
      box(x, 1.711, z, 0.058, 1.69, 1.288, oak)
      const poster = frame(x - side * 0.056, z, (-side * Math.PI) / 2)
      poster.box(0, 1.711, 0, 1.193, 1.594, 0.059, [0x2b92b6, 0x318b91, 0x337192][j])
      poster.put('oval', -0.282, 1.983, 0.038, 0.349, 0.343, 0.024, 0xf5c57c)
      poster.box(-0.071, 1.814, 0.061, 0.014, 0.562, 0.014, white)
      for (let i = 0; i < 10; i++) {
        const width = 0.356 - i * 0.034
        poster.box(-0.107 - width * 0.5, 1.542 + i * 0.052, 0.067, width, 0.052, 0.018, white)
      }
      poster.box(-0.109, 1.518, 0.073, 0.881, 0.059, 0.013, coal)
      poster.box(0, 1.357, 0.062, 1.173, 0.638, 0.04, 0x135676)
      for (let k = 0; k < 3; k++)
        poster.box(0, 1.24 - k * 0.106, 0.093, 0.94 - k * 0.229, 0.026, 0.015, white)
      sign(1 + j, x - side * 0.166, 2.327, z, 1.132, 0.169, (-side * Math.PI) / 2)
    }
  }
  solid(-2.318, -4.92, 1.91, 0.767, 1.039, oak)
  box(-2.318, 1.092, -4.92, 2.01, 0.126, 0.89, white)
  solid(-3.021, -3.565, 0.511, 2.15, 1.034, oak)
  for (let i = 0; i < 2; i++) {
    box(-2.74 + i * 0.854, 1.36, -4.906, 0.45, 0.335, 0.092, coal)
    box(-2.74 + i * 0.854, 1.178, -4.9, 0.082, 0.321, 0.062, coal)
  }
  for (let j = 0; j < 6; j++) {
    const z = -1.42 - j * 0.38
    box(-3.218, 0.411, z, 0.463, 0.805, 0.349, 0xb28756)
    for (let k = 0; k < 3; k++)
      box(-3.19, 0.912 + k * 0.122, z, 0.168, 0.247, 0.31, [blue, red, teal][(k + j) % 3], 0, 0, 0.081)
  }
  frame(-3.218, -2.37).foot(0.51, 2.289)
  for (const x of [-2.56, -1.38]) {
    put('tube', x, 0.326, -6.284, 0.124, 0.638, 0.124, metal)
    put('upholstery', x, 0.596, -6.284, 0.568, 0.175, 0.542, coal)
    put('upholstery', x, 0.928, -6.521, 0.566, 0.596, 0.11, coal)
    frame(x, -6.284).foot(0.574, 0.661)
  }
  sign(0, -1.482, 2.115, -d + 0.143, 3.631, 0.47)
  for (let k = 0; k < 2; k++) {
    const x = 1.951,
      z = -1.994 - k * 3.219
    frame(x, z).foot(1.053, 2.322)
    put('tube', x, 0.778, z, 1.116, 0.075, 1.116, oak)
    put('tube', x, 0.374, z, 0.119, 0.74, 0.119, coal)
    for (const s of sides) {
      put('upholstery', x, 0.404, z + s * 0.873, 0.612, 0.216, 0.588, 0x247782)
      put('upholstery', x, 0.724, z + s * 1.12, 0.631, 0.836, 0.146, 0x195465)
      for (const t of sides) box(x + t * 0.193, 0.164, z + s * 0.867, 0.067, 0.329, 0.344, oak)
    }
    for (let j = 0; j < 4; j++)
      box(
        x - 0.143 + j * 0.047,
        0.842 + j * 0.011,
        z,
        0.246,
        0.016,
        0.349,
        [white, blue, gold, teal][j],
        0,
        0,
        0.123 * j,
      )
  }
}
