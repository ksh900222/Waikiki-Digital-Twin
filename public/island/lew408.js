// 408 Lewers: use the Kuhio edge of OSM 435773742 as the datum.
// Right along the Kuhio frontage is +X and the Lewers wing extends toward -Z.
// Dimensions inferred from the footprint and photos of the balcony, not surveys.
export const outlet = '123 Outlet',
  pantry = 'Ala Wai Pantry',
  siam = 'Siam Square',
  bac = 'Bacchus Waikiki',
  corner72 = 'ABC Stores 72'
export const upper408 = (name) => name === siam || name === bac
export const districtViews = {
  [outlet]: {
    entry: ['쿠히오 쪽 계단', 1.92, -0.331, -0.215, 0.128],
    case: ['기념품 선반', 0.679, -4.51, -1.223, -0.199],
    salon: ['접은 티셔츠와 벽걸이', 1.218, -3.711, 1.12, -0.173],
    glass: ['쇼윈도와 옷걸이', 0.273, -3.987, -2.589, -0.049],
  },
  [pantry]: {
    entry: ['알로하 드라이브 통로', 0, -0.441, 0.024, 0.051],
    case: ['음료 냉장고', -0.199, -4.026, 1.196, -0.209],
    salon: ['안쪽 진열 선반', 0.383, -4.846, 0.13, -0.068],
    glass: ['출입문과 보도', 0.179, -3.713, -2.979, 0.044],
  },
  [corner72]: {
    entry: ['ABC 72호점 입구', -0.871, -0.503, 0.071, -0.05],
    case: ['과자 진열대', -0.983, -3.834, 0.832, -0.166],
    salon: ['티셔츠와 모자', -2.805, -2.643, -1.307, -0.16],
    glass: ['루어스 쪽 창', 0.112, -1.911, 2.573, 0.105],
  },
  [siam]: {
    entry: ['시암 스퀘어 2층', 0, -0.444, 0.016, -0.042],
    case: ['태국 음식점 카운터', 0.158, -4.673, 0.427, -0.064],
    salon: ['긴 의자와 식탁', 0.241, -3.756, 1.468, -0.172],
    glass: ['테라스와 거리', 0.162, -2.19, 2.761, 0.069],
  },
  [bac]: {
    entry: ['바커스 2층', 0, -0.42, 0.075, -0.055],
    case: ['거울과 주류 선반', 0.316, -3.159, 0.055, -0.062],
    salon: ['바 좌석', -1.973, -2.141, 0.946, -0.208],
    glass: ['발코니와 거리', -0.482, -2.431, 2.709, 0.039],
  },
}
export const outletEntry = {
  rise: 0.459,
  flights: [[0.396, 3]],
  door: 1.821,
  width: 2.142,
  glassWidth: 7.32,
  gap: 0.768,
  gapCenter: 1.92,
  height: 2.414,
}
export const pantryEntry = {
  rise: 0,
  flights: [],
  door: 2.444,
  width: 2.824,
  glassWidth: 2.824,
  gap: 0.661,
  height: 2.323,
}
const cream = 0xfff1d1,
  straw = 0xe8cf9c,
  trim = 0x578169,
  metal = 0xbdbbb0,
  ink = 0x232125,
  wood = 0x825338,
  red = 0xa04a36,
  S = [-1, 1]
function lettering(ctx, w, h) {
  for (const [i, t] of ['ABC STORES', 'SIAM SQUARE', 'BACCHUS', 'PANTRY', 'OPEN'].entries()) {
    ctx.fillStyle = ['#183774', '#fcf5df', '#664a34', '#1b466a', '#243c31'][i]
    ctx.fillRect((i * w) / 5, 0, w / 5, h)
    ctx.fillStyle = ['#ffffff', '#944233', '#fff4cd', '#ffffff', '#ff645a'][i]
    ctx.font = 'bold 32px Arial'
    ctx.fillText(t, ((i + 0.5) * w) / 5, h / 2, w / 5 - 6)
  }
}
function sign(g, i, x, y, z, w, h) {
  g.sign(x, y, z, w, h, lettering, undefined, undefined, undefined, 0.2 * i + 0.004, 0.2 * i + 0.196)
}
function rail(f, x, y, z, w) {
  for (const h of [0, 0.85, 1.019]) f.box(x, y + h, z, w, 0.057, 0.054, metal)
  const n = Math.ceil(w / 0.142)
  for (let j = 0; j <= n; j++) f.box(x + w * (j / n - 0.5), y + 0.438, z, 0.026, 0.874, 0.037, metal)
}
function windowRow(f, name, y, h, edges, open, c) {
  const panes = []
  for (const [i, u] of edges.entries()) {
    f.box(u, y + h / 2, 0.062, 0.072, h, 0.137, c)
    if (!i || i === open) continue
    const v = edges[i - 1],
      mid = (v + u) / 2,
      w = u - v - 0.069
    panes.push([mid, 0.063, 0.081, w, h - 0.198])
    f.box(mid, y + 0.074, 0.06, w, 0.149, 0.144, c)
  }
  f.box(0, y + h, 0.052, edges.at(-1) * 2, 0.099, 0.178, c)
  const a = edges[open - 1],
    b = edges[open]
  f.room(0, y + h / 2, 0, edges.at(-1) * 2, h, name, 1, panes, [(a + b) / 2, (b - a) / 2, 0.062, 0])
}
export function outletFront(base) {
  const g = base.sub(0, 0.323)
  g.room(0, 3.795, 0, 7.32, 3.12, outlet, 2, 0)
  for (const s of S) g.box(s * 3.631, 3.809, 0, 0.076, 3.146, 0.192, metal)
  g.box(0, 5.53, 0.243, 7.483, 0.378, 1.169, cream)
  rail(g, 0, 5.709, 0.803, 7.329)
  g.box(-2.741, 6.151, 0.436, 1.171, 0.834, 0.53, cream)
  for (let i = 0; i < 12; i++) g.box(-2.744, 5.825 + 0.057 * i, 0.707, 1.016, 0.021, 0.018, 0x595b55)
  g.box(-1.612, 2.393, 0.484, 4.748, 0.324, 1.013, 0x94816a)
  for (let j = 0; j < 10; j++) g.plant(-3.683 + 0.448 * j, 2.538, 0.489, 0.644 + 0.179 * (j % 3), j + 2, true)
  sign(g, 4, 0.385, 4.776, 0.035, 0.691, 0.281)
  g.lamp(1.773, 5.193, 0.416, 2.042)
}
export function pantryFront(base) {
  const g = base.sub(0.548, 0.32)
  g.room(0, 3.669, 0, 2.824, 2.868, pantry, 5, 0)
  g.box(-3.257, 3.879, -0.039, 3.69, 3.319, 0.173, 0x857864)
  g.box(2.734, 3.879, 0.061, 2.629, 3.318, 0.343, cream)
  for (let i = 0; i < 16; i++) g.box(-4.982 + i * 0.231, 3.723, 0.128, 0.071, 2.708, 0.127, cream)
  for (let i = 0; i < 13; i++) g.box(-3.249, 2.411 + i * 0.218, 0.129, 3.688, 0.072, 0.131, cream)
  g.box(0, 5.354, 0.112, 2.886, 0.54, 0.37, cream)
  g.box(-0.541, 5.796, 0.052, 9.278, 0.396, 0.723, cream)
  for (const s of S) {
    g.box(s * 1.452, 3.643, 0.056, 0.128, 2.904, 0.264, cream)
    for (let j = 0; j < 4; j++) g.plant(s * (1.81 + 0.49 * j), 2.216, 0.428, 1.157, j + 1, true)
  }
  g.lamp(0, 4.961, 0.159, 2.446)
  sign(g, 3, 0.012, 4.758, 0.041, 1.084, 0.237)
}
function marketFront(g) {
  g.solid('shell', 0, 2.098, 1.835, 6.399, 0.244, 3.831, 0xb5a38b)
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 5; j++) {
      g.box(
        (i - 3.5) * 0.796,
        2.223,
        0.351 + 0.748 * j,
        0.789,
        0.012,
        0.742,
        [0xc6afa1, 0xd4c4ac, 0xcdb696][(2 * i + j) % 3],
      )
    }
  windowRow(g, corner72, 2.235, 2.896, [-2.289, -0.235, 0.862, 2.289], 1, trim)
  for (const s of S) {
    const x = s * 2.646
    g.box(x, 4.259, 0.015, 0.699, 4.039, 0.477, straw)
    g.box(x, 3.737, 0.274, 0.523, 2.783, 0.104, cream)
    for (let i = 0; i < 6; i++)
      for (const t of S)
        g.beam([x, 2.422 + i * 0.424, 0.331], [x + 0.221 * t, 2.687 + i * 0.424, 0.331], 0.046, trim)
    g.box(x, 3.773, 0.32, 0.048, 2.667, 0.043, trim)
    g.lamp(x * 0.701, 5.016, 0.597, 2.594)
  }
  g.box(0, 5.411, 0.365, 4.677, 0.564, 0.534, straw)
  g.box(0, 5.697, 0.551, 6.243, 0.136, 1.672, cream)
  g.box(0, 6.09, 0.052, 4.742, 0.801, 0.176, 0x405259)
  for (let j = 0; j < 24; j++) {
    const pt = (k) => [
      2.413 * Math.cos((k * Math.PI) / 24),
      5.72 + 0.773 * Math.sin((k * Math.PI) / 24),
      0.215,
    ]
    g.beam(pt(j), pt(j + 1), 0.073, cream)
  }
  sign(g, 0, 0, 5.385, 0.649, 3.111, 0.456)
  g.box(0, 6.689, 0.078, 6.216, 0.413, 0.807, straw)
  g.box(0, 7.809, -0.132, 6.387, 1.942, 0.792, straw)
  for (let j = 0; j < 5; j++) g.box(0, 7.128 + j * 0.333, 0.279, 6.36, 0.021, 0.039, cream)
  g.box(0, 8.871, 0.261, 6.735, 0.298, 2.171, cream)
  g.box(0, 9.073, 0.238, 6.723, 0.114, 2.136, wood)
}
function upperFront(g, isThai, w) {
  const y = 5.939
  windowRow(
    g,
    isThai ? siam : bac,
    y,
    2.746,
    [-w, -w * 0.638, -0.826, 0.826, w * 0.638, w],
    3,
    isThai ? cream : wood,
  )
  g.box(0, 5.798, 0.682, w * 2, 0.275, 1.86, cream)
  g.box(0, 8.846, 0.576, w * 2 + 0.063, 0.411, 1.739, cream)
  g.box(0, 5.081, 0.021, w * 2, 1.166, 0.22, straw)
  rail(g, 0, y, 1.535, w * 2)
  g.box(isThai ? -0.923 : 1.463, 8.433, 0.953, 2.27, 0.481, 0.225, cream)
  sign(g, isThai ? 1 : 2, isThai ? -0.923 : 1.463, 8.433, 1.082, 2.125, 0.434)
  for (const s of S) {
    g.lamp(1.75 * s, 8.39, 0.725, 2.72)
    g.box(s * (w - 0.059), 7.296, 0.149, 0.116, 2.747, 0.294, cream)
    g.plant(s * (w - 0.411), 5.969, 0.973, 0.827, s + 3, true)
    const x = s * (w - 1.365)
    g.pole(x, 6.293, 0.811, 0.061, 0.739, ink)
    g.box(x, 6.691, 0.811, 1.129, 0.082, 0.577, wood)
    for (const t of S) {
      g.box(x + t * 0.39, 6.386, 1.196, 0.387, 0.079, 0.373, wood)
      for (const i of S) g.box(x + t * 0.39 + i * 0.161, 6.272, 1.331, 0.047, 0.671, 0.051, ink)
    }
  }
  if (!isThai) {
    for (let i = 0; i < 6; i++)
      g.box(
        -2.641,
        7.431 + i * 0.126,
        0.396,
        0.962,
        0.129,
        0.053,
        [0x884ea8, 0x3676ab, 0x63a24f, 0xeac54b, 0xf17937, 0xd12d46][i],
      )
    for (const x of [-2, 2]) {
      g.pole(x, 7.037, 1.198, 0.026, 2.198, metal)
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4
        g.box(
          x + 0.52 * Math.sin(a),
          8.204,
          1.198 + 0.52 * Math.cos(a),
          0.787,
          0.058,
          1.111,
          cream,
          0.261,
          0,
          a,
        )
      }
    }
  }
}
export function lewersCorner(base) {
  const f = base.sub(0, 0.382)
  // The original named fronts faced the parking area. The recessed
  // balcony faces Lewers across the planted court, a quarter turn away.
  // Long tiled wing and two narrow PV arrays visible in the overhead view.
  for (const s of S) {
    base.box(-2.124 + 2.496 * s, 9.602, -14.591, 5.237, 0.128, 29.963, 0x785846, 0, -s * 0.231)
    for (let i = 0; i < 9; i++)
      base.box(
        -2.124 + s * (0.291 + i * 0.551),
        10.211 - (0.291 + i * 0.551) * 0.235,
        -14.59,
        0.061,
        0.074,
        29.971,
        0x956f53,
      )
    for (let i = 0; i < 11; i++)
      base.box(-2.124 + 2.546 * s, 9.776, -7.85 - i * 1.395, 2.49, 0.074, 1.348, 0x273953, 0, -s * 0.231)
  }
  base.box(-2.124, 10.219, -14.589, 0.247, 0.159, 30.041, 0x664a39)
  base.box(-2.117, 9.41, -0.132, 9.218, 1.027, 0.237, straw)
  base.box(-2.117, 10.003, -0.132, 4.783, 0.273, 0.237, straw)
  base.box(4.291, 9.062, -6.818, 5.275, 0.264, 13.632, 0x875f47)
  base.box(8.531, 9.034, -6.838, 3.801, 0.271, 6.559, 0x875f47)
  f.box(0, 4.567, 0.077, 13.047, 4.71, 0.216, straw)
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 2.08
    f.box(x, 3.84, 0.214, 1.987, 2.96, 0.154, 0x263736)
    f.pane(x, 3.84, 0.305, 1.834, 2.778)
    f.box(x - 1.003, 3.949, 0.352, 0.142, 3.466, 0.177, cream)
  }
  f.box(0, 5.544, 0.435, 13.105, 0.24, 1.465, cream)
  sign(f, 0, 0, 5.906, 0.285, 3.21, 0.448)
  marketFront(base.sub(10.328, -6.892, Math.PI / 2))
  upperFront(base.sub(2.853, -16.793, Math.PI / 2), true, 2.974)
  upperFront(base.sub(2.834, -24.563, Math.PI / 2), false, 4.463)
  const side = base.sub(2.823, -19.887, Math.PI / 2)
  side.solid('shell', 0, 2.092, 1.83, 18.462, 0.25, 3.77, 0xc7b69a)
  side.solid('shell', 0, 2.098, 7.12, 2.262, 0.25, 7.188, 0xd1bc9c)
  side.box(0, 3.929, -0.141, 18.462, 3.412, 0.334, 0xd5c9ab)
  for (let j = 0; j < 4; j++) {
    side.box(-6.676 + j * 4.195, 3.558, 0.083, 1.283, 2.626, 0.136, 0x806955)
    side.box(-6.677 + j * 4.195, 3.807, 0.165, 1.175, 1.882, 0.094, 0x4e5450)
    side.pane(-6.677 + j * 4.195, 3.807, 0.222, 1.101, 1.824)
    side.box(-6.202 + j * 4.195, 3.312, 0.267, 0.039, 0.357, 0.068, metal)
    side.box(-6.677 + j * 4.195, 5.023, 0.207, 1.485, 0.178, 0.421, cream)
    side.lamp(-6.677 + j * 4.195, 4.892, 0.45, 1.873)
  }
  // Curved outer run, aligned to the inset between the two upper suites.
  const step = (i) => [0.649 * Math.sin(i * 0.122), 2.235 + ((i + 1) * 3.704) / 23, 7.29 - i * 0.259]
  for (let i = 0; i < 23; i++) {
    const [x, y, z] = step(i)
    if (i % 3 === 0) side.block(x, z, 0.769)
    side.box(x, (y + 2.225) / 2, z, 1.577, y - 2.225, 0.304, 0x79665a, 0, 0, -0.302 * Math.cos(i * 0.122))
    for (const s of S) {
      side.pole(x + 0.739 * s, y + 0.453, z, 0.026, 0.915, metal)
      if (i < 22) {
        const [a, b, c] = step(i + 1)
        side.beam([x + 0.739 * s, y + 0.901, z], [a + 0.739 * s, b + 0.901, c], 0.037, metal)
      }
    }
  }
  for (const s of S) {
    for (let i = 0; i < 4; i++) side.block(s * (1.891 + i * 0.931), 4.842, 0.552)
    side.box(s * 3.297, 2.464, 4.842, 3.855, 0.486, 1.079, 0xb8a489)
    for (let i = 0; i < 8; i++) side.plant(s * (1.674 + i * 0.461), 2.69, 4.814, 1.317, i, true)
  }
}
const dyes = [0xd36154, 0xeeb36a, 0x39679a, 0x14394b, 0x906796, 0x62ad95, 0xf9e5ca, 0xcb7040]
function shirt(g, x, y, z, c) {
  g.put('islandTee', x, y, z, 0.476, 0.606, 0.126, c)
  for (const s of S) g.put('islandTee', x + s * 0.278, y + 0.136, z, 0.18, 0.242, 0.132, c, s * 0.468)
  g.put('oval', x, y + 0.29, z + 0.047, 0.137, 0.063, 0.049, cream)
}
function clothing(g, count) {
  for (let j = 0; j < count; j++) {
    const x = (j - (count - 1) / 2) * 0.659
    shirt(g, x, 2.006, 0.16, dyes[j % 8])
    for (let i = 0; i < 4; i++) {
      const y = 0.263 + i * 0.345
      g.box(x, y, 0, 0.658, 0.036, 0.539, wood)
      for (let k = 0; k < 5; k++)
        g.put(
          'fabric',
          x + 0.018 * Math.sin(i + j + k),
          y + 0.05 + k * 0.056,
          0.033,
          0.532,
          0.055,
          0.443,
          dyes[(j + i + (k % 2)) % 8],
        )
    }
  }
}
function glassFrame(f, e) {
  const { door, rise, gap, height, glassWidth, gapCenter = 0 } = e
  for (const s of S) {
    f.box(gapCenter + s * gap, rise + height / 2, -door, 0.053, height, 0.083, metal)
    const edge = gapCenter + s * gap,
      len = glassWidth / 2 - s * edge
    f.frame(edge + (s * len) / 2, -door).foot(len, 0.092)
    f.box(edge + (s * len) / 2, rise + 0.076, -door, len, 0.152, 0.11, metal)
  }
  f.box(0, rise + height, -door, glassWidth, 0.085, 0.12, metal)
  f.box(0, rise + height + 0.204, -door, glassWidth, 0.327, 0.081, cream)
}
function souvenirs(f) {
  const { frame, box, put, bounce, till } = f,
    h = outletEntry.rise
  glassFrame(f, outletEntry)
  for (let i = 0; i < 3; i++) {
    const y = (i + 1) * 0.153
    put('granite', 1.92, y / 2, -0.544 - i * 0.296, 2.142, y, 0.296, 0xcab597)
    box(1.92, y - 0.021, -0.396 - i * 0.296, 2.14, 0.036, 0.022, brassColor)
  }
  box(1.92, h / 2, -1.553, 2.142, h, 0.538, 0xc9af90)
  for (const [x, w] of [
    [-1.4055, 4.509],
    [3.3255, 0.669],
  ]) {
    frame(x, -0.91).foot(w, 1.816)
    put('granite', x, h / 2, -0.91, w, h, 1.82, 0xb8a68a)
  }
  for (const x of [0.849, 2.991]) {
    for (const z of [-0.375, -1.343]) put('tube', x, z < -1 ? 0.921 : 0.469, z, 0.041, 0.928, 0.041, metal)
    box(x, 1.16, -0.857, 0.045, 0.046, 1.108, metal, 0, 0.444)
  }
  box(0, h / 2, -5.18, 7.32, h, 6.72, 0xd1b990)
  box(0, 3.55, -5.12, 7.31, 0.058, 6.833, 0x252327)
  for (const x of [-2.447, 0, 2.436]) put('light', x, 3.474, -5.118, 0.134, 0.073, 5.949, 0xf7f8ff)
  for (const x of [-2.312, -0.993, 0.316]) box(x, 1.695, -1.833, 0.042, 2.411, 0.08, metal)
  frame(-1.532, -2.226).foot(4.124, 0.711)
  put('metal', -1.554, 2.68, -2.189, 4.081, 0.042, 0.04, metal)
  for (let i = 0; i < 7; i++) {
    const x = -3.218 + i * 0.555,
      c = dyes[(i + 2) % 8]
    put('tube', x, 2.573, -2.18, 0.016, 0.221, 0.016, metal)
    put('aloha', x, 2.197, -2.182, 0.411, 0.534, 0.23, c)
    put('printSkirt', x, 1.478, -2.182, 0.557, 0.982, 0.333, c)
    for (const s of S) put('aloha', x + 0.212 * s, 2.287, -2.182, 0.119, 0.247, 0.193, c, s * 0.415)
  }
  const table = frame(-1.184, -4.599)
  table.foot(1.726, 2.222)
  table.put('board', 0, 0.929, 0, 1.713, 0.916, 2.194, 0x855b38)
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 4; j++) {
      const x = -0.616 + i * 0.306,
        z = -0.729 + 0.478 * j,
        c = [0x603825, 0x8e4a2d, 0xb77639][(i + j) % 3]
      table.put('tube', x, 1.637, z, 0.212, 0.493, 0.212, c)
      table.put('oval', x, 1.704, z + 0.079, 0.202, 0.234, 0.129, c)
      table.box(x, 1.679, z + 0.143, 0.109, 0.034, 0.011, ink)
      for (const s of S) table.put('oval', x + s * 0.047, 1.748, z + 0.129, 0.032, 0.041, 0.018, ink)
    }
  for (let i = 0; i < 7; i++) {
    const z = -3.144 - i * 0.732
    for (let j = 0; j < 4; j++) {
      box(-3.454, 0.748 + j * 0.379, z, 0.412, 0.036, 0.734, wood)
      for (let k = 0; k < 4; k++)
        put(
          'carton',
          -3.369,
          0.915 + j * 0.379,
          z - 0.25 + 0.162 * k,
          0.184,
          0.281,
          0.149,
          dyes[(k + i + j) % 8],
          0,
          0,
          1.571,
        )
    }
    put('oval', -3.576, 2.753, z, 0.094, 0.883, 0.476, dyes[i])
  }
  // Back wall pegboard with postcards, hanging souvenirs and a cooling unit.
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 12; i++) {
      const x = -3.424 + i * 0.274
      box(x, 0.921 + j * 0.236, -8.429, 0.263, 0.218, 0.062, dyes[(i + j) % 8])
      box(x, 0.868 + j * 0.236, -8.389, 0.251, 0.018, 0.024, cream)
    }
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 6; i++) {
      const x = -2.074 + i * 0.358
      put('oval', x, 1.615 + j * 0.142, -7.361, 0.277, 0.127, 0.209, dyes[(i + j) % 8])
      put('tube', x, 1.607 + j * 0.142, -7.259, 0.195, 0.037, 0.158, brassColor)
    }
  const rack = frame(3.334, -5.202, -Math.PI / 2)
  rack.foot(5.275, 0.571)
  clothing(rack, 8)
  frame(-1.069, -7.627).foot(3.975, 0.891)
  put('board', -1.069, 0.954, -7.627, 3.975, 0.992, 0.891, wood)
  till(-0.121, -7.495, 1.457)
  put('logo', 0, 2.642, -8.471, 3.013, 0.499, 0.065, cream)
  box(2.268, 3.061, -8.264, 1.819, 0.396, 0.45, cream)
  for (let i = 0; i < 6; i++) box(2.266, 2.938 + i * 0.032, -8.033, 1.646, 0.013, 0.024, ink)
  bounce(-1.5, 2.865, -2.709, 1.736)
}
const brassColor = 0xc79e59
export function merch(g, w, n, levels, drinks = false) {
  g.box(0, 1.011, -0.209, w, 2.022, 0.069, 0x343337)
  for (let j = 0; j < levels; j++) {
    const y = 0.16 + j * (1.744 / levels)
    g.box(0, y, 0, w, 0.036, 0.491, 0xbeb6a4)
    g.box(0, y - 0.037, 0.237, w, 0.052, 0.021, ink)
    for (let i = 0; i < n; i++) {
      const x = w * ((i + 0.5) / n - 0.5),
        c = dyes[(Math.floor(i / 3) + j * 3) % 8]
      if (drinks) {
        g.put('tube', x, y + 0.148, 0.091, 0.126, 0.258, 0.126, c)
        g.put('tube', x, y + 0.159, 0.091, 0.129, 0.086, 0.129, cream)
        g.put('tube', x, y + 0.299, 0.091, 0.073, 0.046, 0.073, ink)
      } else {
        const band = (Math.floor(i / 3) + 2 * j + Math.round(w * 2)) % 6
        const shape = band % 3 === 1 ? 'retailPack' : 'pouch'
        g.put(
          shape,
          x,
          y + 0.181,
          0.097,
          (w / n) * 0.929,
          0.282 + 0.033 * Math.cos(j),
          0.11,
          shape === 'pouch' ? [0, 0x7c0000, 0xaa0000, 0xcb0000, 0xe70000, 0xff0000][band] : c,
        )
      }
      g.box(x, y - 0.029, 0.251, 0.079, 0.036, 0.008, 0xffc842)
    }
  }
}
export function cooler(f, x, z, a, w) {
  const g = f.frame(x, z, a)
  g.foot(w, 0.682)
  merch(g, w, Math.floor(w / 0.155), 5, true)
  for (let i = 0; i < 3; i++) {
    const u = w * ((i + 0.5) / 3 - 0.5)
    g.put('glass', u, 1.082, 0.31, w / 3 - 0.03, 1.928, 0.016, 0xa9c2cb)
    g.put('metal', u - w / 6, 0.994, 0.328, 0.052, 1.99, 0.066, metal)
    g.box(u - w / 6 + 0.073, 1.144, 0.369, 0.035, 0.568, 0.039, ink)
  }
  g.put('light', 0, 2.129, 0.181, w, 0.164, 0.329, 0xe2f5ff)
}
function pantryInside(f) {
  const { frame, box, put, till, bounce } = f
  glassFrame(f, pantryEntry)
  for (const s of S) {
    frame(1.92 * s, -1.228).foot(1.032, 2.457)
    box(1.92 * s, 1.43, -1.221, 1.027, 2.86, 2.442, cream)
    const door = frame(1.018 * s, -1.896, -s * 0.549)
    door.foot(0.098, 1.219)
    door.put('metal', 0, 1.109, 0, 0.079, 2.218, 1.201, metal)
    for (let i = 0; i < 3; i++)
      door.box(
        -s * 0.048,
        0.417 + 0.687 * i,
        0,
        0.023,
        0.629,
        1.102,
        [0x295884, 0x4f7ca3, 0xab3d2b][(i + (s > 0 ? 1 : 0)) % 3],
      )
    for (let i = 0; i < 9; i++)
      door.box(-s * 0.067, 0.271 + 0.217 * i, 0, 0.017, 0.043, 0.647 + 0.23 * Math.sin(i), cream)
  }
  put('light', 0, 2.728, -1.019, 1.209, 0.067, 0.185, cream)
  put('rug', 0, 0.009, -2.603, 1.208, 0.017, 1.296, 0x383039)
  cooler(f, 1.989, -4.397, -Math.PI / 2, 3.084)
  const counter = frame(-1.32, -4.243)
  counter.foot(1.008, 2.737)
  counter.put('board', 0, 0.488, 0, 0.986, 0.984, 2.722, 0x817463)
  counter.put('granite', 0, 1.012, 0, 1.072, 0.065, 2.745, cream)
  till(-1.124, -3.717, 1.05)
  merch(frame(-2.16, -4.986, Math.PI / 2), 3.879, 18, 5)
  merch(frame(0.013, -6.93), 4.591, 22, 5)
  put('light', 0, 2.665, -4.69, 0.224, 0.073, 2.207, cream)
  put('logo', 0, 2.364, -7.14, 2.548, 0.445, 0.066, ink)
  bounce(0, 2.217, -4.044, 1.416)
}
function abcRoom(f) {
  const { frame, put, box, bounce, till } = f
  for (let i = 0; i < 16; i++)
    for (let j = 0; j < 11; j++) {
      if ((i + j) % 2) box((j - 5) * 0.922, 0.005, -0.458 - 0.897 * i, 0.917, 0.009, 0.891, 0xa0988a)
    }
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 5; j++)
      put('light', (j - 2) * 1.916, 2.854, -1.055 - i * 2.243, 1.674, 0.04, 1.352, cream)
  for (const x of [-3.641, 0.117, 2.533])
    for (const z of [-4.411, -9.61]) {
      const a = frame(x, z)
      a.foot(1.023, 3.504)
      for (const s of S) merch(frame(x + s * 0.231, z, s * 1.571), 3.481, 16, 5, x > 1 && s > 0)
      merch(frame(x, z + 1.757), 0.978, 4, 5)
    }
  const wall = frame(-4.852, -3.65, Math.PI / 2)
  wall.foot(6.627, 0.591)
  clothing(wall, 10)
  for (let i = 0; i < 6; i++) {
    const x = -4.441 + 1.771 * i
    cooler(f, x, -14.062, 0, 1.697)
  }
  const checkout = frame(3.849, -1.263)
  checkout.foot(2.36, 0.839)
  checkout.put('board', 0, 0.512, 0, 2.36, 1.024, 0.839, wood)
  till(3.795, -1.188, 1.03)
  put('logo', 0, 2.476, -14.375, 3.519, 0.491, 0.072, cream)
  bounce(-0.936, 2.316, -4.824, 1.508)
}
function thai(f) {
  const { frame, box, put, bounce } = f
  for (const s of S) {
    const belt = frame(s * 2.692, -3.377)
    belt.foot(0.549, 5.771)
    belt.put('upholstery', 0, 0.352, 0, 0.549, 0.302, 5.771, 0x855242)
    belt.put('upholstery', s * 0.184, 0.823, 0, 0.164, 0.826, 5.777, 0x915b47)
    belt.put('board', s * 0.215, 1.384, 0, 0.096, 0.289, 5.778, wood)
    for (let j = 0; j < 3; j++) {
      const z = -1.337 - j * 1.95,
        g = frame(s * 1.91, z)
      g.foot(0.982, 1.405)
      g.put('granite', 0, 0.775, 0, 0.982, 0.074, 1.403, 0xd2b894)
      g.put('tube', 0, 0.379, 0, 0.157, 0.758, 0.157, wood)
      for (const t of S) {
        const chair = frame(s * 1.091, z + t * 0.378)
        chair.foot(0.451, 0.459)
        for (const a of S) for (const b of S) chair.box(0.193 * a, 0.226, 0.19 * b, 0.042, 0.452, 0.041, wood)
        chair.put('upholstery', 0, 0.479, 0, 0.458, 0.072, 0.458, 0x7a4331)
        for (const t of S) chair.box(-s * 0.21, 0.793, t * 0.184, 0.044, 0.549, 0.04, wood)
        for (let i = 0; i < 5; i++) chair.box(-s * 0.211, 0.739 + i * 0.078, 0, 0.041, 0.049, 0.411, wood)
        g.put('tube', 0, 0.825, t * 0.344, 0.346, 0.035, 0.346, cream)
        g.put('tube', 0.258, 0.925, t * 0.335, 0.081, 0.215, 0.081, metal)
      }
      put('tube', s * 1.826, 2.527, z, 0.017, 0.441, 0.017, ink)
      put('oval', s * 1.826, 2.264, z, 0.316, 0.368, 0.316, 0xe4a152)
      put('spot', s * 1.826, 2.102, z, 0.205, 0.051, 0.205, cream)
    }
    box(s * 2.911, 1.817, -3.39, 0.075, 0.882, 1.498, ink)
    box(s * 2.868, 1.816, -3.39, 0.027, 0.781, 1.399, 0x345b78)
  }
  frame(0.438, -7.03).foot(3.724, 0.83)
  put('board', 0.438, 0.554, -7.03, 3.724, 1.108, 0.83, 0x713c29)
  for (let i = 0; i < 33; i++) box(-1.329 + i * 0.109, 0.513, -6.603, 0.034, 0.926, 0.055, wood)
  for (let j = 0; j < 8; j++) {
    const x = -1.344 + j * 0.404
    put('tube', x, 1.248, -7.088, 0.099, 0.277, 0.099, dyes[j])
    put('tube', x, 1.407, -7.088, 0.047, 0.092, 0.047, metal)
  }
  put('logo', 0.387, 2.034, -8.543, 2.197, 0.533, 0.101, cream)
  for (let i = 0; i < 7; i++) {
    put('tube', 1.348, 1.208, -6.911, 0.269, 0.212, 0.265, 0x4d613c)
    put(
      'oval',
      1.353 + 0.193 * Math.cos(i),
      1.544 + 0.131 * Math.sin(i * 5),
      -6.888 + 0.22 * Math.sin(i),
      0.17,
      0.259,
      0.173,
      dyes[i],
    )
  }
  bounce(0.698, 2.273, -6.23, 1.337)
}
function lounge(f) {
  const { frame, put, box, bounce } = f
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 1.143
    put('board', x, 2.62, -3.897, 0.157, 0.237, 7.789, 0x483126)
    const seat = frame(x * 0.861, -3.988)
    seat.foot(0.487, 0.464)
    seat.put('tube', 0, 0.404, 0, 0.085, 0.811, 0.085, metal)
    seat.put('tube', 0, 0.041, 0, 0.448, 0.077, 0.448, ink)
    seat.put('tube', 0, 0.812, 0, 0.419, 0.119, 0.419, 0x683b38)
    seat.put('ring', 0, 0.329, 0, 0.354, 0.035, 0.354, metal)
  }
  frame(0, -4.919).foot(7.413, 0.966)
  put('board', 0, 0.528, -4.919, 7.413, 1.056, 0.965, 0x613522)
  put('granite', 0, 1.089, -4.919, 7.602, 0.093, 1.138, 0x462f2b)
  put('light', 0, 0.946, -4.414, 7.306, 0.047, 0.028, 0xb847ca)
  put('metal', 0, 1.496, -7.747, 6.887, 2.073, 0.111, 0x70635d)
  for (let j = 0; j < 3; j++) {
    const y = 0.693 + j * 0.462
    put('board', 0, y, -7.343, 6.712, 0.067, 0.674, wood)
    put('light', 0, y + 0.022, -6.989, 6.716, 0.026, 0.034, 0x9251cd)
    for (let i = 0; i < 33; i++) {
      const x = (i - 16) * 0.197,
        h = 0.223 + 0.06 * Math.sin(i * 7 + j)
      put('tube', x, y + 0.04 + h / 2, -7.243, 0.131, h, 0.131, dyes[(i + j) % 8])
      put('tube', x, y + 0.078 + h, -7.243, 0.052, 0.102, 0.052, metal)
      box(x, y + 0.134, -7.175, 0.097, 0.085, 0.015, cream)
    }
  }
  for (const s of S) {
    box(s * 2.631, 2.215, -6.228, 1.411, 0.777, 0.134, ink)
    box(s * 2.631, 2.215, -6.152, 1.326, 0.687, 0.039, 0x603a77)
    put('light', s * 2.635, 2.501, -5.902, 1.469, 0.046, 0.047, 0xf359bf)
    bounce(s * 2.13, 2.311, -5.482, 1.676)
  }
  put('logo', 0, 2.298, -7.188, 2.376, 0.436, 0.072, cream)
}
export const districtRooms = {
  [outlet]: souvenirs,
  [pantry]: pantryInside,
  [corner72]: abcRoom,
  [siam]: thai,
  [bac]: lounge,
}
