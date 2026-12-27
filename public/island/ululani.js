// Hyatt Centric, 349 Seaside. Dimensions estimated from the door,
// transom and counter photos. The back-of-house space is not surveyed.
export const ululani = "Ululani's Shave Ice"
export const iceViews = {
  entry: ['유리문과 주문대', 0.28, -0.78, -0.078, -0.066],
  case: ['얼음 진열대와 주문대', 0.21, -3.74, 0.075, -0.084],
  flavors: ['시럽과 빙삭기', -1.39, -4.58, -0.155, -0.021],
  shirts: ['티셔츠와 냉장고', 0.25, -5.01, 0.012, 0.084],
  glass: ['창가와 출입구', -0.891, -3.44, 2.813, -0.061],
}
const ink = 0x35373a,
  cream = 0xfaf6e9,
  steel = 0xb8babc,
  lime = 0xc5cb30,
  berry = 0xb22b70,
  wood = 0xba8651
function sign(c, w, h) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  for (let i = 0; i < 4; i++) {
    c.fillStyle = ['#ef437c', '#ffc626', '#9fd950', '#59d9e6'][i]
    c.beginPath()
    c.arc(w * 0.085, h * 0.48, h * 0.417, (i * Math.PI) / 2, ((i + 1) * Math.PI) / 2)
    c.lineTo(w * 0.085, h * 0.48)
    c.fill()
  }
  c.font = '900 49px Arial'
  c.fillStyle = '#ff92cc'
  c.fillText('ULULANI’S', w * 0.431, h * 0.52, w * 0.533)
  c.font = 'bold 23px Arial'
  c.fillStyle = '#fff3fc'
  c.fillText('Hawaiian', w * 0.846, h * 0.32, w * 0.254)
  c.fillText('Shave Ice', w * 0.846, h * 0.7, w * 0.254)
}
export function iceFront(f) {
  const panes = []
  for (const s of [-1, 1]) {
    panes.push([s * 1.881, 0, 0.07, 1.58, 3.19], [s * 0.516, 1.242, 0.07, 0.958, 0.741])
    for (const x of [1.032, 2.728]) f.box(s * x, 3.865, 0.523, 0.089, 3.31, 0.148, ink)
    f.box(s * 3.644, 4.346, 0.152, 1.756, 4.278, 0.494, 0x58565a)
    for (let i = -5; i <= 5; i++) f.box(s * 3.644 + i * 0.142, 4.346, 0.411, 0.061, 4.27, 0.062, 0x706e70)
  }
  f.room(0, 3.865, 0.426, 5.456, 3.26, ululani, 3, panes, [0, 1.032, 0.036, 0])
  for (const y of [4.692, 5.487, 6.401]) f.box(0, y, 0.534, 5.49, 0.082, 0.144, ink)
  f.box(0, 5.08, 0.532, 0.073, 0.797, 0.132, ink)
  f.box(0, 5.963, 0.39, 5.537, 0.91, 0.327, ink)
  f.box(0, 5.764, 0.766, 5.461, 0.663, 0.661, ink)
  f.sign(0, 5.759, 1.109, 5.319, 0.641, sign, '#32333b', '#fafafa')
  f.sign(2.085, 4.385, 0.591, 0.911, 0.345, 'OPEN', '#343049', '#52ffd9')
  // The right leaf swings out onto the pavement.
  const leaf = f.sub(1.032, 0.528, -1.29)
  leaf.pane(0.492, 3.46, 0, 0.983, 2.372)
  for (const x of [0.03, 0.951]) leaf.box(x, 3.46, 0, 0.066, 2.4, 0.081, ink)
  for (const y of [2.351, 4.617]) leaf.box(0.491, y, 0, 0.965, 0.119, 0.08, ink)
  leaf.solid('brass', 0.879, 3.427, 0.09, 0.041, 0.499, 0.04, steel)
  for (const x of [-2, 2]) f.lamp(x, 5.615, 1.04, 3.86)
  // Stone apron joining the building to the sidewalk.
  f.box(0, 2.188, 1.87, 9.04, 0.09, 3.74, 0x97877b)
  for (let j = 0; j < 8; j++)
    for (let i = 0; i < 14; i++) {
      const x = -4.52 + i * 0.645 + (j % 2) * 0.3225
      const half = i === 0 && j % 2 === 0
      f.box(
        half ? x + 0.161 : x,
        2.233,
        j * 0.467 + 0.233,
        half ? 0.31 : 0.632,
        0.016,
        0.456,
        [0xb6aa95, 0xc4b294, 0xc9bdac, 0xdbcab7][(i * j + i + j) % 4],
      )
      if (half) f.box(4.352, 2.233, j * 0.467 + 0.233, 0.314, 0.016, 0.456, 0xc4b294)
    }
  // Sidewalk tables along the return.
  for (const z of [1.23, 2.81]) {
    f.pole(3.46, 2.983, z, 0.782, 0.047, cream)
    f.pole(3.46, 2.612, z, 0.079, 0.742, steel)
    for (const x of [2.84, 4.08]) {
      f.pole(x, 2.69, z, 0.367, 0.057, cream)
      for (const a of [-0.112, 0.112])
        for (const b of [-0.112, 0.112]) f.pole(x + a, 2.464, z + b, 0.025, 0.447, steel)
    }
    f.pole(3.46, 2.252, z, 0.442, 0.038, ink)
  }
}
export function iceAtlas(ctx) {
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  for (const [i, s] of [
    'ULULANI’S    Hawaiian Shave Ice',
    'ORDER HERE',
    'RAINBOW    •    HĀLEAKALĀ',
    'MANGO    •    LILIKO‘I    •    UBE',
  ].entries()) {
    ctx.fillStyle = ['#eae9e8', '#273b39', '#9b3063', '#484065'][i]
    ctx.fillRect(0, 64 * i, 512, 64)
    ctx.fillStyle = i ? '#fff2dc' : '#9d2768'
    ctx.font = 'bold 37px Arial'
    ctx.fillText(s, 256, 64 * i + 32, 485)
  }
}
export function iceRoom({ frame, put, box, island, planter, bounce }) {
  const colors = [0xf0ad31, 0x408797, 0xffeb99, 0xc84740, 0x52306c, 0x96b934, 0xfa76ad]
  // Lime soffit over the cold case; contrasting pale acoustic panels above the queue.
  box(1.396, 3.12, -5.43, 2.654, 0.243, 5.884, lime)
  for (let j = 0; j < 5; j++)
    for (const x of [-1.847, -0.341, 1.687])
      put('light', x, x > 0 ? 2.989 : 3.225, -1.067 - j * 1.532, 0.136, 0.028, 0.136, 0xfff5d4)
  for (const z of [-2.516, -5.093]) {
    put('metal', -0.43, 2.947, z, 0.026, 0.613, 0.026, ink)
    put('oval', -0.43, 2.587, z, 0.383, 0.395, 0.383, 0xffe7ae)
  }
  put('stallSign', -0.39, 2.451, -5.61, 1.189, 0.257, 0.042, 0xff0000)
  const counter = island(0, -6.118, 0, 5.37, wood, 0xc5bbb1, 0.947)
  counter.put('stallSign', 0, 0.58, 0.401, 2.984, 0.391, 0.052, 0)
  // POS and clear display with individual samples of shaved ice.
  box(-0.295, 1.024, -6.044, 0.344, 0.143, 0.267, ink)
  box(-0.295, 1.224, -6.004, 0.491, 0.309, 0.061, ink)
  box(-0.295, 1.219, -5.969, 0.441, 0.252, 0.01, 0x447f95)
  put('glass', 1.176, 1.233, -6.056, 1.976, 0.572, 0.687, cream)
  for (const y of [0.972, 1.511]) put('metal', 1.176, y, -6.056, 2.016, 0.052, 0.705, steel)
  for (const x of [0.206, 2.146]) for (const z of [-6.37, -5.736]) box(x, 1.242, z, 0.03, 0.557, 0.029, steel)
  for (let i = 0; i < 5; i++) {
    const x = 0.428 + i * 0.373
    put('tube', x, 1.069, -5.955, 0.249, 0.131, 0.249, cream)
    for (let j = -1; j <= 1; j++)
      put(
        'oval',
        x + j * 0.067,
        1.135,
        -5.955,
        0.137,
        0.179 - 0.042 * Math.abs(j),
        0.211,
        colors[(i + j + 1) % 7],
      )
  }
  // Syrup bottles, two dispensers, stainless work surface.
  for (let i = 0; i < 9; i++) {
    const x = -2.505 + i * 0.119
    put('tube', x, 1.119, -6.196, 0.102, 0.334, 0.102, colors[i % 7])
    put('tube', x, 1.32, -6.196, 0.039, 0.092, 0.039, cream)
    put('tube', x, 1.142, -6.196, 0.104, 0.106, 0.104, cream)
  }
  for (const x of [-1.974, -1.299]) {
    box(x, 1.021, -6.081, 0.533, 0.116, 0.525, steel)
    box(x, 1.365, -6.259, 0.134, 0.639, 0.13, ink)
    put('tube', x, 1.614, -6.079, 0.465, 0.279, 0.465, 0x6cb7ae)
    put('tube', x, 1.396, -6.079, 0.136, 0.149, 0.136, steel)
    put('oval', x, 1.154, -6.079, 0.331, 0.191, 0.331, cream)
  }
  box(0, 1.922, -8.278, 5.402, 2.628, 0.059, 0x345d42)
  // Shirts hang in staggered rows above the prep counter.
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 8; i++) {
      if (j > 1 && i > 4) continue
      const x = -2.31 + i * 0.646 + (j % 2) * 0.121,
        y = 2.869 - j * 0.497,
        tone = [cream, ink, lime, 0xe69e39, 0xe7a6a7, 0x758180][(j * 3 + i * 5) % 6]
      put('fabric', x, y, -8.178, 0.398, 0.426, 0.087, tone)
      for (const s of [-1, 1])
        put('fabric', x + s * 0.218, y + 0.118, -8.181, 0.146, 0.156, 0.078, tone, s * 0.48)
      put('oval', x, y + 0.196, -8.129, 0.113, 0.061, 0.016, ink)
      put('oval', x, y + 0.036, -8.123, 0.153, 0.143, 0.019, tone === ink ? cream : berry)
    }
  const cold = frame(1.616, -7.796)
  cold.foot(1.911, 0.799)
  cold.box(0, 1.052, 0, 1.91, 2.094, 0.781, steel)
  cold.put('stallSign', 0, 1.973, 0.401, 1.867, 0.218, 0.032, 0)
  for (let i = 0; i < 3; i++) {
    const u = (i - 1) * 0.613
    cold.box(u, 1, 0.397, 0.572, 1.691, 0.053, ink)
    for (let j = 0; j < 5; j++) {
      const y = 0.183 + j * 0.327
      cold.box(u, y, 0.485, 0.562, 0.026, 0.182, cream)
      for (let k = -1; k <= 1; k++) {
        cold.put('tube', u + 0.164 * k, y + 0.124, 0.49, 0.123, 0.209, 0.123, colors[(i + j) % 7])
        cold.put('tube', u + 0.164 * k, y + 0.125, 0.49, 0.125, 0.085, 0.125, cream)
      }
    }
    cold.put('glass', u, 1, 0.578, 0.566, 1.669, 0.021, cream)
  }
  const wall = frame(2.641, -5.89, -Math.PI / 2)
  for (let i = 0; i < 2; i++) {
    wall.box(-0.71 + i * 1.49, 2.206, 0, 1.456, 1.094, 0.079, ink)
    wall.put('stallSign', -0.71 + i * 1.49, 2.552, 0.054, 1.371, 0.268, 0.038, i ? 0xffff00 : 0x00ff00)
    wall.put('menu', -0.71 + i * 1.49, 2.044, 0.055, 1.373, 0.67, 0.032, cream)
  }
  // Slatted bench and angled brochure rack visible through the entrance.
  const bench = frame(-2.361, -2.014, Math.PI / 2)
  bench.foot(2.286, 0.593)
  for (let i = 0; i < 5; i++) bench.box(0, 0.452, -0.211 + 0.114 * i, 2.284, 0.071, 0.103, wood)
  for (let i = 0; i < 4; i++)
    bench.box(0, 0.564 + i * 0.162, -0.23, 2.318, 0.144, 0.061, i % 2 ? 0x91ae43 : wood)
  for (const x of [-0.935, 0.935]) bench.box(x, 0.218, 0, 0.117, 0.432, 0.524, ink)
  const rack = frame(-2.181, -3.857, 1.214)
  rack.foot(1.074, 0.461)
  rack.box(0, 0.511, 0, 1.061, 1.009, 0.369, wood)
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 5; j++) {
      const x = (j - 2) * 0.195,
        y = 0.282 + i * 0.271
      rack.box(x, y, 0.218, 0.182, 0.248, 0.047, colors[(i * 2 + j) % 7])
      rack.put('landscape', x, y + 0.033, 0.245, 0.168, 0.138, 0.014, colors[(i * 3 + j) % 7])
    }
    rack.box(0, 0.195 + i * 0.271, 0.258, 1.07, 0.052, 0.037, ink)
  }
  // Round wall badge, queue belt and weighted posts.
  const badge = frame(-2.655, -2.827, Math.PI / 2)
  badge.put('oval', 0, 2.241, 0, 1.167, 1.167, 0.087, berry)
  badge.put('oval', 0, 2.241, 0.021, 1.082, 1.082, 0.088, cream)
  for (const i of [-1, 0, 1]) badge.put('oval', i * 0.194, 2.346, 0.065, 0.316, 0.431, 0.068, colors[i + 1])
  badge.put('stallSign', 0, 2.149, 0.108, 1.022, 0.196, 0.012, 0)
  for (const z of [-2.331, -4.839]) {
    const post = frame(1.25, z)
    post.foot(0.369, 0.369)
    post.put('tube', 0, 0.034, 0, 0.369, 0.066, 0.369, ink)
    post.put('tube', 0, 0.493, 0, 0.056, 0.954, 0.056, ink)
    post.put('tube', 0, 0.949, 0, 0.099, 0.131, 0.099, ink)
  }
  box(1.25, 0.948, -3.585, 0.031, 0.082, 2.507, ink)
  frame(1.25, -3.585).foot(0.041, 2.507)
  planter(2.196, -0.825)
  bounce(0, 2.46, -5.152, 2.19)
}
