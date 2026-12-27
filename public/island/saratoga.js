import { ohana, studioFront, studioPlan, studioViews, studioAtlas } from './ohana.js'
// Saratoga Rd 343 and 339. Map pins lie inside the block. Keep the
// mapped street axes and model the walk in from the pavement. Dimensions
// behind the frontages are estimates from the entrance and counter views.
export const eggs = "Eggs 'n Things",
  arnold = "Arnold's Beach Bar & Grill"
const green = 0x19615b,
  yellow = 0xffdb49,
  cream = 0xfff5dc,
  wood = 0x673a26,
  cane = 0xc68a50,
  iron = 0x242022
export const saratogaViews = {
  [ohana]: studioViews,
  [eggs]: {
    entry: ['343 입구', 0, -0.57, 0, -0.118],
    case: ['기념품 진열대', 0.94, -2.31, -1.26, -0.21],
    desk: ['주문대와 냉장고', -0.9, -3.93, 0.4, -0.106],
    glass: ['접이문 너머 거리', -0.45, -2.35, -2.666, -0.06],
  },
  [arnold]: {
    entry: ['339 골목', 0, -0.6, 0, -0.066],
    garden: ['분수와 티키 간판', 0.51, -5.86, -2.09, -0.173],
    case: ['바와 서핑보드', 0.3, -6.34, -0.08, 0.035],
    glass: ['냉장 진열장', 2.81, -9.05, -0.19, -0.03],
  },
}
export const saratogaFinishes = {
  [ohana]: [0xeeeae3, cream, 0x9a603e, 0.155, 0],
  [eggs]: [0xffebc6, cream, 0x965b3b, 0.146, 0],
  [arnold]: [0x95603b, 0xc48c50, 0x67362b, 0.219, 0],
}
export function saratogaFront(f, name) {
  if (name === ohana) return studioFront(f)
  const cafe = name === eggs,
    w = cafe ? 5.46 : 7.98,
    h = 3.12,
    g = f.sub(0, 0.42),
    door = cafe ? 2.02 : 1.31,
    panes = []
  const span = 8.34
  g.solid('koa', 0, 5.93, 0.09, span, 1.15, 0.43, cafe ? green : wood)
  for (const s of [-1, 1]) {
    const u = (span / 2 + door) / 2,
      len = span / 2 - door
    g.box(s * u, 3.791, 0.008, len, 3.16, 0.213, cafe ? green : wood)
    for (let i = 0; i < len / 0.153; i++)
      g.solid(
        'koa',
        s * (door + 0.07 + i * 0.153),
        3.79,
        0.132,
        0.138,
        3.113,
        0.065,
        cafe ? 0x276761 : 0x8f5a34,
      )
    g.box(s * door, 3.808, 0.193, 0.15, 3.18, 0.26, cafe ? green : wood)
    if (cafe) {
      g.box(s * 3.18, 3.98, 0.19, 1.434, 1.61, 0.128, iron)
      for (let j = -1; j <= 1; j++) g.pane(s * 3.18 + j * 0.46, 3.98, 0.264, 0.41, 1.49)
      g.sign(
        s * 2.56,
        5.92,
        0.32,
        0.62,
        0.244,
        s === 1 ? '339' : '343',
        '#195d55',
        '#ffffff',
        'bold SIZE Georgia',
      )
      panes.push([s * 1.725, -0.047, 0.085, 0.481, 2.421])
      const leaf = g.sub(s * 1.44, 0.085)
      for (const x of [0, s * 0.58]) leaf.box(x, 3.72, 0, 0.098, 2.98, 0.105, green)
      for (const y of [2.4, 5.13]) leaf.box(s * 0.29, y, 0, 0.58, 0.248, 0.12, green)
    } else {
      g.plant(s * 1.82, 2.24, 0.55, 1.26, s, true)
      for (let j = 0; j < 12; j++)
        g.box(s * (1.37 + j * 0.22), 4.97, 0.56, 0.209, 0.68 + (j % 3) * 0.061, 1.03, cane, 0.31)
    }
  }
  if (cafe) {
    g.box(0, 6.39, 0.63, span, 0.18, 1.42, cream)
    for (let i = -24; i <= 24; i++) g.box(i * 0.166, 6.98, 1.21, 0.053, 1.16, 0.072, green)
    g.box(0, 7.54, 1.21, span, 0.109, 0.119, green)
    g.solid('koa', 0, 6.274, 1.32, 2.67, 1.36, 0.09, wood)
    for (let i = -10; i <= 10; i++)
      g.box(i * 0.117, 6.274, 1.38, 0.12, 1.24 * Math.sqrt(1 - (i / 10.55) ** 2), 0.04, yellow)
    g.sign(0, 6.29, 1.415, 2.16, 0.524, eggs, '#ffdb49', '#60362a', 'italic bold SIZE Georgia')
  } else g.sign(0, 5.86, 0.33, 2.52, 0.576, 'ARNOLD’S', '#214839', '#fff9dd', 'bold SIZE Georgia')
  // The opening itself is open air. Glass belongs to the folded leaves
  // and the display coolers inside, never across the passage.
  g.room(0, 2.235 + h / 2, 0, w, h, name, cafe ? 2 : 7, panes, [0, cafe ? 1.39 : door, 0.038, 0])
}
export function saratogaAtlas(c, name) {
  if (name === ohana) return studioAtlas(c)
  const cafe = name === eggs
  const words = cafe
    ? [eggs, 'PANCAKE MIX', 'SARATOGA', 'ORDER HERE']
    : ['ARNOLD’S', 'ORDER HERE', 'ISLAND LAGER', 'LIVE MUSIC']
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  words.forEach((word, i) => {
    c.fillStyle = cafe ? '#ffdb49' : '#174c43'
    c.fillRect(0, 64 * i, 512, 64)
    c.fillStyle = cafe ? '#60362a' : '#ffedba'
    c.font = 'bold 51px Georgia'
    c.fillText(word, 256, 64 * i + 32, 482)
  })
}
function cooler(frame, x, z) {
  const g = frame(x, z)
  g.foot(1.06, 0.8)
  g.box(0, 1.12, 0, 1.06, 2.24, 0.8, iron)
  g.put('light', 0, 2.04, 0.406, 0.942, 0.227, 0.02, cream)
  for (let i = 0; i < 5; i++) {
    const y = 0.235 + i * 0.329
    g.put('metal', 0, y, 0.486, 0.986, 0.032, 0.23, cream)
    for (let j = -3; j <= 3; j++)
      g.put(
        'tube',
        j * 0.128,
        y + 0.139,
        0.479,
        0.105,
        0.235,
        0.105,
        [0xa42824, 0x829b50, 0xffcd50, 0x5086b1][(i + j + 3) % 4],
      )
  }
  for (const s of [-1, 1]) g.put('glass', s * 0.243, 1.031, 0.607, 0.47, 1.67, 0.015, cream)
  g.put('metal', 0, 1.031, 0.62, 0.033, 1.67, 0.04, iron)
}
function shop({ frame, lights, plant, bounce }) {
  const g = frame(0, 0)
  for (const s of [-1, 1]) {
    lights(s * 1.32, -3.35, 5.76)
    const shelf = frame(s * 2.38, -2.49, (-s * Math.PI) / 2)
    shelf.foot(3.99, 0.64)
    shelf.box(0, 0.443, 0, 3.99, 0.886, 0.631, cream)
    shelf.put('metal', 0, 0.914, 0, 4.01, 0.049, 0.662, 0xd9cdb8)
    shelf.put('light', 0, 2.279, 0, 3.83, 0.099, 0.148, cream)
    for (let i = 0; i < 12; i++) {
      const u = -1.72 + i * 0.31
      if (s < 0 ? i >= 6 : i < 6) {
        shelf.box(u, 1.235, 0, 0.281, 0.593, 0.17, i < 3 || i >= 9 ? yellow : cream)
        shelf.put('stallSign', u, 1.29, 0.092, 0.249, 0.067, 0.011, 0xff0000)
        shelf.put('tube', u, 1.561, 0, 0.1, 0.067, 0.028, wood)
      } else
        for (let j = 0; j < 3; j++) {
          const y = 0.957 + j * 0.38
          shelf.box(u, y, 0, 0.309, 0.04, 0.48, cream)
          shelf.put('tube', u, y + 0.134, 0, 0.205, 0.221, 0.205, j === 0 ? green : j === 1 ? cream : wood)
        }
    }
  }
  const desk = frame(0.64, -5.84)
  desk.foot(3.3, 0.881)
  desk.box(0, 0.517, 0, 3.3, 1.034, 0.852, wood)
  for (let i = -15; i <= 15; i++) desk.box(0.104 * i, 0.524, 0.429, 0.062, 0.949, 0.038, 0x885137)
  desk.box(0, 1.057, 0, 3.35, 0.091, 0.934, iron)
  desk.put('stallSign', 0.43, 0.615, 0.459, 1.24, 0.353, 0.023, 0)
  desk.box(0.59, 1.29, 0, 0.122, 0.41, 0.089, iron)
  desk.box(0.59, 1.486, 0, 0.62, 0.371, 0.069, iron, 0.12)
  desk.put('stallSign', -0.5, 1.244, 0.364, 0.536, 0.216, 0.027, 0xffff00)
  for (let i = 0; i < 3; i++) {
    const x = 0.11 + i * 0.61
    g.box(x, 2.023, -7.821, 0.542, 0.814, 0.051, wood)
    for (let j = 0; j < 7; j++)
      g.box(x, 1.742 + j * 0.095, -7.78, 0.29 + 0.09 * Math.sin(i * 3 + j), 0.016, 0.023, cream)
  }
  desk.box(-0.25, 1.29, 0.29, 0.18, 0.35, 0.12, cream)
  desk.box(-0.25, 1.414, 0.36, 0.142, 0.057, 0.017, yellow)
  cooler(frame, -0.77, -7.52)
  g.box(0.84, 1.36, -7.911, 3.67, 2.72, 0.096, 0xe1a538)
  g.box(-2.01, 1.159, -7.906, 1.31, 2.32, 0.14, green)
  g.box(0.78, 0.016, -4.621, 2.06, 0.019, 1.027, 0x352e2b)
  plant(2.32, 0, -5.09)
  bounce(0, 2.1, -4, 3.31)
}
function tiki({ frame, h, plant, bounce }) {
  const g = frame(0, 0)
  for (const s of [-1, 1]) {
    const side = frame(2.65 * s, -2.04)
    side.foot(2.66, 4.08)
    side.box(0, h / 2, 0, 2.66, h, 4.08, wood)
    for (let j = 0; j < 26; j++)
      side.put('tube', -s * 1.33, 0.691, j * 0.155 - 1.94, 0.142, 1.382, 0.142, cane)
    for (let i = 0; i < 4; i++) plant(1.05 * s, 0, -0.69 - i * 0.81)
    for (let i = 0; i < 11; i++)
      g.put(
        'light',
        s * 1.22,
        2.67 - 0.26 * Math.sin(i * 0.63),
        -0.36 - i * 0.41,
        0.084,
        0.115,
        0.084,
        i % 2 ? 0xffaa43 : 0xff738f,
      )
  }
  for (const s of [-1, 1]) {
    const wall = frame(s * 3.913, -8.16, (-s * Math.PI) / 2)
    for (let i = -22; i <= 22; i++) wall.put('tube', i * 0.159, 0.547, 0, 0.129, 1.094, 0.129, cane)
    wall.box(0, 1.134, 0, 7.37, 0.122, 0.174, wood)
    wall.box(0, 2.04, 0, 2.69, 1.25, 0.08, iron)
    wall.put('stallSign', 0, 2.055, 0.069, 2.58, 0.687, 0.034, s > 0 ? 0x00ff00 : 0xffff00)
    for (const z of [-6.68, -9.31]) {
      g.put('tube', s * 2.715, h - 0.332, z, 0.038, 0.664, 0.038, wood)
      g.put('light', s * 2.715, h - 0.746, z, 0.261, 0.253, 0.261, 0xffb356)
      for (let j = 0; j < 12; j++)
        g.put(
          'tube',
          s * 2.715 + 0.163 * Math.cos(j * 0.524),
          h - 0.742,
          z + 0.163 * Math.sin(j * 0.524),
          0.026,
          0.345,
          0.026,
          cane,
        )
    }
  }
  const fountain = frame(-1.99, -4.52, 2.35)
  fountain.foot(1.6, 0.83)
  fountain.box(0, 1.265, -0.315, 1.81, 2.53, 0.109, wood)
  for (let i = -7; i <= 7; i++) fountain.put('tube', i * 0.114, 1.104, -0.21, 0.105, 2.22, 0.105, cane)
  for (const x of [-2.74, -1.58]) plant(x, 0.768, -4.49)
  fountain.put('stallSign', 0, 1.92, 0, 1.54, 0.465, 0.06, 0)
  for (let j = 0; j < 4; j++) {
    fountain.put('tube', 0, 0.21 + j * 0.31, 0, 0.98 - j * 0.173, 0.376, 0.98 - j * 0.173, 0x494940)
    fountain.put('tube', 0, 0.406 + j * 0.31, 0, 0.84 - j * 0.173, 0.029, 0.84 - j * 0.173, 0x779e98)
    if (j) fountain.put('glass', 0, 0.26 + j * 0.31, 0.469 - j * 0.086, 0.16, 0.328, 0.059, cream)
  }
  for (const x of [-2.98, -1.09, 2.27, 2.89]) plant(x, 0.05, -4.84)
  for (let j = -4; j <= 4; j++) g.box(j * 0.89, h - 0.062, -7.94, 0.052, 0.094, 7.72, wood)
  for (let j = 0; j < 9; j++) g.box(0, h - 0.071, -4.33 - 0.894 * j, 7.96, 0.089, 0.051, iron)
  for (const s of [-1, 1]) {
    const board = frame(s * 1.54, -8.68, s * 0.16)
    board.put('oval', 0, h - 0.297, 0, 0.734, 0.137, 2.74, s > 0 ? cream : yellow)
    board.box(0, h - 0.367, 0, 0.032, 0.012, 2.49, wood)
    for (const z of [-0.84, 0.84]) board.put('metal', 0, h - 0.148, z, 0.022, 0.289, 0.022, iron)
  }
  const bar = frame(-0.49, -9.55)
  bar.foot(5.97, 1.06)
  bar.box(0, 0.559, 0, 5.89, 1.118, 0.871, wood)
  for (let i = -29; i <= 29; i++) bar.put('tube', i * 0.099, 0.54, 0.442, 0.084, 1.08, 0.084, cane)
  bar.box(0, 1.139, 0, 5.97, 0.113, 1.053, iron)
  bar.put('metal', 0, 0.264, 0.591, 5.92, 0.044, 0.044, cane)
  bar.put('stallSign', 0.484, 2.337, 0, 1.04, 0.376, 0.051, 0xff0000)
  bar.put('tube', 0.484, 2.76, 0, 0.025, 0.541, 0.025, iron)
  for (const x of [-2.88, -2.05, -1.22, 1.02, 1.85]) {
    const chair = frame(x, -8.52, x * 0.088)
    chair.foot(0.528, 0.531)
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) chair.put('tube', s * 0.192, 0.393, t * 0.185, 0.036, 0.786, 0.036, cane)
      chair.put('tube', s * 0.196, 0.418, 0, 0.028, 0.433, 0.028, cream, 0, Math.PI / 2)
      chair.put('tube', s * 0.196, 1.01, 0.207, 0.034, 0.56, 0.034, cream)
    }
    chair.put('tube', 0, 0.786, 0, 0.496, 0.068, 0.496, 0xbf6655)
    chair.put('oval', 0, 1.18, 0.221, 0.485, 0.381, 0.069, 0xb4604b)
    for (let i = -3; i <= 3; i++) chair.box(i * 0.051, 1.18, 0.262, 0.019, 0.29, 0.013, cream)
  }
  cooler(frame, 2.55, -11.35)
  for (let i = 0; i < 4; i++) {
    const y = 0.693 + i * 0.468
    g.box(-0.66, y, -11.515, 4.89, 0.061, 0.384, wood)
    g.put('light', -0.66, y + 0.066, -11.65, 4.74, 0.082, 0.044, 0xffad50)
    for (let j = 0; j < 28; j++) {
      const seed = i * 71 + j * 19
      if (seed % 13 === 0 || seed % 17 === 0) continue
      const x = -2.94 + j * 0.169 + 0.018 * Math.sin(seed),
        width = 0.094 + 0.031 * Math.abs(Math.cos(seed)),
        shape = seed % 3 === 0 ? 'box' : 'tube',
        c = [0x523421, 0x697b3d, 0xba6e21, 0x538981, 0x876a40][(i * 3 + j) % 5],
        a = 0.218 + 0.061 * Math.sin(seed)
      g.put(shape, x, y + 0.034 + a / 2, -11.45, width, a, width, c)
      g.put('tube', x, y + 0.09 + a, -11.45, 0.054, 0.131, 0.054, c)
      g.box(
        x,
        y + 0.038 + a * 0.47,
        -11.45 - width / 2,
        width * 0.72,
        a * 0.39,
        0.009,
        [cream, 0x711f1f, 0xd9bc88, iron][seed % 4],
      )
    }
  }
  bounce(0, 2.18, -10.67, 3.42)
}
export const saratogaPlans = { [ohana]: studioPlan, [eggs]: shop, [arnold]: tiki }
