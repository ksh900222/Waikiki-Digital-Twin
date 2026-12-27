// 307 Lewers, 2017 panorama. Distances estimated from the grill
// spacing and the shop bay. +Z faces the sidewalk, +X faces the booths.
export const gyu = 'Gyu-Kaku'
export const gyuViews = {
  [gyu]: {
    entry: ['입구에서 본 홀', -0.48, -0.716, -0.087, -0.102],
    case: ['세 화구와 사케 선반', -1.69, -1.192, -0.844, -0.299],
    salon: ['목재 부스와 로스터', -0.348, -4.191, 1.423, -0.325],
    glass: ['대기석 쪽 유리창', -0.486, -2.214, 2.563, -0.115],
  },
}
const cedar = 0x7b3922,
  dark = 0x39221d,
  leather = 0xab542b,
  stone = 0xab967a,
  milk = 0xf2e1c6,
  ash = 0xe0ae72,
  black = 0x211d1c,
  steel = 0x888481
const sides = [-1, 1]
export function lewers307(work) {
  const f = work.frame(-234.64, -386.51, -2.3645).sub(0, 0.496)
  const panes = []
  // The left shop window is taller and lower than the waiting area window.
  for (const [a, b, sill] of [
    [-3.936, -1.855, 0.274],
    [0.311, 3.457, 0.743],
  ]) {
    const w = b - a,
      u = (a + b) / 2
    f.box(u, 2.235 + sill / 2, 0.041, w, sill, 0.189, milk)
    f.box(u, 2.235 + sill, 0.161, w + 0.09, 0.081, 0.231, dark)
    panes.push([u, (sill + 2.283 - 3.036) / 2, 0.106, w, 2.283 - sill])
  }
  f.room(0, 3.753, 0, 8.36, 3.036, gyu, 3, panes, [-0.57, 0.835, 0.084, 0])
  for (const [a, b, tone] of [
    [-4.26, -3.936, milk],
    [-1.855, -1.405, cedar],
    [0.265, 0.311, dark],
    [3.457, 4.26, cedar],
  ]) {
    f.box((a + b) / 2, 3.749, 0.062, b - a, 3.042, 0.243, tone)
  }
  f.box(-3.055, 4.903, 0.045, 2.418, 0.806, 0.222, milk)
  f.box(1.206, 4.903, 0.054, 6.109, 0.806, 0.246, cedar)
  for (const x of [-3.933, -1.855, -1.405, 0.266, 3.465]) f.box(x, 3.422, 0.143, 0.086, 2.371, 0.139, dark)
  f.box(-0.57, 4.529, 0.122, 1.691, 0.098, 0.12, dark)
  f.box(0, 5.507, 0.392, 8.534, 0.495, 1.975, milk)
  f.sign(-2.948, 4.867, 0.19, 2.026, 0.407, '牛角  Gyu-Kaku', '#251d1b', '#fff1d8', 'bold SIZE Arial')
  f.sign(-2.983, 4.132, 0.188, 1.587, 0.319, 'HAPPY HOUR', '#a83126', '#fff2d6', 'bold SIZE Arial')
  f.sign(1.73, 4.107, 0.182, 0.739, 0.258, 'OPEN', '#232039', '#ff5257', 'bold SIZE Arial')
  for (let j = 0; j < 4; j++) {
    const x = 0.897 + j * 0.656
    const g = f.sub(x, 0.62, -0.11)
    g.box(0, 2.714, 0, 0.473, 0.073, 0.424, 0x594342)
    g.box(0, 3.007, -0.212, 0.46, 0.272, 0.061, 0x654947)
    for (const s of sides) {
      g.beam([s * 0.249, 2.251, 0.253], [s * 0.201, 2.713, 0.121], 0.024, steel)
      g.beam([s * 0.246, 2.251, -0.248], [s * 0.2, 3.087, -0.222], 0.026, steel)
    }
    f.block(x, 0.615, 0.276)
  }
  for (const x of [-2.78, 0.09, 2.81]) f.lamp(x, 5.229, 0.87, 2.694)
}

export function roaster(g, x, z) {
  // Flush rim, recessed black fire bowl and two layers of steel wire.
  for (const [r, y, t, tone] of [
    [0.251, 0.804, 0.019, steel],
    [0.229, 0.816, 0.009, black],
    [0.201, 0.822, 0.008, 0x692c15],
  ]) {
    g.put('tube', x, y, z, r * 2, t, r * 2, tone)
  }
  for (let j = -7; j <= 7; j++) {
    const u = j * 0.025,
      span = 2 * Math.sqrt(0.204 ** 2 - u * u)
    g.put('metal', x + u, 0.832, z, 0.005, 0.005, span, steel)
    g.put('metal', x, 0.837, z + u, span, 0.005, 0.005, steel)
  }
  for (let i = 0; i < 6; i++)
    g.put(
      'light',
      x + 0.094 * Math.cos(i * 2.39),
      0.827,
      z + 0.106 * Math.sin(i * 2.39),
      0.049,
      0.003,
      0.033,
      0xe74a0d,
    )
}
function condiments(g, x, z) {
  g.box(x, 0.828, z, 0.282, 0.037, 0.138, dark)
  for (let i = -1; i <= 1; i++) {
    g.put('tube', x + 0.083 * i, 0.923, z, 0.074, 0.161, 0.074, i === 0 ? black : cedar)
    g.put('tube', x + 0.083 * i, 1.011, z, 0.05, 0.029, 0.05, i === 1 ? leather : black)
  }
}
export function yakiniku(f) {
  const { box, frame, put, setting, lamp, island, h } = f
  // Back wall, along the side aisle. Three cooking positions share one slab.
  const wall = frame(-3.679, -3.48, Math.PI / 2)
  wall.foot(3.985, 0.889)
  wall.box(0, 0.39, 0, 3.92, 0.78, 0.57, black)
  wall.put('board', 0, 0.765, 0, 3.99, 0.071, 0.917, ash)
  wall.box(0, 1.153, -0.39, 4.016, 0.713, 0.065, dark)
  wall.box(0, 1.533, -0.303, 4.016, 0.058, 0.216, cedar)
  wall.box(0, 2.467, -0.164, 4.05, 0.58, 0.533, milk)
  for (let i = 0; i < 19; i++) {
    const x = -1.831 + i * 0.205,
      y = 0.216 + 0.107 * Math.sin(i * 2) ** 2,
      tone = [0x253820, 0x795137, 0x3e3924, 0x739691][i % 4]
    wall.put('tube', x, 1.56 + y / 2, -0.297, 0.107, y, 0.107, tone)
    wall.put('tube', x, 1.619 + y, -0.297, 0.047, 0.12, 0.047, tone)
    wall.box(x, 1.676, -0.241, 0.086, 0.102, 0.012, i % 3 ? milk : leather)
  }
  for (const j of [-1, 0, 1]) {
    const x = j * 1.312
    roaster(wall, x, 0)
    condiments(wall, x - 0.43, -0.21)
    for (const s of sides) {
      setting(wall, x + s * 0.306, 0.242)
      wall.put('menu', x + s * 0.313, 1.18, -0.349, 0.364, 0.45, 0.011, s === 1 ? 0xff0000 : 0)
    }
    lamp(-3.562, -3.48 - x, 0.107, 2.193, black)
  }
  // Communal grill opposite the bottle wall. Leave both ends of the narrow aisle open.
  const long = frame(-1.914, -3.554, Math.PI / 2)
  long.foot(3.69, 0.98)
  long.box(0, 0.373, 0, 3.442, 0.743, 0.518, black)
  long.put('board', 0, 0.764, 0, 3.69, 0.071, 1.059, ash)
  for (const i of [-1, 0, 1]) {
    roaster(long, i * 1.18, 0)
    lamp(-1.914, -3.554 - i * 1.18, 0.18, 2.156, black)
    for (const s of sides) setting(long, i * 1.18 + 0.18 * s, 0.383 * s)
  }
  const bench = frame(-1.203, -3.554)
  bench.foot(0.395, 3.552)
  for (let i = -2; i <= 2; i++) bench.box(i * 0.081, 0.46, 0, 0.072, 0.042, 3.552, cedar)
  for (const s of sides) bench.box(0, 0.224, s * 1.294, 0.364, 0.448, 0.148, dark)
  for (const s of sides) box(-1.225, 1.48, -3.554 + s * 1.829, 0.121, 2.96, 0.116, milk)
  box(-1.225, 2.411, -3.554, 0.136, 0.156, 3.831, milk)
  // Booth backs, slatted privacy screens and timber overhead frame.
  for (let j = 0; j < 4; j++) {
    const z = -1.076 - j * 2.047
    for (const x of [0.371, 3.847]) box(x, 1.231, z, 0.112, 2.462, 0.115, cedar)
    box(2.09, 2.367, z, 3.628, 0.149, 0.139, cedar)
    box(2.096, 0.684, z, 3.525, 1.369, 0.096, dark)
    for (let i = 0; i < 6; i++) box(3.1, 1.421 + i * 0.117, z, 1.457, 0.062, 0.049, cedar)
    for (const side of sides)
      for (let i = 0; i < 6; i++)
        put(
          'menu',
          0.669 + i * 0.557,
          1.135,
          z + side * 0.059,
          0.488,
          0.359,
          0.014,
          [0, 0xff0000, 0x00ff00][(i + j) % 3],
        )
    frame(2.096, z).foot(3.56, 0.129)
  }
  for (const x of [0.371, 3.847]) box(x, 2.375, -4.14, 0.128, 0.166, 6.396, cedar)
  for (let i = 0; i < 3; i++) {
    const z = -2.0995 - i * 2.047
    const booth = frame(2.113, z)
    booth.foot(3.46, 1.912)
    booth.box(0, 0.387, 0, 2.938, 0.718, 0.552, black)
    booth.put('board', 0, 0.76, 0, 3.24, 0.08, 0.872, ash)
    for (const s of sides) {
      booth.box(0, 0.272, s * 0.704, 3.415, 0.469, 0.451, leather)
      booth.box(0, 0.699, s * 0.91, 3.421, 0.509, 0.126, leather)
      roaster(booth, s * 0.811, 0)
      lamp(2.113 + s * 0.811, z, 0.142, 2.203, cedar)
      for (const t of sides) setting(booth, s * 0.811 + 0.296 * t, 0.288 * t)
    }
    condiments(booth, 0, 0.206)
  }
  island(-2.084, -7.822, 0, 3.692, cedar, ash)
  frame(-2.13, -6.417).foot(1.7, 0.408)
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 5; j++) {
      const x = -2.817 + i * 0.277
      box(
        x,
        0.269 + j * 0.515,
        -6.427,
        0.268,
        0.502,
        0.323 + 0.062 * Math.cos(j * 3 + i),
        [stone, 0x957456, 0xb49b79][(i + 2 * j) % 3],
      )
    }
  for (let i = 0; i < 4; i++) box(-2.753 + i * 0.19, 1.505, -6.16, 0.124, 0.823, 0.067, ash)
  for (let i = 0; i < 14; i++)
    box(2.912 + i * 0.074, 1.162, -9.463, 0.078, 2.312, 0.072 + 0.051 * Math.cos(i * 3), 0x873229)
  box(0, h - 0.132, -4.81, 7.98, 0.162, 0.222, black)
  put('tube', -0.127, h - 0.223, -4.875, 0.302, 9.166, 0.302, steel, 0, Math.PI / 2)
}

// Three alternating paper cards in the existing 170 × 128 menu cells.
export function yakinikuMenus(ctx) {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (const [i, title] of ['焼肉', 'HAPPY HOUR', 'SAKURA'].entries()) {
    const x = 85 + i * 170
    ctx.fillStyle = i === 1 ? '#af271b' : '#f1debc'
    ctx.fillRect(x - 85, 128, 170, 128)
    ctx.fillStyle = i === 1 ? '#fff5d3' : '#882922'
    ctx.font = 'bold 26px Georgia'
    ctx.fillText(title, x, 149, 153)
    ctx.font = 'bold 12px Arial'
    ctx.fillText('GYU-KAKU   •   WAIKIKI', x, 172, 147)
    for (const s of sides) {
      const u = x + 38 * s
      ctx.fillStyle = '#422a20'
      ctx.fillRect(u - 34, 184, 68, 45)
      for (let j = 0; j < 5; j++) {
        ctx.fillStyle = ['#db9051', '#bf5b46', '#f8b688'][(j + i + (s + 1)) % 3]
        ctx.fillRect(u - 28 + j * 12, 189 + 3 * Math.sin(j), 10, 34)
      }
      ctx.fillStyle = i === 1 ? '#fff5d3' : '#882922'
      ctx.fillText(s === 1 ? 'KALBI' : 'HARAMI', u, 242, 64)
    }
  }
}
