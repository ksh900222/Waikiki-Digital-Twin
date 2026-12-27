// 325 Seaside. The Beall ground plan shows a public walkway beside two
// vehicle lanes. The published rendering proposes a tenant, but the street
// photo shows a vacant wall. Column pitch and the market transition are inferred.
export const marketWalk = 'Dukes Marketplace Walkway',
  garage = 'Waikiki Parking Garage'
export const passageKeys = { [marketWalk]: 'activity-hut', [garage]: 'fun-in-the-sun' }
export const passageWidth = 18.64,
  passageDepth = 39.6
export const boothPane = { x: -4.33, door: 21.5, width: 2.38, height: 1.43, rise: 0.92, gap: 0 }
const route = {
  drive: ['차량 출입구와 기둥', -2.49, -2.6, -0.058, 0.06],
  lane: ['전구 아래 보행로', 2.95, -6.15, 0.035, 0.124],
  case: ['듀크스 마켓 간판', 3.33, -24.44, 0.03, 0.031],
  salon: ['시장 안쪽 의류와 액세서리', 3.64, -31.28, -0.025, -0.036],
  glass: ['안내 창구 유리', -2.04, -19.41, -0.767, 0.021],
}
export const passageViews = {
  [marketWalk]: { entry: ['시사이드에서 시장 방향', 3.52, -0.59, -0.045, 0.112], ...route },
  [garage]: { entry: ['시사이드에서 주차장 방향', -3.02, -0.63, -0.074, 0.086], ...route },
}
const chalk = 0xf4efdb,
  wall = 0xcccac2,
  steel = 0x838784,
  tar = 0x383737,
  ink = 0x232429,
  green = 0x135e48,
  gold = 0xf0b439,
  bulb = 0xffba5c,
  red = 0xc74728
// Pack traffic and vacancy signs into the two former tenant cells.
function signs(rows) {
  return (ctx, w, h) => {
    const span = w / rows.length
    rows.forEach(([title, bg, fg], i) => {
      ctx.fillStyle = bg
      ctx.fillRect(i * span, 0, span, h)
      ctx.fillStyle = fg
      ctx.font = 'bold 33px Arial'
      ctx.fillText(title, (i + 0.5) * span, h * 0.53, span - 10)
    })
  }
}
const mainMark = signs([
  ['Duke’s Marketplace', '#11533e', '#fff4cd'],
  ['FOR LEASE', '#eeeae1', '#273132'],
])
const roadMark = signs([
  ['P', '#215495', '#fafafa'],
  ['LEFT TURN', '#f9f4e9', '#242424'],
  ['EXIT ONLY', '#205190', '#ffffff'],
  ['← ONE WAY', '#f7f7ee', '#101316'],
])
function scooter(g, color) {
  const tire = 0x191a1e
  for (const z of [-0.545, 0.544]) {
    for (const [r, d, c] of [
      [0.446, 0.119, tire],
      [0.296, 0.138, steel],
      [0.164, 0.15, tar],
    ])
      g.solid('pole', 0, 2.46, z, r, d, r, c, 0, Math.PI / 2)
    g.solid('ball', 0, 2.659, z, 0.184, 0.092, 0.451, color)
  }
  g.box(0, 2.505, -0.04, 0.362, 0.109, 0.777, tar)
  g.solid('ball', 0, 2.759, -0.421, 0.483, 0.461, 0.827, color)
  g.solid('ball', 0, 2.97, -0.383, 0.468, 0.179, 0.793, tire)
  g.solid('ball', 0, 2.92, 0.389, 0.419, 0.656, 0.197, color, -0.246)
  g.solid('ball', 0, 3.217, 0.326, 0.447, 0.236, 0.225, color)
  g.solid('ball', 0, 3.238, 0.427, 0.224, 0.152, 0.096, 0xe3ebe9)
  g.beam([-0.35, 3.22, 0.314], [0.35, 3.22, 0.314], 0.037, tire)
  for (const s of [-1, 1]) {
    g.beam([s * 0.198, 3.23, 0.321], [s * 0.303, 3.46, 0.317], 0.015, steel)
    g.solid('ball', s * 0.303, 3.46, 0.317, 0.127, 0.089, 0.048, tire)
    g.beam([s * 0.075, 2.458, 0.54], [s * 0.075, 2.88, 0.378], 0.026, steel)
  }
  g.block(0, 0, 0.485)
  g.shade(0, 0, 0.82, 0.58)
}
export function passageFront(base) {
  const f = base.sub(-4.75, 1.06)
  f.room(
    0,
    4.305,
    0,
    passageWidth,
    4.14,
    { variants: [marketWalk, garage], pick: (x) => (x < -0.69 ? 1 : 0), change() {} },
    0,
    0,
  )
  // The former cinema has a single tall glazed volume above the drive.
  const upper = f.sub(0, 1.48)
  upper.box(0, 6.467, -0.79, 19.08, 0.18, 1.78, steel)
  for (const x of [-9.42, 9.42]) upper.box(x, 11.05, -0.82, 0.27, 9.35, 1.93, steel)
  upper.box(0, 6.69, -0.06, 19.13, 0.63, 0.55, wall)
  upper.box(0, 10.41, -0.18, 19.13, 6.84, 0.52, 0x183939)
  upper.pane(0, 10.41, 0.11, 18.23, 6.8)
  for (let i = -6; i <= 6; i++) upper.box(i * 1.515, 10.41, 0.14, i % 3 ? 0.038 : 0.095, 6.85, 0.09, 0x345350)
  for (let i = 0; i < 3; i++) upper.box(0, 8.69 + i * 1.7, 0.14, 18.3, 0.034, 0.074, 0x385552)
  for (const s of [-1, 1]) upper.box(s * 9.34, 10.45, 0.022, 0.47, 6.92, 0.45, 0x72837e)
  upper.box(0, 14.99, -0.13, 19.06, 2.31, 0.59, 0x9daba3)
  for (let i = -4; i <= 4; i++) upper.box(i * 2.14, 14.99, 0.18, 0.037, 2.31, 0.046, steel)
  upper.sign(0.85, 6.68, 0.238, 3.74, 0.53, mainMark, undefined, undefined, undefined, 0.01, 0.49)
  f.box(7.45, 4.28, 0.08, 3.72, 4.21, 0.33, wall)
  f.sign(6.75, 4.07, 0.257, 1.47, 0.55, mainMark, undefined, undefined, undefined, 0.51, 0.99)
  for (let j = 0; j < 5; j++) f.box(7.48, 2.67 + j * 0.79, 0.25, 3.59, 0.018, 0.012, 0xa5a598)
  f.box(-9.23, 4.29, 0.07, 0.36, 4.2, 0.31, chalk)
  f.sign(-8.82, 5.78, 0.256, 0.67, 0.84, roadMark, undefined, undefined, undefined, 0.005, 0.245)
  f.box(0, 2.152, 3.53, 18.8, 0.164, 7.16, 0x9d9688)
  for (const x of [-5.04, -0.61]) {
    f.box(x, 2.245, 2.92, 0.154, 0.035, 5.934, gold)
  }
  for (let j = 1; j <= 5; j++) f.box(4.34, 2.237, j * 1.31, 9.84, 0.008, 0.022, 0x78726a)
  f.box(0, 2.056, 7.991, 18.8, 0.16, 1.792, 0x9d9688, 0.11)
  for (const [x, z] of [
    [-8.52, 4.99],
    [8.39, 3.22],
  ]) {
    f.box(x, 2.451, z, 1.58, 0.484, 3.62, 0x78634d)
    f.box(x, 2.709, z, 1.609, 0.074, 3.694, 0xb4ab92)
    for (let k = 0; k < 11; k++)
      f.plant(
        x + 0.39 * Math.cos(k * 2.75),
        2.73,
        z - 1.5 + k * 0.31,
        0.69 + 0.61 * Math.sin(k) ** 2,
        45 + k,
        true,
      )
    f.block(x, z, 0.86)
  }
  for (const [i, color] of [0xabcfc0, 0xfaf7e2, 0x30353e].entries()) {
    scooter(f.sub(5.02 + i * 0.936, 4.69 + i * 0.15, 0.32 - 0.22 * i), color)
  }
  f.box(-5.01, 2.31, 1.59, 0.98, 0.15, 3.47, 0x888478)
  f.box(-5.01, 3.63, 2.42, 0.068, 2.67, 0.068, steel)
  f.sign(-5.01, 4.61, 2.49, 0.866, 0.462, roadMark, undefined, undefined, undefined, 0.255, 0.495)
  f.sign(-5.01, 4.064, 2.49, 0.83, 0.426, roadMark, undefined, undefined, undefined, 0.505, 0.745)
  f.box(2.03, 5.87, 0.35, 0.056, 0.93, 0.05, steel)
  f.sign(2.03, 5.56, 0.44, 1.54, 0.401, roadMark, undefined, undefined, undefined, 0.755, 0.995)
  for (const x of [-7.33, -2.76, 1.51, 4.76]) f.lamp(x, 6.16, 0.38, 4.22)
}
export function passageLabels(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = 'bold 44px Georgia'
  ;['Duke’s Marketplace', 'WAIKIKI PARKING', '← EXIT', 'PARKING →'].forEach((t, i) => {
    c.fillStyle = ['#134c39', '#163568', '#303138', '#134089'][i]
    c.fillRect(0, i * 64, 512, 64)
    c.fillStyle = '#fff1cc'
    c.fillText(t, 256, i * 64 + 33, 487)
  })
}
export function passageRoom({ frame }) {
  const { box, put } = frame()
  const solid = (x, z, w, d, h, c) => {
    box(x, h / 2, z, w, h, d, c)
    frame(x, z).foot(w, d)
  }
  const sign = (i, x, y, z, w, h) =>
    put('stallSign', x, y, z, w, h, 0.046, [0, 0xff0000, 0xff00, 0xffff00][i])
  const column = (x, z, r) => {
    const g = frame(x, z)
    g.foot(2 * r, r * 2)
    g.put('tube', 0, 2.06, 0, r * 2, 4.12, r * 2, chalk)
    g.put('tube', 0, 0.15, 0, 2 * r + 0.05, 0.3, 2 * r + 0.05, wall)
    g.put('tube', 0, 3.92, 0, r * 2 + 0.18, 0.4, r * 2 + 0.18, wall)
  }
  put('floor', 0, -0.086, -19.8, 18.7, 0.17, 39.66, 0x8f8376)
  box(-4.94, 0.004, -13.22, 8.73, 0.012, 26.44, 0x5b5854)
  for (const x of [-9.28, 9.28]) box(x, 2.4, -19.8, 0.1, 4.82, 39.6, wall)
  box(0, 2.51, -39.58, 18.68, 5.03, 0.08, wall)
  box(0, 4.21, -12.97, 18.68, 0.16, 25.94, tar)
  for (let i = 0; i < 6; i++) {
    const z = -1.24 - i * 4.25
    column(-5.03, z, 0.414)
    column(-8.89, z, 0.291)
    column(1.16, z, 0.236)
    box(0, 3.97, z, 18.63, 0.251, 0.27, 0x504c49)
    for (const x of [-7.38, -2.81]) put('light', x, 3.78, z, 0.616, 0.064, 0.406, 0xfff8da)
  }
  for (const x of [-8.07, -6.68, -3.53, -2.24, 0.43, 3.32, 4.5])
    put('tube', x, 3.86, -12.94, 0.076, 25.86, 0.076, steel, 0, Math.PI / 2)
  // Raised central island, two traffic arms and the narrow pedestrian curb.
  for (const [x, w] of [
    [-5.03, 1.09],
    [-0.6, 0.217],
    [-9.06, 0.46],
  ]) {
    box(x, 0.085, -10.32, w, 0.165, 20.64, wall)
    for (const s of [-1, 1]) box(x + s * w * 0.47, 0.143, -10.32, 0.042, 0.078, 20.64, gold)
  }
  for (const x of [-7.17, -2.83]) {
    const g = frame(x, -8, x < -5 ? 0 : Math.PI)
    g.box(0, 0.018, 0, 0.137, 0.012, 2.26, chalk)
    for (const s of [-1, 1]) g.box(s * 0.254, 0.018, 0.87, 0.116, 0.012, 0.81, chalk, 0, 0, -s * 0.74)
    const post = x + 1.195
    solid(post, -17.97, 0.42, 0.6, 1.13, green)
    box(x, 1.02, -17.95, 2.49, 0.099, 0.067, chalk)
    for (let i = -2; i <= 2; i++) box(x + i * 0.463, 1.02, -17.91, 0.18, 0.093, 0.016, red)
    frame(x, -17.95).foot(2.44, 0.18)
  }
  solid(7.46, -10.53, 3.7, 21.06, 4.1, wall)
  for (let j = 0; j < 11; j++) box(5.59, 2, -1 - j * 1.94, 0.036, 3.97, 0.036, steel)
  for (let j = 0; j < 5; j++) box(5.58, 0.36 + j * 0.795, -10.49, 0.033, 0.024, 20.98, steel)
  // Two white recessed utility doors on the vacant tenancy.
  for (const z of [-2.98, -4.04]) {
    box(5.555, 1.24, z, 0.07, 2.48, 1.04, chalk)
    box(5.49, 1.096, z + (z < -3.5 ? 0.38 : -0.38), 0.101, 0.38, 0.043, steel)
  }
  for (let j = 0; j < 15; j++) box(2.49, 0.008, -0.94 - j * 1.45, 6.07, 0.014, 0.029, 0x64594e)
  for (let i = 0; i < 5; i++) {
    const x = 0.03 + i * 1.25
    for (let j = 0; j < 24; j++) {
      const z = -0.56 - j * 1.029
      const y = 3.62 - 0.36 * Math.abs(Math.sin((j * Math.PI) / 6))
      box(x, y, z, 0.029, 0.028, 1.07, ink, 0, j % 6 < 3 ? -0.118 : 0.118)
      box(x, y - 0.093, z, 0.058, 0.185, 0.058, ink)
      put('light', x, y - 0.2, z, 0.088, 0.131, 0.088, bulb)
    }
  }
  // Pay station and glazed attendant window.
  solid(-4.33, -22.99, 2.54, 2.99, 0.92, steel)
  for (const s of [-1, 1]) box(-4.33 + s * 1.22, 1.7, -22.99, 0.107, 1.74, 2.98, green)
  box(-4.33, 1.67, -24.43, 2.43, 1.63, 0.1, wall)
  box(-4.33, 2.46, -22.95, 2.8, 0.24, 3.31, green)
  box(-4.33, 0.945, -21.53, 2.75, 0.076, 0.52, ink)
  box(-4.62, 1.247, -22.23, 0.68, 0.41, 0.108, ink)
  box(-4.62, 1.25, -22.16, 0.612, 0.338, 0.028, 0x447880)
  box(-3.72, 1.103, -21.8, 0.37, 0.33, 0.34, tar)
  box(-4.104, 1.66, -21.51, 0.064, 1.46, 0.07, green)
  put('light', -4.34, 2.306, -23, 1.16, 0.06, 0.337, chalk)
  sign(1, -4.33, 2.78, -21.35, 3.42, 0.545)
  sign(2, -7.17, 3.13, -15.4, 1.975, 0.38)
  sign(3, -2.68, 3.13, -15.4, 2.16, 0.38)
  box(-4.91, 3.56, -32.63, 8.79, 0.28, 13.62, steel)
  for (let j = 0; j < 6; j++) {
    const z = -26.8 - j * 2.28
    box(-4.85, 2.05, z, 8.91, 0.83, 0.28, wall)
    box(-4.79, 0.49, z, 8.951, 0.98, 0.295, steel)
    for (let i = 0; i < 5; i++) box(-8.82 + i * 1.92, 1.29, z, 0.083, 0.69, 0.074, ink)
  }
  frame(-4.94, -33.13).foot(8.86, 13.12)
  // The rear lane has a lighter canvas roof and a narrow bend between racks.
  put('sky', 0, 6.2, -32.64, 18.8, 0.13, 13.95, chalk)
  for (const x of [-9.26, 9.26]) box(x, 5.46, -32.63, 0.11, 1.88, 13.98, wall)
  box(0, 5.54, -39.54, 18.8, 1.52, 0.11, wall)
  box(0, 5.04, -25.91, 18.75, 2.12, 0.14, wall)
  for (let j = 0; j < 3; j++) {
    const z = -28.37 - j * 4.67
    for (let i = -7; i <= 7; i++) {
      const x = 3.58 + i * 0.516,
        y = 3.75 + i * i * 0.012
      box(x, y, z, 0.532, 0.023, 0.023, ink, 0.047 * i)
      put('light', x, y - 0.147, z, 0.078, 0.114, 0.078, bulb)
    }
  }
  sign(0, 3.55, 2.987, -28.5, 4.77, 0.762)
  for (const x of [1.24, 5.86]) box(x, 2, -28.59, 0.083, 4, 0.083, green)
  const cloth = [0x066978, 0xc33950, 0x173657, 0xefa447, 0xeac9c1, 0x659f88, 0xb04127]
  // End stand: open display of folded shirts and woven hats.
  solid(3.62, -39.06, 3.9, 0.937, 0.927, 0x72402e)
  for (let j = -3; j <= 3; j++) {
    for (let k = 0; k < 5; k++)
      box(3.62 + j * 0.48, 0.966 + k * 0.064, -38.89, 0.421, 0.059, 0.344, cloth[(j + 3 + k) % 7])
    for (let k = 0; k < 3; k++) {
      put('tube', 3.62 + j * 0.48, 1.6 + k * 0.48, -39.34, 0.423, 0.04, 0.423, 0xc38d51, 0, Math.PI / 2)
      put('tube', 3.62 + j * 0.48, 1.6 + k * 0.48, -39.27, 0.223, 0.14, 0.223, 0xe5b475, 0, Math.PI / 2)
    }
  }
  for (let j = 0; j < 4; j++)
    for (const s of [-1, 1]) {
      const x = 3.62 + s * (j % 2 === 0 ? 1.835 : 1.49),
        z = -29.71 - j * 2.75
      const g = frame(x, z, (-s * Math.PI) / 2 + (j % 2 ? 0.058 : -0.047))
      g.foot(2.64, 3.28, -1.29)
      g.box(0, 2.96, -1.18, 2.79, 0.085, 3.54, j % 2 ? chalk : wall, 0, 0.164)
      g.box(0, 2.61, 0.41, 2.77, 0.286, 0.065, j % 2 ? 0x846040 : 0x625242)
      for (let k = -5; k <= 5; k++) g.box(k * 0.235, 2.546, 0.448, 0.147, 0.181, 0.043, 0xbfa689)
      g.put('light', 0, 2.428, 0.323, 2.36, 0.04, 0.073, 0xffecd2)
      g.box(0, 1.22, -1.28, 2.76, 2.43, 0.08, 0x624831)
      for (const side of [-1, 1]) g.box(side * 1.31, 1.42, 0, 0.068, 2.84, 0.068, steel)
      if ((j + s + 1) % 3 === 0) {
        g.box(0, 0.56, -0.12, 2.47, 1.09, 0.72, 0x5a443b)
        g.box(0, 1.134, -0.12, 2.56, 0.065, 0.763, 0xc49d62)
        for (let r = 0; r < 7; r++)
          for (let k = 0; k < 12; k++) {
            const u = (k - 5.5) * 0.197,
              v = 0.43 + r * 0.269
            g.box(u, v, -1.211, 0.165, 0.237, 0.079, cloth[(k + r * j) % 7])
            g.put('oval', u, v, -1.158, 0.107, 0.081, 0.021, r % 2 ? gold : chalk)
          }
        for (let k = -5; k <= 5; k++)
          g.put('tube', k * 0.213, 1.212, 0.034, 0.18, 0.112, 0.18, cloth[(k + j + 5) % 7])
      } else {
        g.box(0, 2.22, -0.035, 2.55, 0.049, 0.049, steel)
        for (let k = -5; k <= 5; k++) {
          const u = k * 0.222,
            a = cloth[(k + j + 6) % 7]
          g.box(u, 2.14, 0, 0.014, 0.16, 0.02, ink)
          g.put(
            'islandTee',
            u,
            1.702,
            0,
            0.212,
            0.691 + Math.sin(k) * 0.098,
            0.515,
            a,
            0,
            0,
            1.29 + k * 0.027,
          )
          g.put(
            'printSkirt',
            u,
            1.037,
            0.018,
            0.237,
            0.686 + Math.cos(k * 3.17 + j) * 0.174,
            0.57,
            a,
            0,
            0,
            1.29 + k * 0.027,
          )
        }
      }
    }
}
