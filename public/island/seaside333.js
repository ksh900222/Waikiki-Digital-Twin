import { mannequin } from './lewers.js'
// 333 Seaside Ave. Two automatic-door bays under one Ross canopy.
// The deeper sales floor widens behind the neighbouring ground-floor units.
// Dimensions and department locations are estimates from the site and photos.
export const ross = 'Ross',
  golf = 'Golf'
export function seasideRows(rows) {
  return rows
    .filter(([x, z]) => !emptyBay(x, z))
    .map((row) => (row[4] === ross ? [-69, -278.52, -2.3116, 17.78, ross, 0, 4.1] : row))
}
export function emptyBay(x, z) {
  return Math.hypot(x + 66, z + 281.8) < 0.08
}
const blue = 0x13579a,
  white = 0xfaf9ef,
  bone = 0xe7dfd1,
  ink = 0x2c3039,
  steel = 0xb7bcc1,
  cherry = 0xa73540
const colors = [ink, 0x3a4c6b, 0xf4eee1, 0x60a893, cherry, 0xcb9360, 0x6994c1, 0xd56893]
export const seasideViews = {
  [ross]: {
    entry: ['자동문과 중앙 통로', -2.55, -0.83, 0.207, -0.052],
    case: ['잡화와 선물 진열', -1.123, -7.452, 0.31, -0.14],
    fashion: ['의류 매대', -1.108, -14.61, -0.43, -0.138],
    checkout: ['계산대', 2.201, -5.444, 1.503, -0.092],
    bags: ['여행 가방과 신발', 0.5, -23.524, 0.382, -0.085],
    glass: ['입구 유리와 보도', -0.773, -4.18, 2.837, -0.071],
  },
  [golf]: {
    entry: ['쇼윈도와 정면 진열', 0, -0.824, -0.041, -0.096],
    case: ['골프 액세서리', 0.219, -1.867, -0.167, -0.153],
    clubs: ['클럽과 골프백', 0.344, -7.127, 0.102, -0.104],
    caps: ['모자와 골프화', 2.6, -5.221, 0.676, -0.069],
    glass: ['마네킹과 출입구', -1.54, -2.239, 3.077, -0.118],
  },
}
export const seasideFinishes = {
  [ross]: [0xe2e6e9, 0xf3f2ed, 0xbeb9ae, 0.094, -1],
  [golf]: [0xf6efe3, 0xfbf9ed, 0xb6a289, 0.183, -1],
}
function rossMark(c, w, h) {
  c.textBaseline = 'middle'
  c.textAlign = 'center'
  c.fillStyle = '#194e94'
  c.font = 'bold 53px Arial'
  c.fillText('ROSS', w * 0.29, h * 0.53, w * 0.515)
  c.font = 'bold 26px Arial'
  c.fillText('DRESS', w * 0.746, h * 0.312, w * 0.389)
  c.fillText('FOR LESS', w * 0.746, h * 0.713, w * 0.451)
}
export function seasideFront(f, name) {
  const big = name === ross,
    w = big ? 15.48 : 6.38,
    h = big ? 3.574 : 3.181,
    y = 2.235 + h / 2
  const panes = []
  // Sidelights and glazed transoms have separate bounds from the moving doors.
  const edges = big
    ? [-7.74, -6.141, -4.641, -3.601, -1.512, -0.57, 0.57, 1.512, 2.56, 3.601, 4.641, 6.141, 7.74]
    : [-3.19, -1.987, -0.878, 0.878, 1.987, 3.19]
  const split = big ? 2.437 : 2.399
  for (const [i, a] of edges.entries()) {
    f.box(a, y, 0.479, 0.069, h, 0.134, big ? white : steel)
    if (!i) continue
    const b = edges[i - 1],
      x = (a + b) / 2,
      span = a - b - 0.071
    if (i !== (big ? 4 : 3)) {
      panes.push([x, (split - h) / 2, 0.082, span, split - 0.071])
      f.box(x, 2.324, 0.477, span, 0.178, 0.12, big ? white : steel)
      if (big && Math.abs(x) < 4.6) f.box(x, 3.332, 0.47, span, 0.111, 0.117, white)
    }
    panes.push([x, split / 2, 0.082, span, h - split - 0.072])
  }
  f.room(0, y, 0.364, w, h, name, big ? 0 : 4, panes, [big ? -2.5565 : 0, big ? 1.0445 : 0.878, 0.035, 0])
  f.box(0, 2.235 + split, 0.472, w, 0.106, 0.152, big ? white : steel)
  if (big) {
    f.box(0, 6.394, 1.374, 17.769, 0.984, 2.87, white)
    f.box(0, 6.945, 1.374, 17.77, 0.141, 2.89, blue)
    f.sign(-1.65, 6.394, 2.823, 7.991, 0.896, rossMark, '#f5f2e8', '#13579a')
    for (const x of [-8.3, 0, 8.3]) {
      f.box(x, 4.138, 0.609, x === 0 ? 0.86 : 1.116, 3.806, 1.21, bone)
      f.lamp(x, 5.691, 1.62, 4.482)
    }
    for (const x of [-2.55, 2.55]) f.box(x, 4.788, 0.532, 4.275, 0.197, 0.239, white)
    f.box(4.897, 4.048, 0.584, 0.36, 3.619, 0.272, blue)
    const blade = f.sub(4.87, 1.757, Math.PI / 2)
    blade.box(0, 5.351, 0, 1.621, 0.732, 0.148, blue)
    for (const a of [0, Math.PI])
      blade.sub(0, 0, a).sign(0, 5.351, 0.079, 1.609, 0.715, 'ROSS', '#10347a', '#ffffff', 'bold SIZE Arial')
    for (let i = -5; i <= 5; i++) {
      f.solid('glow', i * 1.546, 5.888, 2.417, 0.146, 0.033, 0.146, white)
      f.box(i * 1.546, 7.628, 0.466, 0.191, 1.257, 0.61, white)
    }
  } else {
    for (const s of [-1, 1]) {
      f.box(3.787 * s, 4.112, 0.431, 1.276, 3.829, 0.837, bone)
      f.box(s * 1.796, 7.894, 0.772, 2.291, 0.114, 1.314, 0x27737c, 0.18)
      f.box(s * 1.796, 7.717, 1.394, 2.312, 0.189, 0.098, 0x27737c)
      f.box(s * 0.966, 3.313, 0.583, 0.038, 0.508, 0.047, steel)
    }
    f.box(0, 5.827, 0.41, 8.891, 0.789, 0.826, bone)
    f.sign(0, 5.797, 0.836, 5.366, 0.752, 'Ohana Golf', '#ede3d3', '#9e323e', 'bold SIZE Georgia')
    f.sign(0, 4.991, 0.561, 1.532, 0.408, 'SUITE 110', '#f7f3ea', '#263551')
    f.lamp(0, 5.407, 1.086, 3.42)
  }
}
export function seasideLabels(ctx, name) {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const labels =
    name === ross
      ? ['ROSS   DRESS FOR LESS', 'Petites   /   プチサイズ', 'Stairs     →', 'Travel   •   Shoes']
      : ['OHANA   GOLF', 'GOLF BAGS', 'HEADWEAR', 'FOOTWEAR']
  labels.forEach((v, i) => {
    ctx.fillStyle = name === ross ? (i === 0 ? '#5487bb' : '#244f88') : '#273548'
    ctx.fillRect(0, i * 64, 512, 64)
    ctx.fillStyle = '#fffdf1'
    ctx.font = 'bold 45px Arial'
    ctx.fillText(v, 256, 32 + i * 64, 483)
  })
}
function panels(f, xs, zs) {
  const g = f.frame()
  for (const x of xs)
    for (const z of zs) {
      g.box(x, f.h - 0.043, z, 1.237, 0.079, 0.762, steel)
      g.put('light', x, f.h - 0.089, z, 1.168, 0.022, 0.689, 0xaeb2af)
    }
}
function luggage(g, n) {
  g.foot(n * 0.577, 0.61)
  for (let j = 0; j < n; j++) {
    const x = (j - (n - 1) / 2) * 0.577,
      c = colors[(j + 1) % 6]
    for (const s of [-1, 1]) {
      g.put('tube', x + s * 0.188, 0.075, 0.061, 0.081, 0.134, 0.093, ink)
      g.put('metal', x + s * 0.121, 1.062, 0, 0.019, 0.449, 0.023, steel)
    }
    g.box(x, 1.27, 0, 0.286, 0.046, 0.031, ink)
    g.put('upholstery', x, 0.514, 0, 0.496, 0.826, 0.38, c)
    g.put('upholstery', x, 0.392, 0.185, 0.427, 0.477, 0.092, c)
    g.box(x, 0.713, 0.205, 0.178, 0.077, 0.013, white)
  }
}
function garmentRun(f, x, z, row) {
  const g = f.frame(x, z)
  g.foot(3.633, 0.687)
  for (const s of [-1, 1]) {
    g.put('metal', s * 1.743, 0.84, 0, 0.046, 1.68, 0.042, steel)
    g.box(s * 1.743, 0.086, 0, 0.103, 0.112, 0.678, ink)
  }
  g.put('metal', 0, 1.665, 0, 3.625, 0.043, 0.042, steel)
  for (let j = 0; j < 29; j++) {
    const u = (j - 14) * 0.121,
      c = colors[(Math.floor((j + row) / 4) + row * 3) % 8],
      len = 0.617 + ((j * 5 + row) % 7) * 0.048
    g.box(u, 1.574, 0, 0.026, 0.165, 0.023, ink)
    g.box(u, 1.508, 0, 0.049, 0.043, 0.446, ink)
    g.put(j % 6 ? 'drape' : 'aloha', u, 1.527 - len / 2, 0, 0.136, len, 0.473, c, 0, 0, 0.193)
    if (j % 3 === 0) g.box(u + 0.041, 1.397, 0.226, 0.057, 0.089, 0.024, white, 0.09)
  }
  if (row % 3 === 0) {
    g.box(0, 1.928, 0, 0.038, 0.526, 0.041, steel)
    g.put('stallSign', 0, 2.131, 0, 1.139, 0.285, 0.03, 0xff0000)
  }
}
function department(f) {
  const { frame, desk, rack, bounce, h } = f,
    g = frame()
  // Narrower front behind the arcade; the rear spans most of the block.
  for (const s of [-1, 1]) {
    const wing = frame(s * 10.448, -6.131)
    wing.foot(5.382, 12.216)
    wing.box(0, h / 2, 0, 5.382, h, 12.216, white)
    wing.box(0, 2.57, -6.126, 5.348, 0.57, 0.056, blue)
    for (const z of [-12.138, -20.07]) {
      const col = frame(s * 5.46, z)
      col.foot(0.377, 0.377)
      col.box(0, h / 2, 0, 0.377, h, 0.377, white)
    }
  }
  panels(
    f,
    [-11, -7.4, -3.7, 0, 3.7, 7.4, 11],
    Array.from({ length: 10 }, (_, i) => -1.832 - i * 2.655),
  )
  // Blue checkout wall and individual register terminals.
  const checkout = frame(7.691, -5.928, -Math.PI / 2)
  checkout.put('stallSign', 0, 2.399, 0, 8.745, 1.03, 0.093, 0)
  for (let j = 0; j < 4; j++) {
    const pos = frame(5.841, -2.507 - j * 2.279, -Math.PI / 2)
    pos.foot(1.897, 0.857)
    pos.box(0, 0.482, 0, 1.897, 0.964, 0.857, 0x474343)
    pos.box(0, 0.979, 0, 1.949, 0.077, 0.891, ink)
    pos.box(0.313, 1.214, 0, 0.391, 0.292, 0.129, ink)
    pos.box(0.313, 1.213, 0.073, 0.331, 0.216, 0.021, 0x425684)
    pos.put('metal', -0.684, 1.479, 0, 0.034, 1.083, 0.034, steel)
    pos.box(-0.684, 1.986, 0, 0.22, 0.331, 0.054, blue)
    pos.put('fabric', -0.412, 0.839, 0.486, 0.327, 0.49, 0.106, bone)
  }
  for (const x of [-5.139, 1.228]) {
    for (const z of [-4.514, -8.261]) {
      const g = frame(x, z, x < 0 ? Math.PI / 2 : -Math.PI / 2)
      rack(g, 2.872, 4, 'market')
    }
  }
  const accent = frame(0.694, -10.682)
  f.slab(accent, 2.536, 1.074, 0.759, cherry)
  for (let j = -4; j <= 4; j++)
    accent.put('stock', 0.245 * j, 0.898, 0.051, 0.209, 0.286, 0.344, colors[(j + 8) % 8])
  g.put('stallSign', -5.133, 2.439, -9.359, 1.933, 0.481, 0.071, 0x00ff00)
  for (const x of [-9.452, -4.198, 2.537, 8.112])
    for (let j = 0; j < 5; j++) garmentRun(f, x, -13.454 - j * 2.051, j + Math.round(x + 12))
  for (const x of [-10, -6, -2, 2, 6, 10]) {
    luggage(frame(x, -24.915), 6)
    rack(frame(x, -27.345), 3.798, 4, 'shoe')
  }
  g.put('stallSign', 0, 2.576, -27.662, 4.326, 0.638, 0.085, 0xffff00)
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) rack(f.wall(s, -13.594 - i * 4.611), 4.302, 4, 'bag')
  for (const x of [-2.39, 3.244]) for (const z of [-7.91, -19.483]) bounce(x, 2.738, z, 1.371)
}
function clubBag(g, tone) {
  g.put('tube', 0, 0.566, 0, 0.409, 1.107, 0.402, tone)
  g.put('upholstery', 0, 0.453, 0.197, 0.306, 0.677, 0.211, tone)
  g.put('loop', 0, 0.608, 0.241, 0.346, 0.704, 0.154, ink)
  for (const y of [0.152, 0.852, 1.107]) g.put('tube', 0, y, 0, 0.427, 0.053, 0.426, ink)
  for (let j = 0; j < 6; j++) {
    const x = (j - 2.5) * 0.052,
      y = 1.28 + (j % 3) * 0.105
    g.put('metal', x, y - 0.173, (j % 2) * 0.091, 0.015, 0.535, 0.017, steel, -x * 0.417)
    g.put('oval', x + 0.027, y + 0.103, (j % 2) * 0.091, 0.103, 0.057, 0.071, j % 3 ? steel : ink, -0.287)
  }
}
function golfRoom(f) {
  const { frame, rack, wall, desk, rail, bounce } = f
  panels(f, [-2.232, 0, 2.232], [-1.133, -3.676, -6.219, -8.762, -11.305])
  for (const s of [-1, 1]) {
    mannequin(frame(s * 1.603, -0.722, -s * 0.19), s === 1 ? white : greenTone, s === 1 ? ink : white)
    const bag = frame(s * 2.581, -0.624)
    bag.foot(0.461, 0.521)
    clubBag(bag, s === 1 ? ink : cherry)
    rail(wall(s, -3.489), 3.329)
  }
  const table = frame(-0.414, -3.356)
  f.slab(table, 2.197, 1.117, 0.871, 0xb68b64)
  for (let j = -3; j <= 3; j++) {
    const x = j * 0.284
    table.put('stock', x, 0.978, 0.311, 0.244, 0.183, 0.273, colors[j + 4])
    table.put('oval', x, 1.233, -0.157, 0.238, 0.296, 0.238, colors[3 - j])
    for (const s of [-1, 1])
      table.put('oval', x + s * 0.093, 1.361, -0.141, 0.076, 0.092, 0.078, colors[3 - j])
    table.put('tube', x, 1.036, -0.157, 0.126, 0.293, 0.126, ink)
  }
  for (const x of [-1.868, 1.723]) {
    const g = frame(x, -6.29)
    rack(g, 1.397, 4, 'gift')
  }
  rack(wall(1, -9.624), 3.216, 5, 'shoe')
  const caps = wall(1, -6.455)
  caps.foot(2.353, 0.507)
  for (let j = 0; j <= 5; j++) {
    caps.box(0, 0.212 + j * 0.359, 0, 2.363, 0.036, 0.438, bone)
    if (j < 5)
      for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 0.389,
          y = 0.251 + j * 0.359,
          tone = colors[(i + 3 * j) % 8]
        caps.put('oval', x, y + 0.096, 0, 0.292, 0.19, 0.281, tone)
        caps.put('oval', x, y + 0.031, 0.144, 0.272, 0.037, 0.192, tone)
        caps.box(x, y + 0.117, 0.127, 0.073, 0.058, 0.033, white)
      }
  }
  for (let j = -3; j <= 3; j++) caps.box(j * 0.389, 1.104, 0, 0.024, 1.832, 0.437, bone)
  caps.put('stallSign', 0, 2.228, 0, 1.53, 0.229, 0.05, 0x00ff00)
  for (let j = -5; j <= 5; j++) {
    const x = j * 0.596
    const bag = frame(x, -11.558)
    bag.foot(0.463, 0.511)
    clubBag(bag, colors[(j + 7) % 8])
  }
  const back = frame(0, -11.953)
  back.put('stallSign', 0, 2.33, 0, 3.256, 0.466, 0.055, 0)
  for (let i = 0; i < 3; i++) rack(wall(-1, -6.271 - i * 2.112), 1.987, 4, 'gift')
  desk(-1.421, -9.198, 2.682, bone)
  for (const z of [-3.458, -8.342]) bounce(0.144, 2.455, z, 1.352)
}
const greenTone = 0x283e35
export const seasidePlans = { [ross]: department, [golf]: golfRoom }
