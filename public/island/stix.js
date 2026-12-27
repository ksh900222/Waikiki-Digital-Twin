// STIX Asia directory (Seaside at the top). Positive X runs toward
// Noodle Street. Stair run and tenant depths are estimates in metres.
export const bario = 'Bario Ramen',
  noodle = 'Honolulu Noodle & Co'
const steps = 22,
  run = 0.3,
  rise = 0.153,
  drop = steps * rise,
  axis = -11
export function stixFloor(x, z) {
  if (Math.abs(x - axis) > 3.15) return -drop
  return -rise * Math.min(steps, Math.max(0, Math.ceil((-z - 0.8) / run)))
}
export const stixPane = {
  x: 14.8,
  door: 11.65,
  width: 5.3,
  gap: 0,
  rise: 0.22 - drop,
  height: 2.13,
  indoor: true,
}
const approach = {
  entry: ['시사이드 계단', axis, -0.46, 0, -0.39],
  lane: ['누들 스트리트', -5, -11.18, 1.54, 0.03],
}
export const stixViews = {
  [bario]: {
    ...approach,
    case: ['바리오 입구', 5.91, -14.12, -3.03, 0.04],
    salon: ['오픈 키친', 6.48, -7.71, -2.92, -0.07],
    glass: ['복도 건너 유리창', 10.75, -13.68, 2.11, -0.06],
  },
  [noodle]: {
    ...approach,
    case: ['우육면 간판', 14.88, -15.32, 3.14, 0.016],
    salon: ['주문대와 홍등', 11.35, -9.79, 2.81, -0.09],
    glass: ['창가 좌석', 14.96, -8.86, 0.47, -0.09],
  },
}
const black = 0x201e20,
  iron = 0x4a4746,
  steel = 0xbebfb9,
  wood = 0x874621,
  oak = 0xd49753,
  red = 0xbd2119,
  ivory = 0xffeac6
export function stixFront(f) {
  f.room(0, 3.817, 0, 6.48, 3.164, { variants: [bario, noodle], change() {} }, 3, 0)
  for (const s of [-1, 1]) {
    f.box(s * 3.84, 3.85, 0.05, 1.2, 3.3, 0.46, 0xbaa693)
    for (let i = 0; i < 13; i++) f.box(s * (3.29 + i * 0.09), 3.85, 0.3, 0.037, 3.25, 0.06, wood)
    f.box(s * 2.99, 2.56, 0.65, 0.29, 0.65, 1.36, iron)
    for (let i = 0; i < 9; i++) f.box(s * 2.99, 2.67, 0.1 + i * 0.14, 0.034, 0.83, 0.032, steel)
    f.box(s * 2.99, 3.1, 0.62, 0.08, 0.08, 1.43, steel)
    f.lamp(s * 2.2, 5.21, 0.73, 3)
  }
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.066
    f.sub(i * 1.29, 0.93 - i * i * 0.043, a).box(0, 5.99, 0, 1.31, 1.32, 0.24, 0x563d36)
  }
  f.sign(0, 6.17, 1.082, 3.22, 0.64, 'Waikiki', '#563d36', '#fff6e6', 'italic SIZE Georgia')
  f.sign(0, 5.64, 1.082, 2.75, 0.23, 'S H O P P I N G   P L A Z A', '#563d36', '#fff6e6', 'bold SIZE Arial')
  f.box(0, 5.29, 0.125, 8.83, 0.105, 1.97, steel)
  f.box(0, 4.53, 0.72, 2.14, 1.02, 0.128, ivory)
  f.sign(0, 4.64, 0.799, 2.06, 0.669, 'S T I X', '#ad241b', '#fff9e8', 'bold SIZE Georgia')
  f.sign(0, 4.18, 0.799, 2.06, 0.242, 'A S I A   •   FOOD HALL', '#ad241b', '#fff9e8', 'bold SIZE Arial')
}
export function stixSigns(c) {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.save()
  c.scale?.(1, 0.5)
  ;['NOODLE STREET', '豚骨   TONKOTSU RAMEN', '牛 肉 拉 麵', '台 灣 牛 肉 麵 王'].forEach((t, i) => {
    c.fillStyle = ['#16263b', '#eee3ca', '#58331f', '#a42619'][i]
    c.fillRect(0, i * 64, 512, 64)

    c.fillStyle = i === 1 ? '#211819' : i === 0 ? '#aff4ff' : '#fff5df'
    c.font = 'bold 49px sans-serif'
    c.fillText(t, 256, i * 64 + 34, 489)
  })
  c.restore()
  stixPosters(c)
}
// Four square panels share the lower two sign strips.
function stixPosters(c) {
  for (const [i, line] of ['BEEF', '大骨熬湯', 'バリ男', 'RAMEN'].entries()) {
    const x = 64 + 128 * i
    c.fillStyle = ['#bf4f0b', '#161c1d', '#d9a556', '#f2e4ca'][i]
    c.fillRect(x - 64, 128, 128, 128)
    c.fillStyle = i === 2 ? '#b1130e' : i === 3 ? '#331f13' : '#fff4ea'
    c.font = 'bold 23px sans-serif'
    c.fillText(line, x, 151, 114)
    c.font = 'bold 12px sans-serif'
    c.fillText(['RAMEN', '牛 肉 拉 麵', 'RAMEN BARIO', '豚 骨'][i], x, 172, 107)
    for (let j = 0; j < 8; j++) {
      c.fillStyle = j % 2 ? '#ffe4ab' : '#763420'
      c.fillRect(x - 34 + j * 3, 193 + j * 3, 68 - j * 6, 3)
    }
    c.fillStyle = i === 3 ? '#83190b' : '#fff7de'
    c.font = 'bold 9px Arial'
    c.fillText(i < 2 ? 'HONOLULU NOODLE & CO' : 'TONKOTSU RAMEN', x, 239, 121)
  }
}
export function stixHall({ frame, box, put, table, bottles }) {
  const solid = (x, z, w, d, h = 3.18, tone = iron) => {
    box(x, h / 2, z, w, h, d, tone)
    frame(x, z).foot(w, d)
  }
  const label = (i, x, y, z, w, h, turn = Math.PI) =>
    put('stallSign', x, y, z, w, h, 0.043, [0, 0xff0000, 0xff00, 0xffff00][i], 0, 0, turn)
  const poster = (i, x, y, z, w, h) =>
    put('stallSign', x, y, z, w, h, 0.033, [0xff, 0xff00ff, 0xffff, 0xffffff][i], 0, 0, Math.PI)
  const lit = (x, y, z, w = 0.26, d = 0.23) => put('light', x, y, z, w, 0.041, d, ivory)
  put('floor', 0, -0.063, -9.3, 36, 0.126, 18.6, 0x82776c)
  box(0, 1.62, -18.58, 36, 3.24, 0.12, iron)
  for (const s of [-1, 1]) box(17.96 * s, 1.6, -9.3, 0.13, 3.2, 18.6, wood)
  box(0, 1.56, -0.03, 36, 3.12, 0.06, black)
  box(axis, 6.49, -4, 6.49, 0.15, 8, iron)
  box(0, 3.21, -13.3, 36, 0.12, 10.6, black)
  box(5.54, 3.21, -4, 24.92, 0.12, 8, black)
  solid(-16.08, -4, 3.82, 8, 6.54)
  solid(-3.2, -4, 9.28, 8)
  box(-7.79, 4.77, -4, 0.13, 3.46, 8, iron)
  box(axis, 4.81, -7.99, 6.4, 3.38, 0.12, iron)
  box(axis, drop / 2, -0.4, 6.4, drop, 0.8, iron)
  for (let i = 1; i < steps; i++) {
    const z = -0.8 - (i - 0.5) * run,
      h = drop - i * rise
    box(axis, h / 2, z, 6.4, h, run, 0x797372)
    box(axis, h + 0.003, z - 0.127, 6.4, 0.009, 0.041, steel)
  }
  for (const x of [-13.95, -8.05]) {
    for (let i = 0; i <= 22; i++)
      put('metal', x, drop - i * rise + 0.461, -0.8 - i * run, 0.046, 0.98, 0.052, steel)
    put(
      'metal',
      x,
      drop / 2 + 0.94,
      -4.1,
      0.079,
      0.079,
      Math.hypot(6.6, drop),
      steel,
      0,
      -Math.atan(rise / run),
    )
  }
  for (let i = 0; i < 7; i++) put('tube', 0, 2.98, -10.03 - i * 0.415, 0.072, 35, 0.072, iron, Math.PI / 2)
  for (let i = -4; i <= 5; i++) {
    const x = i * 3.21
    for (const z of [-9.48, -13.73, -16.81]) lit(x, 2.913, z, 0.32, 0.12)
  }
  for (let i = 0; i < 25; i++) {
    const x = i * 1.39 - 16.68
    box(x, 1.43, -18.44, 1.32, 2.86, 0.13, i % 3 ? 0x553424 : wood)
    for (let j = 0; j < 6; j++) box(x + j * 0.21 - 0.52, 1.44, -18.33, 0.047, 2.73, 0.093, oak)
  }
  label(0, -0.7, 2.55, -11.05, 3.72, 0.44, -Math.PI / 2)
  label(0, axis, 2.66, -8.11, 3.48, 0.39, 0)
  for (const x of [-6.8, -4.2, -1.6, 0.84]) {
    box(x, 1.47, -8.08, 2.4, 2.9, 0.16, wood)
    for (let j = 0; j < 10; j++) box(x + j * 0.23 - 1, 1.46, -8.19, 0.098, 2.8, 0.11, oak)
    lit(x, 2.88, -8.28, 2.16, 0.095)
  }
  // Slatted screen, cut corner and open noren at Bario.
  solid(1.52, -4.68, 0.16, 9.36)
  solid(9.74, -4.14, 0.21, 8.28, 3.18, ivory)
  box(3.47, 0.14, -9.35, 3.86, 0.28, 0.13, wood)
  frame(3.47, -9.35).foot(3.86, 0.16)
  for (let i = 0; i < 24; i++) box(1.63 + i * 0.16, 1.53, -9.35, 0.079, 3.04, 0.108, wood)
  box(5.12, 2.62, -9.35, 7.21, 0.17, 0.21, oak)
  for (let i = 0; i < 43; i++) box(1.59 + i * 0.166, 2.91, -9.35, 0.062, 0.52, 0.078, oak)
  for (let i = 0; i < 6; i++) box(5.76 + i * 0.519, 2.316, -9.36, 0.501, 0.496, 0.056, ivory)
  const corner = frame(9.18, -8.83, -0.785)
  corner.foot(1.49, 0.15)
  for (let i = -4; i <= 4; i++) corner.box(i * 0.16, 1.46, 0, 0.084, 2.92, 0.16, wood)
  poster(2, 3.49, 1.74, -9.47, 1.51, 1.12)
  for (const x of [3.06, 3.92]) {
    box(x, 2.43, -9.61, 0.05, 0.042, 0.49, black)
    lit(x, 2.38, -9.83, 0.139, 0.129)
  }
  for (const x of [5.72, 8.16]) {
    put('metal', x, 0.46, -9.9, 0.047, 0.92, 0.047, steel)
    put('tube', x, 0.03, -9.9, 0.36, 0.06, 0.36, black)
  }
  box(5.24, 0.84, -9.9, 0.96, 0.074, 0.032, red)
  box(8.42, 0.84, -9.9, 0.52, 0.074, 0.032, red)
  for (const x of [2.15, 9.45]) {
    box(x, 0.68, -6.36, 0.16, 1.36, 4.33, black)
    for (let j = 0; j < 15; j++) put('oval', x, 1.21, -8.36 + j * 0.285, 0.193, 0.224, 0.225, iron)
  }
  for (let j = 0; j < 8; j++) {
    const x = 2.54 + j * 0.85
    for (let i = 0; i < 5; i++) put('tube', x, 1.15 + i * 0.034, -2.89, 0.267, 0.033, 0.267, ivory)
    box(x, 1.19, -3.25, 0.139, 0.17, 0.073, black)
    put('tube', x + 0.23, 1.21, -3.16, 0.083, 0.23, 0.083, red)
    box(x, 1.74, -2.54, 0.042, 1.05, 0.053, steel)
  }
  lit(5.55, 2.128, -3.05, 6.8, 0.087)
  solid(5.58, -2.98, 7.46, 0.83, 1.06, iron)
  put('metal', 5.58, 1.093, -2.98, 7.58, 0.077, 0.94, steel)
  put('metal', 5.58, 2.48, -2.49, 7.52, 0.65, 1.33, steel)
  label(1, 5.58, 2.484, -3.19, 4.77, 0.48)
  for (let i = 0; i < 6; i++) {
    put('metal', 2.5 + i * 1.22, 0.61, -0.64, 1.18, 1.22, 1, steel)
    put('tube', 2.46 + i * 1.22, 1.45, -0.62, 0.62, 0.42, 0.62, steel)
  }
  // Second shop, amber-framed glazing and serving hatch.
  solid(9.81, -9.96, 0.19, 3.5, 3.19, wood)
  solid(14.8, -11.65, 5.34, 0.15, 0.22, wood)
  for (let i = 0; i < 4; i++) box(12.15 + i * 1.767, 1.44, -11.65, 0.08, 2.86, 0.14, wood)
  for (let i = 1; i <= 3; i++) box(14.8, 0.25 + i * 0.153, -11.65, 5.34, 0.048, 0.11, oak)
  box(13.94, 2.7, -11.65, 8.22, 0.73, 0.19, wood)
  label(2, 14.83, 2.67, -11.77, 4.93, 0.624)
  poster(0, 16.52, 1.32, -11.754, 1.01, 1.37)
  poster(1, 13.02, 1.37, -11.754, 1.16, 1.88)
  for (const x of [13, 16.54]) lit(x, 2.364, -11.93, 0.73, 0.086)
  for (let i = 0; i < 23; i++) {
    const z = -11.33 + i * 0.47
    box(17.81, 1.55, z, 0.077, 3.1, 0.058, wood)
    box(9.97, 0.6, z, 0.066, 1.2, 0.052, oak)
  }
  for (const x of [11.41, 13.98, 16.58]) {
    box(x, 2.03, -3.5, 0.072, 2.17, 0.076, wood)
    for (let i = 0; i < 4; i++) put('tube', x + 0.27, 1.19 + i * 0.055, -3.5, 0.37, 0.054, 0.37, ivory)
  }
  solid(13.96, -3.36, 7.67, 1, 1.06, wood)
  box(14, 1.097, -3.36, 7.82, 0.1, 1.14, oak)
  for (let j = 0; j < 12; j++) box(10.47 + j * 0.63, 2.31, -3.71, 0.608, 0.76, 0.068, red)
  label(3, 14, 2.36, -3.78, 4.34, 0.55)
  for (let j = 0; j < 4; j++) bottles(11.39 + j * 1.67, -1.05, 3.14, 1.38)
  for (const x of [3.1, 8.18, 13.53, 16.44]) {
    for (const z of [-5.17, -7.58, ...(x > 10 ? [-10.03] : [])]) {
      table(x, z, oak, x < 10 ? black : wood, false, 2, Math.PI / 2)
      lit(x, 2.76, z, 0.46, 0.24)
    }
  }
  for (const [x, z] of [
    [2.13, -9.63],
    [5.3, -9.63],
    [8.6, -9.66],
    [10.15, -11.9],
    [11.96, -11.9],
    [17.58, -11.9],
    [12, -5],
    [15, -5],
  ]) {
    box(x, 2.96, z, 0.023, 0.42, 0.021, black)
    put('oval', x, 2.49, z, 0.393, 0.59, 0.393, red)
    for (let j = -3; j <= 3; j++)
      put('tube', x, 2.49 + j * 0.071, z, 0.401 - j * j * 0.012, 0.013, 0.401 - j * j * 0.012, 0xff9b60)
    lit(x, 2.18, z, 0.18, 0.18)
  }
  for (const [x, z] of [
    [4.7, -9.95],
    [8.54, -9.98],
    [12.21, -12.05],
  ]) {
    solid(x, z, 0.74, 0.32, 0.065, black)
    box(x, 0.73, z, 0.73, 1.31, 0.086, black)
    poster(3, x, 1.17, z - 0.073, 0.66, 0.39)
    box(x, 0.8, z - 0.05, 0.658, 1.076, 0.022, ivory)
    for (let j = 0; j < 3; j++)
      for (const s of [-1, 1]) {
        put('oval', x + s * 0.162, 0.88 - j * 0.247, z - 0.079, 0.239, 0.161, 0.022, j % 2 ? wood : red)
        put('oval', x + s * 0.162, 0.88 - j * 0.247, z - 0.091, 0.177, 0.125, 0.016, oak)
      }
  }
}
