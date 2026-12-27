// Royal Hawaiian 345, A101 (September 2023). Area 2 is 568 ft².
// Assigning the 13'5" span to the gallery and 18'2" to the corner
// is inferred from storefront photos. Area 1 also includes support rooms.
// Only the public run of the corner suite is represented.
export const noa = 'Noa',
  collective = 'Pakalolo Collective'
const frontage = 5.5372,
  galleryWidth = 4.0894,
  sideLength = 14.56
export const noaDepth = 17.7292,
  galleryDepth = (568 * 0.3048 ** 2) / galleryWidth
export const avenueViews = {
  [noa]: {
    entry: ['입구와 접수대', -0.17, -0.66, 0.237, -0.079],
    case: ['목재 루버와 접수대', -0.234, -2.34, 0.448, -0.043],
    salon: ['진열실과 꽃 테이블', 0, -6.17, 0.071, -0.106],
    side: ['옆 골목의 연속 창', -1.02, -8.08, -1.78, -0.043],
    deck: ['안쪽 계산대', 0.41, -12.29, -0.088, -0.092],
    glass: ['모서리 유리 반사', -0.87, -2.906, -2.841, -0.069],
  },
  [collective]: {
    entry: ['갤러리 입구', 0.049, -0.431, 0.014, -0.035],
    case: ['식물 벽과 원형 사인', 0.707, -1.162, -1.228, 0.023],
    salon: ['액자와 판화 진열대', 0.873, -3.969, -0.803, -0.127],
    deck: ['전시대와 조명', -0.377, -8.573, 0.354, -0.121],
    glass: ['유리문과 거리', 0.727, -5.62, -2.936, -0.125],
  },
}
const pale = 0xf4f1ea,
  stucco = 0xe1d9ca,
  teal = 0x197d86,
  iron = 0x27262a,
  bronze = 0x433634,
  oak = 0xaf8158,
  forest = 0x254338,
  brass = 0xc9a15d
const x0 = -125.05,
  z0 = -359.45
export const avenueBay = (x, z) => Math.hypot(x - x0, z - z0) < 0.08
const H = 3.38,
  head = 2.474
function glazing(f, edges, door, name, tint) {
  const panes = []
  for (const [i, x] of edges.entries()) {
    f.box(x, 2.235 + H / 2, 0.099, 0.065, H, 0.117, tint)
    if (!i) continue
    const mid = (edges[i - 1] + x) / 2,
      span = x - edges[i - 1] - 0.067
    if (i !== door) {
      panes.push([mid, (head - H) / 2, 0.082, span, head - 0.079])
      f.box(mid, 2.281, 0.097, span, 0.092, 0.124, tint)
    }
    panes.push([mid, head / 2, 0.082, span, H - head - 0.074])
    f.box(mid, 2.235 + head, 0.096, span, 0.083, 0.136, tint)
  }
  const w = edges.at(-1) * 2
  f.room(0, 2.235 + H / 2, 0, w, H, name, 1, panes, door ? [0, edges[door], 0.038, 0] : undefined)
  f.solid('plaster', 0, 6.062, 0.066, w, 0.894, 0.257, stucco)
  f.box(0, 6.473, 0.24, w, 0.086, 0.386, pale)
}
function shades(f, xs) {
  for (const x of xs)
    for (const y of [8.197, 10.889]) {
      f.box(x, y, 0.408, 2.894, 0.119, 1.281, teal, 0, 0, 0.113)
      f.box(x, y - 0.106, 1.048, 2.93, 0.144, 0.056, teal)
      for (const s of [-1, 1])
        f.beam([x + 1.31 * s, y - 0.58, -0.322], [x + 1.31 * s, y - 0.084, 0.991], 0.036, bronze)
    }
}
export function avenueFront(work) {
  const base = work.frame(x0, z0, -2.3007).sub(0, 0.502)
  base.box(-0.282, 2.219, 0.56, 13.18, 0.05, 1.38, 0xbeb4a1)
  for (let i = -8; i <= 8; i++) base.box(i * 0.768 - 0.26, 2.245, 0.562, 0.009, 0.003, 1.378, 0x88806f)
  const corner = base.sub(-6.813 + frontage / 2, 0),
    gallery = base.sub(1.626, 0)
  glazing(corner, [-frontage / 2, -1.808, -0.796, 0.796, 1.912, frontage / 2], 3, noa, bronze)
  const side = base.sub(-6.813, -sideLength / 2, -Math.PI / 2)
  glazing(
    side,
    [-7.28, -5.87, -3.167, -2.669, 0.14, 2.948, 3.373, 6.261, 7.28],
    0,
    { main: noa, returnOrigin: { x: -frontage / 2, z: -sideLength / 2, direction: -1 } },
    bronze,
  )
  glazing(gallery, [-galleryWidth / 2, -0.753, 0.753, galleryWidth / 2], 2, collective, pale)
  for (const [f, w, label] of [
    [corner, 2.135, 'noa'],
    [side, 2.28, 'noa'],
    [gallery, 3.473, collective],
  ]) {
    f.box(0, 5.886, 0.433, w + 0.08, 0.493, 0.543, stucco)
    f.sign(0, 5.886, 0.714, w, 0.457, label, '#e1d9ca', '#273339', 'bold SIZE Georgia')
  }
  for (const x of [-6.813, -0.846, 3.783, 6.266]) {
    base.solid('plaster', x, 4.302, 0.116, x < -6 ? 0.31 : x < 0 ? 0.873 : 0.201, 4.138, 0.473, stucco)
    base.solid('glow', x, 4.568, 0.398, 0.112, 0.41, 0.088, 0xffedcc)
    base.lamp(x, 4.617, 0.537, 2.35)
  }
  for (const x of [-6.956, -2.965, 3.161, 7.29])
    side.solid('plaster', x, 4.091, 0.14, 0.237, 3.7, 0.236, stucco)
  // The lift lobby is a separate narrow reveal beyond the gallery curtain.
  base.box(5.037, 4.041, 0.087, 2.338, 3.618, 0.123, bronze)
  base.box(4.517, 3.971, 0.169, 1.196, 2.733, 0.134, pale)
  base.box(4.52, 4.07, 0.251, 1.023, 1.61, 0.053, 0x364844)
  base.pane(4.518, 4.071, 0.292, 1.064, 1.62)
  base.box(5.059, 5.498, 0.517, 2.616, 0.158, 1.233, teal)
  base.box(5.029, 5.891, 0.392, 2.491, 0.486, 0.583, stucco)
  base.sign(5.029, 5.891, 0.704, 1.29, 0.451, '345', '#e1d9ca', '#343639', 'bold SIZE Arial')
  for (const z of [-1.27, -3.82, -6.37, -8.92, -11.47, -14.02])
    side.box(z + 7.28, 2.327, 0.215, 0.063, 0.179, 0.32, bronze)
  shades(base, [-4.02, 0, 4.02])
  shades(side, [-5.62, -1.91, 1.91, 5.62])
}
export function avenueAtlas(c, name) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  const reception = name === noa
  const text = reception
    ? ['noa', 'BOTANICALS', 'ALOHA', 'Welcome']
    : ['Pakalolo Collective', 'G A L L E R Y', 'COLLECTIVE', 'P A K A L O L O']
  text.forEach((t, j) => {
    c.fillStyle = reception ? '#263e3d' : j < 2 ? '#1f2022' : '#21502e'
    c.fillRect(0, 64 * j, 512, 64)
    c.fillStyle = reception ? '#ffeabd' : '#faf6e9'
    c.font = j ? 'bold 39px Arial' : 'bold 57px Georgia'
    c.fillText(t, 256, 64 * j + 32, 480)
  })
}
function endcap(g, width, rows) {
  g.foot(width, 0.41)
  g.box(0, 0.36, 0, width, 0.72, 0.417, pale)
  for (const s of [-1, 1])
    for (const t of [-1, 1]) g.box(s * (width / 2 - 0.022), 1.421, t * 0.18, 0.031, 1.524, 0.031, iron)
  for (let j = 0; j < rows; j++) {
    const y = 0.745 + j * 0.363
    g.put('board', 0, y, 0, width, 0.038, 0.427, oak)
    const n = Math.floor(width / 0.19)
    for (let k = 0; k < n; k++) {
      const x = ((k + 0.5) / n - 0.5) * width,
        shade = [0x27443d, 0xf3f0dd, 0x8d9773, 0xd7c19c][(j + Math.floor(k / 2)) % 4]
      if ((j + k) % 4 === 0) {
        g.put('tube', x, y + 0.086, 0.097, 0.113, 0.13, 0.113, shade)
        g.put('tube', x, y + 0.161, 0.097, 0.115, 0.027, 0.115, iron)
      } else {
        g.box(x, y + 0.132, 0.065, 0.136, 0.221, 0.155, shade)
        g.box(x, y + 0.148, 0.148, 0.086, 0.063, 0.011, k % 2 ? pale : forest)
      }
    }
  }
}
function bouquet(g, x, y, z) {
  g.put('cone', x, y + 0.138, z, 0.218, 0.281, 0.221, forest)
  for (let j = 0; j < 18; j++) {
    const a = j * 2.4,
      u = x + 0.141 * Math.sin(a),
      v = z + 0.141 * Math.cos(a)
    g.put('frond', u, y + 0.37, v, 0.112, 0.428, 0.057, j % 2 ? 0x456b41 : 0x2d4f32, 0, 1.07, a)
    g.put('oval', u, y + 0.51 + 0.08 * Math.cos(j), v, 0.105, 0.147, 0.111, j % 3 ? 0xae3448 : 0xffbd95)
  }
}
export function noaPlan({ frame, W, h, B, plant, bounce, lights, till }) {
  const g = frame()
  // Side glazing ends before the service rooms.
  g.put('lining', -W, h / 2, (B - sideLength) / 2, 0.09, h, -B - sideLength, pale)
  for (const x of [-5.87, -3.167, -2.669, 0.14, 2.948, 3.373, 6.261])
    g.box(-W + 0.043, h / 2, x - sideLength / 2, 0.094, h, 0.077, bronze)
  g.box(-W + 0.043, head, -sideLength / 2, 0.091, 0.088, sideLength, bronze)
  g.box(-W + 0.043, 0.111, -sideLength / 2, 0.135, 0.222, sideLength, bronze)
  for (const x of [-1.808, -0.796, 0.796, 1.912]) g.box(x, h / 2, -0.007, 0.052, h, 0.047, bronze)
  g.box(0, head, -0.022, W * 2, 0.072, 0.049, bronze)
  for (const s of [-1, 1]) {
    g.box(s * 0.759, 1.235, -0.066, 0.028, 0.659, 0.069, bronze)
    g.put('metal', s * 0.725, 1.235, -0.104, 0.035, 0.724, 0.039, brass)
  }
  const screen = frame(0.966, -4.51)
  screen.foot(3.605, 0.192)
  screen.box(0, h / 2, 0, 3.605, h, 0.124, woodTone)
  for (let j = -18; j <= 18; j++) screen.put('board', j * 0.097, h / 2, 0.087, 0.062, h, 0.065, oak)
  screen.box(0.206, 1.747, 0.138, 2.203, 2.991, 0.063, forest)
  screen.put('stallSign', 0.206, 2.07, 0.181, 1.867, 0.471, 0.042, 0x00ff00)
  for (let j = 0; j < 16; j++)
    screen.put(
      'frond',
      0.219 + 0.888 * Math.sin(j * 2.4),
      1.919 + 0.83 * Math.cos(j * 2.4),
      0.217,
      0.203,
      0.533,
      0.062,
      brass,
      j * 2.4,
    )
  const reception = frame(1.102, -3.221)
  reception.foot(1.983, 0.673)
  reception.put('board', 0, 0.509, 0, 1.931, 1.019, 0.658, woodTone)
  reception.put('board', 0, 1.041, 0, 2.005, 0.067, 0.704, oak)
  reception.put('stallSign', 0, 0.628, 0.341, 1.053, 0.359, 0.023, 0)
  reception.put('stallSign', 0, 0.359, 0.341, 1.054, 0.163, 0.023, 0xff0000)
  till(1.715, -3.316, 1.079)
  plant(-0.416, 0, -3.728)
  for (let j = 0; j < 19; j++) {
    const a = j * 2.4
    g.put(
      'frond',
      -0.389 + 0.125 * Math.sin(a),
      0.862 + j * 0.036,
      -3.735 + 0.123 * Math.cos(a),
      0.147,
      0.632,
      0.092,
      j % 3 ? 0x466831 : 0x255125,
      0,
      0.731,
      a,
    )
  }
  for (const z of [-7.71, -11.76]) {
    const panel = frame(W - 0.063, z, -Math.PI / 2)
    panel.put('board', 0, 1.461, 0, 1.458, 2.82, 0.071, woodTone)
    panel.put('stallSign', 0, 1.74, 0.056, 1.293, 0.317, 0.034, 0xff0000)
    panel.put('stallSign', 0, 2.014, 0.056, 1.292, 0.222, 0.034, 0)
  }
  for (const s of [-1, 1]) {
    const door = frame(-1.813 + s * 0.455, -4.052, (s * Math.PI) / 2)
    door.box(0, 1.183, 0.433, 0.878, 2.365, 0.058, iron)
    door.box(0, 1.184, 0.396, 0.063, 0.537, 0.087, bronze)
    frame(-1.813 + s * 0.888, -4.052).foot(0.061, 0.878)
  }
  for (const z of [-5.593, -9.377, -13.261]) {
    for (const s of [-1, 1]) {
      endcap(frame(s * (W - 0.293), z, (-s * Math.PI) / 2), 2.114, 4)
      endcap(frame(s * 1.932, z - 0.964), 1.081, 4)
    }
    g.box(0, h - 0.263, z, 2 * W, 0.513, 0.377, pale)
  }
  frame(0, -10.483).foot(0.96, 0.96)
  g.put('tube', 0, 0.41, -10.483, 0.112, 0.821, 0.111, iron)
  g.put('tube', 0, 0.043, -10.483, 0.579, 0.061, 0.579, iron)
  g.put('tube', 0, 0.847, -10.483, 1.095, 0.063, 1.095, oak)
  bouquet(g, 0, 0.88, -10.483)
  const desk = frame(0, B + 1.995)
  desk.foot(4.299, 0.863)
  desk.box(0, 0.511, 0, 4.283, 1.018, 0.856, pale)
  desk.put('board', 0, 1.028, 0, 4.343, 0.074, 0.913, oak)
  for (const s of [-1, 1]) {
    till(s * 1.271, B + 1.873, 1.065)
    g.box(s * 1.267, 1.254, B + 0.179, 1.131, 2.505, 0.084, iron)
    g.put('stallSign', s * 1.271, 2.533, B + 1.869, 1.134, 0.214, 0.068, 0xff0000)
    lights(1.054 * s, -8.723, 15.491)
  }
  plant(2.223, 0, -1.363)
  for (const z of [-2.68, -6.33, -10.5, -15.641]) bounce(0, 2.72, z, 1.181)
}
const woodTone = 0x684633
export function collectivePlan({ frame, W, h, B, rail, lights, bounce }) {
  const g = frame()
  g.box(0, head, -0.023, W * 2, 0.074, 0.058, pale)
  for (const s of [-1, 1]) {
    g.box(s * 0.753, h / 2, -0.032, 0.076, h, 0.078, pale)
    g.put('metal', s * 0.654, 1.112, -0.089, 0.037, 0.506, 0.072, bronze)
    g.put('drape', s * 1.718, 1.413, -0.204, 0.528, 2.782, 0.139, pale)
    lights(s * 1.138, B * 0.5, -B * 0.978)
  }
  const wall = frame(-W + 0.139, -1.341, Math.PI / 2)
  wall.foot(2.388, 0.25)
  wall.box(0, 1.47, 0, 2.38, 2.941, 0.149, 0x274e28)
  for (let i = 0; i < 17; i++)
    for (let j = 0; j < 14; j++)
      wall.put(
        'frond',
        -1.089 + i * 0.136,
        0.169 + j * 0.198,
        0.128,
        0.205,
        0.381,
        0.137,
        [0x3d6f2f, 0x2c4c22, 0x68903b][(i * j + i + j) % 3],
        i * 1.23 + j * 0.455,
      )
  for (let j = 0; j < 51; j++) {
    const a = (j * Math.PI * 2) / 51
    wall.put(
      'light',
      0.511 * Math.sin(a),
      1.533 + 0.511 * Math.cos(a),
      0.291,
      0.069,
      0.029,
      0.034,
      0xc9ffdd,
      -a,
    )
  }
  wall.put('stallSign', 0, 1.767, 0.316, 0.864, 0.139, 0.039, 0xffff00)
  wall.put('stallSign', 0, 1.319, 0.316, 0.864, 0.147, 0.039, 0x00ff00)
  for (let j = -3; j <= 3; j++)
    wall.put(
      'frond',
      0.112 * Math.sin(j * 0.51),
      1.521 + 0.038 * Math.cos(j * 0.6),
      0.33,
      0.058,
      0.275,
      0.056,
      0x7fec72,
      -j * 0.502,
    )
  const art = frame(-W + 0.036, -7.003, Math.PI / 2)
  art.put('brick', 0, h / 2, 0, 8.75, h, 0.05, pale)
  for (let i = 0; i < 8; i++) {
    const u = (i - 3.5) * 1.049,
      w = [0.941, 0.633, 0.781, 1.021, 0.569, 0.827, 0.983, 0.798][i],
      y = i % 3 ? 1.929 + 0.086 * Math.sin(i * 4) : 1.75,
      ht = i % 3 ? 0.842 : 1.243
    art.box(u, y, 0.078, w, ht, 0.081, i % 2 ? oak : iron)
    art.box(u, y, 0.123, w - 0.053, ht - 0.053, 0.022, pale)
    art.put(
      ['waveArt', 'breaker', 'landscape', 'quilt'][i % 4],
      u,
      y,
      0.144,
      w - 0.144,
      ht - 0.144,
      0.026,
      0xc37543,
    )
    if (i % 3) art.put(i % 2 ? 'landscape' : 'waveArt', u + 0.077, 1.166, 0.115, 0.513, 0.332, 0.032, teal)
    if (i === 3 || i === 6)
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4
        art.put(
          'oval',
          u + 0.18 * Math.cos(a),
          y + 0.18 * Math.sin(a),
          0.17,
          0.125,
          0.312,
          0.018,
          i === 3 ? brass : 0xffdbc7,
          a - Math.PI / 2,
        )
      }
    art.box(u + 0.36, y - ht / 2 - 0.085, 0.051, 0.126, 0.061, 0.009, pale)
  }
  for (const z of [-3.796, -6.417, -9.062]) {
    const table = frame(-1.741, z, Math.PI / 2)
    table.foot(1.86, 0.463)
    table.box(0, 0.779, 0, 1.866, 0.058, 0.445, iron)
    for (const s of [-1, 1])
      for (const t of [-1, 1]) table.box(0.883 * s, 0.394, 0.194 * t, 0.037, 0.786, 0.037, iron)
    for (let i = -2; i <= 2; i++)
      table.put(i % 2 ? 'waveArt' : 'breaker', i * 0.342, 0.956, 0.031, 0.296, 0.341, 0.039, oak, 0, -0.146)
  }
  rail(frame(W - 0.38, -1.83, -Math.PI / 2), 2.516)
  for (const z of [-4.291, -7.213, -10.187]) {
    const bay = frame(W - 0.239, z, -Math.PI / 2)
    if (z === -7.213) {
      bay.foot(2.204, 0.41)
      for (const y of [0.122, 0.776, 1.424, 2.098, 2.716]) bay.box(0, y, 0, 2.202, 0.055, 0.412, pale)
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.341
        bay.put(i % 2 ? 'waveArt' : 'landscape', x, 0.983, 0.041, 0.287, 0.366, 0.038, oak, 0, -0.18)
        bay.put('board', x, 0.359, 0.058, 0.266, 0.414, 0.183, [forest, oak, iron][i % 3])
        bay.put('tube', x, 1.581, 0.073, 0.143, 0.257, 0.139, i % 2 ? forest : oak)
      }
      bay.put('oval', 0, 2.394, 0.045, 1.29, 0.388, 0.096, 0x728c99)
    } else endcap(bay, 2.204, 5)
    for (const s of [-1, 1]) bay.box(1.138 * s, 1.449, 0.029, 0.088, 2.894, 0.454, pale)
  }
  const cash = frame(0.586, B + 1.727)
  cash.foot(1.786, 0.807)
  cash.box(0, 0.498, 0, 1.768, 0.996, 0.796, iron)
  cash.put('stallSign', 0, 0.688, 0.414, 1.49, 0.243, 0.03, 0)
  cash.box(0, 1.031, 0, 1.804, 0.083, 0.859, woodTone)
  g.put('drape', -1.19, 1.197, B + 0.129, 1.216, 2.394, 0.219, 0xb3aca8)
  g.put('breaker', 0.548, 1.84, B + 0.093, 1.47, 1.574, 0.057, teal)
  g.put('tube', 0, h - 0.246, B / 2, 0.379, -B, 0.379, pale, 0, Math.PI / 2)
  for (let j = 0; j < 6; j++) {
    const z = -1.37 - j * 2.058
    g.put('tube', 0, h - 0.433, z, 0.489, 0.144, 0.489, pale)
    g.put('tube', 0, h - 0.513, z, 0.374, 0.026, 0.374, iron)
    g.put('tube', 0, h - 0.532, z, 0.274, 0.022, 0.274, pale)
  }
  for (const z of [-7.491, -10.553]) {
    g.put('tube', 0.771, 2.914, z, 0.015, 0.911, 0.015, iron)
    g.put('light', 0.771, 2.314, z, 0.311, 0.256, 0.31, 0xffb653)
    for (let i = 0; i < 21; i++) {
      const a = (i * Math.PI * 2) / 21
      for (let j = -2; j <= 2; j++) {
        const r = 0.224 - 0.019 * j * j
        g.box(
          0.771 + r * Math.cos(a),
          2.321 + j * 0.086,
          z + r * Math.sin(a),
          0.024,
          0.113,
          0.028,
          oak,
          0,
          -0.336 * j,
          Math.PI / 2 - a,
        )
      }
    }
  }
  for (const z of [-1.473, -4.958, -7.491, -10.553]) bounce(0.374, 2.461, z, 1.133)
}
