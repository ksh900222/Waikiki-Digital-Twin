import { subway } from './kaiolu.js'
// 226 Lewers L124 and Nalu face the lawn. The old R112 attraction was
// behind the shops at 227 Lewers. Only the photographed lobby is modeled.
export const coco = 'Coco Mango',
  nalu = 'Nalu Health Bar',
  escapeRoom = 'Breakout Waikiki'
const bone = 0xfff7e4,
  black = 0x242328,
  gold = 0xb28043,
  wood = 0x955832,
  lemon = 0xe3b42a,
  cream = 0xeadeca,
  teal = 0x237682
export const courtSites = {
  [coco]: [-410.61, -274.64, 0.3963, 9.13, 6.372, 1.124],
  [nalu]: [-429, -266.95, 0.3963, 9.26, 7.74, 1.129],
  [escapeRoom]: [-380.6, -243.37, -0.97894, 8.06, 2.144, 1.072],
}
export const courtViews = {
  [coco]: {
    entry: ['쇼윈도와 소품 진열대', 0, -0.47, 0.015, -0.196],
    case: ['파우치와 팔찌', -0.978, -1.621, 0.621, -0.548],
    rack: ['원피스와 모자', 1.039, -3.811, 1.022, 0.005],
    glass: ['마네킹과 광장', 1.436, -3.458, -2.847, -0.089],
  },
  [escapeRoom]: {
    entry: ['과거 로비 입구', 0, -0.51, 0.179, -0.168],
    case: ['무늬 벽과 대기석', -0.11, -3.743, -0.548, -0.126],
    desk: ['목제 안내 데스크', 0.256, -4.002, 0.852, -0.274],
    glass: ['안내창과 복도', 0.21, -2.083, 3.1, 0.029],
  },
}
export const naluViews = {
  entry: ['카페 입구', 0, -0.54, -0.125, -0.143],
  case: ['과일과 주문대', -0.341, -4.541, -0.187, -0.236],
  cooler: ['냉장 진열장', 1.365, -4.654, 0.846, -0.363],
  glass: ['노란 의자와 광장', 0.272, -4.253, 2.86, -0.154],
}
export function courtRows(rows) {
  // Replace the original anonymous L124 bay. Retire duplicate rear doors.
  const next = rows
    .filter(([x, z]) => Math.hypot(x + 410.61, z + 274.64) > 0.1)
    .map((r) => (r[4] === coco || r[4] === escapeRoom ? [...r.slice(0, 4), '', 0, r[6]] : r))
  for (const [name, [x, z, a, w]] of Object.entries(courtSites)) next.push([x, z, a, w, name, 3, 4.1])
  return next
}
function paving(f, span, depth) {
  f.box(0, 2.198, depth / 2, span, 0.081, depth, 0x887c71)
  const n = Math.round(span / 0.779),
    m = Math.round(depth / 0.489)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++)
      f.box(
        span * ((i + 0.5) / n - 0.5),
        2.241,
        ((j + 0.5) * depth) / m,
        span / n - 0.011,
        0.019,
        depth / m - 0.012,
        [0xd0bfaa, 0xcbbba8, 0xb7afa1, 0xd7c7b8][(i * 7 + j * (i + 3)) % 4],
      )
}
function cafeSeat(f, s) {
  const x = 2.379 * s
  f.pole(x, 2.984, 2.056, 1.04, 0.073, wood)
  f.pole(x, 2.619, 2.056, 0.069, 0.75, black)
  f.pole(x, 2.276, 2.056, 0.452, 0.045, black)
  for (const k of [-1, 1]) {
    const u = x + k * 0.751
    f.box(u, 2.718, 2.056, 0.421, 0.063, 0.439, lemon)
    for (const t of [-1, 1])
      for (const b of [-1, 1]) f.pole(u + t * 0.175, 2.483, 2.056 + b * 0.166, 0.034, 0.461, lemon)
    for (const t of [-1, 1]) f.pole(u + k * 0.205, 2.919, 2.056 + t * 0.182, 0.027, 0.422, lemon)
    f.box(u + k * 0.206, 3.102, 2.056, 0.034, 0.074, 0.377, lemon)
    f.box(u + k * 0.206, 2.943, 2.056, 0.034, 0.291, 0.089, lemon)
    f.block(u, 2.056, 0.271)
  }
  f.block(x, 2.056, 0.495)
}
export function courtFront(f, name) {
  const [, , , span, w, door] = courtSites[name],
    old = name === escapeRoom,
    cafe = name === nalu
  const panels = [],
    tone = old ? black : bone
  const v = old ? 0.861 : 0.644
  for (const s of [-1, 1]) {
    const side = (span - w) / 2
    f.box((s * (span - side)) / 2, 3.9, v - 0.156, side, 3.421, 0.512, old ? 0xcdbda4 : cream)
    if (!old) panels.push([(s * (w / 2 + door)) / 2, 0, 0.085, w / 2 - door - 0.09, 3.008])
    if (name !== coco) panels.push([(s * door) / 2, 0, 0.085, door - 0.074, 3.008])
    for (const x of old ? [door] : [door, w / 2]) f.box(x * s, 3.786, v + 0.156, 0.073, 3.108, 0.105, tone)
    f.lamp(s * 1.83, 5.236, 1.395, 5.132)
    if (cafe) cafeSeat(f, s)
  }
  // Beach Walk L130 is first-floor bay 9 on the current directory.
  const tenant = cafe ? {
    variants: [nalu, subway],
    change: f.variantSign(0, 5.013, v + 0.359, 2.633, 0.663, [
      ['n  a  l  u', '#733e24', '#fff7ea', 'SIZE Arial'],
      ['SUBWAY', '#145039', '#ffe042', 'italic bold SIZE Arial'],
    ]),
  } : name
  f.room(0, 3.79, v, w, 3.11, tenant, cafe ? 3 : 2, panels)
  f.box(0, 5.65, v - 0.112, span, 0.655, 0.688, cream)
  f.box(0, 5.552, 1.054, span, 0.121, 2.112, old ? 0x254662 : bone)
  if (name !== coco) {
    f.box(0, 3.79, v + 0.169, 0.065, 3.073, 0.078, tone)
    for (const s of [-1, 1]) f.pole(s * 0.107, 3.51, v + 0.293, 0.042, 0.492, black)
  }
  if (old) {
    // Passage between the two Wyndham wings. Stairs are exterior scenery.
    paving(f.sub(-1.122, 0), 20.71, 8.15)
    for (let j = 0; j < 18; j++) {
      const y = (j + 1) * 0.181,
        z = 6.129 - j * 0.288
      f.box(3.166, 2.248 + y / 2, z, 1.625, y, 0.292, cream)
      f.box(3.166, 2.249 + y, z, 1.654, 0.027, 0.301, 0x9e8877)
      if (j % 2 === 0) f.pole(2.41, 2.677 + y, z, 0.041, 0.856, black)
      if (j % 3 === 0) f.block(3.174, z, 0.663)
    }
    f.beam([2.41, 3.271, 6.175], [2.41, 6.331, 1.298], 0.055, black)
    f.box(3.17, 5.419, 0.686, 1.655, 0.172, 0.89, cream)
    for (const s of [-1, 1]) {
      f.box(1.358 * s, 4.541, 1.123, 0.149, 0.452, 0.164, black)
      f.solid('glow', 1.358 * s, 4.541, 1.231, 0.093, 0.331, 0.067, bone)
    }
    for (let i = 0; i < 8; i++)
      for (const s of [-1, 1]) f.box(s * 2.554, 2.505 + i * 0.393, v + 0.116, 2.812, 0.384, 0.054, cream)
    f.sign(0, 5.129, v + 0.343, 3.341, 0.716, 'BREAKOUT   ◷', '#272c31', '#f4f5ea', 'bold SIZE Arial')
    f.box(0, 5.136, v + 0.232, 3.372, 0.755, 0.201, black)
    f.sign(0, 3.876, v + 0.239, 1.902, 0.309, 'WAIKIKI    ·    R112', '#343230', '#eee5cf')
    f.box(-1.472, 3.481, v + 0.214, 0.216, 0.354, 0.114, black)
    f.pole(1.872, 2.476, 1.55, 0.464, 0.449, black)
    for (let k = 0; k < 3; k++) f.plant(1.872, 2.671, 1.55, 1.336 - 0.219 * k, 72 + k * 29, true)
    f.block(1.872, 1.55, 0.31)
    return
  }
  f.box(0, 4.624, v + 0.167, w, 0.103, 0.118, bone)
  if (cafe) {
    paving(f, 9.26, 4.269)
    for (const s of [-1, 1]) {
      f.box(s * 3.952, 2.478, 1.294, 0.489, 0.444, 0.488, cream)
      f.plant(s * 3.952, 2.714, 1.294, 1.022, 78 + s, true)
      f.block(s * 3.952, 1.294, 0.246)
    }
    f.box(0, 5.011, v + 0.238, 2.669, 0.696, 0.205, wood)
  } else {
    paving(f, 9.13, 4.269)
    // Carry the walkway across L127 without assigning an unverified tenant.
    const gap =
      Math.hypot(courtSites[coco][0] - courtSites[nalu][0], courtSites[coco][1] - courtSites[nalu][1]) -
      (span + courtSites[nalu][3]) / 2
    paving(f.sub(-(span + gap) / 2, 0), gap, 4.269)
    const link = f.sub(-(span + gap) / 2, 0)
    for (const s of [-1, 1]) {
      link.box(s * 4.484, 3.772, 0.43, 0.439, 3.113, 0.459, cream)
      link.box(s * 4.484, 2.479, 0.43, 0.511, 0.493, 0.542, 0xb4a488)
      link.box(s * 4.484, 4.42, 0.694, 0.156, 0.559, 0.111, black)
      link.solid('glow', s * 4.484, 4.42, 0.762, 0.107, 0.483, 0.038, bone)
    }
    link.box(0, 5.488, 0.804, gap, 0.169, 1.581, cream)
    link.box(0, 2.471, 1.39, 4.61, 0.437, 0.642, 0x726153)
    for (let j = -6; j <= 6; j++) {
      link.plant(j * 0.347, 2.685, 1.39, 0.678 + 0.137 * Math.sin(j * 2), 49 + j, true)
      if (j % 2 === 0) link.block(j * 0.347, 1.39, 0.361)
    }
    f.sign(0, 5.011, v + 0.229, 2.964, 0.464, 'coco mango', '#957e6d', '#fffbeb', 'bold SIZE Arial')
  }
}
const fabrics = [0xe8c873, 0x3d677e, 0x53a5a3, 0xc76257, 0xffebcb, 0x343547]
function dress(g, color, long) {
  g.foot(0.614, 0.429)
  g.box(0, 0.044, 0, 0.641, 0.079, 0.448, cream)
  for (const s of [-1, 1]) {
    g.put('oval', s * 0.105, 0.553, 0, 0.134, 0.998, 0.171, cream)
    g.put('oval', s * 0.114, 0.126, 0.046, 0.149, 0.112, 0.254, bone)
    g.put('oval', s * 0.249, 1.174, 0, 0.106, 0.625, 0.123, cream, s * 0.112)
  }
  g.put('tube', 0, 1.524, 0, 0.122, 0.145, 0.116, cream)
  g.put('oval', 0, 1.667, 0, 0.184, 0.252, 0.2, bone)
  g.put('aloha', 0, 1.283, 0, 0.349, 0.41, 0.211, color)
  g.put('oval', 0, 1.448, 0, 0.42, 0.116, 0.201, color)
  const skirt = long ? 0.847 : 0.531
  g.put('printSkirt', 0, 1.102 - skirt / 2, 0, 0.539, skirt, 0.342, color)
  g.put('loop', 0, 1.397, 0.115, 0.151, 0.218, 0.053, gold)
}
function tropical({ frame, wall, B, desk, lights, hat, plant }) {
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++)
      dress(
        frame(s * (1.664 + i * 0.824), -0.66, -s * 0.165),
        fabrics[s < 0 ? 4 - 3 * i : 5 - i * 2],
        i === 1,
      )
    const g = wall(s, -5.246, 0.384)
    g.foot(6.42, 0.665)
    g.box(0, 0.147, 0, 6.412, 0.224, 0.661, bone)
    g.box(0, 2.143, 0, 6.407, 0.053, 0.625, bone)
    g.put('metal', 0, 1.967, 0, 6.364, 0.035, 0.037, gold)
    for (let j = 0; j < 32; j++) {
      const x = (j - 15.5) * 0.192,
        tone = fabrics[(Math.floor(j / 4) + (s > 0 ? 2 : 0)) % 6]
      g.put('loop', x, 1.921, 0, 0.094, 0.148, 0.137, gold, 0, 0, Math.PI / 2)
      g.put('aloha', x, 1.626, 0, 0.09, 0.457, 0.433, tone)
      g.put('printSkirt', x, 1.003, 0, 0.181, 0.86, 0.559, tone)
      if (j % 4 === 0) hat(g, x, 2.188, 0.014, j / 4)
    }
    lights(s * 1.266, -5.216, 8.822)
  }
  const g = frame(0, -3.179)
  g.foot(1.673, 1.334)
  for (const y of [0.262, 0.751]) {
    g.put('board', 0, y, 0, 1.675, 0.072, 1.33, wood)
    for (let j = -2; j <= 2; j++)
      for (let k = -1; k <= 1; k++) {
        g.put('aloha', j * 0.302, y + 0.142, k * 0.391, 0.255, 0.216, 0.082, fabrics[(j + k + 6) % 6])
        g.put('metal', j * 0.302, y + 0.208, k * 0.391 + 0.043, 0.241, 0.012, 0.008, gold)
        g.put('loop', j * 0.302, y + 0.257, k * 0.391, 0.143, 0.104, 0.11, gold)
      }
  }
  for (const s of [-1, 1])
    for (const t of [-1, 1]) g.box(s * 0.742, 0.399, t * 0.612, 0.051, 0.779, 0.061, bone)
  for (let j = -1; j <= 1; j++) {
    g.box(0, 1.049 + j * 0.222, -0.378, 1.321, 0.047, 0.369, bone)
    for (let k = -4; k <= 4; k++)
      g.put('loop', k * 0.14, 1.113 + j * 0.222, -0.359, 0.108, 0.132, 0.146, k % 2 ? gold : teal)
  }
  desk(-0.45, B + 1.986, 2.875, bone)
  const back = frame(0, B + 0.19)
  back.put('logo', 0, 2.341, 0, 2.266, 0.396, 0.062, bone)
  back.put('loop', 0, 2.327, 0, 2.536, 1.247, 0.097, gold)
  for (const s of [-1, 1]) {
    back.box(s * 1.513, 1.073, 0, 0.101, 2.132, 0.098, wood)
    for (let k = 0; k < 6; k++) {
      const x = s * (1.891 + k * 0.144)
      back.put('loop', x, 1.304, 0, 0.133, 0.623, 0.11, gold)
      back.put('oval', x, 1.018, 0.039, 0.082, 0.112, 0.059, teal)
    }
  }
  plant(2.619, 0, B + 0.872)
}
function lobby({ frame, wall, desk, W, B, h }) {
  for (const s of [-1, 1]) {
    const w = wall(s, -4.844, 0.079)
    w.box(0, 0.434, 0, 9.662, 0.861, 0.123, black)
    w.box(0, 0.89, 0.057, 9.626, 0.069, 0.117, wood)
    w.put('damask', 0, 1.968, -0.027, 9.687, 2.122, 0.052, 0x667187)
    for (let j = -4; j <= 4; j++) {
      w.box(j, 0.432, 0.074, 0.878, 0.621, 0.054, 0x494343)
      w.box(j, 0.432, 0.107, 0.802, 0.553, 0.042, black)
    }
    for (let j = -1; j <= 1; j++) {
      w.box(j * 2.57, 1.841, 0.095, 0.878, 1.068, 0.064, gold)
      w.put('landscape', j * 2.57, 1.841, 0.141, 0.767, 0.974, 0.042, teal)
    }
  }
  const g = frame(0, 0)
  g.box(0, 0.019, -4.83, 3.31, 0.025, 4.14, 0x615344)
  g.put('tube', 0, 0.041, -4.83, 2.85, 0.011, 2.88, 0x958779)
  g.put('tube', 0, 0.049, -4.83, 2.68, 0.011, 2.71, 0x564f45)
  for (let j = 0; j < 4; j++) {
    const z = -1.436 - j * 2.247
    g.box(0, h - 0.136, z, 2.12, 0.187, 0.819, black)
    g.put('light', 0, h - 0.241, z, 1.97, 0.047, 0.707, bone)
    g.box(0, h - 0.118, z - 0.717, W * 2, 0.22, 0.168, black)
  }
  desk(W - 1.721, -5.837, 2.626, wood)
  const sofa = frame(-W + 0.797, -6.035, Math.PI / 2)
  sofa.foot(2.204, 1.034)
  sofa.put('fabric', 0, 0.299, 0, 2.202, 0.472, 0.983, 0xb48852)
  sofa.put('fabric', 0, 0.768, -0.377, 2.117, 0.741, 0.185, 0xc99e6b)
  for (const s of [-1, 1]) sofa.put('fabric', s * 0.992, 0.53, 0, 0.23, 0.498, 0.972, 0xb88a57)
  for (let i = 0; i < 4; i++) {
    g.put('tube', -2.414 + i * 0.187, h - 0.16, -4.79, 0.121, 9.482, 0.121, black, 0, Math.PI / 2)
  }
  g.box(0, 1.183, B + 0.08, 1.18, 2.366, 0.12, bone)
  for (const y of [0.6, 1.612]) g.box(0, y, B + 0.165, 0.909, 0.881, 0.073, cream)
  g.put('metal', 0.443, 1.019, B + 0.228, 0.103, 0.101, 0.092, gold)
}
export const courtPlans = { [coco]: tropical, [escapeRoom]: lobby }
export function cafe({ frame, box, put, lamp, screen, table, B, W, h, till }) {
  for (const s of [-1, 1]) {
    for (const z of [-1.446, -3.728]) {
      const x = s * 2.782
      table(x, z, wood, lemon, false, 2)
      for (const j of [-1, 1]) box(x, 0.853, z + j * 0.909, 0.421, 0.1, 0.068, lemon)
    }
    const wall = frame(s * (W - 0.084), -3.348, (-s * Math.PI) / 2)
    for (const j of [-1, 0, 1]) {
      wall.box(1.499 * j, 1.76, 0, 1.033, 0.91, 0.076, wood)
      wall.put('landscape', 1.499 * j, 1.76, 0.064, 0.965, 0.837, 0.054, teal)
    }
    box(s * 1.661, h - 0.138, -5.117, 0.126, 0.217, 10.087, black)
  }
  const counter = frame(-0.656, -6.876)
  counter.foot(5.932, 1.018)
  counter.put('board', 0, 0.453, 0, 5.89, 0.904, 0.977, 0x70462e)
  for (let j = 0; j < 7; j++)
    counter.put('board', 0, 0.097 + j * 0.117, 0.502, 5.876, 0.108, 0.054, j % 2 ? 0x67442d : 0x54372c)
  counter.put('board', 0, 0.962, 0, 6.004, 0.108, 1.105, 0xb67a43)
  till(0.95, -6.633, 1.017)
  for (let i = 0; i < 3; i++) {
    const x = -2.46 + i * 0.324
    counter.put('tube', x, 1.22, 0.024, 0.266, 0.401, 0.266, 0xc4d8d4)
    counter.put('tube', x, 1.426, 0.024, 0.297, 0.039, 0.297, black)
    counter.put('metal', x, 1.289, 0.026, 0.271, 0.064, 0.268, wood)
  }
  for (let i = 0; i < 2; i++) {
    counter.put('board', -0.244, 1.069, -0.05 + i * 0.359, 1.574, 0.117, 0.037, wood)
  }
  for (let j = 0; j < 22; j++)
    counter.put(
      'oval',
      -0.842 + (j % 8) * 0.167 + 0.044 * Math.floor(j / 8),
      1.065 + 0.093 * Math.floor(j / 8),
      0.11 + 0.034 * Math.cos(j * 7),
      0.146,
      0.11,
      0.291,
      lemon,
      0.26,
      0,
      0.306,
    )
  const fridge = frame(2.963, -6.827)
  fridge.foot(1.34, 1.139)
  fridge.box(0, 0.61, 0, 1.334, 1.213, 1.097, black)
  fridge.put('light', 0, 1.104, 0.576, 1.244, 0.032, 0.041, 0xc9f1ff)
  for (let j = 0; j < 3; j++) {
    const y = 0.211 + j * 0.292
    fridge.box(0, y - 0.114, 0.622, 1.306, 0.031, 0.194, 0xadc6d6)
    fridge.put('glass', 0, y, 0.718, 1.277, 0.224, 0.023, 0x95b7c8)
    for (let k = 0; k < 8; k++) {
      const x = (k - 3.5) * 0.137
      fridge.put('tube', x, y, 0.637, 0.097, 0.219, 0.102, [0xd88c39, teal, 0xc44c44, 0x6da950][(j + k) % 4])
      fridge.put('tube', x, y + 0.118, 0.637, 0.071, 0.032, 0.071, bone)
    }
  }
  for (let j = -1; j <= 1; j++) lamp(j * 2.057, -6.8, 0.298, 2.27, black)
  box(0, 1.506, B + 0.148, 2 * W, 3.011, 0.178, bone)
  screen(0, 2.342, B + 0.293, 5.644)
  box(0, 0.538, B + 0.708, 6.962, 1.078, 0.894, cream)
  for (let j = -2; j <= 2; j++) {
    const x = j * 1.146
    box(x, 1.231, B + 0.777, 0.409, 0.308, 0.411, black)
    put('cone', x, 1.583, B + 0.777, 0.349, 0.451, 0.331, 0xb3c9ca, Math.PI)
    box(x, 1.826, B + 0.777, 0.353, 0.044, 0.329, black)
  }
}

// Keep each existing visitor and heading. Move only the stationary figures
// generated at the centre of a court doorway, before the crowd is batched.
export function courtVisitor(person, map) {
  for (const [name, [x, z, a]] of Object.entries(courtSites)) {
    const s = Math.sin(a), c = Math.cos(a)
    if (Math.hypot(person[0] - x - s * 1.68, person[1] - z - c * 1.68) > 0.02) continue
    const u = name === escapeRoom ? -1.96 : name === nalu ? 1.96 : -2.22
    const v = name === nalu ? 3.19 : 1.84
    const px = x + c * u + s * v, pz = z - s * u + c * v
    if (!map.blocked(px, pz)) return [px, pz, person[2]]
  }
  return person
}
