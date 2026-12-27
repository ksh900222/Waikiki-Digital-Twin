// Ground-floor units on Lewers. Widths are scaled from the shop photos
// within the street mesh. Keep the service side and the promenade distinct.
import { cooler, shelf } from './central.js'
import { shirts } from './abcMarkets.js'
export const tees = 'Crazy Shirts',
  abc = 'ABC Stores 78',
  chang = "P.F. Chang's"
const wood = 0xb37241,
  chocolate = 0x52332a,
  dark = 0x25232b,
  white = 0xfff6dc,
  red = 0xba3031,
  brass = 0xcd9958,
  R = Math.PI / 2
export const plazaViews = {
  [tees]: {
    entry: ['쇼윈도 사이 입구', 0, -0.55, 0.04, -0.107],
    case: ['접은 셔츠와 전시대', -0.09, -2.134, -0.644, -0.44],
    prints: ['벽면 프린트', 1.72, -4.83, 1.074, -0.043],
    glass: ['마네킹과 광장', 0.13, -4.411, 3.14, -0.112],
  },
  [abc]: {
    entry: ['비치워크 100호 입구', 0, -0.559, -0.12, -0.104],
    case: ['기념품과 목공예', 1.964, -5.94, 1.216, -0.223],
    cooler: ['음료 냉장고', -0.136, -9.122, -0.073, -0.132],
    glass: ['광장과 입구 진열대', 0.25, -3.911, 3.14, -0.156],
  },
}
export const changViews = {
  entry: ['테라스 쪽 입구', 0, -0.55, -0.191, -0.137],
  case: ['계단과 벽화', -0.167, -3.02, -0.68, 0.039],
  booth: ['붉은 벤치 좌석', 3.624, -5.644, 1.024, -0.293],
  glass: ['유리 너머 파라솔', 0.08, -3.812, 2.732, -0.086],
}
export function promenade(f, name, frontage = 10.06) {
  const clothing = name === tees
  const w = clothing ? 7.452 : 8.69,
    r = clothing ? 1.21 : 2.644,
    h = 3.11
  const panes = [
    ...[-1, 1].map((s) => [(s * (w / 2 + r)) / 2, 0, 0.082, w / 2 - r - 0.067, 3.019]),
    [0, 1.211, 0.082, 2 * r - 0.037, 0.613],
  ]
  f.room(0, 3.79, 0.147, w, h, name, clothing ? 2 : 5, panes)
  const trim = clothing ? 0x9c592e : 0x76513a
  f.box(0, 2.215, 2.018, frontage + 0.002, 0.057, 4.12, 0x8c8071)
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 12; i++)
      f.box(
        ((i - 5.5) * frontage) / 12,
        2.247,
        0.251 + j * 0.502,
        frontage / 12 - 0.008,
        0.013,
        0.491,
        [0xc5b49c, 0xb3a795, 0xcdbca6][(i * 7 + j + i * j) % 3],
      )
  for (const s of [-1, 1]) {
    const span = frontage / 2 - w / 2,
      x = s * (frontage / 2 - span / 2)
    f.box(x, 3.907, 0.101, span, 3.52, 0.408, 0xb9a989)
    for (let j = 0; j < 6; j++)
      f.box(x, 2.541 + j * 0.566, 0.328, span - 0.014, 0.556, 0.094, j % 2 ? 0xeee0c6 : 0xe5d7bd)
    for (const u of [w / 2, r]) f.box(s * u, 3.799, 0.261, 0.085, 3.171, 0.134, trim)
    f.solid('glow', s * 2.09, 5.478, 1.183, 0.218, 0.049, 0.218, white)
    f.lamp(s * 2.09, 5.392, 1.183, 4.051)
  }
  f.box(0, 4.662, 0.26, w, 0.111, 0.14, trim)
  f.box(0, 5.427, 0.206, w, 0.227, 0.243, trim)
  f.box(0, 5.64, 0.886, frontage, 0.269, 2.238, wood)
  // Faceted curved balcony and metal rails over the shop entrances.
  const lastRail = frontage > 9 ? 6 : 5
  for (let j = -lastRail; j <= lastRail; j++) {
    const a = j * 0.074
    const g = f.sub(Math.sin(a) * 9.77, Math.cos(a) * 9.77 - 7.506, a)
    g.box(0, 5.733, 0, 0.745, 0.349, 0.337, 0xe7d5ad)
    for (let k = 0; k < 5; k++) g.box(0, 5.992 + k * 0.177, 0, 0.754, 0.033, 0.061, 0x715e50)
    g.pole(0.35, 6.305, 0, 0.037, 0.951, 0x725449)
  }
  if (clothing) {
    f.sign(0, 4.998, 0.394, 2.369, 0.562, 'Crazy Shirts', '#61351f', '#8bc3ea', 'italic bold SIZE Georgia')
  } else f.sign(0, 5.017, 0.419, 4.769, 0.544, 'A B C   S T O R E S', '#704832', '#fff8da', 'bold SIZE Arial')
}
const dyes = [0x134678, 0xa52f2a, 0xf6dfae, 0x3e846e, 0xc8a056, 0x454051]
function tee(g, x, y, z, i) {
  const c = dyes[i % dyes.length]
  g.put('islandTee', x, y, z, 0.439, 0.579, 0.093, c)
  for (const s of [-1, 1]) g.put('fabric', x + s * 0.239, y + 0.17, z, 0.156, 0.213, 0.116, c, s * 0.414)
  g.put('loop', x, y + 0.279, z + 0.03, 0.143, 0.063, 0.128, white)
}
function mannequin(g, i) {
  g.foot(0.674, 0.459)
  g.box(0, 0.045, 0, 0.634, 0.077, 0.452, wood)
  for (const s of [-1, 1]) {
    g.put('oval', s * 0.121, 0.536, 0, 0.132, 0.994, 0.153, white)
    g.put('fabric', s * 0.117, 0.783, 0, 0.2, 0.406, 0.239, 0x466382)
    g.put('oval', s * 0.265, 1.161, 0, 0.092, 0.593, 0.11, white, s * 0.172)
  }
  g.put('tube', 0, 1.549, 0, 0.112, 0.152, 0.112, white)
  tee(g, 0, 1.241, 0, i)
}
function crazy({ frame, wall, lights, desk, slab, rail, B }) {
  const { put, box } = frame()
  for (const s of [-1, 1]) {
    for (const [j, x] of [1.991, 2.93].entries())
      mannequin(frame(s * x, -0.607, -s * 0.157), j + (s > 0 ? 2 : 0))
    const g = frame(s * 1.731, -3.483)
    slab(g, 1.366, 1.754, 0.804, wood)
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const count = 3 + ((i * j + 3) % 3)
        for (let k = 0; k < count; k++)
          g.put(
            k === count - 1 ? 'islandTee' : 'fabric',
            i * 0.414,
            0.836 + 0.055 * k,
            j * 0.519,
            0.381,
            0.413,
            0.052,
            dyes[(i + j + 4) % 6],
            0,
            -R,
          )
      }
    const b = wall(s, -3.484, 0.239)
    b.foot(4.374, 0.463)
    b.put('board', 0, 1.438, -0.194, 4.368, 2.8, 0.076, wood)
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.69
      if (s > 0)
        for (let k = 0; k < 4; k++) {
          b.box(x, 0.528 + 0.563 * k, -0.138, 0.621, 0.508, 0.046, chocolate)
          b.put('islandTee', x, 0.528 + 0.563 * k, -0.088, 0.546, 0.451, 0.062, dyes[(j * 3 + k) % 6])
        }
      else {
        tee(b, x, 1.877, 0.016, j)
        b.put('board', x, 1.342, 0, 0.682, 0.04, 0.438, wood)
        for (let k = 0; k < 5; k++)
          b.put('fabric', x, 1.392 + 0.061 * k, 0, 0.413, 0.057, 0.338, dyes[(j + 3) % 6])
        tee(b, x, 0.823, 0.034, j + 2)
      }
    }
    rail(wall(s, -7.298), 2.404)
    lights(s * 1.117, -4.45, 8.193)
  }
  for (let k = 0; k < 5; k++) box(0, 2.935, -0.812 - k * 1.772, 8.088, 0.154, 0.266, chocolate)
  desk(0.12, B + 1.348, 2.742, wood)
  put('logo', 0, 2.114, B + 0.085, 2.794, 0.429, 0.051, white)
}
function market(f) {
  const { frame, wall, lights, desk, rail, B } = f
  cooler(f, 0, B + 0.462, 0, 6.427, 7)
  for (const s of [-1, 1]) {
    const rack = frame(s * 2.138, -1.198)
    shirts(rack, 2.02)
    rack.put('metal', 0, 1.608, 0, 0.024, 0.458, 0.024, dark)
    rack.box(0, 1.816, 0, 0.49, 0.352, 0.028, white)
    rack.put('logo', 0, 1.818, 0.019, 0.468, 0.146, 0.016, 0x234977)
    rack.put('metal', 0, 2.786, 0.05, 2.103, 0.034, 0.034, dark)
    for (const u of [-0.92, 0.92]) rack.put('metal', u, 2.949, 0.05, 0.023, 0.329, 0.023, dark)
    for (let j = 0; j < 4; j++) tee(rack, (j - 1.5) * 0.503, 2.501, 0.05, j + 1 + s)
    shelf(f, s * 1.332, -6.193, R, 4.641, 4, s + 2, true)
    lights(s * 1.911, -5.771, 10.489)
  }
  rail(wall(-1, -5.692), 3.282)
  shelf(f, -4.388, -9.171, R, 3.015, 5, 4)
  const g = wall(1, -6.55, 0.326)
  g.foot(5.746, 0.58)
  for (let j = 0; j < 4; j++) {
    const y = 0.198 + 0.446 * j
    g.box(0, y, 0, 5.729, 0.042, 0.549, chocolate)
    for (let k = 0; k < 18; k++) {
      const x = (k - 8.5) * 0.313
      if (j === 3 && k < 9) {
        g.put('board', x, y + 0.193, 0.014, 0.252, 0.366, 0.076, wood, 0, -0.127)
        g.put('board', x, y + 0.385, -0.006, 0.075, 0.077, 0.071, wood)
      } else
        for (let m = 0; m < 3; m++)
          g.put(
            'cone',
            x,
            y + 0.083 + m * 0.076,
            0.058,
            0.252,
            0.114,
            0.251,
            m % 2 ? 0x99613c : wood,
            Math.PI,
          )
    }
  }
  desk(2.876, -10.113, 2.431, wood)
}
export const plazaPlans = { [tees]: crazy, [abc]: market }
export function changFront(f, parasol) {
  f.room(
    0,
    3.79,
    0.059,
    12.38,
    3.11,
    chang,
    3,
    [-1, 1].flatMap((s) => [
      [s * 0.729, -0.221, 0.084, 1.391, 2.594],
      [s * 0.729, 1.303, 0.084, 1.391, 0.409],
      ...[2.268, 3.819, 5.37].map((x) => [s * x, 0, 0.084, 1.484, 3.026]),
    ]),
  )
  f.box(0, 2.218, 2.241, 13.214, 0.071, 4.563, 0x958675)
  f.box(0, 5.626, 0.121, 13.194, 0.618, 0.429, 0x282f32)
  f.sign(0, 5.609, 0.358, 4.865, 0.529, "P.F. CHANG'S", '#25282c', '#ffd173', 'bold SIZE Georgia')
  for (const s of [-1, 1]) {
    f.box(s * 6.409, 3.823, 0.143, 0.411, 3.28, 0.468, dark)
    for (const u of [0.031, 1.482, 3.039, 4.592, 6.14]) f.box(s * u, 3.78, 0.185, 0.067, 3.098, 0.117, dark)
    f.box(s * 0.118, 3.396, 0.31, 0.051, 0.618, 0.049, brass)
    f.box(s * 0.738, 4.908, 0.19, 1.456, 0.072, 0.118, dark)
    f.lamp(s * 3.628, 5.188, 0.84, 5.116)
    const g = f.sub(3.765 * s, 2.426)
    g.solid(parasol, 0, 5.137, 0, 1.18, 0.918, 1.18, red, 0, 0, 0, 120)
    g.pole(0, 3.722, 0, 0.058, 2.861, 0xabaaa1)
    g.box(0, 3.028, 0, 1.813, 0.066, 0.862, chocolate)
    for (const a of [-1, 1]) {
      g.box(a * 0.539, 2.642, 0, 0.104, 0.766, 0.104, dark)
      for (const b of [-1, 1]) {
        const x = a * 0.487,
          z = b * 0.823
        g.box(x, 2.733, z, 0.469, 0.088, 0.477, red)
        g.box(x, 3.005, z + b * 0.203, 0.457, 0.478, 0.064, red)
        for (const t of [-1, 1])
          for (const u of [-1, 1]) g.box(x + t * 0.204, 2.51, z + u * 0.211, 0.032, 0.499, 0.037, dark)
        g.block(x, z, 0.343)
      }
    }
    g.block(0, 0, 0.789)
    g.box(0, 3.314, 1.774, 5.038, 0.083, 0.096, dark)
    for (let j = -10; j <= 10; j++) g.box(j * 0.245, 2.781, 1.774, 0.034, 1.04, 0.041, dark)
    for (let j = -3; j <= 3; j++) g.block(j * 0.746, 1.774, 0.376)
  }
}
export function changRoom({ frame, box, put, booth, table, host, B, W }) {
  booth(W - 0.392, -5.976, -R, 9.712, red, 5, dark)
  for (const z of [-2.276, -5.212, -8.351]) table(-2.422, z, chocolate, red, true, 4)
  for (const z of [-2.448, -5.616, -8.679]) table(2.206, z, chocolate, red, false, 2)
  host(0.06, -10.282, 1.943)
  // Lower run parallel to the wall and return over the rear banquette.
  const a = frame(-W + 1.143, -4.742)
  a.foot(1.882, 5.142)
  for (let j = 0; j < 10; j++) {
    const z = 2.352 - 0.365 * j,
      y = 0.172 * (j + 1)
    a.box(0, y / 2, z, 1.758, y, 0.367, chocolate)
    a.box(0, y, z, 1.803, 0.039, 0.371, white)
    a.put('metal', 0.841, y + 0.425, z, 0.037, 0.859, 0.031, dark)
  }
  a.box(0.841, 1.818, 0.701, 0.048, 0.067, 3.719, brass, 0, 0.44)
  a.box(0, 0.858, -1.873, 1.811, 1.716, 1.384, dark)
  for (let j = 0; j < 8; j++) {
    const x = -W + 2.203 + j * 0.342,
      y = 1.714 + 0.168 * j
    box(x, y, -6.624, 0.347, 0.139, 1.374, dark)
    box(x, y + 0.068, -6.624, 0.348, 0.033, 1.377, white)
    if (j < 4) put('metal', x, y + 0.491, -5.987, 0.031, 0.856, 0.031, brass)
  }
  // Sloping stringer below the return, capped guard up to the soffit.
  put('metal', -W + 3.396, 2.149, -5.989, 3.026, 0.158, 0.113, dark, 0.457)
  put('metal', -W + 2.716, 2.858, -5.987, 1.523, 0.066, 0.066, brass, 0.457)
  a.box(0.841, 2.569, -1.873, 0.058, 0.062, 1.425, brass)
  const g = frame(-W + 0.057, -4.837, R)
  g.box(0, 1.527, 0, 6.069, 3.051, 0.055, red)
  for (let i = -3; i <= 3; i++)
    g.put(
      'loop',
      i * 0.83,
      1.441 + 0.336 * Math.sin(i),
      0.047,
      1.513,
      1.699,
      0.429,
      i % 2 ? brass : chocolate,
    )
  for (let i = -3; i <= 3; i++)
    for (let j = 0; j < 3; j++)
      put('loop', i * 1.04 + j * 0.326, 1.264 + j * 0.506, B + 0.038, 1.077, 1.083, 0.318, brass)
}
