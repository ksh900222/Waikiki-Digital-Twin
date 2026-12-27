// OSM 833107271. The long north edge follows Kaʻiulani, with a short
// return on Prince Edward. The 2025 branch photos show privacy film and
// a recessed double door. Interior partitions and aisle widths are inferred.
export const suzies = 'Suzies'
export const suziesViews = {
  entry: ['카이울라니 출입구', 0, -0.61, -0.116, -0.142],
  racks: ['중앙 진열대', 0.183, -0.785, 0.843, -0.293],
  corner: ['창가 진열과 깃발', -4.38, -3.806, -2.918, -0.074],
  bottles: ['흰색 제품 선반', -3.573, -2.123, 0.793, -0.266],
  wall: ['빨간 벽면과 걸이 진열대', 2.418, -3.977, 2.08, -0.068],
  case: ['계산대 유리장', 0.82, -6.802, -0.571, -0.258],
  glass: ['출입문과 거리', -1.041, -2.528, 2.721, -0.049],
}
const trim = 0xe2e1d9,
  white = 0xfff9ef,
  ink = 0x232126,
  red = 0xbc2432
const sides = [-1, 1]
export function kaiulaniBay(x, z) {
  return [
    [230.33, -32.15],
    [238.2, -32.65],
    [246.07, -33.15],
  ].some(([u, v]) => Math.hypot(x - u, z - v) < 0.05)
}
export function reserve151(rows) {
  return rows.map((r) => (kaiulaniBay(r[0], r[1]) ? [...r.slice(0, 4), 'corner return', -1, r[6]] : r))
}
function logo(c, w, h) {
  c.fillStyle = '#f8f8ec'
  c.fillRect(0, 0, w, h)
  c.save()
  c.scale(1.7, 1)
  c.font = '36px Arial'
  c.fillStyle = '#273344'
  c.fillText('SUZIES', 118, 29, 132)
  c.translate(40, 31)
  c.beginPath()
  c.moveTo(0, 16)
  c.bezierCurveTo(-29, -7, -9, -17, 0, -8)
  c.bezierCurveTo(10, -19, 26, -5, 0, 16)
  c.strokeStyle = '#d3313e'
  c.lineWidth = 4
  c.stroke()
  c.fillStyle = '#e1363c'
  c.beginPath()
  c.moveTo(0, -7)
  c.bezierCurveTo(-13, -21, 3, -18, 6, -29)
  c.bezierCurveTo(2, -18, 16, -12, 0, -7)
  c.fill()
  c.restore()
}
const legends = [
  ['Toys', 'Gifts', 'Novelties'],
  ['Accessories', 'Kink', 'Boutique'],
  ['Gifts', 'Lingerie', 'Fetish'],
  ['Accessories', 'BDSM', 'Sensual'],
].map((words) => (c, w, h) => {
  c.font = 'italic bold 26px Georgia'
  words.forEach((t, i) => c.fillText(t, (w * (i + 0.5)) / 3, h * 0.52, 99))
})
function step(f, r) {
  for (let j = 0; j < 2; j++) {
    const z = 0.34 + j * 0.391
    f.box(0, 2.285 - j * 0.037, z, 2 * r, 0.102, 0.391, 0x6c6259)
    for (let i = -9; i <= 9; i++)
      f.box(
        i * 0.107,
        2.341 - j * 0.037,
        z + 0.151,
        0.067,
        0.011,
        0.073,
        i % 2 ? 0x202020 : 0xf6c42b,
        0,
        0,
        0.39,
      )
  }
}
export function suziesFront(work, side) {
  const f = work.frame(238.2, -32.65, -3.0781).sub(0, 0.64)
  // Only the two clear leaves see through to the sales floor. Frosted
  // panes have a separate backing and still reflect the moving street.
  f.room(
    0,
    3.79,
    0,
    2.24,
    3.11,
    suzies,
    2,
    sides.map((s) => [s * 0.553, -0.252, 0.079, 1.054, 2.353]),
    [0, 1.098, 0.036, 0.026],
  )
  f.box(0, 4.791, 0.066, 2.269, 0.411, 0.108, trim)
  f.box(0, 4.819, 0.124, 1.97, 0.286, 0.013, 0x504d50)
  for (const x of [-1.107, 0, 1.107]) f.box(x, 3.521, 0.099, 0.047, 2.422, 0.086, trim)
  for (const y of [2.395, 4.724]) f.box(0, y, 0.103, 2.254, 0.065, 0.095, trim)
  for (const s of sides) {
    f.pole(s * 0.108, 3.351, 0.188, 0.027, 0.395, 0x797876)
    for (const y of [3.189, 3.514]) f.box(s * 0.108, y, 0.13, 0.034, 0.026, 0.119, trim)
    f.box(s * 1.163, 3.612, 0.455, 0.081, 2.776, 0.945, 0xbcc5c7)
    f.box(s * 1.097, 3.629, 0.478, 0.043, 2.754, 0.91, 0xe9e8dc)
    f.solid('plaster', s * 9.934, 5.294, 0.241, 3.813, 6.186, 1.376, 0xeeeae1)
    for (let j = 1; j <= 6; j++) {
      const x = s * (j + 0.5) * 1.147
      f.box(x, 3.72, 0.884, 1.156, 2.567, 0.064, j % 3 === 0 ? 0xb1a897 : 0xc9bfae)
      f.pane(x, 3.716, 0.935, 1.095, 2.498)
      f.box(x, 6.126, 0.864, 1.156, 2.329, 0.061, 0x27323a)
      f.pane(x, 6.68, 0.934, 1.104, 1.137)
      f.box(x, 2.347, 0.865, 1.155, 0.205, 0.169, 0x695e54)
      f.block(x, 0.651, 0.587)
    }
    for (const j of [2.5, 5.5])
      f.sign(
        s * j * 1.147,
        5.53,
        0.933,
        3.42,
        1.091,
        legends[s < 0 ? (j > 3 ? 0 : 1) : j > 3 ? 3 : 2],
        '#22272b',
        '#faf9e9',
      )
    for (let j = 1; j <= 7; j++) f.box(s * j * 1.147, 4.87, 0.964, 0.054, 4.927, 0.063, trim)
  }
  f.box(0, 6.632, 0.849, 2.296, 1.268, 0.061, 0x283139)
  f.pane(0, 6.665, 0.936, 2.253, 1.159)
  f.box(0, 5.534, 0.685, 2.311, 1.143, 0.551, trim)
  f.sign(0, 5.538, 0.967, 2.291, 1.111, logo, '#fffdf3')
  f.box(0, 6.675, 0.961, 0.047, 1.15, 0.064, trim)
  for (const y of [4.985, 6.076, 7.282]) f.box(0, y, 0.959, 16.17, 0.066, 0.083, trim)
  f.solid('plaster', 0, 7.822, 0.18, 23.72, 1.066, 1.485, 0xf4eee1)
  f.box(0, 7.621, 0.995, 23.75, 0.127, 0.193, trim)
  f.box(0, 4.965, 0.498, 2.279, 0.088, 0.961, trim)
  f.solid('glow', 0, 4.904, 0.515, 0.491, 0.038, 0.084, white)
  f.lamp(0, 4.71, 0.578, 1.83)
  f.sign(0.536, 3.847, 0.128, 0.571, 0.235, 'OPEN', '#231f29', '#f2f7ef', 'bold SIZE Arial')
  f.box(-0.55, 3.934, 0.116, 0.577, 0.28, 0.016, 0x336394)
  f.box(-0.55, 3.923, 0.128, 0.461, 0.047, 0.006, white)
  f.sign(-0.55, 3.618, 0.131, 0.446, 0.283, '18+', '#a02936', '#ffffff', 'bold SIZE Arial')
  f.box(0, 2.346, 0.262, 2.064, 0.018, 0.432, ink)
  f.box(0.528, 3.387, 0.113, 0.472, 0.289, 0.014, white)
  for (let i = 0; i < 4; i++) f.box(0.528, 3.48 - i * 0.059, 0.126, 0.318 - i * 0.022, 0.017, 0.012, red)
  step(f, 1.107)
  // Short return. Preserve its angled entry and alternate access signage.
  side.solid('plaster', 0, 5.272, 0.298, 6.854, 6.191, 0.692, 0xf1eee7)
  const g = side.sub(0.765, 0.817, -0.148)
  for (let j = -2; j <= 1; j++) {
    const x = j * 1.106
    g.box(x, 4.725, 0.031, 1.114, 4.942, 0.177, j === 0 ? 0x242633 : 0xb4b5ad)
    g.box(x, 6.024, 0.132, 1.107, 2.325, 0.042, ink)
    g.pane(x, 4.747, 0.166, 1.086, 4.845)
    g.box(x - 0.549, 4.747, 0.191, 0.047, 4.908, 0.062, trim)
  }
  for (const y of [4.873, 6.036, 7.201]) g.box(-0.553, y, 0.202, 4.464, 0.054, 0.046, trim)
  g.sign(0.002, 5.446, 0.232, 1.09, 0.833, logo, '#fffdf3')
  g.sign(0, 3.929, 0.203, 0.609, 0.214, 'OPEN', '#27242c', '#ffffff', 'bold SIZE Arial')
  g.pole(0.422, 3.326, 0.258, 0.032, 0.422, trim)
  // Parking-side ramp and handrail.
  const rear = work.frame(244.6, -22.75, 0.71883)
  rear.solid('plaster', 0, 5.298, 0.367, 22.41, 6.17, 0.857, 0xefece4)
  rear.box(-0.5, 3.714, 0.824, 1.264, 2.547, 0.127, ink)
  rear.box(-0.5, 3.715, 0.91, 1.116, 2.422, 0.076, 0x99a0a3)
  rear.sign(-0.5, 4.184, 0.962, 0.923, 0.316, 'STORE ENTRANCE', '#fcfaf7', '#182333', 'bold SIZE Arial')
  rear.solid('glow', -1.57, 4.277, 0.935, 0.13, 0.26, 0.131, 0xffdd90)
  rear.box(1.012, 2.312, 1.638, 5.321, 0.22, 1.73, 0xc7bdae)
  for (let i = 0; i < 5; i++) {
    const x = -1.526 + i * 1.266
    rear.pole(x, 2.98, 2.387, 0.043, 1.17, 0xffc834)
    rear.block(x, 2.366, 0.65)
  }
  for (const y of [2.972, 3.539]) rear.beam([-1.543, y, 2.391], [3.574, y, 2.391], 0.044, 0xffc834)
  rear.box(4.856, 2.315, 1.638, 2.395, 0.057, 1.736, 0xc7bdae, 0, -0.076)
  for (const y of [2.972, 3.539]) rear.beam([3.574, y, 2.391], [6.01, y - 0.186, 2.391], 0.044, 0xffc834)
  rear.pole(6.01, 2.802, 2.387, 0.043, 1.153, 0xffc834)
  rear.box(-0.48, 3.722, 0.953, 0.55, 0.34, 0.019, white)
  rear.pole(-0.041, 3.363, 1.011, 0.037, 0.336, ink)
  const board = rear.sub(-1.574, 3.184, -0.255)
  board.box(0, 2.737, 0, 0.648, 0.972, 0.111, ink)
  board.box(0, 2.737, 0.063, 0.556, 0.842, 0.022, 0x275193)
  board.sign(0, 2.927, 0.084, 0.53, 0.274, logo, '#fffdf3')
  board.sign(0, 2.577, 0.084, 0.542, 0.242, 'ADULT', '#275193', '#ffffff', 'bold SIZE Arial')
  board.block(0, 0, 0.422)
  rear.box(0, 2.219, 8.385, 22.25, 0.037, 15.252, 0x5d5c5c)
  for (let i = -3; i <= 3; i++) rear.box(i * 2.68, 2.241, 6.158, 0.066, 0.009, 5.325, white)
}
// Closed packages, shelf labels and bottles, without photographic imagery.
const colors = [0x342737, 0xe16787, 0x833e71, 0xb32845, 0xe9a46c, 0xe1c39b, 0x544589, 0x43a0ab]
function run(f, x, z, a, len, n, shade, bottles = false) {
  const g = f.frame(x, z, a)
  g.foot(len, 0.452)
  const h = n * 0.349 + 0.138
  g.box(0, h * 0.5, -0.187, len, h, 0.061, shade)
  for (const s of sides) g.box(s * (len * 0.5 - 0.023), h * 0.5, 0, 0.042, h, 0.442, shade)
  const count = Math.floor((len - 0.11) / (bottles ? 0.128 : 0.208))
  for (let j = 0; j <= n; j++) {
    const y = 0.109 + j * 0.349
    g.box(0, y, 0, len, 0.033, 0.475, shade)
    if (j === n) break
    for (let i = 0; i < count; i++) {
      const u = ((i - (count - 1) / 2) * (len - 0.11)) / count
      const variant = Math.abs(Math.round(x * 32) + 7 * j + Math.floor(i / 3))
      const c = colors[(variant * 3 + (i % 3 === 2 ? 1 : 0)) % 8]
      if (bottles) {
        g.put('tube', u, y + 0.119, 0.137, 0.093, 0.196, 0.093, c)
        g.put('tube', u, y + 0.241, 0.137, 0.061, 0.056, 0.061, ink)
        g.put('tube', u, y + 0.107, 0.137, 0.096, 0.092, 0.096, i % 3 ? white : c)
      } else {
        const height = 0.306 - (variant % 4) * 0.029
        g.put(variant % 4 === 0 ? 'stock' : 'box', u, y + 0.021 + height / 2, 0.086, 0.173, height, 0.184, c)
        if (variant % 3 === 0) g.put('oval', u, y + 0.115, 0.179, 0.11, 0.11, 0.02, white)
        else g.box(u, y + 0.094, 0.182, 0.134, 0.063, 0.011, variant % 2 ? ink : white)
        g.box(u, y + 0.199, 0.183, 0.109, 0.017, 0.012, i % 4 === 0 ? white : ink)
      }
      g.box(u, y, 0.242, 0.075, 0.027, 0.008, white)
    }
  }
}
export function furnish151(f) {
  const { frame, white: ivory, desk, bounce } = f
  const { put, box } = frame()
  // Rear boundary clipped against the diagonal parking elevation.
  const div = (x, z, l, a) => {
    const g = frame(x, z, a)
    g.box(0, 1.553, 0, l, 3.113, 0.127, 0xe7e1d5)
    for (let i = 0.12; i < l; i += 0.21)
      frame(x + (i - l / 2) * Math.cos(a), z - (i - l / 2) * Math.sin(a)).foot(0.214, 0.214)
  }
  div(-6.022, -8.012, 9.15, 0.723)
  div(6.306, -5.12, 6.39, 0)
  div(3.121, -8.052, 5.906, Math.PI / 2)
  for (const s of sides) {
    for (let i = 1; i <= 6; i++) {
      const x = s * (i + 0.5) * 1.147
      put('frost', x, 1.476, -0.039, 1.132, 2.617, 0.053, 0xffedda)
      put('glass', x, 1.476, -0.08, 1.093, 2.562, 0.016, white)
      box(x, 1.391, -0.095, 1.139, 0.036, 0.023, trim)
    }
    box(s * 1.102, 1.411, -0.076, 0.051, 2.826, 0.061, trim)
  }
  box(0, 1.314, -0.073, 0.045, 2.56, 0.042, trim)
  box(0, 2.846, -0.084, 2.229, 0.543, 0.044, white)
  // Pride chevrons in the front window.
  const bands = [0xc73043, 0xff922e, 0xe8c846, 0x268856, 0x334694, 0x792982]
  for (let i = 0; i < 6; i++) box(-5.73 + i * 0.26, 1.385, -0.124, 0.264, 1.868, 0.024, bands[i])
  for (let j = 0; j < 4; j++)
    for (const s of sides)
      box(
        -5.082 + s * 0.386,
        1.92 - j * 0.141,
        -0.151 - j * 0.015,
        1.047,
        0.131,
        0.011,
        [ink, 0x7e483b, 0x65bdd9, 0xe191ae][j],
        s * 0.74,
      )
  for (const x of [-7.89, -4.994, -2.11, 1.696, 4.883, 7.894]) {
    for (const z of [-1.62, -3.842]) put('light', x, 3.07, z, 0.299, 0.046, 1.193, ivory)
  }
  for (const z of [-6.626, -9.42])
    for (const x of [-1.8, 1.837]) put('light', x, 3.073, z, 0.355, 0.049, 1.427, ivory)
  for (const s of sides) {
    run(f, s * 9.18, -2.556, (-s * Math.PI) / 2, 4.328, 6, ink)
    run(f, s * 6.358, -4.738, 0, 4.723, 6, s > 0 ? red : ink)
  }
  box(3.857, 1.542, -3.18, 0.107, 3.082, 2.915, red)
  frame(3.857, -3.18).foot(0.132, 2.915)
  run(f, 3.561, -3.169, -Math.PI / 2, 2.84, 4, ink)
  run(f, -2.26, -3.194, -Math.PI / 2, 2.597, 4, white, true)
  run(f, -1.768, -3.194, Math.PI / 2, 2.597, 4, white)
  run(f, 1.268, -3.387, -Math.PI / 2, 2.501, 4, white)
  run(f, 1.759, -3.387, Math.PI / 2, 2.501, 4, white)
  // White slatwall endcap with small hanging packets.
  const end = frame(1.515, -1.886)
  end.foot(0.989, 0.458)
  end.box(0, 0.784, -0.136, 0.989, 1.565, 0.147, white)
  for (let i = 0; i < 20; i++) end.box(0, 0.106 + i * 0.073, -0.056, 0.983, 0.011, 0.01, 0x97796a)
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 4; j++) {
      const x = (i - 1) * 0.294,
        y = 0.254 + j * 0.352
      end.put('metal', x, y + 0.117, 0.089, 0.021, 0.029, 0.392, ink)
      for (let k = 0; k < 3; k++)
        end.put('stock', x, y, 0.012 + 0.058 * k, 0.236, 0.284, 0.054, colors[(i + 3 * j) % 8])
      end.box(x, y + 0.072, 0.158, 0.187, 0.031, 0.013, white)
      end.box(x, y - 0.036, 0.16, 0.129, 0.094, 0.015, colors[(3 * i + j + 3) % 8])
    }
  const peg = frame(3.702, -3.174, -Math.PI / 2)
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.317
    peg.put('metal', x, 2.268, 0.103, 0.021, 0.019, 0.317, ink)
    peg.put('tube', x, 2.157, 0.217, 0.068, 0.196, 0.068, ink)
    peg.put('stock', x, 1.884, 0.219, 0.222, 0.444, 0.064, colors[(i + 2) % 8])
    peg.box(x, 1.989, 0.26, 0.135, 0.048, 0.012, white)
  }
  run(f, -6.09, -2.614, 0, 2.428, 4, ink)
  run(f, -6.09, -3.09, Math.PI, 2.428, 4, ink)
  run(f, 6.671, -2.647, 0, 2.579, 4, white)
  run(f, 6.671, -3.122, Math.PI, 2.579, 4, white)
  run(f, 2.759, -7.982, -Math.PI / 2, 4.444, 6, ink)
  run(f, -2.653, -8.094, Math.PI / 2, 3.7, 6, ink)
  run(f, -0.281, -10.631, 0, 4.136, 6, ink)
  desk(1.016, -8.189, 1.92, ink)
  frame(-1.101, -8.189).foot(2.193, 0.827)
  box(-1.101, 0.251, -8.189, 2.193, 0.476, 0.827, ink)
  put('glass', -1.101, 0.748, -8.189, 2.189, 0.498, 0.817, ivory)
  for (const y of [0.48, 0.722, 0.995]) box(-1.101, y, -8.189, 2.19, 0.028, 0.83, trim)
  for (let i = 0; i < 10; i++)
    for (const y of [0.584, 0.819]) box(-2.01 + i * 0.2, y, -8.006, 0.169, 0.16, 0.206, colors[i % 8])
  for (const x of [-2.185, -0.018]) box(x, 0.733, -7.783, 0.032, 0.52, 0.032, ink)
  for (const x of [-5.6, 0, 5.6]) bounce(x, 2.864, -2.45, 0.948)
  bounce(0.3, 2.864, -8.183, 1.248)
}
