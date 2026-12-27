// OSM 502084732 and 321218132. Fronts are local +Z, side streets +X.
// Me BBQ faces Prince Edward with the door around the corner. Hanul's
// courtyard follows the 2025 Uluniu photos, not the newer Kuhio pin.
// Depth and the rear partitions are inferred from the available sightlines.
export const monarch = 'Me BBQ',
  grove = 'Hanul BBQ'
export const lunchSites = {
  [monarch]: { x: 315.57, z: 73.77, a: -0.8592, width: 15.72, depth: 10.26, front: 8.88, side: -7.38 },
  [grove]: { x: 359.85, z: 71.4, a: 2.295, width: 11.56, depth: 7.92, front: 11.53, side: -3.96 },
}
function edge({ x, z, a, width, depth }) {
  const c = Math.cos(a),
    s = Math.sin(a),
    u = width / 2,
    v = 0.46 - depth / 2
  return [x + c * u + s * v, 2.235, z - s * u + c * v, c, -s]
}
export const lunchEdges = { [monarch]: edge(lunchSites[monarch]), [grove]: edge(lunchSites[grove]) }
// Retire superseded tags and reserve both facets before building streamed
// storefronts. Coordinates are the restaurant bays from streets.json.
const reserved = [
  [315.57, 73.77],
  [326.29, 74.24],
  [359.85, 71.4],
  [353.41, 70.1],
  [366.05, 72.9],
]
export function lunchBay(x, z) {
  return reserved.some(([u, v]) => Math.abs(x - u) < 0.08 && Math.abs(z - v) < 0.08)
}
export function lunchFronts(rows) {
  return rows.map((r) => {
    if (!lunchBay(r[0], r[1]) && (r[4] === monarch || r[4] === "Me's Bar-B-Que"))
      return [...r.slice(0, 4), '', 0, r[6]]
    if (!lunchBay(r[0], r[1])) return r
    const title = r[0] === 315.57 ? monarch : r[0] === 359.85 ? grove : 'corner return'
    return [...r.slice(0, 4), title, 3, r[6]]
  })
}
export const lunchViews = {
  [monarch]: {
    entry: ['모퉁이 출입구', 6.93, -7.26, -2.18, -0.13],
    order: ['메뉴와 주문대', -0.817, -3.78, 0.163, 0.023],
    case: ['반찬 진열장', 1.74, -4.967, 0.034, -0.336],
    terrace: ['대나무 난간과 창가석', -1.686, -2.102, 2.39, -0.148],
    door: ['출입구 너머 거리', 5.017, -7.47, 1.602, -0.103],
    glass: ['반찬 진열장 유리', -0.271, -5.211, 0.934, -0.222],
  },
  [grove]: {
    entry: ['마당 쪽 출입구', 1.76, -0.581, -0.512, -0.121],
    order: ['주문대와 조리실', 0.814, -2.633, -0.408, -0.069],
    case: ['반찬과 유리 가림판', -0.059, -3.228, -0.077, -0.339],
    pickup: ['수령대', -0.654, -2.294, -1.291, -0.081],
    glass: ['울루니우 창가', 2.411, -2.489, 1.954, -0.067],
    patio: ['야외 좌석 방향', 0.293, -2.125, -2.834, -0.11],
  },
}
const black = 0x272326,
  cream = 0xffefda,
  wood = 0x704934,
  red = 0xbd5448,
  metal = 0xa6a3a2,
  coral = 0xd37565
const both = [-1, 1],
  R = Math.PI / 2
function string(g, x, z, u, v, y, n) {
  for (let i = 0; i < n; i++) {
    const p = (t) => [x + (u - x) * t, y - 0.257 * Math.sin(t * Math.PI), z + (v - z) * t]
    const a = p(i / n),
      b = p((i + 1) / n)
    g.beam(a, b, 0.019, black)
    g.pole(a[0], a[1] - 0.043, a[2], 0.043, 0.111, black)
    g.solid('glow', a[0], a[1] - 0.126, a[2], 0.069, 0.091, 0.069, 0xffca78)
  }
}
function picnic(g, shade, tone) {
  for (const a of both) {
    for (const s of both) {
      g.box(a * 0.854, 2.594, s * 0.28, 0.038, 0.754, 0.042, black)
      g.box(a * 0.854, 2.478, s * 0.71, 0.038, 0.483, 0.042, black)
    }
    g.box(a * 0.854, 2.374, 0, 0.044, 0.045, 1.477, black)
    g.box(0, 2.704, a * 0.675, 1.97, 0.075, 0.327, tone)
  }
  g.box(0, 3.003, 0, 1.996, 0.069, 0.732, tone)
  for (const x of [-0.661, 0, 0.661]) for (const z of [-0.433, 0.433]) g.block(x, z, 0.435)
  if (!shade) return
  g.pole(0, 3.696, 0, 0.055, 2.957, black)
  g.solid(shade, 0, 5.157, 0, 0.729, 0.791, 0.729, cream)
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4,
      r = j % 2 ? 1.59 : 1.127
    g.beam([0, 5.118, 0], [r * Math.cos(a), 4.685, r * Math.sin(a)], 0.021, metal)
  }
}
function courtyard(f, side, shade) {
  const w = lunchSites[grove].front
  // The short return looks out over Uluniu. The entrance is on the patio.
  const panes = [
    [-0.51, 0, 0.089, 2.691, 2.79],
    [3.391, 0.238, 0.089, 1.775, 1.811],
    [1.76, 1.32, 0.089, 1.387, 0.401],
  ]
  f.room(0, 3.79, 0, w, 3.11, grove, 3, panes, [1.76, 0.69, 0.044, 0])
  side.room(0, 3.79, 0, 4.33, 3.11, { main: grove }, 3, [[0, 0.186, 0.089, 4.27, 1.693]])
  for (const [x, span] of [
    [-3.824, 3.937],
    [0.955, 0.229],
    [5.039, 1.467],
  ])
    f.solid('plaster', x, 3.79, 0.134, span, 3.15, 0.246, coral)
  for (const [x, l] of [
    [-0.51, 2.714],
    [3.415, 1.813],
  ]) {
    f.box(x, 2.639, 0.125, l, 0.808, 0.168, red)
    for (let i = -4; i <= 4; i++) f.box(x + (i * l) / 9, 3.876, 0.152, 0.026, 1.733, 0.029, black)
  }
  f.box(0, 5.415, 0.256, w, 1.226, 0.634, coral)
  for (const s of both) {
    f.box(1.76 + s * 0.707, 3.529, 0.163, 0.075, 2.566, 0.143, cream)
    side.solid('plaster', s * 3.043, 3.79, 0.112, 1.746, 3.11, 0.278, coral)
  }
  side.box(0, 2.672, 0.143, 4.358, 0.917, 0.185, coral)
  side.box(0, 5.209, 0.132, 4.35, 0.872, 0.224, coral)
  for (const x of [-1.347, 0, 1.347]) side.box(x, 3.978, 0.123, 0.058, 1.749, 0.066, red)
  side.box(0, 5.971, 0.053, 7.916, 0.634, 0.61, red)
  f.sign(2.42, 5.34, 0.584, 3.742, 0.574, 'HANUL BBQ', '#fff4dd', '#76211b', 'bold SIZE Arial')
  for (let i = 0; i < 4; i++)
    f.box(1.715, 4.873, 0.46 + i * 0.21, 2.042, 0.086, 0.234, i % 2 ? cream : red, 0.212)
  for (let i = 0; i < 4; i++)
    f.sign(
      3.419,
      4.341 - i * 0.311,
      0.199,
      1.673,
      0.296,
      ['KALBI', 'BULGOGI', 'CHICKEN', 'BIBIMBAP'][i],
      '#322724',
      '#ffefbf',
      'bold SIZE Arial',
    )
  for (let i = 0; i < 15; i++)
    for (let j = 0; j < 10; j++)
      f.box(
        (i - 7) * 0.702,
        2.212,
        0.379 + j * 0.69,
        0.693,
        0.044,
        0.678,
        [0x9e604e, 0x99634d, 0xb27058, 0xa66756][(j + 3 * i) % 4],
      )
  for (let k = 0; k < 3; k++)
    picnic(f.sub(-0.688, 1.489 + k * 2.21), k !== 1 ? shade : null, k === 1 ? wood : 0xd4c0a1)
  for (const z of [1.96, 5.17]) picnic(f.sub(-3.462, z), z < 3 ? shade : null, wood)
  for (const x of [-4.663, 0.56]) {
    f.pole(x, 3.936, 6.792, 0.068, 3.455, black)
    string(f, x, 0.364, x, 6.792, 5.639, 9)
  }
  for (let i = 0; i < 5; i++) f.plant(-4.83, 2.235, 0.711 + i * 1.227, 1.374 + 0.33 * Math.cos(i), i, true)
}
function prince(f, side) {
  const w = lunchSites[monarch].front
  f.room(0, 3.79, 0, w, 3.11, monarch, 3, [], [0, 4.38, 0.031, 0])
  side.room(
    0,
    3.79,
    0,
    1.876,
    3.11,
    { main: monarch },
    3,
    [[0, 1.34, 0.066, 1.855, 0.427]],
    [0, 0.877, 0.041, 0],
  )
  for (const s of both) {
    f.solid('plaster', s * 4.591, 3.79, 0.02, 0.309, 3.11, 0.407, 0xe1cb9f)
    f.box(s * 4.366, 3.79, 0.206, 0.083, 3.11, 0.089, black)
    f.box(s * 1.974, 3.78, 0.231, 0.068, 3.1, 0.066, black)
  }
  f.solid('plaster', 0, 5.973, 0.071, 9.615, 1.309, 0.419, 0xe4d3a8)
  for (let i = 0; i < 5; i++) f.box(0, 5.436 + i * 0.257, 0.286, 9.582, 0.016, 0.029, 0xbba988)
  f.box(0, 5.358, 0.571, 9.138, 0.095, 1.433, black, 0.136)
  f.box(0, 5.165, 1.247, 9.152, 0.175, 0.084, black)
  for (const s of both) f.box(1.777 * s, 5.925, 0.316, 1.847, 1.251, 0.084, 0x72969e)
  f.box(0, 5.59, 1.333, 1.715, 1.263, 0.095, black)
  f.sign(0, 5.934, 1.386, 2.774, 0.463, 'ME', '#251f23', '#ec3850', 'bold SIZE Arial')
  f.sign(0, 5.537, 1.386, 2.265, 0.444, 'BBQ', '#251f23', '#ec3850', 'bold SIZE Arial')
  f.sign(0, 5.162, 1.386, 1.372, 0.188, 'SINCE 1992', '#251f23', '#ffedd5', 'SIZE Arial')
  string(f, -4.27, 0.775, 4.33, 0.775, 5.184, 13)
  for (let i = -5; i <= 5; i++) f.box(i * 0.802, 5.244, 0.581, 0.042, 0.059, 1.424, black, 0.149)
  f.solid('pole', 3.196, 4.504, 0.536, 1.311, 0.059, 0.595, 0x3b3151, Math.PI / 2)
  f.sign(3.196, 4.504, 0.571, 1.107, 0.357, 'OPEN', '#291931', '#ff775a', 'bold italic SIZE Arial')
  f.box(0, 2.238, 0.841, 9.543, 0.071, 1.568, 0x636041)
  for (const x of [-4.11, 4.187]) {
    f.pole(x, 4.139, 0.978, 0.126, 3.821, wood)
    f.plant(x, 3.865, 0.969, 2.115, 3, true)
    f.plant(x, 2.248, 1.022, 1.741, 4, true)
  }
  for (let i = 0; i < 13; i++) {
    const x = (i - 6) * 0.68
    f.box(x, 2.281, 1.356, 0.649, 0.064, 0.545, 0x537439)
    f.plant(x, 2.277, 1.313, 0.471 + 0.251 * Math.sin(i * 3.6), i + 52, false)
  }
  for (let i = 0; i < 141; i++) {
    const x = (i - 70) * 0.062
    f.pole(
      x,
      2.824,
      0.218,
      0.063,
      1.119 + 0.086 * Math.sin(i * 13),
      [0x71462e, 0x9d683a, 0xae7448, 0x62422a][i % 4],
    )
    if (i % 14 === 0) f.block(x, 0.42, 0.463)
  }
  for (let i = 0; i < 24; i++)
    f.plant(
      -4.256 + i * 0.369,
      2.234,
      0.824 + 0.282 * Math.sin(i),
      0.867 + 0.327 * Math.sin(i * 1.2) + 0.203 * Math.cos(i * 0.6),
      i,
      true,
    )
  // Corner entrance on Uluniu: volcanic stone, arch and side signage.
  for (const s of both) {
    side.box(s * 1.208, 3.778, 0.118, 0.553, 3.114, 0.399, cream)
    for (let j = 0; j < 10; j++)
      for (let k = 0; k < 3; k++)
        side.box(
          s * (1.113 + 0.349 * k + 0.066 * (j % 2)),
          2.374 + j * 0.274,
          0.336,
          0.341,
          0.264,
          0.193 + 0.068 * Math.sin(j * 7 + k),
          [0x6e5042, 0x796354, 0x604940][(j + k) % 3],
        )
    side.box(s * 1.697, 2.287, 1.364, 0.077, 0.168, 2.684, cream)
  }
  side.box(0, 5.291, 0, 4.213, 0.861, 0.42, cream)
  for (let i = -8; i <= 8; i++) {
    const a = i * 0.171
    side.box(
      1.214 * Math.sin(a),
      4.622 + 0.747 * Math.cos(a),
      0.814,
      0.221,
      0.071,
      1.814,
      0x823645,
      0,
      -a * 0.78,
    )
  }
  for (const s of both) {
    for (let j = 0; j < 6; j++) side.pole(s * 1.614, 2.779, 0.55 + j * 0.355, 0.029, 1.12, black)
    side.box(s * 1.614, 3.324, 1.424, 0.048, 0.046, 1.887, black)
    for (let j = 0; j < 3; j++) side.plant(s * (1.979 + j * 0.606), 2.21, 0.621, 1.873 - j * 0.31, j, true)
  }
  side.sign(0, 4.473, 1.432, 1.021, 0.422, 'OPEN', '#211934', '#ff6038', 'bold SIZE Arial')
  side.lamp(0, 4.39, 1.31, 2.48, 0.53)
  side.sign(-1.61, 4.32, 0.617, 1.19, 0.33, 'ME BBQ', '#fbefdc', '#861726', 'bold SIZE Arial')
  for (let j = 0; j < 4; j++) side.box(0, 2.206, 0.451 + j * 0.639, 2.93, 0.06, 0.627, 0xc3b79f)
}
export function plateFront(work, name, shade) {
  const site = lunchSites[name]
  const g = work.frame(site.x, site.z, site.a).sub(0, 0.46)
  const right = g.sub(site.width / 2, site.side, R)
  if (name === grove) {
    courtyard(g, right, shade)
    const back = work.frame(366.05, 72.9, -2.4241)
    back.solid('plaster', 0, 4.12, 0.199, 7.32, 3.832, 0.43, coral)
    for (let j = 0; j < 3; j++) {
      const x = (j - 1) * 2.3
      back.box(x, 4.012, 0.42, 1.48, 1.453, 0.044, 0x462f2d)
      for (let i = -4; i <= 4; i++) back.box(x + i * 0.151, 4.012, 0.478, 0.019, 1.461, 0.029, black)
      back.box(x, 4.823, 0.673, 1.718, 0.097, 0.755, red, 0.184)
      back.plant(x - 0.14, 2.226, 0.647, 1.916, j, true)
    }
  } else prince(g, right)
}
// Original menu illustrations occupy the existing 512px fixture atlas.
export function plateMenu(ctx, name) {
  const pale = name === monarch
  ctx.fillStyle = pale ? '#fff8e9' : '#421a15'
  ctx.fillRect(0, 96, 512, 160)
  ctx.fillStyle = pale ? '#842023' : '#ffe4b2'
  ctx.font = 'bold 16px Arial'
  ctx.fillText(pale ? 'ME BBQ   •   PLATE LUNCH' : 'HANUL   •   KOREAN BBQ', 256, 108)
  const dishes = [
    'KALBI',
    'BULGOGI',
    'CHICKEN',
    'PORK',
    'BIBIMBAP',
    'FISH',
    'TOFU',
    'MANDU',
    'JUN',
    'NOODLES',
  ]
  for (let i = 0; i < 10; i++) {
    const x = 52 + (i % 5) * 102,
      y = 143 + 64 * Math.floor(i / 5)
    for (let j = 0; j < 23; j++) {
      const a = j * 2.4
      ctx.fillStyle =
        j === 0
          ? '#c3b3a2'
          : j === 1
            ? '#fffef6'
            : [
                '#a3552a',
                '#90512e',
                '#692910',
                '#c87440',
                '#663720',
                '#668330',
                '#e49a32',
                '#adc464',
                '#e4512b',
              ][(i + Math.floor(j / 3)) % 9]
      ctx.beginPath()
      ctx.ellipse(
        j < 2 ? x : x + Math.cos(a) * Math.sqrt(j) * 5.88,
        j < 2 ? y : y + Math.sin(a) * Math.sqrt(j) * 2.85,
        j < 2 ? 39 - j * 2 : 8,
        j < 2 ? 21 - j * 2 : 4,
        j < 2 ? 0 : Math.sin(i + j) * 0.56,
        0,
        2 * Math.PI,
      )
      ctx.fill()
    }
    ctx.font = 'bold 12px Arial'
    ctx.fillStyle = pale ? '#481c13' : '#fff5cf'
    ctx.fillText(dishes[i], x, y + 29)
  }
}
function trays(g, length, base) {
  const n = Math.floor(length / 0.419)
  g.put('metal', 0, base, 0, length, 0.055, 0.698, metal)
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 0.418
    const c = [0xd6952b, 0xe5c793, 0x889941, 0xc9c079, 0x4b8436, 0x934628, 0xc84424, 0x5f3420][i % 8]
    g.box(x, base + 0.032, 0, 0.386, 0.015, 0.624, black)
    g.box(x, base + 0.046, 0, 0.342, 0.024, 0.58, c)
    for (let k = 0; k < 15; k++)
      g.put(
        'oval',
        x + ((k % 3) - 1) * 0.105,
        base + 0.067 + 0.009 * Math.sin(k),
        0.108 * (Math.floor(k / 3) - 2),
        0.124,
        0.047,
        0.138,
        k % 4 ? c : 0xc5974f,
        0.082,
        0,
        k * 0.89,
      )
    // The bowls are shallow; broken vegetable strips sit above the tray rim.
    for (let k = 0; k < 37; k++) {
      const a = k * 2.39996 + i,
        u = Math.sin(a) * 0.132,
        v = Math.sin(k * 3.717 + i) * 0.252
      const tint = k % 6 === 0 ? 0xf6d991 : k % 4 === 0 ? 0x667c2b : k % 3 === 0 ? 0xb44c20 : c
      g.box(
        x + u,
        base + 0.097 + 0.014 * Math.cos(a * 2),
        v,
        0.027 + (i % 3) * 0.014,
        0.017,
        0.079,
        tint,
        0.31 * Math.sin(a),
        0.44 * Math.cos(a),
        a,
      )
    }
    for (const s of both) g.put('metal', x + s * 0.192, base + 0.057, 0, 0.019, 0.104, 0.67, metal)
    g.put('metal', x + 0.079, base + 0.153, -0.105, 0.027, 0.037, 0.448, metal, 0.1, 0.5, 0.24)
  }
  for (const x of [-length / 2, 0, length / 2])
    g.put('metal', x, base + 0.383, 0.254, 0.033, 0.758, 0.046, metal)
  g.put('glass', 0, base + 0.436, 0.258, length, 0.585, 0.018, cream)
  g.put('glass', 0, base + 0.731, 0.066, length, 0.016, 0.427, cream)
  g.put('metal', 0, base + 0.744, 0.265, length, 0.028, 0.034, metal)
}
function counter(g, len, tone) {
  g.foot(len, 0.897)
  g.put('board', 0, 0.504, 0, len, 0.998, 0.848, tone)
  g.box(0, 1.022, 0, len, 0.068, 0.892, 0xd6c6ae)
  g.put('metal', 0, 0.087, 0.421, len, 0.15, 0.023, metal)
  for (let j = 0; j < Math.floor(len / 0.51); j++)
    g.box(-len / 2 + 0.45 + j * 0.51, 0.556, 0.429, 0.013, 0.783, 0.013, black)
}
function kitchen({ frame, B, h, put, box }, width) {
  const g = frame(0, B + 0.436)
  counter(g, width, metal)
  for (const s of both) {
    box(s * 1.833, 1.61, B + 0.129, 2.046, 1.231, 0.114, 0x383432)
    for (let i = 0; i < 6; i++) box(s * 1.833, 0.988 + i * 0.213, B + 0.192, 2.041, 0.012, 0.02, 0x827872)
    for (let j = 0; j < 4; j++) {
      const x = s * (1.42 + j * 0.258)
      put('tube', x, 1.189, B + 0.759, 0.147, 0.248, 0.146, j % 2 ? red : cream)
      put('cone', x, 1.345, B + 0.759, 0.094, 0.081, 0.094, cream)
    }
  }
  put('metal', 0, 1.142, B + 0.348, 1.477, 0.081, 0.568, metal)
  put('light', 0, 2.207, B + 0.397, 1.605, 0.038, 0.161, cream)

  for (let j = -2; j <= 2; j++) {
    g.box(j * 0.65, 1.51, -0.22, 0.568, 0.819, 0.249, 0x515054)
    g.put('metal', j * 0.65, 1.886, -0.062, 0.604, 0.071, 0.272, metal)
    g.put('metal', j * 0.65, 1.176, -0.03, 0.558, 0.227, 0.343, metal)
  }
  box(0, 2.498, B + 0.562, width, 0.429, 1.116, 0x555151)
  for (let j = 0; j < 18; j++)
    put('metal', (j - 8.5) * 0.26, 2.266, B + 0.851, 0.224, 0.028, 0.533, metal, 0, 0.18)
  for (const x of [-2.17, 2.17]) put('light', x, h - 0.041, B + 1.67, 1.369, 0.024, 0.503, cream)
}
function sideWall(f, sill, center, width, tone) {
  const { W, B, h, box, frame, put } = f
  const edge = W - 0.082
  for (const [a, b] of [
    [B - 0.14, center - width / 2],
    [center + width / 2, 0],
  ]) {
    if (b <= a) continue
    box(edge, h / 2, (b + a) / 2, 0.068, h, b - a, tone)
  }
  box(edge, 2.919, center, 0.078, 0.382, width, tone)
  for (const s of both) box(edge - 0.029, 1.36, center + (s * width) / 2, 0.12, 2.72, 0.087, black)
  if (sill) {
    put('glass', edge - 0.068, 1.805, center, 0.015, 1.767, width - 0.084, cream)
    box(edge - 0.019, 0.453, center, 0.076, 0.906, width, tone)
    frame(edge - 0.072, center).foot(0.121, width)
    for (let i = -1; i <= 1; i++) box(edge - 0.086, 1.823, center + i * 1.08, 0.052, 1.831, 0.042, black)
  }
}
function monarchRoom(f) {
  const { box, put, frame, chair, fan, till, bounce, h, planter } = f
  sideWall(f, false, lunchSites[monarch].side, 1.876, cream)
  // Behind the left party wall are the hotel service rooms.
  frame(-6.238, -5.13).foot(3.19, 10.25)
  box(-6.142, h / 2, -5.13, 3.019, h, 10.252, 0x46413e)
  for (let j = 0; j < 8; j++) {
    box(0, h - 0.089, -1.076 - j * 1.21, 9.134, 0.147, 0.094, black)
    box(-4.576, 1.413, -0.64 - j * 1.198, 0.131, 2.831, 0.068, metal)
  }
  for (let i = 0; i < 105; i++)
    put(
      'board',
      (i - 52) * 0.084,
      0.543,
      -0.054,
      0.075,
      1.087 + 0.042 * Math.cos(i),
      0.061,
      i % 2 ? 0x956139 : 0x633b1d,
    )
  for (const x of [-3.34, -1.282, 1.174, 3.266]) {
    const g = frame(x, -0.738)
    g.foot(0.761, 0.716)
    g.put('tube', 0, 1.021, 0, 0.756, 0.063, 0.756, wood)
    g.put('tube', 0, 0.516, 0, 0.066, 1.006, 0.066, black)
    g.put('tube', 0, 0.049, 0, 0.446, 0.074, 0.446, black)
    for (const s of both) chair(x + s * 0.59, -0.768, R, wood, true, false)
  }
  for (const x of [-2.763, 2.884]) {
    const g = frame(x, -3.197)
    g.foot(1.485, 0.838)
    g.put('board', 0, 0.762, 0, 1.487, 0.07, 0.829, wood)
    for (const a of both)
      for (const b of both) {
        g.box(a * 0.642, 0.371, b * 0.314, 0.046, 0.74, 0.042, black)
        chair(x + a * 0.413, -3.197 + b * 0.643, b > 0 ? 0 : Math.PI, wood)
      }
  }
  counter(frame(0.198, -6.503), 7.364, 0x3a2d27)
  trays(frame(1.74, -6.503), 3.487, 1.055)
  till(-1.437, -6.436, 1.063)
  for (const x of [-3.461, 3.847]) box(x, 1.556, -6.891, 0.094, 3.103, 0.104, metal)
  box(0.191, 2.948, -6.829, 7.492, 0.307, 0.388, 0x87715e)
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 2.36
    box(x, 2.447, -6.751, 2.323, 0.952, 0.116, black)
    put(i === 1 ? 'logo' : 'menu', x, 2.448, -6.688, 2.246, i === 1 ? 0.548 : 0.856, 0.01, cream)
  }
  kitchen(f, 7.084)
  fan(0.1, -2.776, 0xcba569)
  for (const z of [-1.451, -4.458]) {
    for (let i = -9; i <= 9; i++) {
      const x = i * 0.458,
        y = h - 0.334 + 0.187 * Math.cos(i * 0.622)
      box(x, y, z, 0.471, 0.015, 0.015, black, -0.247 * Math.sin(i * 0.622))
      if (i % 2) {
        put('tube', x, y - 0.046, z, 0.049, 0.079, 0.049, black)
        put('spot', x, y - 0.118, z, 0.081, 0.096, 0.081, 0xffb345)
      }
    }
  }
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 6; i++)
      put(
        'oval',
        -1.92 + j * 0.319 + 0.027 * Math.cos(i),
        2.858 - i * 0.086,
        -0.33,
        0.092,
        0.114,
        0.091,
        [0xa43622, cream, 0x617438, red, 0xdbac43][j],
      )
  // Entry vestibule along the return, open to the dining room at the left.
  frame(6.118, -2.312).foot(3.424, 4.614)
  box(6.119, 1.554, -2.31, 3.42, 3.108, 4.62, 0x786859)
  put('menu', 5.866, 1.566, -4.629, 1.907, 0.882, 0.018, cream, 0, 0, Math.PI)
  put('logo', 4.391, 1.747, -2.885, 1.744, 0.392, 0.036, cream, 0, 0, -R)
  put('light', 5.848, 2.941, -6.721, 0.692, 0.064, 0.521, 0xffdc96)

  planter(4.851, -5.116)
  for (const x of [-2.4, 0.27, 2.69]) bounce(x, 2.48, -5.848, 0.66)
  bounce(0.319, 2.451, -1.698, 0.54)
}
function groveRoom(f) {
  const { box, put, frame, h, till, bounce } = f
  sideWall(f, true, lunchSites[grove].side, 4.33, coral)
  const g = frame(-0.376, -4.716)
  counter(g, 5.284, 0x8d422f)
  g.box(0, 0.403, 0.44, 5.125, 0.703, 0.027, cream)
  for (let j = -42; j <= 42; j++) g.box(j * 0.059, 0.408, 0.458, 0.022, 0.651, 0.01, metal)
  trays(g, 4.938, 1.056)
  counter(frame(-2.646, -2.676, R), 3.116, 0x8d422f)
  till(-2.513, -2.848, 1.066)
  kitchen(f, 6.672)
  for (let i = 0; i < 7; i++) {
    put('cone', -0.87, 1.166 + i * 0.038, -4.556, 0.139, 0.22, 0.144, cream, Math.PI)
    box(1.484, 1.107 + i * 0.042, -4.577, 0.294, 0.041, 0.233, cream)
  }
  for (const a of [-1, 1]) put('tube', -2.533 + a * 0.563, 2.592, -4.611, 0.018, 0.982, 0.018, black)
  put('logo', -2.533, 2.038, -4.611, 1.321, 0.252, 0.032, cream)
  for (const x of [-3.453, -0.581, 2.961]) box(x, 1.033, -6.372, 0.147, 2.066, 0.233, wood)

  for (let j = 0; j < 9; j++) box(-3.942, 1.127, -1.117 - j * 0.581, 0.064, 2.252, 0.018, metal)
  box(-3.973, 1.127, -3.442, 0.067, 2.252, 5.172, 0x723929)

  // Wrap the illuminated order boards around both arms of the service counter.
  box(0, 2.598, -5.761, 6.24, 1.014, 0.089, wood)
  box(-3.677, 2.598, -3.236, 0.103, 1.014, 5.121, wood)
  for (const a of [-1, 0, 1]) {
    put(a === 0 ? 'logo' : 'menu', a * 2.053, 2.546, -5.685, 2.006, 0.774, 0.051, cream)
    put(a === -1 ? 'logo' : 'menu', -3.598, 2.546, -3.236 + a * 1.65, 1.604, 0.774, 0.057, cream, 0, 0, R)
  }
  for (const z of [-2.019, -3.971, -5.822]) put('light', 0.312, h - 0.038, z, 0.781, 0.047, 0.698, cream)
  counter(frame(5.258, -3.95, -R), 4.273, wood)
  for (let j = 0; j < 10; j++)
    put('cone', -1.822, 1.162 + j * 0.021, -4.52, 0.116, 0.184, 0.115, cream, Math.PI)
  for (const [x, len] of [
    [-3.815, 3.86],
    [0.958, 0.214],
    [5.03, 1.485],
  ])
    box(x, h / 2, -0.059, len, h, 0.087, cream)
  box(-0.51, 0.394, -0.058, 2.724, 0.788, 0.087, wood)
  box(3.4, 0.428, -0.058, 1.818, 0.856, 0.087, red)
  for (let j = -2; j <= 2; j++)
    for (let k = 0; k < 18; k++)
      box(j * 0.449 + 1.742, 0.014, -0.149 - k * 0.21, 0.43, 0.026, 0.195, j === 0 ? 0xbc7954 : 0xe5ceaa)
  for (const x of [-2, 0.27, 2.416]) bounce(x, 2.682, -4.347, 0.721)
}
export const lunchPlans = { [monarch]: monarchRoom, [grove]: groveRoom }
