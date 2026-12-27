import { upstairsWalk } from './beachArc.js'
import { upper408 } from './lew408.js'
import { Batch } from '../geometry.js'
// Cooper Commercial Property, 413 Seaside. The lower-level existing plan
// (https://static1.squarespace.com/static/5432d112e4b0cf865eae6e2b/t/552de664e4b00fcead374ec3/1429071460233/413-Seaside-Exist-Floor-Plans-Lower.pdf)
// predates the restaurants. Keep the open court and covered walk between
// the two wings. Counter runs, furnishings and the 407 footprint are inferred.
export const aloh = 'ALOH Health Bar & Cafe',
  zigu = 'Zigu',
  nature = 'natuRe waikiki',
  tapas = 'Tapas Restaurant & Lanai Bar'
export const upperTenant = (name) => name === nature || name === tapas || upper408(name) || upstairsWalk(name)
export const cooperViews = {
  [aloh]: {
    entry: ['알로하 카페 주문대', -0.28, -0.46, 0.03, 0.024],
    case: ['흰 스툴과 대리석 상판', 0.36, -1.51, 0.31, 0.037],
    salon: ['커피 머신과 선반', -2.68, -2.97, 0.618, 0.04],
    glass: ['광장과 접이문', 1.86, -2.48, -2.89, -0.015],
  },
  [zigu]: {
    entry: ['중정 옆 복도', 0.52, -0.62, -0.18, 0.041],
    case: ['사케 바 모서리', 1.69, -2.387, 0.934, 0.052],
    salon: ['중정과 벽난로', -0.47, -3.29, -0.675, -0.09],
    glass: ['카운터와 길가 창', 2.57, -4.9, 2.926, 0.03],
  },
  [nature]: {
    entry: ['2층 다이닝', 0.19, -0.62, 0.08, 0.026],
    case: ['셰프 카운터', 0.16, -2.24, -1.144, -0.062],
    salon: ['창가 테이블', 0.57, -5.75, 0.636, -0.09],
    glass: ['2층 창문', 0.42, -3.5, 2.887, 0.005],
  },
  [tapas]: {
    entry: ['2층 바', 0.12, -0.49, -0.232, 0.027],
    case: ['붉은 스툴과 진열장', 0.343, -2.47, -1.218, -0.032],
    salon: ['야자 무늬 벽면', 0.574, -4.44, 0.292, 0.054],
    glass: ['발코니와 보도', 0.43, -4.01, -2.919, -0.04],
  },
}
const ink = 0x242326,
  white = 0xf5f0de,
  wood = 0x8b5433,
  black = 0x161719,
  steel = 0xa5a5a1,
  gold = 0xc69b59,
  sides = [-1, 1]
// Metres in the Seaside frame of OSM building 1082574091. The red L,
// stepped brown roof and the blue hip are visible in the 2023 aerial.
export function cooperRoofs(scene) {
  const tiles = new Batch(),
    a = -2.2974,
    c = Math.cos(a),
    s = Math.sin(a)
  const point = (x, y, z) => [32 + x * c + z * s, y, -387.85 - x * s + z * c]
  function hip(x, z, w, d, y, rise, color) {
    const outer = [
      [-1, 1],
      [1, 1],
      [1, -1],
      [-1, -1],
    ]
    const edge = (i, t) =>
      point(
        x + outer[i][0] * (w / 2 - t * (Math.min(w, d) / 2 - 0.035)),
        y + rise * t,
        z + outer[i][1] * (d / 2 - t * (Math.min(w, d) / 2 - 0.035)),
      )
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      for (let k = 0; k < 18; k++) {
        const t = k / 18,
          b = (k + 1) / 18
        tiles.quad(edge(i, t), edge(j, t), edge(j, b), edge(i, b), k % 3 ? color : color - 0x060605)
      }
      const [u, , v] = edge(i, 0),
        [r, , q] = edge(j, 0)
      tiles.quad([u, y - 0.65, v], [r, y - 0.65, q], edge(j, 0), edge(i, 0), 0xe6d5bf)
    }
  }
  hip(-0.05, -11.1, 9.22, 24.91, 8.98, 1.448, 0xa14432)
  hip(-3.48, -19.42, 15.954, 8.581, 8.94, 1.43, 0x9e4233)
  hip(11.795, -10.62, 12.645, 10.039, 8.924, 1.29, 0x654137)
  hip(11.607, -2.454, 8.738, 9.923, 8.861, 1.318, 0x674739)
  hip(11.268, -17.444, 11.908, 8.841, 8.936, 1.091, 0x705346)
  hip(28.664, -10.483, 12.384, 24.661, 8.932, 1.345, 0x325774)
  tiles.add(scene)
}
export function cooperBay(x, z) {
  return Math.hypot(x - 25.2, z + 378.1) < 0.11 || Math.hypot(x - 11.18, z + 360.48) < 0.11
}
// Short lettering shares an atlas cell, including the two rows of ALOH.
function signs(ctx, w, h) {
  const marks = ['Z I G U', 'natuRe', 'A L', 'O H', 'TAPAS']
  marks.forEach((t, i) => {
    ctx.fillStyle = i < 2 ? '#f5f0de' : i === 4 ? '#242326' : '#634954'
    ctx.fillRect((i * w) / 5, 0, w / 5, h)
    ctx.fillStyle = i < 2 ? '#201c19' : '#fff9e9'
    ctx.font = i === 1 ? '31px Georgia' : i === 2 || i === 3 ? '29px Arial' : 'bold 29px Arial'
    ctx.fillText(t, ((i + 0.5) * w) / 5, h / 2, w / 5 - 6)
  })
}
function mark(f, i, x, y, z, w, h) {
  f.sign(x, y, z, w, h, signs, undefined, undefined, undefined, i / 5 + 0.004, (i + 1) / 5 - 0.004)
}
function windowRow(f, name, w, y, h, open, edges) {
  const panes = []
  for (const [i, u] of edges.entries()) {
    f.box(u, y + h / 2, 0.049, 0.074, h, 0.139, ink)
    if (!i) continue
    const v = edges[i - 1],
      x = (u + v) / 2
    if (open.includes(i)) continue
    panes.push([x, 0.015, 0.051, u - v - 0.079, h - 0.131])
    for (const dy of [0.065, h - 0.05]) f.box(x, y + dy, 0.053, u - v, 0.096, 0.14, ink)
  }
  f.room(0, y + h / 2, 0, w, h, name, 3, panes, [0, 0.92, 0.056, 0])
}
function rail(f, x, y, z, w, c) {
  for (const h of [0, 0.89]) f.box(x, y + h, z, w, 0.064, 0.08, c)
  const n = Math.ceil(w / 0.166)
  for (let i = 0; i <= n; i++) f.box(x + w * (i / n - 0.5), y + 0.444, z, 0.036, 0.881, 0.041, c)
}
// First-floor restaurant and the dining room over its enclosed wing.
export function cooperFront(base) {
  const f = base.sub(-2.96, 0.719)
  windowRow(
    f,
    zigu,
    14.16,
    2.235,
    3.27,
    [1, 2, 3, 4, 5],
    [-7.08, -5.31, -3.54, -1.77, -0.62, 1.11, 2.45, 3.64, 4.8, 5.98, 7.08],
  )
  f.box(-3.86, 3.002, 0.102, 6.42, 1.539, 0.198, white)
  for (let i = 0; i < 40; i++) f.box(-7 + i * 0.159, 4.44, 0.09, 0.042, 1.371, 0.087, wood)
  f.box(1.779, 3.857, 0.16, 1.3, 3.268, 0.284, white)
  mark(f, 0, 1.78, 3.95, 0.316, 1.107, 0.293)
  f.lamp(1.775, 4.403, 0.446, 2.8)
  f.box(3.978, 5.576, 0.29, 6.72, 0.237, 1.79, 0x753825, 0.084)
  f.box(3.285, 7.227, 0.08, 7.79, 3.515, 0.23, white)
  const upper = f.sub(3.285, 0.246)
  windowRow(upper, nature, 6.63, 5.914, 2.76, [], [-3.315, -2.16, -1.08, 0, 1.08, 2.16, 3.315])
  upper.box(0, 6.322, 0.147, 6.71, 0.825, 0.138, white)
  mark(upper, 1, -2.187, 6.362, 0.223, 1.74, 0.419)
  upper.box(0, 8.954, 0.269, 8.2, 0.246, 1.33, 0x923f2e, 0.135)
  for (const x of [-0.671, 7.092]) f.box(x, 5.581, 0.117, 0.144, 6.713, 0.397, white)
  f.pole(6.13, 4.831, 0.763, 0.036, 1.23, black)
  f.solid('ball', 6.13, 4.262, 0.763, 0.599, 1.07, 0.599, white)
  for (let i = 0; i < 11; i++)
    f.pole(6.13, 3.905 + i * 0.071, 0.763, 0.596 * Math.sqrt(1 - ((i - 5) / 7.5) ** 2), 0.016, 0xd1b999)
  mark(f, 0, 6.13, 4.297, 1.067, 0.399, 0.213)
  f.lamp(6.13, 4.396, 1.09, 2.36)
  for (const x of [-4.187, 4.912]) {
    f.box(x, 2.443, 1.534, 3.22, 0.44, 0.657, 0x79543c)
    for (let j = -5; j <= 5; j++)
      f.plant(x + 0.279 * j, 2.631, 1.544, 0.615 + 0.135 * Math.cos(j * 9), j + 12, true)
    for (let j = -1; j <= 1; j++) f.block(x + j, 1.54, 0.617)
    f.shade(x, 1.55, 1.678, 0.56)
  }
  f.box(-3.7, 2.185, -7.618, 7.26, 0.12, 15.47, 0xc3b9a5)
  f.box(9.021, 2.184, -3.196, 3.88, 0.103, 9.666, 0xbab19c)
  for (let i = 0; i < 16; i++) f.box(8.728, 2.243, -7.597 + i * 0.518, 3.263, 0.017, 0.011, 0x877d70)
  f.box(8.766, 3.403, -5.655, 3.512, 2.339, 0.125, wood)
  for (let j = 0; j < 28; j++) f.box(7.164 + 0.121 * j, 3.43, -5.542, 0.071, 2.335, 0.083, 0xbf9b71)
  f.box(8.273, 2.54, -0.434, 1.609, 0.66, 1.166, wood)
  for (let j = 0; j < 5; j++) f.plant(7.582 + 0.279 * j, 2.853, -0.145, 0.662, j + 9, true)
  for (let i = 0; i < 8; i++) f.plant(-6.802, 2.228, -1.5 - i * 1.623, 1.651, i + 1, true)
}
function terraceSeat(f, x, z) {
  const g = f.sub(x, z)
  g.block(0, 0, 0.588)
  g.shade(0, 0, 0.79, 0.51)
  g.pole(0, 2.94, 0, 0.709, 0.046, white)
  g.pole(0, 2.566, 0, 0.043, 0.714, white)
  g.pole(0, 2.254, 0, 0.399, 0.042, white)
  for (const s of sides) {
    g.box(s * 0.505, 2.657, 0, 0.369, 0.045, 0.384, white)
    g.box(s * 0.689, 2.94, 0, 0.04, 0.185, 0.386, white)
    for (const t of sides)
      for (const r of sides) g.box(s * 0.513, 2.465, r * 0.176, 0.022, 0.617, 0.023, white, 0, t * 0.624)
  }
}
export function cafeFront(base) {
  const f = base.sub(1.236, 0.86)
  f.box(0.26, 2.179, 0.125, 14.564, 0.115, 6.756, 0xc3b399)
  for (let j = 0; j < 12; j++) f.box(0.26, 2.239, 3.355 - j * 0.53, 14.56, 0.009, 0.016, 0x988976)
  for (let i = 0; i < 4; i++) {
    const x = 3.87 + i * 0.769
    f.box(x, 2.422, 0.017, 0.77, 0.423, 1.27, 0x765942)
    f.plant(x, 2.61, 0.391, 1.844, i + 8, true)
    f.block(x, 0.399, 0.568)
  }
  windowRow(f, aloh, 6.32, 2.235, 2.839, [3], [-3.16, -2.19, -1.1, 1.1, 2.098, 3.16])
  for (const s of sides) {
    const g = f.sub(s * 1.114, 0.04, s * 1.468)
    g.pane(-s * 0.52, 3.565, 0, 1.012, 2.531)
    for (const x of [0, -s * 1.034]) g.box(x, 3.585, 0, 0.065, 2.697, 0.076, black)
    for (const y of [2.284, 3.227, 4.896]) g.box(-s * 0.514, y, 0, 1.046, 0.069, 0.077, black)
    f.box(s * 3.2, 3.721, 0.077, 0.177, 3.021, 0.322, white)
  }
  f.box(0, 5.216, 0.822, 6.61, 0.326, 2.63, white)
  f.box(0, 5.248, 2.102, 2.506, 0.833, 0.196, white)
  for (const s of sides) mark(f, s === 1 ? 3 : 2, 0, 5.237 - s * 0.169, 2.212, 0.648, 0.339)
  f.lamp(-0.93, 5.71, 2.32, 3)
  f.lamp(0.93, 5.71, 2.32, 3)
  terraceSeat(f, 1.827, 1.637)
  terraceSeat(f, 2.184, 2.939)
  f.box(-4.588, 3.75, -2.076, 2.692, 3.134, 0.36, ink)
  f.box(-3.321, 3.788, 0.373, 0.171, 3.232, 2.586, ink)
  for (let i = 0; i < 8; i++)
    f.box(-4.534, 4.551 + i * 0.137, 0.104 - i * 0.253, 2.15, 0.146, 0.271, 0x756d65)
  f.box(-4.534, 3.614, -0.976, 2.145, 1.91, 2.234, ink)
  for (const s of sides) {
    for (let i = 0; i < 3; i++)
      f.box(-4.53 + s * 1.011, 2.78 + i * 0.412, 2.403 - i * 0.808, 0.043, 0.919, 0.042, ink)
    f.beam([-4.53 + s * 1.014, 4.408, 0.21], [-4.53 + s * 1.014, 5.412, -1.599], 0.036, ink)
  }
  f.box(-3.308, 4.055, -1.228, 0.163, 2.937, 2.451, ink)
  for (const x of [-4.96, -4.03]) f.block(x, 1.923, 0.546)
  f.box(-4.57, 4.474, -0.3, 2.253, 0.172, 1.443, ink)
  for (let i = 0; i < 8; i++)
    f.box(-4.53, 2.289 + i * 0.144, 2.295 - i * 0.282, 2.15, 0.16 + i * 0.288, 0.297, 0x92847a)
  for (const s of sides)
    f.beam([-4.53 + s * 1.017, 3.213, 2.42], [-4.53 + s * 1.017, 4.409, 0.21], 0.039, ink)
  f.box(-5.01, 5.971, 0.186, 3.711, 0.993, 0.377, ink)
  for (const x of [-4.102, -5.207]) {
    f.box(x, 6.887, 0.136, 1.024, 0.761, 0.494, 0xc0bbb1)
    f.solid('pole', x, 6.902, 0.409, 0.586, 0.057, 0.586, 0x3e3e3d, Math.PI / 2)
    for (let i = -3; i <= 3; i++) f.box(x, 6.902 + i * 0.081, 0.446, 0.604, 0.017, 0.024, steel)
  }
  for (const x of [-5.877, -3.432]) f.box(x, 7.238, 0.229, 0.146, 2.163, 0.146, black)
  mark(f, 4, -4.545, 5.938, 0.393, 1.661, 0.43)
  windowRow(f, tapas, 6.32, 5.411, 2.728, [3], [-3.16, -2, -0.92, 0.92, 2, 3.16])
  rail(f, 0, 5.447, 2.048, 6.51, 0x514e4f)
  for (const s of sides) f.box(s * 3.174, 6.788, 0.207, 0.223, 2.923, 0.46, ink)
  f.box(-1.272, 8.281, 0.572, 10.473, 0.32, 2.863, 0x4e3833, 0.114)
  for (const x of [-1.476, 1.488]) {
    f.pole(x, 6.541, 1.309, 0.045, 2.238, steel)
    for (let i = 0; i < 12; i++) f.pole(x, 7.54 - i * 0.024, 1.309, 0.193 + i * 0.177, 0.03, 0xeee7d6)
    f.pole(x, 6.144, 1.309, 0.737, 0.071, wood)
  }
  for (let i = 0; i < 6; i++)
    f.box(
      -3.311,
      7.286 - i * 0.12,
      1.09,
      1.099,
      0.131,
      0.045,
      [0xce352a, 0xff7625, 0xffda29, 0x329751, 0x344aaa, 0x732985][i],
      0,
      0.04,
      -0.33,
    )
}
export function shuttered(base) {
  const f = base.sub(0, 0.757),
    peach = 0xbe8e78,
    paint = 0x794c3e
  f.box(0, 3.79, 0, 22.87, 3.18, 0.58, peach)
  f.box(0, 6.977, 0, 22.87, 3.208, 0.55, 0xe5d2aa)
  for (let i = 0; i < 10; i++) {
    const x = -0.915 + i * 1.241
    f.box(x, 3.857, 0.35, 1.225, 2.81, 0.091, i % 3 ? peach : 0xab7865)
    f.box(x, 3.67 + 0.13 * Math.cos(i * 4), 0.417, 1.24, 1.59 + 0.257 * Math.sin(i * 4), 0.065, paint)
    if (i % 3 === 1) f.box(x, 3.713, 0.461, 0.591, 0.309, 0.029, 0xd79654)
  }
  f.box(-3.581, 3.71, 0.361, 3.873, 2.976, 0.161, 0x302b29)
  for (let j = 0; j < 18; j++) f.box(-5.388 + j * 0.213, 3.66, 0.472, 0.023, 2.89, 0.034, steel)
  f.box(-3.58, 5.105, 0.637, 4.108, 0.641, 0.893, 0x383335, 0.287)
  for (let i = 0; i < 6; i++) f.box(-6.347 + 2.51 * i, 6.551, 0.341, 2.368, 2.139, 0.098, 0x252329)
  f.box(1.19, 5.483, 0.671, 15.929, 0.257, 1.47, 0xcdbeaa)
  for (let i = 0; i < 6; i++) {
    const x = -6.73 + i * 3.174
    f.box(x, 6.894, 1.321, 0.063, 2.907, 0.073, ink)
    if (i < 5) rail(f, x + 1.586, 5.629, 1.313, 3.167, ink)
  }
  for (let i = 0; i < 6; i++) {
    const x = -7.262 + i * 1.5
    f.plant(x, 2.199, 1.916, 0.775, i + 5, true)
  }
  const end = f.sub(-11.369, -5.44, -Math.PI / 2)
  end.box(0, 3.738, 0, 11.531, 3.112, 0.473, 0x706861)
  for (let j = -5; j <= 5; j++) end.box(j, 3.668, 0.272, 0.047, 2.931, 0.12, steel)
  for (let i = 0; i < 14; i++)
    end.box(2.644 - i * 0.315, 2.335 + i * 0.201, 0.976, 0.341, 0.144, 1.212, 0x7b7977)
  end.beam([2.644, 3.26, 1.551], [-1.447, 5.87, 1.551], 0.043, steel)
  f.box(1.17, 8.134, 0.947, 16.06, 0.161, 1.81, 0x1a304b, 0.082)
  f.box(0, 8.77, 0.14, 23.655, 0.523, 2.879, 0x304f69, 0.229)
}

export function courtRoof({ box, put }) {
  // The roof stops at the 5'8" covered walk. Continue across the rear wing.
  box(3.49, 3.312, -10.88, 7.36, 0.084, 21.79, white)
  box(-3.63, 3.312, -18.19, 6.93, 0.084, 7.15, white)
  put('sky', -3.652, 6.711, -7.319, 7.01, 0.081, 14.739, white)
  for (const s of sides) box(-3.63, 4.95, -7.324 + s * 7.307, 7.043, 3.43, 0.083, white)
  box(-7.051, 4.969, -7.328, 0.091, 3.487, 14.65, white)
  box(-0.212, 4.955, -7.328, 0.134, 3.418, 14.65, white)
  for (let i = 0; i < 7; i++) {
    const z = -1.07 - 2.047 * i
    box(-0.291, 4.869, z, 0.049, 1.646, 1.741, 0x483e36)
    box(-0.336, 4.87, z, 0.044, 1.503, 1.611, 0x272a2b)
    for (let j = -1; j < 2; j++) box(-0.364, 4.87, z + j * 0.463, 0.038, 1.535, 0.042, wood)
  }
}
export function izakaya(f) {
  const { box, put, frame } = f
  // A 48' court with the masonry barbecue along the driveway wall.
  put('granite', -3.64, 0.004, -7.322, 6.874, 0.021, 14.61, 0xbcb5a7)
  for (let i = 0; i < 23; i++) box(-3.64, 0.016, -0.624 - i * 0.624, 6.868, 0.006, 0.012, 0x948c79)
  for (let i = 0; i < 10; i++) box(-6.677 + i * 0.657, 0.016, -7.33, 0.014, 0.006, 14.54, 0x968978)
  for (let j = 0; j < 9; j++) f.planter(-6.672, -1.331 - 1.408 * j)
  const hearth = frame(-6.45, -7.12, Math.PI / 2)
  hearth.foot(1.673, 1.11)
  hearth.box(0, 0.585, 0, 1.689, 1.17, 1.063, white)
  hearth.box(0, 0.732, 0.536, 1.21, 0.618, 0.046, ink)
  hearth.put('cone', 0, 1.559, 0, 1.471, 0.875, 1.124, white)
  hearth.box(0, 2.172, 0, 0.49, 0.638, 0.53, white)
  for (const s of sides) hearth.box(s * 0.216, 2.643, 0, 0.061, 0.339, 0.5, white)
  hearth.box(0, 2.826, 0, 0.651, 0.084, 0.628, white)
  for (const z of [-2.107, -4.809, -9.201, -11.789]) f.round(-5.484, z, 0.478, ink, ink, 2)
  const bench = frame(-3.549, -7.281)
  bench.foot(0.568, 8.55)
  bench.box(0, 0.232, 0, 0.569, 0.464, 8.55, ink)
  bench.put('upholstery', 0, 0.489, 0, 0.547, 0.086, 8.55, black)
  bench.box(-0.251, 0.782, 0, 0.069, 0.532, 8.548, ink)
  bench.box(-0.244, 1.08, 0, 0.081, 0.043, 8.554, wood)
  for (let i = 0; i < 6; i++) {
    const z = -3.884 - i * 1.338
    const g = frame(-2.917, z)
    g.foot(0.78, 1.06)
    g.box(0, 0.373, 0, 0.094, 0.736, 0.104, ink)
    g.put('board', 0, 0.766, 0, 0.773, 0.071, 1.074, 0xe7b478)
    f.chair(-2.31, z, Math.PI / 2, ink)
    f.setting(g, -0.193, 0)
  }
  for (const z of [-1.697, -6.173, -10.046, -14.57]) {
    const post = frame(1.461, z)
    post.foot(0.202, 0.237)
    post.box(0, 1.62, 0, 0.202, 3.25, 0.237, wood)
  }
  for (let i = 0; i < 19; i++) box(3.426, 3.161, -0.516 - i * 0.759, 7.288, 0.21, 0.108, 0x452d21)
  for (let i = 0; i < 5; i++) {
    const z = -2.116 - i * 2.527
    f.lamp(0.57, z, 0.252, 2.38)
    box(-0.207, 3.051, z, 0.194, 0.384, 0.141, wood)
  }
  f.bottles(6.818, -7.542, -Math.PI / 2, 6.194, 3)
  f.bar(4.123, -7.89, -Math.PI / 2, 6.481, black, wood, 0x655849)
  f.bar(5.565, -4.306, 0, 2.881, black, wood, 0x655849)
  f.taps(4.23, -6.6, -Math.PI / 2)
  for (const [x, z, a, len] of [
    [4.157, -7.85, -Math.PI / 2, 6.767],
    [5.55, -4.263, 0, 2.911],
  ]) {
    const g = frame(x, z, a)
    g.put('board', 0, 2.24, 0, len, 0.137, 0.825, wood)
    for (const s of sides) g.box(0, 2.961, s * 0.381, len, 0.078, 0.053, ink)
    for (let i = 0; i < Math.floor(len / 0.27); i++) {
      const u = -len / 2 + 0.136 + i * 0.27
      g.box(u, 2.619, 0.363, 0.016, 0.684, 0.014, black, 0, 0, 0.38)
      g.put('tube', u, 2.474, 0, 0.141, 0.338, 0.141, i % 3 ? 0x27322a : 0xb67a38)
      g.put('tube', u, 2.696, 0, 0.061, 0.132, 0.061, ink)
      if (i % 4 === 0) g.put('spot', u, 2.159, 0, 0.11, 0.017, 0.11, 0xffdd9f)
    }
  }
  f.bounce(3.912, 2.063, -4.132, 1.939)
  f.kitchen(4.601, -13.801, 4.121)
  f.host(1.999, -13.21)
  for (const x of [-5.21, -2.51, 2.47, 5.336])
    for (const z of [-16.257, -19.58]) f.table(x, z, wood, ink, false, 4)
  f.booth(-0.02, -21.351, 0, 12.97, ink, 0)
  for (const z of [-13.219, -14.145]) f.planter(-4.697, z)
  for (let i = 0; i < 13; i++) box(-6.922 + i * 0.196, 1.6, -14.55, 0.102, 3.2, 0.098, wood)
  for (let i = 0; i < 12; i++) {
    box(-6.878, 2.411, -0.657 - i * 1.213, 0.043, 1.57, 0.064, ink)
    for (let j = 0; j < 5; j++)
      put(
        'oval',
        -6.779,
        2.493 + 0.449 * Math.sin(i + j),
        -0.547 - i * 1.212 - j * 0.189,
        0.238,
        1.169,
        0.137,
        j % 2 ? 0x316932 : 0x61843b,
        0.215,
        0.179 * j,
      )
  }
  for (const z of [-4.902, -8.904, -12.906])
    for (let j = 0; j < 19; j++) {
      const x = -6.647 + j * 0.345,
        y = 3.372 + 0.618 * ((j - 9) / 9) ** 2
      box(x, y, z, 0.357, 0.016, 0.017, black, (j - 9) * 0.044)
      if (j % 2 === 0) put('spot', x, y - 0.061, z, 0.078, 0.117, 0.078, 0xffdc9a)
    }
  for (const x of [3.666, 5.662]) f.table(x, -1.622, wood, ink, false, 2)
  for (let i = 0; i < 6; i++) f.put('glass', 4.036, 1.204, -5.159 - i * 0.351, 0.106, 0.224, 0.098, white)
}
export function healthBar(f) {
  const { put, box } = f
  const bar = f.frame(0.35, -4.145)
  bar.foot(5.159, 0.858)
  bar.box(0, 0.512, 0, 5.159, 1.024, 0.845, 0x603d2f)
  bar.put('granite', 0, 1.043, 0, 5.23, 0.074, 0.972, white)
  for (let i = -13; i <= 13; i++)
    bar.put('board', i * 0.157, 0.51, 0.434, 0.159, 1.23, 0.022, i % 3 ? 0x855d45 : 0x654632, -0.61)
  for (let j = 0; j < 5; j++) {
    const x = -1.042 + j * 0.812
    const g = f.frame(x, -3.313)
    g.foot(0.421, 0.444)
    g.put('tube', 0, 0.029, 0, 0.429, 0.058, 0.429, white)
    g.put('tube', 0, 0.388, 0, 0.051, 0.752, 0.051, white)
    g.put('loop', 0, 0.273, 0, 0.38, 0.39, 0.359, white, 0, Math.PI / 2)
    g.put('tube', 0, 0.726, 0, 0.381, 0.082, 0.381, white)
    g.put('tube', 0, 0.783, 0, 0.376, 0.043, 0.376, 0xb6885f)
  }
  f.till(-1.731, -4.12, 1.086)
  f.island(-1.499, -7.43, 0, 3.092, white, white)
  for (let i = 0; i < 3; i++) {
    const x = -2.488 + i * 0.93
    put('metal', x, 1.354, -7.397, 0.661, 0.571, 0.592, 0x53504a)
    box(x, 1.291, -7.07, 0.539, 0.314, 0.173, black)
    for (const s of sides) put('tube', x + s * 0.122, 1.208, -6.97, 0.106, 0.122, 0.106, white)
    box(x, 1.682, -7.075, 0.648, 0.044, 0.042, gold)
  }
  for (let i = 0; i < 22; i++)
    put('board', 0.263 + i * 0.132, 1.42, -8.077, 0.101, 2.758, 0.082, i % 3 ? 0x82593d : 0x684c38)
  put('logo', 1.657, 1.905, -8.008, 2.397, 0.465, 0.048, white)
  for (let i = 0; i < 3; i++) {
    box(-1.552, 1.91 + i * 0.303, -7.942, 2.866, 0.05, 0.332, wood)
    for (let j = 0; j < 11; j++)
      put('tube', -2.853 + j * 0.255, 2.037 + i * 0.303, -7.911, 0.156, 0.2, 0.143, j % 3 ? white : 0x995c3a)
  }
  for (let i = 0; i < 4; i++) {
    const x = -2.194 + i * 1.461
    box(x, 2.675, -5.571, 1.469, 0.016, 0.018, ink, 0, 0, 0)
  }
  for (let i = 0; i < 7; i++) box(0, 2.756, -0.78 - i * 1.13, 6.32, 0.162, 0.098, white)
  box(-0.768, 2.533, -3.66, 1.063, 0.346, 1.237, steel)
  for (let i = 0; i < 9; i++) box(-0.768, 2.353, -4.052 + i * 0.103, 0.854, 0.021, 0.04, ink)
  for (let j = 0; j < 24; j++)
    put('spot', -2.814 + j * 0.244, 2.558 + 0.081 * Math.cos(j * 0.57), -5.571, 0.059, 0.098, 0.059, 0xffe9bb)
  for (let j = 0; j < 4; j++) {
    const x = 2.591 + 0.103 * j
    for (let i = 0; i < 8; i++)
      put(
        'oval',
        x + 0.102 * Math.cos(i),
        2.721 - i * 0.146,
        -3.946 + 0.226 * Math.sin(j),
        0.114,
        0.286,
        0.062,
        i % 2 ? 0x367535 : 0x5d8d3f,
        0.611 * Math.sin(i + j),
      )
  }
  for (const x of [-2.86, -1.416, -0.851]) {
    box(x, 1.314, -5.754, 0.391, 0.571, 0.412, ink)
    put('cone', x, 1.783, -5.754, 0.321, 0.401, 0.291, steel, Math.PI)
    put('tube', x, 1.984, -5.754, 0.337, 0.052, 0.334, ink)
    box(x, 1.115, -5.734, 0.484, 0.179, 0.651, steel)
  }
  f.island(-1.883, -5.83, 0, 2.376, white, white)
  f.planter(2.712, -1.092)
  f.planter(0.615, -7.552)
  f.bounce(0, 2.183, -4.211, 1.274)
}
export function lounge(f) {
  f.bottles(-2.932, -3.752, Math.PI / 2, 5.883, 4)
  f.bar(-1.763, -3.784, Math.PI / 2, 5.46, 0xb83633, wood, black, true, false)
  f.taps(-1.805, -4.018, Math.PI / 2)
  for (let i = 0; i < 3; i++) f.lamp(-1.651, -1.916 - i * 1.407, 0.198, 2.095)
  for (let j = 0; j < 14; j++)
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785
      f.put(
        'oval',
        ((j % 7) - 3) * 0.902 + 0.397 * Math.cos(a),
        0.709 + 1.259 * Math.floor(j / 7) + 0.386 * Math.sin(a),
        -7.538,
        0.238,
        0.949,
        0.026,
        i % 2 ? 0x294739 : 0x4c7561,
        a - Math.PI / 2,
      )
    }
  for (const z of [-1.53, -4.389]) f.round(2.038, z, 0.474, black, wood, 2)
  f.put('light', 0.24, 0.069, -7.372, 5.677, 0.047, 0.032, 0x7955fe)
}
